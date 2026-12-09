
"use client";

import { Eye, EyeOff } from "lucide-react";
import {
    useState,
    type InputHTMLAttributes,
} from "react";

interface InputProps
    extends InputHTMLAttributes<HTMLInputElement> {
    label?: string;
    error?: string;
    hint?: string;
}

export default function Input({
    label,
    error,
    hint,
    type = "text",
    className = "",
    id,
    ...props
}: InputProps) {
    const [showPassword, setShowPassword] = useState(false);

    const inputId =
        id || props.name || `nova-input-${label?.toLowerCase().replace(/\s+/g, "-") || "field"}`;

    const isPassword = type === "password";

    const actualType =
        isPassword && showPassword ? "text" : type;

    return (
        <div className="w-full space-y-1.5">
            {label && (
                <label
                    htmlFor={inputId}
                    className="block text-sm font-medium text-[var(--nova-foreground)]"
                >
                    {label}
                    {props.required && (
                        <span className="ml-1 text-red-500">*</span>
                    )}
                </label>
            )}

            <div className="relative">
                <input
                    id={inputId}
                    type={actualType}
                    aria-invalid={Boolean(error)}
                    aria-describedby={
                        error
                            ? `${inputId}-error`
                            : hint
                                ? `${inputId}-hint`
                                : undefined
                    }
                    className={`
            w-full rounded-xl border px-4 py-3 text-sm
            outline-none transition-all
            bg-[var(--nova-surface)]
            text-[var(--nova-foreground)]
            placeholder:text-[var(--nova-muted)]
            focus:border-[#087F75]
            focus:ring-2 focus:ring-[#087F75]/10
            ${error ? "border-red-500" : "border-[var(--nova-border)]"}
            ${isPassword ? "pr-12" : ""}
            ${className}
          `}
                    {...props}
                />

                {isPassword && (
                    <button
                        type="button"
                        onClick={() => setShowPassword((value) => !value)}
                        aria-label={
                            showPassword ? "Hide password" : "Show password"
                        }
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-[var(--nova-muted)] hover:text-[var(--nova-primary)]"
                    >
                        {showPassword ? (
                            <EyeOff size={18} />
                        ) : (
                            <Eye size={18} />
                        )}
                    </button>
                )}
            </div>

            {error && (
                <p id={`${inputId}-error`} className="text-xs text-red-500">
                    {error}
                </p>
            )}

            {!error && hint && (
                <p id={`${inputId}-hint`} className="text-xs text-[var(--nova-muted)]">
                    {hint}
                </p>
            )}
        </div>
    );
}
