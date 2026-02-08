import OpenAI from "openai";

/* -------------------------------------------------------------------------- */
/*                               Client Setup                                 */
/* -------------------------------------------------------------------------- */

const apiKey = process.env.OPENAI_API_KEY;

if (!apiKey) {
  throw new Error("OPENAI_API_KEY is not set");
}

const openai = new OpenAI({ apiKey });

/* -------------------------------------------------------------------------- */
/*                              Core Function                                  */
/* -------------------------------------------------------------------------- */

/**
 * Generates speech audio from text using OpenAI TTS.
 *
 * @param {Object} params
 * @param {string} params.input - Text to convert to speech
 * @param {string} params.voice - Voice name
 * @param {string} [params.model="gpt-4o-mini-tts"] - TTS model
 * @param {string} [params.instructions] - Voice style instructions
 * @returns {Promise<Buffer>} MP3 audio buffer
 */
const generateSpeech = async ({
  input,
  voice,
  model = "gpt-4o-mini-tts",
  instructions = "Speak in a cheerful and positive tone.",
} = {}) => {
  if (!input) throw new Error("input is required");
  if (!voice) throw new Error("voice is required");

  try {
    const response = await openai.audio.speech.create({
      model,
      voice,
      input,
      instructions,
    });

    return Buffer.from(await response.arrayBuffer());
  } catch (err) {
    throw new Error(`Failed to generate speech: ${err.message}`);
  }
};

export default generateSpeech;
