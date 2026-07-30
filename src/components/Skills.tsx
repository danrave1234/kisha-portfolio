import { profile } from "@/content/profile";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

export default function Skills() {
  return (
    <section
      id="skills"
      className="scroll-mt-24 bg-shell/50 py-14 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-12">
        <SectionHeading index="04" title="Skills and competencies" />

        <div className="grid gap-x-12 gap-y-10 sm:grid-cols-2">
          {profile.skillGroups.map((group, i) => (
            <Reveal key={group.title} delay={i * 90}>
              <h3 className="border-b border-line pb-3 text-sm font-medium text-ink">
                {group.title}
              </h3>
              <ul className="mt-5 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <li
                    key={item}
                    className="rounded-full border border-line bg-ivory px-3.5 py-1.5 text-[0.8125rem] text-slate transition-colors duration-300 hover:border-brass-soft hover:text-ink"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>

        {profile.languages.length > 0 ? (
          <Reveal delay={120} className="mt-12">
            <h3 className="border-b border-line pb-3 text-sm font-medium text-ink">
              Languages
            </h3>
            <dl className="mt-5 grid gap-x-12 gap-y-4 sm:grid-cols-3">
              {profile.languages.map((lang) => (
                <div key={lang.name}>
                  <dt className="font-display text-xl font-light text-ink">
                    {lang.name}
                  </dt>
                  <dd className="mt-1 text-sm text-muted">{lang.level}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        ) : null}
      </div>
    </section>
  );
}
