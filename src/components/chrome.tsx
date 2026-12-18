import type { ReactNode } from "react";
import { Link, useNavigate, useRouterState } from "@tanstack/react-router";
import { Bell, Clock, Heart, Home, MapPin, Search, Star, User } from "lucide-react";
import { ProductNav } from "@/components/product-nav";
import { useParking, type Lot } from "@/lib/parking";

const tabs = [
  { to: "/usuario", label: "Inicio", icon: Home },
  { to: "/usuario/sesion", label: "Sesión", icon: Clock },
  { to: "/usuario/mapa", label: "", icon: MapPin, fab: true },
  { to: "/usuario/avisos", label: "Avisos", icon: Bell, dot: true },
  { to: "/usuario/perfil", label: "Perfil", icon: User },
] as const;

export function Shell({ children }: { children: ReactNode }) {
  const path = useRouterState({ select: (s) => s.location.pathname });
  const bare = path.includes("/plaza");
  return (
    <div className="phone relative">
      <ProductNav />
      <div className={bare ? "" : "with-nav"}>{children}</div>
      {bare ? null : <BottomNav path={path} />}
    </div>
  );
}

function BottomNav({ path }: { path: string }) {
  return (
    <nav className="nav-bar" aria-label="Principal">
      {tabs.map((tab) => {
        const active =
          tab.to === "/usuario" ? path === "/usuario" || path === "/usuario/" : path.startsWith(tab.to);
        const Icon = tab.icon;
        if ("fab" in tab && tab.fab) {
          return (
            <Link
              key={tab.to}
              to={tab.to}
              aria-label="Mapa"
              className="flex flex-col items-center"
            >
              <span className="fab">
                <MapPin className="h-6 w-6" fill="currentColor" strokeWidth={2.2} />
              </span>
            </Link>
          );
        }
        return (
          <Link
            key={tab.to}
            to={tab.to}
            className={`flex flex-col items-center gap-1 pt-1 ${active ? "text-go" : "text-ink"}`}
          >
            <span className="relative">
              <Icon className="h-5 w-5" strokeWidth={2.2} />
              {"dot" in tab && tab.dot ? (
                <span className="absolute -right-1 -top-1 h-2 w-2 rounded-full bg-alert" />
              ) : null}
            </span>
            <span className="nav-label">{tab.label}</span>
          </Link>
        );
      })}
    </nav>
  );
}

export function SearchField({ placeholder }: { placeholder: string }) {
  const query = useParking((s) => s.query);
  const setQuery = useParking((s) => s.setQuery);
  return (
    <label className="search-field">
      <input
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder={placeholder}
        className="w-full bg-transparent text-sm font-semibold text-ink outline-none placeholder:font-medium placeholder:text-muted"
      />
      <Search className="h-5 w-5 shrink-0 text-muted" strokeWidth={2.2} />
    </label>
  );
}

export function LotRow({ lot }: { lot: Lot }) {
  const favs = useParking((s) => s.favs);
  const toggleFav = useParking((s) => s.toggleFav);
  const select = useParking((s) => s.select);
  const nav = useNavigate();
  const on = favs.includes(lot.id);
  return (
    <div className="flex items-start gap-3 py-3">
      <button
        type="button"
        onClick={() => {
          select(lot.id);
          void nav({ to: "/usuario/mapa" });
        }}
        className="flex min-w-0 flex-1 items-start gap-3 text-left"
      >
        <img
          src={lot.photo}
          alt={lot.name}
          className="h-14 w-14 shrink-0 rounded-xl object-cover"
        />
        <span className="min-w-0 flex-1">
          <span className="block font-extrabold leading-tight">{lot.name}</span>
          <span className="mt-0.5 block text-xs font-medium text-muted">{lot.address}</span>
          <span className="mt-2 flex items-center gap-3 text-xs font-semibold text-muted">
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
          </span>
        </span>
      </button>
      <button
        type="button"
        aria-label={on ? "Quitar de favoritos" : "Guardar"}
        onClick={() => toggleFav(lot.id)}
        className="grid h-10 w-10 place-items-center"
      >
        <Heart
          className={on ? "h-5 w-5 fill-alert text-alert" : "h-5 w-5 text-muted"}
          strokeWidth={2}
        />
      </button>
    </div>
  );
}

export function HeroCity() {
  return (
    <svg viewBox="0 0 340 190" className="pointer-events-none absolute inset-x-0 bottom-6 h-48 w-full" aria-hidden>
      <g transform="translate(188 128)">
        <polygon points="-150,-6 -20,-78 130,-6 -20,58" fill="#c5ebff" opacity="0.45" />
        <polygon points="-118,-4 -62,-34 -62,28 -118,46" fill="#f7fcff" />
        <polygon points="-62,-34 -8,-62 -8,8 -62,28" fill="#d3eefc" />
        <polygon points="-108,2 -96,2 -96,16 -108,18" fill="#2f6ed6" opacity="0.35" />
        <polygon points="-92,-2 -80,-2 -80,12 -92,14" fill="#2f6ed6" opacity="0.35" />
        <polygon points="-46,-18 -8,-38 -8,-8 -46,6" fill="#8af24a" />
        <polygon points="-8,-38 28,-22 28,6 -8,-8" fill="#6ad428" />
        <polygon points="18,-16 72,-46 72,16 18,38" fill="#ffffff" />
        <polygon points="72,-46 104,-28 104,28 72,16" fill="#b7dff6" />
        <polygon points="36,-28 56,-38 56,-18 36,-10" fill="#2f6ed6" opacity="0.28" />
        <polygon points="58,-36 78,-46 78,-24 58,-16" fill="#2f6ed6" opacity="0.28" />
        <polygon points="-150,18 -40,62 90,28 -70,-8" fill="#9fd9f8" opacity="0.35" />
      </g>
    </svg>
  );
}
