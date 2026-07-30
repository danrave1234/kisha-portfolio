import { profile } from "@/content/profile";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

export default function About() {
  return (
    <section
      id="about"
      className="mx-auto max-w-6xl scroll-mt-24 px-5 py-14 sm:px-8 sm:py-20 lg:px-12 lg:py-24"
    >
      <SectionHeading index="01" title="A front desk is a standard, kept warm." />

      <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        <Reveal className="lg:sticky lg:top-32 lg:self-start">
          <p className="eyebrow">Currently</p>
          <p className="mt-3 font-display text-xl font-light leading-snug text-ink">
            Open to front desk and guest relations roles in Cebu and abroad.
          </p>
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
