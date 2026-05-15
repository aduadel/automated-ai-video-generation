import { uploadToYouTube } from "../../src/index.js";

async function runUploaderExample(): Promise<void> {
  const uploadResult = await uploadToYouTube({
    channelId: "demo-channel",
    privacyStatus: "unlisted",
    videoMetadata: {
      description: "A sanitized upload flow example for portfolio review.",
      tags: ["portfolio", "automation", "typescript"],
      title: "Automated AI Video Generation Demo",
    },
    videoPath: "./tmp/output/video-final.mp4",
  });

  console.log(uploadResult);
}

void runUploaderExample();
