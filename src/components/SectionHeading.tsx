import Reveal from "./Reveal";

type Props = {
  /** Two-digit marker, e.g. "01". Borrowed from airport gate signage. */
  index: string;
  title: string;
  lead?: string;
};

export default function SectionHeading({ index, title, lead }: Props) {
  return (
    <Reveal className="mb-12 sm:mb-16">
      <div className="flex items-center gap-4">
        <span className="eyebrow text-brass">{index}</span>
        <span className="h-px flex-1 bg-line" />
      </div>
      <h2 className="mt-5 font-display text-[clamp(1.9rem,5.5vw,3rem)] font-light leading-[1.1] tracking-tight text-ink">
        {title}
      </h2>
      {lead ? (
        <p className="mt-4 max-w-xl text-[0.95rem] leading-relaxed text-muted">
          {lead}
        </p>
      ) : null}
    </Reveal>
  );
}
