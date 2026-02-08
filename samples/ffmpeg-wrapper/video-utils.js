import path from "path";
import fs from "fs/promises";
import ffmpegPath from "ffmpeg-static";
import ffprobeStatic from "ffprobe-static";
import ffmpeg from "fluent-ffmpeg";

/* -------------------------------------------------------------------------- */
/*                               FFmpeg Setup                                 */
/* -------------------------------------------------------------------------- */

ffmpeg.setFfmpegPath(ffmpegPath);
ffmpeg.setFfprobePath(ffprobeStatic.path);

/* -------------------------------------------------------------------------- */
/*                                Helpers                                     */
/* -------------------------------------------------------------------------- */

const resolvePath = (p) => path.resolve(p);

const ensureDir = async (filePath) => {
  const dir = path.dirname(filePath);
  await fs.mkdir(dir, { recursive: true });
};

const ffprobeDuration = (filePath) =>
  new Promise((resolve, reject) => {
    ffmpeg.ffprobe(filePath, (err, data) => {
      if (err) return reject(err);
      resolve(data?.format?.duration ?? 0);
    });
  });

/* -------------------------------------------------------------------------- */
/*                              Core Functions                                 */
/* -------------------------------------------------------------------------- */

/**
 * Adds an audio track to a video file.
 */
export const addAudioToVideo = async (videoPath, audioPath, outputPath) => {
  if (!videoPath || !audioPath || !outputPath) {
    throw new Error("videoPath, audioPath, and outputPath are required");
  }

  const video = resolvePath(videoPath);
  const audio = resolvePath(audioPath);
  const output = resolvePath(outputPath);

  await ensureDir(output);

  return new Promise((resolve, reject) => {
    ffmpeg()
      .input(video)
      .input(audio)
      .outputOptions(["-c:v copy", "-c:a aac", "-b:a 192k"])
      .on("end", resolve)
      .on("error", reject)
      .save(output);
  });
};

/**
 * Trims a video without re-encoding.
 */
export const trimVideo = async (videoPath, startTime, duration, outputPath) => {
  if (!videoPath || startTime == null || duration == null || !outputPath) {
    throw new Error("Invalid trimVideo arguments");
  }

  const input = resolvePath(videoPath);
  const output = resolvePath(outputPath);

  await ensureDir(output);

  return new Promise((resolve, reject) => {
    ffmpeg(input)
      .setStartTime(startTime)
      .setDuration(duration)
      .outputOptions(["-c:v copy", "-c:a copy"])
      .on("end", resolve)
      .on("error", reject)
      .save(output);
  });
};

/**
 * Applies a fade-in or fade-out to both video and audio.
 */
export const applyFade = async (
  src,
  dest,
  { type, duration = 1, start = type === "out" ? "auto" : 0 } = {},
) => {
  if (!["in", "out"].includes(type)) {
    throw new Error('Fade type must be "in" or "out"');
  }

  const input = resolvePath(src);
  const output = resolvePath(dest);

  await ensureDir(output);

  const startTime =
    start === "auto"
      ? Math.max(0, (await ffprobeDuration(input)) - duration)
      : Number(start);

  return new Promise((resolve, reject) => {
    ffmpeg(input)
      .videoFilters(`fade=t=${type}:st=${startTime}:d=${duration}`)
      .audioFilters(`afade=t=${type}:st=${startTime}:d=${duration}`)
      .outputOptions([
        "-c:v libx264",
        "-preset veryfast",
        "-crf 22",
        "-c:a aac",
        "-b:a 192k",
        "-movflags +faststart",
      ])
      .on("end", resolve)
      .on("error", reject)
      .save(output);
  });
};
