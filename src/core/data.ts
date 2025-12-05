import { GroceryItem } from "./types";

export const seedData: GroceryItem[] = [
  {
    id: "1",
    name: "Táo Mỹ",
    quantity: 2,
    category: "Trái cây",
    bought: false,
    created_at: new Date().toString(),
  },
  {
    id: "2",
    name: "Chuối",
    quantity: 5,
    category: "Trái cây",
    bought: false,
    created_at: new Date().toString(),
  },
  {
    id: "3",
    name: "Sữa Vinamilk",
    quantity: 1,
    category: "Đồ uống",
    bought: true,
    created_at: new Date().toString(),
  },
];
