"use client";

import { useState } from "react";
import Link from "next/link";

const mockVehicles = [
  { plate: "AA 123 BB", entry: "08:15", duration: "4h 22m", amount: 2800 },
  { plate: "AC 456 CD", entry: "09:40", duration: "2h 57m", amount: 1800 },
  { plate: "AE 789 EF", entry: "10:05", duration: "2h 32m", amount: 1600 },
  { plate: "AG 012 GH", entry: "11:20", duration: "1h 17m", amount: 900 },
];

const mockReservations = [
  { plate: "AH 345 IJ", zone: "Bloque A", spot: "A-12", time: "Hoy 18:00" },
  { plate: "AI 678 KL", zone: "Bloque B", spot: "B-07", time: "Hoy 19:30" },
];

export default function DashboardPage() {
  const [selected, setSelected] = useState(mockVehicles[0]);
  const [method, setMethod] = useState<"qr" | "cash" | null>(null);

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary-500">
              <span className="text-xs font-bold text-white">P</span>
            </div>
            <span className="font-semibold text-slate-900">ParkFlow</span>
          </div>
          <Link href="/" className="text-sm text-slate-500 hover:text-slate-700">← Inicio</Link>
        </div>
      </header>

      <main className="mx-auto max-w-6xl p-6">
        <h1 className="mb-6 text-2xl font-bold text-slate-900">Panel de Operador</h1>

        {/* Stats */}
        <div className="mb-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { label: "Adentro ahora", value: "47", sub: "+3 última hora" },
            { label: "Recaudado hoy", value: "$184.500", sub: "Efectivo + QR" },
            { label: "Reservas activas", value: "12", sub: "3 próximas 2h" },
            { label: "Ocupación", value: "68%", sub: "" },
          ].map((s) => (
            <div key={s.label} className="rounded-2xl bg-white p-5 shadow-sm">
              <p className="text-sm text-slate-500">{s.label}</p>
              <p className="mt-1 text-2xl font-bold text-slate-900">{s.value}</p>
              {s.sub && <p className="mt-1 text-xs text-slate-400">{s.sub}</p>}
            </div>
          ))}
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          {/* Payment */}
          <div className="rounded-2xl bg-white p-6 shadow-sm">
            <h2 className="mb-4 font-semibold text-slate-900">Pago en salida</h2>
            <select
              value={selected.plate}
              onChange={(e) => {
                const v = mockVehicles.find(x => x.plate === e.target.value);
                if (v) setSelected(v);
                setMethod(null);
              }}
              className="mb-4 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm"
            >
              {mockVehicles.map(v => <option key={v.plate}>{v.plate}</option>)}
            </select>
            <div className="mb-5 rounded-xl bg-slate-50 p-4">
              <div className="flex justify-between text-sm text-slate-500">
                <span>Tiempo</span><span>{selected.duration}</span>
              </div>
              <div className="mt-2 flex justify-between text-lg font-semibold">
                <span>Total</span>
                <span className="text-primary-600">${selected.amount.toLocaleString("es-AR")}</span>
              </div>
            </div>
            <div className="space-y-2.5">
              <button onClick={() => setMethod("qr")} className="w-full rounded-xl bg-primary-500 py-2.5 text-sm font-medium text-white hover:bg-primary-600">
                Generar QR Mercado Pago
              </button>
              <button onClick={() => setMethod("cash")} className="w-full rounded-xl border border-slate-200 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50">
                Confirmar efectivo
              </button>
            </div>
            {method === "qr" && (
              <div className="mt-4 rounded-xl border border-blue-100 bg-blue-50 p-4 text-center text-sm text-primary-700">
                QR generado · Esperando pago
              </div>
            )}
            {method === "cash" && (
              <div className="mt-4 rounded-xl border border-green-100 bg-green-50 p-4 text-center text-sm text-accent-700">
                ✓ Pago en efectivo confirmado
              </div>
            )}
          </div>

          {/* Right column */}
          <div className="lg:col-span-2 space-y-6">
            <div className="rounded-2xl bg-white p-6 shadow-sm">
              <div className="mb-4 flex items-center justify-between">
                <h2 className="font-semibold text-slate-900">Reservas activas</h2>
                <Link href="/reserva" className="text-xs text-primary-600 hover:underline">Ver pantalla →</Link>
              </div>
              <div className="space-y-3">
                {mockReservations.map(r => (
                  <div key={r.plate} className="flex items-center justify-between rounded-xl border border-slate-100 bg-slate-50 px-4 py-3">
                    <div>
                      <div className="font-medium text-slate-900">{r.plate}</div>
                      <div className="text-xs text-slate-500">{r.zone} · {r.spot}</div>
                    </div>
                    <div className="text-xs text-slate-600">{r.time}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-2xl bg-white p-6 shadow-sm">
              <h2 className="mb-4 font-semibold text-slate-900">Vehículos adentro</h2>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="text-left text-slate-500">
                      <th className="pb-2 font-medium">Patente</th>
                      <th className="pb-2 font-medium">Entrada</th>
                      <th className="pb-2 font-medium">Duración</th>
                      <th className="pb-2 font-medium text-right">Monto</th>
                    </tr>
                  </thead>
                  <tbody>
                    {mockVehicles.map(v => (
                      <tr key={v.plate} className="border-t border-slate-100">
                        <td className="py-3 font-medium">{v.plate}</td>
                        <td className="py-3 text-slate-500">{v.entry}</td>
                        <td className="py-3 text-slate-500">{v.duration}</td>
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
