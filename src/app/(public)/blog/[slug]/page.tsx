import { notFound } from "next/navigation";
import { getPostBySlug, getPosts } from "@/services/content.service";
import { constructMetadata } from "@/lib/seo";
import { formatDate } from "@/lib/utils";
import Link from "next/link";
import { Calendar, User, ArrowRight, BookOpen, Share2 } from "lucide-react";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);

  if (!post) return {};

  return constructMetadata({
    title: post.seoTitle || `${post.title} | Adina Solar Blog`,
    description: post.seoDescription || post.excerpt,
    path: `/blog/${slug}`,
  });
}

export async function generateStaticParams() {
  const posts = await getPosts();
  return posts.map((p) => ({ slug: p.slug }));
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);

  if (!post) {
    notFound();
  }

  let tags: string[] = [];
  try {
    tags = JSON.parse(post.tags || "[]");
  } catch {
    tags = [];
  }

  return (
    <article className="py-12 sm:py-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Breadcrumb */}
        <div className="text-xs text-slate-500 flex items-center gap-2">
          <Link href="/" className="hover:text-amber-600">
            Home
          </Link>
          <span>/</span>
          <Link href="/blog" className="hover:text-amber-600">
            Blog
          </Link>
          <span>/</span>
          <span className="text-slate-900 font-semibold truncate max-w-xs">
            {post.title}
          </span>
        </div>

        {/* Article Header */}
        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <span className="text-xs font-bold uppercase tracking-wider text-amber-700 bg-amber-50 px-3 py-1 rounded-full border border-amber-200">
              {post.category || "Solar Guide"}
            </span>
            <div className="flex items-center gap-1.5 text-xs text-slate-500">
              <Calendar className="w-3.5 h-3.5" />
              <span>{formatDate(post.publishedAt || post.createdAt)}</span>
            </div>
            <div className="flex items-center gap-1.5 text-xs text-slate-500">
              <User className="w-3.5 h-3.5" />
              <span>By {post.author.name}</span>
            </div>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 tracking-tight leading-tight">
            {post.title}
          </h1>

          <p className="text-base sm:text-lg text-slate-600 leading-relaxed font-medium">
            {post.excerpt}
          </p>
        </div>

        {/* Content Box */}
        <div className="bg-white rounded-3xl p-8 sm:p-12 border border-slate-200 shadow-sm space-y-8">
          <div
            className="prose prose-slate max-w-none text-slate-700 leading-relaxed space-y-4"
            dangerouslySetInnerHTML={{ __html: post.content }}
          />

          {tags.length > 0 && (
            <div className="pt-6 border-t border-slate-100 flex flex-wrap items-center gap-2">
              <span className="text-xs font-semibold text-slate-500">Tags:</span>
              {tags.map((t) => (
                <span
                  key={t}
                  className="text-xs bg-slate-100 text-slate-700 px-3 py-1 rounded-full"
                >
                  #{t}
                </span>
              ))}
            </div>
          )}
        </div>

        {/* In-Article Solar Subsidy CTA */}
        <div className="bg-gradient-to-r from-amber-500 to-orange-500 rounded-3xl p-8 text-white flex flex-col sm:flex-row items-center justify-between gap-6 shadow-xl">
          <div className="space-y-1 text-center sm:text-left">
            <h3 className="text-xl font-bold">
              Ready to install rooftop solar in Ghaziabad or UP?
            </h3>
            <p className="text-xs text-amber-100">
              Get an accurate system sizing report and estimate your PM Surya Ghar subsidy.
            </p>
          </div>

          <Link
            href="/get-quote"
            className="bg-slate-950 hover:bg-slate-900 text-white font-bold py-3 px-6 rounded-xl text-sm shrink-0 shadow-md flex items-center gap-2"
          >
            <span>Request Free Quote</span>
            <ArrowRight className="w-4 h-4 text-amber-400" />
          </Link>
        </div>
      </div>
    </article>
  );
}
