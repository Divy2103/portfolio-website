import { Briefcase } from "lucide-react"

const experiences = [
  {
    role: "Jr. Data Engineer",
    company: "Inferenz",
    location: "Ahmedabad, India",
    period: "December 2024 - Present",
    description: [
      "Gaining hands-on experience with Snowflake, Databricks, AWS, and Python through internal training",
      "Learning and applying ETL/ELT workflows, pipeline structuring, and cloud data warehousing concepts",
      "Writing SQL and Python scripts to validate data ingestion and test pipeline components",
      "Developing practical understanding of CDC/SCD techniques, Medallion Architecture, and workflow orchestration",
    ],
  },
  {
    role: "Software Engineer Intern",
    company: "9Brainz",
    location: "Rajkot, India",
    period: "May 2024 - June 2024",
    description: [
      "Actively contributed to end-to-end development of a web-based note-taking platform",
      "Implemented user authentication & Google Sign-In with personalized profile management",
      "Worked on RESTful API integration and front-end components to enhance user experience",
      "Developed CRUD functionality and tagging features for the application",
    ],
  },
]

export function Experience() {
  return (
    <section className="w-full py-20 px-4 sm:px-6 lg:px-8 bg-background">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold text-foreground mb-16 text-center">Experience</h2>

        <div className="space-y-8">
          {experiences.map((exp, index) => (
            <div
              key={index}
              className="relative pl-8 border-l-2 border-primary/30 hover:border-primary/60 transition-colors"
            >
              <div className="absolute -left-3.5 top-1.5 w-5 h-5 bg-primary rounded-full border-4 border-background"></div>

              <div className="bg-card border border-border rounded-lg p-6 hover:border-primary/50 hover:bg-card/80 transition-all">
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-primary/10 rounded-lg mt-1">
                    <Briefcase className="w-5 h-5 text-primary" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold text-foreground">{exp.role}</h3>
                    <p className="text-lg font-medium text-primary">{exp.company}</p>
                    <p className="text-sm text-muted-foreground mb-4">
                      {exp.period} • {exp.location}
                    </p>

                    <ul className="space-y-2">
                      {exp.description.map((point, i) => (
                        <li key={i} className="text-muted-foreground flex gap-3">
                          <span className="text-primary mt-1">▸</span>
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
