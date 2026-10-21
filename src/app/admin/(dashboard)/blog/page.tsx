import { getPosts } from "@/services/content.service";
import { BlogManager } from "@/components/admin/BlogManager";

export default async function AdminBlogPage() {
  const posts = await getPosts({ publishedOnly: false });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
          Blog & Content Marketing
        </h1>
        <p className="text-xs sm:text-sm text-slate-400 mt-1">
          Publish solar guides, manage drafts, and delete articles to optimize local SEO in Ghaziabad and UP.
        </p>
      </div>

      <BlogManager initialPosts={posts as any} />
    </div>
  );
}
