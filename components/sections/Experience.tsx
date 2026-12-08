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
          lede="Production full-stack engineering at Aptus Data Labs — built on earlier courses in web development and core Java."
        />

        <ExperienceTimeline />
      </div>
    </section>
  );
}
