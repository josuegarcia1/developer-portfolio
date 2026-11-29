import { readFileSync } from "node:fs";
import { join } from "node:path";
import { createHash } from "node:crypto";

export const resumeUrl = "/cv/CV_Josue_Garcia_Publico_V1.0_revision.pdf";
const approvedHash = "c0e61fed8b41eafbb3851d90366ecd7a25021abcb48d12769019108dc06d76a6";

// Only expose the exact public PDF approved by the owner.
export function hasApprovedResume(): boolean {
  try {
    const bytes = readFileSync(join(process.cwd(), "public", resumeUrl.slice(1)));
    return createHash("sha256").update(bytes).digest("hex") === approvedHash;
  } catch {
    return false;
  }
}
