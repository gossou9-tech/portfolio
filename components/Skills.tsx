import Icon from "@/components/Icon";

export default function Skills() {
  return (
    <section
      id="skills"
      className="section-container min-h-screen scroll-mt-20 relative flex flex-col justify-center"
    >
      <div className="max-w-6xl w-full flex gap-6 mx-auto items-center min-h-screen">
        <div className="flex-1 glass bg-white/5 dark:bg-card-dark rounded-xl p-8 md:p-12 relative overflow-hidden w-full">
          <div className="absolute -top-24 -left-24 w-96 h-96 bg-primary/10 blur-[120px] rounded-full pointer-events-none animate-float" />
          <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-blue-500/10 blur-[120px] rounded-full pointer-events-none animate-float delay-500" />
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative z-10">
            <div className="flex flex-col items-center justify-center text-center lg:text-left reveal-on-scroll">
              <div className="relative w-full max-w-sm mb-8 lg:mb-0">
                <div className="skills-art-frame relative aspect-square flex items-center justify-center">
                  <img
                    alt="Futuristic Tech Hand"
                    className="w-full h-full object-contain"
                    src="/images/skills-tech-hand.png"
                  />
                </div>
              </div>
            </div>
            <div className="flex flex-col space-y-8 reveal-on-scroll delay-200">
              <div>
                <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-4">
                  Mes <span className="text-primary">Compétences</span>
                </h2>
                <p className="text-slate-600 dark:text-slate-400 leading-relaxed text-sm md:text-base">
                  Technicien réseaux orienté sécurité, avec une expérience pratique en administration,
                  segmentation et maintenance de réseaux informatiques. J’interviens également sur la
                  mise en place de solutions de vidéosurveillance IP et l’automatisation de tâches via
                  Python.
                </p>
              </div>
              <div className="space-y-6">
                <div className="group">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-primary">
                        <Icon name="support-agent" className="text-sm" />
                      </div>
                      <span className="font-medium">Support &amp; Dépannage</span>
                    </div>
                    <span className="text-xs font-semibold text-slate-500">65%</span>
                  </div>
                  <div className="progress-bar">
                    <div className="progress-fill progress-glow" data-progress="65" />
                  </div>
                </div>
                <div className="group">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-primary">
                        <Icon name="router" className="text-sm" />
                      </div>
                      <span className="font-medium">Administration &amp; Segmentation Réseau</span>
                    </div>
                    <span className="text-xs font-semibold text-slate-500">60%</span>
                  </div>
                  <div className="progress-bar">
                    <div className="progress-fill progress-glow" data-progress="60" />
                  </div>
                </div>
                <div className="group">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-primary">
                        <Icon name="settings-ethernet" className="text-sm" />
                      </div>
                      <span className="font-medium">VLAN, DHCP, NAT</span>
                    </div>
                    <span className="text-xs font-semibold text-slate-500">55%</span>
                  </div>
                  <div className="progress-bar">
                    <div className="progress-fill progress-glow" data-progress="55" />
                  </div>
                </div>
                <div className="group">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-primary">
                        <Icon name="alt-route" className="text-sm" />
                      </div>
                      <span className="font-medium">Routage &amp; Commutation</span>
                    </div>
                    <span className="text-xs font-semibold text-slate-500">55%</span>
                  </div>
                  <div className="progress-bar">
                    <div className="progress-fill progress-glow" data-progress="55" />
                  </div>
                </div>
                <div className="group">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-primary">
                        <Icon name="videocam" className="text-sm" />
                      </div>
                      <span className="font-medium">Vidéosurveillance IP</span>
                    </div>
                    <span className="text-xs font-semibold text-slate-500">60%</span>
                  </div>
                  <div className="progress-bar">
                    <div className="progress-fill progress-glow" data-progress="60" />
                  </div>
                </div>
                <div className="group">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-primary">
                        <Icon name="security" className="text-sm" />
                      </div>
                      <span className="font-medium">Sécurité Réseau de Base</span>
                    </div>
                    <span className="text-xs font-semibold text-slate-500">50%</span>
                  </div>
                  <div className="progress-bar">
                    <div className="progress-fill progress-glow" data-progress="50" />
                  </div>
                </div>
                <div className="group">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-primary">
                        <Icon name="code" className="text-sm" />
                      </div>
                      <span className="font-medium">Python (Automatisation)</span>
                    </div>
                    <span className="text-xs font-semibold text-slate-500">45%</span>
                  </div>
                  <div className="progress-bar">
                    <div className="progress-fill progress-glow" data-progress="45" />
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
