declare module "ffmpeg-static" {
  const ffmpegBinaryPath: string | null;
  export default ffmpegBinaryPath;
}

declare module "ffprobe-static" {
  interface FfprobeStaticModule {
    path: string;
    version: string;
    url: string;
  }

  const ffprobeStatic: FfprobeStaticModule;
  export default ffprobeStatic;
}
