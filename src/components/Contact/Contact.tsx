import { Github, Linkedin, Mail } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { GlassCard } from "@/components/ui/GlassCard";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { profile } from "@/data/profile";

export function Contact() {
  return (
    <section id="contact" className="py-24 sm:py-32">
      <Container className="max-w-2xl">
        <Reveal>
          <SectionTitle
            eyebrow="Contacto"
            title="Hablemos"
            description="¿Tenés una oportunidad o un proyecto en mente? Escribime."
          />
        </Reveal>

        <Reveal delay={0.1}>
          <GlassCard className="flex flex-col items-center gap-4 py-10 text-center">
            <span className="flex h-12 w-12 items-center justify-center rounded-full bg-indigo-500/10 text-indigo-400">
              <Mail size={22} />
            </span>
            <div>
              <p className="text-sm text-slate-400">Escribime directamente a</p>
              <a
                href={`mailto:${profile.social.email}`}
                className="mt-1 inline-block text-xl font-semibold text-white transition-colors hover:text-indigo-400 sm:text-2xl"
              >
                {profile.social.email}
              </a>
            </div>
            <Button href={`mailto:${profile.social.email}`}>
              <Mail size={16} /> Enviar correo
            </Button>
          </GlassCard>
        </Reveal>

        <Reveal delay={0.2} className="mt-8 flex flex-wrap justify-center gap-4">
          <Button href={profile.social.github} target="_blank" rel="noreferrer" variant="outline">
            <Github size={16} /> GitHub
          </Button>
          <Button href={profile.social.linkedin} target="_blank" rel="noreferrer" variant="outline">
            <Linkedin size={16} /> LinkedIn
          </Button>
        </Reveal>
      </Container>
    </section>
  );
}
