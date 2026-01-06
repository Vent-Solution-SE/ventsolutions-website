import { Button } from "@/components/ui/button";
import { Phone, Mail } from "lucide-react";

const CTA = () => {
  return (
    <section className="py-24 px-6 bg-background">
      <div className="container max-w-2xl mx-auto text-center">
        <h2 className="text-3xl md:text-4xl font-serif text-foreground mb-4">
          Hör av Dig
        </h2>
        <p className="text-muted-foreground mb-10">
          Redo att förbättra din fastighets ventilation? Kontakta oss för en kostnadsfri konsultation.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
          <Button size="lg">
            Begär Offert
          </Button>
        </div>

        <div className="flex flex-col sm:flex-row gap-6 justify-center items-center text-muted-foreground">
          <a 
            href="tel:+1234567890" 
            className="flex items-center gap-2 hover:text-foreground transition-colors"
          >
            <Phone className="w-4 h-4" />
            <span>(123) 456-7890</span>
          </a>
          <div className="hidden sm:block w-px h-4 bg-border" />
          <a 
            href="mailto:info@ventsolution.com" 
            className="flex items-center gap-2 hover:text-foreground transition-colors"
          >
            <Mail className="w-4 h-4" />
            <span>info@ventsolution.com</span>
          </a>
        </div>
      </div>
    </section>
  );
};

export default CTA;
