import { GraduationCap } from "lucide-react"

const education = [
  {
    degree: "B.Tech in Computer Engineering",
    institution: "Charotar University of Science and Technology (CHARUSAT)",
    location: "Changa, India",
    period: "2021 - 2025",
    cgpa: "8.52",
  },
]

export function Education() {
  return (
    <section className="w-full py-20 px-4 sm:px-6 lg:px-8 bg-card/30 dark:bg-card/20">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold text-foreground mb-16 text-center">Education</h2>

        <div className="grid md:grid-cols-2 gap-6">
          {education.map((edu, index) => (
            <div
              key={index}
              className="bg-background border border-border rounded-lg p-6 hover:border-primary/50 hover:bg-background/80 transition-all"
            >
              <div className="flex items-start gap-4">
                <div className="p-3 bg-primary/10 rounded-lg mt-1">
                  <GraduationCap className="w-5 h-5 text-primary" />
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-primary">{edu.degree}</h3>
                  <p className="text-lg font-medium text-foreground mb-1">{edu.institution}</p>
                  <p className="text-sm text-muted-foreground mb-3">
                    {edu.period} • {edu.location}
                  </p>
                  <p className="font-semibold text-foreground">CGPA: {edu.cgpa}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
