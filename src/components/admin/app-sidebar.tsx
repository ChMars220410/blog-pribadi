"use client";

import {
  LayoutDashboard,
  FileText,
  Tags,
  FolderOpen,
  LogOut,
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";

const navItems = [
  { title: "Dashboard", url: "/admin/dashboard", icon: LayoutDashboard },
  { title: "Artikel", url: "/admin/posts", icon: FileText },
  { title: "Kategori", url: "/admin/categories", icon: FolderOpen },
  { title: "Tag", url: "/admin/tags", icon: Tags },
];

export function AppSidebar() {
  const pathname = usePathname();

  return (
    <Sidebar>
      <SidebarHeader className="p-4 border-b">
        <Link href="/" className="text-xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
          Antigravity<span className="text-zinc-500">.</span>
        </Link>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Menu Utama</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {navItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild isActive={pathname === item.url}>
                    <Link href={item.url}>
                      <item.icon className="w-4 h-4 mr-2" />
                      <span>{item.title}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter className="p-4 border-t">
        <SidebarMenu>
          <SidebarMenuItem>
            <form action="/admin/login" method="POST">
              <SidebarMenuButton asChild>
                <button type="submit" formAction={async () => {
                   // This is a client component, we should ideally use a server action directly
                   // or a dedicated API route. We will wire up the actual logout action later
                   // or we can import the logout action here if we move it to a separate file.
                   // For now, let's just make it a link to a logout route or handle it simply.
                }} className="w-full text-red-600 hover:text-red-700 dark:text-red-400 dark:hover:text-red-300">
                  <LogOut className="w-4 h-4 mr-2" />
                  <span>Logout</span>
                </button>
              </SidebarMenuButton>
            </form>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  );
}
