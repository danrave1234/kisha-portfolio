import { profile } from "@/content/profile";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

export default function Education() {
  return (
    <section
      id="education"
      className="mx-auto max-w-6xl scroll-mt-24 px-5 py-14 sm:px-8 sm:py-20 lg:px-12 lg:py-24"
    >
      <SectionHeading index="05" title="Education" />

      <div className="divide-y divide-line border-y border-line">
        {profile.education.map((item, i) => (
          <Reveal key={item.title} delay={i * 90}>
            <div className="flex flex-col gap-1 py-6 sm:flex-row sm:items-baseline sm:gap-8">
              <span className="eyebrow sm:w-44 sm:shrink-0">{item.period}</span>
              <div>
                <h3 className="font-display text-2xl font-light text-ink">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-sm text-brass">{item.org}</p>
                {item.note ? (
                  <p className="mt-2 text-sm text-muted">{item.note}</p>
                ) : null}
              </div>
            </div>
          </Reveal>
        ))}
      </div>

      {profile.certifications.length > 0 ? (
        <div className="mt-16">
          <h3 className="border-b border-line pb-3 text-sm font-medium text-ink">
            Certifications and training
          </h3>
          <ul className="divide-y divide-line">
            {profile.certifications.map((cert) => (
              <Reveal key={cert.title} as="li" className="block">
                <div className="flex flex-col gap-1 py-5 sm:flex-row sm:items-baseline sm:justify-between">
                  <div>
                    <p className="text-[0.95rem] text-ink">{cert.title}</p>
                    <p className="mt-0.5 text-sm text-muted">{cert.issuer}</p>
                  </div>
                  <span className="eyebrow shrink-0">{cert.year}</span>
                </div>
              </Reveal>
            ))}
          </ul>
        </div>
      ) : null}
    </section>
  );
}
