"use client";

import React, { useId } from "react";
import { cn } from "@/lib/utils";

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  hint?: string;
  leftElement?: React.ReactNode;
  rightElement?: React.ReactNode;
  fullWidth?: boolean;
}

export function Input({
  label,
  error,
  hint,
  leftElement,
  rightElement,
  fullWidth = true,
  className,
  id: externalId,
  ...props
}: InputProps) {
  const autoId = useId();
  const inputId = externalId ?? autoId;
  const errorId = `${inputId}-error`;
  const hintId = `${inputId}-hint`;

  return (
    <div className={cn("input-wrapper", fullWidth && "w-full", className)}>
      {label && (
        <label htmlFor={inputId} className="input-label">
          {label}
          {props.required && <span className="input-required" aria-hidden="true"> *</span>}
        </label>
      )}

      <div className={cn("input-field-wrapper", error && "input-field-error")}>
        {leftElement && (
          <span className="input-left-el" aria-hidden="true">{leftElement}</span>
        )}
        <input
          id={inputId}
          className={cn("input-field", !!leftElement && "pl-10", !!rightElement && "pr-10")}
          aria-describedby={cn(error && errorId, hint && hintId)}
          aria-invalid={!!error}
          {...props}
        />
        {rightElement && (
          <span className="input-right-el" aria-hidden="true">{rightElement}</span>
        )}
      </div>

      {error && (
        <p id={errorId} className="input-error-msg" role="alert">
          {error}
        </p>
      )}
      {hint && !error && (
        <p id={hintId} className="input-hint">{hint}</p>
      )}
    </div>
  );
}
