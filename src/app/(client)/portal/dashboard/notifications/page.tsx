
"use client";

import { useEffect, useState } from "react";
import {
    Bell,
    CheckCheck,
    CalendarDays,
    MessageSquareText,
    Info,
    Inbox,
} from "lucide-react";
import toast from "react-hot-toast";

import type { ClientNotification } from "@/types/client";

import {
    getClientNotifications,
    markClientNotificationRead,
    markAllClientNotificationsRead,
} from "@/lib/client-portal";

const icons = {
    appointment: CalendarDays,
    cancellation: MessageSquareText,
    general: Info,
};

export default function ClientNotificationsPage() {
    const [notifications, setNotifications] = useState<ClientNotification[]>([]);

    const refresh = () => {
        setNotifications(getClientNotifications());
    };

    useEffect(() => {
        refresh();
    }, []);

    const unreadCount = notifications.filter(
        (notification) => !notification.read
    ).length;

    const handleMarkRead = (id: string) => {
        markClientNotificationRead(id);
        refresh();
    };

    const handleMarkAll = () => {
        markAllClientNotificationsRead();
        refresh();
        toast.success("All notifications marked as read.");
    };

    return (
        <div className="space-y-7">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                <div>
                    <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#168c77] dark:text-[#70ddc4]">
                        Stay updated
                    </p>
                    <h1 className="mt-2 text-3xl font-bold tracking-tight">
                        Notifications
                    </h1>
                    <p className="mt-2 text-sm text-[#82948e] dark:text-[#9bb2ad]">
                        Important updates related to your client account.
                    </p>
                </div>

                {unreadCount > 0 && (
                    <button
                        type="button"
                        onClick={handleMarkAll}
                        className="inline-flex h-11 items-center justify-center gap-2 rounded-xl border border-[#dce8e3] px-4 text-sm font-semibold text-[#168c77] transition hover:bg-[#eaf6f1] dark:border-[#36554e] dark:text-[#70ddc4] dark:hover:bg-[#19332f]"
                    >
                        <CheckCheck size={17} />
                        Mark all as read
                    </button>
                )}
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-2xl border border-[#e1ebe6] bg-white p-5 dark:border-[#203c38] dark:bg-[#102724]">
                    <p className="text-sm text-[#82948e] dark:text-[#9bb2ad]">
                        Total notifications
                    </p>
                    <p className="mt-3 text-3xl font-bold">{notifications.length}</p>
                </div>
                <div className="rounded-2xl border border-[#e1ebe6] bg-white p-5 dark:border-[#203c38] dark:bg-[#102724]">
                    <p className="text-sm text-[#82948e] dark:text-[#9bb2ad]">
                        Unread notifications
                    </p>
                    <p className="mt-3 text-3xl font-bold">{unreadCount}</p>
                </div>
            </div>

            <section className="rounded-2xl border border-[#e1ebe6] bg-white p-5 dark:border-[#203c38] dark:bg-[#102724] sm:p-6">
                <div className="mb-5 flex items-center gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#e6f4ef] text-[#168c77] dark:bg-[#173c35] dark:text-[#70ddc4]">
                        <Bell size={21} />
                    </div>
                    <div>
                        <h2 className="font-bold">Your updates</h2>
                        <p className="mt-1 text-xs text-[#82948e] dark:text-[#9bb2ad]">
                            Latest messages and account activity
                        </p>
                    </div>
                </div>

                {notifications.length === 0 ? (
                    <div className="py-14 text-center">
                        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-[#f0f5f2] text-[#82948e] dark:bg-[#19332f] dark:text-[#9bb2ad]">
                            <Inbox size={28} />
                        </div>
                        <h3 className="mt-4 font-bold">You're all caught up</h3>
                        <p className="mt-2 text-sm text-[#82948e] dark:text-[#9bb2ad]">
                            New notifications will appear here.
                        </p>
                    </div>
                ) : (
                    <div className="divide-y divide-[#e8efeb] dark:divide-[#294440]">
                        {notifications.map((notification) => {
                            const Icon = icons[notification.type];

                            return (
                                <div
                                    key={notification.id}
                                    className={`flex gap-4 py-5 ${!notification.read ? "bg-[#f5faf7] dark:bg-[#17332d]/40" : ""
                                        }`}
                                >
                                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#e6f4ef] text-[#168c77] dark:bg-[#173c35] dark:text-[#70ddc4]">
                                        <Icon size={20} />
                                    </div>

                                    <div className="min-w-0 flex-1">
                                        <div className="flex flex-wrap items-center gap-2">
                                            <h3 className="text-sm font-bold">
                                                {notification.title}
                                            </h3>
                                            {!notification.read && (
                                                <span className="h-2 w-2 rounded-full bg-[#168c77]" />
                                            )}
                                        </div>

                                        <p className="mt-1 text-sm leading-6 text-[#718681] dark:text-[#a9c0b8]">
                                            {notification.message}
                                        </p>

                                        <p className="mt-2 text-[11px] text-[#91a39e]">
                                            {new Date(notification.createdAt).toLocaleString(
                                                "en-IN",
                                                {
                                                    day: "numeric",
                                                    month: "short",
                                                    year: "numeric",
                                                    hour: "numeric",
                                                    minute: "2-digit",
                                                }
                                            )}
                                        </p>
                                    </div>

                                    {!notification.read && (
                                        <button
                                            type="button"
                                            onClick={() => handleMarkRead(notification.id)}
                                            className="h-fit shrink-0 rounded-lg px-3 py-2 text-[11px] font-bold text-[#168c77] hover:bg-[#e6f4ef] dark:text-[#70ddc4] dark:hover:bg-[#193c35]"
                                        >
                                            Mark read
                                        </button>
                                    )}
                                </div>
                            );
                        })}
                    </div>
                )}
            </section>
        </div>
    );
}
