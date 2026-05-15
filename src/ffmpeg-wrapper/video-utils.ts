import { mkdir } from "node:fs/promises";
import path from "node:path";
import ffmpeg, { type FfprobeData } from "fluent-ffmpeg";
import ffmpegPath from "ffmpeg-static";
import ffprobeStatic from "ffprobe-static";

export type FadeType = "in" | "out";

export interface FadeOptions {
  type: FadeType;
  durationInSeconds?: number;
  startTimeInSeconds?: number | "auto";
}

export interface VideoOperationResult {
  outputPath: string;
}

const DEFAULT_FADE_DURATION_IN_SECONDS = 1;

configureFfmpeg();

function isNonEmptyString(value: string | null | undefined): value is string {
  return typeof value === "string" && value.length > 0;
}

function configureFfmpeg(): void {
  if (isNonEmptyString(ffmpegPath)) {
    ffmpeg.setFfmpegPath(ffmpegPath);
  }

  if (isNonEmptyString(ffprobeStatic.path)) {
    ffmpeg.setFfprobePath(ffprobeStatic.path);
  }
}

function resolveFilePath(filePath: string): string {
  return path.resolve(filePath);
}

async function ensureParentDirectory(filePath: string): Promise<void> {
  await mkdir(path.dirname(filePath), { recursive: true });
}

function runFfmpegCommand(
  command: ffmpeg.FfmpegCommand,
  outputPath: string,
): Promise<VideoOperationResult> {
  return new Promise((resolve, reject) => {
    command
      .on("end", () => resolve({ outputPath }))
      .on("error", (error) => reject(error))
      .save(outputPath);
  });
}

function readDurationInSeconds(filePath: string): Promise<number> {
  return new Promise((resolve, reject) => {
    ffmpeg.ffprobe(filePath, (error: Error | undefined, data: FfprobeData) => {
      if (error) {
        reject(error);
        return;
      }

      resolve(data.format?.duration ?? 0);
    });
  });
}

export async function addAudioToVideo(
  videoPath: string,
  audioPath: string,
  outputPath: string,
): Promise<VideoOperationResult> {
  if (!videoPath || !audioPath || !outputPath) {
    throw new Error("videoPath, audioPath, and outputPath are required.");
  }

  const resolvedVideoPath = resolveFilePath(videoPath);
  const resolvedAudioPath = resolveFilePath(audioPath);
  const resolvedOutputPath = resolveFilePath(outputPath);

  await ensureParentDirectory(resolvedOutputPath);

  const command = ffmpeg()
    .input(resolvedVideoPath)
    .input(resolvedAudioPath)
    .outputOptions(["-c:v copy", "-c:a aac", "-b:a 192k"]);

  return runFfmpegCommand(command, resolvedOutputPath);
}

export async function trimVideo(
  videoPath: string,
  startTimeInSeconds: number,
  durationInSeconds: number,
  outputPath: string,
): Promise<VideoOperationResult> {
  if (!videoPath || !outputPath) {
    throw new Error("videoPath and outputPath are required.");
  }

  if (startTimeInSeconds < 0 || durationInSeconds <= 0) {
    throw new Error("startTimeInSeconds must be >= 0 and durationInSeconds must be > 0.");
  }

  const resolvedVideoPath = resolveFilePath(videoPath);
  const resolvedOutputPath = resolveFilePath(outputPath);

  await ensureParentDirectory(resolvedOutputPath);

  const command = ffmpeg(resolvedVideoPath)
    .setStartTime(startTimeInSeconds)
    .setDuration(durationInSeconds)
    .outputOptions(["-c:v copy", "-c:a copy"]);

  return runFfmpegCommand(command, resolvedOutputPath);
}

export async function applyFade(
  sourcePath: string,
  destinationPath: string,
  options: FadeOptions,
): Promise<VideoOperationResult> {
  if (!sourcePath || !destinationPath) {
    throw new Error("sourcePath and destinationPath are required.");
  }

  const {
    type,
    durationInSeconds = DEFAULT_FADE_DURATION_IN_SECONDS,
    startTimeInSeconds = type === "out" ? "auto" : 0,
  } = options;

  if (durationInSeconds <= 0) {
    throw new Error("durationInSeconds must be greater than 0.");
  }

  const resolvedSourcePath = resolveFilePath(sourcePath);
  const resolvedDestinationPath = resolveFilePath(destinationPath);

  await ensureParentDirectory(resolvedDestinationPath);

  const resolvedStartTime =
    startTimeInSeconds === "auto"
      ? Math.max(0, (await readDurationInSeconds(resolvedSourcePath)) - durationInSeconds)
      : startTimeInSeconds;

  const command = ffmpeg(resolvedSourcePath)
    .videoFilters(`fade=t=${type}:st=${resolvedStartTime}:d=${durationInSeconds}`)
    .audioFilters(`afade=t=${type}:st=${resolvedStartTime}:d=${durationInSeconds}`)
    .outputOptions([
      "-c:v libx264",
      "-preset veryfast",
      "-crf 22",
      "-c:a aac",
      "-b:a 192k",
      "-movflags +faststart",
    ]);

  return runFfmpegCommand(command, resolvedDestinationPath);
}
