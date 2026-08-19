import { google } from "googleapis";
import getEnv from "./env.js";

const oauth2Client: InstanceType<typeof google.auth.OAuth2> =
  new google.auth.OAuth2(
    getEnv("GOOGLE_CLIENT_ID"),
    getEnv("GOOGLE_CLIENT_SECRET"),
    getEnv("GOOGLE_CALLBACK_URL")
  );

export default oauth2Client;