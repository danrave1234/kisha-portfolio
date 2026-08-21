import { profile } from "@/content/profile";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

export default function About() {
  return (
    <section
      id="about"
      className="mx-auto max-w-6xl scroll-mt-24 px-5 py-14 sm:px-8 sm:py-20 lg:px-12 lg:py-24"
    >
      <SectionHeading index="01" title={profile.headings.about} />

      <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        <Reveal className="lg:sticky lg:top-32 lg:self-start">
          <p className="eyebrow">Open to</p>

          <ul className="mt-4 divide-y divide-line border-y border-line">
            {profile.openTo.map((item) => (
              <li key={item.title} className="py-3.5">
                <p className="text-[0.95rem] leading-snug text-ink">
                  {item.title}
                </p>
                <p className="mt-1 text-sm text-muted">{item.note}</p>
              </li>
            ))}
          </ul>

          <a
            href={`mailto:${profile.contact.email}`}
            className="draw-link mt-6 inline-block text-sm text-brass"
          >
            {profile.contact.email}
          </a>
        </Reveal>

        <div className="space-y-6">
          {profile.about.map((para, i) => (
            <Reveal key={i} delay={i * 90}>
              <p className="text-[1.0625rem] leading-[1.8] text-slate">{para}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
