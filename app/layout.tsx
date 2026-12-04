import type { Metadata } from "next";
import Script from "next/script";
import "./globals.css";

export const metadata: Metadata = {
  title: "ZINSOU Godson | Technicien Réseaux & Sécurité Informatique",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html className="dark" lang="fr" suppressHydrationWarning>
      <head>
        <Script id="theme-initialization" strategy="beforeInteractive">
          {`const savedTheme = localStorage.getItem("theme"); document.documentElement.classList.toggle("dark", savedTheme !== "light");`}
        </Script>
      </head>
      <body className="bg-background-light dark:bg-background-dark text-slate-900 dark:text-slate-100 font-sans min-h-screen selection:bg-primary selection:text-white overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
