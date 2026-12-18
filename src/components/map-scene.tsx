import { useNavigate } from "@tanstack/react-router";
import { CircleDollarSign, Heart, LocateFixed, MapPin, SlidersHorizontal, Star } from "lucide-react";
import { decorPins, lotById, useParking, useVisibleLots, type SortKey } from "@/lib/parking";
import { SearchField } from "@/components/chrome";

export function MapArt({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 400 680"
      preserveAspectRatio="xMidYMid slice"
      className={className}
      aria-hidden
    >
      <rect width="400" height="680" fill="#e7edf3" />
      <g fill="#f8fafc" stroke="#c5d0dc" strokeWidth="1.4">
        <rect x="16" y="24" width="86" height="58" rx="2" />
        <rect x="116" y="30" width="74" height="52" rx="2" />
        <rect x="204" y="18" width="92" height="66" rx="2" />
        <rect x="310" y="36" width="74" height="48" rx="2" />
        <rect x="18" y="112" width="100" height="78" rx="2" />
        <rect x="132" y="118" width="68" height="64" rx="2" />
        <rect x="214" y="112" width="82" height="78" rx="2" />
        <rect x="310" y="118" width="74" height="66" rx="2" />
        <rect x="14" y="224" width="78" height="70" rx="2" />
        <rect x="108" y="216" width="92" height="84" rx="2" />
        <rect x="216" y="228" width="80" height="64" rx="2" />
        <rect x="310" y="214" width="76" height="86" rx="2" />
        <rect x="22" y="332" width="102" height="78" rx="2" />
        <rect x="140" y="340" width="74" height="66" rx="2" />
        <rect x="230" y="328" width="154" height="84" rx="2" fill="#e5f6ea" />
        <rect x="16" y="448" width="118" height="86" rx="2" />
        <rect x="150" y="456" width="88" height="72" rx="2" />
        <rect x="254" y="444" width="128" height="90" rx="2" />
        <rect x="28" y="568" width="96" height="74" rx="2" />
        <rect x="142" y="574" width="108" height="68" rx="2" />
        <rect x="266" y="564" width="110" height="78" rx="2" />
      </g>
      <g fill="#66758c" fontFamily="Manrope, sans-serif" fontSize="11" fontWeight="700">
        <text x="118" y="16">Pacific Ave</text>
        <text x="8" y="100" transform="rotate(-70 8 100)">Bush St</text>
        <text x="246" y="108">Polk St</text>
        <text x="148" y="206">O'Farrell St</text>
        <text x="92" y="310" transform="rotate(-70 92 310)">Franklin St</text>
        <text x="248" y="318">Civic Center</text>
        <text x="48" y="430">War Memorial</text>
      </g>
    </svg>
  );
}

const sorts: { id: SortKey; label: string }[] = [
  { id: "distance", label: "Distancia" },
  { id: "price", label: "Precio" },
  { id: "rating", label: "Puntaje" },
];

export function MapBody() {
  const list = useVisibleLots();
  const selectedId = useParking((s) => s.selectedId);
  const select = useParking((s) => s.select);
  const lot = lotById(selectedId);
  const shown = list.some((l) => l.id === lot.id) ? lot : list[0];

  return (
    <div className="absolute inset-0 top-[4.6rem]">
      <MapArt className="h-full w-full" />
      {decorPins.map((p) => (
        <span
          key={`${p.x}-${p.y}`}
          className="absolute -translate-x-1/2 -translate-y-full"
          style={{ left: `${p.x}%`, top: `${p.y}%` }}
        >
          <span className="marker">
            <MapPin className="h-3.5 w-3.5" fill="currentColor" />
          </span>
        </span>
      ))}
      {list.map((item) => {
        const on = shown?.id === item.id;
        return (
          <button
            key={item.id}
            type="button"
            onClick={() => select(item.id)}
            className="absolute -translate-x-1/2 -translate-y-full"
            style={{ left: `${item.x}%`, top: `${item.y}%` }}
            aria-label={item.name}
          >
            <span className="mb-1 flex justify-center">
              <span className="price-badge">{item.pin}</span>
            </span>
            <span className={on ? "marker marker-on" : "marker"}>
              <MapPin className="h-3.5 w-3.5" fill="currentColor" />
            </span>
          </button>
        );
      })}
      <div className="absolute inset-x-4 top-3">
        <SearchField placeholder="Buscar zona o barrio" />
      </div>
      <div className="absolute inset-x-4 bottom-[5.6rem] flex flex-col items-center gap-3">
        <div className="flex items-center gap-3">
          <SortFilter />
          <button
            type="button"
            aria-label="Ir al más cercano"
            onClick={() => {
              const nearest = [...list].sort((a, b) => a.kmNum - b.kmNum)[0];
              if (nearest) select(nearest.id);
            }}
            className="grid h-12 w-12 place-items-center rounded-full bg-card text-ink float"
          >
            <LocateFixed className="h-5 w-5" />
          </button>
        </div>
        {shown ? <LotSheet lotId={shown.id} /> : null}
      </div>
    </div>
  );
}

function SortFilter() {
  const sort = useParking((s) => s.sort);
  const setSort = useParking((s) => s.setSort);
  const sortOpen = useParking((s) => s.sortOpen);
  const filterOpen = useParking((s) => s.filterOpen);
  const setSortOpen = useParking((s) => s.setSortOpen);
  const setFilterOpen = useParking((s) => s.setFilterOpen);
  const quietOnly = useParking((s) => s.quietOnly);
  const cheapOnly = useParking((s) => s.cheapOnly);
  const toggleQuiet = useParking((s) => s.toggleQuiet);
  const toggleCheap = useParking((s) => s.toggleCheap);

  return (
    <div className="relative">
      {sortOpen ? (
        <div className="absolute bottom-full left-0 z-10 mb-2 w-40 rounded-2xl bg-card p-1.5 float">
          {sorts.map((opt) => (
            <button
              key={opt.id}
              type="button"
              onClick={() => setSort(opt.id)}
              className={`block w-full rounded-xl px-3 py-2 text-left text-sm font-bold ${
                sort === opt.id ? "bg-paper" : ""
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
      ) : null}
      {filterOpen ? (
        <div className="absolute bottom-full right-0 z-10 mb-2 w-48 rounded-2xl bg-card p-2 float">
          <Toggle on={quietOnly} label="Solo tranquilos" onClick={toggleQuiet} />
          <Toggle on={cheapOnly} label="Hasta $8/h" onClick={toggleCheap} />
        </div>
      ) : null}
      <div className="navy-pill h-12">
        <button
          type="button"
          onClick={() => setSortOpen(!sortOpen)}
          className="flex items-center gap-2 px-4 text-sm"
        >
          <SlidersHorizontal className="h-4 w-4" />
          Orden
        </button>
        <span className="h-5 w-px bg-card/30" />
        <button
          type="button"
          onClick={() => setFilterOpen(!filterOpen)}
          className="flex items-center gap-2 px-4 text-sm"
        >
          <span className="h-2 w-2 rounded-full bg-alert" />
          Filtro
        </button>
      </div>
    </div>
  );
}

function Toggle({ on, label, onClick }: { on: boolean; label: string; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="flex w-full items-center justify-between rounded-xl px-2 py-2 text-sm font-bold"
    >
      {label}
      <span className={`h-5 w-9 rounded-full p-0.5 ${on ? "bg-lime" : "bg-line"}`}>
        <span className={`block h-4 w-4 rounded-full bg-card ${on ? "ml-auto" : ""}`} />
      </span>
    </button>
  );
}

export function LotSheet({ lotId }: { lotId: string }) {
  const lot = lotById(lotId);
  const favs = useParking((s) => s.favs);
  const toggleFav = useParking((s) => s.toggleFav);
  const setRouted = useParking((s) => s.setRouted);
  const routed = useParking((s) => s.routed);
  const nav = useNavigate();
  const on = favs.includes(lot.id);
  return (
    <div className="w-full rounded-3xl bg-card p-3 float">
      <div className="flex gap-3">
        <img src={lot.photo} alt="" className="h-14 w-14 rounded-xl object-cover" />
        <div className="min-w-0 flex-1">
          <div className="flex items-start justify-between gap-2">
            <div>
              <p className="font-extrabold leading-tight">{lot.name}</p>
              <p className="text-xs font-medium text-muted">{lot.address}</p>
            </div>
            <button type="button" aria-label="Guardar" onClick={() => toggleFav(lot.id)}>
              <Heart className={on ? "h-5 w-5 fill-alert text-alert" : "h-5 w-5 text-muted"} />
            </button>
          </div>
          <div className="mt-2 flex items-center gap-3 text-xs font-semibold text-muted">
            <span className="inline-flex items-center gap-1.5">
              <span className="quiet-bar" />
              {lot.vibe}
            </span>
            <span className="inline-flex items-center gap-1">
              <MapPin className="h-3.5 w-3.5" />
              {lot.km}
            </span>
            <span className="ml-auto inline-flex items-center gap-1">
              <Star className="h-3.5 w-3.5 fill-star text-star" />
              <span className="text-ink">{lot.rating}</span>
            </span>
          </div>
        </div>
      </div>
      {routed ? (
        <p className="mt-2 rounded-xl bg-paper px-3 py-2 text-center text-xs font-bold text-go">
          Ruta lista · {lot.km}
        </p>
      ) : null}
      <div className="mt-3 grid grid-cols-2 gap-2">
        <button type="button" className="ghost-btn h-12 text-sm" onClick={() => setRouted(true)}>
          Cómo llegar
        </button>
        <button
          type="button"
          className="lime-btn h-12 text-sm"
          onClick={() => void nav({ to: "/usuario/plaza" })}
        >
          <CircleDollarSign className="h-4 w-4" />
          Desde ${lot.hourly.toFixed(1)}/h
        </button>
      </div>
    </div>
  );
}
