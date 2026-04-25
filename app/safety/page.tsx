"use client";

import React, { useState, useEffect } from "react";
import { Button, Card, Badge, Avatar, Input } from "@/components/ui";
import { 
  ShieldCheck, MapPin, Clock, CheckCircle2, UserCheck, UserPlus, Map, AlertTriangle, 
  Bluetooth, Lock, Unlock, FileDown, Share2, Upload, BarChart2, AlertCircle, ChevronDown, ChevronUp 
} from "lucide-react";

export default function SafetyPage() {
  const [activeTab, setActiveTab] = useState<"pre" | "during" | "post">("during");

  // Tab B States
  const [isSafetyModeOn, setIsSafetyModeOn] = useState(false);
  const [checkInStatus, setCheckInStatus] = useState<"pending" | "missed" | "arrived">("pending");
  const [checkOutStatus, setCheckOutStatus] = useState<"pending" | "missed" | "done">("pending");
  const [sosTriggered, setSosTriggered] = useState(false);
  const [locationWarning, setLocationWarning] = useState(false);
  const [shareLocation, setShareLocation] = useState(true);

  // Tab C States
  const [paymentStatus, setPaymentStatus] = useState<"escrow" | "released" | "overdue">("escrow");
  const [expandedIssue, setExpandedIssue] = useState<string | null>(null);

  // Tab B Logic
  const handleToggleSafety = () => setIsSafetyModeOn(!isSafetyModeOn);
  const handleSOS = () => setSosTriggered(true);

  if (sosTriggered) {
    return (
      <div style={{ position: "fixed", inset: 0, background: "var(--color-danger)", color: "#fff", zIndex: 9999, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: "24px", textAlign: "center" }}>
        <AlertTriangle size={80} style={{ marginBottom: "24px", animation: "pulse 1.5s infinite" }} />
        <h1 style={{ fontSize: "32px", fontWeight: 800, marginBottom: "16px" }}>SOS SENT</h1>
        <p style={{ fontSize: "18px", fontWeight: 600, marginBottom: "12px" }}>SOS Sent to Mom, Sister, Best Friend</p>
        <p style={{ fontSize: "15px", marginBottom: "32px", opacity: 0.9 }}>Your live location is actively sharing.</p>
        
        <div style={{ width: "100%", maxWidth: "300px", height: "150px", background: "rgba(255,255,255,0.2)", borderRadius: "var(--radius-lg)", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: "32px" }}>
          <MapPin size={32} />
          <span style={{ marginLeft: "8px", fontWeight: 700 }}>Locating...</span>
        </div>

        <Button variant="ghost" size="lg" style={{ background: "rgba(0,0,0,0.3)", color: "#fff" }} onClick={() => setSosTriggered(false)}>
          Cancel SOS (Hold 3s)
        </Button>
      </div>
    );
  }

  return (
    <div style={{ maxWidth: "640px", margin: "0 auto", padding: "24px 16px 80px", minHeight: "100vh" }}>
      
      <div style={{ marginBottom: "24px" }}>
        <h1 style={{ fontSize: "28px", fontWeight: 800, letterSpacing: "-0.03em", marginBottom: "8px" }}>Safety Center</h1>
        <p style={{ fontSize: "15px", color: "var(--color-text-muted)" }}>End-to-end protection for every job.</p>
      </div>

      {/* Tabs */}
      <div style={{ display: "flex", borderBottom: "1px solid var(--color-border)", marginBottom: "24px", overflowX: "auto" }}>
        {[
          { id: "pre", label: "Pre-Job" },
          { id: "during", label: "During Work" },
          { id: "post", label: "Post-Work" }
        ].map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as any)}
            style={{ flex: 1, padding: "14px 16px", fontSize: "14px", fontWeight: 700, whiteSpace: "nowrap", background: "none", border: "none", borderBottom: activeTab === tab.id ? "3px solid var(--color-primary)" : "3px solid transparent", color: activeTab === tab.id ? "var(--color-primary)" : "var(--color-text-muted)", cursor: "pointer", transition: "all 0.2s" }}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* TAB A: PRE-JOB */}
      {activeTab === "pre" && (
        <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
          <Card padding="md" accent="success">
            <h3 style={{ fontSize: "16px", fontWeight: 800, marginBottom: "8px" }}>Client Trust Verified</h3>
            <p style={{ fontSize: "14px", color: "var(--color-text-muted)" }}>Always review the safety heatmap and trust score before accepting a job. You can view these details on the active Job listing page.</p>
          </Card>
          <Card padding="md" style={{ background: "var(--color-surface-2)", border: "none" }}>
            <h3 style={{ fontSize: "16px", fontWeight: 800, marginBottom: "12px" }}>Safety Checklist</h3>
            <ul style={{ fontSize: "14px", display: "flex", flexDirection: "column", gap: "8px", paddingLeft: "20px" }}>
              <li>Confirm the client's identity on platform.</li>
              <li>Ensure funds are fully escrowed before leaving.</li>
              <li>Setup your Trusted Contacts in the During Work tab.</li>
              <li>Do not share your personal phone number directly.</li>
            </ul>
          </Card>
        </div>
      )}

      {/* TAB B: DURING WORK */}
      {activeTab === "during" && (
        <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
          
          {/* Safety Mode Activation Card */}
          <Card padding="lg" style={{ border: isSafetyModeOn ? "2px solid var(--color-primary)" : "1px solid var(--color-border)", boxShadow: isSafetyModeOn ? "0 0 15px rgba(127,119,221,0.3)" : "none", transition: "all 0.3s" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "16px" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                <ShieldCheck size={28} color={isSafetyModeOn ? "var(--color-primary)" : "var(--color-gray-400)"} />
                <h2 style={{ fontSize: "18px", fontWeight: 800, color: isSafetyModeOn ? "var(--color-primary)" : "var(--color-text)" }}>Safety Mode</h2>
              </div>
              <button 
                onClick={handleToggleSafety}
                style={{ width: "50px", height: "28px", borderRadius: "14px", background: isSafetyModeOn ? "var(--color-success)" : "var(--color-gray-300)", position: "relative", border: "none", cursor: "pointer", transition: "background 0.3s" }}
              >
                <div style={{ width: "24px", height: "24px", background: "#fff", borderRadius: "50%", position: "absolute", top: "2px", left: isSafetyModeOn ? "24px" : "2px", transition: "left 0.3s", boxShadow: "var(--shadow-sm)" }} />
              </button>
            </div>
            {isSafetyModeOn ? (
              <div>
                <p style={{ fontSize: "14px", fontWeight: 700, color: "var(--color-success)", marginBottom: "8px" }}>✓ You are being monitored safely</p>
                <div style={{ background: "var(--color-primary-subtle)", padding: "12px", borderRadius: "var(--radius-md)" }}>
                  <p style={{ fontSize: "13px", fontWeight: 700, color: "var(--color-primary-dark)" }}>Active Job: Event Photographer</p>
                  <p style={{ fontSize: "12px", color: "var(--color-primary)" }}>Client: Sarah J.</p>
                </div>
              </div>
            ) : (
              <p style={{ fontSize: "14px", color: "var(--color-gray-500)", fontWeight: 500 }}>Activate before leaving for your job.</p>
            )}
          </Card>

          {isSafetyModeOn && (
            <>
              {/* Check-In Card */}
              <Card padding="md">
                <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "16px" }}>
                  <MapPin size={20} color="var(--color-primary)" />
                  <h3 style={{ fontSize: "16px", fontWeight: 800 }}>Confirm Safe Arrival</h3>
                </div>
                {checkInStatus === "arrived" ? (
                  <div style={{ background: "var(--color-success-light)", padding: "12px", borderRadius: "var(--radius-md)", display: "flex", alignItems: "center", gap: "8px", color: "var(--color-success)", fontWeight: 700 }}>
                    <CheckCircle2 size={18} /> Arrived at 2:05 PM
                  </div>
                ) : (
                  <>
                    <Input type="time" label="Actual Arrival Time" defaultValue="14:00" />
                    <Button variant="primary" fullWidth style={{ marginTop: "12px", background: "var(--color-success)" }} onClick={() => setCheckInStatus("arrived")}>
                      I Have Arrived Safely
                    </Button>
                    <div style={{ display: "flex", alignItems: "center", gap: "6px", marginTop: "12px", fontSize: "13px", color: "var(--color-warning)", fontWeight: 600 }}>
                      <span style={{ width: "8px", height: "8px", background: "var(--color-warning)", borderRadius: "50%", animation: "pulse 1.5s infinite" }} />
                      Awaiting check-in...
                    </div>
                  </>
                )}
                {checkInStatus === "missed" && (
                  <div style={{ background: "var(--color-danger-light)", padding: "12px", borderRadius: "var(--radius-md)", marginTop: "12px", border: "1px solid var(--color-danger)" }}>
                    <p style={{ fontSize: "13px", fontWeight: 700, color: "var(--color-danger)", marginBottom: "8px" }}>You missed your check-in. Alerting your trusted contacts in 10 minutes...</p>
                    <Button variant="danger" size="sm" onClick={() => setCheckInStatus("pending")}>Cancel Alert</Button>
                  </div>
                )}
              </Card>

              {/* Work Duration Card */}
              <Card padding="md">
                <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "16px" }}>
                  <Clock size={20} color="var(--color-primary)" />
                  <h3 style={{ fontSize: "16px", fontWeight: 800 }}>Expected Work Duration</h3>
                </div>
                <div style={{ display: "flex", gap: "12px", marginBottom: "16px" }}>
                  <div style={{ flex: 1 }}><Input type="time" label="Start Time" defaultValue="14:00" /></div>
                  <div style={{ flex: 1 }}><Input type="time" label="End Time" defaultValue="18:00" /></div>
                </div>
                <div style={{ background: "var(--color-surface-2)", padding: "12px", borderRadius: "var(--radius-md)" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", fontSize: "13px", fontWeight: 700, marginBottom: "8px" }}>
                    <span>Progress</span>
                    <span style={{ color: "var(--color-primary)" }}>3h 20m remaining</span>
                  </div>
                  <div style={{ width: "100%", height: "6px", background: "var(--color-gray-300)", borderRadius: "3px" }}>
                    <div style={{ width: "25%", height: "100%", background: "var(--color-primary)", borderRadius: "3px" }} />
                  </div>
                </div>
              </Card>

              {/* Check-Out Card */}
              <Card padding="md">
                <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "16px" }}>
                  <CheckCircle2 size={20} color="var(--color-primary)" />
                  <h3 style={{ fontSize: "16px", fontWeight: 800 }}>Check Out When Done</h3>
                </div>
                {checkOutStatus === "done" ? (
                  <Badge variant="success" label="Successfully Checked Out" />
                ) : (
                  <Button variant="primary" fullWidth onClick={() => { setCheckOutStatus("done"); setIsSafetyModeOn(false); }}>
                    I'm Done & Heading Home Safely
                  </Button>
                )}
                {checkOutStatus === "missed" && (
                  <div style={{ background: "var(--color-danger-light)", padding: "12px", borderRadius: "var(--radius-md)", marginTop: "12px", border: "1px solid var(--color-danger)" }}>
                    <p style={{ fontSize: "13px", fontWeight: 700, color: "var(--color-danger)", marginBottom: "8px" }}>You haven't checked out. Sending alert to trusted contacts now.</p>
                    <Button variant="secondary" size="sm" onClick={() => setCheckOutStatus("pending")}>I'm Safe</Button>
                  </div>
                )}
              </Card>

              {/* Live Location Card */}
              <Card padding="md">
                <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "12px" }}>
                  <Map size={20} color="var(--color-primary)" />
                  <h3 style={{ fontSize: "16px", fontWeight: 800 }}>Live Location Sharing</h3>
                </div>
                <label style={{ display: "flex", alignItems: "center", gap: "12px", fontSize: "14px", fontWeight: 600, cursor: "pointer", marginBottom: "16px" }}>
                  <input type="checkbox" checked={shareLocation} onChange={() => setShareLocation(!shareLocation)} style={{ width: "18px", height: "18px", accentColor: "var(--color-primary)" }} />
                  Share location with trusted contacts during work
                </label>
                
                {shareLocation && (
                  <div style={{ width: "100%", height: "140px", background: "#e5e7eb", borderRadius: "var(--radius-md)", position: "relative", overflow: "hidden", display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <MapPin size={24} color="var(--color-primary)" style={{ zIndex: 2 }} />
                    <div style={{ position: "absolute", width: "40px", height: "40px", background: "var(--color-primary)", borderRadius: "50%", opacity: 0.3, animation: "pulse 2s infinite" }} />
                  </div>
                )}
                <p style={{ fontSize: "12px", color: "var(--color-text-muted)", marginTop: "8px" }}>Location updates every 5 minutes</p>

                {locationWarning && (
                  <div style={{ background: "var(--color-warning-light)", padding: "12px", borderRadius: "var(--radius-md)", marginTop: "12px", border: "1px solid var(--color-warning)" }}>
                    <p style={{ fontSize: "13px", fontWeight: 700, color: "var(--color-warning)", marginBottom: "8px" }}>Your location hasn't changed in 2 hours. Are you okay?</p>
                    <div style={{ display: "flex", gap: "8px" }}>
                      <Button variant="primary" style={{ background: "var(--color-success)", flex: 1 }} size="sm" onClick={() => setLocationWarning(false)}>Yes, I'm Fine</Button>
                      <Button variant="danger" size="sm" style={{ flex: 1 }} onClick={handleSOS}>Send SOS</Button>
                    </div>
                  </div>
                )}
              </Card>
            </>
          )}

          {/* Trusted Contacts */}
          <Card padding="md">
            <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "12px" }}>
              <UserCheck size={20} color="var(--color-primary)" />
              <h3 style={{ fontSize: "16px", fontWeight: 800 }}>Your Safety Contacts</h3>
            </div>
            <p style={{ fontSize: "13px", color: "var(--color-text-muted)", marginBottom: "16px" }}>These contacts will be alerted if you miss check-in/check-out.</p>
            <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
              <Card padding="sm" style={{ display: "flex", alignItems: "center", justifyContent: "space-between", background: "var(--color-surface-2)", border: "none" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                  <Avatar name="Mom" size="sm" />
                  <div>
                    <h4 style={{ fontSize: "14px", fontWeight: 700 }}>Mom</h4>
                    <p style={{ fontSize: "12px", color: "var(--color-text-muted)" }}>Mother · +1 234 567 8900</p>
                  </div>
                </div>
                <button style={{ color: "var(--color-primary)", background: "none", border: "none", cursor: "pointer", fontSize: "12px", fontWeight: 700 }}>Edit</button>
              </Card>
              <Card padding="sm" style={{ display: "flex", alignItems: "center", gap: "12px", border: "2px dashed var(--color-border)", background: "transparent", cursor: "pointer", justifyContent: "center", color: "var(--color-primary)" }}>
                <UserPlus size={18} />
                <span style={{ fontSize: "14px", fontWeight: 700 }}>Add Contact</span>
              </Card>
            </div>
          </Card>

          {/* SOS Section */}
          <Card padding="lg" style={{ background: "var(--color-danger-light)", border: "2px solid var(--color-danger)" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "12px", color: "var(--color-danger)" }}>
              <AlertTriangle size={24} />
              <h3 style={{ fontSize: "20px", fontWeight: 800 }}>Emergency SOS</h3>
            </div>
            <p style={{ fontSize: "14px", color: "var(--color-danger)", fontWeight: 600, marginBottom: "16px" }}>Instantly alerts all trusted contacts and shares your live location.</p>
            <Button variant="danger" size="lg" fullWidth onClick={handleSOS} style={{ fontSize: "16px", fontWeight: 800, padding: "16px 0" }}>SEND SOS ALERT NOW</Button>
            
            <div style={{ marginTop: "24px", paddingTop: "16px", borderTop: "1px solid rgba(216, 90, 48, 0.2)" }}>
              <p style={{ fontSize: "12px", color: "var(--color-danger)", opacity: 0.8, marginBottom: "12px" }}>Also works via connected wearable device</p>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", background: "#fff", padding: "12px", borderRadius: "var(--radius-md)" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "8px", color: "var(--color-text)" }}>
                  <Bluetooth size={18} color="var(--color-primary)" />
                  <span style={{ fontSize: "13px", fontWeight: 600 }}>Connect Safety Ring / Device</span>
                </div>
                <Button variant="secondary" size="sm">Pair Device</Button>
              </div>
            </div>
          </Card>

        </div>
      )}

      {/* TAB C: POST-WORK */}
      {activeTab === "post" && (
        <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
          
          {/* Payment Status */}
          <Card padding="md" accent={paymentStatus === "escrow" ? "warning" : paymentStatus === "released" ? "success" : "danger"} style={{ background: paymentStatus === "escrow" ? "var(--color-warning-light)" : paymentStatus === "released" ? "var(--color-success-light)" : "var(--color-danger-light)" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "12px" }}>
              {paymentStatus === "released" ? <Unlock size={20} color="var(--color-success)" /> : <Lock size={20} color={paymentStatus === "escrow" ? "var(--color-warning)" : "var(--color-danger)"} />}
              <h3 style={{ fontSize: "16px", fontWeight: 800 }}>Payment Protection</h3>
            </div>
            {paymentStatus === "escrow" && <h2 style={{ fontSize: "24px", fontWeight: 800, color: "var(--color-warning)", marginBottom: "8px" }}>₹500 held in escrow</h2>}
            {paymentStatus === "released" && <h2 style={{ fontSize: "24px", fontWeight: 800, color: "var(--color-success)", marginBottom: "8px" }}>₹500 released to your account</h2>}
            {paymentStatus === "overdue" && <h2 style={{ fontSize: "20px", fontWeight: 800, color: "var(--color-danger)", marginBottom: "8px" }}>Payment Overdue — Client has not confirmed</h2>}
            
            <p style={{ fontSize: "13px", opacity: 0.8, fontWeight: 500, marginBottom: "12px" }}>Payment releases automatically when you mark job complete.</p>
            
            {paymentStatus === "overdue" && (
              <Button variant="danger" fullWidth>Raise Dispute</Button>
            )}
            {paymentStatus === "escrow" && (
              <Button variant="ghost" fullWidth style={{ background: "rgba(255,255,255,0.5)" }} onClick={() => setPaymentStatus("overdue")}>Simulate Overdue</Button>
            )}
          </Card>

          {/* Proof of Work */}
          <Card padding="md">
            <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "16px" }}>
              <FileDown size={20} color="var(--color-primary)" />
              <h3 style={{ fontSize: "16px", fontWeight: 800 }}>Work Proof & Records</h3>
            </div>
            <div style={{ background: "var(--color-surface-2)", padding: "16px", borderRadius: "var(--radius-md)", marginBottom: "16px", border: "1px solid var(--color-border)" }}>
              <h4 style={{ fontSize: "15px", fontWeight: 800, marginBottom: "4px" }}>Event Photographer</h4>
              <p style={{ fontSize: "13px", color: "var(--color-text-muted)", marginBottom: "12px" }}>Sarah J. · Oct 25, 2026 · 4 Hours</p>
              <div style={{ fontSize: "18px", fontWeight: 800, color: "var(--color-primary)", marginBottom: "16px" }}>₹500 Agreed</div>
              <div style={{ display: "flex", gap: "8px" }}>
                <Button variant="secondary" size="sm" style={{ flex: 1, display: "flex", alignItems: "center", gap: "6px", justifyContent: "center" }}><FileDown size={14}/> Invoice PDF</Button>
                <Button variant="ghost" size="sm" style={{ flex: 1, display: "flex", alignItems: "center", gap: "6px", justifyContent: "center", border: "1.5px solid var(--color-border)" }}><Share2 size={14}/> Share Proof</Button>
              </div>
            </div>
            <div style={{ border: "2px dashed var(--color-border)", padding: "16px", borderRadius: "var(--radius-md)", textAlign: "center", cursor: "pointer", color: "var(--color-primary)" }}>
              <Upload size={24} style={{ margin: "0 auto 8px" }} />
              <p style={{ fontSize: "13px", fontWeight: 700 }}>Upload proof of work done</p>
            </div>
          </Card>

          {/* Income Tracking */}
          <Card padding="md">
            <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "16px" }}>
              <BarChart2 size={20} color="var(--color-primary)" />
              <h3 style={{ fontSize: "16px", fontWeight: 800 }}>Your Earnings</h3>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "24px" }}>
              <div>
                <p style={{ fontSize: "12px", color: "var(--color-text-muted)", fontWeight: 700, textTransform: "uppercase" }}>Total Earned</p>
                <div style={{ fontSize: "20px", fontWeight: 800, color: "var(--color-success)" }}>₹45,000</div>
              </div>
              <div>
                <p style={{ fontSize: "12px", color: "var(--color-text-muted)", fontWeight: 700, textTransform: "uppercase" }}>This Month</p>
                <div style={{ fontSize: "20px", fontWeight: 800 }}>₹12,000</div>
              </div>
              <div>
                <p style={{ fontSize: "12px", color: "var(--color-text-muted)", fontWeight: 700, textTransform: "uppercase" }}>Pending</p>
                <div style={{ fontSize: "20px", fontWeight: 800, color: "var(--color-warning)" }}>₹500</div>
              </div>
            </div>
            
            <div style={{ height: "100px", display: "flex", alignItems: "flex-end", gap: "8px", marginBottom: "24px", justifyContent: "space-between" }}>
              {[30, 50, 20, 80, 100, 60].map((h, i) => (
                <div key={i} style={{ width: "12%", height: `${h}%`, background: "var(--color-primary)", borderRadius: "4px 4px 0 0", opacity: i === 5 ? 1 : 0.4 }} />
              ))}
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
              {[
                { job: "Event Photographer", date: "Oct 25", amt: "₹500", status: "Pending", color: "warning" },
                { job: "UI Design", date: "Oct 20", amt: "₹4000", status: "Released", color: "success" }
              ].map((tx, i) => (
                <div key={i} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", paddingBottom: "12px", borderBottom: i === 0 ? "1px solid var(--color-border)" : "none" }}>
                  <div>
                    <h4 style={{ fontSize: "14px", fontWeight: 700 }}>{tx.job}</h4>
                    <p style={{ fontSize: "12px", color: "var(--color-text-muted)" }}>{tx.date}</p>
                  </div>
                  <div style={{ textAlign: "right" }}>
                    <div style={{ fontSize: "14px", fontWeight: 800 }}>{tx.amt}</div>
                    <Badge variant={tx.color as any} label={tx.status} />
                  </div>
                </div>
              ))}
            </div>
          </Card>

          {/* Facing an Issue? */}
          <Card padding="md">
            <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "16px" }}>
              <AlertCircle size={20} color="var(--color-danger)" />
              <h3 style={{ fontSize: "16px", fontWeight: 800 }}>Facing an Issue?</h3>
            </div>
            
            <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
              {[
                { 
                  id: "no-pay", title: "Client is not paying", 
                  steps: ["Raise a dispute below", "Platform holds escrow until resolved", "Community-backed mediation", "Legal escalation guide"],
                  btnLabel: "Raise Payment Dispute", btnVariant: "danger"
                },
                { 
                  id: "harassment", title: "Client is harassing me", 
                  steps: ["Block client immediately", "Report to platform", "Alert sent to platform safety team", "Option to involve authorities"],
                  btnLabel: "Report & Block Client", btnVariant: "danger", btn2Label: "Contact Authorities"
                },
                { 
                  id: "mismatch", title: "Job was not as described", 
                  steps: ["Document the difference (upload proof)", "Raise a mismatch complaint", "Platform reviews and mediates", "Refund or partial pay options"],
                  btnLabel: "File a Complaint", btnVariant: "secondary"
                },
                { 
                  id: "unsafe", title: "I feel unsafe after the job", 
                  steps: ["You are safe now — breathe", "Report the incident", "Community is notified to protect others", "Counselling resources"],
                  btnLabel: "Report Incident", btnVariant: "danger", btn2Label: "Talk to Community"
                }
              ].map(issue => (
                <div key={issue.id} style={{ border: "1px solid var(--color-border)", borderRadius: "var(--radius-md)", overflow: "hidden" }}>
                  <button 
                    onClick={() => setExpandedIssue(expandedIssue === issue.id ? null : issue.id)}
                    style={{ width: "100%", padding: "16px", display: "flex", justifyContent: "space-between", alignItems: "center", background: "var(--color-surface-2)", border: "none", cursor: "pointer", fontWeight: 700, fontSize: "14px", color: "var(--color-text)" }}
                  >
                    {issue.title}
                    {expandedIssue === issue.id ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
                  </button>
                  {expandedIssue === issue.id && (
                    <div style={{ padding: "16px", background: "var(--color-surface)" }}>
                      <ul style={{ paddingLeft: "20px", marginBottom: "16px", display: "flex", flexDirection: "column", gap: "8px", fontSize: "13px", color: "var(--color-gray-700)" }}>
                        {issue.steps.map((step, idx) => <li key={idx}>{step}</li>)}
                      </ul>
                      <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                        <Button variant={issue.btnVariant as any} fullWidth>{issue.btnLabel}</Button>
                        {issue.btn2Label && <Button variant="ghost" fullWidth style={{ border: "1.5px solid var(--color-border)" }}>{issue.btn2Label}</Button>}
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* Dispute Timeline Tracker */}
            <div style={{ marginTop: "24px", paddingTop: "24px", borderTop: "1px solid var(--color-border)" }}>
              <h4 style={{ fontSize: "14px", fontWeight: 800, marginBottom: "16px" }}>Active Dispute Tracker</h4>
              <div style={{ display: "flex", flexDirection: "column", gap: "16px", position: "relative", paddingLeft: "20px" }}>
                <div style={{ position: "absolute", left: "5px", top: "8px", bottom: "8px", width: "2px", background: "var(--color-border)" }} />
                
                <div style={{ position: "relative" }}>
                  <div style={{ position: "absolute", left: "-21px", top: "2px", width: "14px", height: "14px", borderRadius: "50%", background: "var(--color-primary)" }} />
                  <p style={{ fontSize: "13px", fontWeight: 700 }}>Filed</p>
                  <p style={{ fontSize: "12px", color: "var(--color-text-muted)" }}>Oct 26, 2026</p>
                </div>
                <div style={{ position: "relative" }}>
                  <div style={{ position: "absolute", left: "-21px", top: "2px", width: "14px", height: "14px", borderRadius: "50%", background: "var(--color-primary)", border: "3px solid var(--color-primary-subtle)" }} />
                  <p style={{ fontSize: "13px", fontWeight: 700, color: "var(--color-primary)" }}>Under Review</p>
                  <p style={{ fontSize: "12px", color: "var(--color-text-muted)" }}>Platform Safety Team</p>
                </div>
                <div style={{ position: "relative" }}>
                  <div style={{ position: "absolute", left: "-21px", top: "2px", width: "14px", height: "14px", borderRadius: "50%", background: "var(--color-surface)", border: "2px solid var(--color-gray-400)" }} />
                  <p style={{ fontSize: "13px", fontWeight: 700, color: "var(--color-gray-500)" }}>Resolved</p>
                </div>
              </div>
              <Button variant="secondary" fullWidth style={{ marginTop: "16px" }}>View Dispute Details</Button>
            </div>
          </Card>

        </div>
      )}

    </div>
  );
}
