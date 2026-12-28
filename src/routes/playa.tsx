import { useEffect, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { Camera, Radio } from "lucide-react";
import { ProductNav } from "@/components/product-nav";
import { cameraById, cameras, dueFor, useAnpr } from "@/lib/anpr";

export const Route = createFileRoute("/playa")({
  component: Playa,
});

function Playa() {
  const active = useAnpr((s) => s.activeCamera);
  const setCamera = useAnpr((s) => s.setCamera);
  const live = useAnpr((s) => s.live);
  const setLive = useAnpr((s) => s.setLive);
  const read = useAnpr((s) => s.read);
  const events = useAnpr((s) => s.events);
  const inside = useAnpr((s) => s.inside);
  const settle = useAnpr((s) => s.settle);
  const [picked, setPicked] = useState(inside[0]?.plate ?? "");
  const [pay, setPay] = useState<"qr" | "cash" | null>(null);
  const now = useNow();

  useEffect(() => {
    if (!live) return;
    const timer = setInterval(() => read(), 3500);
    return () => clearInterval(timer);
  }, [live, read]);

  const cam = cameraById(active);
  const shot = events.find((event) => event.camera === active) ?? events[0];
  const stay = inside.find((car) => car.plate === picked) ?? inside[0];
  const due = stay ? dueFor(stay, now) : null;

  return (
    <div className="mx-auto min-h-dvh max-w-3xl bg-card pb-10">
      <ProductNav />
      <header className="px-5 pb-2 pt-6">
        <p className="text-sm font-extrabold text-go">Dash playa</p>
        <h1 className="text-3xl font-extrabold tracking-tight">City Center Garage</h1>
        <p className="mt-1 text-sm font-semibold text-muted">4 cámaras · ANPR en la barrera · {inside.length} adentro</p>
      </header>

      <div className="grid grid-cols-2 gap-2 px-5">
        {cameras.map((camera) => (
          <button
            key={camera.id}
            type="button"
            onClick={() => setCamera(camera.id)}
            className={`rounded-2xl px-3 py-3 text-left ${active === camera.id ? "bg-ink text-card" : "bg-paper text-ink"}`}
          >
            <Camera className="h-4 w-4" />
            <span className="mt-2 block text-sm font-extrabold">{camera.name}</span>
            <span className={`mt-0.5 block text-xs font-semibold ${active === camera.id ? "text-card/70" : "text-muted"}`}>
              {camera.lane}
            </span>
          </button>
        ))}
      </div>

      <div className="px-5 pt-4">
        <div className="relative aspect-video overflow-hidden rounded-3xl bg-deck">
          <span className="scan-line" />
          <span className="absolute left-3 top-3 inline-flex items-center gap-1 rounded-full bg-alert px-2 py-1 text-xs font-extrabold text-card">
            <Radio className="h-3 w-3" />
            {live ? "EN VIVO" : "LISTA"}
          </span>
          <div className="absolute inset-0 grid place-items-center px-4">
            {shot ? <Plate plate={shot.plate} /> : <p className="font-extrabold text-card">Sin lectura</p>}
          </div>
          <p className="absolute bottom-3 left-3 right-3 text-xs font-bold text-card">
            {cam.name}
            {shot ? ` · ${shot.direction === "in" ? "entrada" : "salida"} · ${Math.round(shot.confidence * 100)}%` : ""}
          </p>
        </div>
        <div className="mt-3 grid grid-cols-2 gap-2">
          <button type="button" className="ghost-btn h-12 text-xs" onClick={() => setLive(!live)}>
            {live ? "Pausar cámaras" : "Cámaras en vivo"}
          </button>
          <button
            type="button"
            className="lime-btn h-12 text-xs"
            onClick={() => read(active)}
          >
            Leer patente
          </button>
        </div>
        <Link to="/instalacion" className="mt-3 inline-flex text-sm font-extrabold">
          Cómo se instala esta cámara →
        </Link>
      </div>

      {stay && due ? (
        <section className="px-5 pt-5">
          <div className="rounded-3xl bg-card p-4 float">
            <p className="text-xs font-bold text-muted">Pago en salida · plaza {stay.spot}</p>
            <div className="mt-1 flex items-end justify-between gap-3">
              <p className="font-extrabold">{stay.plate}</p>
              <p className="text-2xl font-extrabold">${due.amount.toFixed(1)}</p>
            </div>
            <p className="text-xs font-semibold text-muted">{fmt(due.mins)} · leyó {cameraById(stay.camera).name}</p>
            <div className="mt-3 grid grid-cols-2 gap-2">
              <button
                type="button"
                className="ghost-btn h-12 text-xs"
                onClick={() => {
                  settle(stay.plate);
                  setPay("cash");
                  setPicked("");
                }}
              >
                Efectivo
              </button>
              <button
                type="button"
                className="lime-btn h-12 text-xs"
                onClick={() => {
                  settle(stay.plate);
                  setPay("qr");
                  setPicked("");
                }}
              >
                QR ${due.amount.toFixed(0)}
              </button>
            </div>
            {pay === "qr" ? <p className="mt-3 text-center text-sm font-bold text-cobalt">QR listo · barrera a la espera</p> : null}
            {pay === "cash" ? <p className="mt-3 text-center text-sm font-bold text-go">Efectivo confirmado · salida libre</p> : null}
          </div>
        </section>
      ) : (
        <p className="px-5 pt-5 text-sm font-semibold text-muted">No hay autos adentro.</p>
      )}

      <section className="px-5 pt-6">
        <h2 className="text-lg font-extrabold">Adentro</h2>
        <div className="mt-1 divide-y divide-line">
          {inside.map((car) => {
            const bill = dueFor(car, now);
            return (
              <button
                key={car.plate}
                type="button"
                onClick={() => {
                  setPicked(car.plate);
                  setPay(null);
                }}
                className="flex w-full items-center justify-between gap-3 py-3 text-left"
              >
                <span>
                  <span className="block font-extrabold">{car.plate}</span>
                  <span className="text-xs font-semibold text-muted">
                    {car.spot} · {cameraById(car.camera).name}
                  </span>
                </span>
                <span className="font-extrabold">${bill.amount.toFixed(0)}</span>
              </button>
            );
          })}
        </div>
      </section>

      <section className="px-5 pt-4">
        <h2 className="text-lg font-extrabold">Lecturas</h2>
        <ul className="mt-2 space-y-2">
          {events.slice(0, 6).map((event) => (
            <li key={event.id} className="flex items-center justify-between gap-3 rounded-2xl bg-paper px-3 py-3">
              <span>
                <span className="block font-extrabold">{event.plate}</span>
                <span className="text-xs font-semibold text-muted">
                  {cameraById(event.camera).name} · {event.direction === "in" ? "entrada" : "salida"}
                </span>
              </span>
              <span className="text-sm font-extrabold text-go">{Math.round(event.confidence * 100)}%</span>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}

function Plate({ plate }: { plate: string }) {
  return (
    <span className="plate text-2xl">
      <i>AR</i>
      {plate}
    </span>
  );
}

function useNow() {
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    const timer = setInterval(() => setNow(Date.now()), 30000);
    return () => clearInterval(timer);
  }, []);
  return now;
}

function fmt(mins: number) {
  const h = Math.floor(mins / 60);
  const m = mins % 60;
  if (h <= 0) return `${m} min`;
  return `${h}h ${m.toString().padStart(2, "0")}m`;
}
