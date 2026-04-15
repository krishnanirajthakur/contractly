import { initializeApp } from "firebase/app";
import { getVertexAI, getGenerativeModel } from "firebase/vertexai";

const firebaseConfig = {
  // Your config from Firebase Console
  apiKey: "...",
  authDomain: "...",
  projectId: "...",
};

const app = initializeApp(firebaseConfig);
const vertexAI = getVertexAI(app);

// Initialize the model (e.g., Gemini 1.5 Flash)
export const model = getGenerativeModel(vertexAI, { model: "gemini-1.5-flash" });