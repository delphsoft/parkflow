import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { LandingSwitch } from "@/components/landing-switch";
import { ProductNav } from "@/components/product-nav";

export const Route = createFileRoute("/propuesta")({
  component: Propuesta,
});

const sides = [
  {
    who: "Se lleva la playa",
    items: [
      "Lectura en la entrada y en la salida, sin una segunda carga.",
      "Lista de autos adentro y el monto listo cuando el auto llega a la barrera.",
      "Caja en QR o efectivo. El turno no cambia de gente, cambia de herramienta.",
    ],
  },
  {
    who: "Se lleva el conductor",
    items: [
      "Una playa donde el precio no aparece de golpe.",
      "Reserva de plaza y la patente de su auto, visible en el teléfono.",
      "Una salida corta: si la sesión está paga, la barrera ya lo sabe.",
    ],
  },
];

const pilot = [
  { n: "01", title: "Una entrada", text: "La cámara abre la sesión al entrar." },
  { n: "02", title: "Una salida", text: "La misma patente cierra el monto." },
  { n: "03", title: "Una app", text: "El conductor ve la sesión. La playa cobra." },
];

function Propuesta() {
  return (
    <div className="mx-auto min-h-dvh max-w-5xl bg-card">
      <ProductNav />

      <header className="bg-ink px-5 pb-14 pt-5 text-card md:px-10 md:pt-8">
        <LandingSwitch current="oferta" tone="dark" />
        <p className="mt-8 text-sm font-extrabold text-lime">Oferta de piloto · una sede</p>
        <h1 className="mt-3 max-w-3xl text-4xl font-extrabold leading-tight tracking-tight md:text-5xl">
          Menos error entre la barrera y la caja.
        </h1>
        <p className="mt-4 max-w-2xl text-base font-semibold leading-relaxed text-card/80">
          ParkFlow se instala sobre la playa que ya operás. No reemplaza al personal del turno: le saca la patente de
          las manos y deja un monto que el conductor también puede leer. El piloto cabe en una sede, con una entrada y
          una salida.
        </p>
        <div className="mt-6 flex flex-wrap gap-2">
          <Link to="/playa" className="lime-btn h-12 px-4 text-sm">
            Abrir el piloto en la consola
            <ArrowRight className="h-4 w-4" />
          </Link>
          <Link to="/" className="ghost-btn h-12 border-card bg-transparent px-4 text-sm text-card">
            Ver el producto
          </Link>
        </div>
      </header>

      <section className="px-5 py-8 md:px-10">
        <h2 className="text-2xl font-extrabold">El piloto, en una playa</h2>
        <p className="mt-2 max-w-xl text-sm font-semibold text-muted">
          No hace falta cablear todo el estacionamiento para saber si la caja cierra mejor.
        </p>
        <ol className="mt-4 grid gap-3 md:grid-cols-3">
          {pilot.map((item) => (
            <li key={item.n} className="rounded-3xl bg-paper p-5">
              <p className="text-sm font-extrabold text-cobalt">{item.n}</p>
              <p className="mt-2 text-xl font-extrabold">{item.title}</p>
              <p className="mt-1 text-sm font-medium text-muted">{item.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="grid gap-3 px-5 md:grid-cols-2 md:px-10">
        {sides.map((side) => (
          <article key={side.who} className="rounded-3xl border border-line p-5">
            <h2 className="text-xl font-extrabold">{side.who}</h2>
            <ul className="mt-4 grid gap-3">
              {side.items.map((item) => (
                <li key={item} className="border-t border-line pt-3 text-sm font-semibold leading-relaxed">
                  {item}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </section>

      <section className="px-5 py-8 md:px-10">
        <div className="grid gap-6 rounded-3xl bg-sky p-5 md:grid-cols-2 md:p-8">
          <div>
            <p className="text-xs font-extrabold uppercase tracking-wide">Por qué los dos tienen que ganar</p>
            <h2 className="mt-2 text-2xl font-extrabold leading-tight">
              Si el conductor no ve el precio, la playa vuelve a discutirlo en la barrera.
            </h2>
          </div>
          <div className="grid content-end gap-3">
            <p className="text-sm font-semibold leading-relaxed">
              La propuesta no es “una cámara más”. Es que la sesión del auto exista una sola vez: la playa la usa
              para cobrar y el conductor la usa para aceptar el cobro.
            </p>
            <Link to="/arquitectura" className="lime-btn h-12 px-4 text-sm">
              Cómo está armado
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      <footer className="flex flex-wrap items-center justify-between gap-3 border-t border-line px-5 py-6 md:px-10">
        <p className="font-extrabold">ParkFlow · propuesta</p>
        <Link to="/usuario" className="text-sm font-extrabold">
          Probar como conductor
        </Link>
      </footer>
    </div>
  );
}
