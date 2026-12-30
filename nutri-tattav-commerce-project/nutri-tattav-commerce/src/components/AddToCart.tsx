 "use client";
import { useState } from "react";
import { Product } from "@/lib/types";
export default function AddToCart({ product }: { product: Product }) {
  const [qty,setQty]=useState(1); const [message,setMessage]=useState("");
  function add(){
    const current=JSON.parse(localStorage.getItem("nt_cart")||"[]") as {id:string;quantity:number}[];
    const found=current.find(x=>x.id===product.id);
    if(found) found.quantity=Math.min(99,found.quantity+qty); else current.push({id:product.id,quantity:qty});
    localStorage.setItem("nt_cart",JSON.stringify(current)); window.dispatchEvent(new Event("nt-cart-updated")); setMessage("Added to cart");
  }
  return <><div className="qty"><span>Quantity</span><button type="button" onClick={()=>setQty(Math.max(1,qty-1))}>−</button><b>{qty}</b><button type="button" onClick={()=>setQty(Math.min(product.stock,qty+1))}>+</button><span className="small muted">{product.stock} in stock</span></div><button className="btn" disabled={product.stock<1} onClick={add}>{product.stock<1?"OUT OF STOCK":"ADD TO CART"}</button>{message&&<p className="small" role="status">{message}</p>}</>;
}
