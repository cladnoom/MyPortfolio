import Image from "next/image";
import { ArrowDown, Github, Mail, MapPin } from "lucide-react";
import { heroStats } from "@/lib/data";
import Reveal from "@/components/reveal";

export default function Hero() {
  return (
    <section id="top" className="section-space pt-10 md:pt-16">
      <div className="container-shell grid items-center gap-10 lg:grid-cols-[1.12fr_0.88fr]">
        <Reveal>
          <div>
            <div className="mb-5 inline-flex rounded-full border border-yellow-200/15 bg-yellow-300/10 px-4 py-1.5">
              <span className="font-cinzel text-xs uppercase tracking-[0.3em] text-yellow-100/80">
                Mischief Managed
              </span>
            </div>

            <h1 className="max-w-4xl text-5xl leading-[0.96] text-yellow-50 sm:text-6xl lg:text-7xl">
              Building intelligent products with a little bit of magic.
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-8 text-white/72 md:text-lg">
              Computer Science and Engineering graduate from MIST with hands-on work in artificial intelligence,
              machine learning, cybersecurity, and full-stack product development. I care about building systems
              that are useful, polished, and technically grounded.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-4 text-sm text-white/70">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/8 bg-white/4 px-4 py-2">
                <MapPin size={16} className="text-yellow-300" /> Dhaka, Bangladesh
              </span>
              <a href="mailto:shadmanrafid93@gmail.com" className="gold-link inline-flex items-center gap-2">
                <Mail size={16} /> shadmanrafid93@gmail.com
              </a>
            </div>

            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href="#projects"
                className="rounded-full bg-yellow-300 px-6 py-3 text-sm font-semibold text-black transition hover:scale-[1.02]"
              >
                Explore Projects
              </a>
              <a
                href="#contact"
                className="rounded-full border border-yellow-200/20 bg-white/5 px-6 py-3 text-sm font-semibold text-yellow-50 transition hover:bg-white/10"
              >
                Send an Owl
              </a>
            </div>

            <div className="mt-8 flex items-center gap-5 text-white/60">
              <a href="https://github.com/cladnoom" className="transition hover:text-yellow-300" aria-label="GitHub">
                <Github />
              </a>
              <a href="mailto:shadmanrafid93@gmail.com" className="transition hover:text-yellow-300" aria-label="Email">
                <Mail />
              </a>
              <a href="#about" className="transition hover:text-yellow-300" aria-label="Scroll down">
                <ArrowDown />
              </a>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.12}>
          <div className="glass-panel magic-glow relative overflow-hidden rounded-[32px] p-5 sm:p-6">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(212,175,55,0.12),transparent_32%)]" />
            <div className="relative">
              <div className="overflow-hidden rounded-[24px] border border-yellow-200/10 bg-black/20">
                <Image
                  src="/profile.png"
                  alt="Profile placeholder for Shadman Rafid"
                  width={900}
                  height={1050}
                  priority
                  className="h-[440px] w-full object-cover"
                />
              </div>

              <div className="mt-5 grid grid-cols-2 gap-4">
                {heroStats.map((item) => (
                  <div key={item.label} className="rounded-2xl border border-yellow-200/10 bg-black/25 p-4">
                    <p className="text-2xl font-semibold text-yellow-300 md:text-3xl">{item.value}</p>
                    <p className="mt-1 text-sm text-white/70">{item.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
