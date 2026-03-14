import Reveal from "@/components/reveal";
import SectionTitle from "@/components/section-title";

export default function About() {
  return (
    <section id="about" className="section-space">
      <div className="container-shell grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
        <Reveal>
          <div className="glass-panel rounded-[30px] p-8 md:p-10">
            <SectionTitle eyebrow="About" title="The wizard behind the work" />
          </div>
        </Reveal>

        <Reveal delay={0.08}>
          <div className="soft-panel rounded-[30px] p-8 md:p-10">
            <p className="text-base leading-8 text-white/72">
              I enjoy building systems that combine thoughtful engineering with strong user experience. My work spans AI
              products, research systems, role-based web platforms, and mobile applications. I am especially interested
              in useful software—products that solve real problems while remaining elegant, scalable, and easy to use.
            </p>

            <div className="mt-6 grid gap-4 md:grid-cols-2">
              <div className="rounded-3xl border border-yellow-200/10 bg-black/20 p-5">
                <p className="font-cinzel text-xs uppercase tracking-[0.3em] text-yellow-200/65">Education</p>
                <h3 className="mt-2 text-2xl text-yellow-50">BSc in Computer Science & Engineering</h3>
                <p className="mt-2 text-sm leading-7 text-white/65">
                  Military Institute of Science and Technology (MIST), 2019–2025.
                </p>
                <p className="mt-2 text-sm leading-7 text-white/65">
                  Coursework includes algorithms, data structures, software engineering, machine learning, AI, data
                  science, cybersecurity, computer graphics, and distributed systems.
                </p>
              </div>

              <div className="rounded-3xl border border-yellow-200/10 bg-black/20 p-5">
                <p className="font-cinzel text-xs uppercase tracking-[0.3em] text-yellow-200/65">Thesis</p>
                <h3 className="mt-2 text-2xl text-yellow-50">Federated intrusion detection for edge computing</h3>
                <p className="mt-2 text-sm leading-7 text-white/65">
                  Focused on federated learning-based intrusion detection for edge environments, combining research depth
                  with practical evaluation.
                </p>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
