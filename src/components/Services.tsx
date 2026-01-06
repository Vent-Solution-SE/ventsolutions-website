import { Building2, Home, Wrench, Shield } from "lucide-react";

const services = [
  {
    icon: Building2,
    title: "Kommersiella Fastigheter",
    description: "Kompletta ventilationssystem för kontorsbyggnader och butikslokaler.",
  },
  {
    icon: Home,
    title: "Bostadslösningar",
    description: "Ventilationsuppgraderingar och energieffektiva installationer för hem.",
  },
  {
    icon: Wrench,
    title: "Underhåll",
    description: "Regelbundna underhållsprogram och akuta reparationstjänster.",
  },
  {
    icon: Shield,
    title: "Regelefterlevnad",
    description: "Säkerställ att din fastighet uppfyller alla ventilationskrav och standarder.",
  },
];

const Services = () => {
  return (
    <section className="py-24 px-6 bg-background">
      <div className="container max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-serif text-foreground mb-4">
            Våra Tjänster
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Omfattande ventilationstjänster anpassade efter din fastighets behov
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <div
              key={service.title}
              className="text-center group"
            >
              <div className={`w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-5 transition-all duration-300 ${
                index % 2 === 0 
                  ? 'bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground' 
                  : 'bg-accent/10 text-accent group-hover:bg-accent group-hover:text-accent-foreground'
              }`}>
                <service.icon className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-medium text-foreground mb-2">
                {service.title}
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
