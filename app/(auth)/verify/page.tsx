"use client";

import React, { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui";
import { useAuthStore } from "@/store/useAuthStore";

export default function VerifyPage() {
  const router = useRouter();
  const user = useAuthStore((state) => state.user);
  
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const [timer, setTimer] = useState(30);
  const [isLoading, setIsLoading] = useState(false);
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  useEffect(() => {
    // If we want to strictly enforce flow, uncomment below:
    // if (!user) router.push("/signup");
  }, [user, router]);

  useEffect(() => {
    if (timer > 0) {
      const interval = setInterval(() => setTimer((t) => t - 1), 1000);
      return () => clearInterval(interval);
    }
  }, [timer]);

  const handleChange = (index: number, value: string) => {
    if (value.length > 1) value = value.slice(-1);
    
    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    if (value !== "" && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Backspace" && otp[index] === "" && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (otp.join("").length < 6) return;

    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      router.push("/profile"); // Flow completed, go to profile
    }, 1000);
  };

  return (
    <div style={{ width: "100%", padding: "24px", textAlign: "center", minHeight: "100vh", display: "flex", flexDirection: "column", justifyContent: "center" }}>
      <div style={{ marginBottom: "32px" }}>
        <h1 style={{ fontSize: "28px", fontWeight: 800, marginBottom: "8px", letterSpacing: "-0.03em" }}>Verify Account</h1>
        <p style={{ color: "var(--color-text-muted)", fontSize: "15px", lineHeight: 1.5 }}>
          We sent a 6-digit code to <strong>{user?.phone || "+1 234 567 8900"}</strong>. <br/>Enter it below to confirm.
        </p>
      </div>

      <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "32px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", gap: "8px" }}>
          {otp.map((digit, index) => (
            <input
              key={index}
              ref={(el) => { inputRefs.current[index] = el; }}
              type="text"
              inputMode="numeric"
              pattern="[0-9]*"
              value={digit}
              onChange={(e) => handleChange(index, e.target.value)}
              onKeyDown={(e) => handleKeyDown(index, e)}
              style={{
                width: "48px",
                height: "56px",
                fontSize: "24px",
                textAlign: "center",
                fontWeight: 700,
                border: "1.5px solid var(--color-border)",
                borderRadius: "var(--radius-md)",
                background: "var(--color-surface)",
                color: "var(--color-text)",
                outline: "none",
                transition: "border-color 0.2s"
              }}
              onFocus={(e) => (e.target.style.borderColor = "var(--color-primary)")}
              onBlur={(e) => (e.target.style.borderColor = "var(--color-border)")}
            />
          ))}
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
          <Button variant="primary" size="lg" fullWidth isLoading={isLoading} type="submit" disabled={otp.join("").length < 6}>
            Verify & Continue
          </Button>
          
          <Button 
            variant="ghost" 
            fullWidth 
            disabled={timer > 0} 
            onClick={() => setTimer(30)}
            style={{ color: timer > 0 ? "var(--color-text-muted)" : "var(--color-primary)" }}
          >
            {timer > 0 ? `Resend OTP in 00:${timer.toString().padStart(2, "0")}` : "Resend OTP"}
          </Button>
        </div>
      </form>
    </div>
  );
}
