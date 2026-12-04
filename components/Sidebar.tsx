import Icon from "@/components/Icon";

export default function Sidebar() {
  return (
    <>
      <aside className="fixed left-8 top-1/2 -translate-y-1/2 z-50 hidden md:block">
        <nav className="glass-card px-3 py-6 rounded-full flex flex-col gap-6 items-center shadow-glass border-white/5">
          <a
            className="nav-item p-2 rounded-full text-slate-400 hover:text-primary transition-all duration-300 group flex items-center justify-center"
            href="#hero"
            data-target="hero"
            aria-label="Accueil"
          >
            <Icon name="home" className="text-[24px]" />
          </a>
          <a
            className="nav-item p-2 rounded-full text-slate-400 hover:text-primary transition-all duration-300 group flex items-center justify-center"
            href="#skills"
            data-target="skills"
            aria-label="Compétences"
          >
            <Icon name="terminal" className="text-[24px]" />
          </a>
          <a
            className="nav-item p-2 rounded-full text-slate-400 hover:text-primary transition-all duration-300 group flex items-center justify-center"
            href="#projects"
            data-target="projects"
            aria-label="Projets"
          >
            <Icon name="architecture" className="text-[24px]" />
          </a>
          <a
            className="nav-item p-2 rounded-full text-slate-400 hover:text-primary transition-all duration-300 group flex items-center justify-center"
            href="#education"
            data-target="education"
            aria-label="Formation"
          >
            <Icon name="school" className="text-[24px]" />
          </a>
          <a
            className="nav-item p-2 rounded-full text-slate-400 hover:text-primary transition-all duration-300 group flex items-center justify-center"
            href="#languages"
            data-target="languages"
            aria-label="Langues"
          >
            <Icon name="translate" className="text-[24px]" />
          </a>
          {/* Contact placeholder */}
          <a
            className="nav-item p-2 rounded-full text-slate-400 hover:text-primary transition-all duration-300 group flex items-center justify-center"
            href="#contact"
            data-target="contact"
            aria-label="Contact"
          >
            <Icon name="mail" className="text-[24px]" />
          </a>
        </nav>
      </aside>

      {/* Mobile Navigation (Bottom) */}
      <div className="md:hidden fixed bottom-6 left-1/2 -translate-x-1/2 flex gap-4 glass-card px-6 py-3 rounded-full border border-white/20 z-50">
        <a className="nav-item text-slate-400 hover:text-primary" href="#hero" data-target="hero" aria-label="Accueil">
          <Icon name="home" />
        </a>
        <a className="nav-item text-slate-400 hover:text-primary" href="#skills" data-target="skills" aria-label="Compétences">
          <Icon name="terminal" />
        </a>
        <a
          className="nav-item text-slate-400 hover:text-primary"
          href="#projects"
          data-target="projects"
          aria-label="Projets"
        >
          <Icon name="architecture" />
        </a>
        <a
          className="nav-item text-slate-400 hover:text-primary"
          href="#education"
          data-target="education"
          aria-label="Formation"
        >
          <Icon name="school" />
        </a>
        <a
          className="nav-item text-slate-400 hover:text-primary"
          href="#languages"
          data-target="languages"
          aria-label="Langues"
        >
          <Icon name="translate" />
        </a>
      </div>
    </>
  );
}
