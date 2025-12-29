import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Search, ShoppingBag, Menu, X } from 'lucide-react';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { name: 'Início', path: '/' },
    { name: 'Coleções', path: '/colecoes' },
    { name: 'Loja', path: '/loja' },
    { name: 'Sobre', path: '/sobre' },
    { name: 'Contato', path: '/contato' },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-sm">
      <div className="container-elegant">
        {/* Top bar with gold line */}
        <div className="h-px w-full bg-gradient-to-r from-transparent via-gold/30 to-transparent" />
        
        <div className="flex items-center justify-between h-20 lg:h-24">
          {/* Mobile menu button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="lg:hidden p-2 text-foreground/70 hover:text-foreground transition-colors"
            aria-label="Menu"
          >
            {isMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>

          {/* Navigation - Desktop */}
          <nav className="hidden lg:flex items-center gap-10">
            {navLinks.slice(0, 3).map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`text-xs font-sans tracking-[0.2em] uppercase transition-all duration-300
                  ${isActive(link.path) 
                    ? 'text-foreground' 
                    : 'text-foreground/60 hover:text-foreground'
                  }
                  link-underline`}
              >
                {link.name}
              </Link>
            ))}
          </nav>

          {/* Logo */}
          <Link 
            to="/" 
            className="absolute left-1/2 -translate-x-1/2 lg:static lg:translate-x-0"
          >
            <h1 className="font-serif text-2xl lg:text-3xl font-medium tracking-wide text-foreground">
              Baumgarten.Slz
            </h1>
          </Link>

          {/* Navigation - Desktop (right side) */}
          <nav className="hidden lg:flex items-center gap-10">
            {navLinks.slice(3).map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`text-xs font-sans tracking-[0.2em] uppercase transition-all duration-300
                  ${isActive(link.path) 
                    ? 'text-foreground' 
                    : 'text-foreground/60 hover:text-foreground'
                  }
                  link-underline`}
              >
                {link.name}
              </Link>
            ))}
          </nav>

          {/* Icons */}
          <div className="flex items-center gap-5">
            <button
              onClick={() => setIsSearchOpen(!isSearchOpen)}
              className="p-2 text-foreground/70 hover:text-foreground transition-colors"
              aria-label="Buscar"
            >
              <Search size={20} strokeWidth={1.5} />
            </button>
            <Link 
              to="/sacola" 
              className="p-2 text-foreground/70 hover:text-foreground transition-colors relative"
              aria-label="Sacola"
            >
              <ShoppingBag size={20} strokeWidth={1.5} />
              <span className="absolute -top-1 -right-1 w-4 h-4 bg-primary text-primary-foreground text-[10px] font-sans rounded-full flex items-center justify-center">
                2
              </span>
            </Link>
          </div>
        </div>

        {/* Search bar */}
        <div className={`overflow-hidden transition-all duration-400 ${isSearchOpen ? 'max-h-20 pb-6' : 'max-h-0'}`}>
          <div className="relative">
            <input
              type="text"
              placeholder="O que você procura?"
              className="w-full bg-transparent border-b border-border py-3 pr-12 font-sans text-sm 
                       placeholder:text-muted-foreground focus:outline-none focus:border-foreground/30
                       transition-colors"
            />
            <Search size={18} className="absolute right-0 top-1/2 -translate-y-1/2 text-muted-foreground" />
          </div>
        </div>

        <div className="h-px w-full bg-border" />
      </div>

      {/* Mobile menu */}
      <div 
        className={`lg:hidden fixed inset-x-0 top-20 bg-background border-b border-border
                    transition-all duration-400 ${isMenuOpen ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-4 pointer-events-none'}`}
      >
        <nav className="container-elegant py-8 flex flex-col gap-6">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              onClick={() => setIsMenuOpen(false)}
              className={`text-sm font-sans tracking-[0.15em] uppercase transition-colors
                ${isActive(link.path) 
                  ? 'text-foreground' 
                  : 'text-foreground/60'
                }`}
            >
              {link.name}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
};

export default Header;
