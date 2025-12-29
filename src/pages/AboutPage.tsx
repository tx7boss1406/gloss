import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import aboutImage from '@/assets/concept-lifestyle.jpg';
import storyImage from '@/assets/hero-beauty.jpg';

const AboutPage = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="pt-28 lg:pt-32">
        {/* Hero */}
        <section className="container-elegant pb-16 lg:pb-24">
          <div className="text-center max-w-3xl mx-auto">
            <div className="flex items-center justify-center gap-4 mb-6">
              <div className="h-px w-12 bg-gold/50" />
              <span className="font-sans text-xs tracking-[0.3em] uppercase text-muted-foreground">
                Nossa História
              </span>
              <div className="h-px w-12 bg-gold/50" />
            </div>
            <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-light text-foreground mb-6">
              Sobre a <span className="italic">Baumgartenslz</span>
            </h1>
            <p className="font-sans text-lg text-muted-foreground leading-relaxed">
              Acreditamos que a beleza está nos pequenos detalhes do dia a dia
            </p>
          </div>
        </section>

        {/* Story section */}
        <section className="pb-24 lg:pb-32">
          <div className="container-elegant">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
              {/* Image */}
              <div className="relative aspect-[4/5] overflow-hidden rounded-sm">
                <img
                  src={storyImage}
                  alt="Nossa história"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-4 border border-gold/20 rounded-sm pointer-events-none" />
              </div>

              {/* Content */}
              <div>
                <div className="gold-line mb-8" />
                <h2 className="font-serif text-3xl lg:text-4xl font-light text-foreground mb-6">
                  Nossa marca nasceu do amor pelos{' '}
                  <span className="italic">detalhes</span>
                </h2>
                <div className="space-y-6 text-muted-foreground font-sans leading-relaxed">
                  <p>
                    A Baumgartenslz nasceu de um sonho simples: criar peças que fizessem 
                    parte da rotina feminina de forma especial. Acreditamos que 
                    cada detalhe importa — do espelho que você guarda na bolsa 
                    ao gloss que ilumina seu sorriso.
                  </p>
                  <p>
                    Nossa curadoria é feita com carinho, buscando sempre peças 
                    que unem qualidade, beleza e funcionalidade. Queremos que 
                    cada produto nosso traga um momento de cuidado e delicadeza 
                    ao seu dia.
                  </p>
                  <p>
                    Mais do que acessórios, criamos companheiros de jornada — 
                    pequenos objetos que carregam história e fazem parte dos 
                    seus momentos mais especiais.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Values section */}
        <section className="py-24 lg:py-32 bg-cream-dark">
          <div className="container-elegant">
            <div className="text-center mb-16">
              <h2 className="font-serif text-3xl lg:text-4xl font-light text-foreground">
                Nossos Valores
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
              {[
                {
                  title: 'Qualidade',
                  description: 'Selecionamos cada peça com cuidado, priorizando materiais nobres e acabamentos impecáveis.',
                },
                {
                  title: 'Delicadeza',
                  description: 'Do design à embalagem, cada detalhe é pensado para transmitir elegância e feminilidade.',
                },
                {
                  title: 'Autenticidade',
                  description: 'Criamos para mulheres reais, que valorizam a beleza autêntica e os pequenos prazeres.',
                },
              ].map((value, index) => (
                <div key={index} className="text-center">
                  <div className="w-12 h-px bg-gold mx-auto mb-6" />
                  <h3 className="font-serif text-xl text-foreground mb-4">
                    {value.title}
                  </h3>
                  <p className="font-sans text-sm text-muted-foreground leading-relaxed">
                    {value.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Mission section */}
        <section className="py-24 lg:py-32">
          <div className="container-elegant">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
              {/* Content */}
              <div className="order-2 lg:order-1">
                <div className="gold-line mb-8" />
                <h2 className="font-serif text-3xl lg:text-4xl font-light text-foreground mb-6">
                  Nossa <span className="italic">missão</span>
                </h2>
                <div className="space-y-6 text-muted-foreground font-sans leading-relaxed">
                  <p>
                    Queremos fazer parte dos seus momentos. Daquele instante 
                    em que você se olha no espelho antes de sair, do retoque 
                    rápido no banheiro do restaurante, do gloss que você passa 
                    sem pensar enquanto espera o café.
                  </p>
                  <p>
                    Nossa missão é transformar esses pequenos gestos em rituais 
                    de autocuidado, oferecendo produtos que unem praticidade, 
                    beleza e aquele toque especial que só a Baumgartenslz tem.
                  </p>
                </div>

                {/* Signature */}
                <div className="flex items-center gap-4 mt-10">
                  <div className="h-px w-8 bg-gold" />
                  <span className="font-serif text-lg italic text-foreground/70">
                    Com carinho, Baumgartenslz
                  </span>
                </div>
              </div>

              {/* Image */}
              <div className="order-1 lg:order-2">
                <div className="relative aspect-square overflow-hidden rounded-sm">
                  <img
                    src={aboutImage}
                    alt="Nossa missão"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default AboutPage;
