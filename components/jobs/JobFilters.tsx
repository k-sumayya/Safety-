"use client";

import React, { useState } from "react";
import { Input, Button } from "@/components/ui";

export function JobFilters({ onFilterChange }: { onFilterChange?: (filters: any) => void }) {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all"); // all, tech, non-tech
  const [locationType, setLocationType] = useState("all"); // all, remote, onsite, hybrid
  const [sortBy, setSortBy] = useState("newest"); // newest, rating, nearest

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "16px", marginBottom: "24px" }}>
      {/* Search Bar */}
      <Input 
        placeholder="Search jobs, skills, or companies..." 
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        leftElement={
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
        }
      />

      {/* Filter Row 1 */}
      <div style={{ display: "flex", gap: "12px", overflowX: "auto", paddingBottom: "4px" }}>
        <select 
          value={category} 
          onChange={(e) => setCategory(e.target.value)}
          style={{ padding: "8px 12px", borderRadius: "var(--radius-md)", border: "1.5px solid var(--color-border)", background: "var(--color-surface)", fontSize: "13px", outline: "none", cursor: "pointer" }}
        >
          <option value="all">All Categories</option>
          <optgroup label="Tech">
            <option value="tech-web">Web Dev</option>
            <option value="tech-data">Data</option>
            <option value="tech-design">Design</option>
          </optgroup>
          <optgroup label="Non-Tech">
            <option value="nontech-events">Events</option>
            <option value="nontech-delivery">Delivery</option>
            <option value="nontech-teaching">Teaching</option>
            <option value="nontech-photography">Photography</option>
          </optgroup>
        </select>

        <select 
          value={locationType} 
          onChange={(e) => setLocationType(e.target.value)}
          style={{ padding: "8px 12px", borderRadius: "var(--radius-md)", border: "1.5px solid var(--color-border)", background: "var(--color-surface)", fontSize: "13px", outline: "none", cursor: "pointer" }}
        >
          <option value="all">Any Location</option>
          <option value="remote">Remote</option>
          <option value="onsite">On-site</option>
          <option value="hybrid">Hybrid</option>
        </select>

        <select 
          value={sortBy} 
          onChange={(e) => setSortBy(e.target.value)}
          style={{ padding: "8px 12px", borderRadius: "var(--radius-md)", border: "1.5px solid var(--color-border)", background: "var(--color-surface)", fontSize: "13px", outline: "none", cursor: "pointer" }}
        >
          <option value="newest">Sort: Newest</option>
          <option value="rating">Sort: Highest Rated</option>
          <option value="nearest">Sort: Nearest</option>
        </select>
      </div>

      {/* Filter Row 2: Pay Range Slider Placeholder */}
      <div style={{ display: "flex", alignItems: "center", gap: "12px", fontSize: "13px", color: "var(--color-text-muted)" }}>
        <span style={{ fontWeight: 600, color: "var(--color-text)" }}>Pay Range:</span>
        <input type="range" min="10" max="150" defaultValue="50" style={{ flex: 1, accentColor: "var(--color-primary)" }} />
        <span>$10 - $150+/hr</span>
      </div>
    </div>
  );
}
