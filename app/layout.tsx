import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ParkFlow - Reserva de Estacionamiento",
  description: "Encontrá, reservá y pagá tu lugar de estacionamiento fácilmente",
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
