import {
  MessageCircle,
  Users,
  Lightbulb,
  GraduationCap,
  ShieldCheck,
  Brain,
  type LucideIcon,
} from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { GlassCard } from "@/components/ui/GlassCard";
import { Reveal } from "@/components/ui/Reveal";
import { softSkills } from "@/data/profile";

const iconMap: Record<string, LucideIcon> = {
  MessageCircle,
  Users,
  Lightbulb,
  GraduationCap,
  ShieldCheck,
  Brain,
};

export function SoftSkills() {
  return (
    <section id="soft-skills" className="py-24 sm:py-32">
      <Container>
        <Reveal>
          <SectionTitle eyebrow="Soft Skills" title="Cómo trabajo con otros" />
        </Reveal>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {softSkills.map((skill, i) => {
            const Icon = iconMap[skill.icon];
            return (
              <Reveal key={skill.id} delay={i * 0.06}>
                <GlassCard>
                  <Icon size={22} className="text-indigo-400" aria-hidden />
                  <h3 className="mt-4 text-base font-semibold text-white">{skill.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-400">
                    {skill.description}
                  </p>
                </GlassCard>
              </Reveal>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
