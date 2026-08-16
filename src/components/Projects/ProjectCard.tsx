import Tilt from "react-parallax-tilt";
import { ArrowUpRight } from "lucide-react";
import { GlassCard } from "@/components/ui/GlassCard";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Carousel } from "@/components/ui/Carousel";
import { resolveAsset } from "@/lib/assets";
import type { Project } from "@/data/projects";

const VISIBLE_STACK = 4;

export function ProjectCard({
  project,
  onOpen,
}: {
  project: Project;
  onOpen: () => void;
}) {
  const images = project.images.map(resolveAsset).filter((url): url is string => !!url);
  const visibleStack = project.stack.slice(0, VISIBLE_STACK);
  const extraStack = project.stack.length - visibleStack.length;

  return (
    <Tilt
      tiltMaxAngleX={6}
      tiltMaxAngleY={6}
      glareEnable
      glareMaxOpacity={0.06}
      glareColor="#6366f1"
      className="h-full"
    >
      <GlassCard className="flex h-full flex-col overflow-hidden p-0">
        <Carousel images={images} alt={project.title} autoPlay className="aspect-video w-full" />

        <div className="flex flex-1 flex-col p-6">
          <p className="mb-1 text-xs font-medium uppercase tracking-widest text-indigo-400">
            {project.eyebrow}
          </p>
          <h3 className="text-lg font-semibold text-white">{project.title}</h3>
          <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-400">
            {project.description}
          </p>

          <div className="mt-4 flex flex-wrap gap-2">
            {visibleStack.map((tech) => (
              <Badge key={tech}>{tech}</Badge>
            ))}
            {extraStack > 0 && <Badge>+{extraStack}</Badge>}
          </div>

          <Button
            onClick={onOpen}
            variant="ghost"
            className="mt-5 self-start !px-0 hover:!bg-transparent"
          >
            Ver más <ArrowUpRight size={16} />
          </Button>
        </div>
      </GlassCard>
    </Tilt>
  );
}
