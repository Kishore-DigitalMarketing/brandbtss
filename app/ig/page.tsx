import Link from "next/link";
import type { Metadata } from "next";
import { db } from "@/lib/db";

export const revalidate = 3600;
export const metadata: Metadata = {
  title: "Shop our Instagram picks",
  description: "Find the products and comparisons featured by BrandBTSS on Instagram, with transparent merchant links.",
  alternates: { canonical: "/ig" },
  robots: { index: true, follow: true },
};

export default async function InstagramShop() {
  let products: Array<{id:string;name:string;brand:string;image:string;price:number;affiliateUrls:string}> = [];
  let articles: Array<{slug:string;title:string;type:string;description:string}> = [];
  try {
    [products, articles] = await Promise.all([
      db.product.findMany({where:{status:"active",featured:true},orderBy:{updatedAt:"desc"},take:12,select:{id:true,name:true,brand:true,image:true,price:true,affiliateUrls:true}}),
      db.article.findMany({where:{status:"published"},orderBy:{updatedAt:"desc"},take:8,select:{slug:true,title:true,type:true,description:true}}),
    ]);
  } catch (error) { console.error("Instagram listing unavailable", error); }

  return <div className="min-h-screen bg-[#f8fafc] px-4 py-12 text-slate-900">
    <div className="mx-auto max-w-2xl space-y-9">
      <header className="text-center space-y-3">
        <p className="text-xs font-bold uppercase tracking-[.25em] text-indigo-600">BrandBTSS / India</p>
        <h1 className="text-4xl font-black tracking-tight">Shop our Instagram picks</h1>
        <p className="text-sm text-slate-600">Comparisons, desk essentials, smarter homes and grooming picks in one place.</p>
        <p className="rounded-xl bg-amber-50 p-3 text-xs text-amber-900">Affiliate disclosure: We may earn a commission when you buy through our links, at no extra cost to you. Prices and availability may change.</p>
      </header>
      <section className="space-y-3" aria-labelledby="products-title">
        <h2 id="products-title" className="text-xl font-extrabold">Featured products</h2>
        {products.length === 0 && <p className="text-sm text-slate-500">Featured products will appear here when published in the admin panel.</p>}
        {products.map(p => <div key={p.id} className="flex items-center gap-4 rounded-2xl bg-white p-3 shadow-sm border border-slate-200">
          <img src={p.image} alt={p.name} loading="lazy" className="h-20 w-20 shrink-0 rounded-xl object-cover bg-slate-100" />
          <div className="min-w-0 flex-1">
            <p className="text-xs text-slate-500">{p.brand}</p>
            <h3 className="font-semibold leading-snug">{p.name}</h3>
            <p className="text-sm font-bold">₹{p.price.toLocaleString("en-IN")}</p>
            <Link className="text-sm font-bold text-indigo-700 hover:underline" href={`/product/${encodeURIComponent(p.id)}`}>Compare offers →</Link>
          </div>
        </div>)}
      </section>
      <section className="space-y-3" aria-labelledby="guides-title">
        <h2 id="guides-title" className="text-xl font-extrabold">Latest buying guides</h2>
        <Link href="/guides/philips-ac0920-vs-ac3221" className="block rounded-2xl border border-indigo-200 bg-white p-5 hover:border-indigo-400"><h3 className="font-semibold">Philips AC0920 vs AC3221: bedroom or living room?</h3><p className="mt-1 text-sm text-slate-500">Compare the listed clean-air delivery rates, room coverage and filter considerations.</p></Link>
        {articles.map(a => <Link key={a.slug} className="block rounded-2xl border border-slate-200 bg-white p-5 hover:border-indigo-300" href={`/${a.type === "best" ? "best-products" : a.type === "comparison" ? "comparisons" : a.type === "deal" ? "deals" : a.type === "review" ? "reviews" : "blog"}/${a.slug}`}>
          <h3 className="font-semibold">{a.title}</h3><p className="mt-1 text-sm text-slate-500 line-clamp-2">{a.description}</p>
        </Link>)}
      </section>
      <footer className="text-center text-sm text-slate-500"><Link href="/" className="underline">Visit BrandBTSS</Link> · <Link href="/affiliate-disclosure" className="underline">Affiliate disclosure</Link></footer>
    </div>
  </div>;
}
