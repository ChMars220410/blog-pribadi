import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/admin/app-sidebar";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <SidebarProvider>
      <AppSidebar />
      <main className="flex-1 w-full flex flex-col min-h-screen bg-zinc-50 dark:bg-zinc-950">
        <header className="sticky top-0 z-10 flex h-14 items-center gap-4 border-b bg-white px-4 dark:bg-zinc-950">
          <SidebarTrigger />
          <h1 className="text-sm font-medium">Panel Admin</h1>
        </header>
        <div className="flex-1 p-6 lg:p-8">
          {children}
        </div>
      </main>
    </SidebarProvider>
  );
}
