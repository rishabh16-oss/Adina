import { getPosts } from "@/services/content.service";
import { constructMetadata } from "@/lib/seo";
import { formatDate } from "@/lib/utils";
import Link from "next/link";
import { BookOpen, Calendar, ArrowRight, Tag, User } from "lucide-react";

export const metadata = constructMetadata({
  title: "Solar Blog & Guides | Ghaziabad, UP Solar Installation Tips",
  description:
    "Expert articles and guides on rooftop solar panel installation costs, PM Surya Ghar subsidies, net metering policies, and solar technology in Uttar Pradesh & NCR.",
  path: "/blog",
});

export default async function BlogPage() {
  const posts = await getPosts();

  return (
    <div className="py-12 sm:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-amber-100 text-amber-900 border border-amber-200">
            <BookOpen className="w-3.5 h-3.5 text-amber-600" />
            <span>Solar Knowledge Hub</span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-black text-slate-900 tracking-tight">
            Latest Solar Articles & Consumer Guides
          </h1>
          <p className="text-base sm:text-lg text-slate-600">
            Stay informed on solar subsidies, net metering updates, panel technologies,
            and smart energy management in Uttar Pradesh and Delhi NCR.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {posts.map((post) => (
            <article
              key={post.slug}
              className="bg-white rounded-3xl overflow-hidden border border-slate-200/90 shadow-sm hover:shadow-xl transition-all group flex flex-col justify-between"
            >
              <div className="p-7 space-y-4">
                <div className="flex items-center justify-between text-xs text-slate-500">
                  <span className="font-bold text-amber-600 bg-amber-50 px-2.5 py-1 rounded-md">
                    {post.category || "Solar News"}
                  </span>
                  <div className="flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5" />
                    <span>{formatDate(post.publishedAt || post.createdAt)}</span>
                  </div>
                </div>

                <h2 className="text-xl font-bold text-slate-900 group-hover:text-amber-600 transition-colors leading-snug">
                  <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                </h2>

                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed line-clamp-3">
                  {post.excerpt}
                </p>
              </div>

              <div className="p-7 pt-0 border-t border-slate-100 flex items-center justify-between mt-4">
                <Link
                  href={`/blog/${post.slug}`}
                  className="text-xs font-bold text-amber-600 hover:text-amber-700 flex items-center gap-1"
                >
                  <span>Read Full Article</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
                <div className="text-[11px] text-slate-400 flex items-center gap-1">
                  <User className="w-3 h-3" />
                  <span>{post.author.name}</span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
