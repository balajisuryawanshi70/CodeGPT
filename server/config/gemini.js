import { GoogleGenAI } from "@google/genai"

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY
})

export default ai



// "https://generativelanguage.googleapis.com/v1beta/models/gemini-flash-latest:generateContent" 