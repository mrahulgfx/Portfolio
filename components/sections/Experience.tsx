import { FiArrowRight } from "react-icons/fi";
import SectionHead from "@/components/ui/SectionHead";
import { profile } from "@/lib/data";
import ExperienceTimeline from "./ExperienceTimeline";

export default function Experience() {
  return (
    <section id="experience" className="py-24 max-sm:py-16">
      <div className="shell">
        <SectionHead
          index="01"
          label="Experience"
          meta={
            <span className="inline-flex items-center gap-1.5">
              {profile.experienceYears} years · Java
              <FiArrowRight aria-hidden size={12} />
              <span className="sr-only">to</span>
              full stack
            </span>
          }
          title="Where I've built things."
          lede="Production work at Aptus Data Labs, most of it on the front end."
        />

        <ExperienceTimeline />
      </div>
    </section>
  );
}
