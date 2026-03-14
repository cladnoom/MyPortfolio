import Reveal from "@/components/reveal";
import SectionTitle from "@/components/section-title";
import { experience } from "@/lib/data";

export default function Experience() {
  return (
    <section id="experience" className="section-space pt-6">
      <div className="container-shell">
        <Reveal>
          <SectionTitle
            eyebrow="Experience"
            title="Training, leadership, and practical execution"
            body="A mix of technical exposure, operational discipline, and structured teamwork shaped how I approach product building and problem solving."
          />
        </Reveal>

        <div className="mt-8 grid gap-6">
          {experience.map((item, index) => (
            <Reveal key={item.title} delay={index * 0.06}>
              <article className="glass-panel rounded-[30px] p-8 md:p-10">
                <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
                  <div>
                    <h3 className="text-3xl text-yellow-50">{item.title}</h3>
                    <p className="mt-2 text-lg text-white/75">{item.org}</p>
                  </div>
                  <div className="rounded-full border border-yellow-200/12 bg-black/20 px-4 py-2 text-sm text-yellow-100/80">
                    {item.period}
                  </div>
                </div>

                <ul className="mt-6 space-y-3 text-white/68">
                  {item.points.map((point) => (
                    <li key={point} className="flex gap-3 leading-8">
                      <span className="mt-3 h-2 w-2 shrink-0 rounded-full bg-yellow-300" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
