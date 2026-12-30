import { redirect } from "next/navigation";
import { requireAdmin } from "@/lib/admin";
import { rupees } from "@/lib/money";
import OrderStatus from "./OrderStatus";
export const dynamic="force-dynamic";
export default async function AdminOrders(){const {supabase,user,isAdmin}=await requireAdmin();if(!user)redirect("/admin/login");if(!isAdmin)redirect("/");const {data}=await supabase.from("orders").select("id,order_number,customer_name,phone,total_paise,status,created_at").order("created_at",{ascending:false});
 return <section className="page wrap"><div className="kicker">ADMIN / FULFILMENT</div><h1 className="pageTitle">Orders</h1><div className="adminNav"><a className="btn secondary" href="/admin">DASHBOARD</a></div><div className="tableWrap"><table><thead><tr><th>Order</th><th>Customer</th><th>Phone</th><th>Total</th><th>Status</th><th>Update</th></tr></thead><tbody>{(data||[]).map(o=><tr key={o.id}><td>{o.order_number}<br/><small>{new Date(o.created_at).toLocaleString("en-IN")}</small></td><td>{o.customer_name}</td><td>{o.phone}</td><td>{rupees(o.total_paise)}</td><td><span className="status">{o.status}</span></td><td><OrderStatus id={o.id} status={o.status}/></td></tr>)}</tbody></table></div></section>;
}
