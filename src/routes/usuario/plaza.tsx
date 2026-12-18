import { useState } from "react";
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { IsoDeck } from "@/components/iso-deck";
import { baysFor, lotById, useParking, type BlockId, type Floor } from "@/lib/parking";

export const Route = createFileRoute("/usuario/plaza")({
  component: Plaza,
});

const floors: Floor[] = [1, 2, 3];
const blocks: BlockId[] = ["A", "B", "C"];

function Plaza() {
  const nav = useNavigate();
  const block = useParking((s) => s.block);
  const setBlock = useParking((s) => s.setBlock);
  const floor = useParking((s) => s.floor);
  const setFloor = useParking((s) => s.setFloor);
  const spot = useParking((s) => s.spot);
  const setSpot = useParking((s) => s.setSpot);
  const book = useParking((s) => s.book);
  const lot = useParking((s) => lotById(s.selectedId));
  const plate = useParking((s) => s.plate);
  const setPlate = useParking((s) => s.setPlate);
  const [step, setStep] = useState<2 | 3>(2);

  const free = baysFor(floor).filter((b) => !b.taken).length;
  const cycle = (dir: -1 | 1) => {
    const i = blocks.indexOf(block);
    setBlock(blocks[(i + dir + blocks.length) % blocks.length]);
  };
  const shiftFloor = (dir: -1 | 1) => {
    const i = floors.indexOf(floor);
    setFloor(floors[(i + dir + floors.length) % floors.length]);
  };

  return (
    <div className="flex min-h-dvh flex-col bg-card">
      <header className="flex items-center gap-2 px-3 pb-2 pt-5">
        <button
          type="button"
          aria-label="Volver"
          onClick={() => {
            if (step === 3) setStep(2);
            else void nav({ to: "/usuario/mapa" });
          }}
          className="grid h-10 w-10 place-items-center"
        >
          <ChevronLeft className="h-6 w-6" />
        </button>
        <h1 className="flex-1 text-lg font-extrabold">Elegí tu plaza</h1>
        <span className="pr-2 text-sm font-bold text-muted">{step}/3</span>
      </header>

      <div className="flex items-center justify-between px-2">
        <button type="button" aria-label="Piso anterior" onClick={() => shiftFloor(-1)} className="grid h-10 w-10 place-items-center text-muted">
          <ChevronLeft className="h-5 w-5" />
        </button>
        {floors.map((f) => (
          <button
            key={f}
            type="button"
            onClick={() => setFloor(f)}
            className={`px-2 py-2 text-sm ${f === floor ? "floor-on" : "font-semibold text-muted"}`}
          >
            Piso {f}
          </button>
        ))}
        <button type="button" aria-label="Piso siguiente" onClick={() => shiftFloor(1)} className="grid h-10 w-10 place-items-center text-muted">
          <ChevronRight className="h-5 w-5" />
        </button>
      </div>

      <div className="relative min-h-0 flex-1 bg-deck">
        <IsoDeck
          block={block}
          floor={floor}
          selected={spot}
          onSelect={(id) => {
            setSpot(id);
            setStep(2);
          }}
        />

        <div className="absolute inset-x-0 bottom-0 px-4 pb-5">
          <div className="mb-3 flex items-center justify-between">
            <button type="button" aria-label="Bloque anterior" onClick={() => cycle(-1)} className="grid h-11 w-11 place-items-center rounded-full bg-card text-ink float">
              <ChevronLeft className="h-5 w-5" />
            </button>
            <span className="rounded-full bg-card px-4 py-2 text-sm font-extrabold shadow">
              Bloque {block}
              <span className="ml-2 font-semibold text-go">{free} libres</span>
            </span>
            <button type="button" aria-label="Bloque siguiente" onClick={() => cycle(1)} className="grid h-11 w-11 place-items-center rounded-full bg-card text-ink float">
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>

          {step === 3 ? (
            <div className="rounded-3xl bg-card p-4 float">
              <p className="text-xs font-bold text-muted">Resumen</p>
              <p className="mt-1 text-lg font-extrabold">
                Plaza {spot} · {lot.name}
              </p>
              <p className="text-sm font-semibold text-muted">${lot.hourly.toFixed(1)} / hora</p>
              <label className="mt-3 block text-xs font-bold text-muted">
                Patente
                <input
                  value={plate}
                  onChange={(e) => setPlate(e.target.value.toUpperCase())}
                  className="mt-1 w-full rounded-xl border border-line bg-paper px-3 py-3 text-base font-extrabold tracking-wide text-ink outline-none"
                />
              </label>
              <button
                type="button"
                className="lime-btn mt-3 h-12 w-full text-sm"
                disabled={!spot || !plate.trim()}
                onClick={() => {
                  if (!spot) return;
                  book(spot);
                  void nav({ to: "/usuario/sesion" });
                }}
              >
                Confirmar {spot}
              </button>
            </div>
          ) : (
            <button
              type="button"
              disabled={!spot}
              onClick={() => setStep(3)}
              className="lime-btn h-14 w-full text-sm"
            >
              Seguir con la plaza {spot ? `(${spot})` : ""}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
