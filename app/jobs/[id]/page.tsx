"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { Badge, Card, Avatar, Button } from "@/components/ui";
import { 
  ChevronLeft, MapPin, Clock, IndianRupee, ShieldCheck, ShieldAlert, Star, 
  BadgeCheck, Code2, Hammer, Wifi, Building2, Laptop, Building, Phone, 
  Calendar, Briefcase, Flag, MessageCircle, AlertTriangle
} from "lucide-react";

const MOCK_JOB_DETAIL = {
  id: "1",
  type: "company",
  title: "Senior UI/UX Designer",
  employerName: "TechNova Solutions",
  location: "Remote (Global)",
  hours: "10 AM–6 PM",
  duration: "3 Months",
  pay: "₹800–₹1,200/hr",
  description: "We are looking for an experienced UI/UX Designer to lead the redesign of our core mobile application. You will be working closely with our product and engineering teams to deliver a seamless, modern, and accessible user experience. The project involves 3 core user flows and establishing a robust design system.",
  rating: 4.8,
  reviewsCount: 124,
  trustScore: "High",
  numericTrust: 95,
  verified: true,
  isTech: true,
  workMode: "Remote",
  tags: ["UI/UX", "Figma", "Design Systems", "Mobile App"],
  trustDetails: {
    riskLevel: "Low",
    communityReports: 0,
    paymentReliability: "Always pays on time",
  },
  reviews: [
    { id: "r1", user: "Aisha M.", isVerified: true, rating: 5, date: "1 week ago", text: "Incredible client. Crystal clear requirements, and payment was released exactly on schedule. Highly recommended!", tags: ["Paid on time", "Clear instructions"] },
    { id: "r2", user: "Priya K.", isVerified: true, rating: 5, date: "2 weeks ago", text: "Very professional team. The communication was excellent.", tags: ["Professional", "Recommended"] },
    { id: "r3", user: "Sneha R.", isVerified: false, rating: 4, date: "1 month ago", text: "Good project overall. Slightly slow to reply during weekends, but no major issues.", tags: ["Safe location"] },
    { id: "r4", user: "Divya S.", isVerified: true, rating: 5, date: "2 months ago", text: "One of the best experiences I've had on SafeWork.", tags: ["Paid on time", "Recommended"] },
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
  const modeColor = job.workMode === "Remote" ? "info" : job.workMode === "On-site" ? "warning" : "primary";
  const TechIcon = job.isTech ? Code2 : Hammer;
  const WorkModeIcon = job.workMode === "Remote" ? Wifi : job.workMode === "On-site" ? Building2 : Laptop;

  const handleAcceptClick = () => {
    router.push(`/jobs/${params.id}/safety`);
  };

  return (
    <div style={{ width: "100%", minHeight: "100vh", position: "relative", paddingBottom: "100px", background: "var(--color-bg)" }}>
      
      {/* HEADER SECTION */}
      <div style={{ background: "var(--color-surface)", borderBottom: "1px solid var(--color-border)", padding: "24px 16px", marginBottom: "32px" }}>
        <div style={{ maxWidth: "720px", margin: "0 auto" }}>
          <button onClick={() => router.back()} style={{ display: "flex", alignItems: "center", gap: "6px", fontSize: "14px", fontWeight: 700, color: "var(--color-gray-600)", background: "none", border: "none", cursor: "pointer", marginBottom: "24px", padding: 0 }}>
            <ChevronLeft size={16} /> Back to Jobs
          </button>
          
          <h1 style={{ fontSize: "28px", fontWeight: 800, lineHeight: 1.2, marginBottom: "16px", color: "var(--color-text)" }}>{job.title}</h1>
          
          <div style={{ display: "flex", gap: "8px", flexWrap: "wrap", alignItems: "center", marginBottom: "24px" }}>
            <Badge variant="neutral" label={<span style={{ display: "flex", alignItems: "center", gap: "6px" }}><TechIcon size={12}/> {job.isTech ? "Tech" : "Non-tech"}</span>} />
            {job.verified && <Badge variant="success" label={<span style={{ display: "flex", alignItems: "center", gap: "6px" }}><BadgeCheck size={12}/> Verified</span>} />}
            <Badge variant={modeColor} label={<span style={{ display: "flex", alignItems: "center", gap: "6px" }}><WorkModeIcon size={12}/> {job.workMode}</span>} />
          </div>

          <div style={{ fontSize: "24px", fontWeight: 800, color: "var(--color-primary)", display: "flex", alignItems: "center", gap: "6px", marginBottom: "16px" }}>
            <IndianRupee size={24} /> {job.pay}
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: "16px", flexWrap: "wrap", fontSize: "14px", color: "var(--color-gray-600)", fontWeight: 500 }}>
            <span style={{ display: "flex", alignItems: "center", gap: "6px" }}><MapPin size={16} /> {job.location}</span>
            <span style={{ display: "flex", alignItems: "center", gap: "6px" }}><Clock size={16} /> {job.hours}</span>
            <span style={{ display: "flex", alignItems: "center", gap: "6px" }}><Calendar size={16} /> {job.duration}</span>
          </div>
        </div>
      </div>

      <div style={{ maxWidth: "720px", margin: "0 auto", padding: "0 16px", display: "flex", flexDirection: "column", gap: "32px" }}>
        
        {/* CLIENT CARD */}
        <Card padding="md" style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: "16px" }}>
            <div style={{ display: "flex", gap: "16px", alignItems: "center" }}>
              <Avatar name={job.employerName} size="lg" />
              <div>
                <h3 style={{ fontSize: "16px", fontWeight: 700, color: "var(--color-text)", display: "flex", alignItems: "center", gap: "8px", margin: 0, marginBottom: "4px" }}>
                  {job.employerName}
                  {job.verified && <BadgeCheck size={16} color="var(--color-success)" />}
                </h3>
                <div style={{ fontSize: "14px", color: "var(--color-text-muted)", display: "flex", alignItems: "center", gap: "6px" }}>
                  {job.type === "company" ? <Building size={14}/> : <UserCircle size={14}/>} {job.type === "company" ? "Company" : "Individual"}
                </div>
              </div>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: "8px", fontSize: "14px", fontWeight: 700, background: "var(--color-surface-2)", padding: "8px 12px", borderRadius: "var(--radius-md)", border: "1px solid var(--color-border)" }}>
              <Star size={16} color="#F59E0B" fill="#F59E0B" /> Trust Score: {job.numericTrust}
            </div>
          </div>
          
          <div style={{ display: "flex", alignItems: "center", gap: "8px", fontSize: "14px", fontWeight: 700, color: job.trustDetails.paymentReliability.includes("delays") ? "var(--color-warning)" : "var(--color-success)" }}>
            <IndianRupee size={16} /> {job.trustDetails.paymentReliability}
          </div>

          {job.type === "individual" && (
            <div style={{ display: "flex", gap: "12px", marginTop: "8px" }}>
              <Button variant="ghost" size="sm" style={{ flex: 1, border: "1.5px solid var(--color-primary)", color: "var(--color-primary)", display: "flex", alignItems: "center", justifyContent: "center", gap: "6px" }}>
                <Phone size={14} /> Call Before Accepting
              </Button>
              <Button variant="ghost" size="sm" style={{ flex: 1, border: "1.5px solid var(--color-border)", color: "var(--color-gray-700)", display: "flex", alignItems: "center", justifyContent: "center", gap: "6px" }}>
                <MessageCircle size={14} /> Message
              </Button>
            </div>
          )}
        </Card>

        {/* JOB DESCRIPTION SECTION */}
        <section style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
          <h2 style={{ fontSize: "20px", fontWeight: 800, display: "flex", alignItems: "center", gap: "8px", margin: 0 }}>
            <Briefcase size={20} color="var(--color-primary)" /> About This Job
          </h2>
          <p style={{ fontSize: "16px", color: "var(--color-gray-800)", lineHeight: 1.6, margin: 0 }}>
            {job.description}
          </p>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))", gap: "12px", marginTop: "8px" }}>
            <Card padding="sm" style={{ display: "flex", alignItems: "center", gap: "12px", background: "var(--color-surface-2)", border: "none" }}>
              <Clock size={16} color="var(--color-primary)" />
              <div>
                <p style={{ fontSize: "12px", color: "var(--color-text-muted)", fontWeight: 700, textTransform: "uppercase" }}>Working Hours</p>
                <p style={{ fontSize: "14px", fontWeight: 600 }}>{job.hours}</p>
              </div>
            </Card>
            <Card padding="sm" style={{ display: "flex", alignItems: "center", gap: "12px", background: "var(--color-surface-2)", border: "none" }}>
              <MapPin size={16} color="var(--color-primary)" />
              <div>
                <p style={{ fontSize: "12px", color: "var(--color-text-muted)", fontWeight: 700, textTransform: "uppercase" }}>Work Location</p>
                <p style={{ fontSize: "14px", fontWeight: 600 }}>{job.location}</p>
              </div>
            </Card>
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "8px", marginTop: "8px" }}>
            {job.tags.map(t => (
              <Badge key={t} variant="neutral" label={t} />
            ))}
          </div>
        </section>

        {/* SAFETY SNAPSHOT SECTION */}
        <section style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
          <h2 style={{ fontSize: "20px", fontWeight: 800, display: "flex", alignItems: "center", gap: "8px", margin: 0 }}>
            <ShieldCheck size={20} color="var(--color-success)" /> Safety Overview
          </h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: "12px" }}>
            <Card padding="sm" style={{ display: "flex", flexDirection: "column", gap: "8px", alignItems: "flex-start", background: "var(--color-surface-2)", border: "none" }}>
              <span style={{ fontSize: "13px", fontWeight: 700, color: "var(--color-text-muted)", textTransform: "uppercase" }}>Risk Level</span>
              <Badge variant={trustColor} label={
                <span style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                  {job.trustScore === "High" ? <ShieldCheck size={14}/> : <ShieldAlert size={14}/>} {job.trustDetails.riskLevel}
                </span>
              } />
            </Card>
            <Card padding="sm" style={{ display: "flex", flexDirection: "column", gap: "8px", alignItems: "flex-start", background: "var(--color-surface-2)", border: "none" }}>
              <span style={{ fontSize: "13px", fontWeight: 700, color: "var(--color-text-muted)", textTransform: "uppercase" }}>Trust Score</span>
              <div style={{ fontSize: "16px", fontWeight: 800, display: "flex", alignItems: "center", gap: "6px" }}><ShieldCheck size={16} color="var(--color-success)" /> {job.numericTrust} / 100</div>
            </Card>
            <Card padding="sm" style={{ display: "flex", flexDirection: "column", gap: "8px", alignItems: "flex-start", background: "var(--color-surface-2)", border: "none" }}>
              <span style={{ fontSize: "13px", fontWeight: 700, color: "var(--color-text-muted)", textTransform: "uppercase" }}>Community Reports</span>
              <div style={{ fontSize: "16px", fontWeight: 800, display: "flex", alignItems: "center", gap: "6px", color: job.trustDetails.communityReports > 0 ? "var(--color-warning)" : "var(--color-success)" }}><Flag size={16} /> {job.trustDetails.communityReports} flags</div>
            </Card>
          </div>
          <Card padding="sm" style={{ border: "1px solid var(--color-border)" }}>
            <div style={{ width: "100%", height: "150px", background: "#f3f4f6", borderRadius: "var(--radius-md)", position: "relative", overflow: "hidden", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: "12px" }}>
              {/* SVG Mock */}
              <svg width="100%" height="100%" viewBox="0 0 400 150" preserveAspectRatio="none">
                <rect width="400" height="150" fill="#e5e7eb" />
                <circle cx="200" cy="75" r="60" fill="var(--color-success)" opacity="0.3" />
              </svg>
              <MapPin size={28} color="var(--color-primary)" style={{ position: "absolute", zIndex: 2 }} />
            </div>
            <div style={{ display: "flex", gap: "16px", fontSize: "12px", fontWeight: 600, justifyContent: "center" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "6px" }}><span style={{ width: "10px", height: "10px", borderRadius: "50%", background: "var(--color-success)" }}/> Safe</div>
              <div style={{ display: "flex", alignItems: "center", gap: "6px" }}><span style={{ width: "10px", height: "10px", borderRadius: "50%", background: "var(--color-warning)" }}/> Moderate</div>
              <div style={{ display: "flex", alignItems: "center", gap: "6px" }}><span style={{ width: "10px", height: "10px", borderRadius: "50%", background: "var(--color-danger)" }}/> Risky</div>
            </div>
          </Card>
        </section>

        {/* REVIEWS SECTION */}
        <section style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
          <h2 style={{ fontSize: "20px", fontWeight: 800, display: "flex", alignItems: "center", gap: "8px", margin: 0 }}>
            <Star size={20} color="#F59E0B" fill="#F59E0B" /> Reviews ({job.reviewsCount})
          </h2>
          
          <div style={{ display: "flex", alignItems: "flex-start", gap: "24px", flexWrap: "wrap", background: "var(--color-surface-2)", padding: "24px", borderRadius: "var(--radius-lg)" }}>
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", minWidth: "120px" }}>
              <div style={{ fontSize: "48px", fontWeight: 800, lineHeight: 1 }}>{job.rating}</div>
              <div style={{ display: "flex", gap: "2px", color: "#F59E0B", marginTop: "8px", marginBottom: "4px" }}>
                <Star size={16} fill="#F59E0B" /><Star size={16} fill="#F59E0B" /><Star size={16} fill="#F59E0B" /><Star size={16} fill="#F59E0B" /><Star size={16} fill="#F59E0B" opacity={0.5} />
              </div>
              <p style={{ fontSize: "13px", color: "var(--color-text-muted)", fontWeight: 500 }}>({job.reviewsCount} reviews)</p>
            </div>
            
            <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: "8px", minWidth: "200px" }}>
              {job.chart.map(c => (
                <div key={c.stars} style={{ display: "flex", alignItems: "center", gap: "12px", fontSize: "13px", fontWeight: 600 }}>
                  <span style={{ width: "24px" }}>{c.stars}</span>
                  <div style={{ flex: 1, height: "8px", background: "var(--color-gray-300)", borderRadius: "4px", overflow: "hidden" }}>
                    <div style={{ width: `${c.pct}%`, height: "100%", background: "var(--color-primary)" }} />
                  </div>
                  <span style={{ width: "32px", textAlign: "right" }}>{c.pct}%</span>
                </div>
              ))}
            </div>
          </div>

          <div style={{ display: "flex", flexDirection: "column" }}>
            {job.reviews.map((r, i) => (
              <div key={r.id} style={{ display: "flex", flexDirection: "column", gap: "12px", padding: "24px 0", borderBottom: i < job.reviews.length - 1 ? "1px solid var(--color-border)" : "none" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                  <div style={{ display: "flex", gap: "12px", alignItems: "center" }}>
                    <Avatar name={r.user} size="sm" />
                    <div>
                      <h4 style={{ fontSize: "15px", fontWeight: 700, margin: 0, display: "flex", alignItems: "center", gap: "6px" }}>
                        {r.user} {r.isVerified && <BadgeCheck size={14} color="var(--color-success)" />}
                      </h4>
                      <p style={{ fontSize: "12px", color: "var(--color-text-muted)" }}>{r.date}</p>
                    </div>
                  </div>
                  <div style={{ display: "flex", gap: "2px", color: "#F59E0B" }}>
                    {[...Array(5)].map((_, idx) => <Star key={idx} size={14} fill={idx < r.rating ? "#F59E0B" : "none"} opacity={idx < r.rating ? 1 : 0.3} />)}
                  </div>
                </div>
                <p style={{ fontSize: "14px", color: "var(--color-text)", lineHeight: 1.6, margin: 0 }}>{r.text}</p>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
                  {r.tags.map(t => <Badge key={t} variant="neutral" label={t} />)}
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* ACTION SECTION (STICKY BOTTOM BAR) */}
      <div style={{ position: "fixed", bottom: 0, left: 0, right: 0, background: "var(--color-surface)", padding: "16px 24px", borderTop: "1px solid var(--color-border)", boxShadow: "0 -4px 12px rgba(0,0,0,0.05)", zIndex: 50 }}>
        <div style={{ maxWidth: "720px", margin: "0 auto", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "16px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
            <Badge variant={trustColor} label={
              <span style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                {job.trustScore === "High" ? <ShieldCheck size={14}/> : <ShieldAlert size={14}/>} {job.trustScore === "High" ? "Low Risk" : "High Risk"}
              </span>
            } />
            <div style={{ display: "flex", alignItems: "center", gap: "6px", fontSize: "14px", fontWeight: 700, background: "var(--color-surface-2)", padding: "6px 12px", borderRadius: "var(--radius-md)", border: "1px solid var(--color-border)" }}>
              <Star size={14} color="#F59E0B" fill="#F59E0B" /> Trust: {job.numericTrust}
            </div>
          </div>
          <Button variant="primary" size="lg" onClick={handleAcceptClick} style={{ flex: "1 1 250px", marginLeft: "auto", display: "flex", justifyContent: "center", alignItems: "center", gap: "8px", fontWeight: 800 }}>
            <ShieldCheck size={18} /> Check Safety & Accept Job
          </Button>
        </div>
      </div>
    </div>
  );
}

// Stub for UserCircle since I imported it but didn't define it in lucide list for this file:
import { UserCircle } from "lucide-react";
