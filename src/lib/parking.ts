import { create } from "zustand";

export type Lot = {
  id: string;
  name: string;
  address: string;
  km: string;
  kmNum: number;
  rating: string;
  ratingNum: number;
  hourly: number;
  pin: string;
  vibe: string;
  quiet: boolean;
  photo: string;
  x: number;
  y: number;
};

export const lots: Lot[] = [
  {
    id: "centro",
    name: "City Center Garage",
    address: "333 Cedar Lane, Anytown, USA",
    km: "1,4 km",
    kmNum: 1.4,
    rating: "4,5",
    ratingNum: 4.5,
    hourly: 5,
    pin: "$5",
    vibe: "Tranquilo",
    quiet: true,
    photo: "/photos/garage-a.jpg",
    x: 47,
    y: 58,
  },
  {
    id: "premier",
    name: "Premier Parking",
    address: "222 Pine Road, Anytown, USA",
    km: "2,1 km",
    kmNum: 2.1,
    rating: "4,2",
    ratingNum: 4.2,
    hourly: 8,
    pin: "$8",
    vibe: "Cubierto",
    quiet: false,
    photo: "/photos/garage-b.jpg",
    x: 30,
    y: 40,
  },
  {
    id: "polk",
    name: "Polk Street Lot",
    address: "18 Polk St, Anytown, USA",
    km: "0,8 km",
    kmNum: 0.8,
    rating: "4,7",
    ratingNum: 4.7,
    hourly: 10,
    pin: "$10",
    vibe: "Céntrico",
    quiet: false,
    photo: "/photos/garage-b.jpg",
    x: 71,
    y: 34,
  },
  {
    id: "memorial",
    name: "Memorial Deck",
    address: "1 Memorial Ave, Anytown, USA",
    km: "1,9 km",
    kmNum: 1.9,
    rating: "4,4",
    ratingNum: 4.4,
    hourly: 12,
    pin: "$12",
    vibe: "Seguro",
    quiet: true,
    photo: "/photos/garage-a.jpg",
    x: 63,
    y: 46,
  },
];

export const decorPins = [
  { x: 38, y: 30 },
  { x: 54, y: 26 },
  { x: 24, y: 52 },
  { x: 78, y: 62 },
];

export type SortKey = "distance" | "price" | "rating";
export type BlockId = "A" | "B" | "C";
export type Floor = 1 | 2 | 3;

export type Booking = {
  lotId: string;
  spot: string;
  hourly: number;
  startedAt: number;
  plate: string;
};

type ParkingState = {
  query: string;
  setQuery: (q: string) => void;
  sort: SortKey;
  setSort: (s: SortKey) => void;
  quietOnly: boolean;
  cheapOnly: boolean;
  toggleQuiet: () => void;
  toggleCheap: () => void;
  sortOpen: boolean;
  filterOpen: boolean;
  setSortOpen: (v: boolean) => void;
  setFilterOpen: (v: boolean) => void;
  favs: string[];
  toggleFav: (id: string) => void;
  selectedId: string;
  select: (id: string) => void;
  spot: string | null;
  setSpot: (id: string | null) => void;
  block: BlockId;
  setBlock: (b: BlockId) => void;
  floor: Floor;
  setFloor: (f: Floor) => void;
  plate: string;
  setPlate: (p: string) => void;
  booking: Booking | null;
  book: (spot: string) => void;
  clearBooking: () => void;
  routed: boolean;
  setRouted: (v: boolean) => void;
  mapList: boolean;
  setMapList: (v: boolean) => void;
  panel: "sesion" | "operador";
  setPanel: (p: "sesion" | "operador") => void;
};

export const useParking = create<ParkingState>((set, get) => ({
  query: "",
  setQuery: (query) => set({ query }),
  sort: "distance",
  setSort: (sort) => set({ sort, sortOpen: false }),
  quietOnly: false,
  cheapOnly: false,
  toggleQuiet: () => set((s) => ({ quietOnly: !s.quietOnly })),
  toggleCheap: () => set((s) => ({ cheapOnly: !s.cheapOnly })),
  sortOpen: false,
  filterOpen: false,
  setSortOpen: (sortOpen) => set({ sortOpen, filterOpen: false }),
  setFilterOpen: (filterOpen) => set({ filterOpen, sortOpen: false }),
  favs: [],
  toggleFav: (id) =>
    set((s) => ({
      favs: s.favs.includes(id) ? s.favs.filter((x) => x !== id) : [...s.favs, id],
    })),
  selectedId: "centro",
  select: (selectedId) => set({ selectedId }),
  spot: "B4",
  setSpot: (spot) => set({ spot }),
  block: "B",
  setBlock: (block) => set({ block, spot: null }),
  floor: 2,
  setFloor: (floor) => set({ floor, spot: null }),
  plate: "AA 123 BB",
  setPlate: (plate) => set({ plate }),
  booking: null,
  book: (spot) => {
    const s = get();
    const lot = lots.find((l) => l.id === s.selectedId) ?? lots[0];
    set({
      spot,
      booking: {
        lotId: lot.id,
        spot,
        hourly: lot.hourly,
        startedAt: Date.now(),
        plate: s.plate.trim() || "AA 123 BB",
      },
    });
  },
  clearBooking: () => set({ booking: null, spot: null, routed: false }),
  routed: false,
  setRouted: (routed) => set({ routed }),
  mapList: false,
  setMapList: (mapList) => set({ mapList }),
  panel: "sesion",
  setPanel: (panel) => set({ panel }),
}));

export function useVisibleLots() {
  const query = useParking((s) => s.query);
  const sort = useParking((s) => s.sort);
  const quietOnly = useParking((s) => s.quietOnly);
  const cheapOnly = useParking((s) => s.cheapOnly);
  return visibleLots({ query, sort, quietOnly, cheapOnly });
}

export function visibleLots(s: {
  query: string;
  sort: SortKey;
  quietOnly: boolean;
  cheapOnly: boolean;
}) {
  const q = s.query.trim().toLowerCase();
  let list = lots.filter((lot) => {
    if (s.quietOnly && !lot.quiet) return false;
    if (s.cheapOnly && lot.hourly > 8) return false;
    if (!q) return true;
    return (
      lot.name.toLowerCase().includes(q) ||
      lot.address.toLowerCase().includes(q) ||
      lot.vibe.toLowerCase().includes(q)
    );
  });
  list = [...list].sort((a, b) => {
    if (s.sort === "price") return a.hourly - b.hourly;
    if (s.sort === "rating") return b.ratingNum - a.ratingNum;
    return a.kmNum - b.kmNum;
  });
  return list;
}

export function lotById(id: string) {
  return lots.find((l) => l.id === id) ?? lots[0];
}

export type Bay = { n: string; taken: boolean };

export function baysFor(floor: Floor): Bay[] {
  const taken: Record<Floor, string[]> = {
    1: ["1", "2", "3"],
    2: ["2", "3"],
    3: ["3"],
  };
  return ["1", "2", "3", "4"].map((n) => ({
    n,
    taken: taken[floor].includes(n),
  }));
}
