import { MetadataRoute } from "next"
import { ISSUES } from "@/data/issues"
import { STATES } from "@/data/states"
import { BLOG_POSTS } from "@/data/blog"

const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://www.repairdemand.co"

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPages = [
    { url: BASE_URL, lastModified: new Date(), changeFrequency: "weekly" as const, priority: 1 },
    { url: `${BASE_URL}/pricing`, lastModified: new Date(), changeFrequency: "monthly" as const, priority: 0.8 },
    { url: `${BASE_URL}/letter`, lastModified: new Date(), changeFrequency: "monthly" as const, priority: 0.9 },
    { url: `${BASE_URL}/rights`, lastModified: new Date(), changeFrequency: "monthly" as const, priority: 0.8 },
    { url: `${BASE_URL}/blog`, lastModified: new Date(), changeFrequency: "weekly" as const, priority: 0.7 },
    { url: `${BASE_URL}/report`, lastModified: new Date(), changeFrequency: "monthly" as const, priority: 0.6 },
  ]

  const issuePages = ISSUES.map((issue) => ({
    url: `${BASE_URL}/issues/${issue.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }))

  const statePages = STATES.map((state) => ({
    url: `${BASE_URL}/states/${state.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }))

  const blogPages = BLOG_POSTS.map((post) => ({
    url: `${BASE_URL}/blog/${post.slug}`,
    lastModified: new Date(post.date),
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }))

  return [...staticPages, ...issuePages, ...statePages, ...blogPages]
}
