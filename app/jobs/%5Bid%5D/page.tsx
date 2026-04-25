"use client";

import React from "react";
import { useRouter } from "next/navigation";
import { Badge, Card, Avatar } from "@/components/ui";
import { 
  ChevronLeft, MapPin, Clock, IndianRupee, ShieldCheck, ShieldAlert, Star, 
  BadgeCheck, Code2, Hammer, Calendar, Briefcase, Flag, MessageCircle, Phone
} from "lucide-react";

const MOCK_JOB_DETAIL = {
  id: "1",
  type: "company",
  title: "Senior UI/UX Designer",
  employerName: "TechNova Pvt Ltd",
  location: "Remote",
  hours: "10 AM–6 PM",
  duration: "3 Months",
  pay: "800–1,200/hr",
  description: "We are looking for an experienced UI/UX Designer to lead the redesign of our core mobile application. You will be working closely with our product and engineering teams to deliver a seamless, modern, and accessible user experience.",
  rating: 4.8,
  reviewsCount: 124,
  trustScore: "High",
  numericTrust: 95,
  verified: true,
  isTech: true,
  workMode: "Remote",
  tags: ["UI/UX", "Figma", "Design Systems"],
  trustDetails: {
    riskLevel: "Low",
    communityReports: 0,
    paymentReliability: "Always pays on time",
  },
  reviews: [
    { id: "r1", user: "Aisha M.", isVerified: true, rating: 5, date: "1w ago", text: "Incredible client. Crystal clear requirements, and payment was released exactly on schedule.", tags: ["Paid on time", "Professional"] },
    { id: "r2", user: "Priya K.", isVerified: true, rating: 5, date: "2w ago", text: "Very professional team. The communication was excellent through the whole project.", tags: ["Clear instructions"] },
  ],
  chart: [
    { stars: "5★", pct: 65 },
    { stars: "4★", pct: 20 },
    { stars: "3★", pct: 10 },
    { stars: "2★", pct: 3 },
    { stars: "1★", pct: 2 },
  ]
};

export default function JobDetailPage({ params }: { params: { id: string } }) {
  const router = useRouter();
  const job = MOCK_JOB_DETAIL;

  const trustColor = job.trustScore === "High" ? "success" : job.trustScore === "Medium" ? "warning" : "danger";
  const TechIcon = job.isTech ? Code2 : Hammer;

  return (
    <div className="bg-[#F9F9F9] min-h-screen pb-32">
      {/* Header */}
      <div className="bg-white border-b border-[#E5E7EB] py-8 px-4 md:px-8 mb-8">
        <div className="max-w-[720px] mx-auto">
          <button 
            onClick={() => router.back()} 
            className="flex items-center gap-1 text-[13px] font-bold text-[#6B7280] hover:text-[#7C3AED] transition-colors mb-6"
          >
            <ChevronLeft size={16} /> Back to Jobs
          </button>
          
          <h1 className="text-[28px] font-bold text-[#111827] leading-tight mb-4">{job.title}</h1>
          
          <div className="flex flex-wrap items-center gap-2 mb-6">
            <Badge variant="neutral" label={<span className="flex items-center gap-1"><TechIcon size={11}/> {job.isTech ? "Tech" : "Non-Tech"}</span>} />
            {job.verified && (
              <Badge variant="success" className="bg-[#D1FAE5] text-[#059669]" label={<span className="flex items-center gap-1"><BadgeCheck size={11}/> Verified</span>} />
            )}
            <Badge variant="info" className="bg-[#DBEAFE] text-[#2563EB]" label={job.workMode} />
          </div>

          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="text-[24px] font-bold text-[#7C3AED] flex items-center gap-1">
              <IndianRupee size={20} strokeWidth={3} /> {job.pay}
            </div>
            <div className="flex items-center gap-4 text-[13px] text-[#6B7280] font-medium">
              <span className="flex items-center gap-1.5"><MapPin size={14} /> {job.location}</span>
              <span className="flex items-center gap-1.5"><Clock size={14} /> {job.hours}</span>
              <span className="flex items-center gap-1.5"><Calendar size={14} /> {job.duration}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-[720px] mx-auto px-4 flex flex-col gap-8">
        {/* Client */}
        <Card padding="md" className="border-[#E5E7EB]">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-[#EDE9FE] text-[#7C3AED] flex items-center justify-center font-bold text-[18px] border border-[#E5E7EB]">
                {job.employerName.substring(0, 2).toUpperCase()}
              </div>
              <div>
                <h3 className="text-[16px] font-bold text-[#111827] flex items-center gap-1.5">
                  {job.employerName} {job.verified && <BadgeCheck size={16} className="text-[#059669]" />}
                </h3>
                <p className="text-[13px] text-[#6B7280] font-medium">Verified Enterprise Client</p>
              </div>
            </div>
            <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#FFFBEB] border border-[#FEF3C7] text-[#D97706] text-[13px] font-bold">
              <Star size={16} fill="#D97706" /> {job.numericTrust} Trust Score
            </div>
          </div>
          <div className="mt-4 pt-4 border-t border-[#E5E7EB] flex items-center gap-2 text-[13px] font-bold text-[#059669]">
            <IndianRupee size={16} /> Always pays on time
          </div>
        </Card>

        {/* Description */}
        <div className="flex flex-col gap-4">
          <h2 className="text-[14px] font-bold text-[#111827] uppercase tracking-wider flex items-center gap-2">
            <Briefcase size={16} className="text-[#7C3AED]" /> About This Job
          </h2>
          <Card padding="md" className="border-[#E5E7EB]">
            <p className="text-[14px] text-[#4B5563] leading-relaxed mb-6">{job.description}</p>
            <div className="flex flex-wrap gap-2">
              {job.tags.map(t => <Badge key={t} variant="neutral" label={t} />)}
            </div>
          </Card>
        </div>

        {/* Safety */}
        <div className="flex flex-col gap-4">
          <h2 className="text-[14px] font-bold text-[#111827] uppercase tracking-wider flex items-center gap-2">
            <ShieldCheck size={16} className="text-[#059669]" /> Safety Overview
          </h2>
          <div className="grid grid-cols-3 gap-3">
            {[
              { label: "Risk", val: "Low", icon: ShieldCheck, color: "text-[#059669]", bg: "bg-[#ECFDF5]" },
              { label: "Trust", val: "95", icon: Star, color: "text-[#D97706]", bg: "bg-[#FFFBEB]" },
              { label: "Reports", val: "0", icon: Flag, color: "text-[#6B7280]", bg: "bg-[#F3F4F6]" }
            ].map(stat => (
              <div key={stat.label} className={`${stat.bg} ${stat.color} p-4 rounded-xl border border-[#E5E7EB] text-center`}>
                <stat.icon size={16} className="mx-auto mb-1" />
                <div className="text-[10px] font-bold uppercase tracking-tight opacity-70">{stat.label}</div>
                <div className="text-[14px] font-extrabold">{stat.val}</div>
              </div>
            ))}
          </div>
          <Card padding="none" className="border-[#E5E7EB] overflow-hidden h-[200px] relative">
            <div className="absolute inset-0 bg-[#E5E7EB] flex items-center justify-center">
              <MapPin size={32} className="text-[#7C3AED]" />
              <div className="absolute bottom-4 left-4 bg-white/90 px-3 py-1.5 rounded-lg border border-[#E5E7EB] text-[11px] font-bold flex gap-3">
                <span className="flex items-center gap-1"><div className="w-2 h-2 rounded-full bg-[#059669]" /> Safe</span>
                <span className="flex items-center gap-1"><div className="w-2 h-2 rounded-full bg-[#D97706]" /> Med</span>
              </div>
            </div>
          </Card>
        </div>

        {/* Reviews */}
        <div className="flex flex-col gap-4">
          <h2 className="text-[14px] font-bold text-[#111827] uppercase tracking-wider flex items-center gap-2">
            <Star size={16} className="text-[#D97706]" /> Reviews
          </h2>
          <div className="flex flex-col gap-3">
            {job.reviews.map(rev => (
              <Card key={rev.id} padding="md" className="border-[#E5E7EB]">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-[#F3F4F6] text-[#6B7280] flex items-center justify-center font-bold text-[11px]">
                      {rev.user.substring(0, 2).toUpperCase()}
                    </div>
                    <div>
                      <h4 className="text-[13px] font-bold text-[#111827]">{rev.user}</h4>
                      <p className="text-[11px] text-[#6B7280]">{rev.date}</p>
                    </div>
                  </div>
                  <div className="flex gap-0.5">
                    {[...Array(5)].map((_, i) => <Star key={i} size={12} fill={i < rev.rating ? "#D97706" : "none"} className="text-[#D97706]" />)}
                  </div>
                </div>
                <p className="text-[13px] text-[#4B5563] leading-relaxed mb-3">{rev.text}</p>
                <div className="flex flex-wrap gap-1.5">
                  {rev.tags.map(t => <Badge key={t} variant="neutral" label={t} className="text-[9px] px-2" />)}
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>

      {/* Sticky Action Bar */}
      <div className="fixed bottom-0 left-0 right-0 h-[64px] bg-white border-t border-[#E5E7EB] z-50 flex items-center">
        <div className="max-w-[720px] mx-auto w-full px-4 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="px-3 py-1.5 rounded-lg bg-[#ECFDF5] text-[#059669] text-[11px] font-bold border border-[#D1FAE5] flex items-center gap-1">
              <ShieldCheck size={14} /> LOW RISK
            </div>
            <div className="text-[13px] font-bold text-[#111827] flex items-center gap-1">
              <Star size={14} fill="#D97706" className="text-[#D97706]" /> 95 Trust
            </div>
          </div>
          <button 
            onClick={() => router.push(`/jobs/${job.id}/safety`)}
            className="flex-1 max-w-[240px] bg-[#7C3AED] text-white h-11 rounded-full text-[14px] font-bold hover:bg-[#6D28D9] transition-all flex items-center justify-center gap-2"
          >
            Check Safety & Accept Job
          </button>
        </div>
      </div>
    </div>
  );
}
