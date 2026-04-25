"use client";

import React from "react";
import Image from "next/image";
import { cn, getInitials } from "@/lib/utils";

type AvatarSize = "xs" | "sm" | "md" | "lg" | "xl";

interface AvatarProps {
  name: string;
  src?: string | null;
  size?: AvatarSize;
  isOnline?: boolean;
  isVerified?: boolean;
  className?: string;
}

const sizeMap: Record<AvatarSize, { dim: string; text: string; px: number }> = {
  xs: { dim: "w-6 h-6",   text: "text-[10px]", px: 24 },
  sm: { dim: "w-8 h-8",   text: "text-xs",     px: 32 },
  md: { dim: "w-10 h-10", text: "text-sm",     px: 40 },
  lg: { dim: "w-12 h-12", text: "text-base",   px: 48 },
  xl: { dim: "w-16 h-16", text: "text-lg",     px: 64 },
};

export function Avatar({ name, src, size = "md", isOnline, isVerified, className }: AvatarProps) {
  const { dim, text, px } = sizeMap[size];
  const initials = getInitials(name);

  return (
    <div className={cn("avatar-wrapper", dim, className)}>
      {src ? (
        <Image
          src={src}
          alt={name}
          width={px}
          height={px}
          className="avatar-img"
        />
      ) : (
        <span className={cn("avatar-initials", text)} aria-label={name}>
          {initials}
        </span>
      )}
      {isOnline && <span className="avatar-online-dot" aria-label="Online" />}
      {isVerified && (
        <span className="avatar-verified-badge" aria-label="Verified">
          <svg width="8" height="8" viewBox="0 0 24 24" fill="white">
            <path d="M20 6L9 17l-5-5" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" fill="none" />
          </svg>
        </span>
      )}
    </div>
  );
}
