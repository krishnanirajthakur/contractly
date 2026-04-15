// src/services/gemini.js
import { GoogleGenerativeAI } from '@google/generative-ai';

const genAI = new GoogleGenerativeAI(process.env.VITE_VERTEX_API_KEY || 'YOUR_API_KEY_HERE');

export const extractFromPDF = async (pdfText) => {
  const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });
  const prompt = `From this PDF text, extract ONLY: contractor_name, total_distance_km, deadline_date. Return JSON only. If not found, use 0/null. No extra text.
Text: ${pdfText}`;

  try {
    const result = await model.generateContent(prompt);
    const response = result.response.text();
    // Parse JSON from response
    const jsonMatch = response.match(/\{.*\}/s);
    if (jsonMatch) {
      const data = JSON.parse(jsonMatch[0]);
      return {
        contractor_name: data.contractor_name || '',
        total_distance_km: parseFloat(data.total_distance_km) || 0,
        deadline_date: data.deadline_date || null,
      };
    }
    return { contractor_name: '', total_distance_km: 0, deadline_date: null };
  } catch (error) {
    console.error('Gemini error:', error);
    return { contractor_name: '', total_distance_km: 0, deadline_date: null };
  }
};

