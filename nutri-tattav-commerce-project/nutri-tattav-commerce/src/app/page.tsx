import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import ProductCard from "@/components/ProductCard";
export const revalidate = 60;
export default async function Home(){
 const supabase=await createClient();
 const {data}=await supabase.from("products").select("*").eq("is_active",true).order("created_at",{ascending:false}).limit(4);
 return <>
 <section className="hero"><div className="wrap"><div className="eyebrow">A FRESH TAKE ON EVERYDAY WELLNESS</div><h1>Goodness that<br/>grows with you.</h1><p>Discover thoughtfully selected dry fruits, nuts and seeds to make your everyday moments a little more wholesome.</p><Link className="btn secondary" href="/shop">EXPLORE THE COLLECTION →</Link></div></section>
 <section className="section wrap"><div className="sectionhead"><div><div className="kicker">SHOP BY CATEGORY</div><h2>Find your kind of goodness</h2></div><Link href="/shop">View all →</Link></div><div className="categories"><Link className="category" href="/shop?category=Dry%20Fruits"><span>🥜</span><h3>Dry Fruits</h3><small className="muted">A delicious everyday choice</small></Link><Link className="category" href="/shop?category=Seeds"><span>🌱</span><h3>Seeds</h3><small className="muted">Small seeds, big possibilities</small></Link><Link className="category" href="/shop?category=Nuts"><span>🌰</span><h3>Nuts</h3><small className="muted">Crunch into goodness</small></Link><Link className="category" href="/shop?category=Mixes"><span>🥣</span><h3>Healthy Mixes</h3><small className="muted">Goodness in every handful</small></Link></div></section>
 <section className="section" style={{background:"#f2f1e9"}}><div className="wrap"><div className="sectionhead"><div><div className="kicker">CUSTOMER FAVOURITES</div><h2>Good things, picked for you</h2></div><Link href="/shop">Shop all →</Link></div><div className="grid">{(data||[]).map(p=><ProductCard key={p.id} product={p}/>)}</div>{!data?.length&&<p className="muted">Our collection is being prepared. Please check back soon.</p>}</div></section>
 <section className="section wrap"><div className="banner"><div><div className="kicker">THE NUTRI TATTAV PROMISE</div><h2 className="serif" style={{color:"var(--forest)",fontSize:34,margin:"8px 0"}}>Make room for better choices.</h2><p className="muted">Everyday pantry essentials, selected with care.</p></div><Link className="btn" href="/about">GET TO KNOW US →</Link></div></section>
 <section className="section wrap"><div className="benefits"><div className="benefit">✦<strong>Thoughtfully selected</strong><small className="muted">Products chosen with care for your pantry.</small></div><div className="benefit">♧<strong>Everyday goodness</strong><small className="muted">Simple ingredients for everyday recipes.</small></div><div className="benefit">♡<strong>Made for your routine</strong><small className="muted">Easy additions to snacks and meals.</small></div></div></section>
 </>;
}
