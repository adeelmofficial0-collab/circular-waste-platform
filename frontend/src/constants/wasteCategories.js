import {
  Battery,
  Package,
  Wine,
  Wrench,
  Apple,
  FileText,
  CupSoda,
  Shirt,
  Trash2,
} from "lucide-react";

export const WASTE_CATEGORIES = [
  { id: "battery", label: "Battery", icon: Battery },
  { id: "cardboard", label: "Cardboard", icon: Package },
  { id: "glass", label: "Glass", icon: Wine },
  { id: "metals", label: "Metals", icon: Wrench },
  {
    id: "organic",
    label: "Organic Waste",
    icon: Apple,
    note: "Food leftovers, fruit peels and vegetable scraps",
  },
  { id: "paper", label: "Paper", icon: FileText },
  { id: "plastic", label: "Plastic", icon: CupSoda },
  { id: "textile", label: "Textile", icon: Shirt },
  { id: "general", label: "General Trash", icon: Trash2 },
];
export const getCategoryById = (id) =>
  WASTE_CATEGORIES.find((category) => category.id === id);