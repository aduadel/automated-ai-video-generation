import path from "node:path";

export type YouTubePrivacyStatus = "private" | "public" | "unlisted";

export interface UploadVideoRequest {
  channelId: string;
  videoPath: string;
  title: string;
  description?: string;
  tags?: string[];
  privacyStatus?: YouTubePrivacyStatus;
}

export interface UploadVideoResult {
  channelId: string;
  description: string;
  privacyStatus: YouTubePrivacyStatus;
  tags: string[];
  title: string;
  videoId: string;
  videoPath: string;
}

function createDeterministicVideoId(channelId: string, title: string): string {
  const normalized = `${channelId}-${title}`
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

  return `demo-${normalized || "video"}`;
}

export async function uploadVideoToChannel({
  channelId,
  videoPath,
  title,
  description = "",
  tags = [],
  privacyStatus = "public",
}: UploadVideoRequest): Promise<UploadVideoResult> {
  if (!channelId.trim()) {
    throw new Error("channelId is required.");
  }

  if (!videoPath.trim()) {
    throw new Error("videoPath is required.");
  }

  if (!title.trim()) {
    throw new Error("title is required.");
  }

  return {
    channelId,
    description,
    privacyStatus,
    tags,
    title,
    videoId: createDeterministicVideoId(channelId, title),
    videoPath: path.resolve(videoPath),
  };
}
