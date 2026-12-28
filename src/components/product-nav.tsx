import { Link, useRouterState } from "@tanstack/react-router";

const links = [
  { to: "/", label: "Landing" },
  { to: "/usuario", label: "Usuario" },
  { to: "/playa", label: "Playa" },
  { to: "/arquitectura", label: "Arquitectura" },
  { to: "/senaletica", label: "Señales" },
] as const;

export function ProductNav() {
  const path = useRouterState({ select: (s) => s.location.pathname });
  return (
    <nav className="product-nav" aria-label="Producto">
      {links.map((link) => {
        const on = link.to === "/" ? path === "/" : path === link.to || path.startsWith(`${link.to}/`);
        return (
          <Link key={link.to} to={link.to} data-on={on ? "true" : "false"}>
            {link.label}
          </Link>
        );
      })}
    </nav>
  );
}
