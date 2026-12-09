import { createLinuxPlatform } from "./linux.mjs";

export function createDesktopPlatform(context, platform = process.platform) {
  if (platform === "linux") return createLinuxPlatform(context);
  throw new Error(`Aru Host Console does not support this platform: ${platform}`);
}
