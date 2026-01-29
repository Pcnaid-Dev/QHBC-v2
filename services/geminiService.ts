import { GoogleGenAI, Type } from "@google/genai";
import { AIModule } from "../types";

const apiKey = process.env.GEMINI_API_KEY || ''; // In Build mode this is injected

// If no key, we can't initialize properly, but we'll handle errors at call time.
let ai: GoogleGenAI | null = null;
if (apiKey) {
    ai = new GoogleGenAI({ apiKey });
}

export const generateBeautyImage = async (
    originalImageBase64: string,
    prompt: string,
    module: AIModule,
    isPro: boolean = true,
    refImageBase64?: string
): Promise<string> => {
    if (!ai) throw new Error("API Key missing");

    const modelName = isPro ? 'gemini-3-pro-image-preview' : 'gemini-2.5-flash-image';
    
    // Clean base64 strings if they contain headers
    const cleanOriginal = originalImageBase64.replace(/^data:image\/(png|jpeg|jpg|webp);base64,/, '');

    const parts: any[] = [
        {
            inlineData: {
                mimeType: 'image/jpeg',
                data: cleanOriginal
            }
        }
    ];

    if (refImageBase64) {
        const cleanRef = refImageBase64.replace(/^data:image\/(png|jpeg|jpg|webp);base64,/, '');
        parts.push({
            inlineData: {
                mimeType: 'image/jpeg',
                data: cleanRef
            }
        });
        parts.push({ text: "Use the second image as a style reference." });
    }

    const systemInstruction = `
    You are an expert beauty AI for 'Queen Hair Beauty Center'.
    Your goal is to edit the user's photo to show a high-end salon result.
    
    IMPORTANT RULES:
    1. Preserve the user's facial identity completely. Do not change their face shape or features unless explicitly asked (e.g., contouring).
    2. Maintain realistic skin texture (do not make it look like plastic).
    3. Keep the lighting flattering, warm, and glamorous (boutique salon style).
    4. Focus changes ONLY on the requested area (${module}).
    5. Output must be a high-quality photorealistic image.
    `;

    parts.push({ text: prompt });

    try {
        const response = await ai.models.generateContent({
            model: modelName,
            contents: {
                parts: parts
            },
            config: {
                systemInstruction: systemInstruction,
                // gemini-3-pro-image-preview supports imageConfig
                ...(isPro && {
                    imageConfig: {
                         // Generate 1 image
                    }
                })
            }
        });

        // Parse response for image
        // The API returns the image in the parts
        const candidate = response.candidates?.[0];
        if (!candidate?.content?.parts) throw new Error("No image generated");

        for (const part of candidate.content.parts) {
            if (part.inlineData && part.inlineData.data) {
                return `data:image/jpeg;base64,${part.inlineData.data}`;
            }
        }

        throw new Error("No image data found in response");
    } catch (error) {
        console.error("Gemini Image Gen Error:", error);
        throw error;
    }
};

export const chatWithConsultant = async (
    history: { role: 'user' | 'model'; parts: { text: string }[] }[],
    message: string
) => {
    if (!ai) throw new Error("API Key missing");

    const chat = ai.chats.create({
        model: 'gemini-3-flash-preview',
        history: history,
        config: {
            systemInstruction: "You are 'Queen Bot', a helpful salon receptionist for Queen Hair Beauty Center. Be polite, use emojis, and suggest services. Prices: Haircut 15-25JOD, Gel Nails 25JOD, Protein 80-150JOD. Speak in a mix of English and friendly Arabic if needed.",
        }
    });

    const result = await chat.sendMessage({ message });
    return result.text;
};
