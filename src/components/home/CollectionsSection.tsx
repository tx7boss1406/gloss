import { Link } from 'react-router-dom';
import collectionGloss from '@/assets/collection-gloss.jpg';
import collectionAccessories from '@/assets/collection-accessories.jpg';
import collectionMirrors from '@/assets/collection-mirrors.jpg';
import collectionKits from '@/assets/collection-kits.jpg';

const collections = [
  {
    id: 1,
    name: 'Gloss & Beauty',
    description: 'Brilho e cor para seus lábios',
    image: collectionGloss,
    href: '/colecoes/gloss',
  },
  {
    id: 2,
    name: 'Acessórios',
    description: 'Tiaras, presilhas e detalhes',
    image: collectionAccessories,
    href: '/colecoes/acessorios',
  },
  {
    id: 3,
    name: 'Espelhos & Necessaires',
    description: 'Companheiros de bolsa',
    image: collectionMirrors,
    href: '/colecoes/espelhos',
  },
  {
    id: 4,
    name: 'Kits Presenteáveis',
    description: 'Presentes especiais',
    image: collectionKits,
    href: '/colecoes/kits',
  },
];

const CollectionsSection = () => {
  return (
    <section className="py-24 lg:py-32 bg-background">
      <div className="container-elegant">
        {/* Section header */}
        <div className="text-center mb-16 lg:mb-20">
          <div className="flex items-center justify-center gap-4 mb-6">
            <div className="h-px w-12 bg-gold/50" />
            <span className="font-sans text-xs tracking-[0.3em] uppercase text-muted-foreground">
              Explore
            </span>
            <div className="h-px w-12 bg-gold/50" />
          </div>
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-light text-foreground">
            Nossas Coleções
          </h2>
        </div>

        {/* Collections grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {collections.map((collection, index) => (
            <Link
              key={collection.id}
              to={collection.href}
              className="group relative aspect-[4/5] md:aspect-[3/4] overflow-hidden rounded-sm"
            >
              {/* Image */}
              <img
                src={collection.image}
                alt={collection.name}
                className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
              
              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 via-foreground/10 to-transparent transition-opacity duration-400" />
              
              {/* Content */}
              <div className="absolute inset-0 flex flex-col justify-end p-8 lg:p-10">
                <span className="font-sans text-xs tracking-[0.2em] uppercase text-background/70 mb-2">
                  {collection.description}
                </span>
                <h3 className="font-serif text-2xl lg:text-3xl text-background font-light">
                  {collection.name}
                </h3>
                
                {/* Hover arrow */}
                <div className="mt-4 flex items-center gap-2 opacity-0 translate-x-[-10px] transition-all duration-400 group-hover:opacity-100 group-hover:translate-x-0">
                  <span className="font-sans text-xs tracking-[0.15em] uppercase text-background/80">
                    Ver coleção
                  </span>
                  <svg 
                    width="20" 
                    height="20" 
                    viewBox="0 0 24 24" 
                    fill="none" 
                    className="text-background/80"
                  >
                    <path 
                      d="M5 12H19M19 12L12 5M19 12L12 19" 
                      stroke="currentColor" 
                      strokeWidth="1.5" 
                      strokeLinecap="round" 
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CollectionsSection;
