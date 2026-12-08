const MOCK_DELAY_MS = 1500;

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

// TODO: replace with a real call to the backend API
export async function classifyImage(imageFile) {
  console.log("Classifying:", imageFile.name);
  await wait(MOCK_DELAY_MS);
  return { category: "plastic", confidence: 0.92 };
}