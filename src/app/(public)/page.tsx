import { mockPosts } from "@/lib/mock-data";
import { PostCard } from "@/components/blog/post-card";
import Link from "next/link";

export default function Home() {
  const publishedPosts = mockPosts.filter((post) => post.status === "published");

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20 lg:py-24">
      {/* Hero Section */}
      <section className="mb-16 md:mb-24 text-center max-w-3xl mx-auto flex flex-col items-center">
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight text-zinc-900 dark:text-zinc-50 mb-6 leading-tight">
          Menulis, Berbagi, <br className="hidden md:block" />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-zinc-500 to-zinc-800 dark:from-zinc-400 dark:to-zinc-200">
            dan Menginspirasi.
          </span>
        </h1>
        <p className="text-lg md:text-xl text-zinc-600 dark:text-zinc-400 mb-8 leading-relaxed max-w-2xl">
          Selamat datang di jurnal digital saya. Di sini, saya berbagi pandangan, tutorial, dan cerita seputar pengembangan web, desain, dan teknologi.
        </p>
        <div className="flex gap-4">
          <Link
            href="/about"
            className="inline-flex items-center justify-center rounded-full bg-zinc-900 px-6 py-3 text-sm font-medium text-white shadow-sm transition-colors hover:bg-zinc-800 focus:outline-none focus:ring-2 focus:ring-zinc-900 focus:ring-offset-2 dark:bg-zinc-50 dark:text-zinc-900 dark:hover:bg-zinc-200 dark:focus:ring-zinc-50"
          >
            Tentang Penulis
          </Link>
          <a
            href="#articles"
            className="inline-flex items-center justify-center rounded-full border border-zinc-200 bg-white px-6 py-3 text-sm font-medium text-zinc-900 shadow-sm transition-colors hover:bg-zinc-50 focus:outline-none focus:ring-2 focus:ring-zinc-900 focus:ring-offset-2 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-50 dark:hover:bg-zinc-900 dark:focus:ring-zinc-50"
          >
            Mulai Membaca
          </a>
        </div>
      </section>

      {/* Post Grid Section */}
      <section id="articles" className="scroll-mt-24">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
            Artikel Terbaru
          </h2>
          <Link
            href="/category/tutorial"
            className="text-sm font-medium text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-50"
          >
            Lihat semua &rarr;
          </Link>
        </div>
        
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {publishedPosts.map((post) => (
            <PostCard key={post.id} post={post} />
          ))}
        </div>
      </section>
    </div>
  );
}
