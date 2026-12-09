
import type { ReactNode } from "react";

interface PageHeaderProps {
    title: string;
    description?: string;
    action?: ReactNode;
    breadcrumb?: ReactNode;
}

export default function PageHeader({
    title,
    description,
    action,
    breadcrumb,
}: PageHeaderProps) {
    return (
        <div className="mb-7 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
                {breadcrumb && (
                    <div className="mb-2 text-xs text-[var(--nova-muted)]">
                        {breadcrumb}
                    </div>
                )}

                <h1 className="text-2xl font-bold tracking-tight text-[var(--nova-foreground)] sm:text-3xl">
                    {title}
                </h1>

                {description && (
                    <p className="mt-2 max-w-2xl text-sm leading-6 text-[var(--nova-muted)]">
                        {description}
                    </p>
                )}
            </div>

            {action && (
                <div className="flex shrink-0 items-center gap-2">
                    {action}
                </div>
            )}
        </div>
    );
}
