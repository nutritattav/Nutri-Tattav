import Link from "next/link";
import { Product } from "@/lib/types";
import { rupees } from "@/lib/money";
export default function ProductCard({ product }: { product: Product }) {
  return <article className="product">
    <Link href={`/product/${product.slug}`}><div className="productImage">{product.image_url ? <img src={product.image_url} alt={product.name} style={{width:"100%",height:"100%",objectFit:"cover"}}/> : "🌿"}</div></Link>
    <div className="productBody"><Link href={`/product/${product.slug}`}><h3>{product.name}</h3></Link>
      <div className="small muted">{product.weight_label} · {product.category}</div>
      <div className="price">{rupees(product.price_paise)} <del>{rupees(product.mrp_paise)}</del></div>
      <Link className="add" style={{display:"block",textAlign:"center"}} href={`/product/${product.slug}`}>VIEW PRODUCT →</Link>
    </div>
  </article>;
}
