import { readFileSync } from "node:fs";
import { join } from "node:path";
import { createHash } from "node:crypto";

export const resumeUrl = "/cv/CV_Josue_Garcia_Publico_V1.2_revision.pdf";
const approvedHash = "127323620c8600cc0fdcba2adb11e84c1305eb069e910933f11f75a567820454";

// Only expose the exact public PDF approved by the owner.
export function hasApprovedResume(): boolean {
  try {
    const bytes = readFileSync(join(process.cwd(), "public", resumeUrl.slice(1)));
    return createHash("sha256").update(bytes).digest("hex") === approvedHash;
  } catch {
    return false;
  }
}
