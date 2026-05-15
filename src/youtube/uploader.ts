import {
  uploadVideoToChannel,
  type UploadVideoResult,
  type YouTubePrivacyStatus,
} from "./upload-video.js";

export interface VideoMetadata {
  title: string;
  description?: string;
  tags?: string[];
}

export interface UploadToYouTubeOptions {
  channelId: string;
  privacyStatus?: YouTubePrivacyStatus;
  videoMetadata: VideoMetadata;
  videoPath: string;
}

export async function uploadToYouTube({
  videoMetadata,
  channelId,
  videoPath,
  privacyStatus = "public",
}: UploadToYouTubeOptions): Promise<UploadVideoResult> {
  if (!videoMetadata.title.trim()) {
    throw new Error("videoMetadata.title is required.");
  }

  return uploadVideoToChannel({
    channelId,
    description: videoMetadata.description ?? "",
    privacyStatus,
    tags: videoMetadata.tags ?? [],
    title: videoMetadata.title,
    videoPath,
  });
}
