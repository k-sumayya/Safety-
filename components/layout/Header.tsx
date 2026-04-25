"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { Bell } from "lucide-react";

export function Header() {
  const pathname = usePathname();

  const hiddenRoutes = ["/welcome", "/signup", "/login", "/verify", "/onboarding"];
  if (hiddenRoutes.some(route => pathname.startsWith(route))) return null;

  const navItems = [
    { label: "Home", href: "/" },
    { label: "Jobs", href: "/jobs" },
    { label: "Orders", href: "/orders" },
    { label: "Community", href: "/community" },
    { label: "Safety", href: "/safety" },
    { label: "Profile", href: "/profile" },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 h-[60px] bg-white border-b border-[#E5E7EB] z-50 flex items-center px-4 md:px-8">
      <div className="flex items-center justify-between w-full max-w-[1200px] mx-auto">
        {/* Logo */}
        <Link href="/" className="text-[20px] font-extrabold text-[#7C3AED]">
          SheBuilds
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-1">
          {navItems.map(({ label, href }) => {
            const active = pathname === href || (href !== "/" && pathname.startsWith(href));
            return (
              <Link
                key={href}
                href={href}
                className={cn(
                  "px-3 py-1.5 rounded-full text-[14px] font-medium transition-colors",
                  active 
                    ? "bg-[#EDE9FE] text-[#7C3AED]" 
                    : "text-[#6B7280] hover:text-[#111827]"
                )}
              >
                {label}
              </Link>
            );
          })}
        </nav>

        {/* Right actions */}
        <div className="flex items-center gap-4">
          <Link 
            href="/safety" 
            className="bg-[#DC2626] text-white px-3 py-1.5 rounded-full text-[13px] font-bold flex items-center gap-1.5 hover:bg-[#B91C1C] transition-colors"
          >
            <div className="w-2 h-2 bg-white rounded-full animate-pulse" />
            SOS
          </Link>

          <button className="text-[#6B7280] hover:text-[#111827] transition-colors p-1 relative">
            <Bell size={20} />
            <div className="absolute top-1 right-1 w-2 h-2 bg-[#DC2626] rounded-full border-2 border-white" />
          </button>

          <Link href="/profile" className="flex items-center justify-center w-9 h-9 rounded-full bg-[#7C3AED] text-white text-[13px] font-semibold border border-[#E5E7EB]">
            SA
          </Link>
        </div>
      </div>
    </header>
  );
}
