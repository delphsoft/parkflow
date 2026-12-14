"use client";

import { useState } from "react";
import Link from "next/link";

const zones = [
  { id: "a", name: "Bloque A", spots: 12 },
  { id: "b", name: "Bloque B", spots: 16 },
  { id: "c", name: "Bloque C", spots: 10 },
];

type Spot = { id: string; available: boolean; selected: boolean };

function generateSpots(count: number): Spot[] {
  return Array.from({ length: count }, (_, i) => ({
    id: `${i + 1}`,
    available: Math.random() > 0.4,
    selected: false,
  }));
}

export default function ReservaPage() {
  const [zone, setZone] = useState(zones[1].id);
  const [spots, setSpots] = useState<Spot[]>(generateSpots(16));
  const [selected, setSelected] = useState<string | null>(null);
  const [plate, setPlate] = useState("");
  const [confirmed, setConfirmed] = useState(false);

  const selectSpot = (id: string) => {
    if (!spots.find(s => s.id === id)?.available) return;
    setSelected(id);
  };

  const confirm = () => {
    if (selected && plate.trim()) setConfirmed(true);
  };

  if (confirmed) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-50 p-4">
        <div className="w-full max-w-md rounded-3xl bg-white p-8 text-center shadow-sm">
          <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-green-100 text-3xl text-accent-600">
            ✓
          </div>
          <h2 className="mb-2 text-2xl font-bold text-slate-900">Reserva confirmada</h2>
          <p className="mb-6 text-slate-500">Tu lugar está guardado. Mostrá este código al ingresar.</p>
          <div className="mb-6 rounded-2xl bg-slate-50 py-4 font-mono text-xl tracking-wider text-slate-900">
            PF-{Math.random().toString(36).slice(2, 8).toUpperCase()}
          </div>
          <p className="mb-6 text-sm text-slate-600">
            Patente <span className="font-semibold">{plate.toUpperCase()}</span> · Plaza <span className="font-semibold">{selected}</span>
          </p>
          <Link href="/" className="inline-block rounded-xl bg-primary-500 px-6 py-3 text-sm font-medium text-white hover:bg-primary-600">
            Volver al inicio
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Mobile header */}
      <div className="sticky top-0 z-10 flex items-center justify-between border-b border-slate-200 bg-white px-4 py-3">
        <Link href="/" className="text-sm text-slate-500">←</Link>
        <h1 className="text-base font-semibold text-slate-900">Elegí tu plaza</h1>
        <span className="text-xs text-slate-400">2/3</span>
      </div>

      <div className="mx-auto max-w-md px-4 py-6">
        {/* Zone tabs */}
        <div className="mb-6 flex gap-2 overflow-x-auto pb-1">
          {zones.map((z) => (
            <button
              key={z.id}
              onClick={() => {
                setZone(z.id);
                setSpots(generateSpots(z.spots));
                setSelected(null);
              }}
              className={`whitespace-nowrap rounded-full px-4 py-2 text-sm font-medium transition ${
                zone === z.id
                  ? "bg-primary-500 text-white"
                  : "bg-white text-slate-600 border border-slate-200"
              }`}
            >
              {z.name}
            </button>
          ))}
        </div>

        {/* Visual spots (isometric-inspired grid) */}
        <div className="mb-6 rounded-2xl bg-gradient-to-br from-blue-100 to-blue-50 p-5">
          <div className="mb-3 flex items-center justify-between">
            <span className="text-sm font-medium text-slate-700">Bloque {zone.toUpperCase()}</span>
            <span className="text-xs text-slate-500">
              {spots.filter(s => s.available).length} disponibles
            </span>
          </div>
          <div className="grid grid-cols-4 gap-2.5">
            {spots.map((spot) => (
              <button
                key={spot.id}
                disabled={!spot.available}
                onClick={() => selectSpot(spot.id)}
                className={`flex h-14 items-center justify-center rounded-xl text-xs font-medium transition ${
                  !spot.available
                    ? "bg-slate-200 text-slate-400 cursor-not-allowed"
                    : selected === spot.id
                    ? "bg-accent-500 text-white shadow-sm"
                    : "bg-white text-slate-700 border border-slate-200 hover:border-primary-400"
                }`}
              >
                {spot.id}
              </button>
            ))}
          </div>
        </div>

        {/* Form */}
        <div className="space-y-4 rounded-2xl bg-white p-5 shadow-sm">
          <div>
            <label className="mb-1.5 block text-xs font-medium text-slate-500">Patente</label>
            <input
              type="text"
              value={plate}
              onChange={(e) => setPlate(e.target.value)}
              placeholder="AA 123 BB"
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm uppercase placeholder:normal-case placeholder:text-slate-400 focus:border-primary-500 focus:outline-none"
            />
          </div>

          {selected && (
            <div className="rounded-xl bg-green-50 px-4 py-3 text-sm text-accent-700">
              Plaza <span className="font-semibold">{selected}</span> seleccionada
            </div>
          )}

          <button
            onClick={confirm}
            disabled={!selected || !plate.trim()}
            className="w-full rounded-xl bg-accent-500 py-3.5 text-sm font-semibold text-white hover:bg-accent-600 disabled:opacity-40 disabled:cursor-not-allowed transition"
          >
            Continuar con plaza {selected || ""}
          </button>
        </div>
      </div>
    </div>
  );
}
