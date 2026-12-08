import { WASTE_CATEGORIES } from "../constants/wasteCategories";
import { wait } from "../utils/wait";

const MOCK_DELAY_MS = 1500;

const getRandomItem = (items) =>
  items[Math.floor(Math.random() * items.length)];

const getRandomConfidence = () => Number((0.8 + Math.random() * 0.19).toFixed(2));

// TODO: replace with a real call to the backend API
export async function classifyImage(imageFile) {
  console.log("Classifying:", imageFile.name);
  await wait(MOCK_DELAY_MS);
  return {
    category: getRandomItem(WASTE_CATEGORIES).id,
    confidence: getRandomConfidence(),
  };
}