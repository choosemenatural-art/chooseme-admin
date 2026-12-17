import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import { Toaster } from "react-hot-toast";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const playfair = Playfair_Display({ subsets: ["latin"], variable: "--font-playfair", display: "swap" });

export const metadata: Metadata = {
  title: "Choose me natural soap · Admin",
  description: "Choose me natural soap admin panel",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable}`}>
      <body className="font-sans bg-ink-50 text-ink-900 min-h-screen flex flex-col">
        <Toaster
          position="top-right"
          toastOptions={{
            duration: 3000,
            style: { fontFamily: "var(--font-inter)", color: "var(--color-ink-900)", borderRadius: "12px" },
            success: { iconTheme: { primary: "#158a43", secondary: "#fff" } },
            error: { iconTheme: { primary: "#b9573c", secondary: "#fff" } },
          }}
        />
        {children}
      </body>
    </html>
  );
}
