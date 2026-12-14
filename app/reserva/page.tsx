"use client";

import { useState } from "react";
import Link from "next/link";

type Spot = {
  id: string;
  zone: string;
  available: boolean;
};

const zones = [
  { id: "cubierta-a", name: "Cubierta A", spots: 20 },
  { id: "cubierta-b", name: "Cubierta B", spots: 15 },
  { id: "descubierta", name: "Descubierta", spots: 40 },
];

function generateSpots(zoneId: string, count: number): Spot[] {
  return Array.from({ length: count }, (_, i) => ({
    id: `${zoneId}-${i + 1}`,
    zone: zoneId,
    available: Math.random() > 0.35,
  }));
}

export default function ReservaPage() {
  const [selectedZone, setSelectedZone] = useState(zones[0].id);
  const [selectedSpot, setSelectedSpot] = useState<string | null>(null);
  const [confirmed, setConfirmed] = useState(false);
  const [plate, setPlate] = useState("");
  const [hours, setHours] = useState(2);

  const currentSpots = generateSpots(selectedZone, zones.find((z) => z.id === selectedZone)?.spots || 20);

  const handleConfirm = () => {
    if (selectedSpot && plate.trim()) {
      setConfirmed(true);
    }
  };

  if (confirmed) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-950 p-4">
        <div className="w-full max-w-md rounded-2xl border border-slate-800 bg-slate-900 p-8 text-center">
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-emerald-500/10 text-3xl">
            ✓
          </div>
          <h2 className="mb-2 text-2xl font-bold">Reserva confirmada</h2>
          <p className="mb-6 text-slate-400">
            Tu lugar está guardado. Mostrá este código al ingresar.
          </p>
          <div className="mb-6 rounded-xl bg-slate-950 p-4 font-mono text-lg tracking-wider">
            PF-{Math.random().toString(36).substring(2, 8).toUpperCase()}
          </div>
          <div className="mb-6 space-y-1 text-sm text-slate-300">
            <p>Patente: <span className="font-medium">{plate.toUpperCase()}</span></p>
            <p>Plaza: <span className="font-medium">{selectedSpot}</span></p>
            <p>Duración: <span className="font-medium">{hours} horas</span></p>
          </div>
          <Link
            href="/"
            className="inline-block rounded-lg bg-emerald-500 px-6 py-2.5 text-sm font-medium text-slate-950 hover:bg-emerald-400"
          >
            Volver al inicio
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen items-start justify-center bg-slate-950 p-4 pt-8">
      <div className="w-full max-w-md">
        {/* Header mobile */}
        <div className="mb-6 flex items-center justify-between">
          <Link href="/" className="text-sm text-slate-400 hover:text-white">
            ← ParkFlow
          </Link>
          <span className="text-xs text-emerald-400">Reservar lugar</span>
        </div>

        <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6">
          <h1 className="mb-1 text-xl font-bold">Guardá tu plaza</h1>
          <p className="mb-6 text-sm text-slate-400">Seleccioná zona y lugar disponible</p>

          {/* Zone selector */}
          <div className="mb-6">
            <label className="mb-2 block text-xs font-medium text-slate-400">Zona</label>
            <div className="grid grid-cols-3 gap-2">
              {zones.map((z) => (
                <button
                  key={z.id}
                  onClick={() => {
                    setSelectedZone(z.id);
                    setSelectedSpot(null);
                  }}
                  className={`rounded-lg border px-3 py-2 text-xs font-medium transition ${
                    selectedZone === z.id
                      ? "border-emerald-500 bg-emerald-500/10 text-emerald-400"
                      : "border-slate-700 text-slate-300 hover:border-slate-600"
                  }`}
                >
                  {z.name}
                </button>
              ))}
            </div>
          </div>

          {/* Spots visual */}
          <div className="mb-6">
            <label className="mb-2 block text-xs font-medium text-slate-400">Plazas disponibles</label>
            <div className="grid grid-cols-5 gap-2">
              {currentSpots.slice(0, 20).map((spot) => (
                <button
                  key={spot.id}
                  disabled={!spot.available}
                  onClick={() => setSelectedSpot(spot.id)}
                  className={`flex h-10 items-center justify-center rounded-md text-[10px] font-medium transition ${
                    !spot.available
                      ? "bg-slate-800 text-slate-600 cursor-not-allowed"
                      : selectedSpot === spot.id
                      ? "bg-emerald-500 text-slate-950"
                      : "bg-slate-800 text-slate-300 hover:bg-slate-700"
                  }`}
                >
                  {spot.id.split("-")[1]}
                </button>
              ))}
            </div>
            <p className="mt-2 text-[11px] text-slate-500">
              Verde = disponible · Gris = ocupada
            </p>
          </div>

          {/* Form */}
          <div className="space-y-4">
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-400">Patente</label>
              <input
                type="text"
                value={plate}
                onChange={(e) => setPlate(e.target.value)}
                placeholder="AA 123 BB"
                className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2.5 text-sm uppercase placeholder:normal-case placeholder:text-slate-600"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-400">Horas</label>
              <select
                value={hours}
                onChange={(e) => setHours(Number(e.target.value))}
                className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2.5 text-sm"
              >
                {[1, 2, 3, 4, 6, 8, 12].map((h) => (
                  <option key={h} value={h}>
                    {h} {h === 1 ? "hora" : "horas"}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Summary */}
          {selectedSpot && (
            <div className="mt-6 rounded-lg bg-slate-950 p-4 text-sm">
              <div className="flex justify-between">
                <span className="text-slate-400">Plaza</span>
                <span className="font-medium">{selectedSpot}</span>
              </div>
              <div className="mt-1 flex justify-between">
                <span className="text-slate-400">Zona</span>
                <span>{zones.find((z) => z.id === selectedZone)?.name}</span>
              </div>
              <div className="mt-1 flex justify-between">
                <span className="text-slate-400">Estimado</span>
                <span className="text-emerald-400">${(hours * 800).toLocaleString("es-AR")}</span>
              </div>
            </div>
          )}

          <button
            onClick={handleConfirm}
            disabled={!selectedSpot || !plate.trim()}
            className="mt-6 w-full rounded-lg bg-emerald-500 py-3 text-sm font-medium text-slate-950 hover:bg-emerald-400 disabled:cursor-not-allowed disabled:opacity-50 transition"
          >
            Confirmar reserva
          </button>
        </div>

        <p className="mt-4 text-center text-[11px] text-slate-600">
          Estilo Parkirun · Reserva tu lugar desde el celular
        </p>
      </div>
    </div>
  );
}
