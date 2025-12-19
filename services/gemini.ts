
import { GoogleGenAI, Type } from "@google/genai";
import { Question } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || "" });

const QUESTION_SCHEMA = {
  type: Type.OBJECT,
  properties: {
    question: { type: Type.STRING, description: "The quiz question text." },
    options: {
      type: Type.OBJECT,
      properties: {
        A: { type: Type.STRING },
        B: { type: Type.STRING },
        C: { type: Type.STRING },
        D: { type: Type.STRING },
      },
      required: ["A", "B", "C", "D"],
    },
    correctAnswer: { type: Type.STRING, description: "The key of the correct option (A, B, C, or D)." },
    explanation: { type: Type.STRING, description: "A short educational explanation for why the answer is correct." },
    topic: { type: Type.STRING, description: "One of: Basics, OOP, JVM/JRE/JDK, Data Types, Keywords, Methods" },
    difficulty: { type: Type.STRING, description: "Easy or Medium" },
  },
  required: ["question", "options", "correctAnswer", "explanation", "topic", "difficulty"],
};

export async function fetchJavaQuestion(previousQuestions: string[] = []): Promise<Question> {
  const prompt = `Generate a unique Core Java multiple-choice quiz question. 
  Difficulty: Easy to Medium.
  Topics: Java basics, OOP concepts, JVM/JRE/JDK, Data types, Keywords and methods.
  Avoid these previously asked questions: ${previousQuestions.join(", ")}.
  Make sure the explanation is concise and helpful for students.`;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: QUESTION_SCHEMA,
      },
    });

    const data = JSON.parse(response.text);
    return {
      ...data,
      id: Math.random().toString(36).substring(7),
    };
  } catch (error) {
    console.error("Error fetching question:", error);
    throw new Error("Failed to generate a quiz question. Please try again.");
  }
}
