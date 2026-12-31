import React from "react";

interface StructuredDataProps {
  type: "article" | "product" | "review" | "faq";
  data: any;
}

export default function StructuredData({ type, data }: StructuredDataProps) {
  let schema: any = null;

  if (type === "article") {
    schema = {
      "@context": "https://schema.org",
      "@type": "Article",
      "headline": data.title,
      "description": data.description,
      "image": data.image,
      "datePublished": data.date,
      "author": {
        "@type": "Person",
        "name": data.author
      },
      "publisher": {
        "@type": "Organization",
        "name": "BrandBTSS"
      }
    };
  } else if (type === "product") {
    // Catalog records have no verified merchant stock, current price timestamp,
    // or reader review-count evidence. Do not emit Offer or AggregateRating
    // claims based on generic catalog defaults.
    const image = typeof data.image === "string" && data.image
      ? data.image.startsWith("http") ? data.image : `https://brandbtss.vercel.app${data.image.startsWith("/") ? "" : "/"}${data.image}`
      : undefined;

    schema = {
      "@context": "https://schema.org",
      "@type": "Product",
      "name": data.name,
      "image": image,
      "description": data.description,
      "brand": {
        "@type": "Brand",
        "name": data.brand
      }
    };
  } else if (type === "review") {
    schema = {
      "@context": "https://schema.org",
      "@type": "Review",
      "itemReviewed": {
        "@type": "Product",
        "name": data.productName,
        "image": data.productImage,
        "brand": {
          "@type": "Brand",
          "name": data.productBrand
        }
      },
      "reviewRating": {
        "@type": "Rating",
        "ratingValue": data.rating,
        "bestRating": "5"
      },
      "author": {
        "@type": "Person",
        "name": data.author
      },
      "reviewBody": data.verdict,
      "publisher": {
        "@type": "Organization",
        "name": "BrandBTSS"
      }
    };
  } else if (type === "faq") {
    schema = {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "mainEntity": data.map((faq: { question: string; answer: string }) => ({
        "@type": "Question",
        "name": faq.question,
        "acceptedAnswer": {
          "@type": "Answer",
          "text": faq.answer
        }
      }))
    };
  }

  if (!schema) return null;

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }}
    />
  );
}
