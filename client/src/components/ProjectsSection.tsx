import { useState } from 'react';
import { ChevronDown, Code, Database } from 'lucide-react';

/**
 * Projects Section Component
 * Design: Minimalismo Técnico com Acentos Vibrantes
 * - Cards em grid 2x3 com hover effects
 * - Expandível para mostrar detalhes técnicos
 * - Exemplos de SQL e Python destacados
 * - Métricas de impacto em laranja
 */

interface Project {
  id: number;
  name: string;
  description: string;
  problem: string;
  technologies: string[];
  steps: string[];
  sqlExample: string;
  pythonExample: string;
  results: string;
  impact: string[];
}

const projectsData: Project[] = [
  {
    id: 1,
    name: "Dashboard de Análise de Vendas",
    description: "Dashboard executivo multi-dimensional para análise de vendas em tempo real",
    problem: "Dados de vendas espalhados em múltiplas planilhas Excel, sem visibilidade consolidada.",
    technologies: ["SQL Server", "Power BI", "DAX", "Excel"],
    steps: [
      "Análise de requisitos com stakeholders",
      "Modelagem dimensional com tabelas fato e dimensões",
      "Criação de stored procedures para ETL automatizado",
      "Desenvolvimento de medidas DAX complexas",
      "Design de dashboard com 5 páginas temáticas",
      "Implementação de segurança em nível de linha"
    ],
    sqlExample: "CREATE PROCEDURE sp_LoadSalesData AS BEGIN\n  INSERT INTO FactSales SELECT * FROM staging.Sales\nEND",
    pythonExample: "df_sales = pd.read_sql('SELECT * FROM FactSales', engine)\ndf_summary = df_sales.groupby('RegionKey').agg({'Revenue': 'sum'})",
    results: "Dashboard em produção utilizado por 50+ usuários diariamente.",
    impact: [
      "Redução de 95% no tempo de consolidação",
      "Aumento de 40% na velocidade de decisão",
      "Economia de R$ 150k em custos de estoque"
    ]
  },
  {
    id: 2,
    name: "Pipeline ETL de Limpeza de Dados",
    description: "Pipeline automatizado para limpeza, validação e transformação de dados",
    problem: "Dados de clientes chegavam de 3 sistemas diferentes com inconsistências e duplicatas.",
    technologies: ["Python", "Pandas", "SQLAlchemy", "Apache Airflow"],
    steps: [
      "Análise de qualidade de dados das 3 fontes",
      "Definição de regras de validação e limpeza",
      "Desenvolvimento de scripts Python para ETL",
      "Implementação de pipeline com Apache Airflow",
      "Criação de data quality checks e alertas",
      "Documentação de lineagem de dados"
    ],
    sqlExample: "CREATE VIEW vw_DuplicateCustomers AS\nSELECT customer_id, COUNT(*) FROM customers\nGROUP BY customer_id HAVING COUNT(*) > 1",
    pythonExample: "df = df.drop_duplicates(subset=['email'])\ndf['email'] = df['email'].str.lower().str.strip()",
    results: "Pipeline em produção processando 2M+ registros diariamente.",
    impact: [
      "Redução de 95% no tempo de processamento",
      "Taxa de erro reduzida para 0.2%",
      "Economia de 30h/semana de trabalho manual"
    ]
  },
  {
    id: 3,
    name: "Data Warehouse Dimensional",
    description: "Arquitetura e implementação de data warehouse com modelagem Star Schema",
    problem: "Relatórios operacionais construídos em bancos transacionais causavam impacto em performance.",
    technologies: ["SQL Server", "T-SQL", "Star Schema"],
    steps: [
      "Análise de requisitos de negócio",
      "Design de tabelas fato e dimensões",
      "Implementação de Slowly Changing Dimensions",
      "Criação de stored procedures para incremental load",
      "Otimização de índices e particionamento",
      "Testes de performance e escalabilidade"
    ],
    sqlExample: "CREATE TABLE FactSales (\n  SalesKey INT PRIMARY KEY,\n  DateKey INT, CustomerKey INT,\n  FOREIGN KEY (DateKey) REFERENCES DimDate\n)",
    pythonExample: "df_date = pd.DataFrame({'DateKey': dates, 'Year': years})\ndf_date.to_sql('DimDate', engine)",
    results: "Data warehouse em produção com 500M+ registros.",
    impact: [
      "Redução de 94% no tempo de query",
      "Suporte a 500M+ registros históricos",
      "Redução de 80% na carga do banco transacional"
    ]
  },
  {
    id: 4,
    name: "Análise de Churn de Clientes",
    description: "Desenvolvimento de análise de churn com modelo preditivo para retenção proativa",
    problem: "Empresa perdia 15% de clientes mensalmente sem entender os motivos.",
    technologies: ["Python", "Pandas", "Scikit-learn", "SQL"],
    steps: [
      "Definição de churn (inatividade > 90 dias)",
      "Análise exploratória de dados de clientes",
      "Feature engineering com métricas comportamentais",
      "Desenvolvimento de modelo de classificação",
      "Validação e calibração do modelo",
      "Implementação de scoring mensal de risco"
    ],
    sqlExample: "SELECT customer_id, DATEDIFF(DAY, MAX(sale_date), GETDATE()) as days_inactive\nFROM sales GROUP BY customer_id",
    pythonExample: "model = LogisticRegression()\nmodel.fit(X_scaled, y)\ndf['churn_probability'] = model.predict_proba(X_scaled)[:, 1]",
    results: "Modelo com ROC-AUC de 0.87. Redução de churn em 35%.",
    impact: [
      "Modelo com ROC-AUC de 0.87",
      "Redução de 35% na taxa de churn",
      "Economia de R$ 500k em receita evitada"
    ]
  },
  {
    id: 5,
    name: "Automação de Relatórios",
    description: "Sistema automatizado de geração e distribuição de relatórios executivos diários",
    problem: "Relatórios eram gerados manualmente todos os dias, levando 3 horas.",
    technologies: ["Python", "Pandas", "Openpyxl", "SMTP"],
    steps: [
      "Análise de requisitos dos relatórios existentes",
      "Desenvolvimento de scripts Python para extração",
      "Criação de templates Excel com formatação",
      "Implementação de agendador com APScheduler",
      "Configuração de envio automático por email",
      "Criação de log de execução e alertas"
    ],
    sqlExample: "SELECT COUNT(*) as unique_customers, SUM(amount) as total_revenue\nFROM sales WHERE CAST(sale_date AS DATE) = CAST(GETDATE() AS DATE)",
    pythonExample: "schedule.every().day.at('08:00').do(self.run_daily_report)\nwb.save('report.xlsx')",
    results: "Sistema em produção gerando 5 relatórios diários automaticamente.",
    impact: [
      "Redução de 100% no tempo manual de geração",
      "Taxa de sucesso de 99.8%",
      "Economia de 15h/semana de trabalho"
    ]
  },
  {
    id: 6,
    name: "Otimização de Query SQL",
    description: "Otimização de query que processava 500M+ registros, reduzindo de 45 minutos para 8 segundos",
    problem: "Query de análise de vendas levava 45+ minutos para executar.",
    technologies: ["SQL Server", "Query Optimization", "Indexing"],
    steps: [
      "Análise de plano de execução",
      "Identificação de table scans e missing indexes",
      "Reescrita de query com CTEs e window functions",
      "Criação de índices estratégicos",
      "Atualização de estatísticas",
      "Testes de performance antes/depois"
    ],
    sqlExample: "WITH FilteredSales AS (\n  SELECT customer_id, amount FROM sales WHERE sale_date >= '2023-01-01'\n)\nSELECT customer_id, SUM(amount) FROM FilteredSales GROUP BY customer_id",
    pythonExample: "start_time = time.time()\nresult = conn.execute(text(optimized_query))\nprint(f'Time: {time.time() - start_time:.2f}s')",
    results: "Query otimizada reduzida de 45 minutos para 8 segundos (94% de redução).",
    impact: [
      "Redução de 94% no tempo de execução",
      "Melhoria de 5.6x na performance",
      "Redução de 60% na carga de CPU"
    ]
  }
];

export default function ProjectsSection() {
  const [expandedId, setExpandedId] = useState<number | null>(null);

  const toggleExpand = (id: number) => {
    setExpandedId(expandedId === id ? null : id);
  };

  return (
    <section id="projects" className="py-20 bg-white">
      <div className="container">
        <div className="mb-16">
          <h2 className="text-4xl font-bold text-foreground mb-4">Projetos em Destaque</h2>
          <div className="w-12 h-1 bg-accent rounded-full"></div>
          <p className="text-lg text-muted-foreground mt-4 max-w-2xl">
            Seis projetos completos que demonstram expertise técnica em SQL, Python, Power BI e arquitetura de dados.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projectsData.map((project) => (
            <div
              key={project.id}
              className="bg-white border border-border rounded-lg overflow-hidden hover:shadow-lg transition-all duration-300 flex flex-col"
            >
              {/* Card Header */}
              <div className="p-6 border-b border-border bg-secondary">
                <h3 className="text-xl font-bold text-foreground mb-2">{project.name}</h3>
                <p className="text-sm text-muted-foreground line-clamp-2">{project.description}</p>
              </div>

              {/* Card Body */}
              <div className="p-6 flex-grow">
                <div className="mb-4">
                  <h4 className="text-xs font-semibold text-muted-foreground uppercase mb-2">Problema</h4>
                  <p className="text-sm text-foreground line-clamp-3">{project.problem}</p>
                </div>

                <div className="mb-4">
                  <h4 className="text-xs font-semibold text-muted-foreground uppercase mb-2">Tecnologias</h4>
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.slice(0, 3).map((tech, idx) => (
                      <span
                        key={idx}
                        className="px-2 py-1 bg-primary text-primary-foreground text-xs rounded font-medium"
                      >
                        {tech}
                      </span>
                    ))}
                    {project.technologies.length > 3 && (
                      <span className="px-2 py-1 bg-muted text-muted-foreground text-xs rounded font-medium">
                        +{project.technologies.length - 3}
                      </span>
                    )}
                  </div>
                </div>

                {/* Impact Metrics */}
                <div className="mb-4 p-3 bg-accent bg-opacity-10 rounded-lg border border-accent border-opacity-20">
                  <h4 className="text-xs font-semibold text-accent uppercase mb-2">Impacto Principal</h4>
                  <p className="text-sm font-bold text-accent">{project.impact[0]}</p>
                </div>
              </div>

              {/* Expand Button */}
              <button
                onClick={() => toggleExpand(project.id)}
                className="w-full px-6 py-3 border-t border-border bg-secondary hover:bg-muted transition-colors flex items-center justify-between"
              >
                <span className="font-semibold text-foreground">Ver Detalhes</span>
                <ChevronDown
                  size={20}
                  className={`transition-transform duration-300 ${expandedId === project.id ? 'rotate-180' : ''}`}
                />
              </button>
            </div>
          ))}
        </div>

        {/* Expanded Details */}
        {expandedId && (
          <div className="mt-12 p-8 bg-secondary rounded-lg border border-border">
            {(() => {
              const project = projectsData.find((p) => p.id === expandedId);
              if (!project) return null;

              return (
                <div className="space-y-8">
                  <div>
                    <h3 className="text-3xl font-bold text-foreground mb-2">{project.name}</h3>
                    <p className="text-lg text-muted-foreground">{project.description}</p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div>
                      <h4 className="text-lg font-bold text-foreground mb-4">Etapas Técnicas</h4>
                      <ol className="space-y-2">
                        {project.steps.map((step, idx) => (
                          <li key={idx} className="flex gap-3 text-sm text-foreground">
                            <span className="font-bold text-accent">{idx + 1}.</span>
                            <span>{step}</span>
                          </li>
                        ))}
                      </ol>
                    </div>

                    <div>
                      <h4 className="text-lg font-bold text-foreground mb-4">Métricas de Impacto</h4>
                      <ul className="space-y-2">
                        {project.impact.map((metric, idx) => (
                          <li key={idx} className="flex gap-2 text-sm text-foreground">
                            <span className="text-accent font-bold">✓</span>
                            <span>{metric}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Code Examples */}
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    {/* SQL Example */}
                    <div>
                      <div className="flex items-center gap-2 mb-3">
                        <Database size={20} className="text-primary" />
                        <h4 className="text-lg font-bold text-foreground">Exemplo SQL</h4>
                      </div>
                      <pre className="bg-foreground text-primary-foreground p-4 rounded-lg overflow-x-auto text-xs font-mono">
                        <code>{project.sqlExample}</code>
                      </pre>
                    </div>

                    {/* Python Example */}
                    <div>
                      <div className="flex items-center gap-2 mb-3">
                        <Code size={20} className="text-accent" />
                        <h4 className="text-lg font-bold text-foreground">Exemplo Python</h4>
                      </div>
                      <pre className="bg-foreground text-primary-foreground p-4 rounded-lg overflow-x-auto text-xs font-mono">
                        <code>{project.pythonExample}</code>
                      </pre>
                    </div>
                  </div>

                  {/* Results */}
                  <div className="p-4 bg-white rounded-lg border border-border">
                    <h4 className="text-lg font-bold text-foreground mb-2">Resultados</h4>
                    <p className="text-foreground">{project.results}</p>
                  </div>

                  <button
                    onClick={() => setExpandedId(null)}
                    className="w-full px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:shadow-lg transition-all font-semibold"
                  >
                    Fechar Detalhes
                  </button>
                </div>
              );
            })()}
          </div>
        )}
      </div>
    </section>
  );
}
