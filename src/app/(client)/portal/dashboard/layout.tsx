
import ClientDashboardShell from "@/components/client/dashboard-shell";

export default function ClientDashboardLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return <ClientDashboardShell>{children}</ClientDashboardShell>;
}
