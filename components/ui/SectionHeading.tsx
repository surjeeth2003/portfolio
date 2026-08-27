import { Eyebrow } from "./Eyebrow";

type SectionHeadingProps = {
  eyebrow?: string;
  title: string;
  description?: string;
  as?: "h1" | "h2" | "h3";
  className?: string;
};

/** Reusable heading block: optional monospace eyebrow, title, optional supporting copy. */
export function SectionHeading({
  eyebrow,
  title,
  description,
  as: Heading = "h2",
  className = "",
}: SectionHeadingProps) {
  return (
    <div className={`flex flex-col gap-3 ${className}`}>
      {eyebrow ? <Eyebrow>{eyebrow}</Eyebrow> : null}
      <Heading className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
        {title}
      </Heading>
      {description ? (
        <p className="max-w-2xl text-base text-muted">{description}</p>
      ) : null}
    </div>
  );
}
