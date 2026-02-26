import { useState } from 'react';
import { Menu, X } from 'lucide-react';

/**
 * Navigation Component
 * Design: Minimalismo Técnico com Acentos Vibrantes
 * - Background branco puro com border inferior em cinza claro
 * - Logo/nome em azul profundo (#1E40AF)
 * - Links em cinza escuro com hover em laranja (#FF6B35)
 * - Navegação fixa no topo
 */
export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { label: 'Sobre', href: '#about' },
    { label: 'Projetos', href: '#projects' },
    { label: 'Stack', href: '#stack' },
    { label: 'Diferenciais', href: '#differentials' },
    { label: 'Contato', href: '#contact' },
  ];

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsOpen(false);
    }
  };

  return (
    <nav className="fixed top-0 left-0 right-0 bg-white border-b border-border z-50 shadow-sm">
      <div className="container flex items-center justify-between h-16">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
            <span className="text-primary-foreground font-bold text-lg">MO</span>
          </div>
          <div className="hidden sm:block">
            <h1 className="text-lg font-bold text-foreground">Marina Oliveira</h1>
            <p className="text-xs text-muted-foreground">Analista de Dados Sênior</p>
          </div>
        </div>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <button
              key={link.label}
              onClick={() => scrollToSection(link.href)}
              className="text-foreground hover:text-accent font-medium transition-colors duration-200 text-sm"
            >
              {link.label}
            </button>
          ))}
          <a
            href="mailto:marina.oliveira@datainsights.com"
            className="px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:shadow-lg transition-all duration-200 font-medium text-sm"
          >
            Contato
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden p-2 hover:bg-secondary rounded-lg transition-colors"
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Navigation */}
      {isOpen && (
        <div className="md:hidden border-t border-border bg-white">
          <div className="container py-4 flex flex-col gap-3">
            {navLinks.map((link) => (
              <button
                key={link.label}
                onClick={() => scrollToSection(link.href)}
                className="text-left text-foreground hover:text-accent font-medium transition-colors py-2"
              >
                {link.label}
              </button>
            ))}
            <a
              href="mailto:marina.oliveira@datainsights.com"
              className="w-full px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:shadow-lg transition-all font-medium text-center"
            >
              Contato
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}
