import { Hero } from "@/components/sections/hero"
import { About } from "@/components/sections/about"
import { Skills } from "@/components/sections/skills"
import { Projects } from "@/components/sections/projects"
import { ExperienceEducation } from "@/components/sections/experience-education"
import { Education } from "@/components/sections/education"
import { Certifications } from "@/components/sections/certifications"
import { Contact } from "@/components/sections/contact"

export default function Home() {
  return (
    <main className="overflow-hidden">
      <Hero />
      <About />
      <Skills />
      <Projects />
      <ExperienceEducation />
      <Certifications />
      <Contact />
    </main>
  )
}
