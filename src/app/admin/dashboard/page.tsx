import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { FileText, FileEdit, PlusCircle } from "lucide-react";
import Link from "next/link";

export default async function AdminDashboardPage() {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/admin/login");
  }

  // Mock data for now since we don't have real DB tables populated yet
  const stats = {
    published: 4,
    drafts: 2,
  };

  return (
    <div className="max-w-5xl mx-auto space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
            Dashboard
          </h1>
          <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
            Selamat datang, <span className="font-medium text-zinc-900 dark:text-zinc-300">{user.email}</span>. Berikut adalah ringkasan blog Anda.
          </p>
        </div>
        <Button asChild className="shrink-0 gap-2">
          <Link href="/admin/posts/new">
            <PlusCircle className="w-4 h-4" />
            Buat Artikel Baru
          </Link>
        </Button>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Total Artikel Published
            </CardTitle>
            <FileText className="h-4 w-4 text-zinc-500 dark:text-zinc-400" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.published}</div>
            <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1">
              Artikel yang sudah terbit di publik
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Total Draft
            </CardTitle>
            <FileEdit className="h-4 w-4 text-zinc-500 dark:text-zinc-400" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.drafts}</div>
            <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1">
              Artikel yang belum diterbitkan
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
