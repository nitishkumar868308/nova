
import { Suspense } from "react";
import AdminPanel from "@/components/admin/admin-panel";

function AdminLoading() {
    return (
        <div className="flex min-h-screen items-center justify-center bg-[#091b1a]">
            <div className="h-10 w-10 animate-spin rounded-full border-4 border-[#294440] border-t-[#70ddc4]" />
        </div>
    );
}

export default function AdminPage() {
    return (
        <Suspense fallback={<AdminLoading />}>
            <AdminPanel />
        </Suspense>
    );
}
