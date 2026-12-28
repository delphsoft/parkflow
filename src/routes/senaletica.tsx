import type { ReactNode } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ProductNav } from "@/components/product-nav";
import {
  SignAltura,
  SignBloques,
  SignCamara,
  SignEntrada,
  SignPago,
  SignParking,
  SignRampa,
  SignSalida,
  SignSentido,
  SignVelocidad,
} from "@/components/signs";

export const Route = createFileRoute("/senaletica")({
  component: Senaletica,
});

const norma = [
  { name: "Velocidad", where: "Cada rampa y cada pasillo. Disco de 450 mm.", sign: <SignVelocidad /> },
  { name: "Altura máxima", where: "Antes de la barrera, del lado del conductor.", sign: <SignAltura /> },
  { name: "Sentido", where: "Boca del pasillo. Flecha obligatoria.", sign: <SignSentido /> },
  { name: "Rampa", where: "10 m antes de la pendiente.", sign: <SignRampa /> },
];

const marca = [
  { name: "Acceso", where: "En la calle, 30 m antes del ingreso.", sign: <SignParking /> },
  { name: "Entrada", where: "Sobre la barrera de ingreso.", sign: <SignEntrada /> },
  { name: "Salida", where: "Sobre la barrera de egreso.", sign: <SignSalida /> },
  { name: "Cámara", where: "5 m antes de cada lectura.", sign: <SignCamara /> },
  { name: "Cobro", where: "En la salida, a la altura de la caja.", sign: <SignPago /> },
  { name: "Bloques", where: "En el cruce interno, una sola decisión.", sign: <SignBloques /> },
];

const rules = [
  { n: "01", title: "La norma no se rediseña", text: "Velocidad, altura y sentido conservan la forma que el conductor ya sabe leer." },
  { n: "02", title: "ParkFlow solo orienta", text: "La franja verde identifica la marca. El cartel dice a dónde ir y cómo se cobra." },
  { n: "03", title: "Una acción por cartel", text: "Entrar, salir, pagar o doblar. Nunca las cuatro en el mismo plano." },
];

function Senaletica() {
  return (
    <div className="mx-auto min-h-dvh max-w-5xl bg-card">
      <ProductNav />

      <header className="bg-sky px-5 pb-28 pt-8 md:px-10 md:pt-12">
        <p className="text-sm font-extrabold">ParkFlow · playa</p>
        <h1 className="mt-3 max-w-3xl text-4xl font-extrabold leading-tight tracking-tight md:text-5xl">
          Señalética que se lee desde el auto.
        </h1>
        <p className="mt-4 max-w-xl text-base font-semibold leading-relaxed">
          Dos familias. La de la norma ordena. La de ParkFlow lleva a la barrera, avisa que se lee la patente y dice que se paga al salir.
        </p>
      </header>

      <section className="relative z-10 -mt-16 px-5 md:px-10">
        <div className="overflow-hidden rounded-3xl bg-card float">
          <div className="flex items-end justify-center gap-2 bg-sky px-3 pt-8 md:gap-10 md:px-6">
            <Pole className="w-20 md:w-44">
              <SignEntrada />
            </Pole>
            <Pole className="w-28 md:w-44">
              <SignParking />
            </Pole>
            <Pole className="w-20 md:w-44">
              <SignSalida />
            </Pole>
          </div>
          <div className="h-12 bg-map-ink" />
          <p className="px-5 py-4 text-sm font-semibold text-muted">
            Acceso visto desde la calle: entrada, estacionamiento a 80 m, salida. El poste apoya en el cordón, el borde inferior queda a 2,10 m.
          </p>
        </div>
      </section>

      <section className="grid gap-3 px-5 py-8 md:grid-cols-3 md:px-10">
        {rules.map((rule) => (
          <article key={rule.n} className="rounded-3xl bg-paper p-4">
            <p className="text-sm font-extrabold text-cobalt">{rule.n}</p>
            <h2 className="mt-2 font-extrabold leading-tight">{rule.title}</h2>
            <p className="mt-1 text-sm font-medium text-muted">{rule.text}</p>
          </article>
        ))}
      </section>

      <SignGroup title="Norma" text="No llevan la franja de ParkFlow. Si se cambian de color, dejan de ordenar." items={norma} />
      <SignGroup title="Orientación y cobro" text="Fondo tinta, tipo blanca, una franja verde. La marca no compite con la orden." items={marca} />

      <footer className="flex flex-wrap items-center justify-between gap-3 bg-ink px-5 py-6 text-card md:px-10">
        <p className="font-extrabold">ParkFlow · señales</p>
        <Link to="/" className="text-sm font-bold text-lime">
          Volver a la landing
        </Link>
      </footer>
    </div>
  );
}

function Pole({ children, className }: { children: ReactNode; className: string }) {
  return (
    <div className={`flex shrink-0 flex-col items-center ${className}`}>
      {children}
      <span className="h-14 w-1.5 bg-ink/50" />
    </div>
  );
}

function SignGroup({
  title,
  text,
  items,
}: {
  title: string;
  text: string;
  items: { name: string; where: string; sign: ReactNode }[];
}) {
  return (
    <section className="px-5 pb-8 md:px-10">
      <h2 className="text-2xl font-extrabold">{title}</h2>
      <p className="mt-2 max-w-xl text-sm font-semibold text-muted">{text}</p>
      <div className="mt-4 grid grid-cols-2 gap-3 md:grid-cols-4">
        {items.map((item) => (
          <figure key={item.name} className="flex flex-col">
            <div className="grid flex-1 place-items-center rounded-3xl bg-paper p-4">
              <div className="w-full max-w-40">{item.sign}</div>
            </div>
            <figcaption className="mt-2">
              <p className="text-sm font-extrabold">{item.name}</p>
              <p className="text-xs font-semibold leading-snug text-muted">{item.where}</p>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
