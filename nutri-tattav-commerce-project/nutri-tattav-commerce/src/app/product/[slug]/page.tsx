import { notFound } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { rupees } from "@/lib/money";
import AddToCart from "@/components/AddToCart";
export const revalidate=60;
export default async function ProductPage({params}:{params:Promise<{slug:string}>}){
 const {slug}=await params;const supabase=await createClient();const {data:p}=await supabase.from("products").select("*").eq("slug",slug).eq("is_active",true).single();if(!p)notFound();
 return <section className="page wrap"><div className="crumb">HOME / SHOP / {p.name.toUpperCase()}</div><div className="detail"><div className="detailVisual">{p.image_url?<img src={p.image_url} alt={p.name} style={{width:"100%",height:"100%",objectFit:"cover"}}/>:"🌿"}</div><div><div className="kicker">{p.category} · {p.weight_label}</div><h1>{p.name}</h1><div className="price" style={{fontSize:22}}>{rupees(p.price_paise)} <del>{rupees(p.mrp_paise)}</del></div><p>{p.description||"A thoughtfully selected pantry essential for your everyday recipes and snacking moments."}</p><p><b>Product details</b><br/>Weight: {p.weight_label}<br/>Category: {p.category}<br/>Availability: {p.stock>0?"In stock":"Out of stock"}</p><AddToCart product={p}/><p className="small muted">Cash on Delivery available at checkout. Shipping and delivery details are confirmed with your order.</p></div></div></section>;
}
