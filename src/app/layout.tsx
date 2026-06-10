import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/sonner";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: {
    default: "Antigravity | Blog Pribadi",
    template: "%s | Antigravity",
  },
  description: "Sebuah platform blog pribadi dengan CMS built-in yang dibangun menggunakan Next.js dan Supabase.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" suppressHydrationWarning>
      <body className={`${inter.className} min-h-screen bg-zinc-50 text-zinc-900 antialiased dark:bg-zinc-950 dark:text-zinc-50 flex flex-col`}>
        {children}
        <Toaster />
      </body>
    </html>
  );
}
