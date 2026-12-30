import { notFound,redirect } from "next/navigation";
import { requireAdmin } from "@/lib/admin";
import ProductForm from "../ProductForm";
export default async function EditProduct({params}:{params:Promise<{id:string}>}){const {id}=await params;const {supabase,user,isAdmin}=await requireAdmin();if(!user)redirect("/admin/login");if(!isAdmin)redirect("/");const {data}=await supabase.from("products").select("*").eq("id",id).single();if(!data)notFound();return <section className="page wrap"><div className="kicker">ADMIN / CATALOGUE</div><h1 className="pageTitle">Edit product</h1><ProductForm initial={data}/></section>}
