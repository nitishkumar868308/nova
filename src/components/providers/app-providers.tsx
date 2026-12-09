
"use client";

import { ReactNode } from "react";
import { Toaster } from "react-hot-toast";
import { ThemeProvider } from "@/contexts/theme-context";

export default function AppProviders({
    children,
}: {
    children: ReactNode;
}) {
    return (
        <ThemeProvider>
            {children}

            <Toaster
                position="top-right"
                reverseOrder={false}
                gutter={10}
                toastOptions={{
                    duration: 3500,
                    style: {
                        borderRadius: "12px",
                        padding: "14px 16px",
                        fontSize: "14px",
                        fontWeight: 500,
                    },
                    success: {
                        iconTheme: {
                            primary: "#087F75",
                            secondary: "#FFFFFF",
                        },
                    },
                }}
            />
        </ThemeProvider>
    );
}
