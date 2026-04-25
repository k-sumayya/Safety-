import React from "react";
import Link from "next/link";
import { Button } from "@/components/ui";

export default function WelcomePage() {
  return (
    <div style={{ display: "flex", flexDirection: "column", minHeight: "100vh", padding: "24px", background: "linear-gradient(180deg, var(--color-primary-subtle) 0%, var(--color-bg) 100%)" }}>
      <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", textAlign: "center" }}>
        
        <div style={{ display: "inline-flex", alignItems: "center", gap: "7px", fontSize: "12px", fontWeight: 700, color: "var(--color-success)", background: "var(--color-success-light)", padding: "6px 14px", borderRadius: "var(--radius-full)", marginBottom: "32px" }}>
          <span style={{ width: "8px", height: "8px", borderRadius: "50%", background: "var(--color-success)" }} />
          Trusted by 14,000+ women
        </div>

        <div style={{ marginBottom: "24px", color: "var(--color-primary)" }}>
          <svg width="72" height="72" viewBox="0 0 24 24" fill="none">
            <path
              d="M12 2L4 6v6c0 5.25 3.5 10.15 8 11.35C16.5 22.15 20 17.25 20 12V6l-8-4z"
              fill="currentColor"
              opacity="0.15"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinejoin="round"
            />
            <path d="M9 12l2 2 4-4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
        
        <h1 style={{ fontSize: "36px", fontWeight: 800, color: "var(--color-text)", marginBottom: "12px", letterSpacing: "-0.03em" }}>SafeWork</h1>
        <p style={{ fontSize: "18px", color: "var(--color-text-muted)", maxWidth: "320px", fontWeight: 500, lineHeight: 1.4 }}>
          Work safely.<br/>Earn confidently.
        </p>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: "12px", marginBottom: "24px" }}>
        <Link href="/signup" passHref legacyBehavior>
          <Button variant="primary" size="lg" fullWidth>Sign Up</Button>
        </Link>
        <Link href="/login" passHref legacyBehavior>
          <Button variant="ghost" size="lg" fullWidth style={{ background: "rgba(255,255,255,0.5)" }}>Log In</Button>
        </Link>
      </div>
    </div>
  );
}
