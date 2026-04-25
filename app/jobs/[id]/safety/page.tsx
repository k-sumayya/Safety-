"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { Card, Button, Badge, Avatar, Input } from "@/components/ui";
import { CircleCheck, CircleX, ShieldCheck, MapPin, Clock, UserCheck, Map as MapIcon, Bluetooth, UserPlus } from "lucide-react";

export default function JobSafetyFlowPage({ params }: { params: { id: string } }) {
  const router = useRouter();
  const [stage, setStage] = useState<1 | 2>(1);

  // Mock Job info
  const jobTitle = "Senior UI/UX Designer";
  const clientName = "TechNova Solutions";

  // Form states for Stage 2
  const [contacts, setContacts] = useState([{ name: "", phone: "" }, { name: "", phone: "" }, { name: "", phone: "" }]);
  const [shareLocation, setShareLocation] = useState(true);

  const handleUpdateContact = (index: number, field: "name" | "phone", value: string) => {
    const newContacts = [...contacts];
    newContacts[index][field] = value;
    setContacts(newContacts);
  };

  const clearContact = (index: number) => {
    const newContacts = [...contacts];
    newContacts[index] = { name: "", phone: "" };
    setContacts(newContacts);
  };

  return (
    <div style={{ maxWidth: "600px", margin: "0 auto", padding: "24px 16px", minHeight: "100vh" }}>
      
      {/* Header Info */}
      <div style={{ textAlign: "center", marginBottom: "24px" }}>
        <h2 style={{ fontSize: "16px", fontWeight: 700, color: "var(--color-primary)", textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: "4px" }}>Accepting Job</h2>
        <h1 style={{ fontSize: "24px", fontWeight: 800 }}>{jobTitle}</h1>
        <p style={{ fontSize: "14px", color: "var(--color-text-muted)" }}>{clientName}</p>
      </div>

      {/* Stepper */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "12px", marginBottom: "32px", fontSize: "13px", fontWeight: 700 }}>
        <div style={{ display: "flex", alignItems: "center", gap: "6px", color: "var(--color-primary)" }}>
          {stage === 2 ? <CircleCheck size={16} /> : <div style={{ width: "16px", height: "16px", borderRadius: "50%", background: "var(--color-primary)" }} />}
          Stage 1
        </div>
        <div style={{ width: "24px", height: "2px", background: "var(--color-border)" }} />
        <div style={{ display: "flex", alignItems: "center", gap: "6px", color: stage === 2 ? "var(--color-primary)" : "var(--color-text-muted)" }}>
          {stage === 2 ? <div style={{ width: "16px", height: "16px", borderRadius: "50%", background: "var(--color-primary)" }} /> : <div style={{ width: "14px", height: "14px", borderRadius: "50%", border: "2px solid var(--color-gray-400)" }} />}
          Stage 2
        </div>
        <div style={{ width: "24px", height: "2px", background: "var(--color-border)" }} />
        <div style={{ display: "flex", alignItems: "center", gap: "6px", color: "var(--color-text-muted)" }}>
          <div style={{ width: "14px", height: "14px", borderRadius: "50%", border: "2px solid var(--color-gray-400)" }} />
          Stage 3
        </div>
      </div>

      {stage === 1 && (
        <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
          <h2 style={{ fontSize: "20px", fontWeight: 800, textAlign: "center" }}>Pre-Job Safety Check</h2>
          
          <Card padding="md">
            <h3 style={{ fontSize: "15px", fontWeight: 700, marginBottom: "16px" }}>Client & Job Verification</h3>
            <div style={{ display: "flex", flexDirection: "column", gap: "16px", fontSize: "14px", fontWeight: 600 }}>
              <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                <CircleCheck size={18} color="var(--color-success)" />
                Client Identity Verified
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                <CircleCheck size={18} color="var(--color-success)" />
                Payment Method Confirmed
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                <CircleCheck size={18} color="var(--color-success)" />
                <div style={{ display: "flex", justifyContent: "space-between", flex: 1 }}>
                  <span>Location Safety Score</span>
                  <span style={{ color: "var(--color-success)" }}>85/100 — Safe</span>
                </div>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                <CircleCheck size={18} color="var(--color-success)" />
                <div style={{ display: "flex", justifyContent: "space-between", flex: 1 }}>
                  <span>Scam Risk Level</span>
                  <Badge variant="success" label="Low" />
                </div>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                <ShieldCheck size={18} color="var(--color-success)" />
                <div style={{ display: "flex", justifyContent: "space-between", flex: 1 }}>
                  <span>Community Trust Score</span>
                  <span>95/100</span>
                </div>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                <CircleCheck size={18} color="var(--color-success)" />
                <div style={{ display: "flex", justifyContent: "space-between", flex: 1 }}>
                  <span>Past Client Reviews</span>
                  <span style={{ color: "#F59E0B" }}>4.8★ from 124 reviews</span>
                </div>
              </div>
            </div>
          </Card>

          {/* Safety Heatmap Card */}
          <Card padding="md">
            <h3 style={{ fontSize: "15px", fontWeight: 700, marginBottom: "12px" }}>Safety Heatmap</h3>
            <div style={{ width: "100%", height: "120px", background: "#f3f4f6", borderRadius: "var(--radius-md)", position: "relative", overflow: "hidden", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: "12px" }}>
              {/* SVG Mock */}
              <svg width="100%" height="100%" viewBox="0 0 400 120" preserveAspectRatio="none">
                <rect width="400" height="120" fill="#e5e7eb" />
                <circle cx="120" cy="60" r="50" fill="var(--color-success)" opacity="0.3" />
                <circle cx="280" cy="40" r="30" fill="var(--color-warning)" opacity="0.3" />
                <circle cx="350" cy="80" r="40" fill="var(--color-danger)" opacity="0.2" />
              </svg>
              <MapPin size={28} color="var(--color-primary)" style={{ position: "absolute", zIndex: 2 }} />
            </div>
            <div style={{ display: "flex", gap: "16px", fontSize: "12px", fontWeight: 600 }}>
              <div style={{ display: "flex", alignItems: "center", gap: "4px" }}><span style={{ width: "8px", height: "8px", borderRadius: "50%", background: "var(--color-success)" }}/> Safe</div>
              <div style={{ display: "flex", alignItems: "center", gap: "4px" }}><span style={{ width: "8px", height: "8px", borderRadius: "50%", background: "var(--color-warning)" }}/> Moderate</div>
              <div style={{ display: "flex", alignItems: "center", gap: "4px" }}><span style={{ width: "8px", height: "8px", borderRadius: "50%", background: "var(--color-danger)" }}/> Risky</div>
            </div>
          </Card>

          {/* Community Insights Card */}
          <Card padding="md">
            <h3 style={{ fontSize: "15px", fontWeight: 700, marginBottom: "12px" }}>Community Insights</h3>
            <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
              <div style={{ display: "flex", gap: "12px", background: "var(--color-surface-2)", padding: "12px", borderRadius: "var(--radius-md)" }}>
                <Avatar name="Priya K." size="sm" isVerified />
                <div>
                  <p style={{ fontSize: "13px", color: "var(--color-gray-800)", lineHeight: 1.4 }}>"Worked here last month, location felt very safe. Great team."</p>
                  <p style={{ fontSize: "11px", color: "var(--color-text-muted)", marginTop: "4px", fontWeight: 600 }}>Priya K.</p>
                </div>
              </div>
            </div>
          </Card>

          <div style={{ background: "var(--color-success-light)", color: "var(--color-success)", padding: "12px", borderRadius: "var(--radius-md)", textAlign: "center", fontWeight: 700, fontSize: "14px" }}>
            This job looks safe to proceed
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "12px", marginTop: "8px" }}>
            <Button variant="primary" size="lg" onClick={() => setStage(2)}>Looks Good, Continue</Button>
            <Button variant="ghost" size="lg" style={{ color: "var(--color-danger)" }} onClick={() => router.push("/jobs")}>I Don't Want This Job</Button>
          </div>
        </div>
      )}

      {stage === 2 && (
        <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
          <div style={{ textAlign: "center", marginBottom: "8px" }}>
            <h2 style={{ fontSize: "20px", fontWeight: 800 }}>Set Up Safety Mode for This Job</h2>
            <p style={{ fontSize: "14px", color: "var(--color-text-muted)" }}>This activates when you leave for the job</p>
          </div>

          {/* Schedule */}
          <Card padding="md">
            <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "16px" }}>
              <Clock size={20} color="var(--color-primary)" />
              <h3 style={{ fontSize: "16px", fontWeight: 800 }}>Schedule</h3>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}>
              <Input label="Expected Departure" type="time" defaultValue="08:30" />
              <Input label="Expected Arrival" type="time" defaultValue="09:00" />
              <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                <label style={{ fontSize: "13px", fontWeight: 600, color: "var(--color-gray-700)" }}>Work Duration</label>
                <select style={{ padding: "10px", borderRadius: "var(--radius-md)", border: "1.5px solid var(--color-border)", fontSize: "14px", outline: "none", background: "var(--color-surface)" }}>
                  <option>3 Hours</option>
                  <option>4 Hours</option>
                  <option>8 Hours</option>
                </select>
              </div>
              <Input label="Expected Return" type="time" defaultValue="13:00" />
            </div>
          </Card>

          {/* Trusted Contacts */}
          <Card padding="md">
            <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "4px" }}>
              <UserCheck size={20} color="var(--color-primary)" />
              <h3 style={{ fontSize: "16px", fontWeight: 800 }}>Trusted Contacts</h3>
            </div>
            <p style={{ fontSize: "12px", color: "var(--color-text-muted)", marginBottom: "16px" }}>They will be alerted if you miss check-in</p>
            
            <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
              {contacts.map((contact, i) => (
                <div key={i}>
                  {contact.name ? (
                    <Card padding="sm" style={{ display: "flex", alignItems: "center", justifyContent: "space-between", background: "var(--color-surface-2)", border: "none" }}>
                      <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                        <Avatar name={contact.name} size="sm" />
                        <div>
                          <p style={{ fontSize: "14px", fontWeight: 700 }}>{contact.name}</p>
                          <p style={{ fontSize: "12px", color: "var(--color-text-muted)" }}>{contact.phone}</p>
                        </div>
                      </div>
                      <button onClick={() => clearContact(i)} style={{ color: "var(--color-text-muted)", background: "none", border: "none", cursor: "pointer" }}>
                        <CircleX size={18} />
                      </button>
                    </Card>
                  ) : (
                    <Card padding="sm" style={{ border: "2px dashed var(--color-border)", background: "transparent", cursor: "pointer", display: "flex", flexDirection: "column", gap: "8px" }}>
                      <div style={{ display: "flex", alignItems: "center", gap: "8px", color: "var(--color-primary)", fontWeight: 700, fontSize: "14px" }}>
                        <UserPlus size={18} /> Add Contact
                      </div>
                      <div style={{ display: "flex", gap: "8px" }}>
                        <Input placeholder="Name" value={contact.name} onChange={(e) => handleUpdateContact(i, "name", e.target.value)} />
                        <Input placeholder="Phone" value={contact.phone} onChange={(e) => handleUpdateContact(i, "phone", e.target.value)} />
                      </div>
                    </Card>
                  )}
                </div>
              ))}
            </div>
          </Card>

          {/* Location Sharing */}
          <Card padding="md" style={{ border: shareLocation ? "2px solid var(--color-success)" : "1px solid var(--color-border)" }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                <MapIcon size={20} color={shareLocation ? "var(--color-success)" : "var(--color-gray-400)"} />
                <div>
                  <h3 style={{ fontSize: "15px", fontWeight: 800 }}>Live Location Sharing</h3>
                  <p style={{ fontSize: "12px", color: shareLocation ? "var(--color-success)" : "var(--color-text-muted)", fontWeight: shareLocation ? 600 : 400 }}>
                    {shareLocation ? "Contacts can see your location" : "Location sharing disabled"}
                  </p>
                </div>
              </div>
              <input type="checkbox" checked={shareLocation} onChange={() => setShareLocation(!shareLocation)} style={{ width: "20px", height: "20px", accentColor: "var(--color-success)" }} />
            </div>
          </Card>

          {/* Wearable Device */}
          <Card padding="md">
            <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "12px" }}>
              <Bluetooth size={20} color="var(--color-primary)" />
              <div>
                <h3 style={{ fontSize: "15px", fontWeight: 800 }}>Connect Safety Ring / Device</h3>
                <p style={{ fontSize: "12px", color: "var(--color-text-muted)" }}>Allows SOS even if phone is stolen (Optional)</p>
              </div>
            </div>
            <Button variant="ghost" fullWidth style={{ border: "1.5px solid var(--color-border)" }}>Pair Device</Button>
          </Card>

          <Button variant="primary" size="lg" fullWidth style={{ marginTop: "16px" }} onClick={() => router.push(`/orders/${params.id}`)}>
            Confirm & Accept Job
          </Button>
        </div>
      )}
    </div>
  );
}
