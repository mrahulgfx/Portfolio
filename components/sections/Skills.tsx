import SectionHead from "@/components/ui/SectionHead";
import { Reveal } from "@/components/ui/Reveal";
import Tag from "@/components/ui/Tag";
import { skills } from "@/lib/data";

export default function Skills() {
  return (
    <section id="skills" className="py-24 max-sm:py-16">
      <div className="shell">
        <SectionHead
          index="03"
          label="Skills"
          meta="The toolkit"
          title="Tools I ship with."
          lede="Grouped by what I use them for. AI is what I'm building toward next."
        />

        {/* One list, grouped by space and rules instead of a grid of identical cards. */}
        <dl className="divide-y divide-line border-y border-line">
          {skills.map((group, i) => (
            <Reveal
              key={group.title}
              delay={i * 0.04}
              className="grid gap-x-10 gap-y-3 py-7 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]"
            >
              <dt className="flex items-baseline gap-3">
                <span className="font-display text-xl font-semibold tracking-[-0.02em] text-ink">{group.title}</span>
                {group.tag && (
                  <span className="kicker rounded-full bg-lime px-2 py-0.5 text-2xs text-teal">Exploring</span>
                )}
              </dt>
              <dd className="min-w-0">
                {group.desc && <p className="mb-4 text-sm text-muted">{group.desc}</p>}
                <ul className="flex flex-wrap gap-1.5">
                  {group.tags.map((t) => (
                    <li key={t}>
                      <Tag size="sm">{t}</Tag>
                    </li>
                  ))}
                </ul>
              </dd>
            </Reveal>
          ))}
        </dl>
      </div>
    </section>
  );
}
