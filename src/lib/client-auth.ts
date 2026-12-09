
import {
    getStorageItem,
    setStorageItem,
    removeStorageItem,
} from "@/lib/storage/local-storage";

import type {
    ClientAccount,
    ClientSession,
} from "@/types/client";

const ACCOUNTS_KEY = "nova_client_accounts";
const SESSION_KEY = "nova_client_session";

export interface RegisterClientInput {
    fullName: string;
    email: string;
    phone: string;
    password: string;
}

export function getClientAccounts(): ClientAccount[] {
    return getStorageItem<ClientAccount[]>(ACCOUNTS_KEY, []);
}

export function getClientSession(): ClientSession | null {
    return getStorageItem<ClientSession | null>(SESSION_KEY, null);
}

export function registerClient(
    input: RegisterClientInput
): ClientAccount | null {
    const accounts = getClientAccounts();

    const email = input.email.trim().toLowerCase();

    const alreadyExists = accounts.some(
        (account) => account.email.toLowerCase() === email
    );

    if (alreadyExists) return null;

    const account: ClientAccount = {
        id: crypto.randomUUID(),
        fullName: input.fullName.trim(),
        email,
        phone: input.phone.trim(),
        password: input.password,
        createdAt: new Date().toISOString(),
    };

    setStorageItem(ACCOUNTS_KEY, [...accounts, account]);

    return account;
}

export function loginClient(
    email: string,
    password: string
): ClientSession | null {
    const accounts = getClientAccounts();

    const account = accounts.find(
        (item) =>
            item.email.toLowerCase() === email.trim().toLowerCase() &&
            item.password === password
    );

    if (!account) return null;

    const session: ClientSession = {
        clientId: account.id,
        email: account.email,
        fullName: account.fullName,
        loggedInAt: new Date().toISOString(),
    };

    setStorageItem(SESSION_KEY, session);

    return session;
}

export function logoutClient(): void {
    removeStorageItem(SESSION_KEY);
}

export function updateClientProfile(input: {
    fullName: string;
    phone: string;
}): ClientAccount | null {
    const session = getClientSession();

    if (!session) return null;

    const accounts = getClientAccounts();

    const accountIndex = accounts.findIndex(
        (account) => account.id === session.clientId
    );

    if (accountIndex === -1) return null;

    const updatedAccount: ClientAccount = {
        ...accounts[accountIndex],
        fullName: input.fullName.trim(),
        phone: input.phone.trim(),
        updatedAt: new Date().toISOString(),
    };

    const updatedAccounts = [...accounts];
    updatedAccounts[accountIndex] = updatedAccount;

    setStorageItem(ACCOUNTS_KEY, updatedAccounts);

    const updatedSession: ClientSession = {
        ...session,
        fullName: updatedAccount.fullName,
    };

    setStorageItem(SESSION_KEY, updatedSession);

    return updatedAccount;
}

export function getCurrentClientAccount(): ClientAccount | null {
    const session = getClientSession();

    if (!session) return null;

    return (
        getClientAccounts().find(
            (account) => account.id === session.clientId
        ) || null
    );
}
