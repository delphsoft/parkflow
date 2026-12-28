import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Camera, Radio, Smartphone } from "lucide-react";
import { ProductNav } from "@/components/product-nav";

export const Route = createFileRoute("/")({
  component: Landing,
});

const stats = [
  { value: "4", label: "cámaras por playa" },
  { value: "ANPR", label: "lee la patente" },
  { value: "QR", label: "o efectivo al salir" },
  { value: "1", label: "sesión, dos apps" },
];

const clients = [
  {
    to: "/usuario",
    kicker: "Conductor",
    title: "Encontrá plaza y seguí tu sesión",
    text: "La app del que estaciona. Ve la playa, reserva y sale con el precio ya escrito.",
    points: [
      "Mapa con el precio por hora antes de entrar.",
      "La patente que leyó la cámara, en su teléfono.",
      "Sale sin fila: la barrera ya conoce el auto.",
    ],
    icon: Smartphone,
    dark: false,
    cta: "Abrir el dash",
  },
  {
    to: "/playa",
    kicker: "Operador",
    title: "Cámaras, ocupación y cobro",
    text: "La consola de la playa. La caja deja de anotar y cobra el tiempo real.",
    points: [
      "La cámara abre la sesión. Nadie tipea la patente.",
      "El monto sale de las horas adentro, no de una cuenta a mano.",
      "QR o efectivo en la barrera, con la misma lectura.",
    ],
    icon: Camera,
    dark: true,
    cta: "Abrir la consola",
  },
] as const;

const changes = [
  { before: "El cajero anota la patente", after: "La cámara abre la sesión" },
  { before: "El tiempo se calcula a mano", after: "El monto sale de esa sesión" },
  { before: "El precio aparece en la barrera", after: "Playa y conductor ven el mismo número" },
];

const steps = [
  { n: "01", title: "La cámara ve el auto", text: "Entrada, salida o pasillo del bloque." },
  { n: "02", title: "ANPR lee la patente", text: "Texto, confianza y hora. Sin tipear." },
  { n: "03", title: "Se abre la sesión", text: "El auto queda adentro, con plaza y tarifa." },
  { n: "04", title: "Cobra al salir", text: "La barrera usa la misma lectura." },
];

const plans = [
  {
    name: "Starter",
    price: "1 barrera",
    text: "Una cámara de entrada y la lista de autos adentro. Para probar la caja sin cambiar el turno.",
    hot: false,
  },
  {
    name: "Pro",
    price: "4 cámaras",
    text: "Entrada, salida y bloque, más la app del conductor y el cobro en QR o efectivo.",
    hot: true,
  },
  {
    name: "Enterprise",
    price: "Varias playas",
    text: "La misma sesión y la misma caja en más de una sede.",
    hot: false,
  },
];

function Landing() {
  return (
    <div className="mx-auto min-h-dvh max-w-5xl bg-card">
      <ProductNav />

      <header className="bg-sky px-5 pb-12 pt-8 md:px-10 md:pt-12">
        <div className="grid items-center gap-8 md:grid-cols-2">
          <div>
            <p className="text-sm font-extrabold">ParkFlow · playas</p>
            <h1 className="mt-3 max-w-xl text-4xl font-extrabold leading-tight tracking-tight md:text-5xl">
              La playa lee la patente. El usuario paga al salir.
            </h1>
            <p className="mt-4 max-w-lg text-base font-semibold leading-relaxed">
              Un sistema de cobro para la playa y de claridad para el conductor. La cámara abre la sesión, la caja
              cobra ese monto y el usuario lo ve antes de la barrera.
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
          </div>

          <div className="overflow-hidden rounded-3xl bg-card float">
            <div className="relative aspect-video bg-deck">
              <span className="scan-line" />
              <span className="absolute left-3 top-3 inline-flex items-center gap-1 rounded-full bg-alert px-2 py-1 text-xs font-extrabold text-card">
                <Radio className="h-3 w-3" />
                EN VIVO
              </span>
              <div className="absolute inset-0 grid place-items-center px-4">
                <span className="plate text-xl md:text-2xl">
                  <i>AR</i>
                  AA 123 BB
                </span>
              </div>
              <p className="absolute bottom-3 left-3 text-xs font-bold text-card">Entrada norte · 97%</p>
            </div>
            <div className="flex items-end justify-between gap-3 px-4 py-4">
              <div>
                <p className="text-xs font-extrabold uppercase tracking-wide text-go">Sesión abierta</p>
                <p className="mt-1 font-extrabold">City Center Garage · B4</p>
                <p className="text-sm font-semibold text-muted">La misma patente en la salida</p>
              </div>
              <p className="text-3xl font-extrabold">$5</p>
            </div>
          </div>
        </div>
      </header>

      <section className="grid grid-cols-2 border-b border-line md:grid-cols-4">
        {stats.map((item) => (
          <div key={item.label} className="px-5 py-5 md:border-l md:border-line md:first:border-l-0">
            <p className="text-2xl font-extrabold">{item.value}</p>
            <p className="mt-1 text-sm font-semibold text-muted">{item.label}</p>
          </div>
        ))}
      </section>

      <section className="grid gap-3 px-5 py-8 md:grid-cols-2 md:px-10">
        {clients.map((client) => {
          const Icon = client.icon;
          return (
            <Link
              key={client.to}
              to={client.to}
              className={`flex flex-col rounded-3xl p-5 ${client.dark ? "bg-ink text-card" : "bg-paper"}`}
            >
              <span className="grid h-11 w-11 place-items-center rounded-2xl bg-lime text-ink">
                <Icon className="h-5 w-5" />
              </span>
              <p className={`mt-4 text-xs font-extrabold uppercase tracking-wide ${client.dark ? "text-lime" : "text-go"}`}>
                {client.kicker}
              </p>
              <h2 className="mt-1 text-2xl font-extrabold leading-tight">{client.title}</h2>
              <p className={`mt-2 text-sm font-medium leading-relaxed ${client.dark ? "text-card/75" : "text-muted"}`}>
                {client.text}
              </p>
              <ul className="mt-4 grid gap-2">
                {client.points.map((point) => (
                  <li key={point} className="flex gap-2 text-sm font-semibold leading-snug">
                    <span className={`mt-1.5 h-2 w-2 shrink-0 rounded-full ${client.dark ? "bg-lime" : "bg-go"}`} />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
              <span className={`mt-5 text-sm font-extrabold ${client.dark ? "text-lime" : ""}`}>{client.cta} →</span>
            </Link>
          );
        })}
      </section>

      <section className="px-5 pb-4 md:px-10">
        <h2 className="text-2xl font-extrabold">Qué cambia en la caja</h2>
        <p className="mt-2 max-w-xl text-sm font-semibold text-muted">
          La propuesta no suma una cámara suelta. Reemplaza el número que alguien anota por el número que los dos ven.
        </p>
        <div className="mt-4 grid gap-3">
          {changes.map((row) => (
            <div key={row.before} className="grid gap-1 rounded-3xl bg-paper p-4 md:grid-cols-2 md:items-center md:gap-6">
              <p className="text-sm font-semibold text-muted">
                <span className="mr-2 text-xs font-extrabold uppercase tracking-wide">Hoy</span>
                {row.before}
              </p>
              <p className="font-extrabold">
                <span className="mr-2 text-xs font-extrabold uppercase tracking-wide text-go">Con ParkFlow</span>
                {row.after}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="px-5 py-8 md:px-10">
        <h2 className="text-2xl font-extrabold">De la cámara al cobro</h2>
        <ol className="mt-4 grid gap-3 md:grid-cols-4">
          {steps.map((step) => (
            <li key={step.n} className="rounded-3xl bg-paper p-4">
              <p className="text-sm font-extrabold text-cobalt">{step.n}</p>
              <p className="mt-2 font-extrabold leading-tight">{step.title}</p>
              <p className="mt-1 text-sm font-medium text-muted">{step.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="px-5 pb-10 md:px-10">
        <h2 className="text-2xl font-extrabold">Para la playa</h2>
        <div className="mt-4 grid gap-3 md:grid-cols-3">
          {plans.map((plan) => (
            <article key={plan.name} className={`flex flex-col rounded-3xl p-5 ${plan.hot ? "bg-ink text-card" : "bg-paper"}`}>
              <p className={`text-xs font-extrabold uppercase tracking-wide ${plan.hot ? "text-lime" : "text-go"}`}>
                {plan.name}
              </p>
              <p className="mt-2 text-2xl font-extrabold">{plan.price}</p>
              <p className={`mt-2 flex-1 text-sm font-medium ${plan.hot ? "text-card/75" : "text-muted"}`}>{plan.text}</p>
              <Link
                to={plan.hot ? "/playa" : "/arquitectura"}
                className={`mt-5 ${plan.hot ? "lime-btn h-11 text-xs" : "ghost-btn h-11 bg-card text-xs"}`}
              >
                {plan.hot ? "Probar la consola" : "Ver cómo está armado"}
              </Link>
            </article>
          ))}
        </div>
      </section>

      <footer className="flex flex-wrap items-center justify-between gap-3 bg-ink px-5 py-6 text-card md:px-10">
        <div>
          <p className="font-extrabold">ParkFlow</p>
          <p className="mt-1 text-sm font-semibold text-card/70">Una sesión. La playa cobra. El conductor acepta.</p>
        </div>
        <div className="flex gap-4">
          <Link to="/senaletica" className="text-sm font-bold text-card">
            Señalética
          </Link>
          <Link to="/propuesta" className="text-sm font-bold text-lime">
            Verla como propuesta
          </Link>
        </div>
      </footer>
    </div>
  );
}
