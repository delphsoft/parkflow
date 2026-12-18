import { createFileRoute } from "@tanstack/react-router";
import { ChevronRight } from "lucide-react";
import { useParking } from "@/lib/parking";

export const Route = createFileRoute("/usuario/perfil")({
  component: Perfil,
});

function Perfil() {
  const plate = useParking((s) => s.plate);
  const setPlate = useParking((s) => s.setPlate);
  const favs = useParking((s) => s.favs);
  return (
    <div className="px-5 pb-6 pt-6">
      <h1 className="text-2xl font-extrabold tracking-tight">Perfil</h1>
      <div className="mt-5 flex items-center gap-4 rounded-3xl bg-card p-4 float">
        <span className="grid h-16 w-16 place-items-center rounded-2xl bg-lime text-2xl font-extrabold text-ink">
          P
        </span>
        <div>
          <p className="text-xl font-extrabold">Pristia</p>
          <p className="text-sm font-semibold text-muted">Anytown, USA</p>
        </div>
      </div>
      <label className="mt-4 block rounded-3xl bg-card p-4 float">
        <span className="text-xs font-bold text-muted">Patente</span>
        <input
          value={plate}
          onChange={(e) => setPlate(e.target.value.toUpperCase())}
          className="mt-1 w-full bg-transparent text-lg font-extrabold tracking-wide outline-none"
        />
      </label>
      <div className="mt-4 divide-y divide-line rounded-3xl bg-card px-4 float">
        <Row label="Favoritos" value={String(favs.length)} />
        <Row label="Pago" value="QR o efectivo" />
        <Row label="Ciudad" value="Anytown" />
      </div>
    </div>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between py-4">
      <span className="font-extrabold">{label}</span>
      <span className="inline-flex items-center gap-1 text-sm font-semibold text-muted">
        {value}
        <ChevronRight className="h-4 w-4" />
      </span>
    </div>
  );
}
