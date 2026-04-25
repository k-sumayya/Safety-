"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { Button, Input, Card } from "@/components/ui";
import { useOnboardingStore } from "@/store/useOnboardingStore";

const SKILL_PRESETS = ["React", "UI/UX", "Copywriting", "Python", "Marketing", "Figma", "Data Entry", "SEO", "Project Management", "Illustration"];

export default function OnboardingWizard() {
  const router = useRouter();
  const { step, setStep, data, updateData, addExperience, removeExperience } = useOnboardingStore();
  const [isLoading, setIsLoading] = useState(false);
  const [expForm, setExpForm] = useState({ role: "", duration: "", description: "" });

  const handleNext = () => {
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      setStep(step + 1);
    }, 600);
  };

  const handleBack = () => {
    setStep(step - 1);
  };

  const handleSubmit = () => {
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      // Mark onboarding complete & redirect
      router.push("/");
    }, 1500);
  };

  const toggleSkill = (skill: string) => {
    const skills = data.skills.includes(skill)
      ? data.skills.filter(s => s !== skill)
      : [...data.skills, skill];
    updateData({ skills });
  };

  const addExp = () => {
    if (!expForm.role) return;
    addExperience({ id: Date.now().toString(), ...expForm });
    setExpForm({ role: "", duration: "", description: "" });
  };

  return (
    <div style={{ maxWidth: "560px", margin: "0 auto", padding: "32px 16px", minHeight: "100vh", display: "flex", flexDirection: "column" }}>
      
      {/* Progress Bar */}
      <div style={{ marginBottom: "32px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "8px", fontSize: "13px", color: "var(--color-text-muted)", fontWeight: 600 }}>
          <span>Step {step} of 4</span>
          <span>{Math.round((step / 4) * 100)}%</span>
        </div>
        <div style={{ width: "100%", height: "6px", background: "var(--color-gray-200)", borderRadius: "3px", overflow: "hidden" }}>
          <div style={{ width: `${(step / 4) * 100}%`, height: "100%", background: "var(--color-primary)", transition: "width 0.3s ease" }} />
        </div>
      </div>

      <div style={{ flex: 1 }}>
        {/* STEP 1: Basic Info */}
        {step === 1 && (
          <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
            <div>
              <h1 style={{ fontSize: "24px", fontWeight: 700, marginBottom: "8px" }}>Complete your profile</h1>
              <p style={{ color: "var(--color-text-muted)", fontSize: "14px" }}>Let clients know who you are.</p>
            </div>
            
            <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
              <div style={{ width: "80px", height: "80px", borderRadius: "50%", background: "var(--color-gray-100)", display: "flex", alignItems: "center", justifyContent: "center", color: "var(--color-gray-400)", border: "2px dashed var(--color-gray-300)" }}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg>
              </div>
              <Button variant="secondary" size="sm">Upload Photo</Button>
            </div>

            <Input label="City/Location" value={data.city || ""} onChange={(e) => updateData({ city: e.target.value })} placeholder="e.g. Lahore, PK" />
            
            <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
              <label style={{ fontSize: "13px", fontWeight: 600, color: "var(--color-gray-700)" }}>Bio</label>
              <textarea 
                value={data.bio || ""} onChange={(e) => updateData({ bio: e.target.value })}
                placeholder="I am a passionate..."
                style={{ width: "100%", minHeight: "100px", padding: "12px", border: "1.5px solid var(--color-border)", borderRadius: "var(--radius-md)", resize: "vertical", fontFamily: "inherit", fontSize: "14px" }}
              />
            </div>
          </div>
        )}

        {/* STEP 2: Skills */}
        {step === 2 && (
          <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
            <div>
              <h1 style={{ fontSize: "24px", fontWeight: 700, marginBottom: "8px" }}>What are your skills?</h1>
              <p style={{ color: "var(--color-text-muted)", fontSize: "14px" }}>Select from below or add your own.</p>
            </div>
            
            <div style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
              {SKILL_PRESETS.map((skill) => {
                const isSelected = data.skills.includes(skill);
                return (
                  <button
                    key={skill}
                    onClick={() => toggleSkill(skill)}
                    style={{
                      padding: "8px 16px", borderRadius: "var(--radius-full)", fontSize: "14px", fontWeight: 500,
                      background: isSelected ? "var(--color-primary-subtle)" : "var(--color-surface)",
                      color: isSelected ? "var(--color-primary)" : "var(--color-text)",
                      border: `1.5px solid ${isSelected ? "var(--color-primary)" : "var(--color-border)"}`,
                      transition: "all 0.2s ease", cursor: "pointer"
                    }}
                  >
                    {skill}
                  </button>
                );
              })}
            </div>
            <Input placeholder="Type to add a custom skill..." />
          </div>
        )}

        {/* STEP 3: Certifications */}
        {step === 3 && (
          <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
            <div>
              <h1 style={{ fontSize: "24px", fontWeight: 700, marginBottom: "8px" }}>Certifications</h1>
              <p style={{ color: "var(--color-text-muted)", fontSize: "14px" }}>Add degrees, certificates, or IDs to boost your trust score.</p>
            </div>
            
            <Card padding="lg" style={{ textAlign: "center", border: "2px dashed var(--color-border)", background: "transparent" }}>
              <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "12px" }}>
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="var(--color-gray-400)" strokeWidth="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="12" y1="18" x2="12" y2="12"/><line x1="9" y1="15" x2="15" y2="15"/></svg>
                <div style={{ fontSize: "14px", color: "var(--color-text-muted)" }}>
                  <span style={{ color: "var(--color-primary)", fontWeight: 600, cursor: "pointer" }}>Click to upload</span> or drag and drop<br/>PDF, JPG, or PNG (max. 5MB)
                </div>
              </div>
            </Card>

            {data.certifications.length > 0 && (
              <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                {data.certifications.map((c, i) => (
                  <div key={i} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "12px", border: "1px solid var(--color-border)", borderRadius: "var(--radius-md)" }}>
                    <span style={{ fontSize: "14px", fontWeight: 500 }}>{c}</span>
                    <button style={{ color: "var(--color-danger)" }}>Remove</button>
                  </div>
                ))}
              </div>
            )}
            <Button variant="secondary" onClick={() => updateData({ certifications: [...data.certifications, "Design_Certificate_2024.pdf"] })}>
              Mock Add File
            </Button>
          </div>
        )}

        {/* STEP 4: Experience */}
        {step === 4 && (
          <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
            <div>
              <h1 style={{ fontSize: "24px", fontWeight: 700, marginBottom: "8px" }}>Past Experience</h1>
              <p style={{ color: "var(--color-text-muted)", fontSize: "14px" }}>Highlight your previous freelance or full-time roles.</p>
            </div>
            
            <Card padding="md" style={{ background: "var(--color-gray-50)", border: "none" }}>
              <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                <Input label="Role / Title" value={expForm.role} onChange={(e) => setExpForm({...expForm, role: e.target.value})} placeholder="e.g. Graphic Designer" />
                <Input label="Duration" value={expForm.duration} onChange={(e) => setExpForm({...expForm, duration: e.target.value})} placeholder="e.g. 2021 - Present" />
                <Input label="Description (Optional)" value={expForm.description} onChange={(e) => setExpForm({...expForm, description: e.target.value})} placeholder="Briefly describe what you did" />
                <Button variant="secondary" onClick={addExp} style={{ marginTop: "8px" }}>Add Experience</Button>
              </div>
            </Card>

            <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
              {data.experiences.map((exp) => (
                <div key={exp.id} style={{ padding: "16px", border: "1px solid var(--color-border)", borderRadius: "var(--radius-md)" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "4px" }}>
                    <h4 style={{ fontWeight: 700, fontSize: "15px" }}>{exp.role}</h4>
                    <button onClick={() => removeExperience(exp.id)} style={{ color: "var(--color-danger)", fontSize: "13px", fontWeight: 600 }}>Delete</button>
                  </div>
                  <p style={{ fontSize: "13px", color: "var(--color-primary)", fontWeight: 500, marginBottom: "8px" }}>{exp.duration}</p>
                  {exp.description && <p style={{ fontSize: "14px", color: "var(--color-text-muted)" }}>{exp.description}</p>}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Navigation Footer */}
      <div style={{ display: "flex", justifyContent: "space-between", marginTop: "40px", paddingTop: "24px", borderTop: "1px solid var(--color-border)" }}>
        {step > 1 ? (
          <Button variant="ghost" onClick={handleBack} disabled={isLoading}>Back</Button>
        ) : (
          <div /> // Spacer
        )}
        
        {step < 4 ? (
          <Button variant="primary" onClick={handleNext} isLoading={isLoading}>Next Step</Button>
        ) : (
          <Button variant="primary" onClick={handleSubmit} isLoading={isLoading}>Complete Profile</Button>
        )}
      </div>
    </div>
  );
}
