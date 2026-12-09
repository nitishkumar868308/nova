
import type { ReactNode } from "react";

type BadgeVariant =
    | "success"
    | "warning"
    | "danger"
    | "info"
    | "neutral";

interface BadgeProps {
    children: ReactNode;
    variant?: BadgeVariant;
    className?: string;
}

const styles: Record<BadgeVariant, string> = {
    success: "bg-emerald-100 text-emerald-700",
    warning: "bg-amber-100 text-amber-700",
    danger: "bg-red-100 text-red-700",
    info: "bg-blue-100 text-blue-700",
    neutral: "bg-gray-100 text-gray-700",
};

export default function Badge({
    children,
    variant = "neutral",
    className = "",
}: BadgeProps) {
    return (
        <span
            className={`
        inline-flex items-center rounded-full
        px-3 py-1 text-xs font-semibold
        ${styles[variant]} ${className}
      `}
        >
            {children}
        </span>
    );
}
