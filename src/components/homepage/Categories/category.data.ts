export interface Category {
  id: string;
  name: string;
}

export const categoriesData: Category[] = [
  { id: "expression", name: "Designed for Expression" },
  { id: "custom", name: "Custom Printed" },
  { id: "essentials", name: "Everyday Essentials" },
  { id: "limited", name: "Limited Collections" },
  { id: "made-for-you", name: "Made for You" }
];
