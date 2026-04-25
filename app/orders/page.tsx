"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Badge, Card } from "@/components/ui";
import { ClipboardList, PlayCircle, Clock, CheckCircle2, IndianRupee } from "lucide-react";

export default function OrdersPage() {
  const [activeTab, setActiveTab] = useState<"active" | "pending" | "completed">("active");

  const MOCK_ORDERS = [
    { id: "1", status: "active", title: "Senior UI/UX Designer", client: "TechNova Solutions", date: "Oct 25, 2026", amount: "600", color: "primary" },
    { id: "2", status: "pending", title: "Logo Design", client: "Startup Inc", date: "Oct 26, 2026", amount: "150", color: "warning" },
    { id: "3", status: "completed", title: "Event Photography", client: "Sarah J.", date: "Oct 15, 2026", amount: "500", color: "success" },
  ];

  const filteredOrders = MOCK_ORDERS.filter(o => o.status === activeTab);

  return (
    <div className="max-w-[1000px] mx-auto px-4 md:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-[28px] font-bold text-[#111827] mb-1 flex items-center gap-2">
          <ClipboardList size={28} className="text-[#7C3AED]" /> My Work
        </h1>
        <p className="text-[14px] text-[#6B7280]">Manage your active jobs, pending requests, and history.</p>
      </div>

      <div className="flex border-b border-[#E5E7EB] mb-8 overflow-x-auto">
        {[
          { id: "active", label: "Active", icon: PlayCircle },
          { id: "pending", label: "Pending", icon: Clock },
          { id: "completed", label: "Completed", icon: CheckCircle2 }
        ].map(tab => {
          const Icon = tab.icon;
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`flex-1 min-w-[120px] flex items-center justify-center gap-2 py-4 text-[14px] font-semibold border-b-2 transition-all ${
                active 
                  ? "border-[#7C3AED] text-[#7C3AED]" 
                  : "border-transparent text-[#6B7280] hover:text-[#111827]"
              }`}
            >
              <Icon size={16} /> {tab.label}
            </button>
          )
        })}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filteredOrders.length === 0 ? (
          <div className="col-span-full py-16 text-center bg-white border border-[#E5E7EB] rounded-xl">
            <ClipboardList size={48} className="mx-auto text-[#D1D5DB] mb-4" />
            <h3 className="text-[16px] font-bold text-[#111827] mb-1">No {activeTab} orders</h3>
            <p className="text-[14px] text-[#6B7280]">You don't have any {activeTab} jobs right now.</p>
          </div>
        ) : (
          filteredOrders.map(order => (
            <Link key={order.id} href={`/orders/${order.id}`} className="no-underline">
              <Card accent={order.color as any} padding="md" hoverable className="h-full flex flex-col justify-between gap-4 border-[#E5E7EB]">
                <div className="flex flex-col gap-3">
                  <div className="flex items-start justify-between">
                    <div>
                      <h3 className="text-[16px] font-bold text-[#111827] mb-1 line-clamp-1">{order.title}</h3>
                      <div className="text-[13px] text-[#6B7280] flex items-center gap-1">
                        <span className="font-semibold text-[#111827]">{order.client}</span>
                        <span>·</span>
                        <span>{order.date}</span>
                      </div>
                    </div>
                    <Badge 
                      variant={order.color as any} 
                      label={order.status.charAt(0).toUpperCase() + order.status.slice(1)} 
                      className="text-[10px] px-2 py-0.5"
                    />
                  </div>
                </div>

                <div className="flex items-center justify-between mt-2 pt-4 border-t border-[#E5E7EB]">
                  <div className="text-[15px] font-bold text-[#7C3AED] flex items-center gap-0.5">
                    <IndianRupee size={14} strokeWidth={2.5} /> {order.amount}
                  </div>
                  <button className="text-[13px] font-bold text-[#7C3AED] hover:underline">
                    View Details
                  </button>
                </div>
              </Card>
            </Link>
          ))
        )}
      </div>
    </div>
  );
}
