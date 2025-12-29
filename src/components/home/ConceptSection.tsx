import conceptImage from '@/assets/concept-lifestyle.jpg';

const ConceptSection = () => {
  return (
    <section className="py-24 lg:py-32 bg-cream-dark">
      <div className="container-elegant">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Text content */}
          <div className="order-2 lg:order-1">
            <div className="gold-line mb-8" />
            
            <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-light leading-tight text-foreground mb-8">
              Criamos peças pensadas para fazer parte do{' '}
              <span className="italic">seu dia</span>
            </h2>
            
            <div className="space-y-6 mb-10">
              <p className="font-sans text-base text-muted-foreground leading-relaxed">
                Do espelho na bolsa ao brilho nos lábios, cada detalhe importa. 
                Acreditamos que a beleza mora nos pequenos gestos e nos objetos 
                que carregamos conosco.
              </p>
              <p className="font-sans text-base text-muted-foreground leading-relaxed">
                Cada peça é selecionada com carinho, pensando em como ela pode 
                tornar seu dia mais especial — seja um gloss que ilumina seu sorriso 
                ou um espelho que te acompanha em qualquer lugar.
              </p>
            </div>

            {/* Signature-like element */}
            <div className="flex items-center gap-4">
              <div className="h-px w-8 bg-gold" />
              <span className="font-serif text-lg italic text-foreground/70">
                Baumgartenslz
              </span>
            </div>
          </div>

          {/* Image */}
          <div className="order-1 lg:order-2">
            <div className="relative aspect-[3/4] overflow-hidden rounded-sm">
              <img
                src={conceptImage}
                alt="Lifestyle feminino"
                className="w-full h-full object-cover"
              />
              {/* Decorative frame */}
              <div className="absolute inset-4 border border-gold/20 rounded-sm pointer-events-none" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ConceptSection;
