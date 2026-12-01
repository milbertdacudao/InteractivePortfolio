import { streamText } from "ai";
import { createGroq } from "@ai-sdk/groq";
import { createOpenAI } from "@ai-sdk/openai";
import { SYSTEM_PROMPT } from "@/lib/prompt";

function getModel() {
  if (process.env.GROQ_API_KEY) {
    const groq = createGroq({ apiKey: process.env.GROQ_API_KEY });
    // llama-3.3-70b-versatile was retired by Groq on 2026-08-16. Set GROQ_MODEL in Vercel to swap models without a code change.
    return groq(process.env.GROQ_MODEL || "openai/gpt-oss-120b");
  }

  if (process.env.OPENAI_API_KEY) {
    const openai = createOpenAI({ apiKey: process.env.OPENAI_API_KEY });
    return openai("gpt-4o-mini");
  }

  throw new Error(
    "Missing API key. Set GROQ_API_KEY or OPENAI_API_KEY in your .env file."
  );
}

export async function POST(req: Request) {
  const { messages } = await req.json();

  const result = streamText({
    model: getModel(),
    system: SYSTEM_PROMPT,
    messages,
    maxTokens: 1024,
    temperature: 0.3, // low, so the bot sticks to the facts in the prompt instead of embellishing results
  });

  return result.toDataStreamResponse({
    // Log the real cause to Vercel's logs; visitors get the friendly message in ChatInterface.
    getErrorMessage: (error) => {
      console.error("[api/chat]", error);
      return "The assistant couldn't answer right now.";
    },
  });
}
