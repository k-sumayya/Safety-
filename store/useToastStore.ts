"use client";

import { createContext, useContext, useReducer, useCallback, useContext as _uc } from "react";
import type { Toast, ToastType } from "@/types";
import { generateId } from "@/lib/utils";

// ── State ─────────────────────────────────────────────────────────────────────

interface ToastState { toasts: Toast[] }

type ToastAction =
  | { type: "ADD"; toast: Toast }
  | { type: "REMOVE"; id: string };

function toastReducer(state: ToastState, action: ToastAction): ToastState {
  switch (action.type) {
    case "ADD":    return { toasts: [...state.toasts, action.toast] };
    case "REMOVE": return { toasts: state.toasts.filter((t) => t.id !== action.id) };
    default:       return state;
  }
}

// ── Context ───────────────────────────────────────────────────────────────────

interface ToastContextValue {
  toasts: Toast[];
  toast: (type: ToastType, title: string, message?: string, duration?: number) => void;
  dismiss: (id: string) => void;
}

export const ToastContext = createContext<ToastContextValue | null>(null);

// ── Hook ──────────────────────────────────────────────────────────────────────

export function useToast(): ToastContextValue {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error("useToast must be used inside <ToastProvider>");
  return ctx;
}

// ── Store factory — call this inside a Provider component ─────────────────────

export function useToastStore(): ToastContextValue {
  const [state, dispatch] = useReducer(toastReducer, { toasts: [] });

  const toast = useCallback(
    (type: ToastType, title: string, message?: string, duration = 4000) => {
      const id = generateId();
      dispatch({ type: "ADD", toast: { id, type, title, message, duration } });
      if (duration > 0) {
        setTimeout(() => dispatch({ type: "REMOVE", id }), duration);
      }
    },
    []
  );

  const dismiss = useCallback((id: string) => {
    dispatch({ type: "REMOVE", id });
  }, []);

  return { toasts: state.toasts, toast, dismiss };
}
