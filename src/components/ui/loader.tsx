
import { Loader2 } from "lucide-react";

interface LoaderProps {
    size?: "sm" | "md" | "lg";
    text?: string;
    fullPage?: boolean;
}

const sizes = {
    sm: "h-4 w-4",
    md: "h-7 w-7",
    lg: "h-10 w-10",
};

export default function Loader({
    size = "md",
    text = "Loading...",
    fullPage = false,
}: LoaderProps) {
    return (
        <div
            role="status"
            aria-live="polite"
            className={`flex flex-col items-center justify-center gap-3 ${fullPage ? "min-h-[60vh] w-full" : "py-8"
                }`}
        >
            <Loader2
                className={`animate-spin text-[var(--nova-primary)] ${sizes[size]}`}
            />

            {text && (
                <p className="text-sm text-[var(--nova-muted)]">{text}</p>
            )}
        </div>
    );
}
