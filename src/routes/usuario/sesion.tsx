import { useEffect, useState } from "react";
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { ChevronRight, CircleDollarSign, Search, Shield } from "lucide-react";
import { HeroCity } from "@/components/chrome";
import { cameraById, useAnpr } from "@/lib/anpr";
import { lotById, useParking } from "@/lib/parking";

export const Route = createFileRoute("/usuario/sesion")({
  component: Sesion,
});

const vehicles = [
  { plate: "AA 123 BB", time: "4h 22m", amount: 18, spot: "B2" },
  { plate: "AC 456 CD", time: "2h 57m", amount: 12, spot: "B3" },
  { plate: "AE 789 EF", time: "1h 17m", amount: 8, spot: "A1" },
  { plate: "AG 012 GH", time: "0h 42m", amount: 5, spot: "C4" },
];

function Sesion() {
  const panel = useParking((s) => s.panel);
  const setPanel = useParking((s) => s.setPanel);
  const booking = useParking((s) => s.booking);

  const headline =
    panel === "operador"
      ? "¿Quién está adentro ahora?"
      : booking
        ? `Plaza ${booking.spot} en curso`
        : "Todavía no hay un auto";

  return (
    <div>
      <header className="relative overflow-hidden bg-sky px-5 pb-28 pt-6">
        <div className="relative z-10 flex items-center justify-between gap-3">
          <p className="text-sm font-extrabold">{panel === "operador" ? "Panel" : "Hola, Pristia!"}</p>
          <div className="flex shrink-0 rounded-full bg-card p-1 text-xs font-extrabold float">
            <button
              type="button"
              onClick={() => setPanel("sesion")}
              className={`rounded-full px-3 py-2 ${panel === "sesion" ? "bg-ink text-card" : "text-muted"}`}
            >
              Mía
            </button>
            <button
              type="button"
              onClick={() => setPanel("operador")}
              className={`rounded-full px-3 py-2 ${panel === "operador" ? "bg-ink text-card" : "text-muted"}`}
            >
              Panel
            </button>
          </div>
        </div>
        <h1 className="relative z-10 mt-3 max-w-xs text-3xl font-extrabold leading-tight tracking-tight">
          {headline}
        </h1>
        <HeroCity />
      </header>
      {panel === "operador" ? <Dash /> : <Mine />}
    </div>
  );
}

function Dash() {
  const [pay, setPay] = useState<string | null>(null);
  const [picked, setPicked] = useState(vehicles[0].plate);
  const [query, setQuery] = useState("");
  const car = vehicles.find((v) => v.plate === picked) ?? vehicles[0];
  const q = query.trim();
  const list = vehicles.filter((v) => !q || v.plate.includes(q));

  return (
    <>
      <div className="relative z-10 -mt-14 px-4">
        <div className="overflow-hidden rounded-3xl bg-card float">
          <div className="p-3 pb-0">
            <div className="flex items-center gap-3 rounded-2xl bg-cobalt px-4 py-3 text-card">
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-card/15">
                <Shield className="h-5 w-5" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-sm font-extrabold leading-tight">Cobrado hoy $184</span>
                <span className="mt-0.5 block text-xs font-medium text-card/80">
                  Efectivo y QR · City Center
                </span>
              </span>
              <ChevronRight className="h-5 w-5 shrink-0" />
            </div>
          </div>

          <div className="grid grid-cols-3 gap-2 px-3 pt-3">
            <Stat label="Adentro" value="47" />
            <Stat label="Reservas" value="12" />
            <Stat label="Ocupación" value="68%" />
          </div>

          <div className="px-3 pt-3">
            <p className="text-xs font-bold text-muted">
              Pago en salida · {car.spot} · {car.time}
            </p>
            <div className="mt-1 flex items-end justify-between gap-3">
              <p className="font-extrabold">{car.plate}</p>
              <p className="text-2xl font-extrabold">${car.amount}.0</p>
            </div>
            <div className="mt-3 grid grid-cols-2 gap-2">
              <button type="button" className="ghost-btn h-12 text-xs" onClick={() => setPay("cash")}>
                Efectivo
              </button>
              <button type="button" className="lime-btn h-12 text-xs" onClick={() => setPay("qr")}>
                <CircleDollarSign className="h-4 w-4" />
                QR ${car.amount}
              </button>
            </div>
            {pay === "qr" ? (
              <p className="mt-3 rounded-2xl bg-paper px-3 py-3 text-center text-sm font-bold text-cobalt">
                QR listo · esperando pago
              </p>
            ) : null}
            {pay === "cash" ? (
              <p className="mt-3 rounded-2xl bg-paper px-3 py-3 text-center text-sm font-bold text-go">
                Efectivo confirmado
              </p>
            ) : null}
          </div>

          <div className="p-3">
            <label className="search-field">
              <input
                value={query}
                onChange={(e) => {
                  const next = e.target.value.toUpperCase();
                  setQuery(next);
                  const hit = vehicles.find((v) => v.plate.includes(next.trim()));
                  if (hit) {
                    setPicked(hit.plate);
                    setPay(null);
                  }
                }}
                placeholder="Buscar patente"
                className="w-full bg-transparent text-sm font-semibold text-ink outline-none placeholder:font-medium placeholder:text-muted"
              />
              <Search className="h-5 w-5 shrink-0 text-muted" strokeWidth={2.2} />
            </label>
          </div>
        </div>
      </div>

      <section className="px-5 pb-6 pt-6">
        <h2 className="text-lg font-extrabold">Vehículos adentro</h2>
        <div className="mt-1 divide-y divide-line">
          {list.length === 0 ? (
            <p className="py-8 text-center text-sm font-semibold text-muted">Ninguna patente coincide.</p>
          ) : (
            list.map((v) => (
              <button
                key={v.plate}
                type="button"
                onClick={() => {
                  setPicked(v.plate);
                  setPay(null);
                }}
                className="flex w-full items-start gap-3 py-3 text-left"
              >
                <span
                  className={`grid h-14 w-14 shrink-0 place-items-center rounded-xl text-xs font-extrabold ${
                    picked === v.plate ? "bg-lime text-ink" : "bg-paper text-ink"
                  }`}
                >
                  {v.spot}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block font-extrabold leading-tight">{v.plate}</span>
                  <span className="mt-0.5 block text-xs font-medium text-muted">{v.time} · Bloque B</span>
                  <span className="mt-2 flex items-center gap-3 text-xs font-semibold text-muted">
                    <span className="inline-flex items-center gap-1.5">
                      <span className="quiet-bar" />
                      Adentro
                    </span>
                    <span className="ml-auto text-sm font-extrabold text-ink">${v.amount}</span>
                  </span>
                </span>
              </button>
            ))
          )}
        </div>
      </section>
    </>
  );
}

function Mine() {
  const booking = useParking((s) => s.booking);
  const clear = useParking((s) => s.clearBooking);
  const nav = useNavigate();
  const now = useNow();

  if (!booking) {
    return (
      <div className="relative z-10 -mt-14 px-4">
        <div className="overflow-hidden rounded-3xl bg-card float">
          <div className="p-3 pb-0">
            <div className="flex items-center gap-3 rounded-2xl bg-cobalt px-4 py-3 text-card">
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-card/15">
                <Shield className="h-5 w-5" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-sm font-extrabold leading-tight">Sin sesión activa</span>
                <span className="mt-0.5 block text-xs font-medium text-card/80">
                  Elegí una plaza y quedás asegurado
                </span>
              </span>
            </div>
          </div>
          <div className="p-3">
            <LastRead />
            <button type="button" className="lime-btn h-12 w-full text-sm" onClick={() => void nav({ to: "/usuario/mapa" })}>
              Buscar lugar
            </button>
          </div>
        </div>
      </div>
    );
  }

  const lot = lotById(booking.lotId);
  const mins = Math.max(1, Math.floor((now - booking.startedAt) / 60000));
  const accrued = Math.max(booking.hourly, (booking.hourly * mins) / 60);
  return (
    <div className="relative z-10 -mt-14 px-4">
      <div className="overflow-hidden rounded-3xl bg-card float">
        <div className="p-3 pb-0">
          <div className="flex items-center gap-3 rounded-2xl bg-cobalt px-4 py-3 text-card">
            <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-lime text-sm font-extrabold text-ink">
              {booking.spot}
            </span>
            <span className="min-w-0 flex-1">
              <span className="block text-sm font-extrabold leading-tight">{lot.name}</span>
              <span className="mt-0.5 block text-xs font-medium text-card/80">{booking.plate}</span>
            </span>
            <ChevronRight className="h-5 w-5 shrink-0" />
          </div>
        </div>
        <div className="grid grid-cols-3 gap-2 px-3 pt-3">
          <Stat label="Tiempo" value={fmt(mins)} />
          <Stat label="Patente" value={booking.plate} />
          <Stat label="Total" value={`$${accrued.toFixed(1)}`} />
        </div>
        <div className="grid grid-cols-2 gap-2 p-3">
          <button type="button" className="ghost-btn h-12 text-xs" onClick={clear}>
            Cerrar
          </button>
          <button type="button" className="lime-btn h-12 text-xs" onClick={() => void nav({ to: "/usuario/mapa" })}>
            <CircleDollarSign className="h-4 w-4" />
            ${accrued.toFixed(1)}
          </button>
        </div>
        <div className="px-3 pb-3">
          <LastRead />
        </div>
      </div>
    </div>
  );
}

function LastRead() {
  const plate = useParking((s) => s.plate);
  const events = useAnpr((s) => s.events);
  const hit = events.find((event) => event.plate === plate.trim());
  if (!hit) return null;
  const cam = cameraById(hit.camera);
  return (
    <p className="mb-3 text-sm font-semibold text-muted">
      Cámara {cam.name} leyó {hit.plate} · {hit.direction === "in" ? "entrada" : "salida"} ·{" "}
      {Math.round(hit.confidence * 100)}%
    </p>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-2xl bg-paper px-2 py-3 text-center">
      <p className="text-xs font-bold text-muted">{label}</p>
      <p className="mt-1 truncate text-sm font-extrabold">{value}</p>
    </div>
  );
}

function useNow() {
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    const t = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(t);
  }, []);
  return now;
}

function fmt(mins: number) {
  const h = Math.floor(mins / 60);
  const m = mins % 60;
  if (h <= 0) return `${m} min`;
  return `${h}h ${m.toString().padStart(2, "0")}m`;
}
