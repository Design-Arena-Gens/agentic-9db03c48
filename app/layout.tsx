import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "MoneyFlow - Transfert d'argent gratuit",
  description: "Transférez de l'argent gratuitement et instantanément",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr">
      <body className="antialiased bg-gradient-to-br from-blue-50 via-white to-purple-50">
        {children}
      </body>
    </html>
  );
}
