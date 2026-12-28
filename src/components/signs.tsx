import type { ReactNode } from "react";

const font = "Manrope, sans-serif";

function Board({
  w,
  h,
  label,
  children,
}: {
  w: number;
  h: number;
  label: string;
  children: ReactNode;
}) {
  return (
    <svg viewBox={`0 0 ${w} ${h}`} role="img" aria-label={label} className="h-auto w-full">
      <rect width={w} height={h} rx="8" fill="var(--color-ink)" />
      <rect width={w} height="9" rx="2" fill="var(--color-lime)" />
      {children}
    </svg>
  );
}

function Arrow({ x, y, dir = "right" }: { x: number; y: number; dir?: "right" | "left" | "down" }) {
  const d =
    dir === "left" ? `M ${x + 46} ${y + 8} H ${x + 16} V ${y} L ${x} ${y + 16} L ${x + 16} ${y + 32} V ${y + 24} H ${x + 46} Z` :
    dir === "down" ? `M ${x + 8} ${y} H ${x + 24} V ${y + 30} H ${x + 32} L ${x + 16} ${y + 48} L ${x} ${y + 30} H ${x + 8} Z` :
    `M ${x} ${y + 8} H ${x + 30} V ${y} L ${x + 48} ${y + 16} L ${x + 30} ${y + 32} V ${y + 24} H ${x} Z`;
  return <path d={d} fill="var(--color-lime)" />;
}

export function SignParking() {
  return (
    <Board w={240} h={320} label="Estacionamiento, 80 metros, lectura de patente">
      <text x="16" y="36" fill="var(--color-lime)" fontFamily={font} fontSize="13" fontWeight="800">
        PARKFLOW
      </text>
      <text x="120" y="148" textAnchor="middle" fill="var(--color-card)" fontFamily={font} fontSize="112" fontWeight="800">
        P
      </text>
      <text x="120" y="196" textAnchor="middle" fill="var(--color-card)" fontFamily={font} fontSize="14" fontWeight="800">
        ESTACIONAMIENTO
      </text>
      <Arrow x={96} y={214} />
      <text x="120" y="278" textAnchor="middle" fill="var(--color-card)" fontFamily={font} fontSize="22" fontWeight="800">
        80 m
      </text>
      <text x="120" y="304" textAnchor="middle" fill="var(--color-card)" opacity="0.7" fontFamily={font} fontSize="12" fontWeight="700">
        LECTURA DE PATENTE
      </text>
    </Board>
  );
}

export function SignEntrada() {
  return (
    <Board w={340} h={132} label="Entrada hacia la barrera">
      <Arrow x={22} y={48} dir="down" />
      <text x="96" y="68" fill="var(--color-card)" fontFamily={font} fontSize="36" fontWeight="800">
        ENTRADA
      </text>
      <text x="96" y="100" fill="var(--color-card)" opacity="0.7" fontFamily={font} fontSize="16" fontWeight="700">
        Hacia la barrera
      </text>
    </Board>
  );
}

export function SignSalida() {
  return (
    <Board w={340} h={132} label="Salida, cobro en la barrera">
      <text x="24" y="68" fill="var(--color-card)" fontFamily={font} fontSize="36" fontWeight="800">
        SALIDA
      </text>
      <text x="24" y="100" fill="var(--color-card)" opacity="0.7" fontFamily={font} fontSize="16" fontWeight="700">
        Cobro en la barrera
      </text>
      <Arrow x={268} y={50} />
    </Board>
  );
}

export function SignCamara() {
  return (
    <Board w={240} h={200} label="Se lee tu patente al entrar y al salir">
      <rect x="22" y="32" width="36" height="24" rx="4" fill="none" stroke="var(--color-lime)" strokeWidth="3" />
      <circle cx="40" cy="44" r="6" fill="var(--color-lime)" />
      <text x="68" y="50" fill="var(--color-lime)" fontFamily={font} fontSize="13" fontWeight="800">
        CÁMARA
      </text>
      <text x="22" y="104" fill="var(--color-card)" fontFamily={font} fontSize="26" fontWeight="800">
        SE LEE TU
      </text>
      <text x="22" y="136" fill="var(--color-card)" fontFamily={font} fontSize="26" fontWeight="800">
        PATENTE
      </text>
      <text x="22" y="174" fill="var(--color-card)" opacity="0.7" fontFamily={font} fontSize="14" fontWeight="700">
        Entrada y salida
      </text>
    </Board>
  );
}

export function SignPago() {
  return (
    <Board w={240} h={200} label="Pagá al salir, QR o efectivo. Tu patente es tu ticket">
      <text x="20" y="58" fill="var(--color-card)" fontFamily={font} fontSize="26" fontWeight="800">
        PAGÁ AL
      </text>
      <text x="20" y="90" fill="var(--color-card)" fontFamily={font} fontSize="26" fontWeight="800">
        SALIR
      </text>
      <text x="20" y="132" fill="var(--color-lime)" fontFamily={font} fontSize="16" fontWeight="800">
        QR · EFECTIVO
      </text>
      <text x="20" y="168" fill="var(--color-card)" opacity="0.75" fontFamily={font} fontSize="14" fontWeight="700">
        Tu patente es tu ticket
      </text>
    </Board>
  );
}

export function SignBloques() {
  return (
    <Board w={340} h={132} label="Bloque A a la izquierda, bloque B a la derecha">
      <Arrow x={24} y={50} dir="left" />
      <text x="86" y="74" fill="var(--color-card)" fontFamily={font} fontSize="32" fontWeight="800">
        A
      </text>
      <text x="210" y="74" fill="var(--color-card)" fontFamily={font} fontSize="32" fontWeight="800">
        B
      </text>
      <Arrow x={250} y={50} />
    </Board>
  );
}

export function SignVelocidad() {
  return (
    <svg viewBox="0 0 200 200" role="img" aria-label="Velocidad máxima 10 kilómetros por hora" className="h-auto w-full">
      <circle cx="100" cy="100" r="94" fill="var(--color-card)" stroke="var(--color-alert)" strokeWidth="14" />
      <text x="100" y="118" textAnchor="middle" fill="var(--color-ink)" fontFamily={font} fontSize="78" fontWeight="800">
        10
      </text>
    </svg>
  );
}

export function SignAltura() {
  return (
    <svg viewBox="0 0 200 200" role="img" aria-label="Altura máxima 2,10 metros" className="h-auto w-full">
      <circle cx="100" cy="100" r="94" fill="var(--color-card)" stroke="var(--color-alert)" strokeWidth="14" />
      <text x="100" y="108" textAnchor="middle" fill="var(--color-ink)" fontFamily={font} fontSize="48" fontWeight="800">
        2,10
      </text>
      <text x="100" y="142" textAnchor="middle" fill="var(--color-ink)" fontFamily={font} fontSize="22" fontWeight="800">
        m
      </text>
    </svg>
  );
}

export function SignSentido() {
  return (
    <svg viewBox="0 0 200 200" role="img" aria-label="Sentido obligatorio de circulación" className="h-auto w-full">
      <circle cx="100" cy="100" r="96" fill="var(--color-cobalt)" />
      <path d="M46 92 H118 V62 L166 100 L118 138 V108 H46 Z" fill="var(--color-card)" />
    </svg>
  );
}

export function SignRampa() {
  return (
    <svg viewBox="0 0 200 180" role="img" aria-label="Atención, rampa" className="h-auto w-full">
      <polygon points="100,10 190,168 10,168" fill="var(--color-star)" stroke="var(--color-alert)" strokeWidth="10" strokeLinejoin="round" />
      <text x="100" y="108" textAnchor="middle" fill="var(--color-ink)" fontFamily={font} fontSize="28" fontWeight="800">
        RAMPA
      </text>
      <text x="100" y="140" textAnchor="middle" fill="var(--color-ink)" fontFamily={font} fontSize="18" fontWeight="800">
        DESPACIO
      </text>
    </svg>
  );
}
