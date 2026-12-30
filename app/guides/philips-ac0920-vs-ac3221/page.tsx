import { guides } from "@/lib/editorialGuides";
import { GuideArticle, guideMetadata } from "@/components/EditorialGuides";
const guide=guides[0];
export const revalidate=3600;
export const metadata=guideMetadata(guide);
export default function Page(){return <GuideArticle g={guide}/>;}
