"use client";

import React from "react";
import { cn } from "@/lib/utils";

interface CardProps {
  children: React.ReactNode;
  className?: string;
  padding?: "none" | "sm" | "md" | "lg";
  hoverable?: boolean;
  accent?: "primary" | "success" | "warning" | "danger" | "none";
  style?: React.CSSProperties;
}

const paddingMap = {
  none: "p-0",
  sm: "p-3",
  md: "p-4",
  lg: "p-6",
};

const accentMap = {
  primary: "border-l-[3px] border-l-[#7C3AED]",
  success: "border-l-[3px] border-l-[#059669]",
  warning: "border-l-[3px] border-l-[#D97706]",
  danger:  "border-l-[3px] border-l-[#DC2626]",
  none: "",
};

export function Card({ 
  children, 
  className, 
  padding = "md", 
  hoverable = false,
  accent = "none",
  style
}: CardProps) {
  return (
    <div 
      className={cn(
        "bg-white border border-[#E5E7EB] rounded-[12px] transition-all",
        paddingMap[padding],
        accentMap[accent],
        hoverable && "hover:bg-[#F9FAFB] cursor-pointer",
        className
      )}
      style={style}
    >
      {children}
    </div>
  );
}
