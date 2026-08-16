import type { ReactNode } from "react";
import { motion } from "framer-motion";
import { TypeAnimation } from "react-type-animation";
import { Github, Linkedin, Mail, ArrowDown } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { profile } from "@/data/profile";
import avatar from "@/assets/images/profile/gustavo_valle_bustamante.png";

const typeSequence = profile.roles.flatMap((role) => [role, 1800]);

export function Hero() {
  return (
    <section
      id="hero"
      className="relative flex min-h-screen items-center overflow-hidden pt-24"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(99,102,241,0.12),transparent_50%),radial-gradient(circle_at_80%_60%,rgba(34,211,238,0.1),transparent_50%)]"
      />

      <Container className="relative grid items-center gap-12 md:grid-cols-[1.2fr_0.8fr]">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
        >
          <p className="mb-4 text-sm font-medium uppercase tracking-widest text-indigo-400">
            {profile.title}
          </p>
          <h1 className="text-4xl font-semibold text-white sm:text-5xl lg:text-6xl">
            Hola, soy <span className="text-gradient">{profile.name}</span>
          </h1>
          <div className="mt-4 h-8 text-xl font-medium text-slate-300 sm:text-2xl">
            <TypeAnimation
              sequence={typeSequence}
              wrapper="span"
              repeat={Infinity}
              cursor
              speed={50}
            />
          </div>

          <div className="mt-8 flex flex-wrap gap-4">
            <Button href="#projects">Ver proyectos</Button>
            {/* <Button href="/cv/CV.pdf" download variant="outline">
              Descargar CV
            </Button> */}
          </div>

          <div className="mt-10 flex items-center gap-5">
            <SocialIcon href={profile.social.github} label="GitHub">
              <Github size={20} />
            </SocialIcon>
            <SocialIcon href={profile.social.linkedin} label="LinkedIn">
              <Linkedin size={20} />
            </SocialIcon>
            <SocialIcon href={`mailto:${profile.social.email}`} label="Correo">
              <Mail size={20} />
            </SocialIcon>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, ease: "easeOut", delay: 0.15 }}
          className="relative mx-auto w-full max-w-sm"
        >
          <div className="absolute -inset-4 rounded-3xl bg-gradient-to-br from-indigo-500/20 to-cyan-400/20 blur-2xl" />
          <img
            src={avatar}
            alt={`Foto de perfil de ${profile.name}`}
            className="relative w-full rounded-3xl border border-white/10 shadow-2xl shadow-black/40"
          />
        </motion.div>
      </Container>

      <motion.a
        href="#about"
        aria-label="Ir a la sección Sobre mí"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-slate-500 hover:text-slate-300"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
      >
        <ArrowDown size={22} />
      </motion.a>
    </section>
  );
}

function SocialIcon({
  href,
  label,
  children,
}: {
  href: string;
  label: string;
  children: ReactNode;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      aria-label={label}
      className="rounded-full border border-white/10 p-2.5 text-slate-400 transition-colors hover:border-indigo-400/50 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400"
    >
      {children}
    </a>
  );
}
