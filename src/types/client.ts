
export interface ClientAccount {
    id: string;
    fullName: string;
    email: string;
    phone: string;
    password: string;
    createdAt: string;
    updatedAt?: string;
}

export interface ClientSession {
    clientId: string;
    email: string;
    fullName: string;
    loggedInAt: string;
}

export interface ClientProfile {
    id: string;
    fullName: string;
    email: string;
    phone: string;
    createdAt: string;
}

export interface CancellationRequest {
    id: string;
    appointmentId: string;
    clientId: string;
    clientEmail: string;
    clientName: string;
    reason: string;
    status: "pending" | "approved" | "rejected";
    createdAt: string;
}

export interface ClientNotification {
    id: string;
    clientId: string;
    clientEmail: string;
    title: string;
    message: string;
    type: "appointment" | "cancellation" | "general";
    read: boolean;
    createdAt: string;
}
