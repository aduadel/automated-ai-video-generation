import { addAudioToVideo, applyFade, trimVideo } from "../../src/index.js";

async function runFfmpegExamples(): Promise<void> {
  await addAudioToVideo(
    "./tmp/input/video.mp4",
    "./tmp/input/voiceover.mp3",
    "./tmp/output/video-with-audio.mp4",
  );

  await trimVideo(
    "./tmp/output/video-with-audio.mp4",
    3,
    12,
    "./tmp/output/video-trimmed.mp4",
  );

  await applyFade("./tmp/output/video-trimmed.mp4", "./tmp/output/video-final.mp4", {
    type: "out",
    durationInSeconds: 1.5,
    startTimeInSeconds: "auto",
  });
}

void runFfmpegExamples();
