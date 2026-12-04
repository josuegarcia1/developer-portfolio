import { readFileSync } from "node:fs";
import { join } from "node:path";
import { createHash } from "node:crypto";

export const resumeUrl = "/cv/CV_Josue_Garcia_Software_Developer_V2.2_ATS.pdf";
const approvedHash = "7d733e03ab5b6512780520bb49e04997564be9a84148b8d28e22861cfd2b617c";

// Only expose the exact public PDF approved by the owner.
export function hasApprovedResume(): boolean {
  try {
    const bytes = readFileSync(join(process.cwd(), "public", resumeUrl.slice(1)));
    return createHash("sha256").update(bytes).digest("hex") === approvedHash;
  } catch {
    return false;
  }
}
