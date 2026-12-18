import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { ChevronRight, MapPin, Shield } from "lucide-react";
import { HeroCity, LotRow, SearchField } from "@/components/chrome";
import { MapArt } from "@/components/map-scene";
import { lots, useParking } from "@/lib/parking";

export const Route = createFileRoute("/usuario/")({
  component: Home,
});

function Home() {
  const query = useParking((s) => s.query);
  const nav = useNavigate();
  const q = query.trim().toLowerCase();
  const list = lots.filter((lot) => {
    if (!q) return true;
    return lot.name.toLowerCase().includes(q) || lot.address.toLowerCase().includes(q);
  });

  return (
    <div>
      <header className="relative overflow-hidden bg-sky px-6 pb-36 pt-7 text-center">
        <p className="text-sm font-extrabold">Hola, Pristia!</p>
        <h1 className="mx-auto mt-3 max-w-xs text-3xl font-extrabold leading-tight tracking-tight">
          ¿Necesitás un lugar para estacionar?
        </h1>
        <HeroCity />
      </header>

      <div className="relative z-10 -mt-16 px-4">
        <div className="overflow-hidden rounded-3xl bg-card float">
          <div className="p-3 pb-0">
            <button
              type="button"
              onClick={() => void nav({ to: "/usuario/mapa" })}
              className="flex w-full items-center gap-3 rounded-2xl bg-cobalt px-4 py-3 text-left text-card"
            >
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-card/15">
                <Shield className="h-5 w-5" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-sm font-extrabold leading-tight">
                  Estacionamiento asegurado por solo $5
                </span>
                <span className="mt-0.5 block text-xs font-medium text-card/80">
                  Hasta $10 en vouchers para la zona
                </span>
              </span>
              <ChevronRight className="h-5 w-5 shrink-0" />
            </button>
          </div>
          <button
            type="button"
            onClick={() => void nav({ to: "/usuario/mapa" })}
            className="relative mt-3 block h-36 w-full overflow-hidden"
            aria-label="Abrir el mapa"
          >
            <MapArt className="h-full w-full" />
            <Pin left="28%" top="58%" />
            <Pin left="46%" top="42%" hot />
            <span className="price-badge absolute left-[58%] top-[46%]">$5</span>
            <Pin left="70%" top="34%" />
          </button>
          <div className="p-3">
            <SearchField placeholder="Buscar zona o barrio" />
          </div>
        </div>
      </div>

      <section className="px-5 pb-6 pt-6">
        <h2 className="text-lg font-extrabold">Lugares cercanos</h2>
        <div className="mt-1 divide-y divide-line">
          {list.length === 0 ? (
            <p className="py-8 text-center text-sm font-semibold text-muted">
              No hay lugares con ese filtro.
            </p>
          ) : (
            list.map((lot) => <LotRow key={lot.id} lot={lot} />)
          )}
        </div>
      </section>
    </div>
  );
}

function Pin({ left, top, hot }: { left: string; top: string; hot?: boolean }) {
  return (
    <span className="absolute -translate-x-1/2 -translate-y-full" style={{ left, top }}>
      <span className={hot ? "marker marker-on" : "marker"}>
        <MapPin className="h-3.5 w-3.5" fill="currentColor" />
      </span>
    </span>
  );
}
