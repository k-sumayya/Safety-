"use client";

import React, { useState } from "react";
import { Card, Badge, Button, Modal } from "@/components/ui";
import { Wallet, IndianRupee, AlertCircle, BarChart2, CheckCircle2, ChevronRight, FileDown } from "lucide-react";

export default function PaymentsPage() {
  const [isWithdrawModalOpen, setWithdrawModalOpen] = useState(false);
  const [isDisputeModalOpen, setDisputeModalOpen] = useState(false);

  return (
    <div style={{ width: "100%", padding: "24px 16px", minHeight: "100vh" }}>
      
      <div style={{ marginBottom: "32px", display: "flex", alignItems: "center", gap: "12px" }}>
        <Wallet size={28} color="var(--color-primary)" />
        <div>
          <h1 style={{ fontSize: "24px", fontWeight: 800, marginBottom: "4px", letterSpacing: "-0.03em" }}>Payments & Wallet</h1>
          <p style={{ fontSize: "14px", color: "var(--color-text-muted)" }}>Track your earnings, escrows, and disputes.</p>
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 300px), 1fr))", gap: "24px", marginBottom: "32px" }}>
        
        {/* Wallet Balance */}
        <Card padding="lg" style={{ background: "linear-gradient(135deg, var(--color-primary-light), var(--color-primary))", color: "#fff", border: "none" }}>
          <p style={{ fontSize: "14px", fontWeight: 700, opacity: 0.9, marginBottom: "8px", textTransform: "uppercase" }}>Available to Withdraw</p>
          <div style={{ fontSize: "36px", fontWeight: 800, marginBottom: "24px", display: "flex", alignItems: "center", gap: "4px" }}><IndianRupee size={28}/> 14,500</div>
          <div style={{ display: "flex", gap: "12px" }}>
            <Button variant="ghost" style={{ background: "#fff", color: "var(--color-primary)", flex: 1 }} onClick={() => setWithdrawModalOpen(true)}>Request Payout</Button>
          </div>
        </Card>

        {/* Escrow Status */}
        <Card padding="lg" style={{ background: "var(--color-surface-2)", border: "none" }}>
          <p style={{ fontSize: "14px", fontWeight: 700, color: "var(--color-text-muted)", marginBottom: "8px", textTransform: "uppercase" }}>Held in Escrow</p>
          <div style={{ fontSize: "36px", fontWeight: 800, marginBottom: "8px", color: "var(--color-warning)", display: "flex", alignItems: "center", gap: "4px" }}><IndianRupee size={28}/> 2,400</div>
          <p style={{ fontSize: "13px", color: "var(--color-text-muted)", marginBottom: "24px", lineHeight: 1.5 }}>
            These funds are held securely for active jobs and will be released upon completion.
          </p>
          <Button variant="secondary" fullWidth style={{ display: "flex", alignItems: "center", gap: "6px", justifyContent: "center" }} onClick={() => setDisputeModalOpen(true)}>
            <AlertCircle size={16}/> Raise Dispute
          </Button>
        </Card>
      </div>

      {/* Income Tracker Chart */}
      <Card padding="lg" style={{ marginBottom: "32px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "24px" }}>
          <h3 style={{ fontSize: "18px", fontWeight: 800, display: "flex", alignItems: "center", gap: "8px" }}><BarChart2 size={20} color="var(--color-primary)" /> Income Tracking</h3>
          <select style={{ padding: "8px 12px", borderRadius: "var(--radius-md)", border: "1.5px solid var(--color-border)", fontSize: "13px", fontWeight: 600, background: "var(--color-surface)" }}>
            <option>Last 6 Weeks</option>
            <option>Last 6 Months</option>
          </select>
        </div>
        
        {/* Simple SVG Bar Chart Mock */}
        <div style={{ height: "180px", width: "100%", display: "flex", alignItems: "flex-end", gap: "12px", justifyContent: "space-between", paddingTop: "20px", borderBottom: "1px solid var(--color-border)", paddingBottom: "8px" }}>
          {[
            { h: 30, lbl: "W1" }, { h: 50, lbl: "W2" }, { h: 20, lbl: "W3" }, 
            { h: 80, lbl: "W4" }, { h: 100, lbl: "W5" }, { h: 60, lbl: "W6" }
          ].map((bar, i) => (
            <div key={i} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: "8px" }}>
              <div style={{ width: "100%", maxWidth: "40px", height: `${bar.h}%`, background: "var(--color-primary)", borderRadius: "4px 4px 0 0", opacity: i === 5 ? 1 : 0.4 }} />
              <div style={{ fontSize: "12px", color: "var(--color-text-muted)", fontWeight: 600 }}>{bar.lbl}</div>
            </div>
          ))}
        </div>
      </Card>

      {/* Transaction History */}
      <div>
        <h3 style={{ fontSize: "18px", fontWeight: 800, marginBottom: "16px" }}>Recent Transactions</h3>
        <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
          {[
            { id: "1", title: "Event Photography", client: "Sarah J.", amt: "5,000", status: "Released", date: "Oct 25" },
            { id: "2", title: "Logo Design", client: "Startup Inc", amt: "2,400", status: "Escrow", date: "Oct 24" },
            { id: "3", title: "Social Media Banner", client: "TechNova", amt: "1,200", status: "Released", date: "Oct 20" },
          ].map(tx => (
            <Card key={tx.id} padding="md" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", cursor: "pointer" }} hoverable>
              <div>
                <h4 style={{ fontSize: "15px", fontWeight: 700, marginBottom: "4px" }}>{tx.title}</h4>
                <p style={{ fontSize: "13px", color: "var(--color-text-muted)" }}>{tx.client} · {tx.date}</p>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
                <div style={{ textAlign: "right" }}>
                  <div style={{ fontSize: "16px", fontWeight: 800, marginBottom: "4px", color: tx.status === "Released" ? "var(--color-success)" : "var(--color-warning)", display: "flex", alignItems: "center", justifyContent: "flex-end", gap: "2px" }}><IndianRupee size={14}/> {tx.amt}</div>
                  <Badge variant={tx.status === "Released" ? "success" : "warning"} label={tx.status} />
                </div>
                <ChevronRight size={18} color="var(--color-gray-400)" />
              </div>
            </Card>
          ))}
        </div>
      </div>

      <Modal isOpen={isWithdrawModalOpen} onClose={() => setWithdrawModalOpen(false)} title="Confirm Payout">
        <div style={{ display: "flex", flexDirection: "column", gap: "16px", textAlign: "center" }}>
          <div style={{ fontSize: "32px", fontWeight: 800, color: "var(--color-primary)" }}>₹14,500</div>
          <p style={{ fontSize: "14px", color: "var(--color-text-muted)" }}>Will be transferred to your registered bank account ending in <strong>1234</strong>.</p>
          <Button variant="primary" size="lg" onClick={() => setWithdrawModalOpen(false)}>Confirm Transfer</Button>
        </div>
      </Modal>

      <Modal isOpen={isDisputeModalOpen} onClose={() => setDisputeModalOpen(false)} title="Raise Dispute">
        <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
          <p style={{ fontSize: "14px", color: "var(--color-text-muted)" }}>Please describe the issue with this job or client. Escrow funds will remain locked until this is resolved.</p>
          <select style={{ padding: "12px", borderRadius: "var(--radius-md)", border: "1.5px solid var(--color-border)", fontSize: "14px", outline: "none" }}>
            <option>Client unresponsive</option>
            <option>Payment delayed</option>
            <option>Scope creep</option>
            <option>Safety concern</option>
          </select>
          <textarea placeholder="Provide details..." style={{ width: "100%", minHeight: "100px", padding: "12px", border: "1.5px solid var(--color-border)", borderRadius: "var(--radius-md)" }} />
          <Button variant="danger" size="lg" onClick={() => setDisputeModalOpen(false)}>Submit Dispute</Button>
        </div>
      </Modal>

    </div>
  );
}
