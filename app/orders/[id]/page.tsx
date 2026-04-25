"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { Card, Badge, Avatar, Button, Modal, Input } from "@/components/ui";
import { CircleCheck, Circle, AlertTriangle, MapPin, Lock, Unlock, Star, UserPlus, Building, IndianRupee } from "lucide-react";

export default function OrderDetailPage({ params }: { params: { id: string } }) {
  const router = useRouter();
  
  // Job Status
  const [status, setStatus] = useState<"active" | "completed">("active");
  const [isReviewModalOpen, setReviewModalOpen] = useState(false);
  const [isNetworkModalOpen, setNetworkModalOpen] = useState(false);

  // Safety Tracker (Stage 3) States
  const [safetyStep, setSafetyStep] = useState<"A" | "B" | "C" | "Done">("A");
  const [missedCheckIn, setMissedCheckIn] = useState(false);
  const [missedCheckOut, setMissedCheckOut] = useState(false);
  const [locationWarning, setLocationWarning] = useState(false);
  const [sosTriggered, setSosTriggered] = useState(false);

  const handleComplete = () => {
    setStatus("completed");
    setReviewModalOpen(true);
  };

  const handleSOS = () => setSosTriggered(true);

  if (sosTriggered) {
    return (
      <div style={{ position: "fixed", inset: 0, background: "var(--color-danger)", color: "#fff", zIndex: 9999, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: "24px", textAlign: "center" }}>
        <AlertTriangle size={80} style={{ marginBottom: "24px", animation: "pulse 1.5s infinite" }} />
        <h1 style={{ fontSize: "32px", fontWeight: 800, marginBottom: "16px" }}>SOS SENT</h1>
        <p style={{ fontSize: "18px", fontWeight: 600, marginBottom: "12px" }}>SOS Sent to Mom, Sarah</p>
        <p style={{ fontSize: "15px", marginBottom: "32px", opacity: 0.9 }}>Your live location is actively sharing.</p>
        
        <div style={{ width: "100%", maxWidth: "300px", height: "150px", background: "rgba(255,255,255,0.2)", borderRadius: "var(--radius-lg)", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: "32px" }}>
          <MapPin size={32} />
          <span style={{ marginLeft: "8px", fontWeight: 700 }}>Locating...</span>
        </div>

        <Button variant="ghost" size="lg" style={{ background: "rgba(0,0,0,0.3)", color: "#fff", border: "1px solid #fff" }} onClick={() => setSosTriggered(false)}>
          Cancel SOS (Hold 3s)
        </Button>
      </div>
    );
  }

  return (
    <div style={{ maxWidth: "720px", margin: "0 auto", padding: "24px 16px", minHeight: "100vh" }}>
      
      {/* Stepper context */}
      {status === "active" && (
        <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "12px", marginBottom: "32px", fontSize: "13px", fontWeight: 700 }}>
          <div style={{ display: "flex", alignItems: "center", gap: "6px", color: "var(--color-success)" }}>
            <CircleCheck size={16} /> Stage 1
          </div>
          <div style={{ width: "24px", height: "2px", background: "var(--color-success)" }} />
          <div style={{ display: "flex", alignItems: "center", gap: "6px", color: "var(--color-success)" }}>
            <CircleCheck size={16} /> Stage 2
          </div>
          <div style={{ width: "24px", height: "2px", background: "var(--color-primary)" }} />
          <div style={{ display: "flex", alignItems: "center", gap: "6px", color: "var(--color-primary)" }}>
            <div style={{ width: "16px", height: "16px", borderRadius: "50%", background: "var(--color-primary)" }} /> Stage 3
          </div>
        </div>
      )}

      {/* Escrow Banner */}
      {status === "active" ? (
        <div style={{ display: "flex", alignItems: "center", gap: "8px", background: "var(--color-warning-light)", color: "var(--color-warning)", padding: "12px", borderRadius: "var(--radius-md)", marginBottom: "24px", fontSize: "13px", fontWeight: 700 }}>
          <Lock size={16} />
          Payment held securely in Escrow: <IndianRupee size={12}/> 600
        </div>
      ) : (
        <div style={{ display: "flex", alignItems: "center", gap: "8px", background: "var(--color-success-light)", color: "var(--color-success)", padding: "12px", borderRadius: "var(--radius-md)", marginBottom: "24px", fontSize: "13px", fontWeight: 700 }}>
          <Unlock size={16} />
          Payment of <IndianRupee size={12}/> 600 automatically released to your wallet.
        </div>
      )}

      {/* Client Info */}
      <Card padding="md" style={{ marginBottom: "24px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div style={{ display: "flex", gap: "12px", alignItems: "center" }}>
            <Avatar name="TechNova Solutions" size="md" />
            <div>
              <h1 style={{ fontSize: "16px", fontWeight: 800, display: "flex", alignItems: "center", gap: "6px" }}>Senior UI/UX Designer</h1>
              <p style={{ fontSize: "13px", color: "var(--color-text-muted)", display: "flex", alignItems: "center", gap: "4px" }}><Building size={14}/> TechNova Solutions</p>
            </div>
          </div>
          <Badge variant={status === "active" ? "primary" : "success"} label={status} />
        </div>
      </Card>

      {/* STAGE 3: ACTIVE SAFETY MONITOR */}
      {status === "active" && (
        <div style={{ marginBottom: "32px" }}>
          <h2 style={{ fontSize: "18px", fontWeight: 800, marginBottom: "16px" }}>Safety Status</h2>
          
          <Card padding="md" style={{ position: "relative" }}>
            <div style={{ position: "absolute", left: "28px", top: "40px", bottom: "40px", width: "2px", background: "var(--color-border)" }} />
            
            {/* Step A: Check In */}
            <div style={{ position: "relative", paddingLeft: "40px", marginBottom: "24px" }}>
              <div style={{ position: "absolute", left: "6px", top: "0" }}>
                {safetyStep === "A" ? <div style={{ width: "16px", height: "16px", borderRadius: "50%", background: "var(--color-primary)" }} /> : <CircleCheck size={18} color="var(--color-success)" />}
              </div>
              <h3 style={{ fontSize: "15px", fontWeight: 700, marginBottom: "8px" }}>Check In on Arrival</h3>
              {safetyStep === "A" && (
                <>
                  <Button variant="primary" style={{ background: "var(--color-success)" }} onClick={() => setSafetyStep("B")}>I Have Arrived</Button>
                  <Button variant="ghost" size="sm" onClick={() => setMissedCheckIn(true)}>Simulate Miss</Button>
                  {missedCheckIn && (
                    <div style={{ border: "2px solid var(--color-danger)", background: "var(--color-danger-light)", padding: "12px", borderRadius: "var(--radius-md)", marginTop: "12px", animation: "pulse 2s infinite" }}>
                      <p style={{ fontSize: "13px", color: "var(--color-danger)", fontWeight: 700, marginBottom: "8px" }}>Missed check-in — alerting contacts in 10 min</p>
                      <Button variant="secondary" size="sm" onClick={() => setMissedCheckIn(false)}>I'm Safe</Button>
                    </div>
                  )}
                </>
              )}
            </div>

            {/* Step B: During Work */}
            <div style={{ position: "relative", paddingLeft: "40px", marginBottom: "24px" }}>
              <div style={{ position: "absolute", left: "6px", top: "0" }}>
                {safetyStep === "A" ? <Circle size={18} color="var(--color-gray-400)" /> : safetyStep === "B" ? <div style={{ width: "16px", height: "16px", borderRadius: "50%", background: "var(--color-primary)" }} /> : <CircleCheck size={18} color="var(--color-success)" />}
              </div>
              <h3 style={{ fontSize: "15px", fontWeight: 700, marginBottom: "8px", color: safetyStep === "A" ? "var(--color-gray-400)" : "var(--color-text)" }}>During Work</h3>
              {safetyStep === "B" && (
                <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                  <div style={{ background: "var(--color-surface-2)", padding: "12px", borderRadius: "var(--radius-md)" }}>
                    <div style={{ display: "flex", justifyContent: "space-between", fontSize: "13px", fontWeight: 700, marginBottom: "8px" }}>
                      <span>Duration</span>
                      <span style={{ color: "var(--color-primary)" }}>2h 45m remaining</span>
                    </div>
                    <div style={{ width: "100%", height: "6px", background: "var(--color-gray-300)", borderRadius: "3px" }}>
                      <div style={{ width: "15%", height: "100%", background: "var(--color-primary)", borderRadius: "3px" }} />
                    </div>
                  </div>

                  <div style={{ display: "flex", gap: "8px" }}>
                    <Button variant="primary" onClick={() => setSafetyStep("C")}>Simulate Fast-forward</Button>
                    <Button variant="ghost" onClick={() => setLocationWarning(true)}>Simulate Stagnation</Button>
                  </div>

                  {locationWarning && (
                    <div style={{ background: "var(--color-warning-light)", padding: "12px", borderRadius: "var(--radius-md)", border: "1px solid var(--color-warning)" }}>
                      <p style={{ fontSize: "13px", fontWeight: 700, color: "var(--color-warning)", marginBottom: "8px" }}>No movement detected — are you okay?</p>
                      <div style={{ display: "flex", gap: "8px" }}>
                        <Button variant="primary" style={{ background: "var(--color-success)", flex: 1 }} size="sm" onClick={() => setLocationWarning(false)}>Yes I'm Fine</Button>
                        <Button variant="danger" size="sm" style={{ flex: 1 }} onClick={handleSOS}>Send SOS</Button>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Step C: Check Out */}
            <div style={{ position: "relative", paddingLeft: "40px" }}>
              <div style={{ position: "absolute", left: "6px", top: "0" }}>
                {safetyStep === "Done" ? <CircleCheck size={18} color="var(--color-success)" /> : safetyStep === "C" ? <div style={{ width: "16px", height: "16px", borderRadius: "50%", background: "var(--color-primary)" }} /> : <Circle size={18} color="var(--color-gray-400)" />}
              </div>
              <h3 style={{ fontSize: "15px", fontWeight: 700, marginBottom: "8px", color: safetyStep !== "C" && safetyStep !== "Done" ? "var(--color-gray-400)" : "var(--color-text)" }}>Check Out When Done</h3>
              {safetyStep === "C" && (
                <>
                  <Button variant="primary" style={{ background: "var(--color-success)" }} onClick={() => setSafetyStep("Done")}>I'm Done, Heading Home</Button>
                  <Button variant="ghost" size="sm" onClick={() => setMissedCheckOut(true)}>Simulate Miss</Button>
                  {missedCheckOut && (
                    <div style={{ background: "var(--color-danger-light)", padding: "12px", borderRadius: "var(--radius-md)", border: "1px solid var(--color-danger)", marginTop: "12px" }}>
                      <p style={{ fontSize: "13px", fontWeight: 700, color: "var(--color-danger)", marginBottom: "8px" }}>Missed check-out — alerting contacts</p>
                      <Button variant="secondary" size="sm" onClick={() => setMissedCheckOut(false)}>I'm Safe</Button>
                    </div>
                  )}
                </>
              )}
              {safetyStep === "Done" && (
                <div style={{ color: "var(--color-success)", fontSize: "13px", fontWeight: 700 }}>Safely checked out. Great job!</div>
              )}
            </div>
          </Card>

          {/* SOS Card */}
          <Card padding="lg" style={{ background: "var(--color-danger-light)", border: "2px solid var(--color-danger)", marginTop: "16px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "16px", color: "var(--color-danger)" }}>
              <AlertTriangle size={24} />
              <h3 style={{ fontSize: "20px", fontWeight: 800 }}>Emergency SOS</h3>
            </div>
            <Button variant="danger" size="lg" fullWidth onClick={handleSOS} style={{ fontSize: "16px", fontWeight: 800, padding: "16px 0" }}>Send SOS Now</Button>
          </Card>
        </div>
      )}

      {/* Post-Job Action */}
      {status === "active" && safetyStep === "Done" && (
        <Button variant="primary" size="lg" fullWidth onClick={handleComplete}>Mark as Complete</Button>
      )}

      {/* Modals */}
      <Modal isOpen={isReviewModalOpen} onClose={() => setReviewModalOpen(false)} title="Rate your Client">
        <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
          <div style={{ display: "flex", gap: "8px", color: "#F59E0B", fontSize: "32px", justifyContent: "center" }}>
            <Star size={32} fill="#F59E0B" /> <Star size={32} fill="#F59E0B" /> <Star size={32} fill="#F59E0B" /> <Star size={32} fill="#F59E0B" /> <Star size={32} fill="#F59E0B" />
          </div>
          <textarea placeholder="Write a brief review..." style={{ width: "100%", minHeight: "80px", padding: "12px", border: "1.5px solid var(--color-border)", borderRadius: "var(--radius-md)" }} />
          <Button variant="primary" onClick={() => { setReviewModalOpen(false); setNetworkModalOpen(true); }}>Submit Review</Button>
        </div>
      </Modal>

      <Modal isOpen={isNetworkModalOpen} onClose={() => setNetworkModalOpen(false)} title="Great Job!">
        <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
          <div style={{ background: "var(--color-primary-subtle)", padding: "16px", borderRadius: "var(--radius-md)", textAlign: "center" }}>
            <h4 style={{ fontSize: "15px", fontWeight: 700, color: "var(--color-primary)", marginBottom: "8px" }}>Add to Network?</h4>
            <Button variant="secondary" size="sm" fullWidth style={{ display: "flex", justifyContent: "center", alignItems: "center", gap: "6px" }}><UserPlus size={16}/> Add Client</Button>
          </div>
          <Button variant="primary" fullWidth onClick={() => { setNetworkModalOpen(false); router.push("/profile"); }}>Go to Profile</Button>
        </div>
      </Modal>

    </div>
  );
}
