import type { Metadata } from "next";
import { siteConfig } from "./site-config";

type PageMetadataInput = {
  /** Short page title; the root layout's template appends " — Surjeeth R". */
  title: string;
  description: string;
  /** Path from the site root, e.g. "/projects". */
  path: string;
};

/** Consistent per-page metadata (canonical URL, Open Graph, Twitter card). */
export function buildMetadata({
  title,
  description,
  path,
}: PageMetadataInput): Metadata {
  const fullTitle = `${title} — ${siteConfig.name}`;

  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title: fullTitle,
      description,
      url: path,
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
    },
  };
}
