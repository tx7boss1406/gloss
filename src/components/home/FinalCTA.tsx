import { Link } from 'react-router-dom';
import ctaImage from '@/assets/cta-beauty.jpg';

const FinalCTA = () => {
  return (
    <section className="relative py-32 lg:py-48 overflow-hidden">
      {/* Background image */}
      <div className="absolute inset-0">
        <img
          src={ctaImage}
          alt="Descubra sua nova peça favorita"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-foreground/40" />
      </div>

      {/* Content */}
      <div className="container-elegant relative z-10 text-center">
        <div className="max-w-2xl mx-auto">
          {/* Decorative element */}
          <div className="flex items-center justify-center gap-4 mb-8">
            <div className="h-px w-16 bg-background/40" />
            <div className="w-2 h-2 rounded-full bg-gold" />
            <div className="h-px w-16 bg-background/40" />
          </div>

          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-light text-background leading-tight mb-8">
            Descubra sua nova<br />
            <span className="italic">peça favorita</span>
          </h2>

          <p className="font-sans text-base text-background/80 mb-10 max-w-md mx-auto">
            Explore nossa coleção completa e encontre os detalhes perfeitos 
            para sua rotina.
          </p>

          <Link 
            to="/loja" 
            className="inline-flex items-center justify-center px-10 py-4
                     bg-background text-foreground 
                     font-sans text-xs tracking-[0.2em] uppercase
                     transition-all duration-400
                     hover:bg-gold hover:text-background"
          >
            Ver todos os produtos
          </Link>
        </div>
      </div>
    </section>
  );
};

export default FinalCTA;
