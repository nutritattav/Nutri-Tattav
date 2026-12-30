 "use client";
import Link from "next/link";
import { useEffect,useState } from "react";
export default function OrderSuccess(){const [order,setOrder]=useState<{orderNumber?:string;totalPaise?:number}|null>(null);useEffect(()=>{setOrder(JSON.parse(localStorage.getItem("nt_order_success")||"null"));},[]);return <section className="page wrap empty"><div style={{fontSize:50,color:"var(--forest)"}}>✓</div><h1 className="pageTitle">Thank you for your order!</h1><p className="muted">Your COD order has been received.</p>{order&&<p><b>Order ID: {order.orderNumber}</b></p>}<p>Our team will process your order shortly.</p><Link className="btn" href="/shop">CONTINUE SHOPPING</Link></section>}
