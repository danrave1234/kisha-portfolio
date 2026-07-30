import { profile } from "@/content/profile";
import Photo from "./Photo";

export default function Hero() {
  return (
    <section
      id="top"
      className="relative mx-auto max-w-6xl px-5 pt-24 pb-12 sm:px-8 sm:pt-28 lg:px-12 lg:pb-16"
    >
      <div className="grid items-center gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14">
        <div>
          <p
            className="on-load eyebrow"
            style={{ "--load-delay": "60ms" } as React.CSSProperties}
          >
            <span className="whitespace-nowrap">{profile.field}</span>
            <span aria-hidden="true"> · </span>
            <span className="whitespace-nowrap">{profile.location}</span>
          </p>

          <h1
            className="on-load mt-5 font-display text-[clamp(2.6rem,7.5vw,5rem)] font-light leading-[0.95] tracking-[-0.02em] text-ink"
            style={{ "--load-delay": "160ms" } as React.CSSProperties}
          >
            Kisha Mae
            <br />
            <span className="text-brass">Aluran</span>
          </h1>

          <div
            className="on-load mt-7 h-px w-16 bg-brass"
            style={{ "--load-delay": "300ms" } as React.CSSProperties}
          />

          <p
            className="on-load mt-6 max-w-md text-[1.0625rem] leading-relaxed text-slate"
            style={{ "--load-delay": "380ms" } as React.CSSProperties}
          >
            {profile.tagline}
          </p>

          <div
            className="on-load mt-8 flex flex-wrap items-center gap-x-4 gap-y-3"
            style={{ "--load-delay": "480ms" } as React.CSSProperties}
          >
            <a
              href="#contact"
              className="rounded-full bg-ink px-7 py-3.5 text-sm text-ivory transition-colors duration-300 hover:bg-brass"
            >
              Get in touch
            </a>
            {profile.cvPath ? (
              <a
                href={profile.cvPath}
                download
                className="rounded-full border border-line px-7 py-3.5 text-sm text-ink transition-colors duration-300 hover:border-brass hover:text-brass"
              >
                Download CV
              </a>
            ) : null}
          </div>
        </div>

        <div
          className="on-load relative"
          style={{ "--load-delay": "260ms" } as React.CSSProperties}
        >
          {/* Ratio-locked on small screens; on laptops the height follows the
              viewport so a short 15-inch screen doesn't get a tall image
              pushing the whole hero down. */}
          <div className="relative aspect-[4/5] w-full overflow-hidden rounded-sm bg-shell lg:aspect-auto lg:h-[min(58vh,30rem)]">
            <Photo
              src={profile.heroImage.src}
              alt={profile.heroImage.alt}
              priority
              objectPosition={profile.heroImage.objectPosition}
              sizes="(max-width: 1024px) 100vw, 45vw"
            />
          </div>
          <span className="eyebrow absolute -bottom-7 right-0 hidden lg:block">
            ASEAN Philippines 2026
          </span>
        </div>
      </div>

      <dl
        className="on-load mt-12 grid grid-cols-1 divide-y divide-line border-y border-line sm:grid-cols-3 sm:divide-x sm:divide-y-0 lg:mt-14"
        style={{ "--load-delay": "600ms" } as React.CSSProperties}
      >
        {profile.marks.map((mark) => (
          <div key={mark.label} className="py-5 sm:px-6 sm:py-6 sm:first:pl-0">
            <dt className="font-display text-2xl font-light text-ink sm:text-[1.75rem]">
              {mark.value}
            </dt>
            <dd className="mt-1.5 text-sm text-muted">{mark.label}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
