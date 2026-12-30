import { createClient } from "@/lib/supabase/server";
import ProductCard from "@/components/ProductCard";
export const revalidate=60;
export default async function Shop({searchParams}:{searchParams:Promise<{category?:string;q?:string}>}){
 const params=await searchParams;const supabase=await createClient();let query=supabase.from("products").select("*").eq("is_active",true).order("name");
 if(params.category)query=query.eq("category",params.category);
 if(params.q)query=query.ilike("name",`%${params.q}%`);
 const {data}=await query;
 return <section className="page wrap"><div className="crumb">HOME / SHOP</div><div className="kicker">THE COLLECTION</div><h1 className="pageTitle">Shop all products</h1><p className="muted">Find something good for your everyday.</p><form className="sectionhead" action="/shop" style={{marginTop:25}}><input className="field" name="q" placeholder="Search products…" defaultValue={params.q} style={{maxWidth:360}}/><button className="btn">SEARCH</button></form><div className="grid">{(data||[]).map(p=><ProductCard key={p.id} product={p}/>)}</div>{!data?.length&&<p className="muted">No products found.</p>}</section>;
}
