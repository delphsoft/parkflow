import { Link } from "@tanstack/react-router";

export function LandingSwitch({
  current,
  tone = "light",
}: {
  current: "producto" | "oferta";
  tone?: "light" | "dark";
}) {
  const item = (on: boolean) => {
    const shape = "rounded-full px-3 py-1.5 text-xs font-extrabold uppercase tracking-wide";
    if (tone === "dark") return `${shape} ${on ? "bg-lime text-ink" : "bg-card/15 text-card"}`;
    return `${shape} ${on ? "bg-ink text-card" : "bg-card text-ink"}`;
  };

  return (
    <div className="flex flex-wrap items-center gap-2">
      <span className={`text-xs font-extrabold uppercase tracking-wide ${tone === "dark" ? "text-card/70" : ""}`}>
        Dos versiones
      </span>
      <Link to="/" className={item(current === "producto")}>
        Producto
      </Link>
      <Link to="/propuesta" className={item(current === "oferta")}>
        Propuesta
      </Link>
    </div>
  );
}
