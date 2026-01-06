import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success("Tack för ditt meddelande! Vi återkommer snart.");
    setFormData({ name: "", email: "", phone: "", message: "" });
  };

  return (
    <section id="contact" className="py-24 bg-muted/30">
      <div className="container px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-serif text-foreground mb-4">
              Kontakta Oss
            </h2>
            <p className="text-muted-foreground max-w-xl mx-auto">
              Redo att förbättra din fastighets ventilation? Kontakta oss för en kostnadsfri konsultation.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Owner Photo & Info */}
            <div className="text-center md:text-left">
              <div className="mb-6">
                <img
                  src="https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&h=400&fit=crop&crop=face"
                  alt="Företagsägare"
                  className="w-48 h-48 rounded-full object-cover mx-auto md:mx-0 shadow-lg"
                />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-2">
                Johan Andersson
              </h3>
              <p className="text-primary font-medium mb-4">Ägare & Huvudtekniker</p>
              <p className="text-muted-foreground leading-relaxed">
                Med över 15 års erfarenhet av ventilationssystem är jag dedikerad till att 
                leverera de bästa lösningarna för din fastighet. Låt oss diskutera hur vi kan 
                hjälpa till att förbättra din inomhusluftkvalitet.
              </p>
            </div>

            {/* Contact Form */}
            <div className="bg-card p-8 rounded-2xl shadow-sm border border-border">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <Input
                    placeholder="Ditt Namn"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    required
                    className="bg-background"
                  />
                </div>
                <div>
                  <Input
                    type="email"
                    placeholder="E-postadress"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    required
                    className="bg-background"
                  />
                </div>
                <div>
                  <Input
                    type="tel"
                    placeholder="Telefonnummer"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="bg-background"
                  />
                </div>
                <div>
                  <Textarea
                    placeholder="Hur kan vi hjälpa dig?"
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    required
                    rows={5}
                    className="bg-background resize-none"
                  />
                </div>
                <Button type="submit" className="w-full" size="lg">
                  Skicka Meddelande
                </Button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
