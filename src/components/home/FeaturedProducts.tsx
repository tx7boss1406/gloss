import { Link } from 'react-router-dom';
import { ShoppingBag } from 'lucide-react';
import product1 from '@/assets/product-gloss-rose.jpg';
import product2 from '@/assets/product-mirror.jpg';
import product3 from '@/assets/product-tiara.jpg';
import product4 from '@/assets/product-necessaire.jpg';

const products = [
  {
    id: 1,
    name: 'Gloss Hidratante Rosé',
    price: 'R$ 49,90',
    image: product1,
    tag: 'Mais vendido',
  },
  {
    id: 2,
    name: 'Espelho de Bolsa Pérola',
    price: 'R$ 39,90',
    image: product2,
    tag: null,
  },
  {
    id: 3,
    name: 'Tiara Cetim Nude',
    price: 'R$ 35,90',
    image: product3,
    tag: 'Novo',
  },
  {
    id: 4,
    name: 'Necessaire Elegance',
    price: 'R$ 79,90',
    image: product4,
    tag: null,
  },
];

const FeaturedProducts = () => {
  return (
    <section className="py-24 lg:py-32 bg-background">
      <div className="container-elegant">
        {/* Section header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-16">
          <div>
            <div className="flex items-center gap-4 mb-4">
              <div className="h-px w-8 bg-gold/50" />
              <span className="font-sans text-xs tracking-[0.3em] uppercase text-muted-foreground">
                Seleção especial
              </span>
            </div>
            <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-light text-foreground">
              Produtos em Destaque
            </h2>
          </div>
          <Link 
            to="/loja" 
            className="font-sans text-sm tracking-[0.1em] uppercase text-foreground/70 hover:text-foreground transition-colors link-underline"
          >
            Ver todos
          </Link>
        </div>

        {/* Products grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {products.map((product) => (
            <article key={product.id} className="group">
              {/* Image container */}
              <Link 
                to={`/produto/${product.id}`}
                className="block relative aspect-[3/4] overflow-hidden rounded-sm mb-5 bg-cream-dark"
              >
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                
                {/* Tag */}
                {product.tag && (
                  <span className="absolute top-4 left-4 px-3 py-1 bg-background/90 backdrop-blur-sm font-sans text-[10px] tracking-[0.15em] uppercase text-foreground">
                    {product.tag}
                  </span>
                )}

                {/* Quick add button */}
                <button 
                  className="absolute bottom-4 left-4 right-4 py-3 bg-background/95 backdrop-blur-sm
                           flex items-center justify-center gap-2
                           font-sans text-xs tracking-[0.1em] uppercase text-foreground
                           opacity-0 translate-y-4 transition-all duration-400 
                           group-hover:opacity-100 group-hover:translate-y-0
                           hover:bg-foreground hover:text-background"
                >
                  <ShoppingBag size={14} strokeWidth={1.5} />
                  Adicionar à bolsa
                </button>
              </Link>

              {/* Product info */}
              <Link to={`/produto/${product.id}`} className="block">
                <h3 className="font-serif text-base text-foreground mb-1 transition-colors group-hover:text-primary">
                  {product.name}
                </h3>
                <span className="font-sans text-sm text-muted-foreground">
                  {product.price}
                </span>
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedProducts;
