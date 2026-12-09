
"use client";

import { AlertTriangle } from "lucide-react";
import Modal from "./modal";
import Button from "./button";

interface ConfirmModalProps {
    open: boolean;
    onClose: () => void;
    onConfirm: () => void | Promise<void>;
    title?: string;
    description?: string;
    confirmText?: string;
    cancelText?: string;
    loading?: boolean;
    variant?: "danger" | "primary";
}

export default function ConfirmModal({
    open,
    onClose,
    onConfirm,
    title = "Are you sure?",
    description = "This action cannot be undone.",
    confirmText = "Confirm",
    cancelText = "Go Back",
    loading = false,
    variant = "danger",
}: ConfirmModalProps) {
    return (
        <Modal
            open={open}
            onClose={onClose}
            title={title}
            size="sm"
        >
            <div className="flex flex-col items-center text-center">
                <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-amber-100 text-amber-600">
                    <AlertTriangle size={27} />
                </div>

                <p className="text-sm leading-6 text-[var(--nova-muted)]">
                    {description}
                </p>

                <div className="mt-7 flex w-full flex-col-reverse gap-3 sm:flex-row">
                    <Button
                        variant="outline"
                        fullWidth
                        onClick={onClose}
                        disabled={loading}
                    >
                        {cancelText}
                    </Button>

                    <Button
                        variant={variant === "danger" ? "danger" : "primary"}
                        fullWidth
                        loading={loading}
                        onClick={() => void onConfirm()}
                    >
                        {confirmText}
                    </Button>
                </div>
            </div>
        </Modal>
    );
}
