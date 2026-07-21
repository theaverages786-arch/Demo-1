import type { PlotFile } from "@/types";

/** Static demo inventory for the landing page showcase — replaced by live Supabase data in a later phase. */
export type DemoListing = PlotFile & { projectName: string };

export const demoListings: DemoListing[] = [
  {
    id: "demo-plot-1",
    projectId: "demo-project-1",
    projectName: "Green Valley Enclave",
    type: "plot",
    unitNumber: "Plot 214",
    block: "Block C",
    location: "Bahria Town, Lahore",
    sizeMarla: 10,
    price: 8500000,
    status: "Available",
    createdAt: "2026-01-01T00:00:00.000Z",
    updatedAt: "2026-01-01T00:00:00.000Z",
  },
  {
    id: "demo-file-1",
    projectId: "demo-project-2",
    projectName: "Al-Noor City",
    type: "file",
    unitNumber: "File FN-108",
    block: "Sector B",
    location: "Main GT Road, Gujranwala",
    sizeMarla: 5,
    price: 2750000,
    status: "Booked",
    createdAt: "2026-01-01T00:00:00.000Z",
    updatedAt: "2026-01-01T00:00:00.000Z",
  },
  {
    id: "demo-shop-1",
    projectId: "demo-project-3",
    projectName: "NanStack Commercial Arcade",
    type: "shop",
    unitNumber: "Shop 12-A",
    block: "Ground Floor",
    location: "Main Boulevard, Islamabad",
    sizeSqft: 350,
    price: 12500000,
    status: "On Hold",
    createdAt: "2026-01-01T00:00:00.000Z",
    updatedAt: "2026-01-01T00:00:00.000Z",
  },
];
