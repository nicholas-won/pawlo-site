import type { MetadataRoute } from "next";
import { getAllPosts } from "@/lib/blog";
import { competitors } from "@/lib/compare";
import { tools } from "@/lib/tools";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://getpawlo.app";
  // Real last-edit date for the static pages. Bump this when a static page
  // changes — a build-time `new Date()` teaches Google to ignore lastmod.
  const lastEdited = new Date("2026-09-02");

  const postUrls: MetadataRoute.Sitemap = getAllPosts().map((post) => ({
    url: `${base}/blog/${post.slug}`,
    lastModified: new Date(post.modifiedDate),
    changeFrequency: "monthly",
    priority: 0.7,
    images: [`${base}${post.image}`],
  }));

  return [
    {
      url: base,
      lastModified: lastEdited,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${base}/pet-care-app-for-couples`,
      lastModified: lastEdited,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${base}/pet-care-app-for-roommates`,
      lastModified: lastEdited,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${base}/pet-care-app-for-families`,
      lastModified: lastEdited,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${base}/blog`,
      lastModified: lastEdited,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    ...postUrls,
    ...competitors.map((c) => ({
      url: `${base}/compare/${c.slug}`,
      lastModified: lastEdited,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    {
      url: `${base}/tools`,
      lastModified: lastEdited,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    ...tools.map((tool) => ({
      url: `${base}${tool.href}`,
      lastModified: lastEdited,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    {
      url: `${base}/about`,
      lastModified: lastEdited,
      changeFrequency: "monthly",
      priority: 0.6,
    },
    {
      url: `${base}/android`,
      lastModified: lastEdited,
      changeFrequency: "monthly",
      priority: 0.6,
    },
    {
      url: `${base}/support`,
      lastModified: lastEdited,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${base}/privacy`,
      lastModified: lastEdited,
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: `${base}/terms`,
      lastModified: lastEdited,
      changeFrequency: "yearly",
      priority: 0.3,
    },
  ];
}
