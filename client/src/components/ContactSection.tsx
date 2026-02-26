import { Mail, Linkedin, Github, MapPin, Phone } from 'lucide-react';

/**
 * Contact Section Component
 * Design: Minimalismo Técnico com Acentos Vibrantes
 * - CTA principal em laranja
 * - Links de contato em grid
 * - Footer com informações de copyright
 */

export default function ContactSection() {
  return (
    <section id="contact" className="py-20 bg-white">
      <div className="container">
        <div className="mb-16">
          <h2 className="text-4xl font-bold text-foreground mb-4">Vamos Conversar</h2>
          <div className="w-12 h-1 bg-accent rounded-full"></div>
          <p className="text-lg text-muted-foreground mt-4 max-w-2xl">
            Estou aberto a novas oportunidades, projetos desafiadores e colaborações. Sinta-se à vontade para entrar em contato!
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <div className="space-y-6">
            <h3 className="text-2xl font-bold text-foreground">Envie uma Mensagem</h3>
            <form className="space-y-4">
              <div>
                <label htmlFor="name" className="block text-sm font-semibold text-foreground mb-2">
                  Nome
                </label>
                <input
                  type="text"
                  id="name"
                  placeholder="Seu nome"
                  className="w-full px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary bg-secondary"
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-semibold text-foreground mb-2">
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  placeholder="seu.email@example.com"
                  className="w-full px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary bg-secondary"
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-semibold text-foreground mb-2">
                  Mensagem
                </label>
                <textarea
                  id="message"
                  placeholder="Sua mensagem aqui..."
                  rows={5}
                  className="w-full px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary bg-secondary resize-none"
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full px-6 py-3 bg-accent text-accent-foreground rounded-lg hover:shadow-lg transition-all duration-200 font-semibold"
              >
                Enviar Mensagem
              </button>
            </form>
          </div>

          {/* Contact Information */}
          <div className="space-y-8">
            <h3 className="text-2xl font-bold text-foreground">Informações de Contato</h3>

            {/* Email */}
            <a
              href="mailto:marina.oliveira@datainsights.com"
              className="flex gap-4 p-4 bg-secondary rounded-lg hover:shadow-md transition-all duration-200 group"
            >
              <div className="p-3 bg-primary text-primary-foreground rounded-lg group-hover:bg-accent transition-colors">
                <Mail size={24} />
              </div>
              <div>
                <h4 className="font-semibold text-foreground">Email</h4>
                <p className="text-muted-foreground">marina.oliveira@datainsights.com</p>
              </div>
            </a>

            {/* LinkedIn */}
            <a
              href="https://linkedin.com/in/marina-oliveira-dados"
              target="_blank"
              rel="noopener noreferrer"
              className="flex gap-4 p-4 bg-secondary rounded-lg hover:shadow-md transition-all duration-200 group"
            >
              <div className="p-3 bg-primary text-primary-foreground rounded-lg group-hover:bg-accent transition-colors">
                <Linkedin size={24} />
              </div>
              <div>
                <h4 className="font-semibold text-foreground">LinkedIn</h4>
                <p className="text-muted-foreground">linkedin.com/in/marina-oliveira-dados</p>
              </div>
            </a>

            {/* GitHub */}
            <a
              href="https://github.com/marina-oliveira"
              target="_blank"
              rel="noopener noreferrer"
              className="flex gap-4 p-4 bg-secondary rounded-lg hover:shadow-md transition-all duration-200 group"
            >
              <div className="p-3 bg-primary text-primary-foreground rounded-lg group-hover:bg-accent transition-colors">
                <Github size={24} />
              </div>
              <div>
                <h4 className="font-semibold text-foreground">GitHub</h4>
                <p className="text-muted-foreground">github.com/marina-oliveira</p>
              </div>
            </a>

            {/* Location */}
            <div className="flex gap-4 p-4 bg-secondary rounded-lg">
              <div className="p-3 bg-primary text-primary-foreground rounded-lg">
                <MapPin size={24} />
              </div>
              <div>
                <h4 className="font-semibold text-foreground">Localização</h4>
                <p className="text-muted-foreground">São Paulo, Brasil</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="mt-20 pt-12 border-t border-border">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
            {/* About Footer */}
            <div>
              <h4 className="font-bold text-foreground mb-3">Marina Oliveira</h4>
              <p className="text-sm text-muted-foreground">
                Analista de Dados Sênior com 6+ anos de experiência em transformação de dados em insights estratégicos.
              </p>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="font-bold text-foreground mb-3">Links Rápidos</h4>
              <ul className="space-y-2 text-sm">
                <li>
                  <a href="#about" className="text-muted-foreground hover:text-accent transition-colors">
                    Sobre Mim
                  </a>
                </li>
                <li>
                  <a href="#projects" className="text-muted-foreground hover:text-accent transition-colors">
                    Projetos
                  </a>
                </li>
                <li>
                  <a href="#stack" className="text-muted-foreground hover:text-accent transition-colors">
                    Stack Técnica
                  </a>
                </li>
                <li>
                  <a href="#contact" className="text-muted-foreground hover:text-accent transition-colors">
                    Contato
                  </a>
                </li>
              </ul>
            </div>

            {/* Social Links */}
            <div>
              <h4 className="font-bold text-foreground mb-3">Redes Sociais</h4>
              <div className="flex gap-3">
                <a
                  href="https://linkedin.com/in/marina-oliveira-dados"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 bg-secondary rounded-lg hover:bg-primary hover:text-primary-foreground transition-colors"
                  aria-label="LinkedIn"
                >
                  <Linkedin size={20} />
                </a>
                <a
                  href="https://github.com/marina-oliveira"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 bg-secondary rounded-lg hover:bg-primary hover:text-primary-foreground transition-colors"
                  aria-label="GitHub"
                >
                  <Github size={20} />
                </a>
                <a
                  href="mailto:marina.oliveira@datainsights.com"
                  className="p-2 bg-secondary rounded-lg hover:bg-primary hover:text-primary-foreground transition-colors"
                  aria-label="Email"
                >
                  <Mail size={20} />
                </a>
              </div>
            </div>
          </div>

          {/* Copyright */}
          <div className="border-t border-border pt-8 text-center text-sm text-muted-foreground">
            <p>© 2024 Marina Oliveira. Todos os direitos reservados.</p>
            <p className="mt-2">Portfólio profissional desenvolvido com React, Tailwind CSS e ❤️</p>
          </div>
        </div>
      </footer>
    </section>
  );
}
