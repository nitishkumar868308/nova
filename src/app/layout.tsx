
import type { Metadata } from "next";
import "./globals.css";
import AppProviders from "@/components/providers/app-providers";

export const metadata: Metadata = {
  title: {
    default: "Nova Physiotherapy & Sports Centre",
    template: "%s | Nova Physiotherapy",
  },
  description:
    "Professional physiotherapy, sports rehabilitation and recovery services.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <AppProviders>{children}</AppProviders>
      </body>
    </html>
  );
}
