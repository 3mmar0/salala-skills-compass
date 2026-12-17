import { OG_IMAGE, SITE_NAME, SITE_URL } from "@/lib/site-config";

function canonicalPath(pathname: string) {
  if (!pathname || pathname === "/") return "/";
  return pathname.replace(/\/+$/, "") || "/";
}

export const meta = (title: string, description: string, pathname = "/") => {
  const path = canonicalPath(pathname);
  const url = `${SITE_URL}${path}`;
  const fullTitle = `${title} | ${SITE_NAME}`;
  return {
    meta: [
      { title: fullTitle },
      { name: "description", content: description },
      { name: "robots", content: "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" },
      { property: "og:title", content: fullTitle },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:site_name", content: SITE_NAME },
      { property: "og:locale", content: "ar_EG" },
      { property: "og:url", content: url },
      { property: "og:image", content: OG_IMAGE },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { property: "og:image:alt", content: SITE_NAME },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: fullTitle },
      { name: "twitter:description", content: description },
      { name: "twitter:image", content: OG_IMAGE },
    ],
    links: [{ rel: "canonical", href: url }],
  };
};

export const adminMeta = (title: string, description: string, pathname: string) => {
  const metadata = meta(title, description, pathname);
  return {
    ...metadata,
    meta: metadata.meta.map((item) =>
      "name" in item && item.name === "robots" ? { name: "robots", content: "noindex, nofollow" } : item,
    ),
  };
};
