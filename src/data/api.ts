import type { PantryItem } from "@/types";
import { pantryItems } from "./pantryItems";

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export async function fetchPantryItems(
  options: { fail?: boolean } = {},
): Promise<PantryItem[]> {
  await wait(800);
  if (options.fail) {
    throw new Error("Could not load pantry items");
  }
  return pantryItems;
}
