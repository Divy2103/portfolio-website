import { Award, ExternalLink } from "lucide-react"

const certifications = [
  {
    name: "Databricks Certified Data Engineer Associate",
    verifyUrl: "https://credentials.databricks.com/19041400-5bfa-4c43-bf2f-fb4b3f5edff7#acc.gsZWUwpQ",
  },
  {
    name: "SnowPro Associate: Platform Certification",
    verifyUrl: "https://achieve.snowflake.com/2a97f520-64a0-48b4-98c8-3e07a3667a9c#acc.PqJHACpN",
  },
  {
    name: "Astronomer Certification for Apache Airflow 3 Fundamentals",
    verifyUrl: "https://www.credly.com/badges/37a500b9-1f76-4017-ae52-bbad58eb58b0/public_url",
  },
  {
    name: "dbt Fundamentals",
    verifyUrl: "https://credentials.getdbt.com/b0df78b7-5903-41c9-9b3a-36154191cadc",
  },
]

export function Certifications() {
  return (
    <section className="w-full py-20 px-4 sm:px-6 lg:px-8 bg-background">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold text-foreground mb-16 text-center">Certifications</h2>

        <div className="grid md:grid-cols-2 gap-4">
          {certifications.map((cert, index) => (
            <a
              key={index}
              href={cert.verifyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between gap-4 p-4 bg-card border border-border rounded-lg hover:border-primary/50 hover:bg-card/80 transition-all cursor-pointer group"
            >
              <div className="flex items-center gap-4 flex-1">
                <Award className="w-5 h-5 text-primary flex-shrink-0" />
                <p className="text-foreground font-medium group-hover:text-primary transition-colors">{cert.name}</p>
              </div>
              <ExternalLink className="w-4 h-4 text-muted-foreground group-hover:text-primary flex-shrink-0 transition-colors" />
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
