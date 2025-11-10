
import { GoogleGenAI, GenerateContentResponse, Type } from "@google/genai";
import { Case, Priority } from '../types';

// Ensure API_KEY is available in the environment variables.
const apiKey = process.env.API_KEY;
if (!apiKey) {
    throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey });

/**
 * Extracts structured lead data from a raw WhatsApp message.
 * @param message The raw text from the WhatsApp message.
 * @returns A promise that resolves to an object with clientName, phone, and summary.
 */
export const extractLeadDataFromWhatsApp = async (message: string): Promise<{ clientName: string; phone: string; summary: string; }> => {
    if (!message.trim()) {
        throw new Error("El mensaje de WhatsApp no puede estar vacío.");
    }

    try {
        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: `Extrae la siguiente información del mensaje de WhatsApp de un cliente potencial y devuélvela en formato JSON. El cliente podría no dar todos los datos, intenta inferirlos si es posible.
            - clientName: El nombre de la persona o empresa.
            - phone: El número de teléfono.
            - summary: Un resumen muy breve (10-15 palabras) del problema o consulta del cliente.
            
            Mensaje: "${message}"`,
            config: {
                systemInstruction: "Eres un asistente experto en la clasificación de leads que extrae información clave de mensajes de texto y la formatea en JSON.",
                responseMimeType: "application/json",
                responseSchema: {
                    type: Type.OBJECT,
                    properties: {
                        clientName: { type: Type.STRING, description: 'Nombre del cliente.' },
                        phone: { type: Type.STRING, description: 'Teléfono del cliente.' },
                        summary: { type: Type.STRING, description: 'Resumen de la consulta.' },
                    },
                    required: ["clientName", "summary"],
                },
            },
        });

        return JSON.parse(response.text);
    } catch (error) {
        console.error("Error extracting data from WhatsApp:", error);
        throw new Error("No se pudieron extraer los datos del mensaje. Por favor, introdúcelos manualmente.");
    }
};


/**
 * Generates a concise summary for a given set of case notes.
 * @param notes The detailed case notes to be summarized.
 * @returns A promise that resolves to the summarized text.
 */
export const summarizeCaseNotes = async (notes: string): Promise<string> => {
    if (!notes.trim()) {
        return '';
    }
    
    try {
        const response: GenerateContentResponse = await ai.models.generateContent({
            model: "gemini-2.5-flash", // Using gemini-2.5-flash for basic text tasks.
            contents: `Summarize the following legal case notes into a single, concise paragraph, highlighting the most recent actions and next steps:\n\n${notes}`,
            config: {
                // Using a system instruction to guide the model's behavior.
                systemInstruction: "You are an expert legal assistant, skilled at summarizing complex case information for quick review by attorneys."
            }
        });

        // The '.text' property is the most direct way to get the text output.
        return response.text;
    } catch (error) {
        console.error("Error summarizing case notes:", error);
        throw new Error("No se pudo generar el resumen del lead. Por favor, inténtalo de nuevo.");
    }
};

/**
 * Suggests a priority level for a new case based on its description.
 * @param description The description of the new case.
 * @returns A promise that resolves to 'High', 'Medium', or 'Low'.
 */
export const suggestCasePriority = async (description: string): Promise<Priority> => {
     if (!description.trim()) {
        throw new Error("La descripción del lead no puede estar vacía.");
    }

    try {
        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: `Based on the following case description, suggest a priority level (Alta, Media, or Baja). Only return one of the three priority levels and nothing else.\n\nDescription: "${description}"`,
             config: {
                systemInstruction: "You are a legal triage expert. Your task is to assign a priority level to new cases based on urgency and potential impact.",
                temperature: 0, // Lower temperature for more deterministic output
            }
        });

        const priority = response.text.trim();
        if (priority === 'Alta' || priority === 'Media' || priority === 'Baja') {
            return priority;
        }
        // Fallback if the model returns an unexpected value
        console.warn(`Unexpected priority suggestion from AI: ${priority}`);
        return 'Media';

    } catch (error) {
        console.error("Error suggesting case priority:", error);
        throw new Error("No se pudo sugerir la prioridad del lead. Por favor, inténtalo de nuevo.");
    }
};

/**
 * Generates a high-level weekly insight based on all current cases.
 * @param cases The list of all cases.
 * @returns A promise that resolves to the insight text.
 */
export const generateWeeklyInsight = async (cases: Case[]): Promise<string> => {
    if (cases.length === 0) {
        return "No hay leads para analizar esta semana.";
    }

    // Create a simplified representation of cases for the prompt
    const caseDataForPrompt = cases.map(c => ({
        title: c.title,
        status: c.status,
        priority: c.priority,
        summary: c.summary,
    }));

    const prompt = `You are a senior partner at a law firm reviewing the weekly case dashboard. Based on the following JSON data of current cases, provide a concise (2-3 sentences) strategic insight for the week. Highlight the most urgent matter or a potential bottleneck and suggest a focus area.

Cases:
${JSON.stringify(caseDataForPrompt, null, 2)}
`;

    try {
        const response: GenerateContentResponse = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: prompt,
            config: {
                systemInstruction: "You are an expert legal strategist providing high-level, actionable advice.",
                temperature: 0.7,
            }
        });

        return response.text;
    } catch (error) {
        console.error("Error generating weekly insight:", error);
        throw new Error("No se pudo generar el análisis semanal. Por favor, inténtalo de nuevo.");
    }
};