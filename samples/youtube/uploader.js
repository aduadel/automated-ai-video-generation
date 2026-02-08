import uploadVideoToChannel from "./upload-video.js";

/**
 * Uploads a YouTube video to a specific channel.
 *
 * @param {Object} videoMetaData
 * @param {string} videoMetaData.title
 * @param {string} videoMetaData.description
 * @param {string[]} videoMetaData.tags
 * @param {string} channelId
 * @param {string} videoPath
 * @param {"public" | "unlisted" | "private"} [privacyStatus="public"]
 */
const youtubeUploader = async (
  videoMetaData,
  channelId,
  videoPath,
  privacyStatus = "public",
) => {
  if (!videoMetaData) throw new Error("videoMetaData is required");
  if (!channelId) throw new Error("channelId is required");
  if (!videoPath) throw new Error("videoPath is required");

  const { title, description, tags = [] } = videoMetaData;

  if (!title) throw new Error("videoMetaData.title is required");

  return uploadVideoToChannel(
    videoPath,
    channelId,
    title,
    description ?? "",
    tags,
    privacyStatus,
  );
};

export default youtubeUploader;
