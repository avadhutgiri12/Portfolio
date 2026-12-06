import type { Metadata } from "next";

export const SITE_URL = "https://avadhutgiri.in";
export const DEFAULT_OG_IMAGE = "/og-image.png";

type PageMetaInput = {
  /** Page title. Goes through the root "%s | Avadhut Giri" template unless `absolute` is set. */
  title: string;
  description: string;
  /** Path from the site root, e.g. "/work". */
  path: string;
  /** Use the title as-is, without the root template. */
  absolute?: boolean;
  siteName?: string;
  image?: string;
  imageAlt?: string;
  type?: "website" | "article";
};

/** Title, description, canonical, Open Graph and Twitter card for one page. */
export function pageMeta({
  title,
  description,
  path,
  absolute = false,
  siteName = "Avadhut Giri",
  image = DEFAULT_OG_IMAGE,
  imageAlt,
  type = "website",
}: PageMetaInput): Metadata {
  const shareTitle = absolute ? title : `${title} | ${siteName}`;
  const images = [{ url: image, width: 1200, height: 630, alt: imageAlt ?? shareTitle }];
  return {
    title: absolute ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    openGraph: { type, url: path, title: shareTitle, description, siteName, locale: "en_US", images },
    twitter: { card: "summary_large_image", site: "@techieaddyy", creator: "@techieaddyy", title: shareTitle, description, images: [image] },
  };
}
