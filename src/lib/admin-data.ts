
import type { Appointment } from "@/types/appointment";

export interface AdminSession {
    email: string;
    fullName: string;
    loggedInAt: string;
}

export interface StaffMember {
    id: string;
    name: string;
    email: string;
    phone: string;
    specialization: string;
    status: "Active" | "Inactive";
}

export interface AdminService {
    id: string;
    name: string;
    description: string;
    duration: string;
    price: string;
    status: "Active" | "Inactive";
}

export interface AdminNotification {
    id: string;
    clientId: string;
    clientEmail: string;
    clientName: string;
    title: string;
    message: string;
    type: "appointment" | "cancellation" | "general";
    read: boolean;
    createdAt: string;
}

export interface ActivityItem {
    id: string;
    action: string;
    description: string;
    createdAt: string;
}

const KEYS = {
    session: "nova_admin_session",
    appointments: "nova_appointments",
    clients: "nova_client_accounts",
    staff: "nova_admin_staff",
    services: "nova_admin_services",
    notifications: "nova_client_notifications",
    activities: "nova_admin_activities",
    cms: "nova_website_cms",
    settings: "nova_admin_settings",
};

function read<T>(key: string, fallback: T): T {
    if (typeof window === "undefined") return fallback;

    try {
        const value = localStorage.getItem(key);
        return value ? (JSON.parse(value) as T) : fallback;
    } catch {
        return fallback;
    }
}

function write<T>(key: string, value: T) {
    if (typeof window === "undefined") return;
    localStorage.setItem(key, JSON.stringify(value));
}

export function createId() {
    return `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
}

export function getAdminSession() {
    return read<AdminSession | null>(KEYS.session, null);
}

export function loginAdmin(email: string, password: string) {
    if (
        email.trim().toLowerCase() !== "admin@nova.demo" ||
        password !== "Nova@123"
    ) {
        return false;
    }

    write<AdminSession>(KEYS.session, {
        email: "admin@nova.demo",
        fullName: "Nova Administrator",
        loggedInAt: new Date().toISOString(),
    });

    return true;
}

export function logoutAdmin() {
    if (typeof window !== "undefined") {
        localStorage.removeItem(KEYS.session);
    }
}

export function getAppointments() {
    return read<Appointment[]>(KEYS.appointments, []);
}

export function saveAppointments(items: Appointment[]) {
    write(KEYS.appointments, items);
}

export function getClients() {
    return read<any[]>(KEYS.clients, []);
}

const defaultStaff: StaffMember[] = [
    {
        id: "staff-1",
        name: "Alex Morgan",
        email: "alex@example.com",
        phone: "0000000000",
        specialization: "Sports Physiotherapy",
        status: "Active",
    },
    {
        id: "staff-2",
        name: "Sarah Williams",
        email: "sarah@example.com",
        phone: "0000000000",
        specialization: "Orthopedic Physiotherapy",
        status: "Active",
    },
    {
        id: "staff-3",
        name: "Daniel Carter",
        email: "daniel@example.com",
        phone: "0000000000",
        specialization: "Rehabilitation",
        status: "Active",
    },
];

export function getStaff() {
    return read<StaffMember[]>(KEYS.staff, defaultStaff);
}

export function saveStaff(items: StaffMember[]) {
    write(KEYS.staff, items);
}

const defaultServices: AdminService[] = [
    {
        id: "service-1",
        name: "Sports Physiotherapy",
        description: "Support for sports-related movement and recovery.",
        duration: "45 minutes",
        price: "1200",
        status: "Active",
    },
    {
        id: "service-2",
        name: "Orthopedic Physiotherapy",
        description: "Movement and mobility support.",
        duration: "45 minutes",
        price: "1000",
        status: "Active",
    },
    {
        id: "service-3",
        name: "Back & Neck Care",
        description: "Guided care for back and neck discomfort.",
        duration: "30 minutes",
        price: "800",
        status: "Active",
    },
    {
        id: "service-4",
        name: "Posture & Mobility",
        description: "Posture and mobility guidance.",
        duration: "30 minutes",
        price: "800",
        status: "Active",
    },
    {
        id: "service-5",
        name: "Rehabilitation",
        description: "Individualised rehabilitation sessions.",
        duration: "45 minutes",
        price: "1200",
        status: "Active",
    },
];

export function getServices() {
    return read<AdminService[]>(KEYS.services, defaultServices);
}

export function saveServices(items: AdminService[]) {
    write(KEYS.services, items);
}

export function getNotifications() {
    return read<AdminNotification[]>(KEYS.notifications, []);
}

export function saveNotifications(items: AdminNotification[]) {
    write(KEYS.notifications, items);
}

export function getActivities() {
    return read<ActivityItem[]>(KEYS.activities, []);
}

export function addActivity(action: string, description: string) {
    const activities = getActivities();

    activities.unshift({
        id: createId(),
        action,
        description,
        createdAt: new Date().toISOString(),
    });

    write(KEYS.activities, activities.slice(0, 200));
}

export interface WebsiteCMS {
    heroTitle: string;
    heroSubtitle: string;
    aboutTitle: string;
    aboutDescription: string;
    contactEmail: string;
    contactPhone: string;
    address: string;
}

const defaultCMS: WebsiteCMS = {
    heroTitle: "Move Better. Feel Stronger. Live Better.",
    heroSubtitle: "Personalised physiotherapy and movement care.",
    aboutTitle: "Your Journey to Better Movement",
    aboutDescription: "Nova supports your movement and rehabilitation journey.",
    contactEmail: "hello@example.com",
    contactPhone: "0000000000",
    address: "Clinic address to be updated",
};

export function getCMS() {
    return read<WebsiteCMS>(KEYS.cms, defaultCMS);
}

export function saveCMS(value: WebsiteCMS) {
    write(KEYS.cms, value);
}

export interface ClinicSettings {
    clinicName: string;
    email: string;
    phone: string;
    address: string;
    currency: string;
    appointmentNotice: string;
}

const defaultSettings: ClinicSettings = {
    clinicName: "Nova Physiotherapy & Sports Centre",
    email: "hello@example.com",
    phone: "0000000000",
    address: "Clinic address to be updated",
    currency: "INR",
    appointmentNotice: "Appointments are subject to clinic confirmation.",
};

export function getSettings() {
    return read<ClinicSettings>(KEYS.settings, defaultSettings);
}

export function saveSettings(value: ClinicSettings) {
    write(KEYS.settings, value);
}
