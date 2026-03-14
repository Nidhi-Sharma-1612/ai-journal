import OpenAI from "openai";
import dotenv from "dotenv";

dotenv.config();

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export const analyzeJournalText = async (text) => {
  try {
    const prompt = `
Analyze the emotional state in the following journal entry.

Return ONLY valid JSON in this format:
{
  "emotion": "string",
  "keywords": ["string"],
  "summary": "string"
}

Journal:
"${text}"
`;

    const response = await client.chat.completions.create({
      model: "gpt-4o-mini",
      temperature: 0.3,
      messages: [
        {
          role: "user",
          content: prompt,
        },
      ],
    });

    let content = response?.choices?.[0]?.message?.content;

    if (!content) {
      throw new Error("Empty LLM response");
    }

    /* Remove markdown formatting if present */

    content = content
      .replace(/```json/g, "")
      .replace(/```/g, "")
      .trim();

    /* Safe JSON parsing */

    try {
      return JSON.parse(content);
    } catch (parseError) {
      console.error("Invalid JSON from LLM:", content);

      throw new Error("LLM returned invalid JSON");
    }
  } catch (error) {
    console.error("LLM analysis error:", error.message);

    throw new Error("Failed to analyze journal");
  }
};
