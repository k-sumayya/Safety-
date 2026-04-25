"use client";

import React from "react";
import { cn } from "@/lib/utils";
import type { BadgeVariant } from "@/types";

interface BadgeProps {
  variant?: BadgeVariant;
  label: React.ReactNode;
  dot?: boolean;
  className?: string;
  style?: React.CSSProperties;
}

const variantMap: Record<BadgeVariant, string> = {
  success: "bg-[#D1FAE5] text-[#059669]",
  warning: "bg-[#FFFBEB] text-[#D97706]",
  danger:  "bg-[#FEF2F2] text-[#DC2626]",
  info:    "bg-[#DBEAFE] text-[#2563EB]",
  neutral: "bg-[#F3F4F6] text-[#6B7280]",
  primary: "bg-[#EDE9FE] text-[#7C3AED]",
};

export function Badge({ variant = "neutral", label, dot = false, className, style }: BadgeProps) {
  return (
    <span 
      className={cn(
        "inline-flex items-center gap-1 px-[10px] py-[4px] rounded-full text-[11px] font-medium transition-colors",
        variantMap[variant],
        className
      )}
      style={style}
    >
      {dot && <span className="w-1.5 h-1.5 rounded-full bg-current" aria-hidden="true" />}
      {label}
    </span>
  );
}
