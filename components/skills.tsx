import Reveal from "@/components/reveal";
import SectionTitle from "@/components/section-title";
import { softSkills, technicalSkills } from "@/lib/data";

export default function Skills() {
  return (
    <section id="skills" className="section-space pt-6">
      <div className="container-shell grid gap-6 lg:grid-cols-2">
        <Reveal>
          <div className="glass-panel rounded-[30px] p-8 md:p-10">
            <SectionTitle eyebrow="Technical Arsenal" title="Skills & tools" />
            <div className="mt-6 flex flex-wrap gap-3">
              {technicalSkills.map((skill) => (
                <span
                  key={skill}
                  className="rounded-full border border-yellow-200/14 bg-yellow-300/10 px-4 py-2 text-sm text-yellow-50"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.08}>
          <div className="soft-panel rounded-[30px] p-8 md:p-10">
            <SectionTitle eyebrow="Character Traits" title="Soft skills" />
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              {softSkills.map((skill) => (
                <div key={skill} className="rounded-3xl border border-white/7 bg-black/20 p-5 text-white/76">
                  {skill}
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
