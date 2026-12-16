import type { Metadata } from "next";
import type { ReactNode } from "react";
import "@fontsource-variable/manrope";
import "./globals.css";
import { AppUIProvider } from "@/components/providers/AppUIProvider";

export const metadata: Metadata = {
  title: "QuickSettle | Digital Banking Services",
  description: "Explore QuickSettle Prime and banking services for businesses across India.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <AppUIProvider>{children}</AppUIProvider>
      </body>
    </html>
  );
}
