import type { Metadata } from "next";
import { SITE } from "@/data/site-content";
export function pageMetadata(
  title: string,
  description: string,
  path: string,
  image?: string,
): Metadata {
  const canonicalPath = path.endsWith("/") ? path : `${path}/`;
  return {
    title: `${title} — Unique Engineers`,
    description,
    alternates: { canonical: canonicalPath },
    openGraph: {
      title: `${title} — Unique Engineers`,
      description,
      url: canonicalPath,
      siteName: SITE.name,
      type: "website",
      images: image ? [{ url: image }] : [],
    },
    twitter: {
      card: image ? "summary_large_image" : "summary",
      title: `${title} — Unique Engineers`,
      description,
      images: image ? [image] : [],
    },
  };
}
