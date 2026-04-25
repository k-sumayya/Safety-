"use client";

import React from "react";
import Link from "next/link";
import { Card, Badge } from "@/components/ui";
import { MapPin, Clock, IndianRupee, ShieldCheck, ShieldAlert, BadgeCheck, Wifi } from "lucide-react";

export interface JobData {
  id: string;
  type: "company" | "individual";
  title: string;
  employerName: string;
  employerLogo?: string;
  natureOfWork: string;
  location: string;
  hours: string;
  pay: string;
  rating: number;
  reviewsCount: number;
  trustScore: "High" | "Medium" | "Low";
  numericTrust: number;
  verified: boolean;
  isTech: boolean;
  workMode: "Remote" | "On-site" | "Hybrid";
  tags: string[];
}

interface JobCardProps {
  job: JobData;
}

const getInitialsColor = (name: string) => {
  const colors = ["bg-[#7C3AED]", "bg-[#059669]", "bg-[#D97706]", "bg-[#2563EB]", "bg-[#DB2777]"];
  const charCode = name.charCodeAt(0);
  return colors[charCode % colors.length];
};

export function JobCard({ job }: JobCardProps) {
  const trustColor = 
    job.trustScore === "High" ? "success" : 
    job.trustScore === "Medium" ? "warning" : "danger";

  const modeBadge = {
    "Remote": { bg: "bg-[#EFF6FF]", text: "text-[#2563EB]", icon: Wifi },
    "On-site": { bg: "bg-[#FFF7ED]", text: "text-[#C2410C]", icon: MapPin },
    "Hybrid": { bg: "bg-[#F5F3FF]", text: "text-[#7C3AED]", icon: Laptop }
  }[job.workMode];

  const riskBadge = {
    "High": { bg: "bg-[#ECFDF5]", text: "text-[#059669]", icon: ShieldCheck, label: "Low Risk" },
    "Medium": { bg: "bg-[#FFFBEB]", text: "text-[#D97706]", icon: ShieldAlert, label: "Med Risk" },
    "Low": { bg: "bg-[#FEF2F2]", text: "text-[#DC2626]", icon: ShieldAlert, label: "High Risk" }
  }[job.trustScore];

  return (
    <Link href={`/jobs/${job.id}`} className="block h-full no-underline">
      <Card accent={trustColor} padding="md" hoverable className="h-full flex flex-col gap-3 border-[#E5E7EB] border">
        {/* Badge Row */}
        <div className="flex flex-wrap items-center gap-1.5">
          <Badge 
            variant="neutral" 
            label={job.isTech ? "Tech" : "Non-Tech"} 
          />
          {job.verified && (
            <Badge 
              variant="success" 
              className="bg-[#D1FAE5] text-[#059669]"
              label={
                <span className="flex items-center gap-1">
                  <BadgeCheck size={11} /> Verified
                </span>
              } 
            />
          )}
          <Badge 
            variant="neutral"
            className={modeBadge.bg + " " + modeBadge.text}
            label={
              <span className="flex items-center gap-1">
                {React.createElement(modeBadge.icon, { size: 11 })} {job.workMode}
              </span>
            }
          />
        </div>

        {/* Title & Pay */}
        <div className="flex flex-col gap-1">
          <h3 className="text-[16px] font-semibold text-[#111827] line-clamp-1">{job.title}</h3>
          <div className="text-[14px] font-semibold text-[#7C3AED] flex items-center gap-0.5">
            <IndianRupee size={12} strokeWidth={2.5} /> {job.pay}
          </div>
        </div>

        {/* Info */}
        <div className="flex items-center gap-3 text-[13px] text-[#6B7280]">
          <span className="flex items-center gap-1">
            <MapPin size={12} /> {job.location}
          </span>
          <span className="flex items-center gap-1">
            <Clock size={12} /> {job.hours}
          </span>
        </div>

        <div className="mt-auto pt-3 border-t border-[#E5E7EB] flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className={`w-9 h-9 rounded-full flex items-center justify-center text-white text-[13px] font-semibold ${getInitialsColor(job.employerName)}`}>
              {job.employerName.substring(0, 2).toUpperCase()}
            </div>
            <div className="flex flex-col">
              <span className="text-[13px] font-semibold text-[#111827] line-clamp-1">{job.employerName}</span>
              <span className="text-[12px] font-medium text-[#6B7280] flex items-center gap-1">
                ★ Trust: {job.numericTrust}
              </span>
            </div>
          </div>

          <div className={`flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-medium ${riskBadge.bg} ${riskBadge.text}`}>
            {React.createElement(riskBadge.icon, { size: 11 })}
            {riskBadge.label}
          </div>
        </div>
      </Card>
    </Link>
  );
}

import { Laptop } from "lucide-react";
