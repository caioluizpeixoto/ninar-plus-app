
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  History,
  PlusCircle,
  User,
  BookOpen,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useBabyData } from "@/contexts/baby-data-provider";

const navItems = [
  { href: "/dashboard", icon: LayoutDashboard, label: "Painel" },
  { href: "/history", icon: History, label: "Histórico" },
  { href: "/log", icon: PlusCircle, label: "Registrar", isCentral: true },
  { href: "/materiais", icon: BookOpen, label: "Materiais" },
  { href: "/profiles", icon: User, label: "Perfis" },
];

export function MobileBottomNav() {
  const pathname = usePathname();
  const { activeProfile } = useBabyData();

  if (!activeProfile) return null;

  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 h-16 bg-card border-t z-50">
      <nav className="grid grid-cols-5 h-full">
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <div
              key={item.href}
              className="flex justify-center items-center"
            >
              {item.isCentral ? (
                <Link
                  href={item.href}
                  className="relative flex flex-col items-center -mt-8"
                >
                  <div className="flex items-center justify-center w-16 h-16 bg-primary rounded-full text-primary-foreground shadow-lg">
                    <item.icon className="w-8 h-8" />
                  </div>
                  <span className="text-xs text-muted-foreground mt-1">
                    {item.label}
                  </span>
                </Link>
              ) : (
                <Link href={item.href} className="w-full">
                  <div
                    className={cn(
                      "flex flex-col items-center justify-center space-y-1 transition-colors h-full",
                      isActive
                        ? "text-primary"
                        : "text-muted-foreground hover:text-foreground"
                    )}
                  >
                    <item.icon className="w-6 h-6" />
                    <span className="text-xs">{item.label}</span>
                  </div>
                </Link>
              )}
            </div>
          );
        })}
      </nav>
    </div>
  );
}
