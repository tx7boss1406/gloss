import { Link } from 'react-router-dom';
import heroImage from '@/assets/hero-beauty.jpg';

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center pt-24 lg:pt-0">
      {/* Background image */}
      <div className="absolute inset-0">
        <img
          src={heroImage}
          alt="Beleza e elegância"
          className="w-full h-full object-cover"
        />
        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-background/90 via-background/50 to-transparent" />
      </div>

      {/* Content */}
      <div className="container-elegant relative z-10">
        <div className="max-w-xl lg:max-w-2xl">
          {/* Gold accent line */}
          <div className="gold-line mb-8 opacity-0 animate-fade-in" />

          {/* Headline */}
          <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-light leading-[1.1] text-foreground mb-6 opacity-0 animate-fade-in animation-delay-100">
            Beleza nos<br />
            <span className="font-medium italic">pequenos detalhes</span>
          </h1>

          {/* Subheadline */}
          <p className="font-sans text-base md:text-lg text-foreground/70 leading-relaxed max-w-md mb-10 opacity-0 animate-fade-in animation-delay-200">
            Acessórios delicados e itens de beleza que acompanham sua rotina com 
            elegância e sofisticação.
          </p>

          {/* CTA Button */}
          <div className="opacity-0 animate-fade-in animation-delay-300">
            <Link 
              to="/loja" 
              className="btn-elegant"
            >
              Explorar a coleção
            </Link>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3 opacity-0 animate-fade-in animation-delay-500">
        <span className="font-sans text-xs tracking-[0.2em] uppercase text-foreground/40">
          Scroll
        </span>
        <div className="w-px h-12 bg-gradient-to-b from-foreground/40 to-transparent" />
      </div>
    </section>
  );
};

export default HeroSection;
