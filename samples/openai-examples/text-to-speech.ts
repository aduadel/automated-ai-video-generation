import { writeFile } from "node:fs/promises";
import { generateSpeech } from "../../src/index.js";

async function runTextToSpeechExample(): Promise<void> {
  const audioBuffer = await generateSpeech({
    input: "Welcome to my automated AI video generation portfolio project.",
    instructions: "Use an upbeat and polished product-demo delivery.",
    voice: "alloy",
  });

  await writeFile("./tmp/output/portfolio-intro.mp3", audioBuffer);
}

void runTextToSpeechExample();
