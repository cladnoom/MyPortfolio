import Reveal from "@/components/reveal";
import SectionTitle from "@/components/section-title";
import { research } from "@/lib/data";

export default function Research() {
  return (
    <section id="research" className="section-space pt-6">
      <div className="container-shell">
        <Reveal>
          <SectionTitle
            eyebrow="Research"
            title="Research with real-world direction"
            body="My research interests center on applied machine learning, cybersecurity, and practical system design."
          />
        </Reveal>

        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {research.map((item, index) => (
            <Reveal key={item.title} delay={index * 0.08}>
              <article className="glass-panel h-full rounded-[30px] p-8 md:p-9">
                <p className="font-cinzel text-xs uppercase tracking-[0.3em] text-yellow-200/65">{item.meta}</p>
                <h3 className="mt-3 text-3xl leading-tight text-yellow-50">{item.title}</h3>
                <p className="mt-5 text-base leading-8 text-white/68">{item.body}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
