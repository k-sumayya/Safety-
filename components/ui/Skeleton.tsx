"use client";

import React from "react";
import { cn } from "@/lib/utils";

// ── Block Skeleton ─────────────────────────────────────────────────────────────

interface SkeletonBlockProps {
  width?: string;
  height?: string;
  className?: string;
  rounded?: "sm" | "md" | "lg" | "full";
}

const roundedMap = {
  sm:   "rounded-sm",
  md:   "rounded-md",
  lg:   "rounded-lg",
  full: "rounded-full",
};

export function SkeletonBlock({
  width = "100%",
  height = "16px",
  className,
  rounded = "md",
}: SkeletonBlockProps) {
  return (
    <div
      className={cn("skeleton-block", roundedMap[rounded], className)}
      style={{ width, height }}
      aria-hidden="true"
    />
  );
}

// ── Circle Skeleton ────────────────────────────────────────────────────────────

interface SkeletonCircleProps {
  size?: number | string;
  className?: string;
}

export function SkeletonCircle({ size = 40, className }: SkeletonCircleProps) {
  const dim = typeof size === "number" ? `${size}px` : size;
  return (
    <div
      className={cn("skeleton-circle", className)}
      style={{ width: dim, height: dim }}
      aria-hidden="true"
    />
  );
}

// ── Compound: Card Skeleton ────────────────────────────────────────────────────

export function SkeletonCard() {
  return (
    <div className="skeleton-card" aria-busy="true" aria-label="Loading…">
      <div className="flex items-center gap-3 mb-3">
        <SkeletonCircle size={40} />
        <div className="flex-1 space-y-2">
          <SkeletonBlock height="14px" width="60%" />
          <SkeletonBlock height="12px" width="40%" />
        </div>
      </div>
      <SkeletonBlock height="12px" className="mb-2" />
      <SkeletonBlock height="12px" width="80%" className="mb-2" />
      <SkeletonBlock height="12px" width="55%" className="mb-4" />
      <div className="flex gap-2">
        <SkeletonBlock height="24px" width="64px" rounded="full" />
        <SkeletonBlock height="24px" width="64px" rounded="full" />
      </div>
    </div>
  );
}
