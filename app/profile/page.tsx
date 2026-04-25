"use client";

import React from "react";
import { Badge, Card } from "@/components/ui";
import { MapPin, CheckCircle2, Star, IndianRupee, Sparkles, Briefcase, Calendar, Award, FileText, UserPlus, Network, MessageSquare, BarChart2, Pencil } from "lucide-react";

export default function ProfilePage() {
  const p = {
    name: "Sumayya Ali",
    city: "Lahore, PK",
    bio: "Creative UI/UX Designer specializing in accessible, modern web and mobile applications.",
    completeness: 75,
    stats: { jobsCompleted: 12, avgRating: 4.8, totalEarned: "2,45,000" },
    skills: { tech: ["UI/UX Design", "Figma", "React"], nonTech: ["Project Management"] },
    experiences: [
      { id: "e1", role: "Senior UI/UX Designer", company: "TechNova Pvt Ltd", duration: "Jan 2024 - Mar 2024", description: "Led the redesign of the core mobile application." },
    ],
    certifications: [
      { id: "c1", name: "Google UX Design Certificate", issuer: "Coursera", date: "Aug 2022" }
    ],
    earnings: { total: "₹2,45,000", thisMonth: "₹45,000", pending: "₹1,200" }
  };

  return (
    <div className="max-w-[720px] mx-auto px-4 py-12">
      {/* Hero */}
      <Card padding="lg" className="border-[#E5E7EB] text-center flex flex-col items-center gap-4 mb-8">
        <div className="w-16 h-16 rounded-full bg-[#7C3AED] text-white flex items-center justify-center font-bold text-[24px] border-4 border-white shadow-sm relative">
          SA
          <button className="absolute bottom-0 right-0 w-6 h-6 bg-white border border-[#E5E7EB] rounded-full flex items-center justify-center text-[#6B7280]">
            <Pencil size={12} />
          </button>
        </div>
        <div>
          <h1 className="text-[20px] font-bold text-[#111827]">{p.name}</h1>
          <div className="text-[13px] text-[#6B7280] font-medium flex items-center justify-center gap-1 mt-1">
            <MapPin size={14} /> {p.city}
          </div>
        </div>
        <p className="text-[14px] text-[#4B5563] max-w-[500px]">"{p.bio}"</p>
        
        <div className="w-full max-w-[400px] mt-2">
          <div className="flex justify-between text-[11px] font-bold text-[#7C3AED] uppercase tracking-wider mb-2">
            <span>Profile {p.completeness}% Complete</span>
            <span>75/100</span>
          </div>
          <div className="h-1.5 w-full bg-[#F3F4F6] rounded-full overflow-hidden">
            <div className="h-full bg-[#7C3AED] rounded-full" style={{ width: "75%" }} />
          </div>
        </div>
      </Card>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4 mb-8">
        {[
          { label: "Jobs", val: p.stats.jobsCompleted, icon: CheckCircle2, color: "text-[#059669]", bg: "bg-[#ECFDF5]" },
          { label: "Rating", val: p.stats.avgRating, icon: Star, color: "text-[#D97706]", bg: "bg-[#FFFBEB]" },
          { label: "Earned", val: `₹${p.stats.totalEarned}`, icon: IndianRupee, color: "text-[#7C3AED]", bg: "bg-[#F5F3FF]" }
        ].map(stat => (
          <div key={stat.label} className={`${stat.bg} ${stat.color} p-4 rounded-xl border border-[#E5E7EB] text-center`}>
            <stat.icon size={16} className="mx-auto mb-1" />
            <div className="text-[10px] font-bold uppercase tracking-tight opacity-70">{stat.label}</div>
            <div className="text-[14px] font-extrabold">{stat.val}</div>
          </div>
        ))}
      </div>

      <div className="flex flex-col gap-8">
        {/* Skills */}
        <section>
          <h2 className="text-[14px] font-bold text-[#111827] uppercase tracking-wider flex items-center gap-2 mb-4">
            <Sparkles size={16} className="text-[#7C3AED]" /> Skills
          </h2>
          <Card padding="md" className="border-[#E5E7EB]">
            <div className="flex flex-wrap gap-2">
              {p.skills.tech.map(s => <Badge key={s} variant="neutral" label={s} className="text-[11px] px-3 py-1 bg-[#F3F4F6] text-[#4B5563]" />)}
              {p.skills.nonTech.map(s => <Badge key={s} variant="neutral" label={s} className="text-[11px] px-3 py-1 bg-[#F3F4F6] text-[#4B5563]" />)}
            </div>
          </Card>
        </section>

        {/* Experience */}
        <section>
          <h2 className="text-[14px] font-bold text-[#111827] uppercase tracking-wider flex items-center gap-2 mb-4">
            <Briefcase size={16} className="text-[#7C3AED]" /> Experience
          </h2>
          <div className="relative pl-4 border-l border-[#E5E7EB] ml-2 flex flex-col gap-6">
            {p.experiences.map(exp => (
              <div key={exp.id} className="relative">
                <div className="absolute -left-[21px] top-1.5 w-2.5 h-2.5 rounded-full bg-[#7C3AED] border-2 border-white" />
                <h3 className="text-[14px] font-bold text-[#111827] mb-1">{exp.role}</h3>
                <p className="text-[13px] text-[#6B7280] font-medium mb-2">{exp.company} · {exp.duration}</p>
                <p className="text-[13px] text-[#4B5563] leading-relaxed">{exp.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Certifications */}
        <section>
          <h2 className="text-[14px] font-bold text-[#111827] uppercase tracking-wider flex items-center gap-2 mb-4">
            <Award size={16} className="text-[#7C3AED]" /> Certifications
          </h2>
          <div className="flex flex-col gap-3">
            {p.certifications.map(c => (
              <Card key={c.id} padding="md" className="border-[#E5E7EB] flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <FileText size={20} className="text-[#7C3AED]" />
                  <div>
                    <h4 className="text-[13px] font-bold text-[#111827]">{c.name}</h4>
                    <p className="text-[11px] text-[#6B7280]">{c.issuer} · {c.date}</p>
                  </div>
                </div>
                <button className="text-[12px] font-bold text-[#7C3AED] hover:underline">View</button>
              </Card>
            ))}
          </div>
        </section>

        {/* Earnings */}
        <section>
          <h2 className="text-[14px] font-bold text-[#111827] uppercase tracking-wider flex items-center gap-2 mb-4">
            <BarChart2 size={16} className="text-[#7C3AED]" /> Earnings
          </h2>
          <Card padding="md" className="border-[#E5E7EB]">
            <div className="flex items-center justify-between py-2 border-b border-[#F3F4F6]">
              <span className="text-[13px] text-[#6B7280] font-medium">Total Lifetime Earnings</span>
              <span className="text-[16px] font-extrabold text-[#059669]">{p.earnings.total}</span>
            </div>
            <div className="flex items-center justify-between py-2">
              <span className="text-[13px] text-[#6B7280] font-medium">Pending Release</span>
              <span className="text-[14px] font-bold text-[#D97706]">{p.earnings.pending}</span>
            </div>
          </Card>
        </section>
      </div>
    </div>
  );
}
