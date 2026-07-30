import { profile } from "@/content/profile";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

export default function Contact() {
  const { email, phone, address, linkedin } = profile.contact;

  return (
    <section
      id="contact"
      className="scroll-mt-24 border-t border-line bg-shell/60 py-14 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-12">
        <SectionHeading index="06" title="Let’s talk" />

        <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
          <Reveal>
            <p className="max-w-md font-display text-[clamp(1.4rem,4vw,2rem)] font-light leading-snug text-ink">
              If you&rsquo;re hiring for a front desk, I&rsquo;d be glad to hear
              about the role.
            </p>
            <a
              href={`mailto:${email}`}
              className="mt-8 inline-block rounded-full bg-ink px-8 py-4 text-sm text-ivory transition-colors duration-300 hover:bg-brass"
            >
              Email me
            </a>
          </Reveal>

          <Reveal delay={120}>
            <dl className="divide-y divide-line border-y border-line">
              <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 py-4">
                <dt className="eyebrow">Email</dt>
                <dd>
                  <a
                    href={`mailto:${email}`}
                    className="draw-link break-all text-sm text-ink"
                  >
                    {email}
                  </a>
                </dd>
              </div>

              {phone ? (
                <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 py-4">
                  <dt className="eyebrow">Phone</dt>
                  <dd>
                    <a
                      href={`tel:${phone.replace(/\s/g, "")}`}
                      className="draw-link text-sm text-ink"
                    >
                      {phone}
                    </a>
                  </dd>
                </div>
              ) : null}

              {linkedin ? (
                <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 py-4">
                  <dt className="eyebrow">LinkedIn</dt>
                  <dd>
                    <a
                      href={linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="draw-link text-sm text-ink"
                    >
                      View profile
                    </a>
                  </dd>
                </div>
              ) : null}

              <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 py-4">
                <dt className="eyebrow">Based in</dt>
                <dd className="text-sm text-ink">{address}</dd>
              </div>
            </dl>
          </Reveal>
        </div>

        <Reveal
          delay={200}
          className="mt-14 flex flex-col gap-2 border-t border-line pt-6 text-sm text-muted sm:flex-row sm:items-center sm:justify-between"
        >
          <span>
            © {new Date().getFullYear()} {profile.name}
          </span>
          <a href="#top" className="draw-link self-start sm:self-auto">
            Back to top
          </a>
        </Reveal>
      </div>
    </section>
  );
}
