import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ParkFlow - Sistema ANPR para Estacionamientos",
  description: "Control de acceso, pagos y reservas inteligentes para estacionamientos en Argentina",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}
