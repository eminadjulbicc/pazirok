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
  expirationDate: string;
  status: ExpirationStatus;
  quantity: number;
  location: StorageLocation;
  photoUrl: string;
  photoUri?: string;
  storageTips?: string;
  consumptionHistory?: string;
  notes?: string;
};

export type PantryItemInput = {
  name: string;
  expirationDate: string;
  quantity: number;
  category: FoodCategory;
  location: StorageLocation;
  photoUri?: string;
  notes?: string;
};