import { createFileRoute } from "@tanstack/react-router";
import { ChevronDown, LayoutList, Map } from "lucide-react";
import { LotRow } from "@/components/chrome";
import { MapBody } from "@/components/map-scene";
import { useParking, useVisibleLots } from "@/lib/parking";

export const Route = createFileRoute("/usuario/mapa")({
  component: Mapa,
});

function Mapa() {
  const mapList = useParking((s) => s.mapList);
  const setMapList = useParking((s) => s.setMapList);
  const list = useVisibleLots();

  return (
    <div className="relative min-h-dvh">
      <header className="relative z-20 flex items-start justify-between bg-card px-5 pb-3 pt-6">
        <div>
          <h1 className="text-2xl font-extrabold tracking-tight">Ubicación</h1>
          <p className="mt-0.5 inline-flex items-center gap-1 text-sm font-semibold text-muted">
            Anytown, USA
            <ChevronDown className="h-4 w-4" />
          </p>
        </div>
        <div className="flex rounded-full border border-line p-1">
          <button
            type="button"
            aria-label="Mapa"
            onClick={() => setMapList(false)}
            className={`grid h-9 w-9 place-items-center rounded-full ${mapList ? "" : "bg-paper"}`}
          >
            <Map className="h-4 w-4" />
          </button>
          <button
            type="button"
            aria-label="Lista"
            onClick={() => setMapList(true)}
            className={`grid h-9 w-9 place-items-center rounded-full ${mapList ? "bg-paper" : ""}`}
          >
            <LayoutList className="h-4 w-4" />
          </button>
        </div>
      </header>
      {mapList ? (
        <div className="px-5">
          {list.map((lot) => (
            <LotRow key={lot.id} lot={lot} />
          ))}
        </div>
      ) : (
        <MapBody />
      )}
    </div>
  );
}
