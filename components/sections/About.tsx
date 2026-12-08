import { FiArrowRight } from "react-icons/fi";
import SectionHead from "@/components/ui/SectionHead";
import { Reveal } from "@/components/ui/Reveal";
import AsciiPortrait from "@/components/vengeance/AsciiPortrait";
import { about, education, profile } from "@/lib/data";

// Square crop of /og-image.jpg (1200×1200) framed on the face.
const PORTRAIT_CROP: [number, number, number] = [210, 90, 740];

export default function About() {
  return (
    <section id="about" className="py-24 max-sm:py-16">
      <div className="shell">
        <SectionHead index="05" label="About" meta={profile.location} title={about.title} />

        {/* One surface (the portrait); the story groups by space and rules, not boxes. */}
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <Reveal>
              <p className="mb-7 font-display text-[clamp(22px,2.4vw,28px)] font-medium leading-[1.3] tracking-[-0.02em] text-ink">
                {about.lede}
              </p>
              <div className="grid max-w-[38em] gap-4 text-base leading-relaxed text-ink-2">
                {about.paragraphs.map((p) => (
                  <p key={p.slice(0, 24)}>{p}</p>
                ))}
              </div>
            </Reveal>

            <Reveal delay={0.06}>
              <blockquote className="mt-10 border-l-[3px] border-lime pl-6">
                <p className="font-display text-[clamp(18px,1.9vw,22px)] font-medium leading-snug tracking-[-0.01em] text-ink">
                  {about.note}
                </p>
              </blockquote>
            </Reveal>

            <Reveal delay={0.08} className="mt-10 grid gap-1 border-t border-line pt-6 sm:grid-cols-[140px_1fr] sm:gap-6">
              <p className="kicker pt-1 text-faint">Education</p>
              <div>
                <p className="font-display text-lg font-semibold leading-snug tracking-[-0.01em] text-ink">
                  {education.degree}
                </p>
                <p className="mt-1 text-sm text-muted">{education.org}</p>
                <p className="kicker mt-3 text-faint">
                  {education.when} · CGPA {education.cgpa}
                </p>
              </div>
            </Reveal>
          </div>

          {/* ASCII portrait */}
          <Reveal delay={0.04} className="lg:col-span-5">
            <figure className="band-dark topo-dark relative flex flex-col overflow-hidden rounded-card p-6 sm:p-8 lg:sticky lg:top-[calc(var(--header-h)+32px)]">
              <div className="mb-4 flex items-center justify-between">
                <span className="kicker inline-flex items-center gap-2 text-lime">rahul.jpg <FiArrowRight aria-hidden /> ascii</span>
                <span className="kicker text-faint">hover me</span>
              </div>
              <div className="flex flex-1 items-center justify-center">
                <AsciiPortrait
                  src="/og-image.jpg"
                  alt={`ASCII-art portrait of ${profile.name}`}
                  crop={PORTRAIT_CROP}
                  columns={80}
                  className="max-w-[440px]"
                />
              </div>
              <figcaption className="mt-4 flex items-end justify-between gap-4 border-t border-line pt-4">
                <span className="font-display text-lg font-semibold tracking-[-0.02em] text-ink">
                  {profile.name}
                </span>
                <span className="kicker text-right text-faint">{profile.role}</span>
              </figcaption>
            </figure>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
