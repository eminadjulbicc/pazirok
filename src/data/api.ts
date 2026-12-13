import type { FoodCategory, PantryItem, StorageLocation } from "@/types";
import { deriveExpirationStatus } from "@/utils/validate";
import { pantryItems as initialPantryItems } from "./pantryItems";

export type PantryItemInput = {
  name: string;
  expirationDate: string;
  quantity: number;
  category: FoodCategory;
  location: StorageLocation;
  notes?: string;
};

let items: PantryItem[] = [...initialPantryItems];

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export async function fetchPantryItems(
  options: { fail?: boolean } = {},
): Promise<PantryItem[]> {
  await wait(800);
  if (options.fail) {
    throw new Error("Could not load pantry items");
  }
  return [...items];
}

export function getPantryItem(id?: string): PantryItem | undefined {
  if (!id) {
    return undefined;
  }
  return items.find((item) => item.id === id);
}

export async function savePantryItem(
  input: PantryItemInput,
): Promise<PantryItem> {
  await wait(600);
  const slug = encodeURIComponent(input.name.toLowerCase().replace(/\s+/g, ""));
  const created: PantryItem = {
    id: String(Date.now()),
    name: input.name,
    category: input.category,
    expirationDate: input.expirationDate,
    status: deriveExpirationStatus(input.expirationDate),
    quantity: input.quantity,
    location: input.location,
    photoUrl: `https://picsum.photos/seed/${slug || "pantryitem"}/600/400`,
    notes: input.notes,
  };
  items = [created, ...items];
  return created;
}

export async function updatePantryItem(
  id: string,
  input: PantryItemInput,
): Promise<PantryItem | undefined> {
  await wait(600);
  const index = items.findIndex((item) => item.id === id);
  if (index === -1) {
    return undefined;
  }
  const updated: PantryItem = {
    ...items[index],
    name: input.name,
    category: input.category,
    expirationDate: input.expirationDate,
    status: deriveExpirationStatus(input.expirationDate),
    quantity: input.quantity,
    location: input.location,
    notes: input.notes,
  };
  items = items.map((item) => (item.id === id ? updated : item));
  return updated;
}
