import Navigation from "@/components/Navigation";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import ProjectsSection from "@/components/ProjectsSection";
import StackSection from "@/components/StackSection";
import DifferentialsSection from "@/components/DifferentialsSection";
import ContactSection from "@/components/ContactSection";

/**
 * Home Page - Portfólio Analista de Dados Sênior
 * Design: Minimalismo Técnico com Acentos Vibrantes
 * 
 * Paleta de Cores:
 * - Primary: #1E40AF (Azul Profundo)
 * - Accent: #FF6B35 (Laranja Vibrante)
 * - Background: #FFFFFF (Branco Puro)
 * - Secondary: #F8F9FA (Cinza Muito Claro)
 * - Text: #1F2937 (Cinza Escuro)
 * 
 * Tipografia:
 * - Display: Poppins Bold
 * - Heading: Poppins SemiBold
 * - Body: Inter Regular
 * - Code: JetBrains Mono
 */
export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navigation />
      <main className="flex-grow">
        <HeroSection />
        <AboutSection />
        <ProjectsSection />
        <StackSection />
        <DifferentialsSection />
        <ContactSection />
      </main>
    </div>
  );
}
