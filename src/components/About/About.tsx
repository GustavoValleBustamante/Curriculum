import { CheckCircle2 } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { GlassCard } from "@/components/ui/GlassCard";
import { Badge } from "@/components/ui/Badge";
import { Reveal } from "@/components/ui/Reveal";
import { about } from "@/data/profile";

export function About() {
  return (
    <section id="about" className="py-24 sm:py-32">
      <Container>
        <Reveal>
          <SectionTitle eyebrow="Sobre mí" title="Quién soy y cómo trabajo" />
        </Reveal>

        <div className="grid gap-12 md:grid-cols-[1.1fr_0.9fr]">
          <Reveal delay={0.1}>
            <div className="space-y-5 text-base leading-relaxed text-slate-300">
              {about.bio.map((paragraph, i) => (
                <p key={i}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-6 flex flex-wrap gap-2">
              {about.values.map((value) => (
                <Badge key={value}>{value}</Badge>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.2}>
            <GlassCard>
              <h3 className="mb-5 text-lg font-semibold text-white">
                ¿Por qué trabajar conmigo?
              </h3>
              <ul className="space-y-3.5">
                {about.whyWorkWithMe.map((point) => (
                  <li key={point} className="flex items-center gap-3 text-sm text-slate-300">
                    <CheckCircle2 size={18} className="shrink-0 text-emerald-400" />
                    {point}
                  </li>
                ))}
              </ul>
            </GlassCard>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
