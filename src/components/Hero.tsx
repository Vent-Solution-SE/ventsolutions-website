import { useState } from "react";
import { Phone, Mail, Wrench, FileCheck, Layers, Clock, Settings2, ClipboardList } from "lucide-react";
import logo from "@/assets/ventsolution-final.png";
import heroBg from "@/assets/hero-blueprint-sides.jpg";
import heroBgMobile from "@/assets/hero-mobile-v16.jpg";

const menuItems = [
  { 
    id: 1, 
    label: "Helhetsansvar", 
    icon: Layers,
    title: "Helhetsansvar för ventilationssystem",
    content: "Från första genomgång till färdig och fungerande anläggning tar jag fullt ansvar för hela ditt ventilationssystem. Du får en kontaktperson som följer projektet från start till mål."
  },
  { 
    id: 2, 
    label: "Service & Jour", 
    icon: Clock,
    title: "Service- och Jouravtal",
    content: "Trygg drift med planerad service och möjlighet till jour när något akut händer. Tillsammans sätter vi upp ett upplägg som passar just din fastighet och verksamhet."
  },
  { 
    id: 3, 
    label: "Montage", 
    icon: Settings2,
    title: "Montage",
    content: "Professionellt montage av nya ventilationslösningar och ombyggnationer i befintliga system. Alltid med fokus på funktion, kvalitet och ett snyggt utförande."
  },
  { 
    id: 4, 
    label: "Projektledning", 
    icon: ClipboardList,
    title: "Projektledning (AB04 & ABT06)",
    content: "Strukturerad projektledning enligt AB04 och ABT06. Jag ser till att alla parter vet vad som ska göras, när det ska göras och att slutresultatet motsvarar dina förväntningar."
  },
];

// Funktion för att bestämma animation-riktning baserat på från vilken knapp man kommer
const getAnimationClass = (previousMenu: number | null, newMenu: number): string => {
  // Om man kommer från main-sidan (null), använd slide-up (nerifrån upp)
  if (previousMenu === null) {
    return "slide-up";
  }

  // Om man går framåt (från lägre nummer till högre): slide-left (höger till vänster)
  // Om man går bakåt (från högre nummer till lägre): slide-right (vänster till höger)
  if (previousMenu < newMenu) {
    return "slide-left"; // Framåt: höger till vänster
  } else {
    return "slide-right"; // Bakåt: vänster till höger
  }
};

const Hero = () => {
  const [activeMenu, setActiveMenu] = useState<number | null>(null);
  const [previousMenu, setPreviousMenu] = useState<number | null>(null);

  const handleMenuClick = (menuId: number) => {
    // Om man klickar på den aktiva knappen, gå tillbaka till huvudvyn
    if (activeMenu === menuId) {
      setPreviousMenu(activeMenu);
      setActiveMenu(null);
    } else {
      setPreviousMenu(activeMenu);
      setActiveMenu(menuId);
    }
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Desktop background */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat hidden md:block"
        style={{ backgroundImage: `url(${heroBg})` }}
      />
      {/* Mobile background */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat md:hidden"
        style={{ backgroundImage: `url(${heroBgMobile})` }}
      />
      
      {/* Dark overlay to soften the background */}
      <div className="absolute inset-0 bg-slate-900/70" />

      {/* Logo and buttons when menu is active */}
      {activeMenu !== null && (
        <div className="absolute top-6 left-1/2 -translate-x-1/2 z-20 flex items-center gap-4 animate-fade-in">
          {/* Logo */}
          <img 
            src={logo} 
            alt="VentSolution" 
            className="h-10 md:h-12 w-auto"
          />
          {/* Buttons */}
          <div className="flex gap-2">
            {menuItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleMenuClick(item.id)}
                className={`p-3 rounded-xl backdrop-blur-md border transition-all duration-300 ${
                  activeMenu === item.id
                    ? "bg-sky-500/30 border-sky-300/60 text-white"
                    : "bg-slate-900/60 border-white/15 text-white/70 hover:text-white hover:bg-slate-900/80"
                }`}
              >
                <item.icon className="w-5 h-5 text-sky-300" />
              </button>
            ))}
          </div>
        </div>
      )}

      <div className="container relative z-10 px-6 py-20">
        {/* Glass card */}
        <div className="max-w-2xl mx-auto backdrop-blur-md bg-slate-900/40 border border-white/10 rounded-3xl p-10 md:p-14 shadow-2xl overflow-hidden min-h-[600px] flex flex-col justify-center relative">
          
          {/* Logo - Always visible (only when menu is not active) */}
          {activeMenu === null && (
            <div className="absolute top-6 left-1/2 -translate-x-1/2 z-30 text-center">
              <img 
                src={logo} 
                alt="VentSolution" 
                className="h-16 md:h-20 w-auto mx-auto"
              />
            </div>
          )}

          {/* Default content */}
          <div className={`transition-all duration-500 ${activeMenu !== null ? "opacity-0 -translate-y-full absolute inset-0" : "opacity-100 translate-y-0"} ${activeMenu === null ? "pt-20" : ""}`}>
            {/* Main headline */}
            <h1 className="animate-fade-up-delay-1 text-3xl md:text-4xl lg:text-5xl font-serif text-white leading-tight mb-5 text-center">
              Ditt behov, mitt ansvar.
            </h1>

            {/* Subtitle */}
            <p className="animate-fade-up-delay-2 text-base md:text-lg text-white/70 max-w-lg mx-auto mb-10 font-light text-center">
              Helhetslösningar inom ventilation - från projektering och montage till service- och jouravtal.
            </p>

            {/* Menu Buttons */}
            <div className="animate-fade-up-delay-3 grid grid-cols-2 md:grid-cols-4 gap-3 mb-8">
              {menuItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => handleMenuClick(item.id)}
                  className="flex flex-col items-center gap-2 p-4 rounded-2xl bg-white/5 border border-white/10 text-white/80 hover:bg-white/10 hover:text-white hover:border-white/20 transition-all duration-300"
                >
                  <item.icon className="w-6 h-6" />
                  <span className="text-sm font-medium">{item.label}</span>
                </button>
              ))}
            </div>
            
            {/* Contact Info */}
            <div className="animate-fade-up-delay-3 flex flex-col justify-center items-center text-white/80">
              <p className="font-medium text-white mb-3">Conny Steen</p>
              <div className="flex flex-col sm:flex-row gap-4 sm:gap-8 justify-center items-center">
                <a href="tel:+46793170200" className="flex items-center gap-2 hover:text-white transition-colors">
                  <Phone className="w-4 h-4" />
                  <span>079-317 02 00</span>
                </a>
                <a href="mailto:conny@ventsolution.se" className="flex items-center gap-2 hover:text-white transition-colors">
                  <Mail className="w-4 h-4" />
                  <span>conny@ventsolution.se</span>
                </a>
              </div>
            </div>
          </div>

          {/* Active menu content */}
          {menuItems.map((item) => {
            const animationClass = activeMenu === item.id 
              ? getAnimationClass(previousMenu, item.id)
              : "";
            
            return (
              <div
                key={item.id}
                className={`absolute inset-0 ${
                  activeMenu === item.id 
                    ? `${animationClass}` 
                    : "opacity-0 pointer-events-none"
                }`}
              >
                {activeMenu === item.id && (
                  <div className="text-center p-10 md:p-14 pt-20 flex flex-col justify-center h-full">
                    <div className="mb-6">
                      <div className="inline-flex p-4 rounded-2xl bg-sky-500/20 border border-sky-300/60 mb-4">
                        <item.icon className="w-10 h-10 text-sky-200" />
                      </div>
                    </div>
                    <h2 className="text-2xl md:text-3xl font-serif text-white mb-4">
                      {item.title}
                    </h2>
                    <p className="text-white/70 text-base md:text-lg leading-relaxed max-w-md mx-auto mb-6">
                      {item.content}
                    </p>
                    <div className="text-white/80 text-sm md:text-base leading-relaxed mb-4">
                      <p className="font-medium">Conny Steen</p>
                    </div>
                    <div className="flex flex-col sm:flex-row gap-3 sm:gap-6 justify-center items-center text-white/80 mb-2">
                      <a href="tel:+46793170200" className="flex items-center gap-2 hover:text-white transition-colors">
                        <Phone className="w-4 h-4" />
                        <span>079-317 02 00</span>
                      </a>
                      <a href="mailto:conny@ventsolution.se" className="flex items-center gap-2 hover:text-white transition-colors">
                        <Mail className="w-4 h-4" />
                        <span>conny@ventsolution.se</span>
                      </a>
                    </div>
                    <button
                      onClick={() => {
                        setPreviousMenu(activeMenu);
                        setActiveMenu(null);
                      }}
                      className="mt-6 px-6 py-3 rounded-xl bg-white/10 border border-white/20 text-white hover:bg-white/20 transition-all duration-300"
                    >
                      Tillbaka
                    </button>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Hero;
