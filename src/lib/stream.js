import { StreamChat } from "stream-chat";
import config from "../config/config";

const streamClient = new StreamChat(
  config.streamApiKey,
  config.streamApiSecret,
);

export default streamClient;
