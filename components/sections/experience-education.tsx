import { Briefcase, GraduationCap } from "lucide-react"

const experiences = [
  {
    role: "Jr. Data Engineer",
    company: "Inferenz",
    location: "Ahmedabad, India",
    period: "December 2024 - Present",
    description: [
      "Working on real-world data engineering workflows using Snowflake, Databricks, AWS, and Python, with hands-on exposure to ETL/ELT pipelines, data validation, and modern warehouse architectures."
    ],
  },
  {
    role: "Software Engineer Intern",
    company: "9Brainz",
    location: "Rajkot, India",
    period: "May 2024 - June 2024",
    description: [
      "Contributed to the development of a web-based application, implementing authentication, REST APIs, and core CRUD features to improve user experience.",
    ],
  },
]

const educationData = [
  {
    degree: "B.Tech in Computer Engineering",
    institution: "Charotar University of Science and Technology (CHARUSAT)",
    location: "Changa, India",
    period: "2021 - 2025",
    cgpa: "8.52",
  },
]

export function ExperienceEducation() {
  return (
    <section className="w-full py-20 px-4 sm:px-6 lg:px-8 bg-background">
      <div className="max-w-6xl mx-auto">
        {/* Mobile View - Stacked */}
        <div className="lg:hidden space-y-16">
          {/* Experience Section */}
          <div>
            <h2 className="text-4xl font-bold text-foreground mb-12">Experience</h2>
            <div className="space-y-8">
              {experiences.map((exp, index) => (
                <div key={index} className="relative pl-8">
                  <div className="absolute left-0 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary/40 to-primary/20"></div>
                  <div className="absolute -left-2 top-1 w-5 h-5 bg-primary rounded-full border-2 border-background shadow-md"></div>

                  <div className="bg-card border border-border/60 rounded-lg p-6 hover:border-primary/40 hover:bg-card/70 transition-all">
                    <div className="flex items-start gap-3">
                      <div className="p-2 bg-primary/10 rounded-lg flex-shrink-0">
                        <Briefcase className="w-5 h-5 text-primary" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className="text-lg font-bold text-foreground">{exp.role}</h3>
                        <p className="text-base font-medium text-primary">{exp.company}</p>
                        <p className="text-sm text-muted-foreground mb-3">
                          {exp.period} • {exp.location}
                        </p>
                        <ul className="space-y-2">
                          {exp.description.map((point, i) => (
                            <li key={i} className="text-muted-foreground flex gap-3 text-sm">
                              <span className="text-primary flex-shrink-0">▸</span>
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

          {/* Education Section */}
          <div>
            <h2 className="text-4xl font-bold text-foreground mb-12">Education</h2>
            <div className="space-y-8">
              {educationData.map((edu, index) => (
                <div key={index} className="relative pl-8">
                  <div className="absolute left-0 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary/40 to-primary/20"></div>
                  <div className="absolute -left-2 top-1 w-5 h-5 bg-primary rounded-full border-2 border-background shadow-md"></div>

                  <div className="bg-card border border-border/60 rounded-lg p-6 hover:border-primary/40 hover:bg-card/70 transition-all">
                    <div className="flex items-start gap-3">
                      <div className="p-2 bg-primary/10 rounded-lg flex-shrink-0">
                        <GraduationCap className="w-5 h-5 text-primary" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className="text-lg font-bold text-primary">{edu.degree}</h3>
                        <p className="font-medium text-foreground text-base">{edu.institution}</p>
                        <p className="text-sm text-muted-foreground mb-3">
                          {edu.period} • {edu.location}
                        </p>
                        <p className="font-semibold text-foreground text-sm">CGPA: {edu.cgpa}</p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Desktop View - Side by Side with Central Timeline */}
        <div className="hidden lg:block">
          <div className="grid grid-cols-2 gap-20 relative">
            {/* Central Timeline Line */}
            <div className="absolute left-1/2 top-0 bottom-0 transform -translate-x-1/2 w-1 bg-gradient-to-b from-primary/20 via-primary/40 to-primary/20 rounded-full"></div>

            {/* Left Column - Experience */}
            <div>
              <h2 className="text-4xl font-bold text-foreground mb-16">Experience</h2>

              <div className="space-y-12">
                {experiences.map((exp, index) => (
                  <div key={index} className="relative">
                    <div className="absolute -right-[2.5rem] top-6 w-5 h-5 bg-primary rounded-full border-3 border-background shadow-lg transform -translate-x-1/2"></div>
                    <div className="absolute -right-[2.5rem] top-6 w-5 h-5 rounded-full border border-primary/40 transform -translate-x-1/2 animate-pulse"></div>

                    <div className="bg-card border border-border/50 rounded-lg p-6 hover:border-primary/40 hover:shadow-md transition-all">
                      <div className="flex items-start gap-3">
                        <div className="p-2 bg-primary/10 rounded-lg flex-shrink-0">
                          <Briefcase className="w-5 h-5 text-primary" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <h3 className="text-lg font-bold text-foreground">{exp.role}</h3>
                          <p className="text-base font-medium text-primary">{exp.company}</p>
                          <p className="text-sm text-muted-foreground mb-3">
                            {exp.period} • {exp.location}
                          </p>

                          <ul className="space-y-2">
                            {exp.description.map((point, i) => (
                              <li key={i} className="text-muted-foreground flex gap-3 text-sm">
                                <span className="text-primary flex-shrink-0">▸</span>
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

            {/* Right Column - Education */}
            <div>
              <h2 className="text-4xl font-bold text-foreground mb-16">Education</h2>

              <div className="space-y-12">
                {educationData.map((edu, index) => (
                  <div key={index} className="relative">
                    <div className="absolute -left-[2.5rem] top-6 w-5 h-5 bg-primary rounded-full border-3 border-background shadow-lg transform translate-x-1/2"></div>
                    <div className="absolute -left-[2.5rem] top-6 w-5 h-5 rounded-full border border-primary/40 transform translate-x-1/2 animate-pulse"></div>

                    <div className="bg-card border border-border/50 rounded-lg p-6 hover:border-primary/40 hover:shadow-md transition-all">
                      <div className="flex items-start gap-3">
                        <div className="p-2 bg-primary/10 rounded-lg flex-shrink-0">
                          <GraduationCap className="w-5 h-5 text-primary" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <h3 className="text-lg font-bold text-base">{edu.degree}</h3>
                          <p className="font-medium text-foreground text-primary">{edu.institution}</p>
                          <p className="text-sm text-muted-foreground mb-3">
                            {edu.period} • {edu.location}
                          </p>
                          <p className="font-semibold text-foreground text-sm">CGPA: {edu.cgpa}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
