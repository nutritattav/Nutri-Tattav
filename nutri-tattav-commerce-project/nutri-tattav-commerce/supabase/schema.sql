-- Run this entire file in Supabase SQL Editor.
create extension if not exists pgcrypto;

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  role text not null default 'customer' check (role in ('customer','admin')),
  created_at timestamptz not null default now()
);

create table if not exists public.products (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  name text not null,
  description text,
  category text not null default 'Dry Fruits',
  price_paise integer not null check (price_paise > 0),
  mrp_paise integer not null check (mrp_paise >= price_paise),
  weight_label text not null default '250g',
  image_url text,
  stock integer not null default 0 check (stock >= 0),
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.orders (
  id uuid primary key default gen_random_uuid(),
  order_number text not null unique,
  customer_name text not null,
  phone text not null,
  email text,
  address_line text not null,
  city text not null,
  state text not null,
  pincode text not null,
  payment_method text not null default 'COD' check (payment_method = 'COD'),
  payment_status text not null default 'pending' check (payment_status in ('pending','paid','refunded')),
  status text not null default 'pending' check (status in ('pending','confirmed','packed','shipped','delivered','cancelled')),
  subtotal_paise integer not null check (subtotal_paise >= 0),
  shipping_paise integer not null default 0 check (shipping_paise >= 0),
  total_paise integer not null check (total_paise >= 0),
  created_at timestamptz not null default now()
);

create table if not exists public.order_items (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null references public.orders(id) on delete cascade,
  product_id uuid references public.products(id) on delete set null,
  product_name text not null,
  weight_label text not null,
  unit_price_paise integer not null,
  quantity integer not null check (quantity > 0),
  line_total_paise integer not null
);

create or replace function public.is_admin()
returns boolean language sql stable security definer set search_path=public
as $$ select exists(select 1 from public.profiles where id=auth.uid() and role='admin'); $$;

alter table public.profiles enable row level security;
alter table public.products enable row level security;
alter table public.orders enable row level security;
alter table public.order_items enable row level security;

drop policy if exists "Profiles read own" on public.profiles;
create policy "Profiles read own" on public.profiles for select to authenticated using (id=auth.uid() or public.is_admin());
drop policy if exists "Public reads active products" on public.products;
create policy "Public reads active products" on public.products for select to anon,authenticated using (is_active=true or public.is_admin());
drop policy if exists "Admins manage products" on public.products;
create policy "Admins manage products" on public.products for all to authenticated using (public.is_admin()) with check (public.is_admin());
drop policy if exists "Admins manage orders" on public.orders;
create policy "Admins manage orders" on public.orders for all to authenticated using (public.is_admin()) with check (public.is_admin());
drop policy if exists "Admins read order items" on public.order_items;
create policy "Admins read order items" on public.order_items for select to authenticated using (public.is_admin());

-- Customer order creation is only exposed through this validated transactional function.
create or replace function public.place_cod_order(p_items jsonb, p_customer jsonb)
returns jsonb language plpgsql security definer set search_path=public
as $$
declare
  v_order_id uuid;
  v_order_number text := 'NT-' || upper(substr(encode(gen_random_bytes(5),'hex'),1,8));
  v_subtotal integer := 0;
  v_shipping integer := 0;
  v_total integer := 0;
  v_item jsonb;
  v_product public.products%rowtype;
  v_qty integer;
begin
  if jsonb_typeof(p_items) <> 'array' or jsonb_array_length(p_items) < 1 or jsonb_array_length(p_items) > 30 then
    raise exception 'INVALID_ITEMS';
  end if;
  if coalesce(length(trim(p_customer->>'fullName')),0) < 2
     or (p_customer->>'phone') !~ '^[6-9][0-9]{9}$'
     or coalesce(length(trim(p_customer->>'addressLine')),0) < 8
     or coalesce(length(trim(p_customer->>'city')),0) < 2
     or coalesce(length(trim(p_customer->>'state')),0) < 2
     or (p_customer->>'pincode') !~ '^[1-9][0-9]{5}$' then
    raise exception 'INVALID_CUSTOMER';
  end if;
  -- Lock all products while checking stock and calculating trusted DB prices.
  for v_item in select value from jsonb_array_elements(p_items) loop
    v_qty := (v_item->>'quantity')::integer;
    if v_qty < 1 or v_qty > 20 then raise exception 'INVALID_QUANTITY'; end if;
    select * into v_product from public.products where id=(v_item->>'productId')::uuid and is_active=true for update;
    if not found then raise exception 'PRODUCT_UNAVAILABLE'; end if;
    if v_product.stock < v_qty then raise exception 'INSUFFICIENT_STOCK'; end if;
    v_subtotal := v_subtotal + (v_product.price_paise * v_qty);
  end loop;
  if v_subtotal < 99900 then v_shipping := 6000; end if; -- ₹60 below ₹999; free shipping at/above ₹999.
  v_total := v_subtotal + v_shipping;
  insert into public.orders(order_number,customer_name,phone,email,address_line,city,state,pincode,payment_method,subtotal_paise,shipping_paise,total_paise)
  values(v_order_number,p_customer->>'fullName',p_customer->>'phone',nullif(p_customer->>'email',''),p_customer->>'addressLine',p_customer->>'city',p_customer->>'state',p_customer->>'pincode','COD',v_subtotal,v_shipping,v_total)
  returning id into v_order_id;
  for v_item in select value from jsonb_array_elements(p_items) loop
    v_qty := (v_item->>'quantity')::integer;
    select * into v_product from public.products where id=(v_item->>'productId')::uuid for update;
    insert into public.order_items(order_id,product_id,product_name,weight_label,unit_price_paise,quantity,line_total_paise)
    values(v_order_id,v_product.id,v_product.name,v_product.weight_label,v_product.price_paise,v_qty,v_product.price_paise*v_qty);
    update public.products set stock=stock-v_qty,updated_at=now() where id=v_product.id;
  end loop;
  return jsonb_build_object('order_number',v_order_number,'total_paise',v_total);
end; $$;
revoke all on function public.place_cod_order(jsonb,jsonb) from public;
grant execute on function public.place_cod_order(jsonb,jsonb) to anon,authenticated;

-- Admin bootstrap: after creating your admin user in Supabase Auth, replace the email below.
-- Run once, then remove/comment this statement if desired.
-- insert into public.profiles(id,role)
-- select id,'admin' from auth.users where email='YOUR_ADMIN_EMAIL' on conflict(id) do update set role='admin';
