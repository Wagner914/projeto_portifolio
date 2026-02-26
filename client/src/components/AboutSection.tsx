import { CheckCircle } from 'lucide-react';

/**
 * About Section Component
 * Design: Minimalismo Técnico com Acentos Vibrantes
 * - Texto em cinza escuro com destaque em laranja
 * - Cards com checkmarks em azul profundo
 * - Layout limpo e espaçado
 */
export default function AboutSection() {
  const highlights = [
    "6+ anos de experiência em análise de dados",
    "Construção de dashboards executivos com Power BI",
    "Otimização de consultas SQL em bases com 500M+ registros",
    "Automação de processos com Python (pandas, numpy, sqlalchemy)",
    "Criação de pipelines ETL e data warehouses",
    "Experiência com KPIs e métricas de negócio",
    "Modelagem dimensional e governança de dados",
    "Data storytelling e comunicação técnica"
  ];

  return (
    <section id="about" className="py-20 bg-secondary">
      <div className="container">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {/* Conteúdo */}
          <div className="space-y-6">
            <div>
              <h2 className="text-4xl font-bold text-foreground mb-4">Sobre Mim</h2>
              <div className="w-12 h-1 bg-accent rounded-full"></div>
            </div>

            <p className="text-lg text-muted-foreground leading-relaxed">
              Com mais de 6 anos de experiência em análise de dados, tenho desenvolvido expertise em transformar volumes massivos de dados em decisões estratégicas de negócio. Minha jornada começou como Analista Júnior em uma fintech, onde aprendi os fundamentos de SQL e análise exploratória.
            </p>

            <p className="text-lg text-muted-foreground leading-relaxed">
              Evoluí para Analista Pleno, liderando projetos de modelagem dimensional e construção de data warehouses, e atualmente atuo como Sênior, arquitetando soluções end-to-end de dados.
            </p>

            <p className="text-lg text-muted-foreground leading-relaxed">
              Minhas competências técnicas incluem domínio avançado de SQL (window functions, CTEs, query optimization), Python para limpeza e transformação de dados, Power BI para visualização executiva, e experiência com pipelines ETL em ambientes cloud.
            </p>

            <p className="text-lg text-muted-foreground leading-relaxed">
              Além das habilidades técnicas, trago uma forte compreensão de governança de dados, performance tuning e data storytelling. Tenho liderado iniciativas de automação de relatórios que resultaram em economia de 40+ horas/mês de trabalho manual.
            </p>
          </div>

          {/* Highlights Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {highlights.map((highlight, index) => (
              <div
                key={index}
                className="flex gap-3 p-4 bg-white rounded-lg border border-border hover:shadow-md transition-all duration-200"
              >
                <CheckCircle className="text-accent flex-shrink-0 mt-1" size={20} />
                <p className="text-sm text-foreground font-medium">{highlight}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
