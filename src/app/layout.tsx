import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import { AuthProvider } from "@/context/auth";
import { VehiclesProvider } from "@/context/vehicles";

export const metadata: Metadata = {
  title: "Gralera Auto | Hire Purchase Car Finance",
  description:
    "Browse cars, calculate your hire purchase payments, and get matched to vehicles that fit your budget with Gralera Auto.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="font-sans antialiased">
        <VehiclesProvider>
        <AuthProvider>
          <div className="flex min-h-screen flex-col">
            <Header />
            <main className="flex-1">{children}</main>
            <Footer />
            <WhatsAppButton />
          </div>
        </AuthProvider>
        </VehiclesProvider>
      </body>
    </html>
  );
}
