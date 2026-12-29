import Link from "next/link";
import type { Metadata } from "next";
import { db } from "@/lib/db";

export const revalidate = 3600;
export const metadata: Metadata = {
  title: "Product comparisons in India | Desk, Air Quality & Grooming",
  description: "Browse buyer-first product comparisons across work-from-home gear, home air quality and grooming appliances.",
  alternates: { canonical: "/shop" },
};
const pillars = [
  { title: "Work-from-home & desk setup", description: "Compare mechanical keyboards, portable USB-C displays and ergonomic essentials.", keywords: ["keyboard", "monitor", "ergonomic", "desk", "office", "work"] },
  { title: "Smart home & air quality", description: "Research HEPA purifiers, cordless vacuums and practical home appliances.", keywords: ["purifier", "vacuum", "smart", "air", "home"] },
  { title: "Personal care & grooming", description: "Find trimmers, electric toothbrushes and hair styling tools.", keywords: ["trimmer", "toothbrush", "groom", "styler", "hair", "shaver"] },
];
type Product = {id:string;name:string;brand:string;description:string;image:string;price:number;categorySlug:string};
export default async function ShopPage() {
  let products: Product[] = [];
  try {
    products = await db.product.findMany({ where: { status: "active" }, orderBy: { score: "desc" }, take: 120, select: {id:true,name:true,brand:true,description:true,image:true,price:true,categorySlug:true} });
  } catch (error) { console.error("Unable to load shop products", error); }
  return <div className="bg-slate-50 min-h-screen pb-20">
    <section className="bg-slate-950 text-white px-4 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl space-y-5">
        <p className="text-indigo-300 text-xs font-bold uppercase tracking-[.2em]">India buyer guides</p>
        <h1 className="max-w-3xl text-4xl sm:text-6xl font-black tracking-tight">Compare smarter. Buy with confidence.</h1>
        <p className="max-w-2xl text-slate-300">Explore buying advice focused on useful features, transparent trade-offs and products available to Indian shoppers.</p>
        <p className="max-w-2xl text-xs text-slate-400">We may earn from qualifying purchases. Prices, stock and merchant offers are subject to change.</p>
      </div>
    </section>
    <div className="mx-auto max-w-6xl px-4 py-12 space-y-16">
      <Link href="/guides/philips-ac0920-vs-ac3221" className="block rounded-2xl border border-indigo-200 bg-white p-6 shadow-sm hover:border-indigo-400"><p className="text-xs font-bold uppercase tracking-wide text-indigo-700">New air quality guide</p><h2 className="mt-2 text-2xl font-black">Philips AC0920 vs AC3221</h2><p className="mt-2 text-sm text-slate-600">Which room size suits each model? Compare CADR, filtration and replacement-filter considerations.</p></Link>
      {pillars.map((pillar,index) => {
        const matches = products.filter(p => {
          const searchable = `${p.name} ${p.brand} ${p.categorySlug}`.toLowerCase();
          return pillar.keywords.some(keyword => searchable.includes(keyword));
        }).slice(0,6);
        return <section key={pillar.title} className="space-y-6" aria-labelledby={`pillar-${index}`}>
          <header className="space-y-2"><h2 id={`pillar-${index}`} className="text-2xl sm:text-3xl font-black">{pillar.title}</h2>
            <p className="text-sm text-slate-600">{pillar.description}</p></header>
          {matches.length ? <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{matches.map(p =>
            <Link key={p.id} href={`/product/${encodeURIComponent(p.id)}`} className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm hover:shadow-md transition-shadow">
              <img src={p.image} alt={p.name} loading="lazy" className="w-full aspect-[4/3] object-cover bg-slate-100"/>
              <div className="p-5 space-y-2">
                <p className="text-xs font-bold uppercase tracking-wide text-slate-500">{p.brand}</p>
                <h3 className="font-bold text-lg leading-snug">{p.name}</h3>
                <p className="text-sm text-slate-600 line-clamp-2">{p.description}</p>
                <div className="flex items-center justify-between pt-3"><span className="font-extrabold">₹{p.price.toLocaleString("en-IN")}</span><span className="text-sm font-bold text-indigo-600">See offers →</span></div>
              </div>
            </Link>)}</div> : <div className="rounded-xl border border-dashed border-slate-300 p-6 text-sm text-slate-600">Curated products for this category are being prepared. Only products published in our catalog will appear here.</div>}
        </section>;
      })}
      <div className="rounded-2xl bg-indigo-50 p-8"><h2 className="text-xl font-bold">Followed us from Instagram?</h2><p className="mt-2 text-sm text-slate-600">Quickly find the latest featured items and buying guides.</p><Link className="mt-4 inline-block font-bold text-indigo-700 underline" href="/ig">Shop our Instagram picks</Link></div>
    </div>
  </div>;
}
