import { redirect } from "next/navigation";
import { requireAdmin } from "@/lib/admin";
import ProductForm from "../ProductForm";
export default async function NewProduct(){const {user,isAdmin}=await requireAdmin();if(!user)redirect("/admin/login");if(!isAdmin)redirect("/");return <section className="page wrap"><div className="kicker">ADMIN / CATALOGUE</div><h1 className="pageTitle">Add product</h1><ProductForm/></section>}
