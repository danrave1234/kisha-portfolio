import { profile } from "@/content/profile";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

export default function Experience() {
  return (
    <section
      id="experience"
      className="scroll-mt-24 bg-shell/50 py-14 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-12">
        <SectionHeading
          index="02"
          title="Experience"
          lead="Where the training actually happened — a credentialing counter inside an international airport, and a reception desk at a regional summit."
        />

        {/* The route line: a thin path with a stop at each role. */}
        <ol className="relative">
          <span
            aria-hidden="true"
            className="absolute left-[5px] top-2 bottom-2 w-px bg-line sm:left-[calc(11rem+5px)]"
          />

          {profile.experience.map((job, i) => (
            <Reveal key={job.org} delay={i * 120} as="li" className="relative block">
              <div className="flex flex-col gap-1 pb-10 pl-8 sm:flex-row sm:gap-0 sm:pl-0">
                <div className="sm:w-44 sm:shrink-0 sm:pr-8">
                  <span className="eyebrow">{job.period}</span>
                </div>

                <span
                  aria-hidden="true"
                  className="absolute left-0 top-[5px] h-[11px] w-[11px] rounded-full border border-brass bg-ivory sm:left-[11rem]"
                />

                <div className="sm:flex-1 sm:pl-8">
                  <h3 className="font-display text-2xl font-light leading-tight text-ink sm:text-[1.75rem]">
                    {job.title}
                  </h3>
                  <p className="mt-1.5 text-sm text-brass">{job.org}</p>
                  <p className="mt-0.5 text-sm text-muted">{job.place}</p>

                  {job.summary ? (
                    <p className="mt-5 max-w-xl text-[0.95rem] leading-relaxed text-slate">
                      {job.summary}
                    </p>
                  ) : null}

                  <ul className="mt-6 space-y-3">
                    {job.points.map((point) => (
                      <li
                        key={point}
                        className="relative max-w-xl pl-5 text-[0.95rem] leading-relaxed text-slate"
                      >
                        <span
                          aria-hidden="true"
                          className="absolute left-0 top-[0.7em] h-px w-2.5 bg-brass-soft"
                        />
                        {point}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
