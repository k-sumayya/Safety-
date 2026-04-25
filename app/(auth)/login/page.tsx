"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { Input, Button } from "@/components/ui";
import { useAuthStore } from "@/store/useAuthStore";
import Link from "next/link";

export default function LoginPage() {
  const router = useRouter();
  const login = useAuthStore((state) => state.login);

  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({ email: "", password: "" });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setTimeout(() => {
      login({ email: formData.email, name: "Sumayya Ali" });
      setIsLoading(false);
      router.push("/");
    }, 1000);
  };

  return (
    <div style={{ maxWidth: "400px", margin: "0 auto", padding: "24px", minHeight: "100vh", display: "flex", flexDirection: "column", justifyContent: "center" }}>
      
      <div style={{ textAlign: "center", marginBottom: "32px" }}>
        <h1 style={{ fontSize: "28px", fontWeight: 800, letterSpacing: "-0.03em", marginBottom: "8px" }}>Welcome Back</h1>
        <p style={{ color: "var(--color-text-muted)", fontSize: "15px" }}>Log in to access your SafeWork account.</p>
      </div>

      <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
        <Input label="Email Address" type="email" name="email" value={formData.email} onChange={handleChange} required placeholder="you@example.com" />
        
        <div>
          <Input label="Password" type="password" name="password" value={formData.password} onChange={handleChange} required placeholder="••••••••" />
          <div style={{ display: "flex", justifyContent: "flex-end", marginTop: "8px" }}>
            <Link href="#" style={{ fontSize: "13px", color: "var(--color-primary)", fontWeight: 700, textDecoration: "none" }}>Forgot password?</Link>
          </div>
        </div>

        <Button variant="primary" size="lg" fullWidth isLoading={isLoading} type="submit" style={{ marginTop: "8px" }}>
          Log In
        </Button>
      </form>

      <div style={{ margin: "24px 0", display: "flex", alignItems: "center", textAlign: "center", color: "var(--color-gray-400)", fontSize: "14px", fontWeight: 500 }}>
        <div style={{ flex: 1, height: "1px", background: "var(--color-border)" }} />
        <span style={{ padding: "0 16px" }}>or</span>
        <div style={{ flex: 1, height: "1px", background: "var(--color-border)" }} />
      </div>

      <Button variant="ghost" size="lg" fullWidth style={{ background: "var(--color-surface)", border: "1.5px solid var(--color-border)" }}>
        <svg style={{ marginRight: "8px" }} width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12.545,10.239v3.821h5.445c-0.712,2.315-2.647,3.972-5.445,3.972c-3.332,0-6.033-2.701-6.033-6.032s2.701-6.032,6.033-6.032c1.498,0,2.866,0.549,3.921,1.453l2.814-2.814C17.503,2.988,15.139,2,12.545,2C7.021,2,2.543,6.477,2.543,12s4.478,10,10.002,10c8.396,0,10.249-7.85,9.426-11.748L12.545,10.239z"/>
        </svg>
        Continue with Google
      </Button>

      <p style={{ marginTop: "32px", textAlign: "center", fontSize: "15px", color: "var(--color-text-muted)" }}>
        Don't have an account? <Link href="/signup" style={{ color: "var(--color-primary)", fontWeight: 700, textDecoration: "none" }}>Sign Up</Link>
      </p>
    </div>
  );
}
