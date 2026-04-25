"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { Card, Badge } from "@/components/ui";
import { 
  ShieldCheck, ShieldAlert, CircleCheck, CircleX, MapPin, 
  Phone, UserPlus, Clock, Bell, ArrowRight, ArrowLeft 
} from "lucide-react";

export default function SafetyFlowPage({ params }: { params: { id: string } }) {
  const router = useRouter();
  const [stage, setStage] = useState(1);

  const steps = [
    { id: 1, label: "Verification" },
    { id: 2, label: "Contacts" },
    { id: 3, label: "Activate" }
  ];

  return (
    <div className="max-w-[600px] mx-auto px-4 py-12 min-h-screen">
      {/* Header */}
      <div className="text-center mb-10">
        <h1 className="text-[24px] font-extrabold text-[#111827] mb-2">Safety Setup</h1>
        <p className="text-[14px] text-[#6B7280]">Complete these steps to activate real-time monitoring.</p>
      </div>

      {/* Stepper */}
      <div className="flex items-center justify-center gap-4 mb-10">
        {steps.map((s, idx) => (
          <React.Fragment key={s.id}>
            <div className={`flex flex-col items-center gap-2 ${stage >= s.id ? 'opacity-100' : 'opacity-40'}`}>
              <div className={`w-10 h-10 rounded-full flex items-center justify-center text-[14px] font-bold border-2 transition-all ${
                stage >= s.id ? 'bg-[#7C3AED] border-[#7C3AED] text-white' : 'bg-white border-[#E5E7EB] text-[#6B7280]'
              }`}>
                {stage > s.id ? <CircleCheck size={20} /> : s.id}
              </div>
              <span className="text-[11px] font-bold uppercase tracking-wider">{s.label}</span>
            </div>
            {idx < steps.length - 1 && (
              <div className={`h-0.5 w-12 -mt-6 transition-all ${stage > s.id ? 'bg-[#7C3AED]' : 'bg-[#E5E7EB]'}`} />
            )}
          </React.Fragment>
        ))}
      </div>

      {/* Stage 1: Verification */}
      {stage === 1 && (
        <div className="flex flex-col gap-6 animate-in fade-in duration-300">
          <Card padding="md" className="border-[#E5E7EB]">
            <h3 className="text-[15px] font-bold text-[#111827] mb-6 flex items-center gap-2">
              <ShieldCheck size={18} className="text-[#059669]" /> Client Safety Check
            </h3>
            <div className="flex flex-col border border-[#E5E7EB] rounded-lg overflow-hidden">
              {[
                { label: "Verified Enterprise", status: "safe" },
                { label: "Phone Number Verified", status: "safe" },
                { label: "Escrow Deposit Confirmed", status: "safe" },
                { label: "Low Risk Rating", status: "safe" },
                { label: "Identity Check Complete", status: "risk" }
              ].map((item, idx) => (
                <div key={item.label} className={`h-12 px-4 flex items-center justify-between ${idx !== 0 ? 'border-t border-[#E5E7EB]' : ''}`}>
                  <span className="text-[13px] font-medium text-[#4B5563]">{item.label}</span>
                  {item.status === "safe" ? (
                    <CircleCheck size={18} className="text-[#059669]" />
                  ) : (
                    <CircleX size={18} className="text-[#DC2626]" />
                  )}
                </div>
              ))}
            </div>
          </Card>
          <button 
            onClick={() => setStage(2)}
            className="w-full h-12 bg-[#7C3AED] text-white rounded-full font-bold text-[14px] flex items-center justify-center gap-2 hover:bg-[#6D28D9] transition-colors"
          >
            Confirm & Continue <ArrowRight size={18} />
          </button>
        </div>
      )}

      {/* Stage 2: Contacts */}
      {stage === 2 && (
        <div className="flex flex-col gap-6 animate-in fade-in duration-300">
          <Card padding="md" className="border-[#E5E7EB]">
            <h3 className="text-[15px] font-bold text-[#111827] mb-4 flex items-center gap-2">
              <UserPlus size={18} className="text-[#7C3AED]" /> Trusted Contacts
            </h3>
            <p className="text-[13px] text-[#6B7280] mb-6">They will be alerted if you miss a check-in or trigger SOS.</p>
            
            <div className="flex flex-col gap-3">
              {[
                { name: "Meherun (Mother)", phone: "+92 300 1234567" },
                { name: "Sana (Best Friend)", phone: "+92 321 7654321" }
              ].map(contact => (
                <div key={contact.name} className="p-3 bg-[#F9F9F9] border border-[#E5E7EB] rounded-lg flex items-center justify-between">
                  <div>
                    <div className="text-[13px] font-bold text-[#111827]">{contact.name}</div>
                    <div className="text-[12px] text-[#6B7280]">{contact.phone}</div>
                  </div>
                  <Badge variant="success" label="Active" className="bg-[#D1FAE5] text-[#059669] text-[10px]" />
                </div>
              ))}
              <button className="h-12 border-2 border-dashed border-[#E5E7EB] rounded-lg flex items-center justify-center gap-2 text-[13px] font-bold text-[#6B7280] hover:border-[#7C3AED] hover:text-[#7C3AED] transition-all">
                <UserPlus size={16} /> Add New Contact
              </button>
            </div>
          </Card>
          <div className="flex gap-3">
            <button onClick={() => setStage(1)} className="flex-1 h-12 bg-white border border-[#E5E7EB] rounded-full font-bold text-[14px] text-[#6B7280] flex items-center justify-center gap-2">
              <ArrowLeft size={18} /> Back
            </button>
            <button onClick={() => setStage(3)} className="flex-[2] h-12 bg-[#7C3AED] text-white rounded-full font-bold text-[14px] flex items-center justify-center gap-2">
              Save Contacts <ArrowRight size={18} />
            </button>
          </div>
        </div>
      )}

      {/* Stage 3: Activation */}
      {stage === 3 && (
        <div className="flex flex-col gap-6 animate-in fade-in duration-300">
          <Card padding="md" className="border-[#E5E7EB] text-center py-8">
            <div className="w-16 h-16 bg-[#EDE9FE] text-[#7C3AED] rounded-full flex items-center justify-center mx-auto mb-4 border border-[#7C3AED]">
              <Bell size={32} className="animate-bounce" />
            </div>
            <h3 className="text-[18px] font-bold text-[#111827] mb-2">Final Step: Set Check-ins</h3>
            <p className="text-[13px] text-[#6B7280] mb-8 px-8">We will prompt you to confirm your safety at these times.</p>
            
            <div className="flex flex-col gap-4 max-w-[300px] mx-auto text-left">
              <div className="flex items-center justify-between p-3 bg-white border border-[#E5E7EB] rounded-lg">
                <span className="text-[13px] font-bold flex items-center gap-2"><Clock size={16} className="text-[#7C3AED]" /> Arrival</span>
                <span className="text-[13px] font-extrabold text-[#111827]">10:15 AM</span>
              </div>
              <div className="flex items-center justify-between p-3 bg-white border border-[#E5E7EB] rounded-lg">
                <span className="text-[13px] font-bold flex items-center gap-2"><Clock size={16} className="text-[#7C3AED]" /> Mid-Job</span>
                <span className="text-[13px] font-extrabold text-[#111827]">2:00 PM</span>
              </div>
              <div className="flex items-center justify-between p-3 bg-white border border-[#E5E7EB] rounded-lg">
                <span className="text-[13px] font-bold flex items-center gap-2"><Clock size={16} className="text-[#7C3AED]" /> Departure</span>
                <span className="text-[13px] font-extrabold text-[#111827]">6:15 PM</span>
              </div>
            </div>
          </Card>
          <button 
            onClick={() => router.push(`/orders/1`)}
            className="w-full h-14 bg-[#059669] text-white rounded-full font-extrabold text-[16px] flex items-center justify-center gap-2 shadow-lg hover:bg-[#047857] transition-all"
          >
            <ShieldCheck size={20} /> ACTIVATE SAFETY MODE
          </button>
        </div>
      )}
    </div>
  );
}
