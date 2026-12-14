import Link from "next/link";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-slate-950">
      {/* Navbar */}
      <nav className="sticky top-0 z-50 border-b border-slate-800 bg-slate-950/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-500">
              <span className="text-sm font-bold text-slate-950">P</span>
            </div>
            <span className="text-xl font-semibold tracking-tight">ParkFlow</span>
          </div>
          <div className="flex items-center gap-6">
            <Link href="#features" className="text-sm text-slate-400 hover:text-white transition">
              Features
            </Link>
            <Link href="#pricing" className="text-sm text-slate-400 hover:text-white transition">
              Precios
            </Link>
            <Link
              href="/dashboard"
              className="rounded-lg bg-emerald-500 px-4 py-2 text-sm font-medium text-slate-950 hover:bg-emerald-400 transition"
            >
              Dashboard
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="mx-auto max-w-7xl px-6 py-24 text-center">
        <div className="mx-auto max-w-3xl">
          <div className="mb-4 inline-flex items-center rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-400">
            Sistema ANPR + Pagos + Reservas
          </div>
          <h1 className="mb-6 text-5xl font-bold tracking-tight sm:text-6xl">
            El estacionamiento del futuro,
            <span className="text-emerald-400"> hoy</span>
          </h1>
          <p className="mb-8 text-lg text-slate-400">
            Control de acceso automático con ANPR, pagos al salir con QR Mercado Pago o efectivo, y reserva de lugar para tus clientes. Diseñado para estacionamientos en Argentina.
          </p>
          <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link
              href="/dashboard"
              className="rounded-lg bg-emerald-500 px-6 py-3 text-base font-medium text-slate-950 hover:bg-emerald-400 transition"
            >
              Ver Dashboard
            </Link>
            <Link
              href="/reserva"
              className="rounded-lg border border-slate-700 px-6 py-3 text-base font-medium hover:bg-slate-900 transition"
            >
              Probar Reserva
            </Link>
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="border-t border-slate-800 py-20">
        <div className="mx-auto max-w-7xl px-6">
          <h2 className="mb-12 text-center text-3xl font-bold">Todo lo que necesitás</h2>
          <div className="grid gap-8 md:grid-cols-3">
            <div className="rounded-xl border border-slate-800 bg-slate-900 p-6">
              <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-500/10 text-emerald-400">
                <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
                </svg>
              </div>
              <h3 className="mb-2 text-lg font-semibold">ANPR Automático</h3>
              <p className="text-sm text-slate-400">
                Reconocimiento de patentes en tiempo real. Entrada y salida sin tickets. Ideal para playas y cocheras.
              </p>
            </div>
            <div className="rounded-xl border border-slate-800 bg-slate-900 p-6">
              <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-500/10 text-emerald-400">
                <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="mb-2 text-lg font-semibold">Pago al Salir</h3>
              <p className="text-sm text-slate-400">
                QR Mercado Pago o efectivo. Cobro rápido en la salida con panel de operador claro y profesional.
              </p>
            </div>
            <div className="rounded-xl border border-slate-800 bg-slate-900 p-6">
              <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-500/10 text-emerald-400">
                <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </div>
              <h3 className="mb-2 text-lg font-semibold">Reserva de Lugar</h3>
              <p className="text-sm text-slate-400">
                Guardá tu plaza desde el celular. Perfecto para clientes frecuentes y abonados mensuales.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="border-t border-slate-800 py-20">
        <div className="mx-auto max-w-7xl px-6">
          <h2 className="mb-12 text-center text-3xl font-bold">Planes simples</h2>
          <div className="grid gap-6 md:grid-cols-3">
            <div className="rounded-xl border border-slate-800 bg-slate-900 p-6">
              <h3 className="mb-1 text-lg font-semibold">Starter</h3>
              <p className="mb-4 text-sm text-slate-400">Para playas chicas</p>
              <div className="mb-6 text-3xl font-bold">$49.000<span className="text-base font-normal text-slate-400">/mes</span></div>
              <ul className="mb-6 space-y-2 text-sm text-slate-300">
                <li>✓ ANPR 1 cámara</li>
                <li>✓ Dashboard básico</li>
                <li>✓ Pagos efectivo</li>
                <li>✓ Hasta 50 lugares</li>
              </ul>
              <button className="w-full rounded-lg border border-slate-700 py-2 text-sm font-medium hover:bg-slate-800 transition">
                Empezar
              </button>
            </div>
            <div className="rounded-xl border-2 border-emerald-500 bg-slate-900 p-6 relative">
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-emerald-500 px-3 py-0.5 text-xs font-medium text-slate-950">
                Más popular
              </div>
              <h3 className="mb-1 text-lg font-semibold">Pro</h3>
              <p className="mb-4 text-sm text-slate-400">Para cocheras medianas</p>
              <div className="mb-6 text-3xl font-bold">$89.000<span className="text-base font-normal text-slate-400">/mes</span></div>
              <ul className="mb-6 space-y-2 text-sm text-slate-300">
                <li>✓ ANPR múltiples cámaras</li>
                <li>✓ QR Mercado Pago</li>
                <li>✓ Reservas activas</li>
                <li>✓ Reportes y stats</li>
                <li>✓ Hasta 200 lugares</li>
              </ul>
              <button className="w-full rounded-lg bg-emerald-500 py-2 text-sm font-medium text-slate-950 hover:bg-emerald-400 transition">
                Empezar
              </button>
            </div>
            <div className="rounded-xl border border-slate-800 bg-slate-900 p-6">
              <h3 className="mb-1 text-lg font-semibold">Enterprise</h3>
              <p className="mb-4 text-sm text-slate-400">Para grandes operadores</p>
              <div className="mb-6 text-3xl font-bold">A medida</div>
              <ul className="mb-6 space-y-2 text-sm text-slate-300">
                <li>✓ Multi-sede</li>
                <li>✓ Integraciones custom</li>
                <li>✓ Soporte prioritario</li>
                <li>✓ SLA garantizado</li>
                <li>✓ On-premise opcional</li>
              </ul>
              <button className="w-full rounded-lg border border-slate-700 py-2 text-sm font-medium hover:bg-slate-800 transition">
                Contactar
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-800 py-12">
        <div className="mx-auto max-w-7xl px-6 text-center text-sm text-slate-500">
          <div className="mb-4 flex items-center justify-center gap-2">
            <div className="flex h-6 w-6 items-center justify-center rounded bg-emerald-500">
              <span className="text-xs font-bold text-slate-950">P</span>
            </div>
            <span className="font-semibold text-slate-300">ParkFlow</span>
          </div>
          <p>© {new Date().getFullYear()} ParkFlow. Sistema de gestión para estacionamientos en Argentina.</p>
          <p className="mt-2">Hecho para operadores de Córdoba y todo el país.</p>
        </div>
      </footer>
    </div>
  );
}
