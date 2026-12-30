import type { Metadata } from "next";
import "./globals.css";
import Link from "next/link";
import { ShoppingBag, Heart, Search } from "lucide-react";
export const metadata: Metadata = {
  title: "Nutri Tattav | Everyday Goodness",
  description: "Shop thoughtfully selected dry fruits, nuts and seeds from Nutri Tattav."
};
export default function RootLayout({ children }: Readonly<{children: React.ReactNode}>) {
  return <html lang="en"><body>
    <div className="topline">A LITTLE GOODNESS, DELIVERED TO YOUR DOOR · COD AVAILABLE</div>
    <header className="header"><nav className="wrap nav">
      <Link className="brand" href="/">NUTRI TATTAV<small>EVERYDAY GOODNESS</small></Link>
      <div className="navlinks"><Link href="/">HOME</Link><Link href="/shop">SHOP ALL</Link><Link href="/about">OUR STORY</Link><Link href="/contact">CONTACT</Link></div>
      <div className="navicons"><Link href="/shop" aria-label="Search"><Search size={17}/></Link><Link href="/wishlist" aria-label="Wishlist"><Heart size={17}/></Link><Link href="/cart" aria-label="Cart"><ShoppingBag size={17}/></Link></div>
    </nav></header>
    {children}
    <footer className="footer"><div className="wrap"><div className="footgrid">
      <div><Link className="brand" style={{color:"white"}} href="/">NUTRI TATTAV<small style={{color:"#c3d0bb"}}>EVERYDAY GOODNESS</small></Link><p>Good food, thoughtful choices. Discover everyday goodness with our selection of dry fruits, nuts and seeds.</p></div>
      <div><h4>Explore</h4><Link href="/shop">Shop all</Link><Link href="/shop?category=Dry%20Fruits">Dry fruits</Link><Link href="/shop?category=Seeds">Seeds</Link><Link href="/about">Our story</Link></div>
      <div><h4>Help</h4><Link href="/contact">Contact us</Link><Link href="/shipping">Shipping policy</Link><Link href="/returns">Returns policy</Link></div>
      <div><h4>Customer care</h4><p>For orders and product enquiries, reach out through our contact page.</p><Link href="/contact">Get in touch →</Link></div>
    </div><div className="copyright">© {new Date().getFullYear()} Nutri Tattav. All rights reserved.</div></div></footer>
  </body></html>;
}
