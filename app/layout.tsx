import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AllEcomers | Tienda Online",
  description: "Tu tienda online de confianza con los mejores productos",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body className="antialiased">{children}</body>
    </html>
  );
}
