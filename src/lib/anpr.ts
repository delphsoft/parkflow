import { create } from "zustand";

export type CameraId = "norte" | "sur" | "salida" | "bloque";

export type Camera = {
  id: CameraId;
  name: string;
  lane: string;
  direction: "in" | "out" | "both";
};

export const cameras: Camera[] = [
  { id: "norte", name: "Entrada norte", lane: "Barrera 1", direction: "in" },
  { id: "sur", name: "Entrada sur", lane: "Barrera 2", direction: "in" },
  { id: "salida", name: "Salida", lane: "Barrera 3", direction: "out" },
  { id: "bloque", name: "Bloque B", lane: "Pasillo", direction: "both" },
];

export type PlateEvent = {
  id: string;
  plate: string;
  camera: CameraId;
  direction: "in" | "out";
  confidence: number;
  at: number;
};

export type Stay = {
  plate: string;
  enteredAt: number;
  camera: CameraId;
  spot: string;
  hourly: number;
};

const pool = [
  { plate: "AA 123 BB", spot: "B4", hourly: 5 },
  { plate: "AC 456 CD", spot: "B3", hourly: 5 },
  { plate: "AE 789 EF", spot: "A1", hourly: 8 },
  { plate: "AG 012 GH", spot: "C4", hourly: 5 },
  { plate: "AF 321 ZZ", spot: "B1", hourly: 5 },
];

type AnprState = {
  activeCamera: CameraId;
  setCamera: (id: CameraId) => void;
  live: boolean;
  setLive: (live: boolean) => void;
  events: PlateEvent[];
  inside: Stay[];
  cursor: number;
  read: (camera?: CameraId) => void;
  settle: (plate: string) => void;
};

function seed() {
  const now = Date.now();
  const inside: Stay[] = [
    { plate: "AA 123 BB", enteredAt: now - (4 * 60 + 22) * 60_000, camera: "norte", spot: "B2", hourly: 5 },
    { plate: "AC 456 CD", enteredAt: now - (2 * 60 + 57) * 60_000, camera: "sur", spot: "B3", hourly: 5 },
    { plate: "AE 789 EF", enteredAt: now - 77 * 60_000, camera: "norte", spot: "A1", hourly: 8 },
    { plate: "AG 012 GH", enteredAt: now - 42 * 60_000, camera: "sur", spot: "C4", hourly: 5 },
  ];
  const events: PlateEvent[] = inside.map((stay, i) => ({
    id: `seed-${i}`,
    plate: stay.plate,
    camera: stay.camera,
    direction: "in",
    confidence: 0.97 - i * 0.015,
    at: stay.enteredAt,
  }));
  return { inside, events };
}

export const useAnpr = create<AnprState>((set, get) => {
  const seeded = seed();
  return {
    activeCamera: "norte",
    setCamera: (activeCamera) => set({ activeCamera }),
    live: false,
    setLive: (live) => set({ live }),
    events: seeded.events,
    inside: seeded.inside,
    cursor: 0,
    read: (camera) => {
      const s = get();
      const cam = cameras.find((c) => c.id === (camera ?? s.activeCamera)) ?? cameras[0];
      const direction: "in" | "out" =
        cam.direction === "out" ? "out" : cam.direction === "in" ? "in" : s.cursor % 2 === 0 ? "in" : "out";
      const known = direction === "out" && s.inside.length ? s.inside[s.cursor % s.inside.length] : pool[s.cursor % pool.length];
      const event: PlateEvent = {
        id: `ev-${Date.now()}`,
        plate: known.plate,
        camera: cam.id,
        direction,
        confidence: 0.92 + (s.cursor % 7) * 0.01,
        at: Date.now(),
      };
      const already = s.inside.some((car) => car.plate === known.plate);
      const inside =
        direction === "in"
          ? already
            ? s.inside
            : [{ plate: known.plate, enteredAt: event.at, camera: cam.id, spot: known.spot, hourly: known.hourly }, ...s.inside]
          : s.inside.filter((car) => car.plate !== known.plate);
      set({
        events: [event, ...s.events].slice(0, 24),
        inside,
        cursor: s.cursor + 1,
        activeCamera: cam.id,
      });
    },
    settle: (plate) =>
      set((s) => ({
        inside: s.inside.filter((car) => car.plate !== plate),
        events: [
          {
            id: `pay-${Date.now()}`,
            plate,
            camera: "salida" as const,
            direction: "out" as const,
            confidence: 0.99,
            at: Date.now(),
          } satisfies PlateEvent,
          ...s.events,
        ].slice(0, 24),
      })),
  };
});

export function cameraById(id: CameraId) {
  return cameras.find((camera) => camera.id === id) ?? cameras[0];
}

export function dueFor(stay: Stay, now = Date.now()) {
  const mins = Math.max(1, Math.floor((now - stay.enteredAt) / 60000));
  const amount = Math.max(stay.hourly, (stay.hourly * mins) / 60);
  return { mins, amount };
}
