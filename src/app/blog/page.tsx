import Link from "next/link"
import type { Metadata } from "next"
import { BLOG_POSTS } from "@/data/blog"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export const metadata: Metadata = {
  title: "Blog — Tenant Rights & Repair Guides",
  description:
    "Practical guides on tenant rights, repair demand letters, rent withholding, and how to deal with landlord repair issues.",
}

export default function BlogIndexPage() {
  return (
    <div className="bg-gray-50 py-12">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-bold text-gray-900 sm:text-4xl">
          Tenant Rights &amp; Repair Guides
        </h1>
        <p className="mt-4 text-lg text-gray-600">
          Practical, plain-language guides to help you understand your rights and
          get repairs done.
        </p>

        <div className="mt-10 space-y-6">
          {BLOG_POSTS.map((post) => (
            <Link key={post.slug} href={`/blog/${post.slug}`}>
              <Card className="hover:shadow-md hover:border-blue-200 transition-all cursor-pointer">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-blue-600">
                      {post.title}
                    </CardTitle>
                    <time
                      className="text-sm text-gray-400 flex-shrink-0 ml-4"
                      dateTime={post.date}
                    >
                      {new Date(post.date).toLocaleDateString("en-US", {
                        year: "numeric",
                        month: "long",
                        day: "numeric",
                      })}
                    </time>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600">{post.description}</p>
                  <span className="mt-3 inline-block text-sm font-semibold text-blue-600">
                    Read More &rarr;
                  </span>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </div>
  )
}
