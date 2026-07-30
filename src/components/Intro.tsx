import { profile } from "@/content/profile";

/**
 * A short ivory curtain carrying the name, which lifts to reveal the hero.
 * Whether it plays is decided by the inline script in layout.tsx before
 * first paint — it runs once per browser session and never with reduced
 * motion, so a recruiter returning to the tab doesn't sit through it twice.
 */
export default function Intro() {
  return (
    <div
      aria-hidden="true"
      className="curtain-wrap pointer-events-none fixed inset-0 z-[100]"
    >
      <div className="curtain flex h-full w-full items-center justify-center bg-ivory">
        <div className="curtain-name px-6 text-center">
          <p className="font-display text-[clamp(1.75rem,7vw,3rem)] font-light text-ink">
            {profile.name}
          </p>
          <div className="mx-auto mt-4 h-px w-12 bg-brass" />
        </div>
      </div>
    </div>
  );
}
