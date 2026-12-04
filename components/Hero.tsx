import ThemeToggle from "@/components/ThemeToggle";
import Icon from "@/components/Icon";

export default function Hero() {
  return (
    <section
      id="hero"
      className="section-container min-h-screen scroll-mt-20 relative flex flex-col justify-center"
    >
      <div className="max-w-7xl mx-auto px-6 py-10 min-h-screen flex items-center justify-center relative w-full">
        <div className="w-full glass-card rounded-[2.5rem] p-12 md:p-24 shadow-2xl relative overflow-hidden flex flex-col items-center text-center border-white/5 reveal-on-scroll">
          <div className="absolute top-8 right-8 flex gap-4">
            <ThemeToggle />
          </div>
          <div className="relative group mb-10">
            <div className="absolute inset-0 bg-primary/30 rounded-full blur-2xl group-hover:bg-primary/50 transition-all duration-500 animate-float" />
            <div className="profile-border rounded-full relative z-10">
              <div className="w-32 h-32 md:w-40 md:h-40 rounded-full overflow-hidden bg-slate-800 border-4 border-background-dark">
                <img
                  alt="ZINSOU Godson"
                  className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
                  src="/images/profile_professional.png"
                />
              </div>
            </div>
          </div>
          <div className="space-y-4 max-w-2xl reveal-on-scroll delay-200">
            <h1 className="text-4xl md:text-7xl font-display font-extrabold tracking-tight">
              <span className="text-slate-800 dark:text-white">Bonjour, je suis </span>
              <span className="text-primary glow-aura">ZINSOU Godson</span>
            </h1>
            <h2 className="text-xl md:text-3xl font-medium flex items-center justify-center gap-2 flex-wrap min-h-[3rem]">
              <span className="text-slate-600 dark:text-slate-400 border-r-2 border-transparent pr-2">
                Technicien Réseaux Informatiques
              </span>
            </h2>
            <p className="text-lg text-primary/90 font-medium">
              Administration réseau, cybersécurité et automatisation avec Python
            </p>
            <p className="text-slate-600 dark:text-slate-400 text-base md:text-lg leading-relaxed mt-6">
              Passionné par les réseaux informatiques et la sécurité, avec une expérience pratique en
              segmentation réseau, sécurité de base, vidéosurveillance IP et automatisation à l’aide
              de Python.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-4 mt-12 w-full sm:w-auto">
            <a
              className="group relative px-8 py-4 bg-primary text-white rounded-full font-bold shadow-glow hover:shadow-primary/60 transition-all duration-300 flex items-center justify-center gap-2"
              href="#projects"
            >
              Voir Mes Projets
              <Icon name="arrow-forward" className="transition-transform group-hover:translate-x-1" />
            </a>
            <a
              className="px-8 py-4 border border-slate-300 dark:border-slate-700 hover:border-primary dark:hover:border-primary text-slate-700 dark:text-slate-300 rounded-full font-bold transition-all duration-300 flex items-center justify-center gap-2 bg-transparent"
              href="/CV_Godson_ZINSOU.pdf"
              download="CV_Godson_ZINSOU.pdf"
            >
              Télécharger CV
              <Icon name="download" className="text-xl" />
            </a>
          </div>
          <div
            className="absolute inset-0 -z-10 opacity-10 pointer-events-none"
            style={{
              backgroundImage: "radial-gradient(#00A3FF 0.5px, transparent 0.5px)",
              backgroundSize: "24px 24px",
            }}
          />
        </div>
        <div className="absolute top-[20%] right-[10%] w-12 h-12 bg-primary/10 rounded-full blur-xl animate-pulse animate-float" />
        <div
          className="absolute bottom-[20%] left-[10%] w-16 h-16 bg-blue-500/10 rounded-full blur-xl animate-pulse animate-float delay-1000"
          style={{ animationDelay: "1s" }}
        />
      </div>
    </section>
  );
}
