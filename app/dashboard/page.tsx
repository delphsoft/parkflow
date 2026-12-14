"use client";

import { useState } from "react";
import Link from "next/link";

const mockVehicles = [
  { plate: "AA 123 BB", entry: "08:15", duration: "4h 22m", amount: 2800, status: "adentro" },
  { plate: "AC 456 CD", entry: "09:40", duration: "2h 57m", amount: 1800, status: "adentro" },
  { plate: "AE 789 EF", entry: "10:05", duration: "2h 32m", amount: 1600, status: "adentro" },
  { plate: "AG 012 GH", entry: "11:20", duration: "1h 17m", amount: 900, status: "adentro" },
];

const mockReservations = [
  { plate: "AH 345 IJ", zone: "Cubierta A", spot: "A-12", time: "Hoy 18:00 - 22:00", status: "activa" },
  { plate: "AI 678 KL", zone: "Descubierta", spot: "D-07", time: "Hoy 19:30 - 21:30", status: "activa" },
  { plate: "AJ 901 MN", zone: "Cubierta B", spot: "B-03", time: "Mañana 08:00 - 12:00", status: "activa" },
];

export default function DashboardPage() {
  const [selectedVehicle, setSelectedVehicle] = useState(mockVehicles[0]);
  const [paymentMethod, setPaymentMethod] = useState<"qr" | "cash" | null>(null);
  const [qrGenerated, setQrGenerated] = useState(false);

  const handleGenerateQR = () => {
    setPaymentMethod("qr");
    setQrGenerated(true);
  };

  const handleCash = () => {
    setPaymentMethod("cash");
    setQrGenerated(false);
  };

  return (
    <div className="flex min-h-screen bg-slate-950">
      {/* Sidebar */}
      <aside className="hidden w-64 flex-col border-r border-slate-800 bg-slate-900 p-6 lg:flex">
        <div className="mb-8 flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-500">
            <span className="text-sm font-bold text-slate-950">P</span>
          </div>
          <span className="text-lg font-semibold">ParkFlow</span>
        </div>
        <nav className="space-y-1">
          <Link href="/dashboard" className="flex items-center gap-3 rounded-lg bg-emerald-500/10 px-3 py-2 text-sm font-medium text-emerald-400">
            <span>📊</span> Dashboard
          </Link>
          <Link href="/reserva" className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm text-slate-400 hover:bg-slate-800 hover:text-white">
            <span>🅿️</span> Reservas
          </Link>
          <div className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm text-slate-400">
            <span>🚗</span> Vehículos
          </div>
          <div className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm text-slate-400">
            <span>💰</span> Reportes
          </div>
        </nav>
        <div className="mt-auto pt-8">
          <Link href="/" className="text-xs text-slate-500 hover:text-slate-300">
            ← Volver al sitio
          </Link>
        </div>
      </aside>

      {/* Main */}
      <main className="flex-1 p-6 lg:p-8">
        <div className="mb-6 flex items-center justify-between">
          <h1 className="text-2xl font-bold">Panel de Operador</h1>
          <div className="text-sm text-slate-400">Estacionamiento Central · Córdoba</div>
        </div>

        {/* Stats */}
        <div className="mb-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-xl border border-slate-800 bg-slate-900 p-5">
            <p className="text-sm text-slate-400">Adentro ahora</p>
            <p className="mt-1 text-3xl font-bold">47</p>
            <p className="mt-1 text-xs text-emerald-400">+3 en la última hora</p>
          </div>
          <div className="rounded-xl border border-slate-800 bg-slate-900 p-5">
            <p className="text-sm text-slate-400">Recaudado hoy</p>
            <p className="mt-1 text-3xl font-bold">$184.500</p>
            <p className="mt-1 text-xs text-slate-500">Efectivo + QR</p>
          </div>
          <div className="rounded-xl border border-slate-800 bg-slate-900 p-5">
            <p className="text-sm text-slate-400">Reservas activas</p>
            <p className="mt-1 text-3xl font-bold">12</p>
            <p className="mt-1 text-xs text-emerald-400">3 llegan en las próximas 2h</p>
          </div>
          <div className="rounded-xl border border-slate-800 bg-slate-900 p-5">
            <p className="text-sm text-slate-400">Ocupación</p>
            <p className="mt-1 text-3xl font-bold">68%</p>
            <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-slate-800">
              <div className="h-full w-[68%] rounded-full bg-emerald-500" />
            </div>
          </div>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          {/* Payment Panel */}
          <div className="lg:col-span-1">
            <div className="rounded-xl border border-slate-800 bg-slate-900 p-6">
              <h2 className="mb-4 text-lg font-semibold">Pago en salida</h2>
              <div className="mb-4">
                <label className="mb-1 block text-xs text-slate-400">Patente</label>
                <select
                  value={selectedVehicle.plate}
                  onChange={(e) => {
                    const v = mockVehicles.find((x) => x.plate === e.target.value);
                    if (v) setSelectedVehicle(v);
                    setQrGenerated(false);
                    setPaymentMethod(null);
                  }}
                  className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm"
                >
                  {mockVehicles.map((v) => (
                    <option key={v.plate} value={v.plate}>
                      {v.plate}
                    </option>
                  ))}
                </select>
              </div>
              <div className="mb-6 rounded-lg bg-slate-950 p-4">
                <div className="flex justify-between text-sm">
                  <span className="text-slate-400">Tiempo</span>
                  <span>{selectedVehicle.duration}</span>
                </div>
                <div className="mt-2 flex justify-between text-lg font-semibold">
                  <span>Total</span>
                  <span className="text-emerald-400">${selectedVehicle.amount.toLocaleString("es-AR")}</span>
                </div>
              </div>

              <div className="space-y-3">
                <button
                  onClick={handleGenerateQR}
                  className="w-full rounded-lg bg-emerald-500 py-2.5 text-sm font-medium text-slate-950 hover:bg-emerald-400 transition"
                >
                  Generar QR Mercado Pago
                </button>
                <button
                  onClick={handleCash}
                  className="w-full rounded-lg border border-slate-700 py-2.5 text-sm font-medium hover:bg-slate-800 transition"
                >
                  Confirmar pago en efectivo
                </button>
              </div>

              {qrGenerated && (
                <div className="mt-4 rounded-lg border border-emerald-500/30 bg-emerald-500/5 p-4 text-center">
                  <div className="mx-auto mb-2 flex h-32 w-32 items-center justify-center rounded-lg bg-white">
                    <div className="text-xs text-slate-950">QR MP</div>
                  </div>
                  <p className="text-sm text-emerald-400">QR generado · Esperando pago</p>
                  <p className="mt-1 text-xs text-slate-500">Expira en 5 minutos</p>
                </div>
              )}

              {paymentMethod === "cash" && (
                <div className="mt-4 rounded-lg border border-emerald-500/30 bg-emerald-500/5 p-4 text-center text-sm text-emerald-400">
                  ✓ Pago en efectivo confirmado
                </div>
              )}
            </div>
          </div>

          {/* Reservations + Vehicles */}
          <div className="lg:col-span-2 space-y-6">
            {/* Active Reservations */}
            <div className="rounded-xl border border-slate-800 bg-slate-900 p-6">
              <div className="mb-4 flex items-center justify-between">
                <h2 className="text-lg font-semibold">Reservas activas</h2>
                <Link href="/reserva" className="text-xs text-emerald-400 hover:underline">
                  Ver pantalla conductor →
                </Link>
              </div>
              <div className="space-y-3">
                {mockReservations.map((r) => (
                  <div key={r.plate} className="flex items-center justify-between rounded-lg border border-slate-800 bg-slate-950 px-4 py-3">
                    <div>
                      <div className="font-medium">{r.plate}</div>
                      <div className="text-xs text-slate-400">
                        {r.zone} · Plaza {r.spot}
                      </div>
                    </div>
                    <div className="text-right text-xs">
                      <div className="text-slate-300">{r.time}</div>
                      <div className="mt-0.5 text-emerald-400">{r.status}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Vehicles Inside */}
            <div className="rounded-xl border border-slate-800 bg-slate-900 p-6">
              <h2 className="mb-4 text-lg font-semibold">Vehículos adentro</h2>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-slate-800 text-left text-slate-400">
                      <th className="pb-2 font-medium">Patente</th>
                      <th className="pb-2 font-medium">Entrada</th>
                      <th className="pb-2 font-medium">Duración</th>
                      <th className="pb-2 font-medium text-right">Monto</th>
                    </tr>
                  </thead>
                  <tbody>
                    {mockVehicles.map((v) => (
                      <tr key={v.plate} className="border-b border-slate-800/50">
                        <td className="py-3 font-medium">{v.plate}</td>
                        <td className="py-3 text-slate-400">{v.entry}</td>
                        <td className="py-3 text-slate-400">{v.duration}</td>
                        <td className="py-3 text-right">${v.amount.toLocaleString("es-AR")}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
