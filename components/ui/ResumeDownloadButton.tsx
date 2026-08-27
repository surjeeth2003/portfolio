import { hasResumePdf } from "@/lib/resume";
import { Button } from "./Button";
import { DownloadIcon } from "./icons";

type ResumeDownloadButtonProps = {
  variant?: "primary" | "secondary";
  className?: string;
};

/** Self-activating resume download button: shows once public/resume.pdf exists. */
export function ResumeDownloadButton({
  variant = "primary",
  className = "",
}: ResumeDownloadButtonProps) {
  if (!hasResumePdf()) {
    return (
      <span
        aria-disabled="true"
        className={`inline-flex items-center justify-center gap-2 rounded-sm border border-border px-5 py-2.5 text-sm font-medium text-muted ${className}`}
      >
        Resume — Coming Soon
      </span>
    );
  }

  return (
    <Button href="/resume.pdf" download variant={variant} className={className}>
      <DownloadIcon />
      Download Resume
    </Button>
  );
}
