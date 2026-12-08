import { wait } from "../utils/wait";

const MOCK_DELAY_MS = 800;

const LISTINGS = [
  {
    id: 1,
    title: "Clean cardboard boxes",
    description: "Flattened delivery boxes, dry and free of tape.",
    category: "cardboard",
    quantity: "25 kg",
    condition: "Clean",
    location: "Lahore",
    providerName: "Ayesha Khan",
  },
  {
    id: 2,
    title: "Daily vegetable scraps",
    description: "Peels and trimmings from a restaurant kitchen, ready every evening.",
    category: "organic",
    quantity: "15 kg per day",
    condition: "Clean",
    location: "Lahore",
    providerName: "Sunrise Restaurant",
  },
  {
    id: 3,
    title: "PET bottles",
    description: "Rinsed water and soft drink bottles, caps removed.",
    category: "plastic",
    quantity: "40 pieces",
    condition: "Clean",
    location: "Karachi",
    providerName: "Hotel Pearl",
  },
  {
    id: 4,
    title: "Scrap iron rods",
    description: "Leftover construction rods, some rust, suitable for scrap or reuse.",
    category: "metals",
    quantity: "60 kg",
    condition: "Used",
    location: "Faisalabad",
    providerName: "Bilal Traders",
  },
  {
    id: 5,
    title: "Glass jars",
    description: "Washed jars with lids, good for storage or recycling.",
    category: "glass",
    quantity: "30 pieces",
    condition: "Clean",
    location: "Islamabad",
    providerName: "Sara Ahmed",
  },
  {
    id: 6,
    title: "Old cotton clothes",
    description: "Wearable and rag-quality clothes for donation or textile reuse.",
    category: "textile",
    quantity: "12 kg",
    condition: "Used",
    location: "Rawalpindi",
    providerName: "Noor Welfare",
  },
  {
    id: 7,
    title: "Office paper waste",
    description: "Single-sided printed sheets and shredded paper from an office.",
    category: "paper",
    quantity: "50 kg",
    condition: "Clean",
    location: "Lahore",
    providerName: "City Print Shop",
  },
  {
    id: 8,
    title: "Fruit peels and leftovers",
    description: "Mixed fruit peels from a juice corner, good for composting.",
    category: "organic",
    quantity: "10 kg per day",
    condition: "Needs sorting",
    location: "Multan",
    providerName: "Fresh Juice Corner",
  },
  {
    id: 9,
    title: "Mixed plastic packaging",
    description: "Wrappers and containers that still need sorting by type.",
    category: "plastic",
    quantity: "20 kg",
    condition: "Needs sorting",
    location: "Lahore",
    providerName: "Metro Mart",
  },
];

// TODO: replace with a real call to the backend API
export async function getListings() {
  await wait(MOCK_DELAY_MS);
  return LISTINGS;
}