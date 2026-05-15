import OpenAI from "openai";

export interface GenerateSpeechOptions {
  input: string;
  voice: string;
  model?: string;
  instructions?: string;
}

const DEFAULT_TTS_MODEL = "gpt-4o-mini-tts";
const DEFAULT_VOICE_INSTRUCTIONS = "Speak in a clear, cheerful, and confident tone.";

function createOpenAiClient(): OpenAI {
  const apiKey = process.env.OPENAI_API_KEY;

  if (!apiKey) {
    throw new Error("OPENAI_API_KEY is not set.");
  }

  return new OpenAI({ apiKey });
}

export async function generateSpeech({
  input,
  voice,
  model = DEFAULT_TTS_MODEL,
  instructions = DEFAULT_VOICE_INSTRUCTIONS,
}: GenerateSpeechOptions): Promise<Buffer> {
  if (!input.trim()) {
    throw new Error("input is required.");
  }

  if (!voice.trim()) {
    throw new Error("voice is required.");
  }

  const openai = createOpenAiClient();

  try {
    const response = await openai.audio.speech.create({
      model,
      voice,
      input,
      instructions,
    });

    return Buffer.from(await response.arrayBuffer());
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown OpenAI error";
    throw new Error(`Failed to generate speech: ${message}`);
  }
}
