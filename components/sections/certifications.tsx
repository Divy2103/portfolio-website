import { Award } from "lucide-react"

const certifications = [
  "Databricks Certified Data Engineer Associate",
  "SnowPro Associate: Platform Certification",
  "Astronomer Certification for Apache Airflow 3 Fundamentals",
  "dbt Fundamentals",
  "Hands-On Essentials: Data Engineering Workshop",
  "Hands-On Essentials: Data Lake Workshop",
  "Hands-On Essentials: Data Application Builders Workshop",
  "Hands-On Essentials: Data Warehousing Workshop",
]

export function Certifications() {
  return (
    <section className="w-full py-20 px-4 sm:px-6 lg:px-8 bg-background">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold text-foreground mb-16 text-center">Certifications</h2>

        <div className="grid md:grid-cols-2 gap-4">
          {certifications.map((cert, index) => (
            <div
              key={index}
              className="flex items-center gap-4 p-4 bg-card border border-border rounded-lg hover:border-primary/50 hover:bg-card/80 transition-all"
            >
              <Award className="w-5 h-5 text-primary flex-shrink-0" />
              <p className="text-foreground font-medium">{cert}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
