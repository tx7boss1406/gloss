import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ShoppingBag, SlidersHorizontal, X } from 'lucide-react';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import product1 from '@/assets/product-gloss-rose.jpg';
import product2 from '@/assets/product-mirror.jpg';
import product3 from '@/assets/product-tiara.jpg';
import product4 from '@/assets/product-necessaire.jpg';
import collection1 from '@/assets/collection-gloss.jpg';
import collection2 from '@/assets/collection-accessories.jpg';

const allProducts = [
  { id: 1, name: 'Gloss Hidratante Rosé', price: 'R$ 49,90', image: product1, category: 'Gloss & Beauty', tag: 'Mais vendido' },
  { id: 2, name: 'Espelho de Bolsa Pérola', price: 'R$ 39,90', image: product2, category: 'Espelhos & Necessaires', tag: null },
  { id: 3, name: 'Tiara Cetim Nude', price: 'R$ 35,90', image: product3, category: 'Acessórios', tag: 'Novo' },
  { id: 4, name: 'Necessaire Elegance', price: 'R$ 79,90', image: product4, category: 'Espelhos & Necessaires', tag: null },
  { id: 5, name: 'Gloss Hidratante Nude', price: 'R$ 49,90', image: collection1, category: 'Gloss & Beauty', tag: null },
  { id: 6, name: 'Kit Presilhas Pérola', price: 'R$ 45,90', image: collection2, category: 'Acessórios', tag: 'Novo' },
];

const categories = ['Todos', 'Gloss & Beauty', 'Acessórios', 'Espelhos & Necessaires', 'Kits'];

const ShopPage = () => {
  const [selectedCategory, setSelectedCategory] = useState('Todos');
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  const filteredProducts = selectedCategory === 'Todos' 
    ? allProducts 
    : allProducts.filter(p => p.category === selectedCategory);

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="pt-28 lg:pt-32">
        {/* Hero */}
        <section className="container-elegant pb-12 lg:pb-16">
          <div className="text-center max-w-2xl mx-auto">
            <div className="flex items-center justify-center gap-4 mb-6">
              <div className="h-px w-12 bg-gold/50" />
              <span className="font-sans text-xs tracking-[0.3em] uppercase text-muted-foreground">
                Coleção Completa
              </span>
              <div className="h-px w-12 bg-gold/50" />
            </div>
            <h1 className="font-serif text-4xl md:text-5xl font-light text-foreground mb-4">
              Nossa Loja
            </h1>
            <p className="font-sans text-muted-foreground">
              Descubra peças selecionadas para fazer parte da sua rotina
            </p>
          </div>
        </section>

        {/* Filters */}
        <section className="container-elegant pb-12">
          {/* Desktop filters */}
          <div className="hidden lg:flex items-center justify-center gap-8 border-y border-border py-6">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`font-sans text-sm tracking-wide transition-colors ${
                  selectedCategory === category 
                    ? 'text-foreground' 
                    : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          {/* Mobile filter button */}
          <div className="lg:hidden flex items-center justify-between border-y border-border py-4">
            <span className="font-sans text-sm text-muted-foreground">
              {filteredProducts.length} produtos
            </span>
            <button
              onClick={() => setIsFilterOpen(true)}
              className="flex items-center gap-2 font-sans text-sm text-foreground"
            >
              <SlidersHorizontal size={16} />
              Filtrar
            </button>
          </div>

          {/* Mobile filter drawer */}
          <div className={`lg:hidden fixed inset-0 z-50 transition-opacity duration-300 ${
            isFilterOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
          }`}>
            <div className="absolute inset-0 bg-foreground/20" onClick={() => setIsFilterOpen(false)} />
            <div className={`absolute right-0 top-0 bottom-0 w-80 bg-background p-8 transition-transform duration-300 ${
              isFilterOpen ? 'translate-x-0' : 'translate-x-full'
            }`}>
              <div className="flex items-center justify-between mb-8">
                <h3 className="font-serif text-xl text-foreground">Filtrar</h3>
                <button onClick={() => setIsFilterOpen(false)}>
                  <X size={24} className="text-foreground" />
                </button>
              </div>
              <div className="space-y-4">
                {categories.map((category) => (
                  <button
                    key={category}
                    onClick={() => {
                      setSelectedCategory(category);
                      setIsFilterOpen(false);
                    }}
                    className={`block w-full text-left py-2 font-sans text-sm transition-colors ${
                      selectedCategory === category 
                        ? 'text-foreground' 
                        : 'text-muted-foreground'
                    }`}
                  >
                    {category}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Products grid */}
        <section className="container-elegant pb-24 lg:pb-32">
          <div className="grid grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {filteredProducts.map((product) => (
              <article key={product.id} className="group">
                <Link 
                  to={`/produto/${product.id}`}
                  className="block relative aspect-[3/4] overflow-hidden rounded-sm mb-4 bg-cream-dark"
                >
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  
                  {product.tag && (
                    <span className="absolute top-3 left-3 px-3 py-1 bg-background/90 backdrop-blur-sm font-sans text-[10px] tracking-[0.15em] uppercase text-foreground">
                      {product.tag}
                    </span>
                  )}

                  <button 
                    className="absolute bottom-3 left-3 right-3 py-2.5 bg-background/95 backdrop-blur-sm
                             flex items-center justify-center gap-2
                             font-sans text-xs tracking-[0.1em] uppercase text-foreground
                             opacity-0 translate-y-4 transition-all duration-400 
                             group-hover:opacity-100 group-hover:translate-y-0
                             hover:bg-foreground hover:text-background"
                  >
                    <ShoppingBag size={14} strokeWidth={1.5} />
                    <span className="hidden sm:inline">Adicionar</span>
                  </button>
                </Link>

                <Link to={`/produto/${product.id}`} className="block">
                  <h3 className="font-serif text-sm lg:text-base text-foreground mb-1 transition-colors group-hover:text-primary">
                    {product.name}
                  </h3>
                  <span className="font-sans text-sm text-muted-foreground">
                    {product.price}
                  </span>
                </Link>
              </article>
            ))}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default ShopPage;
