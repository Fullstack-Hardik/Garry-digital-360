import type { MetadataRoute } from "next";
import { BLOG_POSTS } from "@/data/blogs";
import { PUBLIC_PATHS, SITE_URL } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [...PUBLIC_PATHS, ...BLOG_POSTS.map(({ id }) => `/blogs/${id}`)].map(
    (path) => ({ url: new URL(path, SITE_URL).href }),
  );
}
