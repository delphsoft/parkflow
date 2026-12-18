import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowDown } from "lucide-react";
import { ProductNav } from "@/components/product-nav";

export const Route = createFileRoute("/arquitectura")({
  component: Arquitectura,
});

const layers = [
  {
    name: "Cámaras",
    where: "En la playa",
    owns: "Video de entrada norte, entrada sur, salida y bloque B.",
    hands: "Manda el frame al lector. No guarda patentes.",
  },
  {
    name: "ANPR",
    where: "Al lado de la cámara",
    owns: "Patente, confianza, hora y qué cámara leyó.",
    hands: "Publica un evento. Si la confianza es baja, la consola pide confirmación.",
  },
  {
    name: "Sesiones",
    where: "Servidor de la playa",
    owns: "Quién está adentro, desde cuándo, plaza y tarifa.",
    hands: "Entrada abre la estadía. Salida pide el cobro. La reserva del usuario ocupa la plaza.",
  },
  {
    name: "Cobro",
    where: "Salida",
    owns: "Monto, QR o efectivo, y la liberación de barrera.",
    hands: "El mismo evento de salida cierra la sesión en las dos apps.",
  },
  {
    name: "Dash usuario",
    where: "Teléfono del conductor",
    owns: "Su patente, la reserva, la sesión y la última cámara que lo vio.",
    hands: "Lee la sesión. No opera las barreras.",
  },
  {
    name: "Dash playa",
    where: "Consola del operador",
    owns: "Cámaras en vivo, lista de adentro y cobro de salida.",
    hands: "Dispara lecturas y confirma el pago. Misma sesión que ve el usuario.",
  },
];

function Arquitectura() {
  return (
    <div className="mx-auto min-h-dvh max-w-3xl bg-card pb-10">
      <ProductNav />
      <header className="bg-sky px-5 pb-8 pt-7">
        <p className="text-sm font-extrabold">Software</p>
        <h1 className="mt-2 max-w-xl text-4xl font-extrabold leading-tight tracking-tight">
          Una patente recorre seis piezas
        </h1>
        <p className="mt-3 max-w-lg text-sm font-semibold">
          No hay un dash suelto ni una landing aparte del sistema. La cámara, el lector, la sesión y el cobro son la misma estadía.
        </p>
      </header>

      <ol className="px-5 pt-6">
        {layers.map((layer, index) => (
          <li key={layer.name}>
            <article className="rounded-3xl bg-paper p-4">
              <p className="text-xs font-extrabold uppercase tracking-wide text-cobalt">{layer.where}</p>
              <h2 className="mt-1 text-xl font-extrabold">{layer.name}</h2>
              <p className="mt-2 text-sm font-semibold">{layer.owns}</p>
              <p className="mt-1 text-sm font-medium text-muted">{layer.hands}</p>
            </article>
            {index < layers.length - 1 ? (
              <div className="grid place-items-center py-2 text-muted">
                <ArrowDown className="h-5 w-5" />
              </div>
            ) : null}
          </li>
        ))}
      </ol>

      <section className="px-5 pt-6">
        <h2 className="text-lg font-extrabold">Un auto, de punta a punta</h2>
        <ol className="mt-3 space-y-2 text-sm font-semibold">
          <li className="rounded-2xl bg-paper px-4 py-3">1. Pasa por Entrada norte.</li>
          <li className="rounded-2xl bg-paper px-4 py-3">2. ANPR lee AA 123 BB con confianza alta.</li>
          <li className="rounded-2xl bg-paper px-4 py-3">3. La sesión lo deja adentro, con plaza y hora.</li>
          <li className="rounded-2xl bg-paper px-4 py-3">4. El usuario ve esa lectura en su dash.</li>
          <li className="rounded-2xl bg-paper px-4 py-3">5. En la salida, la playa cobra QR o efectivo y cierra la estadía.</li>
        </ol>
        <div className="mt-4 grid grid-cols-2 gap-2">
          <Link to="/playa" className="lime-btn h-12 text-xs">
            Ver cámaras
          </Link>
          <Link to="/usuario/sesion" className="ghost-btn h-12 text-xs">
            Dash usuario
          </Link>
        </div>
      </section>
    </div>
  );
}
