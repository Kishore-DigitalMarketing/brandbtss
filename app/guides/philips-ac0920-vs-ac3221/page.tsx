import { notFound } from "next/navigation";
import { guides } from "@/lib/editorialGuides";
import { GuideArticle, guideMetadata } from "@/components/EditorialGuides";

const slug = "philips-ac0920-vs-ac3221";

function getGuide() {
  const guide = guides.find((entry) => entry.slug === slug);
  if (!guide) notFound();
  return guide;
}

export const revalidate = 3600;

export function generateMetadata() {
  return guideMetadata(getGuide());
}

export default function Page() {
  return <GuideArticle g={getGuide()} />;
}
