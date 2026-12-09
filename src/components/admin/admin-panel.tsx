
"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
    Activity, LayoutDashboard, CalendarDays, Users, UserRound,
    Stethoscope, BriefcaseMedical, ChartNoAxesCombined, Globe,
    Bell, ClipboardList, Settings, LogOut, Menu, X, Search,
    Plus, Pencil, Trash2, Eye, ArrowUpRight, Clock3, CheckCircle2,
    XCircle, TrendingUp, DollarSign, CalendarCheck, Moon, Sun,
    ChevronRight, ShieldCheck, Save, Download, Mail, Phone,
    MapPin, FileText, Filter, HeartPulse, LockKeyhole,
} from "lucide-react";
import { Formik, Form, Field } from "formik";
import * as Yup from "yup";
import toast from "react-hot-toast";
import {
    ResponsiveContainer, AreaChart, Area, CartesianGrid,
    XAxis, YAxis, Tooltip, BarChart, Bar,
} from "recharts";

import { useTheme } from "@/hooks/use-theme";
import type { Appointment } from "@/types/appointment";
import {
    type StaffMember,
    type AdminService,
    type AdminNotification,
    type WebsiteCMS,
    type ClinicSettings,
    getAdminSession,
    loginAdmin,
    logoutAdmin,
    getAppointments,
    saveAppointments,
    getClients,
    getStaff,
    saveStaff,
    getServices,
    saveServices,
    getNotifications,
    saveNotifications,
    getActivities,
    addActivity,
    getCMS,
    saveCMS,
    getSettings,
    saveSettings,
    createId,
} from "@/lib/admin-data";

const navigation = [
    { label: "Overview", href: "/admin", icon: LayoutDashboard },
    { label: "Appointments", href: "/admin/appointments", icon: CalendarDays },
    { label: "Clients", href: "/admin/clients", icon: Users },
    { label: "Staff", href: "/admin/staff", icon: Stethoscope },
    { label: "Services", href: "/admin/services", icon: BriefcaseMedical },
    { label: "Reports", href: "/admin/reports", icon: ChartNoAxesCombined },
    { label: "Website CMS", href: "/admin/cms", icon: Globe },
    { label: "Notifications", href: "/admin/notifications", icon: Bell },
    { label: "Activity Logs", href: "/admin/activity-logs", icon: ClipboardList },
    { label: "Settings", href: "/admin/settings", icon: Settings },
    { label: "Admin Profile", href: "/admin/profile", icon: UserRound },
];

type FieldConfig = {
    name: string;
    label: string;
    type?: string;
    options?: string[];
    placeholder?: string;
};

const inputClass =
    "w-full rounded-xl border border-[var(--nova-border)] bg-[var(--nova-surface)] px-4 py-3 text-sm text-[var(--nova-foreground)] outline-none transition placeholder:text-[var(--nova-muted)] focus:border-[#168c77] focus:ring-2 focus:ring-[#168c77]/10";

function PageTitle({
    title,
    description,
    action,
}: {
    title: string;
    description: string;
    action?: React.ReactNode;
}) {
    return (
        <div className="mb-7 flex flex-wrap items-center justify-between gap-4">
            <div>
                <h1 className="text-2xl font-extrabold tracking-tight sm:text-3xl">
                    {title}
                </h1>
                <p className="mt-1 text-sm text-[var(--nova-muted)]">
                    {description}
                </p>
            </div>
            {action}
        </div>
    );
}

function PrimaryButton({
    children,
    onClick,
    type = "button",
    disabled = false,
}: {
    children: React.ReactNode;
    onClick?: () => void;
    type?: "button" | "submit";
    disabled?: boolean;
}) {
    return (
        <button
            type={type}
            onClick={onClick}
            disabled={disabled}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#168c77] px-4 py-3 text-sm font-bold text-white shadow-lg shadow-[#168c77]/15 transition hover:bg-[#117663] disabled:opacity-50"
        >
            {children}
        </button>
    );
}

function StatusBadge({ status }: { status: string }) {
    const styles: Record<string, string> = {
        pending: "bg-amber-500/10 text-amber-600",
        confirmed: "bg-emerald-500/10 text-emerald-600",
        completed: "bg-sky-500/10 text-sky-600",
        cancelled: "bg-red-500/10 text-red-500",
        Active: "bg-emerald-500/10 text-emerald-600",
        Inactive: "bg-gray-500/10 text-gray-500",
        approved: "bg-emerald-500/10 text-emerald-600",
        rejected: "bg-red-500/10 text-red-500",
    };

    return (
        <span className={`inline-flex rounded-full px-3 py-1 text-[11px] font-bold capitalize ${styles[status] || "bg-gray-500/10 text-gray-500"}`}>
            {status}
        </span>
    );
}

function SearchBox({
    value,
    onChange,
    placeholder = "Search...",
}: {
    value: string;
    onChange: (value: string) => void;
    placeholder?: string;
}) {
    return (
        <div className="relative w-full sm:max-w-xs">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--nova-muted)]" size={17} />
            <input
                value={value}
                onChange={(event) => onChange(event.target.value)}
                placeholder={placeholder}
                className={`${inputClass} pl-10`}
            />
        </div>
    );
}

function AdminModal({
    title,
    fields,
    initialValues,
    validationSchema,
    onClose,
    onSubmit,
    submitLabel = "Save changes",
}: {
    title: string;
    fields: FieldConfig[];
    initialValues: Record<string, string>;
    validationSchema: Yup.ObjectSchema<any>;
    onClose: () => void;
    onSubmit: (values: Record<string, string>) => void;
    submitLabel?: string;
}) {
    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-black/60 p-4 backdrop-blur-sm">
            <div className="my-auto w-full max-w-xl rounded-3xl border border-[var(--nova-border)] bg-[var(--nova-card)] p-6 shadow-2xl sm:p-8">
                <div className="mb-6 flex items-center justify-between">
                    <h2 className="text-xl font-extrabold">{title}</h2>
                    <button onClick={onClose} className="rounded-xl p-2 hover:bg-[var(--nova-surface)]" aria-label="Close modal">
                        <X size={20} />
                    </button>
                </div>

                <Formik
                    initialValues={initialValues}
                    validationSchema={validationSchema}
                    enableReinitialize
                    onSubmit={onSubmit}
                >
                    {({ isSubmitting, errors, touched }) => (
                        <Form className="space-y-4">
                            {fields.map((field) => (
                                <div key={field.name}>
                                    <label className="mb-2 block text-xs font-bold text-[var(--nova-muted)]">
                                        {field.label}
                                    </label>

                                    {field.type === "textarea" ? (
                                        <Field
                                            as="textarea"
                                            name={field.name}
                                            rows={3}
                                            placeholder={field.placeholder}
                                            className={inputClass}
                                        />
                                    ) : field.type === "select" ? (
                                        <Field as="select" name={field.name} className={inputClass}>
                                            <option value="">Select {field.label}</option>
                                            {(field.options || []).map((option) => (
                                                <option key={option} value={option}>{option}</option>
                                            ))}
                                        </Field>
                                    ) : (
                                        <Field
                                            name={field.name}
                                            type={field.type || "text"}
                                            placeholder={field.placeholder || field.label}
                                            className={inputClass}
                                        />
                                    )}

                                    {touched[field.name] && errors[field.name] && (
                                        <p className="mt-1 text-xs text-red-500">
                                            {String(errors[field.name])}
                                        </p>
                                    )}
                                </div>
                            ))}

                            <div className="flex justify-end gap-3 pt-3">
                                <button type="button" onClick={onClose} className="rounded-xl border border-[var(--nova-border)] px-5 py-3 text-sm font-bold">
                                    Cancel
                                </button>
                                <PrimaryButton type="submit" disabled={isSubmitting}>
                                    <Save size={16} />
                                    {isSubmitting ? "Saving..." : submitLabel}
                                </PrimaryButton>
                            </div>
                        </Form>
                    )}
                </Formik>
            </div>
        </div>
    );
}

function ConfirmDialog({
    title,
    description,
    onCancel,
    onConfirm,
}: {
    title: string;
    description: string;
    onCancel: () => void;
    onConfirm: () => void;
}) {
    return (
        <div className="fixed inset-0 z-[110] flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm">
            <div className="w-full max-w-sm rounded-3xl border border-[var(--nova-border)] bg-[var(--nova-card)] p-7 shadow-2xl">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-red-500/10 text-red-500">
                    <Trash2 size={22} />
                </div>
                <h3 className="text-lg font-extrabold">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-[var(--nova-muted)]">{description}</p>
                <div className="mt-6 flex gap-3">
                    <button onClick={onCancel} className="flex-1 rounded-xl border border-[var(--nova-border)] px-4 py-3 text-sm font-bold">
                        Keep it
                    </button>
                    <button onClick={onConfirm} className="flex-1 rounded-xl bg-red-500 px-4 py-3 text-sm font-bold text-white">
                        Delete
                    </button>
                </div>
            </div>
        </div>
    );
}

function StatCard({
    title,
    value,
    detail,
    icon: Icon,
    color,
}: {
    title: string;
    value: string | number;
    detail: string;
    icon: React.ElementType;
    color: string;
}) {
    return (
        <div className="rounded-2xl border border-[var(--nova-border)] bg-[var(--nova-card)] p-5 shadow-sm">
            <div className="flex items-center justify-between">
                <div className={`flex h-11 w-11 items-center justify-center rounded-xl ${color}`}>
                    <Icon size={21} />
                </div>
                <ArrowUpRight size={17} className="text-[var(--nova-muted)]" />
            </div>
            <p className="mt-5 text-sm font-medium text-[var(--nova-muted)]">{title}</p>
            <p className="mt-1 text-2xl font-extrabold">{value}</p>
            <p className="mt-1 text-xs text-[var(--nova-muted)]">{detail}</p>
        </div>
    );
}

function EmptyTable({ text }: { text: string }) {
    return (
        <div className="py-14 text-center">
            <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-[var(--nova-surface)] text-[var(--nova-muted)]">
                <FileText size={22} />
            </div>
            <p className="text-sm font-semibold">{text}</p>
            <p className="mt-1 text-xs text-[var(--nova-muted)]">Data will appear here when available.</p>
        </div>
    );
}

export default function AdminPanel() {
    const pathname = usePathname();
    const router = useRouter();
    const { isDark, toggleTheme } = useTheme("admin");

    const section = pathname.split("/").filter(Boolean)[1] || "overview";
    const isLogin = section === "login";

    const [session, setSession] = useState<ReturnType<typeof getAdminSession>>(null);
    const [ready, setReady] = useState(false);
    const [mobileOpen, setMobileOpen] = useState(false);

    const [appointments, setAppointments] = useState<Appointment[]>([]);
    const [clients, setClients] = useState<any[]>([]);
    const [staff, setStaff] = useState<StaffMember[]>([]);
    const [services, setServices] = useState<AdminService[]>([]);
    const [notifications, setNotifications] = useState<AdminNotification[]>([]);
    const [activities, setActivities] = useState<any[]>([]);
    const [cms, setCms] = useState<WebsiteCMS | null>(null);
    const [settings, setSettings] = useState<ClinicSettings | null>(null);

    const [search, setSearch] = useState("");
    const [statusFilter, setStatusFilter] = useState("All");
    const [modal, setModal] = useState<{
        kind: string;
        item?: any;
    } | null>(null);
    const [deleteTarget, setDeleteTarget] = useState<{
        kind: string;
        id: string;
    } | null>(null);
    const [viewClient, setViewClient] = useState<any>(null);

    const refresh = () => {
        setAppointments(getAppointments());
        setClients(getClients());
        setStaff(getStaff());
        setServices(getServices());
        setNotifications(getNotifications());
        setActivities(getActivities());
        setCms(getCMS());
        setSettings(getSettings());
    };

    useEffect(() => {
        const current = getAdminSession();
        setSession(current);
        refresh();
        setReady(true);
    }, []);

    useEffect(() => {
        if (!ready || isLogin) return;
        if (!session) router.replace("/admin/login");
    }, [ready, isLogin, session, router]);

    const handleLogin = (values: { email: string; password: string }) => {
        const success = loginAdmin(values.email, values.password);

        if (!success) {
            toast.error("Invalid demo login credentials.");
            return;
        }

        setSession(getAdminSession());
        toast.success("Welcome to Nova Admin!");
        router.replace("/admin");
    };

    const handleLogout = () => {
        logoutAdmin();
        setSession(null);
        router.replace("/admin/login");
        toast.success("You have been signed out.");
    };

    const filteredAppointments = useMemo(() => {
        return appointments.filter((item) => {
            const matchesSearch = [
                item.clientName,
                item.email,
                item.service,
                item.phone,
            ].join(" ").toLowerCase().includes(search.toLowerCase());

            const matchesStatus =
                statusFilter === "All" || item.status === statusFilter;

            return matchesSearch && matchesStatus;
        });
    }, [appointments, search, statusFilter]);

    const filteredClients = useMemo(() => {
        return clients.filter((client) =>
            `${client.fullName} ${client.email} ${client.phone}`
                .toLowerCase().includes(search.toLowerCase())
        );
    }, [clients, search]);

    const filteredStaff = staff.filter((item) =>
        `${item.name} ${item.email} ${item.specialization}`
            .toLowerCase().includes(search.toLowerCase())
    );

    const filteredServices = services.filter((item) =>
        `${item.name} ${item.description}`
            .toLowerCase().includes(search.toLowerCase())
    );

    const counts = {
        total: appointments.length,
        pending: appointments.filter((a) => a.status === "pending").length,
        confirmed: appointments.filter((a) => a.status === "confirmed").length,
        completed: appointments.filter((a) => a.status === "completed").length,
    };

    const revenue = appointments
        .filter((a) => a.status === "completed")
        .reduce((sum, item) => {
            const service = services.find((s) => s.name === item.service);
            return sum + Number(service?.price || 0);
        }, 0);

    const saveAppointment = (values: Record<string, string>) => {
        const existing = modal?.item as Appointment | undefined;
        const item: Appointment = {
            id: existing?.id || createId(),
            clientName: values.clientName,
            email: values.email,
            phone: values.phone,
            service: values.service,
            appointmentDate: values.appointmentDate,
            appointmentTime: values.appointmentTime,
            message: values.message,
            status: (values.status || "pending") as Appointment["status"],
            assignedPhysio: values.assignedPhysio || "",
            createdAt: existing?.createdAt || new Date().toISOString(),
        };

        const next = existing
            ? appointments.map((a) => a.id === existing.id ? item : a)
            : [item, ...appointments];

        saveAppointments(next);
        setAppointments(next);
        addActivity(existing ? "Appointment updated" : "Appointment created", `${item.clientName} – ${item.service}`);
        setModal(null);
        toast.success(existing ? "Appointment updated." : "Appointment added.");
    };

    const updateAppointmentStatus = (item: Appointment, status: Appointment["status"]) => {
        const next = appointments.map((a) => a.id === item.id ? { ...a, status } : a);
        saveAppointments(next);
        setAppointments(next);
        addActivity("Appointment status updated", `${item.clientName}: ${status}`);
        toast.success("Appointment status updated.");
    };

    const deleteItem = () => {
        if (!deleteTarget) return;

        if (deleteTarget.kind === "appointment") {
            const next = appointments.filter((a) => a.id !== deleteTarget.id);
            saveAppointments(next);
            setAppointments(next);
        } else if (deleteTarget.kind === "staff") {
            const next = staff.filter((a) => a.id !== deleteTarget.id);
            saveStaff(next);
            setStaff(next);
        } else if (deleteTarget.kind === "service") {
            const next = services.filter((a) => a.id !== deleteTarget.id);
            saveServices(next);
            setServices(next);
        }

        addActivity("Record deleted", `${deleteTarget.kind} record removed`);
        setDeleteTarget(null);
        toast.success("Record deleted.");
    };

    const saveStaffMember = (values: Record<string, string>) => {
        const existing = modal?.item as StaffMember | undefined;
        const item: StaffMember = {
            id: existing?.id || createId(),
            name: values.name,
            email: values.email,
            phone: values.phone,
            specialization: values.specialization,
            status: (values.status || "Active") as StaffMember["status"],
        };

        const next = existing
            ? staff.map((s) => s.id === existing.id ? item : s)
            : [item, ...staff];

        saveStaff(next);
        setStaff(next);
        addActivity(existing ? "Staff updated" : "Staff added", item.name);
        setModal(null);
        toast.success("Staff details saved.");
    };

    const saveService = (values: Record<string, string>) => {
        const existing = modal?.item as AdminService | undefined;
        const item: AdminService = {
            id: existing?.id || createId(),
            name: values.name,
            description: values.description,
            duration: values.duration,
            price: values.price,
            status: (values.status || "Active") as AdminService["status"],
        };

        const next = existing
            ? services.map((s) => s.id === existing.id ? item : s)
            : [item, ...services];

        saveServices(next);
        setServices(next);
        addActivity(existing ? "Service updated" : "Service added", item.name);
        setModal(null);
        toast.success("Service saved.");
    };

    const saveWebsiteCMS = (values: Record<string, string>) => {
        const next = values as unknown as WebsiteCMS;
        saveCMS(next);
        setCms(next);
        addActivity("Website content updated", "CMS settings saved");
        toast.success("Website content saved in demo storage.");
    };

    const saveClinicSettings = (values: Record<string, string>) => {
        const next = values as unknown as ClinicSettings;
        saveSettings(next);
        setSettings(next);
        addActivity("Clinic settings updated", "Clinic information saved");
        toast.success("Settings saved.");
    };

    const createNotification = (values: Record<string, string>) => {
        const selected = clients.find((client) => client.email === values.clientEmail);

        if (!selected) {
            toast.error("Please select a valid client.");
            return;
        }

        const item: AdminNotification = {
            id: createId(),
            clientId: selected.id,
            clientEmail: selected.email,
            clientName: selected.fullName,
            title: values.title,
            message: values.message,
            type: "general",
            read: false,
            createdAt: new Date().toISOString(),
        };

        const next = [item, ...notifications];
        saveNotifications(next);
        setNotifications(next);
        addActivity("Notification sent", `Notification created for ${selected.fullName}`);
        setModal(null);
        toast.success("Notification created for client.");
    };

    const exportCSV = (rows: Record<string, any>[], filename: string) => {
        if (!rows.length) {
            toast.error("No data available to export.");
            return;
        }

        const headers = Object.keys(rows[0]);
        const escape = (value: any) => `"${String(value ?? "").replace(/"/g, '""')}"`;
        const csv = [
            headers.map(escape).join(","),
            ...rows.map((row) => headers.map((header) => escape(row[header])).join(",")),
        ].join("\n");

        const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
        const url = URL.createObjectURL(blob);
        const anchor = document.createElement("a");
        anchor.href = url;
        anchor.download = filename;
        anchor.click();
        URL.revokeObjectURL(url);
        toast.success("CSV exported.");
    };

    const card = "rounded-2xl border border-[var(--nova-border)] bg-[var(--nova-card)] shadow-sm";
    const tableWrap = `${card} overflow-hidden`;
    const tableHead = "bg-[var(--nova-surface)] text-[10px] font-extrabold uppercase tracking-wider text-[var(--nova-muted)]";
    const tableCell = "px-5 py-4 text-sm";

    if (!ready) {
        return (
            <div className="flex min-h-screen items-center justify-center">
                <div className="h-9 w-9 animate-spin rounded-full border-4 border-[#168c77]/20 border-t-[#168c77]" />
            </div>
        );
    }

    if (isLogin) {
        return (
            <div className="flex min-h-screen items-center justify-center bg-[var(--nova-background)] px-4 py-10">
                <div className="w-full max-w-md rounded-[28px] border border-[var(--nova-border)] bg-[var(--nova-card)] p-8 shadow-2xl">
                    <div className="mb-8 text-center">
                        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-[#168c77] text-white shadow-lg shadow-[#168c77]/20">
                            <Activity size={30} />
                        </div>
                        <p className="mt-5 text-xs font-extrabold uppercase tracking-[0.2em] text-[#168c77]">Nova Admin</p>
                        <h1 className="mt-2 text-2xl font-extrabold">Welcome back</h1>
                        <p className="mt-2 text-sm text-[var(--nova-muted)]">Sign in to manage your clinic workspace.</p>
                    </div>

                    <Formik
                        initialValues={{ email: "admin@nova.demo", password: "Nova@123" }}
                        validationSchema={Yup.object({
                            email: Yup.string().email("Enter a valid email").required("Email is required"),
                            password: Yup.string().required("Password is required"),
                        })}
                        onSubmit={handleLogin}
                    >
                        {({ errors, touched }) => (
                            <Form className="space-y-5">
                                <div>
                                    <label className="mb-2 block text-xs font-bold">Email address</label>
                                    <Field name="email" type="email" className={inputClass} />
                                    {touched.email && errors.email && <p className="mt-1 text-xs text-red-500">{errors.email}</p>}
                                </div>
                                <div>
                                    <label className="mb-2 block text-xs font-bold">Password</label>
                                    <Field name="password" type="password" className={inputClass} />
                                    {touched.password && errors.password && <p className="mt-1 text-xs text-red-500">{errors.password}</p>}
                                </div>
                                <PrimaryButton type="submit">
                                    <LockKeyhole size={17} /> Sign in to dashboard
                                </PrimaryButton>
                            </Form>
                        )}
                    </Formik>

                    <div className="mt-6 rounded-xl border border-[#168c77]/20 bg-[#168c77]/5 p-4 text-xs leading-6">
                        <p className="font-extrabold text-[#168c77]">Demo credentials</p>
                        <p>Email: admin@nova.demo</p>
                        <p>Password: Nova@123</p>
                    </div>
                    <Link href="/" className="mt-6 block text-center text-xs font-bold text-[var(--nova-muted)] hover:text-[#168c77]">
                        Back to website
                    </Link>
                </div>
            </div>
        );
    }

    if (!session) {
        return (
            <div className="flex min-h-screen items-center justify-center">
                <p className="text-sm text-[var(--nova-muted)]">Redirecting to admin login...</p>
            </div>
        );
    }

    const activeTitle = navigation.find((item) => item.href === pathname)?.label
        || navigation.find((item) => item.href.endsWith(`/${section}`))?.label
        || "Dashboard";

    const navContent = (
        <>
            <div className="mb-9 flex items-center gap-3 px-2">
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#168c77] text-white">
                    <Activity size={25} />
                </div>
                <div>
                    <p className="text-lg font-black tracking-wide">NOVA</p>
                    <p className="text-[9px] font-bold uppercase tracking-[0.2em] text-[#70ddc4]">Admin Console</p>
                </div>
            </div>

            <p className="mb-3 px-3 text-[10px] font-extrabold uppercase tracking-[0.18em] text-[#829a93]">
                Workspace
            </p>

            <nav className="space-y-1">
                {navigation.map((item) => {
                    const active = item.href === "/admin"
                        ? pathname === "/admin"
                        : pathname.startsWith(item.href);

                    return (
                        <Link
                            key={item.href}
                            href={item.href}
                            onClick={() => setMobileOpen(false)}
                            className={`flex items-center gap-3 rounded-xl px-3.5 py-3 text-[13px] font-semibold transition ${active
                                    ? "bg-[#1b413a] text-[#70ddc4]"
                                    : "text-[#a2b8b2] hover:bg-[#193630] hover:text-white"
                                }`}
                        >
                            <item.icon size={18} />
                            {item.label}
                            {item.label === "Appointments" && counts.pending > 0 && (
                                <span className="ml-auto rounded-full bg-amber-500 px-2 py-0.5 text-[10px] font-extrabold text-white">
                                    {counts.pending}
                                </span>
                            )}
                        </Link>
                    );
                })}
            </nav>

            <div className="mt-auto border-t border-white/10 pt-5">
                <div className="mb-4 flex items-center gap-3 rounded-xl bg-white/5 p-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#1b413a] text-[#70ddc4]">
                        <ShieldCheck size={19} />
                    </div>
                    <div className="min-w-0">
                        <p className="truncate text-xs font-bold text-white">{session.fullName}</p>
                        <p className="text-[10px] text-[#91aaa2]">Administrator</p>
                    </div>
                </div>
                <button onClick={handleLogout} className="flex w-full items-center gap-3 rounded-xl px-3.5 py-3 text-sm font-semibold text-red-300 transition hover:bg-red-500/10">
                    <LogOut size={18} /> Sign out
                </button>
                <Link href="/" className="mt-2 flex items-center gap-3 rounded-xl px-3.5 py-3 text-xs font-semibold text-[#91aaa2] hover:bg-white/5 hover:text-white">
                    <ArrowUpRight size={17} /> Visit website
                </Link>
            </div>
        </>
    );

    return (
        <div className="min-h-screen bg-[var(--nova-background)] text-[var(--nova-foreground)]">
            <aside className="fixed inset-y-0 left-0 z-40 hidden w-[265px] flex-col bg-[#0c211e] px-5 py-7 text-white lg:flex">
                {navContent}
            </aside>

            {mobileOpen && (
                <div className="fixed inset-0 z-[80] lg:hidden">
                    <button onClick={() => setMobileOpen(false)} className="absolute inset-0 bg-black/60" aria-label="Close menu" />
                    <aside className="absolute inset-y-0 left-0 flex w-[285px] flex-col overflow-y-auto bg-[#0c211e] px-5 py-7 text-white shadow-2xl">
                        <div className="mb-5 flex justify-end">
                            <button onClick={() => setMobileOpen(false)} aria-label="Close sidebar"><X /></button>
                        </div>
                        {navContent}
                    </aside>
                </div>
            )}

            <div className="min-h-screen lg:pl-[265px]">
                <header className="sticky top-0 z-30 flex h-[72px] items-center justify-between border-b border-[var(--nova-border)] bg-[var(--nova-card)]/90 px-4 backdrop-blur-xl sm:px-7 lg:px-9">
                    <div className="flex items-center gap-3">
                        <button onClick={() => setMobileOpen(true)} className="rounded-xl border border-[var(--nova-border)] p-2 lg:hidden" aria-label="Open sidebar">
                            <Menu size={20} />
                        </button>
                        <div>
                            <p className="text-sm font-extrabold">{activeTitle}</p>
                            <p className="hidden text-[11px] text-[var(--nova-muted)] sm:block">Nova Physiotherapy & Sports Centre</p>
                        </div>
                    </div>
                    <div className="flex items-center gap-3">
                        <button onClick={toggleTheme} className="flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--nova-border)] bg-[var(--nova-surface)]" title="Toggle theme">
                            {isDark ? <Sun size={18} /> : <Moon size={18} />}
                        </button>
                        <Link href="/admin/notifications" className="relative flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--nova-border)] bg-[var(--nova-surface)]">
                            <Bell size={18} />
                            {notifications.filter((n) => !n.read).length > 0 && (
                                <span className="absolute right-1 top-1 h-2 w-2 rounded-full bg-red-500" />
                            )}
                        </Link>
                        <div className="hidden h-10 w-10 items-center justify-center rounded-full bg-[#dff5ee] text-sm font-black text-[#168c77] sm:flex">
                            NA
                        </div>
                    </div>
                </header>

                <main className="mx-auto w-full max-w-[1500px] p-4 sm:p-7 lg:p-9">
                    {section === "overview" && (
                        <>
                            <PageTitle title="Dashboard Overview" description="Your clinic performance at a glance." />
                            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                                <StatCard title="Total Appointments" value={counts.total} detail="All recorded bookings" icon={CalendarDays} color="bg-sky-500/10 text-sky-500" />
                                <StatCard title="Pending Requests" value={counts.pending} detail="Awaiting confirmation" icon={Clock3} color="bg-amber-500/10 text-amber-500" />
                                <StatCard title="Confirmed" value={counts.confirmed} detail="Scheduled appointments" icon={CalendarCheck} color="bg-emerald-500/10 text-emerald-500" />
                                <StatCard title="Completed Revenue" value={`₹${revenue.toLocaleString("en-IN")}`} detail="Estimated from completed sessions" icon={DollarSign} color="bg-violet-500/10 text-violet-500" />
                            </div>

                            <div className="mt-6 grid gap-6 xl:grid-cols-[1.5fr_1fr]">
                                <div className={`${card} p-5 sm:p-6`}>
                                    <div className="mb-5 flex items-center justify-between">
                                        <div>
                                            <h2 className="font-extrabold">Appointment Activity</h2>
                                            <p className="mt-1 text-xs text-[var(--nova-muted)]">Monthly booking overview</p>
                                        </div>
                                        <span className="rounded-lg bg-[#168c77]/10 px-3 py-1.5 text-xs font-bold text-[#168c77]">Demo analytics</span>
                                    </div>
                                    <div className="h-[270px] w-full">
                                        <ResponsiveContainer width="100%" height="100%">
                                            <AreaChart data={[
                                                { month: "Jan", bookings: 12 }, { month: "Feb", bookings: 18 },
                                                { month: "Mar", bookings: 15 }, { month: "Apr", bookings: 25 },
                                                { month: "May", bookings: 22 }, { month: "Jun", bookings: 31 },
                                            ]}>
                                                <defs>
                                                    <linearGradient id="novaBookings" x1="0" y1="0" x2="0" y2="1">
                                                        <stop offset="0%" stopColor="#168c77" stopOpacity={0.3} />
                                                        <stop offset="100%" stopColor="#168c77" stopOpacity={0} />
                                                    </linearGradient>
                                                </defs>
                                                <CartesianGrid strokeDasharray="3 3" stroke="var(--nova-border)" />
                                                <XAxis dataKey="month" tick={{ fill: "var(--nova-muted)", fontSize: 11 }} />
                                                <YAxis tick={{ fill: "var(--nova-muted)", fontSize: 11 }} />
                                                <Tooltip />
                                                <Area type="monotone" dataKey="bookings" stroke="#168c77" strokeWidth={3} fill="url(#novaBookings)" />
                                            </AreaChart>
                                        </ResponsiveContainer>
                                    </div>
                                </div>

                                <div className={`${card} p-5 sm:p-6`}>
                                    <h2 className="font-extrabold">Appointment Status</h2>
                                    <p className="mt-1 text-xs text-[var(--nova-muted)]">Current booking distribution</p>
                                    <div className="mt-6 space-y-5">
                                        {[
                                            { label: "Pending", count: counts.pending, color: "bg-amber-500" },
                                            { label: "Confirmed", count: counts.confirmed, color: "bg-emerald-500" },
                                            { label: "Completed", count: counts.completed, color: "bg-sky-500" },
                                            { label: "Cancelled", count: appointments.filter(a => a.status === "cancelled").length, color: "bg-red-500" },
                                        ].map((item) => (
                                            <div key={item.label}>
                                                <div className="mb-2 flex justify-between text-xs">
                                                    <span className="font-semibold">{item.label}</span>
                                                    <span className="text-[var(--nova-muted)]">{item.count}</span>
                                                </div>
                                                <div className="h-2 overflow-hidden rounded-full bg-[var(--nova-surface)]">
                                                    <div className={`h-full rounded-full ${item.color}`} style={{ width: `${counts.total ? (item.count / counts.total) * 100 : 0}%` }} />
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                    <div className="mt-8 rounded-xl bg-[#168c77]/5 p-4">
                                        <p className="text-xs font-bold text-[#168c77]">Client accounts</p>
                                        <p className="mt-1 text-2xl font-extrabold">{clients.length}</p>
                                    </div>
                                </div>
                            </div>

                            <div className={`${tableWrap} mt-6`}>
                                <div className="flex flex-wrap items-center justify-between gap-3 p-5">
                                    <div>
                                        <h2 className="font-extrabold">Recent Appointments</h2>
                                        <p className="mt-1 text-xs text-[var(--nova-muted)]">Latest client bookings</p>
                                    </div>
                                    <Link href="/admin/appointments" className="text-xs font-bold text-[#168c77]">View all <ChevronRight className="inline" size={14} /></Link>
                                </div>
                                {appointments.length === 0 ? <EmptyTable text="No appointments received yet." /> : (
                                    <div className="overflow-x-auto">
                                        <table className="w-full text-left">
                                            <thead className={tableHead}><tr><th className={tableCell}>Client</th><th className={tableCell}>Service</th><th className={tableCell}>Date</th><th className={tableCell}>Status</th></tr></thead>
                                            <tbody>
                                                {appointments.slice(0, 5).map((a) => (
                                                    <tr key={a.id} className="border-t border-[var(--nova-border)]">
                                                        <td className={tableCell}><p className="font-bold">{a.clientName}</p><p className="text-xs text-[var(--nova-muted)]">{a.email}</p></td>
                                                        <td className={tableCell}>{a.service}</td>
                                                        <td className={tableCell}>{a.appointmentDate}</td>
                                                        <td className={tableCell}><StatusBadge status={a.status} /></td>
                                                    </tr>
                                                ))}
                                            </tbody>
                                        </table>
                                    </div>
                                )}
                            </div>
                        </>
                    )}

                    {section === "appointments" && (
                        <>
                            <PageTitle
                                title="Appointments"
                                description="Review, schedule and manage client bookings."
                                action={<PrimaryButton onClick={() => setModal({ kind: "appointment" })}><Plus size={17} /> Add appointment</PrimaryButton>}
                            />
                            <div className="mb-5 flex flex-wrap gap-3">
                                <SearchBox value={search} onChange={setSearch} placeholder="Search client, email or service..." />
                                <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} className={`${inputClass} sm:max-w-[190px]`}>
                                    {["All", "pending", "confirmed", "completed", "cancelled"].map(s => <option key={s}>{s}</option>)}
                                </select>
                                <button onClick={() => exportCSV(filteredAppointments as any, "nova-appointments.csv")} className="inline-flex items-center gap-2 rounded-xl border border-[var(--nova-border)] px-4 py-3 text-sm font-bold"><Download size={16} /> Export</button>
                            </div>
                            <div className={tableWrap}>
                                {filteredAppointments.length === 0 ? <EmptyTable text="No matching appointments found." /> : (
                                    <div className="overflow-x-auto">
                                        <table className="w-full min-w-[950px] text-left">
                                            <thead className={tableHead}><tr><th className={tableCell}>Client</th><th className={tableCell}>Service</th><th className={tableCell}>Date & time</th><th className={tableCell}>Physiotherapist</th><th className={tableCell}>Status</th><th className={tableCell}>Actions</th></tr></thead>
                                            <tbody>
                                                {filteredAppointments.map((a) => (
                                                    <tr key={a.id} className="border-t border-[var(--nova-border)]">
                                                        <td className={tableCell}><p className="font-bold">{a.clientName}</p><p className="text-xs text-[var(--nova-muted)]">{a.email}</p><p className="text-xs text-[var(--nova-muted)]">{a.phone}</p></td>
                                                        <td className={tableCell}>{a.service}</td>
                                                        <td className={tableCell}>{a.appointmentDate}<p className="text-xs text-[var(--nova-muted)]">{a.appointmentTime}</p></td>
                                                        <td className={tableCell}>{a.assignedPhysio || "Not assigned"}</td>
                                                        <td className={tableCell}>
                                                            <select value={a.status} onChange={(e) => updateAppointmentStatus(a, e.target.value as Appointment["status"])} className="rounded-lg border border-[var(--nova-border)] bg-[var(--nova-surface)] px-2 py-2 text-xs">
                                                                {["pending", "confirmed", "completed", "cancelled"].map(s => <option key={s}>{s}</option>)}
                                                            </select>
                                                        </td>
                                                        <td className={tableCell}>
                                                            <div className="flex gap-2">
                                                                <button onClick={() => setModal({ kind: "appointment", item: a })} className="rounded-lg p-2 text-[#168c77] hover:bg-[#168c77]/10" title="Edit"><Pencil size={16} /></button>
                                                                <button onClick={() => setDeleteTarget({ kind: "appointment", id: a.id })} className="rounded-lg p-2 text-red-500 hover:bg-red-500/10" title="Delete"><Trash2 size={16} /></button>
                                                            </div>
                                                        </td>
                                                    </tr>
                                                ))}
                                            </tbody>
                                        </table>
                                    </div>
                                )}
                            </div>
                        </>
                    )}

                    {section === "clients" && (
                        <>
                            <PageTitle title="Clients" description="View registered clients and their appointment history." action={<button onClick={() => exportCSV(filteredClients, "nova-clients.csv")} className="inline-flex items-center gap-2 rounded-xl border border-[var(--nova-border)] px-4 py-3 text-sm font-bold"><Download size={16} /> Export clients</button>} />
                            <div className="mb-5"><SearchBox value={search} onChange={setSearch} placeholder="Search client name, email or phone..." /></div>
                            <div className={tableWrap}>
                                {filteredClients.length === 0 ? <EmptyTable text="No client accounts found." /> : (
                                    <div className="overflow-x-auto">
                                        <table className="w-full min-w-[750px] text-left">
                                            <thead className={tableHead}><tr><th className={tableCell}>Client</th><th className={tableCell}>Phone</th><th className={tableCell}>Registered</th><th className={tableCell}>Appointments</th><th className={tableCell}>Action</th></tr></thead>
                                            <tbody>
                                                {filteredClients.map((c) => {
                                                    const total = appointments.filter(a => a.email === c.email).length;
                                                    return (
                                                        <tr key={c.id} className="border-t border-[var(--nova-border)]">
                                                            <td className={tableCell}><p className="font-bold">{c.fullName}</p><p className="text-xs text-[var(--nova-muted)]">{c.email}</p></td>
                                                            <td className={tableCell}>{c.phone}</td>
                                                            <td className={tableCell}>{c.createdAt ? new Date(c.createdAt).toLocaleDateString() : "—"}</td>
                                                            <td className={tableCell}>{total}</td>
                                                            <td className={tableCell}><button onClick={() => setViewClient(c)} className="inline-flex items-center gap-2 rounded-lg bg-[#168c77]/10 px-3 py-2 text-xs font-bold text-[#168c77]"><Eye size={15} /> View</button></td>
                                                        </tr>
                                                    );
                                                })}
                                            </tbody>
                                        </table>
                                    </div>
                                )}
                            </div>
                        </>
                    )}

                    {section === "staff" && (
                        <>
                            <PageTitle title="Staff Management" description="Manage physiotherapists and clinic team members." action={<PrimaryButton onClick={() => setModal({ kind: "staff" })}><Plus size={17} /> Add staff</PrimaryButton>} />
                            <div className="mb-5"><SearchBox value={search} onChange={setSearch} placeholder="Search staff..." /></div>
                            <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
                                {filteredStaff.map((s) => (
                                    <div key={s.id} className={`${card} p-5`}>
                                        <div className="flex items-start justify-between">
                                            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#168c77]/10 text-[#168c77]"><Stethoscope size={22} /></div>
                                            <StatusBadge status={s.status} />
                                        </div>
                                        <h3 className="mt-4 font-extrabold">{s.name}</h3>
                                        <p className="mt-1 text-xs text-[#168c77]">{s.specialization}</p>
                                        <p className="mt-4 flex items-center gap-2 text-xs text-[var(--nova-muted)]"><Mail size={14} /> {s.email}</p>
                                        <p className="mt-2 flex items-center gap-2 text-xs text-[var(--nova-muted)]"><Phone size={14} /> {s.phone}</p>
                                        <div className="mt-5 flex gap-2 border-t border-[var(--nova-border)] pt-4">
                                            <button onClick={() => setModal({ kind: "staff", item: s })} className="flex-1 rounded-lg bg-[#168c77]/10 py-2 text-xs font-bold text-[#168c77]"><Pencil className="mr-1 inline" size={14} /> Edit</button>
                                            <button onClick={() => setDeleteTarget({ kind: "staff", id: s.id })} className="rounded-lg bg-red-500/10 px-3 py-2 text-red-500"><Trash2 size={15} /></button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                            {filteredStaff.length === 0 && <div className={card}><EmptyTable text="No staff members found." /></div>}
                        </>
                    )}

                    {section === "services" && (
                        <>
                            <PageTitle title="Services" description="Manage clinic services, session duration and pricing." action={<PrimaryButton onClick={() => setModal({ kind: "service" })}><Plus size={17} /> Add service</PrimaryButton>} />
                            <div className="mb-5"><SearchBox value={search} onChange={setSearch} placeholder="Search services..." /></div>
                            <div className={tableWrap}>
                                {filteredServices.length === 0 ? <EmptyTable text="No services found." /> : (
                                    <div className="overflow-x-auto">
                                        <table className="w-full min-w-[800px] text-left">
                                            <thead className={tableHead}><tr><th className={tableCell}>Service</th><th className={tableCell}>Duration</th><th className={tableCell}>Price</th><th className={tableCell}>Status</th><th className={tableCell}>Actions</th></tr></thead>
                                            <tbody>
                                                {filteredServices.map((s) => (
                                                    <tr key={s.id} className="border-t border-[var(--nova-border)]">
                                                        <td className={tableCell}><p className="font-bold">{s.name}</p><p className="mt-1 max-w-sm text-xs text-[var(--nova-muted)]">{s.description}</p></td>
                                                        <td className={tableCell}>{s.duration}</td>
                                                        <td className={tableCell}>₹{Number(s.price).toLocaleString("en-IN")}</td>
                                                        <td className={tableCell}><StatusBadge status={s.status} /></td>
                                                        <td className={tableCell}><div className="flex gap-2"><button onClick={() => setModal({ kind: "service", item: s })} className="rounded-lg p-2 text-[#168c77] hover:bg-[#168c77]/10"><Pencil size={16} /></button><button onClick={() => setDeleteTarget({ kind: "service", id: s.id })} className="rounded-lg p-2 text-red-500 hover:bg-red-500/10"><Trash2 size={16} /></button></div></td>
                                                    </tr>
                                                ))}
                                            </tbody>
                                        </table>
                                    </div>
                                )}
                            </div>
                        </>
                    )}

                    {section === "reports" && (
                        <>
                            <PageTitle title="Reports & Analytics" description="Review booking activity and completed-session revenue." action={<button onClick={() => exportCSV(appointments as any, "nova-report.csv")} className="inline-flex items-center gap-2 rounded-xl border border-[var(--nova-border)] px-4 py-3 text-sm font-bold"><Download size={16} /> Export report</button>} />
                            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                                <StatCard title="Total bookings" value={counts.total} detail="All time" icon={CalendarDays} color="bg-sky-500/10 text-sky-500" />
                                <StatCard title="Completed" value={counts.completed} detail="Completed sessions" icon={CheckCircle2} color="bg-emerald-500/10 text-emerald-500" />
                                <StatCard title="Active clients" value={clients.length} detail="Registered accounts" icon={Users} color="bg-violet-500/10 text-violet-500" />
                                <StatCard title="Estimated revenue" value={`₹${revenue.toLocaleString("en-IN")}`} detail="Completed sessions only" icon={TrendingUp} color="bg-amber-500/10 text-amber-500" />
                            </div>
                            <div className={`${card} mt-6 p-5 sm:p-6`}>
                                <h2 className="font-extrabold">Bookings by status</h2>
                                <p className="mt-1 text-xs text-[var(--nova-muted)]">Based on saved appointment records</p>
                                <div className="mt-5 h-[320px]">
                                    <ResponsiveContainer width="100%" height="100%">
                                        <BarChart data={[
                                            { status: "Pending", count: counts.pending },
                                            { status: "Confirmed", count: counts.confirmed },
                                            { status: "Completed", count: counts.completed },
                                            { status: "Cancelled", count: appointments.filter(a => a.status === "cancelled").length },
                                        ]}>
                                            <CartesianGrid strokeDasharray="3 3" stroke="var(--nova-border)" />
                                            <XAxis dataKey="status" tick={{ fill: "var(--nova-muted)", fontSize: 11 }} />
                                            <YAxis allowDecimals={false} tick={{ fill: "var(--nova-muted)", fontSize: 11 }} />
                                            <Tooltip />
                                            <Bar dataKey="count" fill="#168c77" radius={[7, 7, 0, 0]} />
                                        </BarChart>
                                    </ResponsiveContainer>
                                </div>
                            </div>
                            <div className={`${card} mt-6 p-5`}>
                                <h2 className="font-extrabold">Service summary</h2>
                                <div className="mt-4 space-y-4">
                                    {services.map((service) => {
                                        const total = appointments.filter(a => a.service === service.name).length;
                                        return (
                                            <div key={service.id} className="flex items-center justify-between gap-4">
                                                <div><p className="text-sm font-bold">{service.name}</p><p className="text-xs text-[var(--nova-muted)]">{service.duration}</p></div>
                                                <span className="rounded-lg bg-[#168c77]/10 px-3 py-2 text-xs font-extrabold text-[#168c77]">{total} bookings</span>
                                            </div>
                                        );
                                    })}
                                </div>
                            </div>
                        </>
                    )}

                    {section === "cms" && cms && (
                        <>
                            <PageTitle title="Website CMS" description="Manage website copy and clinic contact information." />
                            <div className={`${card} max-w-4xl p-5 sm:p-7`}>
                                <Formik
                                    enableReinitialize
                                    initialValues={cms as unknown as Record<string, string>}
                                    validationSchema={Yup.object({
                                        heroTitle: Yup.string().required("Required"),
                                        heroSubtitle: Yup.string().required("Required"),
                                        aboutTitle: Yup.string().required("Required"),
                                        aboutDescription: Yup.string().required("Required"),
                                        contactEmail: Yup.string().email("Enter a valid email").required("Required"),
                                        contactPhone: Yup.string().required("Required"),
                                        address: Yup.string().required("Required"),
                                    })}
                                    onSubmit={saveWebsiteCMS}
                                >
                                    {({ errors, touched }) => (
                                        <Form className="space-y-5">
                                            <h2 className="border-b border-[var(--nova-border)] pb-3 font-extrabold">Homepage content</h2>
                                            {([
                                                ["heroTitle", "Hero heading", "text"],
                                                ["heroSubtitle", "Hero subtitle", "textarea"],
                                                ["aboutTitle", "About heading", "text"],
                                                ["aboutDescription", "About description", "textarea"],
                                                ["contactEmail", "Contact email", "email"],
                                                ["contactPhone", "Contact phone", "text"],
                                                ["address", "Clinic address", "textarea"],
                                            ] as const).map(([name, label, type]) => (
                                                <div key={name}>
                                                    <label className="mb-2 block text-xs font-bold">{label}</label>
                                                    <Field name={name} as={type === "textarea" ? "textarea" : "input"} type={type === "textarea" ? undefined : type} rows={type === "textarea" ? 3 : undefined} className={inputClass} />
                                                    {touched[name] && errors[name] && <p className="mt-1 text-xs text-red-500">{String(errors[name])}</p>}
                                                </div>
                                            ))}
                                            <div className="rounded-xl bg-amber-500/10 p-4 text-xs leading-6 text-amber-700 dark:text-amber-300">
                                                CMS content is saved in this browser's demo storage. The existing public website components must read these saved values before changes appear publicly.
                                            </div>
                                            <PrimaryButton type="submit"><Save size={16} /> Save website content</PrimaryButton>
                                        </Form>
                                    )}
                                </Formik>
                            </div>
                        </>
                    )}

                    {section === "notifications" && (
                        <>
                            <PageTitle title="Notifications" description="Create and review messages for registered clients." action={<PrimaryButton onClick={() => setModal({ kind: "notification" })}><Plus size={17} /> New notification</PrimaryButton>} />
                            <div className={tableWrap}>
                                {notifications.length === 0 ? <EmptyTable text="No notifications created yet." /> : (
                                    <div className="divide-y divide-[var(--nova-border)]">
                                        {notifications.map((n) => (
                                            <div key={n.id} className="flex flex-wrap items-start justify-between gap-4 p-5">
                                                <div className="flex min-w-0 gap-3">
                                                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#168c77]/10 text-[#168c77]"><Bell size={18} /></div>
                                                    <div className="min-w-0">
                                                        <p className="font-bold">{n.title}</p>
                                                        <p className="mt-1 text-sm text-[var(--nova-muted)]">{n.message}</p>
                                                        <p className="mt-2 text-xs text-[var(--nova-muted)]">To: {n.clientName} ({n.clientEmail}) · {new Date(n.createdAt).toLocaleString()}</p>
                                                    </div>
                                                </div>
                                                <StatusBadge status={n.read ? "completed" : "pending"} />
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </div>
                        </>
                    )}

                    {section === "activity-logs" && (
                        <>
                            <PageTitle title="Activity Logs" description="Track recent changes made in this admin demo." action={<button onClick={() => exportCSV(activities as any, "nova-activity-logs.csv")} className="inline-flex items-center gap-2 rounded-xl border border-[var(--nova-border)] px-4 py-3 text-sm font-bold"><Download size={16} /> Export logs</button>} />
                            <div className={tableWrap}>
                                {activities.length === 0 ? <EmptyTable text="No activity recorded yet." /> : (
                                    <div className="divide-y divide-[var(--nova-border)]">
                                        {activities.map((a) => (
                                            <div key={a.id} className="flex gap-4 p-5">
                                                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#168c77]/10 text-[#168c77]"><Activity size={18} /></div>
                                                <div className="min-w-0 flex-1">
                                                    <p className="text-sm font-bold">{a.action}</p>
                                                    <p className="mt-1 text-xs text-[var(--nova-muted)]">{a.description}</p>
                                                    <p className="mt-2 text-[10px] text-[var(--nova-muted)]">{new Date(a.createdAt).toLocaleString()}</p>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </div>
                        </>
                    )}

                    {section === "settings" && settings && (
                        <>
                            <PageTitle title="Clinic Settings" description="Update clinic information and booking preferences." />
                            <div className={`${card} max-w-4xl p-5 sm:p-7`}>
                                <Formik
                                    enableReinitialize
                                    initialValues={settings as unknown as Record<string, string>}
                                    validationSchema={Yup.object({
                                        clinicName: Yup.string().required("Required"),
                                        email: Yup.string().email("Enter a valid email").required("Required"),
                                        phone: Yup.string().required("Required"),
                                        address: Yup.string().required("Required"),
                                        currency: Yup.string().required("Required"),
                                        appointmentNotice: Yup.string().required("Required"),
                                    })}
                                    onSubmit={saveClinicSettings}
                                >
                                    {() => (
                                        <Form className="space-y-5">
                                            {([
                                                ["clinicName", "Clinic name", "text"],
                                                ["email", "Clinic email", "email"],
                                                ["phone", "Phone number", "text"],
                                                ["address", "Address", "textarea"],
                                                ["currency", "Currency", "select"],
                                                ["appointmentNotice", "Appointment notice", "textarea"],
                                            ] as const).map(([name, label, type]) => (
                                                <div key={name}>
                                                    <label className="mb-2 block text-xs font-bold">{label}</label>
                                                    {type === "select" ? (
                                                        <Field as="select" name={name} className={inputClass}><option value="INR">INR – Indian Rupee</option><option value="USD">USD – US Dollar</option><option value="KES">KES – Kenyan Shilling</option></Field>
                                                    ) : (
                                                        <Field name={name} as={type === "textarea" ? "textarea" : "input"} type={type === "textarea" ? undefined : type} rows={type === "textarea" ? 3 : undefined} className={inputClass} />
                                                    )}
                                                </div>
                                            ))}
                                            <PrimaryButton type="submit"><Save size={16} /> Save settings</PrimaryButton>
                                        </Form>
                                    )}
                                </Formik>
                            </div>
                        </>
                    )}

                    {section === "profile" && (
                        <>
                            <PageTitle title="Admin Profile" description="Your administrator account details." />
                            <div className={`${card} max-w-2xl p-6 sm:p-8`}>
                                <div className="flex items-center gap-4 border-b border-[var(--nova-border)] pb-6">
                                    <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#168c77] text-xl font-black text-white">NA</div>
                                    <div><h2 className="text-lg font-extrabold">{session.fullName}</h2><p className="text-sm text-[var(--nova-muted)]">Clinic Administrator</p><span className="mt-2 inline-flex rounded-full bg-emerald-500/10 px-3 py-1 text-[10px] font-bold text-emerald-600">Demo account active</span></div>
                                </div>
                                <div className="mt-6 space-y-4">
                                    <div><p className="text-xs text-[var(--nova-muted)]">Email address</p><p className="mt-1 font-bold">{session.email}</p></div>
                                    <div><p className="text-xs text-[var(--nova-muted)]">Login time</p><p className="mt-1 font-bold">{new Date(session.loggedInAt).toLocaleString()}</p></div>
                                    <div><p className="text-xs text-[var(--nova-muted)]">Account type</p><p className="mt-1 font-bold">Local demo administrator</p></div>
                                </div>
                                <div className="mt-7 rounded-xl bg-amber-500/10 p-4 text-xs leading-6 text-amber-700 dark:text-amber-300">
                                    This is a frontend-only demonstration account. Authentication and data are stored in the browser and are not secure for production use.
                                </div>
                                <button onClick={handleLogout} className="mt-6 inline-flex items-center gap-2 rounded-xl bg-red-500 px-5 py-3 text-sm font-bold text-white"><LogOut size={16} /> Sign out</button>
                            </div>
                        </>
                    )}
                </main>
            </div>

            {modal?.kind === "appointment" && (
                <AdminModal
                    title={modal.item ? "Edit appointment" : "Add appointment"}
                    onClose={() => setModal(null)}
                    onSubmit={saveAppointment}
                    initialValues={{
                        clientName: modal.item?.clientName || "",
                        email: modal.item?.email || "",
                        phone: modal.item?.phone || "",
                        service: modal.item?.service || "",
                        appointmentDate: modal.item?.appointmentDate || "",
                        appointmentTime: modal.item?.appointmentTime || "",
                        assignedPhysio: modal.item?.assignedPhysio || "",
                        status: modal.item?.status || "pending",
                        message: modal.item?.message || "",
                    }}
                    validationSchema={Yup.object({
                        clientName: Yup.string().required("Client name is required"),
                        email: Yup.string().email("Enter a valid email").required("Email is required"),
                        phone: Yup.string().required("Phone is required"),
                        service: Yup.string().required("Select a service"),
                        appointmentDate: Yup.string().required("Select a date"),
                        appointmentTime: Yup.string().required("Select a time"),
                        status: Yup.string().required("Select a status"),
                    })}
                    fields={[
                        { name: "clientName", label: "Client name" },
                        { name: "email", label: "Email", type: "email" },
                        { name: "phone", label: "Phone", type: "tel" },
                        { name: "service", label: "Service", type: "select", options: services.map(s => s.name) },
                        { name: "appointmentDate", label: "Appointment date", type: "date" },
                        { name: "appointmentTime", label: "Appointment time", type: "time" },
                        { name: "assignedPhysio", label: "Assigned physiotherapist", type: "select", options: ["", ...staff.map(s => s.name)] },
                        { name: "status", label: "Status", type: "select", options: ["pending", "confirmed", "completed", "cancelled"] },
                        { name: "message", label: "Notes", type: "textarea" },
                    ]}
                />
            )}

            {modal?.kind === "staff" && (
                <AdminModal
                    title={modal.item ? "Edit staff member" : "Add staff member"}
                    onClose={() => setModal(null)}
                    onSubmit={saveStaffMember}
                    initialValues={{
                        name: modal.item?.name || "",
                        email: modal.item?.email || "",
                        phone: modal.item?.phone || "",
                        specialization: modal.item?.specialization || "",
                        status: modal.item?.status || "Active",
                    }}
                    validationSchema={Yup.object({
                        name: Yup.string().required("Name is required"),
                        email: Yup.string().email("Enter a valid email").required("Email is required"),
                        phone: Yup.string().required("Phone is required"),
                        specialization: Yup.string().required("Specialization is required"),
                        status: Yup.string().required("Status is required"),
                    })}
                    fields={[
                        { name: "name", label: "Full name" },
                        { name: "email", label: "Email", type: "email" },
                        { name: "phone", label: "Phone", type: "tel" },
                        { name: "specialization", label: "Specialization" },
                        { name: "status", label: "Status", type: "select", options: ["Active", "Inactive"] },
                    ]}
                />
            )}

            {modal?.kind === "service" && (
                <AdminModal
                    title={modal.item ? "Edit service" : "Add service"}
                    onClose={() => setModal(null)}
                    onSubmit={saveService}
                    initialValues={{
                        name: modal.item?.name || "",
                        description: modal.item?.description || "",
                        duration: modal.item?.duration || "",
                        price: modal.item?.price || "",
                        status: modal.item?.status || "Active",
                    }}
                    validationSchema={Yup.object({
                        name: Yup.string().required("Service name is required"),
                        description: Yup.string().required("Description is required"),
                        duration: Yup.string().required("Duration is required"),
                        price: Yup.number().typeError("Enter a valid price").min(0).required("Price is required"),
                        status: Yup.string().required("Status is required"),
                    })}
                    fields={[
                        { name: "name", label: "Service name" },
                        { name: "description", label: "Description", type: "textarea" },
                        { name: "duration", label: "Session duration", placeholder: "45 minutes" },
                        { name: "price", label: "Price (INR)", type: "number" },
                        { name: "status", label: "Status", type: "select", options: ["Active", "Inactive"] },
                    ]}
                />
            )}

            {modal?.kind === "notification" && (
                <AdminModal
                    title="Create client notification"
                    onClose={() => setModal(null)}
                    onSubmit={createNotification}
                    initialValues={{ clientEmail: "", title: "", message: "" }}
                    validationSchema={Yup.object({
                        clientEmail: Yup.string().email("Enter a valid email").required("Select a client"),
                        title: Yup.string().required("Title is required"),
                        message: Yup.string().required("Message is required"),
                    })}
                    fields={[
                        { name: "clientEmail", label: "Client email", type: "select", options: clients.map(c => c.email) },
                        { name: "title", label: "Notification title" },
                        { name: "message", label: "Message", type: "textarea" },
                    ]}
                />
            )}

            {deleteTarget && (
                <ConfirmDialog
                    title="Delete this record?"
                    description="This action will permanently remove this item from the current browser's demo data."
                    onCancel={() => setDeleteTarget(null)}
                    onConfirm={deleteItem}
                />
            )}

            {viewClient && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm">
                    <div className="w-full max-w-lg rounded-3xl border border-[var(--nova-border)] bg-[var(--nova-card)] p-6 shadow-2xl">
                        <div className="flex items-center justify-between">
                            <h2 className="text-xl font-extrabold">Client profile</h2>
                            <button onClick={() => setViewClient(null)} aria-label="Close"><X /></button>
                        </div>
                        <div className="mt-6 flex items-center gap-4">
                            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#168c77]/10 text-xl font-black text-[#168c77]">{String(viewClient.fullName || "C").slice(0, 1).toUpperCase()}</div>
                            <div><p className="font-extrabold">{viewClient.fullName}</p><p className="text-xs text-[var(--nova-muted)]">{viewClient.email}</p></div>
                        </div>
                        <div className="mt-6 grid grid-cols-2 gap-4">
                            <div className="rounded-xl bg-[var(--nova-surface)] p-4"><p className="text-xs text-[var(--nova-muted)]">Phone</p><p className="mt-1 text-sm font-bold">{viewClient.phone || "—"}</p></div>
                            <div className="rounded-xl bg-[var(--nova-surface)] p-4"><p className="text-xs text-[var(--nova-muted)]">Appointments</p><p className="mt-1 text-sm font-bold">{appointments.filter(a => a.email === viewClient.email).length}</p></div>
                        </div>
                        <h3 className="mt-6 font-extrabold">Appointment history</h3>
                        <div className="mt-3 max-h-56 space-y-2 overflow-y-auto">
                            {appointments.filter(a => a.email === viewClient.email).map(a => (
                                <div key={a.id} className="flex items-center justify-between gap-3 rounded-xl border border-[var(--nova-border)] p-3">
                                    <div><p className="text-sm font-bold">{a.service}</p><p className="text-xs text-[var(--nova-muted)]">{a.appointmentDate} · {a.appointmentTime}</p></div>
                                    <StatusBadge status={a.status} />
                                </div>
                            ))}
                            {appointments.filter(a => a.email === viewClient.email).length === 0 && <p className="text-sm text-[var(--nova-muted)]">No appointments yet.</p>}
                        </div>
                        <button onClick={() => setViewClient(null)} className="mt-6 w-full rounded-xl border border-[var(--nova-border)] px-4 py-3 text-sm font-bold">Close</button>
                    </div>
                </div>
            )}
        </div>
    );
}
