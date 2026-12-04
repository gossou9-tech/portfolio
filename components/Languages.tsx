export default function Languages() {
  return (
    <section
      id="languages"
      className="section-container min-h-screen scroll-mt-20 relative flex flex-col justify-center"
    >
      <div className="glass-panel relative w-full max-w-5xl aspect-[16/9] rounded-3xl overflow-hidden shadow-2xl flex mx-auto">
        <div className="absolute -top-24 -left-24 w-96 h-96 bg-primary opacity-10 blur-[100px] rounded-full animate-float" />
        <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-blue-600 opacity-10 blur-[100px] rounded-full animate-float delay-500" />

        <div className="flex-1 p-12 flex flex-col z-10">
          <header className="text-center mb-12 reveal-on-scroll">
            <h1 className="text-4xl md:text-5xl font-display font-bold text-slate-900 dark:text-white mb-2 neon-glow">Langues</h1>
            <p className="text-slate-500 dark:text-slate-400 text-sm">Les langues que je pratique et mon niveau de compétence</p>
          </header>
          <div className="flex-1 flex items-center justify-center">
            <div className="w-full max-w-2xl space-y-8 bg-white/5 p-8 rounded-2xl border border-white/10 backdrop-blur-sm reveal-on-scroll delay-200">
              <div className="flex items-center gap-6">
                <div className="w-16 flex-shrink-0 text-right">
                  <span className="block text-xl font-bold dark:text-white">FR</span>
                  <span className="text-[10px] uppercase tracking-wider text-slate-400 font-semibold">Native</span>
                </div>
                <div className="flex-1 space-y-2">
                  <div className="flex justify-between items-end">
                    <span className="text-lg font-medium dark:text-white">Français</span>
                    <span className="text-xs font-mono text-primary">Langue principale</span>
                  </div>
                  <div className="h-2 w-full bg-white/10 rounded-full overflow-hidden">
                    <div className="h-full bg-primary progress-fill progress-glow rounded-full" data-progress="100" />
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-6">
                <div className="w-16 flex-shrink-0 text-right">
                  <span className="block text-xl font-bold dark:text-white">EN</span>
                  <span className="text-[10px] uppercase tracking-wider text-slate-400 font-semibold">Tech</span>
                </div>
                <div className="flex-1 space-y-2">
                  <div className="flex justify-between items-end">
                    <span className="text-lg font-medium dark:text-white">Anglais</span>
                    <span className="text-xs font-mono text-primary">Technique / Informatique</span>
                  </div>
                  <div className="h-2 w-full bg-white/10 rounded-full overflow-hidden">
                    <div className="h-full bg-primary progress-fill progress-glow rounded-full" data-progress="75" />
                  </div>
                </div>
              </div>
            </div>
          </div>
          <footer className="mt-8 text-center">
            <p className="text-slate-500 dark:text-slate-400 text-xs italic">Amélioration continue des compétences linguistiques</p>
          </footer>
        </div>
      </div>
    </section>
  );
}
