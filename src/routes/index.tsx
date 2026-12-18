import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Camera, Network, Smartphone } from "lucide-react";
import { ProductNav } from "@/components/product-nav";

export const Route = createFileRoute("/")({
  component: Landing,
});

const doors = [
  {
    to: "/usuario",
    kicker: "Dash usuario",
    title: "Buscar, reservar y ver tu sesión",
    text: "La app del conductor: mapa, plaza y la patente que leyó la cámara.",
    icon: Smartphone,
  },
  {
    to: "/playa",
    kicker: "Dash playa",
    title: "Cámaras, ocupación y cobro",
    text: "La consola del operador: lectura ANPR, autos adentro y pago de salida.",
    icon: Camera,
  },
  {
    to: "/arquitectura",
    kicker: "Software",
    title: "Cómo se conecta todo",
    text: "Cámara, lector de patentes, sesión, cobro y las dos apps sobre el mismo dato.",
    icon: Network,
  },
] as const;

const steps = [
  { n: "01", title: "La cámara ve el auto", text: "Entrada, salida o pasillo del bloque." },
  { n: "02", title: "ANPR lee la patente", text: "Texto, confianza y hora. Sin tipear." },
  { n: "03", title: "Se abre la sesión", text: "El auto queda adentro, con plaza y tarifa." },
  { n: "04", title: "Cobra al salir", text: "QR o efectivo. La barrera lee la misma patente." },
];

const plans = [
  { name: "Starter", price: "1 playa", text: "Una cámara de entrada y lista de adentro.", hot: false },
  { name: "Pro", price: "4 cámaras", text: "ANPR en entrada y salida, QR y app usuario.", hot: true },
  { name: "Enterprise", price: "Varias playas", text: "Misma arquitectura, más sedes y más barreras.", hot: false },
];

function Landing() {
  return (
    <div className="mx-auto min-h-dvh max-w-3xl bg-card">
      <ProductNav />
      <header className="bg-sky px-5 pb-10 pt-8">
        <p className="text-sm font-extrabold">ParkFlow</p>
        <h1 className="mt-3 max-w-xl text-4xl font-extrabold leading-tight tracking-tight">
          La playa lee la patente. El usuario paga al salir.
        </h1>
        <p className="mt-3 max-w-lg text-sm font-semibold text-ink/80">
          Un solo sistema: cámaras ANPR, sesión del auto, cobro en QR o efectivo, dash del operador y dash del conductor.
        </p>
        <div className="mt-6 flex flex-wrap gap-2">
          <Link to="/usuario" className="lime-btn h-12 px-4 text-sm">
            Dash usuario
            <ArrowRight className="h-4 w-4" />
          </Link>
          <Link to="/playa" className="ghost-btn h-12 bg-card px-4 text-sm">
            Dash playa
          </Link>
        </div>
      </header>

      <section className="grid gap-3 px-5 py-6">
        {doors.map((door) => {
          const Icon = door.icon;
          return (
            <Link key={door.to} to={door.to} className="rounded-3xl bg-card p-4 float">
              <span className="grid h-11 w-11 place-items-center rounded-2xl bg-lime text-ink">
                <Icon className="h-5 w-5" />
              </span>
              <p className="mt-3 text-xs font-extrabold uppercase tracking-wide text-go">{door.kicker}</p>
              <p className="mt-1 text-xl font-extrabold leading-tight">{door.title}</p>
              <p className="mt-1 text-sm font-medium text-muted">{door.text}</p>
            </Link>
          );
        })}
      </section>

      <section className="px-5 pb-6">
        <h2 className="text-lg font-extrabold">De la cámara al cobro</h2>
        <ol className="mt-3 grid gap-3">
          {steps.map((step) => (
            <li key={step.n} className="flex gap-3 rounded-3xl bg-paper p-4">
              <span className="text-sm font-extrabold text-cobalt">{step.n}</span>
              <span>
                <span className="block font-extrabold">{step.title}</span>
                <span className="mt-0.5 block text-sm font-medium text-muted">{step.text}</span>
              </span>
            </li>
          ))}
        </ol>
      </section>

      <section className="px-5 pb-10">
        <h2 className="text-lg font-extrabold">Para la playa</h2>
        <div className="mt-3 grid gap-3">
          {plans.map((plan) => (
            <article key={plan.name} className={`rounded-3xl p-4 ${plan.hot ? "bg-ink text-card" : "bg-paper"}`}>
              <p className="text-xs font-extrabold uppercase tracking-wide text-go">{plan.name}</p>
              <p className="mt-1 text-2xl font-extrabold">{plan.price}</p>
              <p className={`mt-1 text-sm font-medium ${plan.hot ? "text-card/75" : "text-muted"}`}>{plan.text}</p>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
