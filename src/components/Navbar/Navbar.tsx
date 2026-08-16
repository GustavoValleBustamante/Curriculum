import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { useScrollSpy } from "@/hooks/useScrollSpy";

const links = [
  { id: "hero", label: "Inicio" },
  { id: "about", label: "Sobre mí" },
  { id: "skills", label: "Tecnologías" },
  { id: "projects", label: "Proyectos" },
  { id: "contact", label: "Contacto" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const activeId = useScrollSpy(links.map((l) => l.id));

  useEffect(() => {
    function handleScroll() {
      setScrolled(window.scrollY > 24);
    }
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "border-b border-white/10 bg-slate-950/70 shadow-lg shadow-black/20 backdrop-blur-md"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <Container className="flex h-16 items-center justify-between">
        <a href="#hero" className="text-sm font-semibold tracking-tight text-white">
          <span className="text-gradient">{"</>"}</span> Portafolio
        </a>

        <nav className="hidden items-center gap-8 md:flex" aria-label="Navegación principal">
          {links.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              className={`text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 rounded ${
                activeId === link.id ? "text-white" : "text-slate-400 hover:text-white"
              }`}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden md:block">
          <Button href="/cv/Curriculum.pdf" download variant="outline" className="!py-2 !text-xs">
            Descargar CV
          </Button>
        </div>

        <button
          type="button"
          onClick={() => setMenuOpen((v) => !v)}
          className="rounded-md p-2 text-slate-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 md:hidden"
          aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"}
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </Container>

      {menuOpen && (
        <nav
          className="border-t border-white/10 bg-slate-950/95 px-6 py-4 backdrop-blur-md md:hidden"
          aria-label="Navegación móvil"
        >
          <ul className="flex flex-col gap-4">
            {links.map((link) => (
              <li key={link.id}>
                <a
                  href={`#${link.id}`}
                  onClick={() => setMenuOpen(false)}
                  className={`block text-sm font-medium ${
                    activeId === link.id ? "text-white" : "text-slate-400"
                  }`}
                >
                  {link.label}
                </a>
              </li>
            ))}
            <li>
              <Button href="/cv/Curriculum.pdf" download variant="outline" className="w-full !py-2 !text-xs">
                Descargar CV
              </Button>
            </li>
          </ul>
        </nav>
      )}
    </motion.header>
  );
}
