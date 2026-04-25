"use client";

import React, { useState } from "react";
import { Avatar, Badge, Card } from "@/components/ui";
import { Users, AlertTriangle, ShieldCheck, HelpCircle, Heart, MessageCircle, BadgeCheck, ChevronDown, ImageIcon } from "lucide-react";

export default function CommunityPage() {
  const [activeTab, setActiveTab] = useState("all");

  const posts = [
    {
      id: "1",
      author: "Priya K.",
      role: "Designer",
      isVerified: true,
      time: "2h ago",
      type: "alert",
      content: "Please be careful with 'DesignWorks Pvt'. They asked for a test project and went ghost after I sent the final files. Reported to support.",
      likes: 45,
      comments: 12
    },
    {
      id: "2",
      author: "Aisha M.",
      role: "Web Dev",
      isVerified: true,
      time: "5h ago",
      type: "advice",
      content: "Hit my first big milestone today! 🚀 My advice: always keep communication on-platform. It's the only way to stay protected by escrow.",
      likes: 128,
      comments: 34
    },
    {
      id: "3",
      author: "Sneha R.",
      role: "Writer",
      isVerified: false,
      time: "1d ago",
      type: "question",
      content: "How do you handle scope creep after the job has started? A client is asking for 2 extra blog posts for the same budget.",
      likes: 15,
      comments: 28
    }
  ];

  return (
    <div className="max-w-[680px] mx-auto px-4 py-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-[28px] font-bold text-[#111827] mb-1 flex items-center gap-2">
            <Users size={28} className="text-[#7C3AED]" /> Community
          </h1>
          <p className="text-[14px] text-[#6B7280]">Stay safe and grow together with other builders.</p>
        </div>
        <button className="bg-[#7C3AED] text-white px-5 py-2 rounded-full text-[14px] font-bold hover:bg-[#6D28D9] transition-colors shadow-sm">
          New Post
        </button>
      </div>

      <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-6 scrollbar-hide">
        {[
          { id: "all", label: "All Posts" },
          { id: "alert", label: "Alerts" },
          { id: "advice", label: "Advice" },
          { id: "question", label: "Questions" }
        ].map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`px-4 py-1.5 rounded-full text-[13px] font-semibold whitespace-nowrap transition-all ${
              activeTab === tab.id 
                ? "bg-[#7C3AED] text-white" 
                : "bg-white text-[#6B7280] border border-[#E5E7EB] hover:border-[#7C3AED]"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="flex flex-col gap-4">
        {posts.filter(p => activeTab === "all" || p.type === activeTab).map(post => (
          <Card key={post.id} padding="md" className={`border-[#E5E7EB] ${post.type === 'alert' ? 'border-l-[3px] border-l-[#DC2626]' : ''}`}>
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-[#EDE9FE] text-[#7C3AED] flex items-center justify-center font-bold text-[13px] border border-[#E5E7EB]">
                  {post.author.substring(0, 2).toUpperCase()}
                </div>
                <div>
                  <h4 className="text-[14px] font-bold text-[#111827] flex items-center gap-1">
                    {post.author} {post.isVerified && <BadgeCheck size={11} className="text-[#059669]" />}
                  </h4>
                  <p className="text-[12px] text-[#6B7280]">{post.role} · {post.time}</p>
                </div>
              </div>
              <button className="text-[#9CA3AF] hover:text-[#111827]">
                <ChevronDown size={18} />
              </button>
            </div>

            <div className="mb-4">
              {post.type === "alert" && (
                <div className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md bg-[#FEF2F2] text-[#DC2626] text-[10px] font-bold mb-2">
                  <AlertTriangle size={12} /> SAFETY ALERT
                </div>
              )}
              {post.type === "advice" && (
                <div className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md bg-[#ECFDF5] text-[#059669] text-[10px] font-bold mb-2">
                  <ShieldCheck size={12} /> ADVICE
                </div>
              )}
              {post.type === "question" && (
                <div className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md bg-[#EFF6FF] text-[#2563EB] text-[10px] font-bold mb-2">
                  <HelpCircle size={12} /> QUESTION
                </div>
              )}
              <p className="text-[14px] text-[#111827] leading-relaxed">{post.content}</p>
            </div>

            <div className="flex items-center gap-6 pt-4 border-t border-[#E5E7EB]">
              <button className="flex items-center gap-1.5 text-[12px] font-bold text-[#6B7280] hover:text-[#DC2626]">
                <Heart size={16} /> {post.likes}
              </button>
              <button className="flex items-center gap-1.5 text-[12px] font-bold text-[#6B7280] hover:text-[#7C3AED]">
                <MessageCircle size={16} /> {post.comments}
              </button>
              <button className="ml-auto text-[#6B7280] hover:text-[#7C3AED]">
                <ImageIcon size={18} />
              </button>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
