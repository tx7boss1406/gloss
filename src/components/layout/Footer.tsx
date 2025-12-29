import { Link } from 'react-router-dom';
import { Instagram, Mail, MapPin } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-cream-dark border-t border-border">
      <div className="container-elegant py-16 lg:py-24">
        {/* Main footer content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
          {/* Brand column */}
          <div className="lg:col-span-1">
            <Link to="/" className="inline-block mb-6">
              <h2 className="font-serif text-2xl font-medium tracking-wide text-foreground">
                Baumgartenslz
              </h2>
            </Link>
            <p className="font-sans text-sm text-muted-foreground leading-relaxed max-w-xs">
              Beleza e delicadeza em cada detalhe. Acessórios pensados para fazer parte 
              da sua rotina e realçar sua essência.
            </p>
            {/* Social icons */}
            <div className="flex items-center gap-4 mt-6">
              <a 
                href="#" 
                className="p-2 text-foreground/50 hover:text-foreground transition-colors"
                aria-label="Instagram"
              >
                <Instagram size={18} strokeWidth={1.5} />
              </a>
              <a 
                href="#" 
                className="p-2 text-foreground/50 hover:text-foreground transition-colors"
                aria-label="Email"
              >
                <Mail size={18} strokeWidth={1.5} />
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="font-serif text-sm tracking-[0.15em] uppercase text-foreground mb-6">
              Navegação
            </h3>
            <ul className="space-y-3">
              {['Início', 'Coleções', 'Loja', 'Sobre a Marca', 'Contato'].map((item) => (
                <li key={item}>
                  <Link 
                    to="#" 
                    className="font-sans text-sm text-muted-foreground hover:text-foreground transition-colors link-underline"
                  >
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Customer Service */}
          <div>
            <h3 className="font-serif text-sm tracking-[0.15em] uppercase text-foreground mb-6">
              Atendimento
            </h3>
            <ul className="space-y-3">
              {['Perguntas Frequentes', 'Trocas e Devoluções', 'Entregas', 'Rastrear Pedido', 'Termos de Uso'].map((item) => (
                <li key={item}>
                  <Link 
                    to="#" 
                    className="font-sans text-sm text-muted-foreground hover:text-foreground transition-colors link-underline"
                  >
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-serif text-sm tracking-[0.15em] uppercase text-foreground mb-6">
              Contato
            </h3>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <Mail size={16} className="text-gold mt-1 flex-shrink-0" />
                <span className="font-sans text-sm text-muted-foreground">
                  contato@baumgartenslz.com.br
                </span>
              </div>
              <div className="flex items-start gap-3">
                <MapPin size={16} className="text-gold mt-1 flex-shrink-0" />
                <span className="font-sans text-sm text-muted-foreground">
                 São Luis, Brasil
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="gold-divider my-12" />

        {/* Bottom bar */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="font-sans text-xs text-muted-foreground tracking-wide">
            © 2026 Baumgartenslz. Todos os direitos reservados.
          </p>
          <div className="flex items-center gap-6">
            <Link 
              to="#" 
              className="font-sans text-xs text-muted-foreground hover:text-foreground transition-colors"
            >
              Política de Privacidade
            </Link>
            <Link 
              to="#" 
              className="font-sans text-xs text-muted-foreground hover:text-foreground transition-colors"
            >
              Termos e Condições
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
