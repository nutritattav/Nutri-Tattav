import Link from "next/link";
import { redirect } from "next/navigation";
import { requireAdmin } from "@/lib/admin";
import { rupees } from "@/lib/money";
export const dynamic="force-dynamic";
export default async function AdminHome(){const {supabase,user,isAdmin}=await requireAdmin();if(!user)redirect("/admin/login");if(!isAdmin)redirect("/");
 const [{count:products},{count:orders},{data:recent}]=await Promise.all([
 supabase.from("products").select("*",{count:"exact",head:true}),
 supabase.from("orders").select("*",{count:"exact",head:true}),
 supabase.from("orders").select("id,order_number,customer_name,total_paise,status,created_at").order("created_at",{ascending:false}).limit(8)
 ]);
 return <section className="page wrap"><div className="kicker">STORE MANAGEMENT</div><h1 className="pageTitle">Admin dashboard</h1><p className="muted">Signed in as {user.email}</p><div className="adminNav"><Link className="btn" href="/admin/products">MANAGE PRODUCTS</Link><Link className="btn secondary" href="/admin/orders">MANAGE ORDERS</Link></div><div className="benefits"><div className="benefit"><small className="muted">PRODUCTS</small><h2>{products||0}</h2></div><div className="benefit"><small className="muted">TOTAL ORDERS</small><h2>{orders||0}</h2></div><div className="benefit"><small className="muted">ADMIN ACCOUNT</small><h2 style={{fontSize:17}}>Active</h2></div></div><h2 className="serif" style={{color:"var(--forest)",marginTop:35}}>Recent orders</h2><div className="tableWrap"><table><thead><tr><th>Order</th><th>Customer</th><th>Total</th><th>Status</th><th>Date</th></tr></thead><tbody>{(recent||[]).map(o=><tr key={o.id}><td>{o.order_number}</td><td>{o.customer_name}</td><td>{rupees(o.total_paise)}</td><td><span className="status">{o.status}</span></td><td>{new Date(o.created_at).toLocaleDateString("en-IN")}</td></tr>)}</tbody></table></div></section>;
}
