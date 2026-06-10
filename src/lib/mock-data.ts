export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  coverImage?: string;
  status: 'draft' | 'published';
  publishedAt: string;
  category: {
    id: string;
    name: string;
    slug: string;
  };
  tags: {
    id: string;
    name: string;
    slug: string;
  }[];
  readingTime: string;
}

export const mockPosts: BlogPost[] = [
  {
    id: '1',
    title: 'Membangun Blog Pribadi dengan Next.js 15 dan Supabase',
    slug: 'membangun-blog-pribadi-nextjs-15',
    excerpt: 'Panduan lengkap langkah demi langkah membangun blog yang super cepat dan mudah dikelola menggunakan Next.js App Router dan Supabase.',
    content: '...',
    coverImage: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=2070&auto=format&fit=crop',
    status: 'published',
    publishedAt: '2026-06-10T10:00:00Z',
    category: { id: 'c1', name: 'Tutorial', slug: 'tutorial' },
    tags: [
      { id: 't1', name: 'Next.js', slug: 'nextjs' },
      { id: 't2', name: 'Supabase', slug: 'supabase' }
    ],
    readingTime: '5 min read'
  },
  {
    id: '2',
    title: 'Mengapa Tailwind CSS adalah Pilihan Terbaik untuk UI Modern',
    slug: 'mengapa-tailwind-css-pilihan-terbaik',
    excerpt: 'Membahas alasan mengapa Tailwind CSS menjadi standar industri untuk styling web modern dan bagaimana ia meningkatkan produktivitas developer.',
    content: '...',
    coverImage: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?q=80&w=2070&auto=format&fit=crop',
    status: 'published',
    publishedAt: '2026-06-05T08:30:00Z',
    category: { id: 'c2', name: 'Opini', slug: 'opini' },
    tags: [
      { id: 't3', name: 'CSS', slug: 'css' },
      { id: 't4', name: 'Tailwind', slug: 'tailwind' }
    ],
    readingTime: '4 min read'
  },
  {
    id: '3',
    title: 'Pentingnya Minimalisme dalam Desain Antarmuka',
    slug: 'pentingnya-minimalisme-dalam-desain',
    excerpt: 'Bagaimana mengurangi elemen visual yang tidak perlu dapat memberikan pengalaman pengguna yang jauh lebih fokus dan intuitif.',
    content: '...',
    coverImage: 'https://images.unsplash.com/photo-1499951360447-b19be8fe80f5?q=80&w=2070&auto=format&fit=crop',
    status: 'published',
    publishedAt: '2026-05-28T14:15:00Z',
    category: { id: 'c3', name: 'Desain', slug: 'desain' },
    tags: [
      { id: 't5', name: 'UI/UX', slug: 'ui-ux' },
      { id: 't6', name: 'Minimalism', slug: 'minimalism' }
    ],
    readingTime: '6 min read'
  },
  {
    id: '4',
    title: 'Eksplorasi Fitur Server Components di Next.js',
    slug: 'eksplorasi-fitur-server-components',
    excerpt: 'Mengupas tuntas cara kerja React Server Components dan kapan waktu yang tepat untuk menggunakannya di aplikasi kita.',
    content: '...',
    status: 'published',
    publishedAt: '2026-05-20T09:00:00Z',
    category: { id: 'c1', name: 'Tutorial', slug: 'tutorial' },
    tags: [
      { id: 't1', name: 'Next.js', slug: 'nextjs' },
      { id: 't7', name: 'React', slug: 'react' }
    ],
    readingTime: '7 min read'
  }
];
