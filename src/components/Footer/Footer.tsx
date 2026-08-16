import { Container } from "@/components/ui/Container";
import { profile } from "@/data/profile";

export function Footer() {
  return (
    <footer className="border-t border-white/10 py-8">
      <Container className="flex flex-col items-center justify-between gap-2 text-sm text-slate-500 sm:flex-row">
        <p>
          {profile.name} © {new Date().getFullYear()}
        </p>
        {/* <p>Hecho con React + Tailwind</p> */}
      </Container>
    </footer>
  );
}
