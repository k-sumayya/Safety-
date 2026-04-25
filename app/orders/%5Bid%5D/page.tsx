"use client";

import React, { useState } from "react";
import { Badge, Card, Avatar } from "@/components/ui";
import { 
  ShieldCheck, ShieldAlert, Star, BadgeCheck, MapPin, 
  Clock, IndianRupee, Bell, Siren, CheckCircle2, Circle
} from "lucide-react";

export default function OrderDetailPage({ params }: { params: { id: string } }) {
  const [safetyActive, setSafetyActive] = useState(true);

  const order = {
    id: "1",
    title: "Senior UI/UX Designer",
    client: "TechNova Pvt Ltd",
    amount: "600",
    date: "Oct 25, 2026",
    status: "active",
    timeline: [
      { id: 1, label: "Job Started", time: "10:00 AM", status: "completed" },
      { id: 2, label: "Arrival Check-in", time: "10:15 AM", status: "completed" },
      { id: 3, label: "Mid-Day Check-in", time: "2:00 PM", status: "pending" },
      { id: 4, label: "Job Completion", time: "6:00 PM", status: "upcoming" },
    ]
  };

  return (
    <div className="max-w-[720px] mx-auto px-4 py-12">
      {/* Header */}
      <div className="flex items-start justify-between gap-4 mb-8">
        <div>
          <Badge variant="primary" label="Active Order" className="mb-2 bg-[#EDE9FE] text-[#7C3AED] text-[10px] font-bold" />
          <h1 className="text-[24px] font-bold text-[#111827]">{order.title}</h1>
          <p className="text-[14px] text-[#6B7280] flex items-center gap-1.5 mt-1">
            with <span className="font-bold text-[#111827]">{order.client}</span> · {order.date}
          </p>
        </div>
        <div className="text-[20px] font-bold text-[#7C3AED] flex items-center gap-0.5">
          <IndianRupee size={18} strokeWidth={3} /> {order.amount}
        </div>
      </div>

      {/* SOS Panel */}
      <Card padding="md" className="bg-[#FEF2F2] border-[#FEE2E2] mb-8">
        <div className="flex flex-col md:flex-row items-center gap-6">
          <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center text-[#DC2626] border border-[#DC2626] shadow-sm animate-pulse">
            <Siren size={32} />
          </div>
          <div className="flex-1 text-center md:text-left">
            <h3 className="text-[16px] font-bold text-[#DC2626] mb-1">Emergency SOS Trigger</h3>
            <p className="text-[13px] text-[#991B1B]">Tap if you feel unsafe. This will immediately alert your 2 trusted contacts and local authorities with your location.</p>
          </div>
          <button className="bg-[#DC2626] text-white px-8 py-3 rounded-full font-extrabold text-[15px] hover:bg-[#B91C1C] transition-all shadow-md active:scale-95">
            TRIGGER SOS
          </button>
        </div>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-5 gap-8">
        {/* Left Side: Info */}
        <div className="md:col-span-3 flex flex-col gap-8">
          <section>
            <h2 className="text-[14px] font-bold text-[#111827] uppercase tracking-wider flex items-center gap-2 mb-4">
              <ShieldCheck size={16} className="text-[#059669]" /> Safety Status
            </h2>
            <Card padding="md" className="border-[#E5E7EB]">
              <div className="flex items-center justify-between mb-4">
                <span className="text-[13px] font-bold text-[#111827]">Real-time Monitoring</span>
                <div className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-bold ${safetyActive ? 'bg-[#D1FAE5] text-[#059669]' : 'bg-[#F3F4F6] text-[#6B7280]'}`}>
                  <div className={`w-1.5 h-1.5 rounded-full ${safetyActive ? 'bg-[#059669] animate-pulse' : 'bg-[#6B7280]'}`} />
                  {safetyActive ? 'ACTIVE' : 'OFF'}
                </div>
              </div>
              <div className="p-3 bg-[#F9F9F9] border border-[#E5E7EB] rounded-lg flex items-center gap-3">
                <MapPin size={16} className="text-[#7C3AED]" />
                <span className="text-[12px] text-[#4B5563]">Sharing location with <span className="font-bold">2 trusted contacts</span></span>
              </div>
            </Card>
          </section>

          <section>
            <h2 className="text-[14px] font-bold text-[#111827] uppercase tracking-wider flex items-center gap-2 mb-4">
              <CheckCircle2 size={16} className="text-[#7C3AED]" /> Safety Timeline
            </h2>
            <Card padding="md" className="border-[#E5E7EB]">
              <div className="flex flex-col gap-6 relative pl-4 border-l border-[#E5E7EB] ml-2">
                {order.timeline.map(item => (
                  <div key={item.id} className="relative">
                    <div className={`absolute -left-[21px] top-1 w-2.5 h-2.5 rounded-full border-2 border-white ${
                      item.status === 'completed' ? 'bg-[#059669]' : 
                      item.status === 'pending' ? 'bg-[#D97706] animate-pulse' : 'bg-[#D1D5DB]'
                    }`} />
                    <div className="flex items-center justify-between">
                      <span className={`text-[13px] font-bold ${item.status === 'upcoming' ? 'text-[#9CA3AF]' : 'text-[#111827]'}`}>{item.label}</span>
                      <span className="text-[12px] font-medium text-[#6B7280]">{item.time}</span>
                    </div>
                    {item.status === 'pending' && (
                      <button className="mt-3 w-full h-10 bg-[#7C3AED] text-white rounded-lg text-[13px] font-bold hover:bg-[#6D28D9] transition-colors">
                        Confirm Safety Check-in
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </Card>
          </section>
        </div>

        {/* Right Side: Client */}
        <div className="md:col-span-2 flex flex-col gap-6">
          <Card padding="md" className="border-[#E5E7EB]">
            <h3 className="text-[14px] font-bold text-[#111827] mb-4">Client Contact</h3>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-full bg-[#EDE9FE] text-[#7C3AED] flex items-center justify-center font-bold text-[14px] border border-[#E5E7EB]">
                TN
              </div>
              <div>
                <div className="text-[13px] font-bold text-[#111827] flex items-center gap-1">
                  {order.client} <BadgeCheck size={12} className="text-[#059669]" />
                </div>
                <div className="text-[11px] text-[#D97706] flex items-center gap-0.5 font-bold">
                  ★ 95 Trust Score
                </div>
              </div>
            </div>
            <div className="flex flex-col gap-2">
              <button className="w-full h-10 border border-[#7C3AED] text-[#7C3AED] rounded-lg text-[13px] font-bold flex items-center justify-center gap-2 hover:bg-[#F5F3FF] transition-colors">
                <Bell size={14} /> Message Client
              </button>
              <button className="w-full h-10 border border-[#E5E7EB] text-[#6B7280] rounded-lg text-[13px] font-bold flex items-center justify-center gap-2 hover:bg-[#F9F9F9] transition-colors">
                <Star size={14} /> Report Issue
              </button>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
