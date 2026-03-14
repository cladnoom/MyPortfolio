import { ArrowUpRight, Github } from "lucide-react";
import Reveal from "@/components/reveal";
import SectionTitle from "@/components/section-title";
import { projects } from "@/lib/data";

export default function Projects() {
  return (
    <section id="projects" className="section-space pt-6">
      <div className="container-shell">
        <Reveal>
          <SectionTitle
            eyebrow="Featured Projects"
            title="Spellbook entries & modern product builds"
            body="Selected work across AI products, tutoring systems, voice verification, and applied machine learning."
          />
        </Reveal>

        <div className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {projects.map((project, index) => (
            <Reveal key={project.title} delay={index * 0.05}>
              <article className="group flex h-full flex-col rounded-[28px] border border-yellow-200/10 bg-white/[0.04] p-6 transition duration-300 hover:-translate-y-1 hover:border-yellow-300/20 hover:bg-white/[0.06] hover:shadow-[0_16px_50px_rgba(0,0,0,0.35)]">
                <p className="font-cinzel text-xs uppercase tracking-[0.28em] text-yellow-200/65">Spellbook Entry</p>
                <h3 className="mt-3 min-h-[76px] text-3xl leading-tight text-yellow-50">{project.title}</h3>
                <p className="mt-4 flex-1 text-sm leading-8 text-white/68">{project.desc}</p>
                <div className="mt-5 rounded-3xl border border-yellow-200/10 bg-black/20 p-4 text-sm leading-7 text-yellow-100/80">
                  {project.stack}
                </div>
                <div className="mt-5 flex flex-wrap gap-3">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-yellow-200/15 bg-white/5 px-4 py-2 text-sm text-white/80 transition hover:text-yellow-300"
                  >
                    <Github size={16} /> GitHub
                  </a>
                  <a
                    href={project.demo}
                    className="inline-flex items-center gap-2 rounded-full bg-yellow-300 px-4 py-2 text-sm font-medium text-black transition hover:scale-[1.02]"
                  >
                    View More <ArrowUpRight size={16} />
                  </a>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
