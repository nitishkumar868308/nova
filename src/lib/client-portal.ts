
import {
    getStorageItem,
    setStorageItem,
} from "@/lib/storage/local-storage";

import { getClientSession } from "@/lib/client-auth";

import type {
    CancellationRequest,
    ClientNotification,
} from "@/types/client";

import type { Appointment } from "@/types/appointment";

const APPOINTMENTS_KEY = "nova_appointments";
const CANCELLATIONS_KEY = "nova_cancellation_requests";
const NOTIFICATIONS_KEY = "nova_client_notifications";

export function getClientAppointments(): Appointment[] {
    const session = getClientSession();

    if (!session) return [];

    const appointments = getStorageItem<Appointment[]>(
        APPOINTMENTS_KEY,
        []
    );

    return appointments
        .filter(
            (appointment) =>
                appointment.email.toLowerCase() === session.email.toLowerCase()
        )
        .sort(
            (a, b) =>
                new Date(`${b.appointmentDate}T00:00:00`).getTime() -
                new Date(`${a.appointmentDate}T00:00:00`).getTime()
        );
}

export function getClientCancellationRequests(): CancellationRequest[] {
    const session = getClientSession();

    if (!session) return [];

    return getStorageItem<CancellationRequest[]>(
        CANCELLATIONS_KEY,
        []
    ).filter((request) => request.clientId === session.clientId);
}

export function createCancellationRequest(
    appointmentId: string,
    reason: string
): CancellationRequest | null {
    const session = getClientSession();

    if (!session) return null;

    const appointments = getClientAppointments();

    const appointment = appointments.find(
        (item) => item.id === appointmentId
    );

    if (!appointment) return null;

    if (
        appointment.status === "cancelled" ||
        appointment.status === "completed"
    ) {
        return null;
    }

    const requests = getStorageItem<CancellationRequest[]>(
        CANCELLATIONS_KEY,
        []
    );

    const alreadyRequested = requests.some(
        (request) =>
            request.appointmentId === appointmentId &&
            request.status === "pending"
    );

    if (alreadyRequested) return null;

    const request: CancellationRequest = {
        id: crypto.randomUUID(),
        appointmentId,
        clientId: session.clientId,
        clientEmail: session.email,
        clientName: session.fullName,
        reason: reason.trim(),
        status: "pending",
        createdAt: new Date().toISOString(),
    };

    setStorageItem(CANCELLATIONS_KEY, [request, ...requests]);

    createClientNotification({
        title: "Cancellation request submitted",
        message: `Your cancellation request for ${appointment.service} has been submitted for review.`,
        type: "cancellation",
    });

    return request;
}

export function getClientNotifications(): ClientNotification[] {
    const session = getClientSession();

    if (!session) return [];

    return getStorageItem<ClientNotification[]>(
        NOTIFICATIONS_KEY,
        []
    )
        .filter(
            (notification) =>
                notification.clientId === session.clientId
        )
        .sort(
            (a, b) =>
                new Date(b.createdAt).getTime() -
                new Date(a.createdAt).getTime()
        );
}

export function createClientNotification(input: {
    title: string;
    message: string;
    type: ClientNotification["type"];
}): ClientNotification | null {
    const session = getClientSession();

    if (!session) return null;

    const notifications = getStorageItem<ClientNotification[]>(
        NOTIFICATIONS_KEY,
        []
    );

    const notification: ClientNotification = {
        id: crypto.randomUUID(),
        clientId: session.clientId,
        clientEmail: session.email,
        title: input.title,
        message: input.message,
        type: input.type,
        read: false,
        createdAt: new Date().toISOString(),
    };

    setStorageItem(NOTIFICATIONS_KEY, [
        notification,
        ...notifications,
    ]);

    return notification;
}

export function markClientNotificationRead(
    notificationId: string
): void {
    const session = getClientSession();

    if (!session) return;

    const notifications = getStorageItem<ClientNotification[]>(
        NOTIFICATIONS_KEY,
        []
    );

    const updated = notifications.map((notification) =>
        notification.id === notificationId &&
            notification.clientId === session.clientId
            ? { ...notification, read: true }
            : notification
    );

    setStorageItem(NOTIFICATIONS_KEY, updated);
}

export function markAllClientNotificationsRead(): void {
    const session = getClientSession();

    if (!session) return;

    const notifications = getStorageItem<ClientNotification[]>(
        NOTIFICATIONS_KEY,
        []
    );

    const updated = notifications.map((notification) =>
        notification.clientId === session.clientId
            ? { ...notification, read: true }
            : notification
    );

    setStorageItem(NOTIFICATIONS_KEY, updated);
}
