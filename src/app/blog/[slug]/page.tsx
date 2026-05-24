import Link from "next/link"
import { notFound } from "next/navigation"
import type { Metadata } from "next"
import { BLOG_POSTS, getBlogPostBySlug } from "@/data/blog"
import { Button } from "@/components/ui/button"

export function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({ slug: post.slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const post = getBlogPostBySlug(slug)
  if (!post) return { title: "Post Not Found" }
  return {
    title: post.title,
    description: post.description,
  }
}

function formatContent(content: string): string {
  const blocks = content.split("\n\n")
  const html: string[] = []
  let inUl = false
  let inOl = false

  for (const block of blocks) {
    const trimmed = block.trim()
    if (!trimmed) continue

    // Close any open lists if this block is not a list item
    const isUnorderedItem = trimmed.startsWith("- ")
    const isOrderedItem = /^\d+\.\s/.test(trimmed)

    if (!isUnorderedItem && inUl) {
      html.push("</ul>")
      inUl = false
    }
    if (!isOrderedItem && inOl) {
      html.push("</ol>")
      inOl = false
    }

    if (trimmed.startsWith("## ")) {
      const heading = trimmed
        .slice(3)
        .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
      html.push(`<h2 class="text-2xl font-bold text-gray-900 mt-8 mb-4">${heading}</h2>`)
    } else if (isUnorderedItem) {
      // Handle multiline unordered list blocks
      const items = trimmed.split("\n")
      if (!inUl) {
        html.push('<ul class="list-disc pl-6 space-y-2 text-gray-700">')
        inUl = true
      }
      for (const item of items) {
        const text = item
          .replace(/^- /, "")
          .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
        html.push(`<li>${text}</li>`)
      }
    } else if (isOrderedItem) {
      const items = trimmed.split("\n")
      if (!inOl) {
        html.push('<ol class="list-decimal pl-6 space-y-2 text-gray-700">')
        inOl = true
      }
      for (const item of items) {
        const text = item
          .replace(/^\d+\.\s/, "")
          .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
        html.push(`<li>${text}</li>`)
      }
    } else {
      const paragraph = trimmed.replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
      html.push(`<p class="text-gray-700 leading-relaxed">${paragraph}</p>`)
    }
  }

  // Close any remaining open lists
  if (inUl) html.push("</ul>")
  if (inOl) html.push("</ol>")

  return html.join("\n")
}

export default async function Page({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const post = getBlogPostBySlug(slug)
  if (!post) notFound()

  return (
    <div className="bg-gray-50 py-12">
      <article className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <time className="text-sm text-gray-400" dateTime={post.date}>
            {new Date(post.date).toLocaleDateString("en-US", {
              year: "numeric",
              month: "long",
              day: "numeric",
            })}
          </time>
          <h1 className="mt-2 text-3xl font-bold text-gray-900 sm:text-4xl">
            {post.title}
          </h1>
        </div>

        <div
          className="prose prose-gray max-w-none space-y-4"
          dangerouslySetInnerHTML={{ __html: formatContent(post.content) }}
        />

        <div className="mt-12 rounded-xl border bg-blue-50 border-blue-200 p-8 text-center">
          <h2 className="text-xl font-bold text-gray-900">
            Ready to Take Action?
          </h2>
          <p className="mt-2 text-gray-600">
            Generate a formal demand letter citing your state&apos;s specific
            habitability laws. Create a legal paper trail and get repairs done.
          </p>
          <Button asChild size="lg" className="mt-4">
            <Link href="/letter">Generate Your Demand Letter</Link>
          </Button>
        </div>

        <div className="mt-8">
          <Link
            href="/blog"
            className="text-sm font-semibold text-blue-600 hover:text-blue-800"
          >
            &larr; Back to all articles
          </Link>
        </div>
      </article>
    </div>
  )
}
