import { GraduationCap, Briefcase, BookOpen, Award, Rocket } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { Badge } from "@/components/ui/Badge";
import { Reveal } from "@/components/ui/Reveal";
import { experience, type ExperienceType } from "@/data/profile";

const typeMeta: Record<ExperienceType, { label: string; icon: LucideIcon }> = {
  academic: { label: "Académico", icon: GraduationCap },
  freelance: { label: "Freelance", icon: Briefcase },
  "self-taught": { label: "Autodidacta", icon: BookOpen },
  course: { label: "Curso", icon: Award },
  bootcamp: { label: "Bootcamp", icon: Rocket },
};

export function Experience() {
  return (
    <section id="experience" className="py-24 sm:py-32">
      <Container>
        <Reveal>
          <SectionTitle
            eyebrow="Experiencia"
            title="Cómo llegué hasta acá"
            description="Sin experiencia laboral formal todavía, pero con un camino consistente de formación y práctica real."
          />
        </Reveal>

        <ol className="relative border-l border-white/10 pl-8">
          {experience.map((item, i) => {
            const meta = typeMeta[item.type];
            const Icon = meta.icon;
            return (
              <Reveal key={item.id} delay={i * 0.08} className="mb-10 last:mb-0">
                <li className="relative">
                  <span className="absolute -left-[41px] top-1.5 h-3 w-3 rounded-full bg-indigo-500 ring-4 ring-slate-950" />
                  <div className="flex flex-wrap items-center gap-3">
                    <Icon size={16} className="text-indigo-400" aria-hidden />
                    <h3 className="text-base font-semibold text-white">{item.title}</h3>
                    <Badge>{meta.label}</Badge>
                  </div>
                  <p className="mt-1 text-sm text-slate-400">
                    {item.place} · {item.period}
                  </p>
                  <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-300">
                    {item.description}
                  </p>
                </li>
              </Reveal>
            );
          })}
        </ol>
      </Container>
    </section>
  );
}
