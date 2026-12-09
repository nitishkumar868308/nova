
import type { ReactNode } from "react";
import { Inbox } from "lucide-react";
import Button from "./button";

interface EmptyStateProps {
    title?: string;
    description?: string;
    icon?: ReactNode;
    actionLabel?: string;
    onAction?: () => void;
}

export default function EmptyState({
    title = "Nothing here yet",
    description = "There is no data to display right now.",
    icon,
    actionLabel,
    onAction,
}: EmptyStateProps) {
    return (
        <div className="flex min-h-[260px] flex-col items-center justify-center rounded-2xl border border-dashed border-[var(--nova-border)] bg-[var(--nova-surface)] p-8 text-center">
            <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-[var(--nova-mint)]/40 text-[var(--nova-primary)]">
                {icon || <Inbox size={26} />}
            </div>

            <h3 className="text-base font-semibold text-[var(--nova-foreground)]">
                {title}
            </h3>

            <p className="mt-2 max-w-sm text-sm leading-6 text-[var(--nova-muted)]">
                {description}
            </p>

            {actionLabel && onAction && (
                <Button
                    className="mt-5"
                    onClick={onAction}
                >
                    {actionLabel}
                </Button>
            )}
        </div>
    );
}
