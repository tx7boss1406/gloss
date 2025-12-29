import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ShoppingBag, Heart, ChevronLeft, ChevronRight, Minus, Plus } from 'lucide-react';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import productMain from '@/assets/product-gloss-rose.jpg';
import product2 from '@/assets/collection-gloss.jpg';

const ProductPage = () => {
  const [quantity, setQuantity] = useState(1);
  const [selectedImage, setSelectedImage] = useState(0);
  const [isWishlisted, setIsWishlisted] = useState(false);

  const images = [productMain, product2];

  const product = {
    name: 'Gloss Hidratante',
    subtitle: 'Edição Rosé',
    price: 'R$ 49,90',
    description: 'Textura leve, brilho na medida certa e acabamento delicado. Fórmula enriquecida com vitamina E que hidrata enquanto realça a beleza natural dos seus lábios.',
    benefits: [
      'Hidratação duradoura',
      'Acabamento brilhante e natural',
      'Fórmula com vitamina E',
      'Não gruda e não resseca',
    ],
    howToUse: 'Aplique diretamente nos lábios, partindo do centro para as extremidades. Reaplique quantas vezes desejar ao longo do dia.',
    details: {
      volume: '8ml',
      origem: 'Brasil',
      vegano: 'Sim',
      crueltyFree: 'Sim',
    },
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="pt-28 lg:pt-32">
        {/* Breadcrumb */}
        <div className="container-elegant mb-8">
          <nav className="flex items-center gap-2 text-sm">
            <Link to="/" className="text-muted-foreground hover:text-foreground transition-colors">
              Início
            </Link>
            <span className="text-muted-foreground">/</span>
            <Link to="/loja" className="text-muted-foreground hover:text-foreground transition-colors">
              Loja
            </Link>
            <span className="text-muted-foreground">/</span>
            <span className="text-foreground">{product.name}</span>
          </nav>
        </div>

        {/* Product section */}
        <section className="container-elegant pb-24">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
            {/* Images */}
            <div className="space-y-4">
              {/* Main image */}
              <div className="relative aspect-[3/4] bg-cream-dark rounded-sm overflow-hidden">
                <img
                  src={images[selectedImage]}
                  alt={product.name}
                  className="w-full h-full object-cover"
                />
                
                {/* Navigation arrows */}
                <button
                  onClick={() => setSelectedImage(prev => prev === 0 ? images.length - 1 : prev - 1)}
                  className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-background/80 backdrop-blur-sm rounded-full flex items-center justify-center text-foreground hover:bg-background transition-colors"
                >
                  <ChevronLeft size={20} />
                </button>
                <button
                  onClick={() => setSelectedImage(prev => prev === images.length - 1 ? 0 : prev + 1)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-background/80 backdrop-blur-sm rounded-full flex items-center justify-center text-foreground hover:bg-background transition-colors"
                >
                  <ChevronRight size={20} />
                </button>
              </div>

              {/* Thumbnails */}
              <div className="flex gap-3">
                {images.map((img, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedImage(index)}
                    className={`w-20 h-20 rounded-sm overflow-hidden border-2 transition-colors ${
                      selectedImage === index ? 'border-foreground' : 'border-transparent'
                    }`}
                  >
                    <img src={img} alt="" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            </div>

            {/* Product info */}
            <div className="lg:py-8">
              {/* Title */}
              <div className="mb-8">
                <span className="font-sans text-xs tracking-[0.2em] uppercase text-muted-foreground block mb-2">
                  Gloss & Beauty
                </span>
                <h1 className="font-serif text-3xl lg:text-4xl font-light text-foreground mb-2">
                  {product.name}
                </h1>
                <p className="font-serif text-xl italic text-primary">
                  {product.subtitle}
                </p>
              </div>

              {/* Price */}
              <div className="mb-8">
                <span className="font-sans text-2xl text-foreground">
                  {product.price}
                </span>
              </div>

              {/* Description */}
              <p className="font-sans text-muted-foreground leading-relaxed mb-8">
                {product.description}
              </p>

              {/* Quantity */}
              <div className="flex items-center gap-6 mb-8">
                <span className="font-sans text-sm text-foreground">Quantidade:</span>
                <div className="flex items-center border border-border rounded-sm">
                  <button
                    onClick={() => setQuantity(q => Math.max(1, q - 1))}
                    className="w-10 h-10 flex items-center justify-center text-foreground hover:bg-muted transition-colors"
                  >
                    <Minus size={16} />
                  </button>
                  <span className="w-12 text-center font-sans text-foreground">{quantity}</span>
                  <button
                    onClick={() => setQuantity(q => q + 1)}
                    className="w-10 h-10 flex items-center justify-center text-foreground hover:bg-muted transition-colors"
                  >
                    <Plus size={16} />
                  </button>
                </div>
              </div>

              {/* Actions */}
              <div className="flex gap-4 mb-10">
                <button className="flex-1 btn-elegant flex items-center justify-center gap-3">
                  <ShoppingBag size={18} strokeWidth={1.5} />
                  Adicionar à bolsa
                </button>
                <button
                  onClick={() => setIsWishlisted(!isWishlisted)}
                  className={`w-12 h-12 border rounded-sm flex items-center justify-center transition-all duration-300 ${
                    isWishlisted 
                      ? 'border-primary bg-primary/10 text-primary' 
                      : 'border-border text-foreground/50 hover:text-foreground hover:border-foreground'
                  }`}
                >
                  <Heart size={20} strokeWidth={1.5} fill={isWishlisted ? 'currentColor' : 'none'} />
                </button>
              </div>

              {/* Divider */}
              <div className="gold-divider mb-10" />

              {/* Benefits */}
              <div className="mb-8">
                <h3 className="font-serif text-lg text-foreground mb-4">Benefícios</h3>
                <ul className="space-y-2">
                  {product.benefits.map((benefit, index) => (
                    <li key={index} className="flex items-center gap-3 font-sans text-sm text-muted-foreground">
                      <div className="w-1 h-1 rounded-full bg-gold" />
                      {benefit}
                    </li>
                  ))}
                </ul>
              </div>

              {/* How to use */}
              <div className="mb-8">
                <h3 className="font-serif text-lg text-foreground mb-4">Como usar</h3>
                <p className="font-sans text-sm text-muted-foreground leading-relaxed">
                  {product.howToUse}
                </p>
              </div>

              {/* Details */}
              <div>
                <h3 className="font-serif text-lg text-foreground mb-4">Detalhes</h3>
                <dl className="grid grid-cols-2 gap-4">
                  {Object.entries(product.details).map(([key, value]) => (
                    <div key={key}>
                      <dt className="font-sans text-xs uppercase tracking-wider text-muted-foreground mb-1">
                        {key}
                      </dt>
                      <dd className="font-sans text-sm text-foreground">{value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default ProductPage;
