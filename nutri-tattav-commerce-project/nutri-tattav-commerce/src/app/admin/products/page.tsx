import Link from "next/link";
import { redirect } from "next/navigation";
import { requireAdmin } from "@/lib/admin";
import { rupees } from "@/lib/money";
export const dynamic="force-dynamic";
export default async function AdminProducts(){const {supabase,user,isAdmin}=await requireAdmin();if(!user)redirect("/admin/login");if(!isAdmin)redirect("/");const {data}=await supabase.from("products").select("*").order("created_at",{ascending:false});
 return <section className="page wrap"><div className="kicker">ADMIN / CATALOGUE</div><h1 className="pageTitle">Products</h1><div className="adminNav"><Link className="btn" href="/admin/products/new">ADD NEW PRODUCT</Link><Link className="btn secondary" href="/admin">DASHBOARD</Link></div><div className="tableWrap"><table><thead><tr><th>Product</th><th>Category</th><th>Price</th><th>Stock</th><th>Active</th><th>Edit</th></tr></thead><tbody>{(data||[]).map(p=><tr key={p.id}><td>{p.name}</td><td>{p.category}</td><td>{rupees(p.price_paise)}</td><td>{p.stock}</td><td>{p.is_active?"Yes":"No"}</td><td><Link href={`/admin/products/${p.id}`}>Edit →</Link></td></tr>)}</tbody></table></div></section>;
}
