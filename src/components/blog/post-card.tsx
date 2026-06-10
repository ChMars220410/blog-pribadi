import Link from "next/link";
import Image from "next/image";
import { BlogPost } from "@/lib/mock-data";

export function PostCard({ post }: { post: BlogPost }) {
  const date = new Date(post.publishedAt).toLocaleDateString("id-ID", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <article className="group flex flex-col items-start justify-between rounded-2xl border border-zinc-200 bg-white p-4 transition-all hover:shadow-lg dark:border-zinc-800 dark:bg-zinc-950">
      {post.coverImage && (
        <Link href={`/${post.slug}`} className="relative mb-6 h-48 w-full overflow-hidden rounded-xl bg-zinc-100 dark:bg-zinc-800">
          <Image
            src={post.coverImage}
            alt={post.title}
            fill
            className="object-cover transition-transform duration-300 group-hover:scale-105"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
        </Link>
      )}
      
      <div className="flex items-center gap-x-4 text-xs">
        <time dateTime={post.publishedAt} className="text-zinc-500 dark:text-zinc-400">
          {date}
        </time>
        <Link
          href={`/category/${post.category.slug}`}
          className="relative z-10 rounded-full bg-zinc-100 px-3 py-1.5 font-medium text-zinc-600 hover:bg-zinc-200 dark:bg-zinc-800 dark:text-zinc-300 dark:hover:bg-zinc-700"
        >
          {post.category.name}
        </Link>
      </div>
      
      <div className="group relative max-w-xl">
        <h3 className="mt-4 text-xl font-semibold leading-tight text-zinc-900 group-hover:text-zinc-600 dark:text-zinc-50 dark:group-hover:text-zinc-300">
          <Link href={`/${post.slug}`}>
            <span className="absolute inset-0" />
            {post.title}
          </Link>
        </h3>
        <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
          {post.excerpt}
        </p>
      </div>
    </article>
  );
}
