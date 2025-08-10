import { GoogleGenAI, Type, GenerateContentResponse } from "@google/genai";
import { FLASHCARD_SYSTEM_INSTRUCTION, QUIZ_SYSTEM_INSTRUCTION, SYSTEM_INSTRUCTION, NOTE_GENERATOR_SYSTEM_INSTRUCTION, IMAGE_TEXT_EXTRACTION_INSTRUCTION } from '../constants';
import { Flashcard, QuizQuestion } from '../types';

let ai: GoogleGenAI | null = null;
if (process.env.API_KEY) {
    ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
}

export const isApiKeySet = (): boolean => {
    return !!ai;
};

// --- Schema Definitions ---

const flashcardSchema = {
  type: Type.OBJECT,
  properties: {
    question: { type: Type.STRING },
    answer: { type: Type.STRING },
  },
  required: ['question', 'answer'],
};

const flashcardsResponseSchema = {
  type: Type.OBJECT,
  properties: {
    flashcards: {
      type: Type.ARRAY,
      items: flashcardSchema,
    },
  },
  required: ['flashcards'],
};


const quizQuestionSchema = {
    type: Type.OBJECT,
    properties: {
        question: { type: Type.STRING },
        options: {
            type: Type.ARRAY,
            items: { type: Type.STRING }
        },
        answer: { type: Type.STRING },
        explanation: { type: Type.STRING }
    },
    required: ['question', 'options', 'answer', 'explanation']
};

const quizResponseSchema = {
    type: Type.OBJECT,
    properties: {
        questions: {
            type: Type.ARRAY,
            items: quizQuestionSchema
        }
    },
    required: ['questions']
};


// --- API Functions ---
export const generateTextFromImage = async (base64Image: string, mimeType: string): Promise<string> => {
    if (!ai) throw new Error("API key not set.");
    try {
        const imagePart = {
            inlineData: {
                data: base64Image,
                mimeType,
            },
        };
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: { parts: [imagePart, {text: "Extract text from this image."}] },
            config: {
                systemInstruction: IMAGE_TEXT_EXTRACTION_INSTRUCTION,
            }
        });
        return response.text;
    } catch (error) {
        console.error("Error generating text from image:", error);
        throw new Error("The AI failed to read the image. Please try again.");
    }
};

export const generateNotesFromText = async (text: string): Promise<string> => {
    if (!ai) throw new Error("API key not set.");
    try {
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: text,
            config: {
                systemInstruction: NOTE_GENERATOR_SYSTEM_INSTRUCTION,
            },
        });
        return response.text;
    } catch (error) {
        console.error("Error generating notes:", error);
        throw new Error("The AI failed to generate notes. Please try again with different text.");
    }
};


export const generateFlashcards = async (text: string): Promise<Flashcard[]> => {
    if (!ai) throw new Error("API key not set.");
    
    try {
        const response: GenerateContentResponse = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: { parts: [{ text }] },
            config: {
                systemInstruction: FLASHCARD_SYSTEM_INSTRUCTION,
                responseMimeType: "application/json",
                responseSchema: flashcardsResponseSchema,
            },
        });
        
        const jsonStr = response.text.trim();
        const result = JSON.parse(jsonStr);

        return result.flashcards || [];
    } catch (error) {
        console.error("Error generating flashcards:", error);
        throw new Error("The AI failed to generate flashcards. Please try again with different text.");
    }
};


export const generateQuiz = async (text: string): Promise<QuizQuestion[]> => {
    if (!ai) throw new Error("API key not set.");
    
    try {
        const response: GenerateContentResponse = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: { parts: [{ text }] },
            config: {
                systemInstruction: QUIZ_SYSTEM_INSTRUCTION,
                responseMimeType: "application/json",
                responseSchema: quizResponseSchema,
            },
        });

        const jsonStr = response.text.trim();
        const result = JSON.parse(jsonStr);

        return result.questions || [];
    } catch (error) {
        console.error("Error generating quiz:", error);
        throw new Error("The AI failed to generate a quiz. Please try again with different text.");
    }
};


export const getAIChatResponse = async (history: { role: string; parts: { text: string }[] }[], newMessage: string): Promise<string> => {
    if (!ai) throw new Error("API key not set.");

    const chat = ai.chats.create({
        model: 'gemini-2.5-flash',
        history: history,
        config: {
            systemInstruction: SYSTEM_INSTRUCTION
        }
    });

    const response = await chat.sendMessage({ message: newMessage });
    return response.text;
};

export const getAIPersonalFeedback = async (): Promise<string> => {
    if (!ai) throw new Error("API key not set.");
    const feedbackPrompt = "The user has just completed 5 study sessions. Provide a short, fun, and encouraging message to motivate them to keep going. Use emojis and keep it under 3 sentences.";
    
    try {
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: feedbackPrompt,
             config: {
                systemInstruction: SYSTEM_INSTRUCTION,
            },
        });
        return response.text;
    } catch (error) {
        console.error("Error getting AI feedback:", error);
        return "You're on a roll! Keep up the fantastic work. 🔥";
    }
};