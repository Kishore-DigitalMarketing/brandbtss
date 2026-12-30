import type { Metadata } from "next";
import { EditorialHome } from "@/components/EditorialGuides";
export const revalidate=3600;
export const metadata:Metadata={title:"India's practical product comparisons and buying guides",description:"Find independent research-based product comparisons for your home, desk and grooming routine.",alternates:{canonical:"/"}};
export default function Home(){return <EditorialHome/>;}
