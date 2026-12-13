export type ExpirationStatus = 'expired' | 'expiring_soon' | 'fresh';

export type FoodCategory =
  | 'Dairy'
  | 'Produce'
  | 'Bakery'
  | 'Meat'
  | 'Pantry'
  | 'Beverages';

export type StorageLocation = 'Fridge' | 'Freezer' | 'Pantry' | 'Counter';

export type PantryItem = {
  id: string;
  name: string;
  category: FoodCategory;
  expirationDate: string; // e.g. '2026-12-16'
  status: ExpirationStatus;
  quantity: number;
  location: StorageLocation;
  photoUrl: string;
  storageTips?: string;
  consumptionHistory?: string;
  notes?: string;
};
