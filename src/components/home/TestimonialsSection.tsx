import { Star } from 'lucide-react';

const testimonials = [
  {
    id: 1,
    text: 'Perfeito para levar na bolsa. A qualidade é incrível e o acabamento super delicado.',
    author: 'Marina S.',
    rating: 5,
  },
  {
    id: 2,
    text: 'Ainda mais bonito pessoalmente. Já comprei vários itens e todos chegaram impecáveis.',
    author: 'Carolina M.',
    rating: 5,
  },
  {
    id: 3,
    text: 'Chegou rápido e bem embalado. Adorei a atenção aos detalhes, parece um presente.',
    author: 'Beatriz L.',
    rating: 5,
  },
];

const TestimonialsSection = () => {
  return (
    <section className="py-24 lg:py-32 bg-cream-dark">
      <div className="container-elegant">
        {/* Section header */}
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-4 mb-6">
            <div className="h-px w-12 bg-gold/50" />
            <span className="font-sans text-xs tracking-[0.3em] uppercase text-muted-foreground">
              Experiências
            </span>
            <div className="h-px w-12 bg-gold/50" />
          </div>
          <h2 className="font-serif text-3xl md:text-4xl font-light text-foreground">
            O que dizem sobre nós
          </h2>
        </div>

        {/* Testimonials grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
          {testimonials.map((testimonial) => (
            <article 
              key={testimonial.id} 
              className="bg-background p-8 lg:p-10 rounded-sm hover-lift"
            >
              {/* Stars */}
              <div className="flex items-center gap-1 mb-6">
                {Array.from({ length: testimonial.rating }).map((_, i) => (
                  <Star 
                    key={i} 
                    size={14} 
                    className="fill-gold text-gold" 
                  />
                ))}
              </div>

              {/* Quote */}
              <blockquote className="font-serif text-lg leading-relaxed text-foreground mb-6">
                "{testimonial.text}"
              </blockquote>

              {/* Author */}
              <div className="flex items-center gap-3">
                <div className="h-px w-6 bg-gold/50" />
                <span className="font-sans text-sm text-muted-foreground">
                  {testimonial.author}
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
