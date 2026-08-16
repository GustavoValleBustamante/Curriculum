import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { X, Github, ExternalLink, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { Carousel } from "@/components/ui/Carousel";
import { useLockBodyScroll } from "@/hooks/useLockBodyScroll";
import { resolveAsset } from "@/lib/assets";
import type { Project } from "@/data/projects";

export function ProjectModal({
  project,
  onClose,
}: {
  project: Project;
  onClose: () => void;
}) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  useLockBodyScroll(true);

  useEffect(() => {
    closeButtonRef.current?.focus();

    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);

  const images = project.images.map(resolveAsset).filter((url): url is string => !!url);

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="fixed inset-0 z-[60] flex items-center justify-center p-4"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
    >
      <button
        aria-label="Cerrar"
        className="absolute inset-0 bg-slate-950/80 backdrop-blur-sm"
        onClick={onClose}
      />

      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 16 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 16 }}
        transition={{ duration: 0.25, ease: "easeOut" }}
        className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-white/10 bg-slate-900 shadow-2xl"
      >
        <button
          ref={closeButtonRef}
          onClick={onClose}
          aria-label="Cerrar proyecto"
          className="absolute right-4 top-4 z-10 rounded-full bg-slate-950/70 p-2 text-slate-300 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400"
        >
          <X size={18} />
        </button>

        <Carousel images={images} alt={project.title} className="aspect-video w-full" />

        <div className="p-6 sm:p-8">
          <p className="mb-1 text-xs font-medium uppercase tracking-widest text-indigo-400">
            {project.eyebrow} · {project.year}
          </p>
          <h2 id="project-modal-title" className="text-xl font-semibold text-white">
            {project.title}
          </h2>
          <p className="mt-1 text-sm text-slate-400">{project.role}</p>

          <p className="mt-4 text-sm leading-relaxed text-slate-300">
            {project.longDescription}
          </p>

          <h3 className="mb-3 mt-6 text-sm font-medium uppercase tracking-widest text-slate-400">
            Funcionalidades clave
          </h3>
          <ul className="space-y-2.5">
            {project.features.map((point) => (
              <li key={point} className="flex gap-2.5 text-sm text-slate-300">
                <CheckCircle2 size={16} className="mt-0.5 shrink-0 text-emerald-400" />
                {point}
              </li>
            ))}
          </ul>

          <div className="mt-6 flex flex-wrap gap-2">
            {project.stack.map((tech) => (
              <Badge key={tech}>{tech}</Badge>
            ))}
          </div>

          {(project.github || project.demo) && (
            <div className="mt-8 flex flex-wrap gap-3">
              {project.github && (
                <Button href={project.github} target="_blank" rel="noreferrer" variant="outline">
                  <Github size={16} /> GitHub
                </Button>
              )}
              {project.demo && (
                <Button href={project.demo} target="_blank" rel="noreferrer">
                  <ExternalLink size={16} /> Web
                </Button>
              )}
            </div>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
}
