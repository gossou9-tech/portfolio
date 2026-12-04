import Icon from "@/components/Icon";

export default function Contact() {
  return (
    <section
      id="contact"
      className="section-container min-h-screen scroll-mt-20 relative flex flex-col justify-center"
    >
      <div className="max-w-6xl w-full flex gap-6 mx-auto items-center min-h-screen">
        <div className="flex-1 glass bg-white/5 dark:bg-card-dark rounded-xl p-8 md:p-12 relative overflow-hidden w-full">
          <div className="absolute -top-24 -left-24 w-96 h-96 bg-primary/10 blur-[120px] rounded-full pointer-events-none animate-float" />
          <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-blue-500/10 blur-[120px] rounded-full pointer-events-none animate-float delay-200" />

          <div className="relative z-10 flex flex-col items-center justify-center text-center">
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 dark:text-white mb-4 reveal-on-scroll">
              Me <span className="text-primary">Contacter</span>
            </h2>
            <p className="text-slate-600 dark:text-slate-400 mb-12 max-w-lg mx-auto reveal-on-scroll delay-100">
              Disponible pour des projets freelance et opportunités professionnelles.
              Discutons ensemble de vos besoins en réseau et sécurité.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-2xl">
              <a
                href="mailto:godsonzinsou9@gmail.com"
                className="group relative p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-primary/50 hover:bg-primary/5 transition-all duration-300 reveal-on-scroll delay-200"
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-red-500/10 flex items-center justify-center text-red-500 group-hover:scale-110 transition-transform duration-300">
                    <Icon name="mail" className="text-2xl" />
                  </div>
                  <div className="text-left">
                    <h3 className="font-bold text-slate-900 dark:text-white">Email</h3>
                    <p className="text-sm text-slate-500 group-hover:text-primary transition-colors">godsonzinsou9@gmail.com</p>
                  </div>
                </div>
              </a>

              <a
                href="https://github.com/gossou9-tech"
                target="_blank"
                rel="noopener noreferrer"
                className="group relative p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-white/30 hover:bg-white/5 transition-all duration-300 reveal-on-scroll delay-300"
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-slate-800/50 flex items-center justify-center text-white group-hover:scale-110 transition-transform duration-300">
                    <Icon name="code" className="text-2xl" />
                  </div>
                  <div className="text-left">
                    <h3 className="font-bold text-slate-900 dark:text-white">GitHub</h3>
                    <p className="text-sm text-slate-500 group-hover:text-primary transition-colors">@gossou9-tech</p>
                  </div>
                </div>
              </a>

              <a
                href="https://wa.me/2290140936008"
                target="_blank"
                rel="noopener noreferrer"
                className="group relative p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-green-500/50 hover:bg-green-500/5 transition-all duration-300 reveal-on-scroll delay-400"
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-green-500/10 flex items-center justify-center text-green-500 group-hover:scale-110 transition-transform duration-300">
                    <Icon name="chat" className="text-2xl" />
                  </div>
                  <div className="text-left">
                    <h3 className="font-bold text-slate-900 dark:text-white">WhatsApp</h3>
                    <p className="text-sm text-slate-500 group-hover:text-primary transition-colors">Discuter maintenant</p>
                  </div>
                </div>
              </a>

              <div className="group relative p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-blue-600/50 hover:bg-blue-600/5 transition-all duration-300 reveal-on-scroll delay-500 cursor-default">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-blue-600/10 flex items-center justify-center text-blue-600 group-hover:scale-110 transition-transform duration-300">
                    <Icon name="location" className="text-2xl" />
                  </div>
                  <div className="text-left">
                    <h3 className="font-bold text-slate-900 dark:text-white">Localisation</h3>
                    <p className="text-sm text-slate-500 group-hover:text-primary transition-colors">Bénin</p>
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
