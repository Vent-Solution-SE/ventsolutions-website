import { useState } from "react";
import { Phone, Mail, Wind, Wrench, FileCheck, Users } from "lucide-react";
import logo from "@/assets/ventsolution-final.png";
import heroBg from "@/assets/hero-blueprint-sides.jpg";
import heroBgMobile from "@/assets/hero-mobile-v16.jpg";

const menuItems = [
  { 
    id: 1, 
    label: "Knapp 1", 
    icon: FileCheck,
    title: "Obligatorisk Ventilationskontroll",
    content: "Det här är lite random text för knapp 1. Här kan man lägga in vad som helst egentligen. Kanske något om katter eller månen eller bara lite placeholder text som fyller ut sidan lite."
  },
  { 
    id: 2, 
    label: "Knapp 2", 
    icon: Wrench,
    title: "Ventilationsservice",
    content: "Random text för knapp 2 här. Kanske något om solen och stjärnorna eller bara lite nonsens text som ser bra ut på sidan. Det är viktigt att ha tillräckligt med text så att det ser professionellt ut."
  },
  { 
    id: 3, 
    label: "Knapp 3", 
    icon: Wind,
    title: "Nyinstallation",
    content: "Här är lite mer random text för knapp 3. Kanske något om havet eller bergen eller bara lite filler text som gör att innehållet ser komplett ut. Det är alltid bra att ha något att läsa."
  },
  { 
    id: 4, 
    label: "Knapp 4", 
    icon: Users,
    title: "Kontakta Oss",
    content: "Sista knappen här med lite random text. Kanske något om framtiden eller teknik eller bara lite placeholder text som fyller ut sidan. Det är viktigt att ha tillräckligt med innehåll för att sidan ska se bra ut."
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
            className="h-10 md:h-12 w-auto mix-blend-lighten"
          />
          {/* Buttons */}
          <div className="flex gap-2">
            {menuItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleMenuClick(item.id)}
                className={`p-3 rounded-xl backdrop-blur-md border transition-all duration-300 ${
                  activeMenu === item.id
                    ? "bg-white/20 border-white/30 text-white"
                    : "bg-slate-900/40 border-white/10 text-white/70 hover:text-white hover:bg-slate-900/60"
                }`}
              >
                <item.icon className="w-5 h-5" />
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
                className="h-12 md:h-16 w-auto mx-auto mix-blend-lighten"
              />
            </div>
          )}

          {/* Default content */}
          <div className={`transition-all duration-500 ${activeMenu !== null ? "opacity-0 -translate-y-full absolute inset-0" : "opacity-100 translate-y-0"} ${activeMenu === null ? "pt-20" : ""}`}>
            {/* Main headline */}
            <h1 className="animate-fade-up-delay-1 text-3xl md:text-4xl lg:text-5xl font-serif text-white leading-tight mb-5 text-center">
              Professionell Ventilation
              <br />
              för Moderna Fastigheter
            </h1>

            {/* Subtitle */}
            <p className="animate-fade-up-delay-2 text-base md:text-lg text-white/70 max-w-lg mx-auto mb-10 font-light text-center">
              Expertlösningar för fastighetsägare och bostadsrättsföreningar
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
            <div className="animate-fade-up-delay-3 flex flex-col sm:flex-row gap-4 sm:gap-8 justify-center items-center text-white/80">
              <a href="tel:+46701234567" className="flex items-center gap-2 hover:text-white transition-colors">
                <Phone className="w-4 h-4" />
                <span>070-123 45 67</span>
              </a>
              <a href="mailto:info@ventsolution.se" className="flex items-center gap-2 hover:text-white transition-colors">
                <Mail className="w-4 h-4" />
                <span>info@ventsolution.se</span>
              </a>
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
                      <div className="inline-flex p-4 rounded-2xl bg-white/10 border border-white/20 mb-4">
                        <item.icon className="w-10 h-10 text-white" />
                      </div>
                    </div>
                    <h2 className="text-2xl md:text-3xl font-serif text-white mb-4">
                      {item.title}
                    </h2>
                    <p className="text-white/70 text-base md:text-lg leading-relaxed max-w-md mx-auto mb-8">
                      {item.content}
                    </p>
                    {item.id === 4 && (
                      <div className="flex flex-col sm:flex-row gap-4 sm:gap-8 justify-center items-center text-white/80">
                        <a href="tel:+46701234567" className="flex items-center gap-2 hover:text-white transition-colors">
                          <Phone className="w-4 h-4" />
                          <span>070-123 45 67</span>
                        </a>
                        <a href="mailto:info@ventsolution.se" className="flex items-center gap-2 hover:text-white transition-colors">
                          <Mail className="w-4 h-4" />
                          <span>info@ventsolution.se</span>
                        </a>
                      </div>
                    )}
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
