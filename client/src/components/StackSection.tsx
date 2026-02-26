/**
 * Stack Section Component
 * Design: Minimalismo Técnico com Acentos Vibrantes
 * - Grid de tecnologias por categoria
 * - Badges em azul profundo com ícones
 * - Organização clara e visual
 */

interface StackCategory {
  title: string;
  items: string[];
}

const stackData: StackCategory[] = [
  {
    title: "Linguagens",
    items: ["SQL", "Python", "T-SQL", "PL/SQL"]
  },
  {
    title: "Banco de Dados",
    items: ["SQL Server", "PostgreSQL", "MySQL", "Oracle"]
  },
  {
    title: "BI & Visualização",
    items: ["Power BI", "Tableau", "Excel Avançado", "Jupyter Notebook"]
  },
  {
    title: "Ferramentas & Frameworks",
    items: ["Pandas", "NumPy", "SQLAlchemy", "Apache Airflow"]
  },
  {
    title: "Cloud & DevOps",
    items: ["AWS", "Azure", "Git", "Docker"]
  },
  {
    title: "Modelagem de Dados",
    items: ["Star Schema", "Snowflake Schema", "SCD", "Dimensional Modeling"]
  }
];

export default function StackSection() {
  return (
    <section id="stack" className="py-20 bg-white">
      <div className="container">
        <div className="mb-16">
          <h2 className="text-4xl font-bold text-foreground mb-4">Stack Técnica</h2>
          <div className="w-12 h-1 bg-accent rounded-full"></div>
          <p className="text-lg text-muted-foreground mt-4 max-w-2xl">
            Ferramentas e tecnologias que domino para entregar soluções de dados de alta qualidade.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {stackData.map((category, idx) => (
            <div key={idx} className="space-y-4">
              <h3 className="text-xl font-bold text-foreground border-b-2 border-accent pb-2">
                {category.title}
              </h3>
              <div className="flex flex-wrap gap-3">
                {category.items.map((item, itemIdx) => (
                  <span
                    key={itemIdx}
                    className="px-4 py-2 bg-primary text-primary-foreground rounded-full text-sm font-semibold hover:shadow-md transition-all duration-200 cursor-default"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Tech Stack Visualization */}
        <div className="mt-16 p-8 bg-secondary rounded-lg border border-border">
          <h3 className="text-2xl font-bold text-foreground mb-6">Proficiência por Área</h3>
          <div className="space-y-6">
            <div>
              <div className="flex justify-between mb-2">
                <span className="font-semibold text-foreground">SQL Avançado</span>
                <span className="text-accent font-bold">95%</span>
              </div>
              <div className="w-full bg-border rounded-full h-3">
                <div className="bg-primary h-3 rounded-full" style={{ width: '95%' }}></div>
              </div>
            </div>

            <div>
              <div className="flex justify-between mb-2">
                <span className="font-semibold text-foreground">Python para Dados</span>
                <span className="text-accent font-bold">90%</span>
              </div>
              <div className="w-full bg-border rounded-full h-3">
                <div className="bg-primary h-3 rounded-full" style={{ width: '90%' }}></div>
              </div>
            </div>

            <div>
              <div className="flex justify-between mb-2">
                <span className="font-semibold text-foreground">Power BI</span>
                <span className="text-accent font-bold">88%</span>
              </div>
              <div className="w-full bg-border rounded-full h-3">
                <div className="bg-primary h-3 rounded-full" style={{ width: '88%' }}></div>
              </div>
            </div>

            <div>
              <div className="flex justify-between mb-2">
                <span className="font-semibold text-foreground">Modelagem de Dados</span>
                <span className="text-accent font-bold">92%</span>
              </div>
              <div className="w-full bg-border rounded-full h-3">
                <div className="bg-primary h-3 rounded-full" style={{ width: '92%' }}></div>
              </div>
            </div>

            <div>
              <div className="flex justify-between mb-2">
                <span className="font-semibold text-foreground">ETL & Pipelines</span>
                <span className="text-accent font-bold">87%</span>
              </div>
              <div className="w-full bg-border rounded-full h-3">
                <div className="bg-primary h-3 rounded-full" style={{ width: '87%' }}></div>
              </div>
            </div>

            <div>
              <div className="flex justify-between mb-2">
                <span className="font-semibold text-foreground">Cloud (AWS/Azure)</span>
                <span className="text-accent font-bold">80%</span>
              </div>
              <div className="w-full bg-border rounded-full h-3">
                <div className="bg-primary h-3 rounded-full" style={{ width: '80%' }}></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
