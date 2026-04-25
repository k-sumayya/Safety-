"use client";

import React from "react";
import Link from "next/link";
import { Badge, Avatar } from "@/components/ui";
import { Search, ShieldCheck, BadgeCheck, Star, IndianRupee, MapPin, ArrowRight } from "lucide-react";

export default function HomePage() {
  const featuredJobs = [
    { id: "1", title: "Frontend Developer (React)", employerName: "TechNova Pvt Ltd", location: "Remote", pay: "800–1,200/hr", trustScore: "High", numericTrust: 91, verified: true },
    { id: "4", title: "Graphic Designer", employerName: "PixelHouse Studio", location: "Remote", pay: "500–900/hr", trustScore: "High", numericTrust: 94, verified: true },
    { id: "9", title: "Wedding Photographer", employerName: "Moments Studio", location: "Goa", pay: "5k–8k/event", trustScore: "High", numericTrust: 92, verified: true },
    { id: "14", title: "Yoga Instructor", employerName: "WellnessHub", location: "Hyderabad", pay: "500–800/session", trustScore: "High", numericTrust: 95, verified: true },
  ];

  return (
    <div className="bg-[#F3F4F6] min-h-screen">
      {/* Hero */}
      <div className="bg-white border-b border-[#E5E7EB] pt-12 pb-16 px-4 md:px-8">
        <div className="max-w-[800px] mx-auto text-center">
          <div className="inline-flex items-center gap-2 bg-[#D1FAE5] text-[#059669] px-4 py-1.5 rounded-full text-[13px] font-semibold mb-8">
            <ShieldCheck size={16} /> Trusted by 14,000+ women
          </div>
          <h1 className="text-[36px] md:text-[48px] font-extrabold text-[#111827] leading-tight mb-6">
            Work safely. Earn confidently.
          </h1>
          <p className="text-[16px] md:text-[18px] text-[#6B7280] mb-10 max-w-[600px] mx-auto">
            The exclusive freelance platform designed for women. Verified clients, escrow payments, and real-time safety tracking.
          </p>

          <div className="relative max-w-[600px] mx-auto group">
            <Search size={20} className="absolute left-5 top-1/2 -translate-y-1/2 text-[#6B7280] group-focus-within:text-[#7C3AED] transition-colors" />
            <input 
              type="text" 
              placeholder="What are you looking for?" 
              className="w-full h-14 pl-14 pr-32 bg-white border border-[#E5E7EB] rounded-full text-[16px] shadow-sm focus:outline-none focus:border-[#7C3AED] focus:ring-4 focus:ring-[#EDE9FE] transition-all"
            />
            <button className="absolute right-2 top-2 bottom-2 bg-[#7C3AED] text-white px-6 rounded-full text-[15px] font-bold hover:bg-[#6D28D9] transition-colors">
              Search
            </button>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="max-w-[1000px] mx-auto px-4 md:px-8 -translate-y-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-white border border-[#E5E7EB] rounded-xl p-6 text-center">
            <div className="text-[32px] font-extrabold text-[#7C3AED] mb-1">₹4Cr+</div>
            <div className="text-[12px] font-bold text-[#6B7280] uppercase tracking-wider flex items-center justify-center gap-1.5">
              <IndianRupee size={14} /> Paid to Women
            </div>
          </div>
          <div className="bg-white border border-[#E5E7EB] rounded-xl p-6 text-center">
            <div className="text-[32px] font-extrabold text-[#059669] mb-1">100%</div>
            <div className="text-[12px] font-bold text-[#6B7280] uppercase tracking-wider flex items-center justify-center gap-1.5">
              <BadgeCheck size={14} /> Verified Clients
            </div>
          </div>
          <div className="bg-white border border-[#E5E7EB] rounded-xl p-6 text-center">
            <div className="text-[32px] font-extrabold text-[#D97706] mb-1">4.8</div>
            <div className="text-[12px] font-bold text-[#6B7280] uppercase tracking-wider flex items-center justify-center gap-1.5">
              <Star size={14} fill="#D97706" /> Average Rating
            </div>
          </div>
        </div>
      </div>

      {/* Featured Jobs */}
      <div className="max-w-[1000px] mx-auto px-4 md:px-8 pb-16">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-[24px] font-bold text-[#111827]">Featured Jobs</h2>
          <Link href="/jobs" className="text-[#7C3AED] text-[14px] font-bold flex items-center gap-1.5 hover:underline">
            See all jobs <ArrowRight size={16} />
          </Link>
        </div>

        <div className="flex flex-col gap-3">
          {featuredJobs.map(job => (
            <Link key={job.id} href={`/jobs/${job.id}`} className="block group no-underline">
              <div className="bg-white border border-[#E5E7EB] rounded-xl p-4 flex flex-col md:flex-row md:items-center justify-between gap-4 hover:border-[#7C3AED] transition-colors">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-[#EDE9FE] text-[#7C3AED] flex items-center justify-center font-bold text-[18px] border border-[#E5E7EB]">
                    {job.employerName.substring(0, 2).toUpperCase()}
                  </div>
                  <div>
                    <h3 className="text-[16px] font-bold text-[#111827] group-hover:text-[#7C3AED] transition-colors flex items-center gap-2">
                      {job.title} {job.verified && <BadgeCheck size={16} className="text-[#059669]" />}
                    </h3>
                    <div className="flex items-center gap-2 mt-1">
                      <span className="text-[13px] font-medium text-[#111827]">{job.employerName}</span>
                      <span className="w-1 h-1 bg-[#D1D5DB] rounded-full" />
                      <span className="text-[12px] text-[#6B7280] flex items-center gap-1">
                        <Star size={12} fill="#D97706" className="text-[#D97706]" /> {job.numericTrust} Trust Score
                      </span>
                    </div>
                  </div>
                </div>

                <div className="flex flex-row md:flex-col items-center md:items-end justify-between md:justify-center gap-2">
                  <div className="text-[15px] font-bold text-[#7C3AED] flex items-center gap-0.5">
                    <IndianRupee size={14} strokeWidth={2.5} /> {job.pay}
                  </div>
                  <div className="flex items-center gap-2 text-[12px] text-[#6B7280]">
                    <span className="flex items-center gap-1"><MapPin size={14} /> {job.location}</span>
                    <Badge variant="success" label="Low Risk" className="bg-[#ECFDF5] text-[#059669] text-[10px] px-2 py-0.5" />
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
