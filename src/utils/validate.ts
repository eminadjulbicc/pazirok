import type {
  ExpirationStatus,
  FoodCategory,
  PantryItem,
  StorageLocation,
} from "@/types";

export type PantryFormValues = {
  name: string;
  expirationDate: string;
  quantity: string;
  category: FoodCategory | "";
  location: StorageLocation | "";
  photoUri?: string;
  hasNotes: boolean;
  notes: string;
};

export type PantryFormErrors = Partial<Record<keyof PantryFormValues, string>>;

export const emptyFormValues: PantryFormValues = {
  name: "",
  expirationDate: "",
  quantity: "",
  category: "",
  location: "",
  photoUri: undefined,
  hasNotes: false,
  notes: "",
};

export function today(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export function parseQuantity(raw: string): number {
  const normalized = raw.trim().replace(",", ".");
  if (!normalized) {
    return Number.NaN;
  }
  return Number(normalized);
}

function isRealCalendarDate(value: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) {
    return false;
  }
  const [year, month, day] = value.split("-").map(Number);
  const date = new Date(year, month - 1, day);
  return (
    date.getFullYear() === year &&
    date.getMonth() === month - 1 &&
    date.getDate() === day
  );
}

export function validatePantryForm(
  values: PantryFormValues,
  todayDate: string = today(),
): PantryFormErrors {
  const errors: PantryFormErrors = {};

  if (!values.name.trim()) {
    errors.name = "Item name is required.";
  }

  const trimmedDate = values.expirationDate.trim();
  if (!trimmedDate) {
    errors.expirationDate = "Expiration date is required (YYYY-MM-DD).";
  } else if (!isRealCalendarDate(trimmedDate)) {
    errors.expirationDate = "Enter a valid date in YYYY-MM-DD format.";
  } else if (trimmedDate < todayDate) {
    errors.expirationDate = "Expiration date cannot be in the past.";
  }

  const parsedQuantity = parseQuantity(values.quantity);
  if (!values.quantity.trim()) {
    errors.quantity = "Quantity is required.";
  } else if (Number.isNaN(parsedQuantity)) {
    errors.quantity = "Enter a valid number (for example 2 or 1,5).";
  } else if (parsedQuantity <= 0) {
    errors.quantity = "Quantity must be greater than 0.";
  }

  if (!values.category) {
    errors.category = "Choose a category.";
  }

  if (!values.location) {
    errors.location = "Choose a storage location.";
  }

  return errors;
}

export function deriveExpirationStatus(
  expirationDate: string,
  todayDate: string = today(),
): ExpirationStatus {
  if (expirationDate < todayDate) {
    return "expired";
  }
  const [y1, m1, d1] = todayDate.split("-").map(Number);
  const [y2, m2, d2] = expirationDate.split("-").map(Number);
  const start = Date.UTC(y1, m1 - 1, d1);
  const end = Date.UTC(y2, m2 - 1, d2);
  const diffDays = Math.round((end - start) / (1000 * 60 * 60 * 24));
  return diffDays <= 3 ? "expiring_soon" : "fresh";
}

export function toFormValues(item: PantryItem): PantryFormValues {
  return {
    name: item.name,
    expirationDate: item.expirationDate,
    quantity: String(item.quantity),
    category: item.category,
    location: item.location,
    photoUri: item.photoUri,
    hasNotes: Boolean(item.notes),
    notes: item.notes ?? "",
  };
}
