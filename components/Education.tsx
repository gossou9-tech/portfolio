import Icon from "@/components/Icon";

export default function Education() {
  return (
    <section
      id="education"
      className="section-container min-h-screen scroll-mt-20 relative flex flex-col justify-center"
    >
      <div className="relative w-full h-screen p-4 md:p-8 flex items-center justify-center">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-primary/20 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-blue-600/10 rounded-full blur-[140px] pointer-events-none" />

        <div className="relative w-full max-w-6xl h-[85vh] glass-card rounded-3xl overflow-hidden flex flex-col md:flex-row shadow-2xl">
          <div className="flex-1 flex flex-col relative overflow-hidden">
            <header className="p-8 md:p-12 text-center">
              <div className="inline-flex items-center justify-center p-3 bg-primary/10 rounded-2xl mb-4 text-primary">
                <Icon name="school" className="text-3xl" />
              </div>
              <h1 className="text-3xl md:text-4xl font-display font-bold text-slate-900 dark:text-white">Éducation</h1>
              <p className="text-slate-500 dark:text-slate-400 mt-2">Mon parcours académique et certifications</p>
            </header>
            <div className="flex-1 overflow-y-auto px-8 md:px-12 pb-12 custom-scrollbar">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 h-full">
                <div className="space-y-6">
                  <div className="flex items-center gap-2 mb-6 text-primary">
                    <Icon name="auto-stories" />
                    <h2 className="text-xl font-display font-semibold text-slate-900 dark:text-slate-100 uppercase tracking-wider">Formations</h2>
                  </div>

                  <div className="glass-card p-6 rounded-2xl border border-white/5 hover:border-primary/30 transition-all group">
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 rounded-xl bg-blue-900/40 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                        <Icon name="dns" className="text-primary" />
                      </div>
                      <div className="flex-1">
                        <div className="flex justify-between items-start">
                          <h3 className="font-semibold text-slate-900 dark:text-white">Formation Cisco CCNA</h3>
                          <span className="text-xs font-medium px-2 py-1 bg-white/5 rounded-md text-slate-400">Oct 2025 - Jan 2026</span>
                        </div>
                        <p className="text-primary text-sm font-medium mt-1">CCNA Cotonou, St-Rita, Benin</p>
                        <p className="text-slate-500 dark:text-slate-400 text-sm mt-2">
                          Fondamentaux des réseaux et de la sécurité. Routage, switching, VLAN, DHCP, NAT.
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="glass-card p-6 rounded-2xl border border-white/5 hover:border-primary/30 transition-all group">
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 rounded-xl bg-purple-900/40 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                        <Icon name="school" className="text-purple-400" />
                      </div>
                      <div className="flex-1">
                        <div className="flex justify-between items-start">
                          <h3 className="font-semibold text-slate-900 dark:text-white leading-tight">Licence Pro Réseaux &amp; Télécoms</h3>
                          <span className="text-xs font-medium px-2 py-1 bg-white/5 rounded-md text-slate-400">2022 - 2025</span>
                        </div>
                        <p className="text-primary text-sm font-medium mt-1">GASA Formation Gbegamey</p>
                        <div className="mt-3 flex items-center gap-1 text-xs text-slate-500">
                          <Icon name="location" className="text-sm" />
                          <span>Benin</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="glass-card p-6 rounded-2xl border border-white/5 hover:border-primary/30 transition-all group">
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 rounded-xl bg-emerald-900/40 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                        <Icon name="build" className="text-emerald-400" />
                      </div>
                      <div className="flex-1">
                        <div className="flex justify-between items-start">
                          <h3 className="font-semibold text-slate-900 dark:text-white leading-tight">Technicien Industriel (DTI/IMI)</h3>
                          <span className="text-xs font-medium px-2 py-1 bg-white/5 rounded-md text-slate-400">2020 - 2022</span>
                        </div>
                        <p className="text-primary text-sm font-medium mt-1">Lycée Technique Coulibaly</p>
                        <p className="text-slate-500 dark:text-slate-400 text-sm mt-2">Installation et Maintenance en Informatique</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="space-y-6">
                  <div className="flex items-center gap-2 mb-6 text-primary">
                    <Icon name="workspace-premium" />
                    <h2 className="text-xl font-display font-semibold text-slate-900 dark:text-slate-100 uppercase tracking-wider">Certifications</h2>
                  </div>
                  <div className="glass-card p-6 rounded-2xl border border-white/5 hover:border-primary/30 transition-all group flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-xl bg-orange-900/40 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                        <Icon name="shield" className="text-orange-400" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-slate-900 dark:text-white leading-tight">Network Defense</h3>
                        <p className="text-slate-500 text-sm">Badge Officiel - Cisco Academy</p>
                      </div>
                    </div>
                    <span className="text-xs font-medium px-3 py-1 bg-white/5 rounded-full text-slate-400">Jan 2025</span>
                  </div>
                  <div className="glass-card p-6 rounded-2xl border border-white/5 hover:border-primary/30 transition-all group flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-xl bg-blue-900/40 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                        <Icon name="menu-book" className="text-blue-400" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-slate-900 dark:text-white leading-tight">Fondamentaux Réseaux</h3>
                        <p className="text-slate-500 text-sm">Cours suivis - Cisco Academy</p>
                      </div>
                    </div>
                    <span className="text-xs font-medium px-3 py-1 bg-white/5 rounded-full text-slate-400">2025</span>
                  </div>
                  <div className="mt-8 p-4 rounded-2xl border border-dashed border-primary/20 bg-primary/5 text-center">
                    <p className="text-sm text-primary/80 font-medium flex items-center justify-center gap-2">
                      <Icon name="trending-up" className="text-sm" />
                      Toujours en train d&apos;apprendre et d&apos;évoluer
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
