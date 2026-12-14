import Link from "next/link";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white">
      {/* Navbar */}
      <nav className="sticky top-0 z-50 border-b border-slate-200 bg-white/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary-500">
              <span className="text-sm font-bold text-white">P</span>
            </div>
            <span className="text-xl font-semibold tracking-tight text-slate-900">ParkFlow</span>
          </div>
          <div className="flex items-center gap-4">
            <Link href="/reserva" className="text-sm font-medium text-slate-600 hover:text-primary-600">
              Reservar
            </Link>
            <Link
              href="/dashboard"
              className="rounded-xl bg-primary-500 px-4 py-2 text-sm font-medium text-white hover:bg-primary-600 transition"
            >
              Panel
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="mx-auto max-w-6xl px-6 py-20 text-center">
        <div className="mx-auto max-w-2xl">
          <div className="mb-5 inline-flex items-center rounded-full bg-blue-100 px-4 py-1.5 text-sm font-medium text-primary-600">
            Reserva tu lugar en segundos
          </div>
          <h1 className="mb-6 text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">
            ¿Necesitás un lugar para estacionar?
          </h1>
          <p className="mb-8 text-lg text-slate-600">
            Encontrá plazas disponibles cerca tuyo, reservá desde el celular y pagá al salir. Simple, rápido y sin tickets.
          </p>
          <div className="flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link
              href="/reserva"
              className="rounded-xl bg-primary-500 px-7 py-3.5 text-base font-medium text-white hover:bg-primary-600 transition shadow-sm"
            >
              Buscar lugar
            </Link>
            <Link
              href="/dashboard"
              className="rounded-xl border border-slate-200 bg-white px-7 py-3.5 text-base font-medium text-slate-700 hover:bg-slate-50 transition"
            >
              Ver panel operador
            </Link>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="border-t border-slate-100 bg-white py-20">
        <div className="mx-auto max-w-6xl px-6">
          <h2 className="mb-12 text-center text-3xl font-bold text-slate-900">Todo lo que necesitás</h2>
          <div className="grid gap-6 md:grid-cols-3">
            <div className="rounded-2xl border border-slate-100 bg-slate-50 p-6">
              <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-blue-100 text-primary-600">
                <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </div>
              <h3 className="mb-2 text-lg font-semibold">Encontrá cerca</h3>
              <p className="text-sm text-slate-600">
                Mapa con plazas disponibles y precios en tiempo real.
              </p>
            </div>
            <div className="rounded-2xl border border-slate-100 bg-slate-50 p-6">
              <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-green-100 text-accent-600">
                <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h3 className="mb-2 text-lg font-semibold">Reservá al instante</h3>
              <p className="text-sm text-slate-600">
                Elegí tu plaza visualmente y confirmá en un toque.
              </p>
            </div>
            <div className="rounded-2xl border border-slate-100 bg-slate-50 p-6">
              <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-blue-100 text-primary-600">
                <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="mb-2 text-lg font-semibold">Pagá fácil</h3>
              <p className="text-sm text-slate-600">
                QR Mercado Pago o efectivo al salir. Sin complicaciones.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-100 py-10 text-center text-sm text-slate-500">
        <div className="mb-3 flex items-center justify-center gap-2">
          <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-primary-500">
            <span className="text-xs font-bold text-white">P</span>
          </div>
          <span className="font-semibold text-slate-700">ParkFlow</span>
        </div>
        <p>© {new Date().getFullYear()} ParkFlow. Estacionamiento inteligente.</p>
      </footer>
    </div>
  );
}
