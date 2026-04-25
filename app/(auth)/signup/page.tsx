"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { Input, Button, Card } from "@/components/ui";
import { useAuthStore } from "@/store/useAuthStore";
import Link from "next/link";

const TECH_SKILLS = ["Web Dev", "Data Entry", "Graphic Design", "Content Writing", "Social Media", "Video Editing", "Coding", "Digital Marketing"];
const NON_TECH_SKILLS = ["Teaching", "Photography", "Event Management", "Cooking", "Delivery", "Tailoring", "Caregiving", "House Help"];

export default function SignupWizard() {
  const router = useRouter();
  const setSignupData = useAuthStore((state) => state.setSignupData);

  const [step, setStep] = useState(1);
  const [isLoading, setIsLoading] = useState(false);

  // Form State
  const [account, setAccount] = useState({ name: "", email: "", phone: "", password: "", confirmPassword: "" });
  const [skills, setSkills] = useState<string[]>([]);
  const [certs, setCerts] = useState<{ id: string, name: string, type: string }[]>([]);
  const [experiences, setExperiences] = useState<{ id: string, role: string, company: string, duration: string, description: string }[]>([]);
  const [expForm, setExpForm] = useState({ role: "", company: "", duration: "", description: "" });
  const [referrals, setReferrals] = useState<{ id: string, name: string, relation: string, contact: string }[]>([]);
  const [refForm, setRefForm] = useState({ name: "", relation: "", contact: "" });

  const handleNext = () => setStep(s => Math.min(s + 1, 5));
  const handleBack = () => setStep(s => Math.max(s - 1, 1));

  const handleFinalSubmit = () => {
    setIsLoading(true);
    setTimeout(() => {
      setSignupData({ name: account.name, email: account.email, phone: account.phone });
      setIsLoading(false);
      router.push("/verify");
    }, 1200);
  };

  const toggleSkill = (skill: string) => {
    setSkills(prev => prev.includes(skill) ? prev.filter(s => s !== skill) : [...prev, skill]);
  };

  const addExp = () => {
    if (!expForm.role) return;
    setExperiences([...experiences, { ...expForm, id: Date.now().toString() }]);
    setExpForm({ role: "", company: "", duration: "", description: "" });
  };

  const addRef = () => {
    if (!refForm.name) return;
    setReferrals([...referrals, { ...refForm, id: Date.now().toString() }]);
    setRefForm({ name: "", relation: "", contact: "" });
  };

  return (
    <div style={{ width: "100%", padding: "24px 16px", minHeight: "100vh", display: "flex", flexDirection: "column" }}>
      
      {/* Header & Progress */}
      <div style={{ marginBottom: "32px" }}>
        <h1 style={{ fontSize: "24px", fontWeight: 800, marginBottom: "8px", letterSpacing: "-0.02em" }}>Create your Profile</h1>
        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "8px", fontSize: "13px", color: "var(--color-text-muted)", fontWeight: 600 }}>
          <span>Step {step} of 5</span>
          <span>{Math.round((step / 5) * 100)}% Complete</span>
        </div>
        <div style={{ width: "100%", height: "6px", background: "var(--color-gray-200)", borderRadius: "3px", overflow: "hidden" }}>
          <div style={{ width: `${(step / 5) * 100}%`, height: "100%", background: "var(--color-primary)", transition: "width 0.3s ease" }} />
        </div>
      </div>

      <div style={{ flex: 1 }}>
        {/* STEP 1: Account */}
        {step === 1 && (
          <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
            <h2 style={{ fontSize: "18px", fontWeight: 700 }}>Basic Information</h2>
            <Input label="Full Name" value={account.name} onChange={e => setAccount({...account, name: e.target.value})} placeholder="Jane Doe" required />
            <Input label="Email" type="email" value={account.email} onChange={e => setAccount({...account, email: e.target.value})} placeholder="jane@example.com" required />
            <Input label="Phone Number" type="tel" value={account.phone} onChange={e => setAccount({...account, phone: e.target.value})} placeholder="+1 234 567 8900" required />
            <Input label="Password" type="password" value={account.password} onChange={e => setAccount({...account, password: e.target.value})} placeholder="••••••••" required />
            <Input label="Confirm Password" type="password" value={account.confirmPassword} onChange={e => setAccount({...account, confirmPassword: e.target.value})} placeholder="••••••••" required />
            
            <div style={{ margin: "16px 0", display: "flex", alignItems: "center", textAlign: "center", color: "var(--color-gray-400)", fontSize: "14px", fontWeight: 500 }}>
              <div style={{ flex: 1, height: "1px", background: "var(--color-border)" }} />
              <span style={{ padding: "0 16px" }}>or</span>
              <div style={{ flex: 1, height: "1px", background: "var(--color-border)" }} />
            </div>
            
            <Button variant="ghost" size="lg" fullWidth style={{ background: "var(--color-surface)", border: "1.5px solid var(--color-border)" }}>
              Continue with Google
            </Button>
            <p style={{ textAlign: "center", fontSize: "14px", color: "var(--color-text-muted)" }}>
              Already have an account? <Link href="/login" style={{ color: "var(--color-primary)", fontWeight: 700 }}>Log In</Link>
            </p>
          </div>
        )}

        {/* STEP 2: Skills */}
        {step === 2 && (
          <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
            <h2 style={{ fontSize: "18px", fontWeight: 700 }}>What are your skills?</h2>
            
            <div>
              <h3 style={{ fontSize: "14px", fontWeight: 600, marginBottom: "12px", color: "var(--color-text-muted)" }}>Tech Skills</h3>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
                {TECH_SKILLS.map((skill) => (
                  <button
                    key={skill}
                    onClick={() => toggleSkill(skill)}
                    style={{ padding: "8px 16px", borderRadius: "var(--radius-full)", fontSize: "14px", fontWeight: 500, background: skills.includes(skill) ? "var(--color-primary)" : "var(--color-surface)", color: skills.includes(skill) ? "#fff" : "var(--color-text)", border: `1.5px solid ${skills.includes(skill) ? "var(--color-primary)" : "var(--color-border)"}`, transition: "all 0.2s", cursor: "pointer" }}
                  >
                    {skill}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <h3 style={{ fontSize: "14px", fontWeight: 600, marginBottom: "12px", color: "var(--color-text-muted)" }}>Non-Tech Skills</h3>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
                {NON_TECH_SKILLS.map((skill) => (
                  <button
                    key={skill}
                    onClick={() => toggleSkill(skill)}
                    style={{ padding: "8px 16px", borderRadius: "var(--radius-full)", fontSize: "14px", fontWeight: 500, background: skills.includes(skill) ? "var(--color-success)" : "var(--color-surface)", color: skills.includes(skill) ? "#fff" : "var(--color-text)", border: `1.5px solid ${skills.includes(skill) ? "var(--color-success)" : "var(--color-border)"}`, transition: "all 0.2s", cursor: "pointer" }}
                  >
                    {skill}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* STEP 3: Certifications */}
        {step === 3 && (
          <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
            <h2 style={{ fontSize: "18px", fontWeight: 700 }}>Upload Certifications</h2>
            <Card padding="lg" style={{ textAlign: "center", border: "2px dashed var(--color-border)", background: "var(--color-surface-2)", cursor: "pointer" }}>
              <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "12px" }}>
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="var(--color-gray-500)" strokeWidth="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="12" y1="18" x2="12" y2="12"/><line x1="9" y1="15" x2="15" y2="15"/></svg>
                <div style={{ fontSize: "14px", color: "var(--color-text-muted)" }}>
                  <span style={{ color: "var(--color-primary)", fontWeight: 600 }}>Click to upload</span> or drag and drop<br/>PDF, JPG, or PNG (max. 5MB)
                </div>
              </div>
            </Card>
            <Button variant="secondary" onClick={() => setCerts([...certs, { id: Date.now().toString(), name: "GraphicDesign_Cert.pdf", type: "PDF" }])}>
              Mock Upload File
            </Button>
            <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
              {certs.map(c => (
                <Card key={c.id} padding="sm" style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                    <div style={{ background: "var(--color-danger-light)", color: "var(--color-danger)", padding: "4px 8px", borderRadius: "4px", fontSize: "12px", fontWeight: 800 }}>{c.type}</div>
                    <span style={{ fontSize: "14px", fontWeight: 600 }}>{c.name}</span>
                  </div>
                  <button onClick={() => setCerts(certs.filter(x => x.id !== c.id))} style={{ color: "var(--color-text-muted)", background: "none", border: "none", cursor: "pointer", fontSize: "18px" }}>×</button>
                </Card>
              ))}
            </div>
          </div>
        )}

        {/* STEP 4: Experience */}
        {step === 4 && (
          <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
            <h2 style={{ fontSize: "18px", fontWeight: 700 }}>Past Experience</h2>
            
            <Card padding="md" style={{ background: "var(--color-surface-2)", border: "none", display: "flex", flexDirection: "column", gap: "12px" }}>
              <Input label="Role / Title" value={expForm.role} onChange={(e) => setExpForm({...expForm, role: e.target.value})} placeholder="e.g. Graphic Designer" />
              <Input label="Company / Client Name" value={expForm.company} onChange={(e) => setExpForm({...expForm, company: e.target.value})} placeholder="e.g. Acme Corp" />
              <Input label="Duration" value={expForm.duration} onChange={(e) => setExpForm({...expForm, duration: e.target.value})} placeholder="e.g. Jan 2023 - Present" />
              <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                <label style={{ fontSize: "13px", fontWeight: 600, color: "var(--color-gray-700)" }}>Description</label>
                <textarea 
                  value={expForm.description} onChange={(e) => setExpForm({...expForm, description: e.target.value})}
                  placeholder="What did you do?" style={{ width: "100%", minHeight: "80px", padding: "12px", border: "1.5px solid var(--color-border)", borderRadius: "var(--radius-md)", fontSize: "14px", fontFamily: "inherit", resize: "none" }}
                />
              </div>
              <Button variant="secondary" onClick={addExp} style={{ marginTop: "8px" }}>Add Another</Button>
            </Card>

            <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
              {experiences.map((exp) => (
                <Card key={exp.id} padding="md">
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "4px" }}>
                    <h4 style={{ fontWeight: 800, fontSize: "15px" }}>{exp.role}</h4>
                    <button onClick={() => setExperiences(experiences.filter(x => x.id !== exp.id))} style={{ color: "var(--color-text-muted)", fontSize: "18px", background: "none", border: "none", cursor: "pointer" }}>×</button>
                  </div>
                  <p style={{ fontSize: "13px", color: "var(--color-primary)", fontWeight: 600, marginBottom: "8px" }}>{exp.company} · {exp.duration}</p>
                  <p style={{ fontSize: "14px", color: "var(--color-gray-700)", lineHeight: 1.5 }}>{exp.description}</p>
                </Card>
              ))}
            </div>
          </div>
        )}

        {/* STEP 5: Referrals */}
        {step === 5 && (
          <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
            <h2 style={{ fontSize: "18px", fontWeight: 700 }}>Add Referrals</h2>
            <p style={{ fontSize: "14px", color: "var(--color-text-muted)", marginTop: "-16px" }}>Build trust faster by adding references.</p>

            <Card padding="md" style={{ background: "var(--color-surface-2)", border: "none", display: "flex", flexDirection: "column", gap: "12px" }}>
              <Input label="Referee Name" value={refForm.name} onChange={(e) => setRefForm({...refForm, name: e.target.value})} placeholder="e.g. John Smith" />
              <Input label="Relationship" value={refForm.relation} onChange={(e) => setRefForm({...refForm, relation: e.target.value})} placeholder="e.g. Former Manager" />
              <Input label="Phone / Email" value={refForm.contact} onChange={(e) => setRefForm({...refForm, contact: e.target.value})} placeholder="e.g. john@example.com" />
              <Button variant="secondary" onClick={addRef} style={{ marginTop: "8px" }}>Add Another</Button>
            </Card>

            <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
              {referrals.map((ref) => (
                <Card key={ref.id} padding="md" style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <div>
                    <h4 style={{ fontWeight: 800, fontSize: "15px" }}>{ref.name}</h4>
                    <p style={{ fontSize: "13px", color: "var(--color-text-muted)", fontWeight: 500 }}>{ref.relation} · {ref.contact}</p>
                  </div>
                  <button onClick={() => setReferrals(referrals.filter(x => x.id !== ref.id))} style={{ color: "var(--color-text-muted)", fontSize: "18px", background: "none", border: "none", cursor: "pointer" }}>×</button>
                </Card>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Footer Nav */}
      <div style={{ display: "flex", gap: "12px", marginTop: "32px", paddingTop: "24px", borderTop: "1px solid var(--color-border)" }}>
        {step > 1 && (
          <Button variant="ghost" onClick={handleBack} disabled={isLoading} style={{ flex: 1, background: "var(--color-surface)", border: "1.5px solid var(--color-border)" }}>Back</Button>
        )}
        <Button variant="primary" onClick={step === 5 ? handleFinalSubmit : handleNext} isLoading={isLoading} style={{ flex: step === 1 ? 1 : 2 }}>
          {step === 5 ? "Complete Profile" : "Next"}
        </Button>
      </div>

    </div>
  );
}
