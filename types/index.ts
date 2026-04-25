// ── User & Auth ──────────────────────────────────────────────────────────────

export interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  initials?: string;
  bio?: string;
  skills: string[];
  rating: number;
  reviewCount: number;
  joinedAt: string;
  isVerified: boolean;
  location?: string;
  timezone?: string;
}

// ── Jobs ─────────────────────────────────────────────────────────────────────

export type JobStatus = "open" | "in_progress" | "completed" | "cancelled";
export type JobCategory =
  | "design"
  | "development"
  | "writing"
  | "marketing"
  | "finance"
  | "legal"
  | "education"
  | "other";

export interface Job {
  id: string;
  title: string;
  description: string;
  category: JobCategory;
  budget: {
    min: number;
    max: number;
    currency: string;
  };
  deadline: string;
  status: JobStatus;
  skills: string[];
  postedBy: User;
  applicantCount: number;
  postedAt: string;
  isFeatured?: boolean;
  isSafeVerified?: boolean;
}

// ── Orders ───────────────────────────────────────────────────────────────────

export type OrderStatus =
  | "pending"
  | "active"
  | "in_review"
  | "completed"
  | "disputed"
  | "cancelled";

export interface Order {
  id: string;
  job: Job;
  client: User;
  freelancer: User;
  amount: number;
  currency: string;
  status: OrderStatus;
  createdAt: string;
  updatedAt: string;
  dueAt: string;
  milestones: Milestone[];
}

export interface Milestone {
  id: string;
  title: string;
  amount: number;
  dueAt: string;
  isCompleted: boolean;
  completedAt?: string;
}

// ── Community ────────────────────────────────────────────────────────────────

export interface Post {
  id: string;
  author: User;
  content: string;
  images?: string[];
  likes: number;
  commentCount: number;
  isLiked: boolean;
  createdAt: string;
  tags?: string[];
}

// ── UI Variants ──────────────────────────────────────────────────────────────

export type ButtonVariant = "primary" | "secondary" | "danger" | "ghost";
export type ButtonSize = "sm" | "md" | "lg";
export type BadgeVariant = "success" | "warning" | "danger" | "info" | "neutral" | "primary";
export type ToastType = "success" | "error" | "info" | "warning";

// ── Toast ─────────────────────────────────────────────────────────────────────

export interface Toast {
  id: string;
  type: ToastType;
  title: string;
  message?: string;
  duration?: number;
}

// ── Navigation ───────────────────────────────────────────────────────────────

export interface NavItem {
  label: string;
  href: string;
  icon: React.ComponentType<{ size?: number; className?: string }>;
}
