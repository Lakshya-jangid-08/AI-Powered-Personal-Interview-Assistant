import {z} from 'zod'

export const parseJson = function <T>(
    text: string | null,
    schema: z.ZodSchema<T>
): T {
    if (!text) {
        throw new Error("No response from AI.");
    }
    const content = text
            .replace(/^```(?:json)?/i, "")
            .replace(/```$/i, "")
            .trim();
    try {
        return schema.parse(JSON.parse(content));
    } catch {
        throw new Error("AI returned invalid JSON.");
    }
}