import { createFileRoute } from "@tanstack/react-router";
import { Bell, CircleDollarSign, MapPin } from "lucide-react";

export const Route = createFileRoute("/usuario/avisos")({
  component: Avisos,
});

const notes = [
  {
    icon: MapPin,
    title: "Plaza lista",
    body: "Bloque B, piso 2 tiene 2 lugares libres cerca de la entrada.",
    time: "Ahora",
  },
  {
    icon: CircleDollarSign,
    title: "Voucher de $10",
    body: "Tu estacionamiento asegurado sigue activo hoy.",
    time: "Hace 1 h",
  },
  {
    icon: Bell,
    title: "Sesión por cerrar",
    body: "Si salís del garage, pagá desde la sesión antes de la barrera.",
    time: "Ayer",
  },
];

function Avisos() {
  return (
    <div className="px-5 pb-6 pt-6">
      <h1 className="text-2xl font-extrabold tracking-tight">Avisos</h1>
      <div className="mt-4 space-y-3">
        {notes.map((n) => {
          const Icon = n.icon;
          return (
            <article key={n.title} className="flex gap-3 rounded-3xl bg-card p-4 float">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-paper text-ink">
                <Icon className="h-5 w-5" />
              </span>
              <div>
                <div className="flex items-baseline justify-between gap-3">
                  <h2 className="font-extrabold">{n.title}</h2>
                  <span className="text-xs font-semibold text-muted">{n.time}</span>
                </div>
                <p className="mt-1 text-sm font-medium text-muted">{n.body}</p>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
