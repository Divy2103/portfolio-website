import { Database, Cloud, Code, Zap, BarChart3, Package } from "lucide-react"

const skillCategories = [
  {
    title: "Data Engineering",
    icon: Database,
    skills: ["Databricks", "Snowflake", "Delta Lake", "DBT", "Apache Airflow"],
  },
  {
    title: "Databases",
    icon: Cloud,
    skills: ["PostgreSQL", "MySQL", "MongoDB", "AWS S3", "Azure Blob"],
  },
  {
    title: "Programming",
    icon: Code,
    skills: ["Python", "SQL", "JavaScript", "Bash", "C++"],
  },
  {
    title: "Cloud & DevOps",
    icon: Zap,
    skills: ["AWS", "Docker", "Git", "GitHub", "Azure"],
  },
  {
    title: "Analytics & BI",
    icon: BarChart3,
    skills: ["Power BI", "Domo", "Spark SQL", "Data Visualization"],
  },
  {
    title: "Frameworks & Tools",
    icon: Package,
    skills: ["PySpark", "Pandas", "Node.js", "React.js", "Tailwind CSS"],
  },
]

export function Skills() {
  return (
    <section className="w-full py-24 px-4 sm:px-6 lg:px-8 bg-background">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-20">
          <h2 className="text-4xl sm:text-5xl font-bold text-foreground mb-4">Skills & Technologies</h2>
          <p className="text-muted-foreground text-lg">Core competencies for building scalable data solutions</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category) => {
            const Icon = category.icon
            return (
              <div
                key={category.title}
                className="group p-6 rounded-lg border border-border hover:border-primary/50 bg-card/30 hover:bg-card/50 transition-smooth"
              >
                <div className="flex items-center gap-3 mb-5">
                  <Icon className="w-5 h-5 text-primary" />
                  <h3 className="text-lg font-semibold text-foreground">{category.title}</h3>
                </div>

                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-3 py-1.5 text-sm bg-primary/10 hover:bg-primary/20 text-primary rounded-md font-medium transition-colors duration-200"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
