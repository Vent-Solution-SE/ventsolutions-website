const WhyUs = () => {
  return (
    <section className="py-24 px-6 bg-secondary/50">
      <div className="container max-w-4xl mx-auto text-center">
        <h2 className="text-3xl md:text-4xl font-serif text-foreground mb-6">
          Varför Välja Oss
        </h2>
        <p className="text-muted-foreground max-w-2xl mx-auto mb-12 leading-relaxed">
          Med många års erfarenhet av att betjäna fastighetsägare förstår vi vad som är viktigast: 
          pålitlighet, kvalitet och professionell service.
        </p>

        <div className="grid sm:grid-cols-3 gap-8">
          <div>
            <div className="text-4xl font-serif text-primary mb-2">15+</div>
            <div className="text-sm text-muted-foreground">Års Erfarenhet</div>
          </div>
          <div>
            <div className="text-4xl font-serif text-accent mb-2">500+</div>
            <div className="text-sm text-muted-foreground">Genomförda Projekt</div>
          </div>
          <div>
            <div className="text-4xl font-serif text-primary mb-2">100%</div>
            <div className="text-sm text-muted-foreground">Nöjda Kunder</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyUs;
