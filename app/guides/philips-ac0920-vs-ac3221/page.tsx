import type { Metadata } from "next";
import Link from "next/link";

export const revalidate = 3600;
const title = "Philips AC0920 vs AC3221: which air purifier is right for your room?";
const description = "Compare the Philips AC0920 and AC3221 by clean-air delivery rate, room size, filtration and replacement filter considerations.";
export const metadata: Metadata = {
  title, description,
  alternates: { canonical: "/guides/philips-ac0920-vs-ac3221" },
  openGraph: { title, description, type: "article" },
};

const products = [
  { model: "Philips AC0920", asin: "B0DB83LFM3", cadr: 250, area: 320, best: "Bedrooms and smaller rooms", details: "Compact design, HEPA NanoProtect filter and AeraSense sensor.", tradeoff: "Lower clean-air delivery rate than the AC3221." },
  { model: "Philips AC3221", asin: "B0H3PJKRXC", cadr: 520, area: 660, best: "Larger living rooms", details: "Dual-fan design and HEPA NanoProtect filtration.", tradeoff: "More capacity than a small room may need; compare filter replacement costs and dimensions." },
];

export default function PhilipsAirPurifierGuide() {
  // Do not enable merchant links until the approved site has the verified account tag configured.
  const tag = process.env.AMAZON_ASSOCIATE_TAG;
  const linksEnabled = tag === "branbtss17-21";
  return <main className="mx-auto max-w-4xl px-4 py-12 sm:px-8 sm:py-16 text-slate-900">
    <nav className="mb-6 text-sm text-slate-600"><Link href="/shop" className="underline">Buying guides</Link> / Air quality</nav>
    <header className="space-y-4">
      <p className="text-xs font-bold uppercase tracking-wider text-indigo-700">Air quality buying guide · India</p>
      <h1 className="text-3xl font-black leading-tight tracking-tight sm:text-5xl">{title}</h1>
      <p className="text-lg text-slate-600">{description}</p>
      <p className="text-sm text-slate-500">Product listings checked 29 December 2026. Desk research, not hands-on testing.</p>
      <p className="rounded-xl bg-amber-50 p-4 text-sm text-amber-950">As an Amazon Associate I earn from qualifying purchases. Prices and availability can change.</p>
    </header>
    <section className="mt-10 grid gap-5 sm:grid-cols-2" aria-label="Compare Philips air purifiers">
      {products.map(product => <article key={product.asin} className="flex flex-col gap-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <p className="text-xs font-bold uppercase tracking-wide text-indigo-700">{product.best}</p>
        <h2 className="text-2xl font-extrabold">{product.model}</h2>
        <dl className="grid grid-cols-2 gap-3 rounded-xl bg-slate-50 p-4">
          <div><dt className="text-xs text-slate-500">Listed CADR</dt><dd className="text-xl font-bold">{product.cadr} m³/h</dd></div>
          <div><dt className="text-xs text-slate-500">Listed area (3.5 ACH)</dt><dd className="text-xl font-bold">{product.area} sq ft</dd></div>
        </dl>
        <p className="text-sm text-slate-700">{product.details}</p>
        <p className="text-sm text-slate-600"><strong>Trade-off:</strong> {product.tradeoff}</p>
        {linksEnabled ? <a href={`https://www.amazon.in/dp/${product.asin}?tag=${encodeURIComponent(tag!)}`} target="_blank" rel="nofollow sponsored noopener noreferrer" className="mt-auto rounded-xl bg-indigo-700 px-4 py-3 text-center font-bold text-white hover:bg-indigo-800">Check latest price on Amazon</a> : <p className="mt-auto rounded-xl bg-slate-100 p-3 text-sm text-slate-600">Merchant offers will appear after the affiliate setup is enabled.</p>}
      </article>)}
    </section>
    <section className="mt-10 space-y-4">
      <h2 className="text-2xl font-extrabold">How to choose the right model</h2>
      <p>Start with the size of the room where you will use the purifier. CADR is a measure of cleaned air delivered per hour; compare this at the same operating conditions rather than relying on floor area alone. The AC3221 has a listed CADR a little over twice that of the AC0920, making it the more relevant option for a larger space.</p>
      <p>Before ordering either model, check replacement-filter availability and cost, power consumption, dimensions and the warranty terms. Room coverage is a manufacturer listing estimate; actual performance will vary with room height, air leakage and fan speed.</p>
      <h2 className="pt-4 text-2xl font-extrabold">Frequently asked questions</h2>
      <h3 className="font-bold">Which one is better for a bedroom?</h3>
      <p>The AC0920 is the more compact option for a smaller room. Match its listed CADR to your actual room volume rather than assuming the advertised maximum is appropriate.</p>
      <h3 className="font-bold">Is a larger CADR always better?</h3>
      <p>Not necessarily. A higher CADR can be useful in a large room, but consider operating noise, power use, filter costs and available space.</p>
      <p className="text-xs text-slate-500">Specifications: Amazon India product listings, ASINs B0DB83LFM3 and B0H3PJKRXC. This is a specifications-based comparison, not a clinical or health claim.</p>
    </section>
    <Link href="/ig" className="mt-10 inline-block font-semibold text-indigo-700 underline">See more BrandBTSS Instagram picks</Link>
  </main>;
}
