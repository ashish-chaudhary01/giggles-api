import { StreamClient } from "@stream-io/node-sdk";
import config from "../config/config.js";

let streamClient;

export async function getVideoToken(req, res) {
  const userId = req.user?._id?.toString();
  if (!userId) {
    return res.status(401).json({ message: "Unauthorized" });
  }

  if (!config.streamApiKey || !config.streamApiSecret) {
    console.error("Stream Video credentials are not configured");
    return res.status(500).json({ message: "Video calling is not configured" });
  }

  try {
    streamClient ??= new StreamClient(
      config.streamApiKey,
      config.streamApiSecret,
    );
    const now = Math.floor(Date.now() / 1000);
    const token = streamClient.generateUserToken({
      user_id: userId,
      iat: now - 60,
      exp: now + 60 * 60,
    });

    return res.status(200).json({
      apiKey: config.streamApiKey,
      token,
      user: {
        id: userId,
        name: req.user.fullName,
        image: req.user.profilePic || undefined,
      },
    });
  } catch (error) {
    console.error("Failed to generate Stream Video token", error);
    return res.status(500).json({ message: "Failed to start video calling" });
  }
}
