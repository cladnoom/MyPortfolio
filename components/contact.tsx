import { ArrowUpRight } from "lucide-react";
import Reveal from "@/components/reveal";
import SectionTitle from "@/components/section-title";
import { links } from "@/lib/data";

export default function Contact() {
  return (
    <section id="contact" className="section-space pt-6">
      <div className="container-shell">
        <Reveal>
          <div className="magic-glow rounded-[34px] border border-yellow-200/15 bg-[linear-gradient(180deg,rgba(212,175,55,0.12),rgba(16,12,20,0.96))] p-8 md:p-12">
            <SectionTitle
              eyebrow="Contact"
              title="Send an owl. Let’s build something extraordinary."
              body="Open to frontend, full-stack, AI product, and research-oriented opportunities."
            />

            <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
              {links.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target={link.href.startsWith("http") ? "_blank" : undefined}
                  rel={link.href.startsWith("http") ? "noreferrer" : undefined}
                  className="rounded-[24px] border border-yellow-200/12 bg-black/20 p-5 transition hover:border-yellow-300/25 hover:bg-black/28"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="font-cinzel text-xs uppercase tracking-[0.28em] text-yellow-200/65">{link.label}</p>
                      <p className="mt-3 break-all text-sm leading-7 text-white/78">{link.value}</p>
                    </div>
                    <ArrowUpRight className="mt-1 text-yellow-300" size={16} />
                  </div>
                </a>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
