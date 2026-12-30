 "use client";
import Link from "next/link";
import { useEffect,useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { Product } from "@/lib/types";
import { rupees } from "@/lib/money";
type Line={id:string;quantity:number};
export default function CartView(){
 const [lines,setLines]=useState<Line[]>([]),[products,setProducts]=useState<Product[]>([]),[loading,setLoading]=useState(true);
 async function load(){const saved=JSON.parse(localStorage.getItem("nt_cart")||"[]") as Line[];setLines(saved);if(saved.length){const s=createClient();const {data}=await s.from("products").select("*").in("id",saved.map(x=>x.id));setProducts((data||[]) as Product[]);}setLoading(false);}
 useEffect(()=>{load();},[]);
 function update(id:string,quantity:number){const next=lines.map(x=>x.id===id?{...x,quantity}:x).filter(x=>x.quantity>0);setLines(next);localStorage.setItem("nt_cart",JSON.stringify(next));}
 if(loading)return <p>Loading your bag…</p>;
 const subtotal=lines.reduce((n,l)=>n+(products.find(p=>p.id===l.id)?.price_paise||0)*l.quantity,0); const shipping=subtotal>=99900?0:6000;
 if(!lines.length)return <div className="empty"><div style={{fontSize:45}}>♧</div><h2 className="serif">Your cart is waiting</h2><p className="muted">Add something good to your bag.</p><Link className="btn" href="/shop">EXPLORE PRODUCTS</Link></div>;
 return <div className="checkout"><div className="panel">{lines.map(l=>{const p=products.find(x=>x.id===l.id);if(!p)return null;return <div className="cartrow" key={l.id}><div className="cartThumb">🌿</div><div><h3>{p.name}</h3><span className="small muted">{p.weight_label} · {rupees(p.price_paise)}</span><div className="qty"><button onClick={()=>update(l.id,l.quantity-1)}>−</button>{l.quantity}<button onClick={()=>update(l.id,l.quantity+1)}>+</button></div></div><b>{rupees(p.price_paise*l.quantity)}</b></div>})}</div>
 <aside className="panel"><h3>Order summary</h3><div className="summaryline"><span>Subtotal</span><b>{rupees(subtotal)}</b></div><div className="summaryline"><span>Shipping</span><b>{shipping===0?"FREE":rupees(shipping)}</b></div><div className="summaryline total"><span>Total</span><b>{rupees(subtotal+shipping)}</b></div><Link className="btn" style={{width:"100%",marginTop:12}} href="/checkout">CONTINUE TO CHECKOUT</Link><p className="small muted">Cash on Delivery available.</p></aside></div>;
}
