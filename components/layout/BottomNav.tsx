"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { Home, Briefcase, ClipboardList, Users, Shield, UserCircle } from "lucide-react";

const navItems = [
  { label: "Home", href: "/", icon: Home },
  { label: "Jobs", href: "/jobs", icon: Briefcase },
  { label: "Orders", href: "/orders", icon: ClipboardList },
  { label: "Community", href: "/community", icon: Users },
  { label: "Safety", href: "/safety", icon: Shield },
  { label: "Profile", href: "/profile", icon: UserCircle },
];

export function BottomNav() {
  const pathname = usePathname();

  const hiddenRoutes = ["/welcome", "/signup", "/login", "/verify", "/onboarding"];
  if (hiddenRoutes.some(route => pathname.startsWith(route))) return null;

  return (
    <nav className="bottom-nav" aria-label="Mobile navigation">
      {navItems.map(({ label, href, icon: Icon }) => {
        const active = pathname === href || (href !== "/" && pathname.startsWith(href));
        return (
          <Link key={href} href={href} className={cn("bottom-nav-item", active && "bottom-nav-item-active")}>
            <span className="bottom-nav-icon"><Icon size={20} /></span>
            <span className="bottom-nav-label">{label}</span>
            {active && <span className="bottom-nav-indicator" aria-hidden="true" />}
          </Link>
        );
      })}
    </nav>
  );
}
