import { notFound } from "next/navigation";
import { guides } from "@/lib/editorialGuides";
import { GuideArticle, guideMetadata } from "@/components/EditorialGuides";
export const revalidate=3600;
export const dynamicParams=false;
export function generateStaticParams(){return guides.filter(g=>g.slug!=="philips-ac0920-vs-ac3221").map(g=>({slug:g.slug}));}
type Props={params:Promise<{slug:string}>};
export async function generateMetadata({params}:Props){const {slug}=await params;const g=guides.find(x=>x.slug===slug);return g?guideMetadata(g):{};}
export default async function Page({params}:Props){const {slug}=await params;const g=guides.find(x=>x.slug===slug);if(!g)notFound();return <GuideArticle g={g}/>;}