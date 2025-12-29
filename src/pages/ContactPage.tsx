import { useState } from 'react';
import { Mail, MapPin, Send } from 'lucide-react';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import { useToast } from '@/hooks/use-toast';

const ContactPage = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: 'Mensagem enviada!',
      description: 'Entraremos em contato em breve.',
    });
    setFormData({ name: '', email: '', subject: '', message: '' });
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="pt-28 lg:pt-32">
        {/* Hero */}
        <section className="container-elegant pb-16 lg:pb-24">
          <div className="text-center max-w-2xl mx-auto">
            <div className="flex items-center justify-center gap-4 mb-6">
              <div className="h-px w-12 bg-gold/50" />
              <span className="font-sans text-xs tracking-[0.3em] uppercase text-muted-foreground">
                Fale Conosco
              </span>
              <div className="h-px w-12 bg-gold/50" />
            </div>
            <h1 className="font-serif text-4xl md:text-5xl font-light text-foreground mb-4">
              Contato
            </h1>
            <p className="font-sans text-muted-foreground">
              Estamos aqui para ajudar. Entre em contato conosco.
            </p>
          </div>
        </section>

        {/* Contact section */}
        <section className="container-elegant pb-24 lg:pb-32">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
            {/* Contact info */}
            <div>
              <div className="gold-line mb-8" />
              <h2 className="font-serif text-2xl lg:text-3xl font-light text-foreground mb-6">
                Entre em contato
              </h2>
              <p className="font-sans text-muted-foreground leading-relaxed mb-10">
                Tem alguma dúvida, sugestão ou precisa de ajuda com seu pedido? 
                Nossa equipe está pronta para atender você com todo o carinho.
              </p>

              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <Mail size={18} className="text-primary" />
                  </div>
                  <div>
                    <h3 className="font-sans text-sm font-medium text-foreground mb-1">Email</h3>
                    <p className="font-sans text-sm text-muted-foreground">contato@elise.com.br</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <MapPin size={18} className="text-primary" />
                  </div>
                  <div>
                    <h3 className="font-sans text-sm font-medium text-foreground mb-1">Localização</h3>
                    <p className="font-sans text-sm text-muted-foreground">São Paulo, Brasil</p>
                  </div>
                </div>
              </div>

              <div className="mt-12">
                <h3 className="font-serif text-lg text-foreground mb-4">Horário de Atendimento</h3>
                <div className="space-y-2 font-sans text-sm text-muted-foreground">
                  <p>Segunda a Sexta: 9h às 18h</p>
                  <p>Sábado: 9h às 13h</p>
                </div>
              </div>
            </div>

            {/* Contact form */}
            <div className="bg-cream-dark p-8 lg:p-12 rounded-sm">
              <h3 className="font-serif text-xl text-foreground mb-6">Envie uma mensagem</h3>
              
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="block font-sans text-xs tracking-wider uppercase text-muted-foreground mb-2">
                    Nome
                  </label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    required
                    className="w-full bg-background border border-border rounded-sm px-4 py-3 font-sans text-sm
                             text-foreground placeholder:text-muted-foreground
                             focus:outline-none focus:border-foreground/30 transition-colors"
                    placeholder="Seu nome"
                  />
                </div>

                <div>
                  <label className="block font-sans text-xs tracking-wider uppercase text-muted-foreground mb-2">
                    Email
                  </label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    required
                    className="w-full bg-background border border-border rounded-sm px-4 py-3 font-sans text-sm
                             text-foreground placeholder:text-muted-foreground
                             focus:outline-none focus:border-foreground/30 transition-colors"
                    placeholder="seu@email.com"
                  />
                </div>

                <div>
                  <label className="block font-sans text-xs tracking-wider uppercase text-muted-foreground mb-2">
                    Assunto
                  </label>
                  <input
                    type="text"
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    required
                    className="w-full bg-background border border-border rounded-sm px-4 py-3 font-sans text-sm
                             text-foreground placeholder:text-muted-foreground
                             focus:outline-none focus:border-foreground/30 transition-colors"
                    placeholder="Como podemos ajudar?"
                  />
                </div>

                <div>
                  <label className="block font-sans text-xs tracking-wider uppercase text-muted-foreground mb-2">
                    Mensagem
                  </label>
                  <textarea
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    required
                    rows={5}
                    className="w-full bg-background border border-border rounded-sm px-4 py-3 font-sans text-sm
                             text-foreground placeholder:text-muted-foreground resize-none
                             focus:outline-none focus:border-foreground/30 transition-colors"
                    placeholder="Sua mensagem..."
                  />
                </div>

                <button
                  type="submit"
                  className="w-full btn-elegant flex items-center justify-center gap-3"
                >
                  <Send size={16} />
                  Enviar mensagem
                </button>
              </form>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default ContactPage;
