import type { MetadataRoute } from "next";
export default function sitemap():MetadataRoute.Sitemap{return [{url:"https://YOUR-DOMAIN.example",lastModified:new Date()},{url:"https://YOUR-DOMAIN.example/shop",lastModified:new Date()},{url:"https://YOUR-DOMAIN.example/about",lastModified:new Date()},{url:"https://YOUR-DOMAIN.example/contact",lastModified:new Date()}];}
