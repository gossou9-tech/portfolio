export default function Projects() {
  return (
    <section
      id="projects"
      className="section-container min-h-screen scroll-mt-20 relative flex flex-col justify-center"
    >
      <div className="relative w-full min-h-screen">
        <div className="glow-bg absolute w-[600px] h-[600px] bg-[radial-gradient(circle,rgba(0,186,255,0.1)_0%,rgba(0,0,0,0)_70%)] -top-[200px] -right-[200px] -z-10 animate-float" />
        <div className="glow-bg-bottom absolute w-[800px] h-[800px] bg-[radial-gradient(circle,rgba(99,102,241,0.05)_0%,rgba(0,0,0,0)_70%)] -bottom-[300px] -left-[300px] -z-10 animate-float delay-500" />

        <div className="flex max-w-[1400px] mx-auto min-h-screen relative p-4 md:p-8">
          <div className="w-full lg:pl-28">
            <header className="text-center mb-16 mt-8">
              <h2 className="text-primary font-bold text-3xl md:text-4xl mb-2 tracking-tight">
                Mes Projets
              </h2>
              <p className="text-slate-500 dark:text-slate-400 text-lg">
                Des réalisations en réseau, automatisation et développement d’applications
              </p>
              <div className="w-20 h-1 bg-primary mx-auto mt-6 rounded-full opacity-50" />
            </header>
            <div className="project-showcase grid grid-cols-1 md:grid-cols-2 gap-8">
              <article className="glass-card rounded-2xl overflow-hidden group reveal-on-scroll delay-100">
                <div className="relative overflow-hidden aspect-video">
                  <img
                    alt="Schéma conceptuel de filtrage entre un réseau externe et un LAN protégé"
                    className="w-full h-full object-cover"
                    src="/images/project2-security-lan.svg"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6" />
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-2 mb-3">
                    <span className="px-3 py-1 bg-primary/10 text-primary text-xs font-semibold rounded-full uppercase tracking-wider">
                      Sécurité
                    </span>
                  </div>
                  <h3 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors">
                    Sécurisation LAN
                  </h3>
                  <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed mb-4">
                    Application de bonnes pratiques de sécurité réseau pour limiter les accès non
                    autorisés et améliorer la résilience du réseau.
                  </p>
                  <div className="flex flex-wrap gap-2">
                    <span className="text-[10px] font-medium px-2 py-1 bg-slate-100 dark:bg-slate-800 rounded">
                      Cisco Academy
                    </span>
                    <span className="text-[10px] font-medium px-2 py-1 bg-slate-100 dark:bg-slate-800 rounded">
                      Firewall
                    </span>
                    <span className="text-[10px] font-medium px-2 py-1 bg-slate-100 dark:bg-slate-800 rounded">
                      Access Control
                    </span>
                  </div>
                </div>
              </article>

              <article className="glass-card rounded-2xl overflow-hidden group reveal-on-scroll delay-200">
                <div className="relative overflow-hidden aspect-video">
                  <img
                    alt="Schéma de vidéosurveillance IP avec caméras, switch PoE, NVR et poste de supervision"
                    className="w-full h-full object-cover"
                    src="/images/project3-cctv-network.svg"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6" />
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-2 mb-3">
                    <span className="px-3 py-1 bg-primary/10 text-primary text-xs font-semibold rounded-full uppercase tracking-wider">
                      Surveillance
                    </span>
                  </div>
                  <h3 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors">
                    Système Vidéosurveillance IP
                  </h3>
                  <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed mb-4">
                    Installation et intégration de caméras IP dans un réseau local avec gestion du
                    trafic et accès sécurisé.
                  </p>
                  <div className="flex flex-wrap gap-2">
                    <span className="text-[10px] font-medium px-2 py-1 bg-slate-100 dark:bg-slate-800 rounded">
                      Caméras IP
                    </span>
                    <span className="text-[10px] font-medium px-2 py-1 bg-slate-100 dark:bg-slate-800 rounded">
                      NVR
                    </span>
                    <span className="text-[10px] font-medium px-2 py-1 bg-slate-100 dark:bg-slate-800 rounded">
                      Switch PoE
                    </span>
                  </div>
                </div>
              </article>

              <article className="glass-card rounded-2xl overflow-hidden group reveal-on-scroll delay-300">
                <div className="relative overflow-hidden aspect-video">
                  <img
                    alt="Illustration du flux d'automatisation réseau avec un script Python"
                    className="w-full h-full object-cover"
                    src="/images/project4-python-automation.svg"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6" />
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-2 mb-3">
                    <span className="px-3 py-1 bg-primary/10 text-primary text-xs font-semibold rounded-full uppercase tracking-wider">
                      Automatisation
                    </span>
                  </div>
                  <h3 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors">
                    Scripting Python Network
                  </h3>
                  <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed mb-4">
                    Création de scripts Python simples pour l’automatisation de tâches informatiques
                    et réseau.
                  </p>
                  <div className="flex flex-wrap gap-2">
                    <span className="text-[10px] font-medium px-2 py-1 bg-slate-100 dark:bg-slate-800 rounded">
                      Python
                    </span>
                    <span className="text-[10px] font-medium px-2 py-1 bg-slate-100 dark:bg-slate-800 rounded">
                      Automation
                    </span>
                    <span className="text-[10px] font-medium px-2 py-1 bg-slate-100 dark:bg-slate-800 rounded">
                      CLI
                    </span>
                  </div>
                </div>
              </article>

              <div className="md:col-span-2 mt-8 mb-2 reveal-on-scroll" aria-labelledby="web-applications-heading">
                <h3 id="web-applications-heading" className="text-2xl md:text-3xl font-bold mb-2">
                  Applications &amp; Web
                </h3>
                <p className="text-slate-500 dark:text-slate-400">
                  Interfaces web et outils applicatifs développés avec Python, Flask, JavaScript et des technologies bureautiques.
                </p>
              </div>

              <article className="glass-card rounded-2xl overflow-hidden group reveal-on-scroll">
                <div className="relative overflow-hidden aspect-video">
                  <img
                    alt="Capture de Network Checkpoint, une checklist de compétences réseau organisée par niveaux"
                    className="w-full h-full object-cover"
                    src="/images/network-checkpoint-card.png"
                    loading="lazy"
                  />
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-2 mb-3">
                    <span className="px-3 py-1 bg-primary/10 text-primary text-xs font-semibold rounded-full uppercase tracking-wider">
                      Applications &amp; Web
                    </span>
                  </div>
                  <h3 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors">
                    Network Checkpoint
                  </h3>
                  <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed mb-4">
                    Petite application web de suivi des compétences réseau : une checklist organisée
                    par niveaux permet de cocher les notions acquises et de visualiser sa progression.
                  </p>
                  <div className="flex flex-wrap gap-2">
                    <span className="text-[10px] font-medium px-2 py-1 bg-slate-100 dark:bg-slate-800 rounded">
                      Python
                    </span>
                    <span className="text-[10px] font-medium px-2 py-1 bg-slate-100 dark:bg-slate-800 rounded">
                      Flask
                    </span>
                    <span className="text-[10px] font-medium px-2 py-1 bg-slate-100 dark:bg-slate-800 rounded">
                      JavaScript
                    </span>
                    <span className="text-[10px] font-medium px-2 py-1 bg-slate-100 dark:bg-slate-800 rounded">
                      JSON
                    </span>
                  </div>
                </div>
              </article>

              <article className="glass-card rounded-2xl overflow-hidden group reveal-on-scroll">
                <div className="relative overflow-hidden aspect-video">
                  <img
                    alt="Capture de l’interface du tableau de bord Automatisation AI"
                    className="w-full h-full object-cover"
                    src="/images/automatisation-ai-card.png"
                    loading="lazy"
                  />
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-2 mb-3">
                    <span className="px-3 py-1 bg-primary/10 text-primary text-xs font-semibold rounded-full uppercase tracking-wider">
                      Applications &amp; Web
                    </span>
                  </div>
                  <h3 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors">
                    Automatisation AI
                  </h3>
                  <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed mb-4">
                    Application Flask de planification personnelle : suivi des tâches et habitudes,
                    rappels, bilans hebdomadaires et chat IA avec modes hors ligne et en ligne. Elle
                    propose aussi des exports et une intégration calendrier conditionnelle.
                  </p>
                  <div className="flex flex-wrap gap-2">
                    <span className="text-[10px] font-medium px-2 py-1 bg-slate-100 dark:bg-slate-800 rounded">
                      Python
                    </span>
                    <span className="text-[10px] font-medium px-2 py-1 bg-slate-100 dark:bg-slate-800 rounded">
                      Flask
                    </span>
                    <span className="text-[10px] font-medium px-2 py-1 bg-slate-100 dark:bg-slate-800 rounded">
                      Assistant IA
                    </span>
                    <span className="text-[10px] font-medium px-2 py-1 bg-slate-100 dark:bg-slate-800 rounded">
                      API calendrier
                    </span>
                  </div>
                </div>
              </article>

              <article className="glass-card rounded-2xl overflow-hidden group reveal-on-scroll">
                <div className="relative overflow-hidden aspect-video">
                  <img
                    alt="Illustration de l’extraction de texte depuis une image avec un outil OCR"
                    className="w-full h-full object-cover"
                    src="/images/image-to-text-ocr.svg"
                    loading="lazy"
                  />
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-2 mb-3">
                    <span className="px-3 py-1 bg-primary/10 text-primary text-xs font-semibold rounded-full uppercase tracking-wider">
                      OCR
                    </span>
                  </div>
                  <h3 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors">
                    Image to Text
                  </h3>
                  <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed mb-4">
                    Application de bureau Python avec Tkinter pour sélectionner une image et en
                    extraire le texte en français ou en anglais grâce à Tesseract OCR.
                  </p>
                  <div className="flex flex-wrap gap-2">
                    <span className="text-[10px] font-medium px-2 py-1 bg-slate-100 dark:bg-slate-800 rounded">
                      Python
                    </span>
                    <span className="text-[10px] font-medium px-2 py-1 bg-slate-100 dark:bg-slate-800 rounded">
                      Tkinter
                    </span>
                    <span className="text-[10px] font-medium px-2 py-1 bg-slate-100 dark:bg-slate-800 rounded">
                      Tesseract OCR
                    </span>
                  </div>
                </div>
              </article>
            </div>

            <section className="mt-16" aria-labelledby="ccna-map-heading">
              <header className="text-center mb-8">
                <h3 id="ccna-map-heading" className="text-2xl md:text-3xl font-bold mb-2">
                  Laboratoires CCNA : routage, disponibilité, sécurité et filtrage
                </h3>
                <p className="text-slate-500 dark:text-slate-400">
                  Les descriptions suivent les configurations que tu as fournies. Les visuels
                  illustrent les laboratoires, mais ne prouvent pas à eux seuls que les tests ont été
                  exécutés : ajoute des captures Packet Tracer pour présenter des résultats comme
                  validés.
                </p>
              </header>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <article className="glass-card rounded-2xl overflow-hidden reveal-on-scroll">
                  <figure className="bg-white p-3">
                    <img
                      alt="Visuel du laboratoire VLAN, trunk et VTP avec un serveur et deux clients"
                      className="w-full h-auto object-contain"
                      src="/images/ccna-lab-01-vlan-vtp.png"
                      loading="lazy"
                    />
                    <figcaption className="mt-2 text-xs text-slate-500">
                      Illustration du laboratoire à trois switches; les vérifications CLI restent à
                      montrer avec des captures Packet Tracer.
                    </figcaption>
                  </figure>
                  <div className="p-6">
                    <h4 className="text-xl font-bold mb-2">LAB 01 · VLAN, trunks et VTP</h4>
                    <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                      Configuration de trois Cisco 2960 : SW-SERVER crée les VLAN 10 (ADMIN), 20
                      (RA) et 30 (RH), propagés par VTP vers deux switches clients. Les trunks
                      relient les switches; les ports access affectent les PC à leur VLAN.
                    </p>
                    <p className="mt-3 text-xs leading-relaxed text-slate-400">
                      Le test prévu est un ping entre PC-ADMIN1 et PC-ADMIN2 (192.168.10.11 et .12).
                      À documenter avec <code>show vlan brief</code>, <code>show vtp status</code> et{" "}
                      <code>show interfaces trunk</code>. Pas de routage inter-VLAN dans ce lab.
                    </p>
                  </div>
                </article>

                <article className="glass-card rounded-2xl overflow-hidden reveal-on-scroll">
                  <figure className="bg-white p-3">
                    <img
                      alt="Visuel du laboratoire STP et EtherChannel soumis pour le portfolio"
                      className="w-full h-auto object-contain"
                      src="/images/ccna-lab-02-stp-etherchannel.png"
                      loading="lazy"
                    />
                    <figcaption className="mt-2 text-xs text-slate-500">
                      L’infographie ne reprend pas exactement la configuration fournie (VLAN,
                      priorités et ports EtherChannel); la description ci-dessous suit le scénario
                      écrit.
                    </figcaption>
                  </figure>
                  <div className="p-6">
                    <h4 className="text-xl font-bold mb-2">LAB 02 · STP et EtherChannel</h4>
                    <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                      Dans la topologie triangulaire, SW1 est défini comme Root Bridge (priorité
                      4096), devant SW2 (8192) et SW3 (12288). LACP agrège les deux liens Gigabit
                      Gi0/1–Gi0/2 entre SW1 et SW3 dans Po1. Le résultat attendu est Fa0/24 en
                      Alternate/Blocking sur SW2; Po1 doit rester actif si un lien membre tombe.
                    </p>
                    <p className="mt-3 text-xs leading-relaxed text-slate-400">
                      À vérifier dans Packet Tracer : <code>show spanning-tree vlan 10</code> sur
                      SW2 et <code>show etherchannel summary</code> sur SW1/SW3 avant et après la
                      coupure.
                    </p>
                  </div>
                </article>

                <article className="glass-card rounded-2xl overflow-hidden reveal-on-scroll">
                  <figure className="bg-white p-3">
                    <img
                      alt="Visuel du laboratoire de routage inter-VLAN et OSPF soumis pour le portfolio"
                      className="w-full h-auto object-contain"
                      src="/images/ccna-lab-03-inter-vlan-ospf.png"
                      loading="lazy"
                    />
                    <figcaption className="mt-2 text-xs text-slate-500">
                      Illustration du laboratoire; les voisinages OSPF, routes et pings doivent être
                      confirmés dans Packet Tracer.
                    </figcaption>
                  </figure>
                  <div className="p-6">
                    <h4 className="text-xl font-bold mb-2">
                      LAB 03 · Routage inter-VLAN et OSPF
                    </h4>
                    <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                      R1 utilise Router-on-a-Stick pour les VLAN 10 (ADMIN) et 20 (RH); R2 dessert
                      le VLAN 30 (TECH). OSPF area 0 échange les routes via le lien série
                      10.0.12.0/30, avec les interfaces LAN en passive-interface. L’objectif est la
                      communication entre les trois réseaux.
                    </p>
                    <p className="mt-3 text-xs leading-relaxed text-slate-400">
                      Résultats à capturer : voisin OSPF FULL avec <code>show ip ospf neighbor</code>,
                      routes distantes O dans <code>show ip route</code>, puis pings entre les PC des
                      différents VLAN.
                    </p>
                  </div>
                </article>

                <article className="glass-card rounded-2xl overflow-hidden reveal-on-scroll">
                  <figure className="bg-white p-3">
                    <img
                      alt="Visuel du laboratoire de services IPv4 : DHCP, ACL et NAT/PAT soumis pour le portfolio"
                      className="w-full h-auto object-contain"
                      src="/images/ccna-lab-04-ipv4-services.png"
                      loading="lazy"
                    />
                    <figcaption className="mt-2 text-xs text-slate-500">
                      L’infographie ne représente pas exactement le scénario à deux VLAN ni sa règle
                      ACL; la description ci-dessous suit la configuration fournie.
                    </figcaption>
                  </figure>
                  <div className="p-6">
                    <h4 className="text-xl font-bold mb-2">
                      LAB 04 · Services IPv4 : DHCP, ACL et NAT/PAT
                    </h4>
                    <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                      Le routeur fournit les passerelles Router-on-a-Stick et le DHCP aux VLAN 10
                      (ADMIN) et 20 (USERS). Une ACL appliquée en entrée de la sous-interface VLAN 20
                      refuse le trafic USERS vers ADMIN; le NAT/PAT partage l’adresse WAN vers un ISP
                      simulé.
                    </p>
                    <p className="mt-3 text-xs leading-relaxed text-slate-400">
                      La règle peut également bloquer les réponses du VLAN 20 à une connexion initiée
                      depuis ADMIN. Le réseau WAN 203.0.113.0/30 est réservé à la documentation :
                      ici, il représente uniquement un ISP simulé.
                    </p>
                    <p className="mt-2 text-xs leading-relaxed text-slate-400">
                      À vérifier : baux DHCP, compteurs ACL, traductions NAT et pings. Captures
                      utiles : <code>show ip dhcp binding</code>, <code>show access-lists</code> et{" "}
                      <code>show ip nat translations</code>.
                    </p>
                  </div>
                </article>

                <article className="glass-card rounded-2xl overflow-hidden reveal-on-scroll">
                  <figure className="bg-white p-3">
                    <img
                      alt="Visuel du laboratoire de sécurité des switches Cisco soumis pour le portfolio"
                      className="w-full h-auto object-contain"
                      src="/images/ccna-lab-05-switch-security.png"
                      loading="lazy"
                    />
                    <figcaption className="mt-2 text-xs text-slate-500">
                      Illustration de synthèse des protections; elle ne remplace pas les captures de
                      configuration ni les tests du switch.
                    </figcaption>
                  </figure>
                  <div className="p-6">
                    <h4 className="text-xl font-bold mb-2">LAB 05 · Sécurité des switches</h4>
                    <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                      Le lab configure Port Security avec Sticky MAC (maximum deux adresses,
                      violation <code>restrict</code>), BPDU Guard sur les ports utilisateurs et Root
                      Guard sur le lien vers SW2. DHCP Snooping et DAI sont activés pour les VLAN 10
                      et 20; le lien de confiance est configuré sur Gi0/1.
                    </p>
                    <p className="mt-3 text-xs leading-relaxed text-slate-400">
                      En mode <code>restrict</code>, le port reste actif : les trames non autorisées
                      sont rejetées et les violations comptées. DHCP Snooping/DAI dépendent du
                      support IOS; pour les hôtes à IP statique, prévoir des entrées ARP ACL pour DAI.
                    </p>
                    <p className="mt-2 text-xs leading-relaxed text-slate-400">
                      Tests à réaliser et capturer : violation Port Security, BPDU Guard, Root Guard,
                      DHCP non autorisé et contrôle ARP, avec les commandes de vérification
                      correspondantes.
                    </p>
                  </div>
                </article>

                <article className="glass-card rounded-2xl overflow-hidden reveal-on-scroll">
                  <figure className="bg-white p-3">
                    <img
                      alt="Topologie HSRP avec deux routeurs Cisco, un switch et trois PC"
                      className="w-full h-auto object-contain"
                      src="/images/ccna-lab-06-hsrp.png"
                      loading="lazy"
                    />
                    <figcaption className="mt-2 text-xs text-slate-500">
                      L’infographie affiche une priorité 90 sur R2, absente des configurations
                      fournies (priorité 100 par défaut sur les deux routeurs). Pour reproduire le
                      visuel, ajouter <code>standby 1 priority 90</code> sur R2. Les sorties de
                      vérification et le test de bascule restent à documenter.
                    </figcaption>
                  </figure>
                  <div className="p-6">
                    <h4 className="text-xl font-bold mb-2">LAB 06 · HSRP : passerelle redondante</h4>
                    <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                      R1 (192.168.10.253) et R2 (192.168.10.252) partagent le groupe HSRP 1 et
                      l’adresse virtuelle 192.168.10.254 sur FastEthernet0/0. Les trois PC peuvent
                      utiliser cette adresse comme passerelle par défaut. Avec les priorités par
                      défaut identiques, R1 devrait être élu actif grâce à son adresse IP plus élevée;{" "}
                      <code>standby 1 preempt</code> permet à un routeur de reprendre son rôle actif
                      lorsqu’il redevient prioritaire.
                    </p>
                    <p className="mt-3 text-xs leading-relaxed text-slate-400">
                      À vérifier dans Packet Tracer : l’élection avec <code>show standby brief</code>,
                      la connectivité des PC via la passerelle virtuelle, puis la bascule après
                      l’arrêt de l’interface active et le retour à l’état initial.
                    </p>
                  </div>
                </article>

                <article className="glass-card rounded-2xl overflow-hidden reveal-on-scroll">
                  <figure className="bg-white p-3">
                    <img
                      alt="Illustration du filtrage ACL Cisco entre le réseau utilisateurs et le réseau serveurs"
                      className="w-full h-auto object-contain"
                      src="/images/ccna-lab-07-acl.png"
                      loading="lazy"
                    />
                    <figcaption className="mt-2 text-xs text-slate-500">
                      L’infographie indique « ACL standard », mais la configuration fournie utilise
                      l’ACL étendue 100, qui filtre les adresses source et destination. Les résultats
                      illustrés restent à confirmer par des captures Packet Tracer.
                    </figcaption>
                  </figure>
                  <div className="p-6">
                    <h4 className="text-xl font-bold mb-2">
                      LAB 07 · ACL étendue : filtrage vers un serveur
                    </h4>
                    <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                      L’ACL étendue 100 est appliquée en sortie de Fa0/0, côté réseau serveurs
                      172.20.20.0/24. Elle autorise l’hôte 192.168.0.3 à joindre le serveur
                      172.20.20.30, bloque les autres sources vers cette adresse, puis autorise le
                      reste du trafic.
                    </p>
                    <p className="mt-3 text-xs leading-relaxed text-slate-400">
                      À vérifier avec <code>show access-lists 100</code> et{" "}
                      <code>show ip interface fa0/0</code>, puis en comparant l’accès au serveur
                      depuis 192.168.0.3 et depuis un autre hôte. L’entrée finale{" "}
                      <code>permit ip any any</code> laisse passer les autres flux.
                    </p>
                  </div>
                </article>
              </div>
            </section>
          </div>
        </div>
      </div>
    </section>
  );
}
