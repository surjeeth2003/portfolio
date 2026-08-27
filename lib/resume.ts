import { existsSync } from "node:fs";
import path from "node:path";

/**
 * Whether public/resume.pdf exists. Checked at build time (this is a
 * statically generated site) so the download button self-activates the
 * next time the site is rebuilt after the file is added - no code change
 * needed.
 */
export function hasResumePdf(): boolean {
  return existsSync(path.join(process.cwd(), "public", "resume.pdf"));
}
