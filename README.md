# PaziRok

PaziRok is a smart pantry/fridge management app for tracking home groceries and expiration dates. Users save food items with photos and expiration details to prevent food waste and organize their kitchen inventory.

## Run the project

```bash
npm install
npx expo start
```

## Features

- [x] Typed pantry data model with dynamic sample expiration dates
- [x] Shared light and dark theme with responsive layout
- [x] Main pantry list (`FlatList`) with empty state, expiration status filters, sorting, and long-press delete
- [x] Dynamic item details screen with working Mark as Consumed, Delete Item, storage tips, About screen, and custom Not-Found screen (Expo Router)
- [x] Native bottom tabs (Pantry with live urgent badge, Shopping List) with nested Stacks and Add/Edit Item modals
- [x] Create and edit item forms with input validation and keyboard handling
- [x] Global Zustand store keeping Pantry, Item Details, Forms, Tab Badge, and Shopping List in sync
- [x] Data saved on the device (Zustand `persist` + `AsyncStorage` for pantry items and filter/sort preferences)
- [x] Item photos from camera or photo library
- [x] Haptic feedback when marking items as consumed
- [ ] Supabase email/password login and database sync
- [ ] Push notifications for expiring items and custom storage location tags

## Screenshots

### Light and Dark Mode

![Home in light mode](docs/home-light.png)
![Home in dark mode](docs/home-dark.png)

### Tabs

![Pantry tab](docs/tab-pantry.png)
![Shopping List tab](docs/tab-shopping.png)

## Add / Edit Item Form Plan

| Field | Input | Keyboard | Validation Rule |
| :--- | :--- | :--- | :--- |
| Item Name | Text | Default (`words`) | Required; cannot be empty or spaces only |
| Expiration Date | Date text (`YYYY-MM-DD`) | Numbers & punctuation | Required; valid calendar date; cannot be in the past |
| Quantity | Number | Decimal pad | Required; positive number (accepts `,` or `.`, e.g. `1,5`) |
| Category | Choice (chips) | None | Required; one of Dairy, Produce, Bakery, Meat, Pantry, Beverages |
| Storage Location | Choice (chips) | None | Required; one of Fridge, Freezer, Pantry, Counter |
| Add Notes | Switch + optional multiline text | Default (`sentences`) | Optional; text field only shown when switch is on |

## State Map

| State | Screens Using It | Scope | Reason |
| :--- | :--- | :--- | :--- |
| `items` (pantry array) | Pantry list, Tab badge, Item details, Add/Edit modals, Shopping List | Global (Zustand, persisted) | Read and updated across all screens |
| `hydrated` | Pantry list, Tab badge, Item details, Edit modal, Shopping List | Global (Zustand, runtime only) | Waits for AsyncStorage rehydration before showing saved data |
| `filter` & `sortBy` | Pantry list, About (reset) | Global (Zustand, persisted) | Remembers the user's preferred view order across restarts |
| `checkedIds` | Shopping List | Local (`useState`) | Only tracks temporary basket checkmarks on the shopping tab |
| `values`, `submitted`, `saving` | Add / Edit item form | Local (`useState`) | Temporary draft input that resets when the modal closes |

## Saved on the device

**Saved:**
- `items` — the user's pantry inventory (added, edited, consumed, and deleted grocery items), stored in AsyncStorage under the key `pazirok-pantry`.
- `filter` and `sortBy` — the user's last selected expiration filter and sort chip, stored in AsyncStorage under the key `pazirok-preferences`.

**Not saved:**
- `hydrated` — runtime flag that starts as `false` until device storage finishes loading.
- `checkedIds` — only for one screen (temporary basket checkmarks on the Shopping List tab).
- `values`, `submitted`, and `saving` — only for one screen (temporary Add/Edit form draft state).
- Summary counts, urgent badge count, filtered/sorted lists, and restock totals — derived from `items` during render.
- Store actions (`addItem`, `updateItem`, `consumeItem`, `deleteItem`, `setFilter`, `toggleSort`) — functions, not data.
- Future authentication tokens or passwords — secrets that must not be stored in plain AsyncStorage.

## Zustand Selector Note

A selector that returns a plain object literal creates a new object reference on every render, which causes Zustand's equality check to detect a change every time and trigger an infinite re-render loop unless each value is selected individually or wrapped with `useShallow`.

## Device feature

- **Feature:** Item photos from the photo library or camera (`expo-image-picker` and `expo-file-system`), plus haptic feedback (`expo-haptics`).
- **What the user does with it:** In the Add Item and Edit Item modals, users can choose an existing picture from their photo library or take a new photo of a grocery item with the camera. Picked photos are copied into the app's document directory (`Paths.document`) so they stay visible across restarts. Haptic feedback confirms saved items, consumed units, and form validation errors.
- **Permissions needed:** Camera access (`cameraPermission`) is requested only when the user taps **Take Photo**. If refused, the app explains what is missing and still allows saving without a photo; if the system stops asking, the app offers an **Open settings** alert. Choosing from the system photo library requires no permission.

