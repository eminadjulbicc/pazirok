import type { PantryItem } from "@/types";
import { deriveExpirationStatus } from "@/utils/validate";

function daysFromToday(offset: number): string {
  const date = new Date();
  date.setDate(date.getDate() + offset);
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export function getSamplePantryItems(): PantryItem[] {
  const raw: Omit<PantryItem, "status">[] = [
    {
      id: "1",
      name: "Organic Milk",
      category: "Dairy",
      expirationDate: daysFromToday(1),
      quantity: 2,
      location: "Fridge",
      photoUrl: "https://picsum.photos/seed/organicmilk/600/400",
      storageTips:
        "Store on a middle or lower fridge shelf rather than the door to keep temperature steady.",
      consumptionHistory: `Last bought on ${daysFromToday(-5)} (consumed 1 carton).`,
      notes: "Opened one carton this morning for coffee.",
    },
    {
      id: "2",
      name: "Travnik Cheese",
      category: "Dairy",
      expirationDate: daysFromToday(2),
      quantity: 2,
      location: "Fridge",
      photoUrl: "https://picsum.photos/seed/cheese/600/400",
      storageTips:
        "Keep submerged in brine inside an airtight container to prevent drying out.",
    },
    {
      id: "3",
      name: "Red Apples",
      category: "Produce",
      expirationDate: daysFromToday(10),
      quantity: 6,
      location: "Fridge",
      photoUrl: "https://picsum.photos/seed/redapples/600/400",
      storageTips:
        "Store in the crisper drawer away from leafy greens, as apples release ethylene gas.",
      consumptionHistory: "Usually lasts about 2 weeks in the crisper.",
    },
    {
      id: "4",
      name: "Whole Grain Bread",
      category: "Bakery",
      expirationDate: daysFromToday(-2),
      quantity: 1,
      location: "Counter",
      photoUrl: "https://picsum.photos/seed/sourdoughbread/600/400",
      notes: "Check before using; freeze extra slices next time.",
    },
    {
      id: "5",
      name: "Greek Yogurt",
      category: "Dairy",
      expirationDate: daysFromToday(5),
      quantity: 3,
      location: "Fridge",
      photoUrl: "https://picsum.photos/seed/yogurt/600/400",
      storageTips: "Keep tightly sealed at 4°C or below.",
    },
    {
      id: "6",
      name: "Free-Range Eggs",
      category: "Pantry",
      expirationDate: daysFromToday(18),
      quantity: 10,
      location: "Fridge",
      photoUrl: "https://picsum.photos/seed/farmeggs/600/400",
      storageTips:
        "Keep in the original carton to protect from fridge odors and moisture loss.",
    },
  ];

  return raw.map((item) => ({
    ...item,
    status: deriveExpirationStatus(item.expirationDate),
  }));
}
