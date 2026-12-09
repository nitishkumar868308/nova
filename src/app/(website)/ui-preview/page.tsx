
"use client";

import { useState } from "react";
import toast from "react-hot-toast";
import { Plus, Trash2 } from "lucide-react";

import Button from "@/components/ui/button";
import Input from "@/components/ui/input";
import Badge from "@/components/ui/badge";
import Modal from "@/components/ui/modal";
import ConfirmModal from "@/components/ui/confirm-modal";
import Loader from "@/components/ui/loader";
import EmptyState from "@/components/ui/empty-state";
import PageHeader from "@/components/ui/page-header";
import MotionReveal from "@/components/ui/motion-reveal";
import ThemeToggle from "@/components/ui/theme-toggle";

export default function UIPreviewPage() {
    const [modalOpen, setModalOpen] = useState(false);
    const [confirmOpen, setConfirmOpen] = useState(false);
    const [name, setName] = useState("");
    const [loading, setLoading] = useState(false);

    const handleSave = () => {
        if (!name.trim()) {
            toast.error("Please enter your name");
            return;
        }

        setLoading(true);

        setTimeout(() => {
            setLoading(false);
            setModalOpen(false);
            setName("");
            toast.success("Demo action completed!");
        }, 700);
    };

    return (
        <main className="mx-auto max-w-6xl space-y-10 p-6 sm:p-10">
            <PageHeader
                title="Nova UI Components"
                description="Reusable design system preview."
                action={<ThemeToggle scope="website" />}
            />

            <MotionReveal>
                <section className="space-y-4">
                    <h2 className="text-lg font-bold">Buttons</h2>

                    <div className="flex flex-wrap gap-3">
                        <Button leftIcon={<Plus size={17} />}>
                            Primary
                        </Button>

                        <Button variant="secondary">Secondary</Button>
                        <Button variant="outline">Outline</Button>
                        <Button variant="ghost">Ghost</Button>

                        <Button variant="danger" leftIcon={<Trash2 size={16} />}>
                            Delete
                        </Button>
                    </div>
                </section>
            </MotionReveal>

            <MotionReveal>
                <section className="max-w-md space-y-4">
                    <h2 className="text-lg font-bold">Input</h2>
                    <Input
                        label="Full Name"
                        placeholder="Enter your name"
                        value={name}
                        onChange={(event) => setName(event.target.value)}
                    />
                    <Input
                        label="Email"
                        type="email"
                        placeholder="hello@example.com"
                    />
                    <Input
                        label="Password"
                        type="password"
                        placeholder="Enter password"
                    />
                </section>
            </MotionReveal>

            <MotionReveal>
                <section className="space-y-4">
                    <h2 className="text-lg font-bold">Appointment Status</h2>

                    <div className="flex flex-wrap gap-3">
                        <Badge variant="warning">Pending</Badge>
                        <Badge variant="success">Confirmed</Badge>
                        <Badge variant="info">Completed</Badge>
                        <Badge variant="danger">Cancelled</Badge>
                        <Badge>Neutral</Badge>
                    </div>
                </section>
            </MotionReveal>

            <MotionReveal>
                <section className="space-y-4">
                    <h2 className="text-lg font-bold">Modal Actions</h2>

                    <div className="flex flex-wrap gap-3">
                        <Button onClick={() => setModalOpen(true)}>
                            Open Modal
                        </Button>

                        <Button
                            variant="danger"
                            onClick={() => setConfirmOpen(true)}
                        >
                            Open Confirmation
                        </Button>
                    </div>
                </section>
            </MotionReveal>

            <MotionReveal>
                <section>
                    <h2 className="mb-3 text-lg font-bold">Empty State</h2>
                    <EmptyState
                        title="No appointments found"
                        description="Your upcoming appointments will appear here."
                    />
                </section>
            </MotionReveal>

            <MotionReveal>
                <section>
                    <h2 className="text-lg font-bold">Loader</h2>
                    <Loader text="Loading demo data..." />
                </section>
            </MotionReveal>

            <Modal
                open={modalOpen}
                onClose={() => setModalOpen(false)}
                title="Demo Form"
                description="Test the reusable modal component."
            >
                <div className="space-y-4">
                    <Input
                        label="Full Name"
                        placeholder="Enter your name"
                        value={name}
                        onChange={(event) => setName(event.target.value)}
                    />

                    <Button
                        fullWidth
                        loading={loading}
                        onClick={handleSave}
                    >
                        Save Details
                    </Button>
                </div>
            </Modal>

            <ConfirmModal
                open={confirmOpen}
                onClose={() => setConfirmOpen(false)}
                title="Delete Demo Item?"
                description="This is only a UI demonstration. No real data will be deleted."
                confirmText="Yes, Confirm"
                onConfirm={() => {
                    setConfirmOpen(false);
                    toast.success("Confirmation successful!");
                }}
            />
        </main>
    );
}
