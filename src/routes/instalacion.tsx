import { createFileRoute, Link } from "@tanstack/react-router";
import { ProductNav } from "@/components/product-nav";

export const Route = createFileRoute("/instalacion")({
  component: Instalacion,
});

const steps = [
  {
    n: "01",
    title: "El auto se detiene",
    text: "Pintá una línea un metro antes de la barrera. La cámara lee el auto quieto. En movimiento la patente se mueve y baja la confianza.",
  },
  {
    n: "02",
    title: "Una cámara por carril",
    text: "Entrada norte, entrada sur y salida. Cada una mira un solo frente. La del bloque es opcional: cuenta ocupación, no cobra.",
  },
  {
    n: "03",
    title: "Montaje del lente",
    text: "A 4–6 m del auto detenido. Lente a 1,2 m, de frente a la patente. Menos de 30° de costado y de arriba. Visera para que el sol no entre al lente.",
  },
  {
    n: "04",
    title: "La cámara",
    text: "Bullet IP, 2 MP, varifocal, WDR y obturador 1/1000. De noche usa su propio infrarrojo. No apuntes un reflector a la chapa: rebota y la borra.",
  },
  {
    n: "05",
    title: "Cable a la caseta",
    text: "PoE por cable exterior, hasta 80 m, al switch de la playa. No va por el wifi de los clientes. Anotás rtsp://usuario:clave@ip:554/stream.",
  },
  {
    n: "06",
    title: "Prueba de diez autos",
    text: "De día y de noche. Si la confianza queda bajo 90%, acercá la cámara o bajá el ángulo. El cartel de lectura va 5 m antes.",
  },
];

function Instalacion() {
  return (
    <div className="mx-auto min-h-dvh max-w-3xl bg-card">
      <ProductNav />
      <header className="bg-sky px-5 pb-10 pt-8">
        <p className="text-sm font-extrabold">Cámara ANPR</p>
        <h1 className="mt-3 text-4xl font-extrabold leading-tight tracking-tight">
          Se instala de frente a la patente, no al auto entero.
        </h1>
        <p className="mt-3 text-sm font-semibold leading-relaxed">
          La consola de la playa ya lee como si la cámara estuviera conectada. Esto es el montaje físico para que esa lectura sea real.
        </p>
      </header>

      <section className="px-5 py-6">
        <SideView />
        <p className="mt-3 text-sm font-semibold text-muted">
          Patente Mercosur, banda azul a la izquierda. Si el encuadre la corta, la lectura falla. Tiene que entrar entera, al centro.
        </p>
      </section>

      <ol className="grid gap-3 px-5 pb-8">
        {steps.map((step) => (
          <li key={step.n} className="rounded-3xl bg-paper p-4">
            <p className="text-sm font-extrabold text-cobalt">{step.n}</p>
            <p className="mt-1 font-extrabold">{step.title}</p>
            <p className="mt-1 text-sm font-medium leading-relaxed text-muted">{step.text}</p>
          </li>
        ))}
      </ol>

      <section className="px-5 pb-10">
        <div className="rounded-3xl bg-ink p-5 text-card">
          <p className="text-xs font-extrabold uppercase tracking-wide text-lime">En la consola</p>
          <p className="mt-2 text-xl font-extrabold leading-tight">Hoy la lectura es de prueba. Mañana es esa URL.</p>
          <p className="mt-2 text-sm font-medium leading-relaxed text-card/75">
            «Leer patente» y «Cámaras en vivo» simulan el flujo: entrada abre la sesión, salida cobra. Cuando el RTSP está en la red, alimenta el mismo lector.
          </p>
          <Link to="/playa" className="lime-btn mt-5 h-12 text-xs">
            Abrir la consola
          </Link>
        </div>
      </section>
    </div>
  );
}

function SideView() {
  return (
    <svg viewBox="0 0 360 160" role="img" aria-label="Cámara a 1,2 metros, auto detenido a 5 metros, barrera detrás" className="w-full rounded-3xl bg-paper">
      <line x1="16" y1="132" x2="344" y2="132" stroke="var(--color-ink)" strokeWidth="2" />
      <rect x="168" y="78" width="92" height="36" rx="6" fill="var(--color-deck)" />
      <rect x="176" y="108" width="18" height="16" rx="3" fill="var(--color-ink)" />
      <rect x="234" y="108" width="18" height="16" rx="3" fill="var(--color-ink)" />
      <rect x="250" y="96" width="28" height="12" rx="2" fill="var(--color-card)" stroke="var(--color-ink)" strokeWidth="2" />
      <rect x="286" y="70" width="8" height="62" fill="var(--color-alert)" />
      <rect x="278" y="66" width="24" height="8" rx="2" fill="var(--color-alert)" />
      <g>
        <rect x="28" y="96" width="22" height="14" rx="3" fill="var(--color-ink)" />
        <polygon points="50,100 62,103 50,106" fill="var(--color-lime)" />
        <line x1="39" y1="96" x2="39" y2="132" stroke="var(--color-ink)" strokeWidth="3" />
      </g>
      <path d="M62 103 C 110 90, 150 96, 248 102" fill="none" stroke="var(--color-lime)" strokeWidth="2" strokeDasharray="4 4" />
      <text x="28" y="28" fill="var(--color-ink)" fontFamily="Manrope, sans-serif" fontSize="13" fontWeight="800">
        Lente a 1,2 m
      </text>
      <text x="118" y="58" fill="var(--color-ink)" fontFamily="Manrope, sans-serif" fontSize="13" fontWeight="800">
        4 a 6 m · angulo bajo
      </text>
      <text x="286" y="28" fill="var(--color-ink)" fontFamily="Manrope, sans-serif" fontSize="13" fontWeight="800">
        Barrera
      </text>
    </svg>
  );
}
