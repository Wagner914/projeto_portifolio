import { Brain, Zap, BarChart3, Layers, Shield, Rocket } from 'lucide-react';

/**
 * Differentials Section Component
 * Design: Minimalismo Técnico com Acentos Vibrantes
 * - Cards com ícones em laranja
 * - Grid 2x3 com descrições detalhadas
 * - Destaque visual com bordas em azul profundo
 */

interface Differential {
  icon: React.ReactNode;
  title: string;
  description: string;
}

const differentials: Differential[] = [
  {
    icon: <Brain size={32} className="text-accent" />,
    title: "Pensamento Analítico Avançado",
    description: "Capacidade de decompor problemas complexos em questões analíticas estruturadas, identificar padrões em dados e formular hipóteses testáveis que geram insights acionáveis."
  },
  {
    icon: <Zap size={32} className="text-accent" />,
    title: "Performance Tuning",
    description: "Expertise em otimização de queries SQL, análise de planos de execução e índices. Histórico de reduzir queries de 45+ minutos para 8 segundos em bases com 500M+ registros."
  },
  {
    icon: <BarChart3 size={32} className="text-accent" />,
    title: "Data Storytelling",
    description: "Habilidade de comunicar insights técnicos de forma clara e impactante para públicos não-técnicos, com foco em recomendações acionáveis que impactam decisões estratégicas."
  },
  {
    icon: <Layers size={32} className="text-accent" />,
    title: "Modelagem Dimensional",
    description: "Domínio de Star Schema, Snowflake Schema e Slowly Changing Dimensions. Experiência em construção de data warehouses escaláveis que suportam análises multi-dimensionais."
  },
  {
    icon: <Shield size={32} className="text-accent" />,
    title: "Governança de Dados",
    description: "Implementação de data quality checks, data lineage, metadados e políticas de acesso. Garantia de conformidade e confiabilidade dos dados em toda a organização."
  },
  {
    icon: <Rocket size={32} className="text-accent" />,
    title: "Automação e Escalabilidade",
    description: "Desenvolvimento de pipelines automatizados que processam 2M+ registros diariamente com taxa de erro < 0.2%. Economia de 40+ horas/mês em trabalho manual."
  }
];

export default function DifferentialsSection() {
  return (
    <section id="differentials" className="py-20 bg-secondary">
      <div className="container">
        <div className="mb-16">
          <h2 className="text-4xl font-bold text-foreground mb-4">Diferenciais Técnicos</h2>
          <div className="w-12 h-1 bg-accent rounded-full"></div>
          <p className="text-lg text-muted-foreground mt-4 max-w-2xl">
            Competências que me diferenciam como Analista de Dados Sênior e agregam valor estratégico aos projetos.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {differentials.map((diff, idx) => (
            <div
              key={idx}
              className="p-6 bg-white rounded-lg border-l-4 border-primary hover:shadow-lg transition-all duration-300"
            >
              <div className="mb-4">{diff.icon}</div>
              <h3 className="text-xl font-bold text-foreground mb-3">{diff.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{diff.description}</p>
            </div>
          ))}
        </div>

        {/* Expertise Highlights */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-6 bg-white rounded-lg border border-border text-center hover:shadow-lg transition-all">
            <p className="text-4xl font-bold text-primary mb-2">500M+</p>
            <p className="text-muted-foreground font-semibold">Registros Processados</p>
            <p className="text-sm text-muted-foreground mt-2">Experiência com bases de dados massivas</p>
          </div>

          <div className="p-6 bg-white rounded-lg border border-border text-center hover:shadow-lg transition-all">
            <p className="text-4xl font-bold text-accent mb-2">94%</p>
            <p className="text-muted-foreground font-semibold">Redução de Tempo</p>
            <p className="text-sm text-muted-foreground mt-2">Otimização de queries de 45min para 8seg</p>
          </div>

          <div className="p-6 bg-white rounded-lg border border-border text-center hover:shadow-lg transition-all">
            <p className="text-4xl font-bold text-primary mb-2">99.8%</p>
            <p className="text-muted-foreground font-semibold">Taxa de Sucesso</p>
            <p className="text-sm text-muted-foreground mt-2">Pipelines automatizados em produção</p>
          </div>
        </div>
      </div>
    </section>
  );
}
