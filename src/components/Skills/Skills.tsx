import {
  SiJavascript,
  SiHtml5,
  SiCss,
  SiVuedotjs,
  SiBootstrap,
  SiTailwindcss,
  SiNodedotjs,
  SiLaravel,
  SiSymfony,
  SiPhp,
  SiPython,
  SiPostgresql,
  SiMysql,
  SiMongodb,
  SiSqlite,
  SiGit,
  SiDocker,
} from "react-icons/si";
import { Code2 } from "lucide-react";
import type { ElementType } from "react";
import { Container } from "@/components/ui/Container";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { Reveal } from "@/components/ui/Reveal";
import { staggerContainer, fadeUp } from "@/lib/animations";
import { motion } from "framer-motion";
import { techStack, type TechItem } from "@/data/profile";

// react-icons ships no brand icon for VS Code (trademark policy), so it
// falls back to a generic Lucide icon instead of a brand mark. Left untyped
// beyond ElementType: react-icons and lucide-react components carry
// incompatible generic `propTypes` statics that make a precise shared prop
// type unworkable for a simple lookup map.
const iconMap: Record<string, ElementType> = {
  javascript: SiJavascript,
  html: SiHtml5,
  css: SiCss,
  vue: SiVuedotjs,
  bootstrap: SiBootstrap,
  tailwind: SiTailwindcss,
  node: SiNodedotjs,
  laravel: SiLaravel,
  symfony: SiSymfony,
  php: SiPhp,
  python: SiPython,
  postgresql: SiPostgresql,
  mysql: SiMysql,
  mongodb: SiMongodb,
  sqlite: SiSqlite,
  git: SiGit,
  docker: SiDocker,
  vscode: Code2,
};

export function Skills() {
  return (
    <section id="skills" className="py-24 sm:py-32">
      <Container>
        <Reveal>
          <SectionTitle
            eyebrow="Tecnologías"
            title="Con qué trabajo"
            description="Un stack enfocado en construir productos completos, del frontend a la base de datos."
          />
        </Reveal>

        <div className="space-y-12">
          {Object.entries(techStack).map(([category, items], i) => (
            <Reveal key={category} delay={i * 0.05}>
              <h3 className="mb-5 text-sm font-medium uppercase tracking-widest text-slate-400">
                {category}
              </h3>
              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                variants={staggerContainer}
                className="flex flex-wrap gap-3"
              >
                {items.map((item) => (
                  <TechBadge key={item.name} item={item} />
                ))}
              </motion.div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}

function TechBadge({ item }: { item: TechItem }) {
  const Icon = iconMap[item.icon];

  return (
    <motion.div
      variants={fadeUp}
      className="group flex items-center gap-2.5 rounded-xl border border-white/10 bg-slate-900/60 px-4 py-3 text-sm font-medium text-slate-300 transition-all duration-300 hover:-translate-y-1 hover:border-indigo-400/40 hover:text-white hover:shadow-lg hover:shadow-indigo-500/10"
    >
      {Icon && (
        <Icon
          size={18}
          className="text-slate-400 transition-colors group-hover:text-indigo-400"
          aria-hidden
        />
      )}
      {item.name}
    </motion.div>
  );
}
