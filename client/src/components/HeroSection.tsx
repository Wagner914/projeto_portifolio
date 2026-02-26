import { ArrowRight, Github, Linkedin, Mail } from 'lucide-react';

/**
 * Hero Section Component
 * Design: Minimalismo Técnico com Acentos Vibrantes
 * - Background com imagem gerada (hero-data-analytics.png)
 * - Texto branco com contraste alto
 * - CTA em laranja vibrante (#FF6B35)
 * - Layout assimétrico: texto à esquerda, imagem à direita
 */
export default function HeroSection() {
  return (
    <section className="pt-32 pb-20 bg-white overflow-hidden">
      <div className="container">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Conteúdo à esquerda */}
          <div className="flex flex-col gap-6">
            <div className="space-y-2">
              <p className="text-accent font-semibold text-sm uppercase tracking-wider">
                Bem-vindo ao meu portfólio
              </p>
              <h1 className="text-5xl lg:text-6xl font-bold text-foreground leading-tight">
                Marina Oliveira
              </h1>
              <p className="text-2xl text-muted-foreground font-medium">
                Analista de Dados Sênior
              </p>
            </div>

            <p className="text-lg text-muted-foreground leading-relaxed max-w-lg">
              Com mais de 6 anos de experiência, transformo dados complexos em insights estratégicos. 
              Especialista em SQL avançado, Python para automação, Power BI e modelagem dimensional.
            </p>

            {/* Destaques */}
            <div className="grid grid-cols-2 gap-4 py-4">
              <div className="border-l-4 border-accent pl-4">
                <p className="text-3xl font-bold text-foreground">6+</p>
                <p className="text-sm text-muted-foreground">Anos de Experiência</p>
              </div>
              <div className="border-l-4 border-primary pl-4">
                <p className="text-3xl font-bold text-foreground">50+</p>
                <p className="text-sm text-muted-foreground">Projetos Entregues</p>
              </div>
            </div>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <a
                href="#projects"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-primary text-primary-foreground rounded-lg hover:shadow-lg transition-all duration-200 font-semibold"
              >
                Ver Projetos
                <ArrowRight size={20} />
              </a>
              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 border-2 border-primary text-primary rounded-lg hover:bg-secondary transition-all duration-200 font-semibold"
              >
                Entrar em Contato
              </a>
            </div>

            {/* Social Links */}
            <div className="flex gap-4 pt-4">
              <a
                href="https://linkedin.com/in/marina-oliveira-dados"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 bg-secondary rounded-lg hover:bg-accent hover:text-accent-foreground transition-all duration-200"
                aria-label="LinkedIn"
              >
                <Linkedin size={20} />
              </a>
              <a
                href="https://github.com/marina-oliveira"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 bg-secondary rounded-lg hover:bg-accent hover:text-accent-foreground transition-all duration-200"
                aria-label="GitHub"
              >
                <Github size={20} />
              </a>
              <a
                href="mailto:marina.oliveira@datainsights.com"
                className="p-3 bg-secondary rounded-lg hover:bg-accent hover:text-accent-foreground transition-all duration-200"
                aria-label="Email"
              >
                <Mail size={20} />
              </a>
            </div>
          </div>

          {/* Imagem à direita */}
          <div className="hidden lg:block relative">
            <div className="relative z-10 rounded-lg overflow-hidden shadow-2xl">
              <img
                src="https://private-us-east-1.manuscdn.com/sessionFile/4Wr0idgNy5Km8Xe6TZjwT9/sandbox/u2Re9sjSHOd1yF2wOUpcWW-img-1_1772104953000_na1fn_aGVyby1kYXRhLWFuYWx5dGljcw.png?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80"
                alt="Data Analytics Visualization"
                className="w-full h-auto object-cover"
              />
            </div>
            {/* Decorative elements */}
            <div className="absolute top-0 right-0 w-72 h-72 bg-accent opacity-10 rounded-full blur-3xl -z-10"></div>
            <div className="absolute bottom-0 left-0 w-72 h-72 bg-primary opacity-10 rounded-full blur-3xl -z-10"></div>
          </div>
        </div>
      </div>
    </section>
  );
}
