"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarFooter,
} from "@/components/ui/sidebar";
import { ProfileSwitcher } from "@/components/profile-switcher";
import {
  Baby,
  LayoutDashboard,
  History,
  Music,
  Sparkles,
  BookOpen,
  User,
  PlusCircle,
} from "lucide-react";
import { useBabyData } from "@/contexts/baby-data-provider";
import { Button } from "./ui/button";

const navItems = [
  { href: "/dashboard", icon: LayoutDashboard, label: "Painel" },
  { href: "/history", icon: History, label: "Histórico" },
  { href: "/sounds", icon: Music, label: "Sons Relaxantes" },
  { href: "/suggestions", icon: Sparkles, label: "Sugestões da IA" },
  { href: "/materiais", icon: BookOpen, label: "Materiais" },
  { href: "/profiles", icon: User, label: "Perfis" },
];

export function AppSidebar() {
  const pathname = usePathname();
  const { activeProfile } = useBabyData();

  return (
    <Sidebar>
      <SidebarHeader>
        <div className="flex items-center gap-2 p-2">
          <Baby className="w-8 h-8 text-primary" />
          <span className="font-bold text-lg font-headline">
            Ninar+
          </span>
        </div>
        <ProfileSwitcher />
      </SidebarHeader>

      <SidebarContent className="p-2">
        {activeProfile && (
          <Button asChild className="w-full mb-4">
            <Link href="/log">
              <PlusCircle className="mr-2 h-4 w-4" />
              Registrar Atividade
            </Link>
          </Button>
        )}

        <SidebarMenu>
          {navItems.map((item) => (
            <SidebarMenuItem key={item.href}>
              <SidebarMenuButton
                isActive={pathname === item.href}
                tooltip={item.label}
                asChild
              >
                <Link href={item.href} className="flex items-center gap-2">
                  <item.icon className="h-4 w-4" />
                  <span>{item.label}</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarContent>

      <SidebarFooter></SidebarFooter>
    </Sidebar>
  );
}
