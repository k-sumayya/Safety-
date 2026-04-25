"use client";

import React, { useState } from "react";
import { JobCard, JobData } from "@/components/jobs/JobCard";
import { Search, SlidersHorizontal } from "lucide-react";

const MOCK_JOBS: JobData[] = [
  // Tech Jobs
  { id: "1", type: "company", title: "Frontend Developer (React)", employerName: "TechNova Pvt Ltd", natureOfWork: "Web Dev", location: "Remote", hours: "10 AM–6 PM", pay: "800–1,200/hr", rating: 4.8, reviewsCount: 124, trustScore: "High", numericTrust: 91, verified: true, isTech: true, workMode: "Remote", tags: ["React"] },
  { id: "2", type: "company", title: "Data Entry Specialist", employerName: "QuickData Solutions", natureOfWork: "Data", location: "Remote", hours: "Flexible", pay: "200–350/hr", rating: 4.5, reviewsCount: 89, trustScore: "High", numericTrust: 85, verified: true, isTech: true, workMode: "Remote", tags: ["Excel"] },
  { id: "3", type: "company", title: "Social Media Manager", employerName: "GlowBrand Agency", natureOfWork: "Marketing", location: "Mumbai", hours: "Flexible", pay: "15k–25k/mo", rating: 4.2, reviewsCount: 34, trustScore: "Medium", numericTrust: 78, verified: true, isTech: true, workMode: "Hybrid", tags: ["Social"] },
  { id: "4", type: "company", title: "Graphic Designer", employerName: "PixelHouse Studio", natureOfWork: "Design", location: "Remote", hours: "Flexible", pay: "500–900/hr", rating: 4.9, reviewsCount: 210, trustScore: "High", numericTrust: 94, verified: true, isTech: true, workMode: "Remote", tags: ["Design"] },
  { id: "5", type: "company", title: "Video Editor", employerName: "ContentKing Media", natureOfWork: "Video", location: "Remote", hours: "Flexible", pay: "1,000–1,500/v", rating: 4.7, reviewsCount: 56, trustScore: "High", numericTrust: 88, verified: true, isTech: true, workMode: "Remote", tags: ["Video"] },
  { id: "6", type: "company", title: "SEO Content Writer", employerName: "RankUp Digital", natureOfWork: "Content", location: "Remote", hours: "Flexible", pay: "8k–12k/mo", rating: 3.8, reviewsCount: 12, trustScore: "Medium", numericTrust: 72, verified: false, isTech: true, workMode: "Remote", tags: ["SEO"] },
  { id: "7", type: "company", title: "Virtual Assistant", employerName: "StartupBase Inc", natureOfWork: "Admin", location: "Remote", hours: "9 AM–1 PM", pay: "300–500/hr", rating: 4.6, reviewsCount: 45, trustScore: "High", numericTrust: 89, verified: true, isTech: true, workMode: "Remote", tags: ["Admin"] },
  { id: "8", type: "company", title: "App Tester (QA)", employerName: "BugFree Labs", natureOfWork: "QA", location: "Remote", hours: "Flexible", pay: "600–900/hr", rating: 4.4, reviewsCount: 28, trustScore: "High", numericTrust: 83, verified: true, isTech: true, workMode: "Remote", tags: ["Testing"] },
  // Non-Tech Jobs
  { id: "9", type: "individual", title: "Wedding Photographer", employerName: "Moments Studio", natureOfWork: "Photography", location: "Goa", hours: "Project", pay: "5k–8k/event", rating: 4.9, reviewsCount: 15, trustScore: "High", numericTrust: 92, verified: true, isTech: false, workMode: "On-site", tags: ["Events"] },
  { id: "10", type: "individual", title: "Home Tutor (Grade 6–10)", employerName: "Anjali Singh", natureOfWork: "Teaching", location: "Bangalore", hours: "Evening", pay: "400–600/hr", rating: 4.1, reviewsCount: 6, trustScore: "Medium", numericTrust: 76, verified: false, isTech: false, workMode: "On-site", tags: ["Tutor"] },
  { id: "11", type: "company", title: "Event Coordinator", employerName: "Celebrate Co", natureOfWork: "Events", location: "Delhi", hours: "Full Day", pay: "800–1,200/d", rating: 4.5, reviewsCount: 32, trustScore: "High", numericTrust: 88, verified: true, isTech: false, workMode: "On-site", tags: ["Events"] },
  { id: "12", type: "individual", title: "Tiffin / Meal Prep Service", employerName: "Meera Das", natureOfWork: "Cooking", location: "Pune", hours: "Morning", pay: "8k–15k/mo", rating: 3.5, reviewsCount: 4, trustScore: "Medium", numericTrust: 65, verified: false, isTech: false, workMode: "On-site", tags: ["Cooking"] },
  { id: "13", type: "company", title: "Tailoring & Alterations", employerName: "FashionFix", natureOfWork: "Tailoring", location: "Chennai", hours: "Flexible", pay: "300–700/pc", rating: 4.3, reviewsCount: 18, trustScore: "High", numericTrust: 81, verified: true, isTech: false, workMode: "On-site", tags: ["Tailoring"] },
  { id: "14", type: "company", title: "Yoga Instructor", employerName: "WellnessHub", natureOfWork: "Fitness", location: "Hyderabad", hours: "Morning", pay: "500–800/s", rating: 5.0, reviewsCount: 80, trustScore: "High", numericTrust: 95, verified: true, isTech: false, workMode: "On-site", tags: ["Yoga"] },
  { id: "15", type: "individual", title: "Baby/Elder Caregiver", employerName: "Sunita Verma", natureOfWork: "Caregiving", location: "Mumbai", hours: "Full Day", pay: "600–900/d", rating: 3.0, reviewsCount: 2, trustScore: "Low", numericTrust: 58, verified: false, isTech: false, workMode: "On-site", tags: ["Care"] },
  { id: "16", type: "company", title: "Flower Arrangement", employerName: "BloomCraft", natureOfWork: "Decor", location: "Bangalore", hours: "Project", pay: "2k–4k/event", rating: 4.6, reviewsCount: 22, trustScore: "High", numericTrust: 87, verified: true, isTech: false, workMode: "On-site", tags: ["Decor"] }
];

export default function JobsPage() {
  const [activeTab, setActiveTab] = useState("All");

  return (
    <div className="max-w-[1200px] mx-auto px-4 md:px-8 py-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
        <div>
          <h1 className="text-[28px] font-bold text-[#111827] mb-1">Discover Safe Work</h1>
          <p className="text-[14px] text-[#6B7280]">Every job is vetted. Every employer is scored.</p>
        </div>

        <div className="flex items-center gap-2">
          {["All", "Tech", "Non-Tech"].map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-1.5 rounded-full text-[13px] font-semibold transition-colors ${
                activeTab === tab 
                  ? "bg-[#7C3AED] text-white" 
                  : "bg-white text-[#6B7280] border border-[#E5E7EB] hover:border-[#7C3AED]"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      {/* Search */}
      <div className="flex items-center gap-3 mb-8">
        <div className="flex-1 relative">
          <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#6B7280]" />
          <input 
            type="text" 
            placeholder="Search jobs by title..." 
            className="w-full h-11 pl-11 pr-4 bg-white border border-[#E5E7EB] rounded-lg text-[14px] focus:outline-none focus:border-[#7C3AED] transition-colors"
          />
        </div>
        <button className="h-11 px-4 bg-white border border-[#E5E7EB] rounded-lg flex items-center gap-2 text-[#6B7280] hover:border-[#7C3AED] transition-colors">
          <SlidersHorizontal size={16} />
          <span className="text-[14px] font-medium">Filters</span>
        </button>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {MOCK_JOBS.filter(job => {
          if (activeTab === "All") return true;
          if (activeTab === "Tech") return job.isTech;
          if (activeTab === "Non-Tech") return !job.isTech;
          return true;
        }).map(job => (
          <JobCard key={job.id} job={job} />
        ))}
      </div>
    </div>
  );
}
