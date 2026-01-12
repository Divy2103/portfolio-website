import { Mail, Phone, Linkedin, Github } from "lucide-react"
import { Button } from "@/components/ui/button"

export function Contact() {
  return (
    <section className="w-full py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-t from-card/10 to-background border-t border-border">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-foreground mb-4">Let's Connect</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Feel free to reach out for collaboration opportunities or to discuss data engineering topics
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          <a
            href="mailto:divy2103@gmail.com"
            className="group flex flex-col items-center gap-3 p-6 rounded-lg border border-border hover:border-primary/50 hover:bg-card/30 transition-smooth text-center"
          >
            <Mail className="w-5 h-5 text-primary" />
            <span className="font-medium text-foreground">Email</span>
            <span className="text-sm text-muted-foreground break-all">divy2103@gmail.com</span>
          </a>

          <a
            href="tel:+919327441283"
            className="group flex flex-col items-center gap-3 p-6 rounded-lg border border-border hover:border-primary/50 hover:bg-card/30 transition-smooth text-center"
          >
            <Phone className="w-5 h-5 text-primary" />
            <span className="font-medium text-foreground">Phone</span>
            <span className="text-sm text-muted-foreground">(+91) 9327441283</span>
          </a>

          <a
            href="https://www.linkedin.com/in/divy-kaila-833b27272/"
            target="_blank"
            rel="noopener noreferrer"
            className="group flex flex-col items-center gap-3 p-6 rounded-lg border border-border hover:border-primary/50 hover:bg-card/30 transition-smooth text-center"
          >
            <Linkedin className="w-5 h-5 text-primary" />
            <span className="font-medium text-foreground">LinkedIn</span>
            <span className="text-sm text-muted-foreground">Visit Profile</span>
          </a>

          <a
            href="https://github.com/Divy2103"
            target="_blank"
            rel="noopener noreferrer"
            className="group flex flex-col items-center gap-3 p-6 rounded-lg border border-border hover:border-primary/50 hover:bg-card/30 transition-smooth text-center"
          >
            <Github className="w-5 h-5 text-primary" />
            <span className="font-medium text-foreground">GitHub</span>
            <span className="text-sm text-muted-foreground">View Code</span>
          </a>
        </div>

        <div className="flex justify-center mb-16">
          <a href="/Divy_Kaila_Data_Engineer_Resume.pdf" download="Divy_Kaila_Data_Engineer_Resume.pdf">
          <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground cursor-pointer">
            Download Resume
          </Button>
          </a>
        </div>

        {/* Footer */}
        <div className="text-center text-muted-foreground text-sm pt-8 border-t border-border">
          <p>© 2026 Divy Kaila. All rights reserved.</p>
        </div>
      </div>
    </section>
  )
}
