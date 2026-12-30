import Link from "next/link";
import type { Metadata } from "next";
import { guides, guidePath, guideDate, photoUrl, merchantUrl, type Guide } from "@/lib/editorialGuides";

export function guideMetadata(g:Guide):Metadata {
  return {title:g.title,description:g.summary,alternates:{canonical:guidePath(g)},openGraph:{title:g.title,description:g.summary,type:"article",publishedTime:g.date??guideDate,images:[{url:photoUrl(g),alt:g.alt}]}};
}
function Photo({g,featured=false}:{g:Guide;featured?:boolean}){
  return <img src={photoUrl(g)} alt={g.alt} loading={featured?"eager":"lazy"} decoding="async" className="h-full w-full object-cover"/>;
}
export function GuideCards({list=guides}:{list?:Guide[]}){
  return <div className="grid gap-x-7 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">{list.map(g=><article key={g.slug} className="group min-w-0">
    <Link href={guidePath(g)} className="block overflow-hidden rounded-xl bg-stone-200 aspect-[16/10]"><Photo g={g}/></Link>
    <p className="mt-4 text-xs font-bold uppercase tracking-wider text-teal-800">{g.category} · Buying guide</p>
    <h3 className="mt-2 text-xl font-extrabold leading-snug text-slate-950 group-hover:text-teal-800"><Link href={guidePath(g)}>{g.title}</Link></h3>
    <p className="mt-2 text-sm leading-relaxed text-slate-600">{g.summary}</p>
    <Link href={guidePath(g)} className="mt-3 inline-block text-sm font-bold text-teal-800 hover:underline">Read comparison →</Link>
  </article>)}</div>;
}
export function EditorialHome(){
  const lead=guides[0];
  return <div className="bg-[#f9f7f2] text-slate-900">
    <section className="mx-auto max-w-7xl px-5 pt-10 pb-14 sm:px-8 lg:pt-16">
      <div className="mb-7 flex flex-wrap items-center justify-between gap-4 border-b border-stone-300 pb-4">
        <p className="text-xs font-bold uppercase tracking-[.22em] text-teal-800">The Indian buying guide</p>
        <p className="text-xs text-slate-600">Independent research · No invented hands-on claims</p>
      </div>
      <div className="grid items-center gap-9 lg:grid-cols-[.9fr_1.1fr]">
        <div className="space-y-5">
          <h1 className="font-serif text-5xl font-bold tracking-tight leading-[1.04] sm:text-6xl lg:text-7xl">Buy smarter.<br/>Live better.</h1>
          <p className="max-w-lg text-lg leading-relaxed text-slate-600">Straightforward comparisons for your home, work desk, grooming and weekend adventures. Understand the trade-offs before you spend.</p>
          <div className="flex flex-wrap gap-3"><Link href="/guides" className="rounded-full bg-teal-900 px-6 py-3 text-sm font-bold text-white hover:bg-teal-800">Explore buying guides</Link><Link href="/ig" className="rounded-full border border-stone-400 px-6 py-3 text-sm font-bold hover:bg-white">Instagram picks</Link></div>
        </div>
        <Link href={guidePath(lead)} className="group relative overflow-hidden rounded-2xl bg-stone-300 min-h-[330px] aspect-[5/4]"><Photo g={lead} featured/><div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/15 to-transparent"/><div className="absolute inset-x-0 bottom-0 p-6 text-white sm:p-8"><p className="text-xs font-semibold uppercase tracking-widest text-teal-100">Editor's spotlight</p><h2 className="mt-2 font-serif text-3xl font-bold leading-tight">{lead.title}</h2><p className="mt-2 text-sm text-white/90">Read the comparison →</p></div></Link>
      </div>
      <p className="mt-5 text-xs leading-relaxed text-slate-600">As an Amazon Associate I earn from qualifying purchases. Photography is illustrative; it does not depict hands-on tests of the listed models.</p>
    </section>
    <section className="border-y border-stone-200 bg-white"><div className="mx-auto grid max-w-7xl gap-4 px-5 py-7 sm:grid-cols-2 lg:grid-cols-3 sm:px-8">{Array.from(new Set(guides.map(g=>g.category))).map(c=><Link key={c} href={"/guides#"+c.toLowerCase().replace(" ","-")} className="flex items-center justify-between rounded-lg border border-stone-200 p-4 font-bold hover:border-teal-800">{c}<span aria-hidden="true">→</span></Link>)}</div></section>
    <section className="mx-auto max-w-7xl px-5 py-14 sm:px-8"><div className="mb-8 flex flex-wrap items-end justify-between gap-3"><div><p className="text-xs font-bold uppercase tracking-widest text-teal-800">Latest buying advice</p><h2 className="mt-2 font-serif text-4xl font-bold">Make the better choice.</h2></div><Link href="/guides" className="text-sm font-bold text-teal-800 underline">View all guides</Link></div><GuideCards list={guides}/></section>
    <section className="mx-auto max-w-7xl px-5 pb-14 sm:px-8"><div className="rounded-2xl bg-[#123b37] p-8 text-white sm:p-12"><h2 className="font-serif text-3xl font-bold">Our approach</h2><p className="mt-3 max-w-3xl text-teal-50 leading-relaxed">We compare listed specifications, purchase signals and practical use cases. We call out trade-offs and update recommendations when verified details change. These initial guides are based on research, not personal testing.</p></div></section>
  </div>;
}
export function GuideArticle({g}:{g:Guide}) {
  const related=guides.filter(x=>x.slug!==g.slug&&x.category===g.category);
  const faqSchema={"@context":"https://schema.org","@type":"FAQPage",mainEntity:g.faq.map(([question,answer])=>({"@type":"Question",name:question,acceptedAnswer:{"@type":"Answer",text:answer}}))};
  const articleSchema={"@context":"https://schema.org","@type":"Article",headline:g.title,description:g.summary,datePublished:g.date??guideDate,dateModified:g.date??guideDate,image:photoUrl(g),author:{"@type":"Organization",name:"BrandBTSS"},publisher:{"@type":"Organization",name:"BrandBTSS"}};
  return <article className="bg-[#f9f7f2] text-slate-900">
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(articleSchema).replace(/</g,"\\u003c")}}/>
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(faqSchema).replace(/</g,"\\u003c")}}/>
    <header className="mx-auto max-w-4xl px-5 pt-10 pb-5 sm:px-8"><nav className="text-sm text-slate-600"><Link href="/" className="hover:underline">Home</Link> / <Link href="/guides" className="hover:underline">Buying guides</Link> / {g.category}</nav><p className="mt-7 text-xs font-bold uppercase tracking-widest text-teal-800">{g.category} · {g.products.length===1?"Buying guide":"Comparison"}</p><h1 className="mt-3 font-serif text-4xl font-bold leading-tight tracking-tight sm:text-6xl">{g.title}</h1><p className="mt-5 text-lg leading-relaxed text-slate-600">{g.summary}</p><p className="mt-5 text-sm text-slate-600">BrandBTSS Editorial · Listings checked {g.date??guideDate} · Research-based buying advice</p><p className="mt-5 rounded-lg border border-stone-200 bg-white p-4 text-sm leading-relaxed">As an Amazon Associate I earn from qualifying purchases. We have not personally tested the products in this guide. Prices and availability can change.</p></header>
    <figure className="mx-auto max-w-5xl px-5 sm:px-8"><div className="aspect-[16/9] overflow-hidden rounded-2xl bg-stone-200"><Photo g={g} featured/></div><figcaption className="mt-2 text-xs text-slate-500">Illustrative lifestyle photo, not the products reviewed. <a href={g.photoPage} target="_blank" rel="noopener noreferrer" className="underline">Photo: {g.credit} / Pexels</a>.</figcaption></figure>
    <div className="mx-auto grid max-w-5xl gap-8 px-5 py-10 sm:px-8 lg:grid-cols-[minmax(0,1fr)_220px]">
      <div className="space-y-10">
        <section className="rounded-2xl bg-white p-6 shadow-sm sm:p-8" id="verdict"><p className="text-xs font-bold uppercase tracking-widest text-teal-800">Our research-based pick</p><h2 className="mt-2 font-serif text-3xl font-bold">The short answer</h2><p className="mt-3 leading-relaxed">{g.verdict}</p><p className="mt-3 text-sm text-slate-600">{g.intro}</p></section>
        <section id="compare"><h2 className="font-serif text-3xl font-bold">{g.products.length===1?"Product overview":`Compare the ${g.products.length} options`}</h2><div className="mt-5 grid gap-4 sm:grid-cols-2">{g.products.map(p=>{const href=merchantUrl(p.asin);return <div key={p.asin} className="flex flex-col gap-4 rounded-xl border border-stone-200 bg-white p-5"><p className="text-xs font-bold uppercase tracking-wide text-teal-800">{p.best}</p><h3 className="text-xl font-bold">{p.name}</h3><p className="rounded-lg bg-stone-100 p-3 text-sm font-semibold">{p.spec}</p><p className="text-sm leading-relaxed"><strong>Why shortlist it:</strong> {p.why}</p><p className="text-sm leading-relaxed text-slate-600"><strong>Consider:</strong> {p.tradeoff}</p>{href?<a href={href} target="_blank" rel="nofollow sponsored noopener noreferrer" className="mt-auto rounded-lg bg-teal-900 px-4 py-3 text-center text-sm font-bold text-white hover:bg-teal-800">{p.availability==="unavailable"?"Check availability on Amazon":"Check latest price on Amazon"}</a>:<a href={"https://www.amazon.in/dp/"+p.asin} rel="nofollow noopener noreferrer" target="_blank" className="mt-auto rounded-lg border border-teal-900 px-4 py-3 text-center text-sm font-bold text-teal-900">View product on Amazon</a>}</div>})}</div>
        <div className="mt-6 overflow-x-auto rounded-xl border border-stone-200 bg-white"><table className="w-full min-w-[520px] text-left text-sm"><thead className="bg-stone-100"><tr><th className="p-4">Feature</th>{g.products.map(p=><th key={p.asin} className="p-4">{p.name}</th>)}</tr></thead><tbody>{[["Best for","best"],["Listed specifications","spec"],["Reasons to shortlist","why"],["Trade-off","tradeoff"]].map(([label,key])=><tr key={key} className="border-t border-stone-200"><th className="p-4 font-semibold">{label}</th>{g.products.map(p=><td key={p.asin} className="p-4">{p[key as "best"|"spec"|"why"|"tradeoff"]}</td>)}</tr>)}</tbody></table></div></section>
        <section id="choosing"><h2 className="font-serif text-3xl font-bold">What to check before you buy</h2><ul className="mt-5 space-y-3">{g.criteria.map(c=><li key={c} className="rounded-lg border border-stone-200 bg-white p-4"><span className="mr-2 font-bold text-teal-800">✓</span>{c}</li>)}</ul></section>
        <section id="faq"><h2 className="font-serif text-3xl font-bold">Frequently asked questions</h2><div className="mt-5 space-y-4">{g.faq.map(([q,a])=><details key={q} className="rounded-xl border border-stone-200 bg-white p-5" open><summary className="cursor-pointer font-bold">{q}</summary><p className="mt-3 text-sm leading-relaxed text-slate-700">{a}</p></details>)}</div></section>
        <p className="text-xs leading-relaxed text-slate-500">Sources: Amazon India listings for {g.products.map(p=>p.asin).join(" and ")}. Specifications are listing claims and may change. Check the exact model, current price and returns before ordering.</p>{g.sources&&<ul className="space-y-2 text-sm text-teal-800">{g.sources.map(s=><li key={s.url}><a href={s.url} target="_blank" rel="noopener noreferrer" className="underline">{s.label}</a></li>)}</ul>}
      </div>
      <aside className="hidden lg:block"><nav className="sticky top-24 rounded-xl border border-stone-200 bg-white p-5 text-sm"><p className="mb-3 font-bold">In this guide</p>{[["verdict","Short answer"],["compare","Product comparison"],["choosing","Buying checklist"],["faq","FAQs"]].map(([id,label])=><a key={id} href={"#"+id} className="block py-2 text-slate-600 hover:text-teal-800">{label}</a>)}</nav></aside>
    </div>
    {related.length>0&&<section className="mx-auto max-w-5xl px-5 pb-12 sm:px-8"><h2 className="mb-6 font-serif text-3xl font-bold">Related buying advice</h2><GuideCards list={related}/></section>}
  </article>;
}
