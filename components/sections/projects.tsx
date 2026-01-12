import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel"
import { ExternalLink } from "lucide-react"
import { Button } from "@/components/ui/button"
import Image from "next/image"

const projects = [
  {
    title: "End-to-End Data Pipeline using Azure Databricks",
    description: "Incremental pipeline with Medallion Architecture",
    image: "https://img.freepik.com/free-vector/user-panel-template-infographic-dashboard_23-2148378206.jpg",
    highlights: [
      "Delta Live Tables (Bronze → Gold)",
      "CDC & SCD2 dimensional modeling",
      "Job-based pipeline orchestration",
    ],
    tech: ["Databricks", "PySpark", "Spark SQL", "Azure Blob", "Delta Lake"],
    gradient: "from-purple-500/20 via-blue-500/10 to-transparent",
    icon: "📊",
    github: "#",
    demo: "#",
  },
  {
    title: "Real-Time Food Delivery Data Pipeline",
    description: "End-to-end ETL pipeline with analytics dashboards",
    image: "https://i.ytimg.com/vi/SmEyaUjrqsc/hq720.jpg?sqp=-oaymwEhCK4FEIIDSFryq4qpAxMIARUAAAAAGAElAADIQj0AgKJD&rs=AOn4CLB6PXuXWGXa1o4FIjsXfkf3JZplaw",
    highlights: [
      "AWS S3 ingestion with synthetic data",
      "Airflow-orchestrated daily ETL",
      "CDC & SCD Type 2 modeling",
    ],
    tech: ["Snowflake", "Apache Airflow", "AWS S3", "Python", "Power BI"],
    gradient: "from-blue-500/20 via-cyan-500/10 to-transparent",
    icon: "🚚",
    github: "#",
    demo: "#",
  },
  {
    title: "Notes Taking Platform with CRUD Operations",
    description: "Full-stack web application with authentication",
    image: "https://cdn.dribbble.com/userupload/6881802/file/still-61953caca3b6163940d232b5eb55d8dd.png?format=webp&resize=400x300&vertical=center",
    highlights: [
      "authentication with Google Sign-In",
      "Personalized profile management",
      "RESTful API implementation",
    ],
    tech: ["React.js", "Node.js", "Express.js", "MongoDB", "Tailwind CSS"],
    gradient: "from-indigo-500/20 via-purple-500/10 to-transparent",
    icon: "📝",
    github: "#",
    demo: "#",
  },
]

export function Projects() {
  return (
    <section id="projects" className="w-full py-24 px-4 sm:px-6 lg:px-8 bg-card/5">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-20">
          <h2 className="text-4xl sm:text-5xl font-bold text-foreground mb-4">Featured Projects</h2>
          <p className="text-muted-foreground text-lg">Real-world data engineering solutions</p>
        </div>

        <div className="md:hidden">
          <Carousel
            orientation="vertical"
            opts={{ align: "center", loop: true }}
            className="w-full"
          >
            <CarouselContent className="h-[65vh] overflow-hidden">
              {projects.map((project, index) => (
                <CarouselItem key={index} className="basis-full">
                  <div
                    className="group rounded-lg border border-border 
              hover:border-primary/50 bg-card/20 hover:bg-card/30 
              transition-smooth overflow-hidden"
                  >
                    <div className="grid grid-cols-1 md:grid-cols-[1fr_1.5fr] min-h-80">

                      <div className="p-8">
                        <h3 className="text-2xl font-bold mb-6 group-hover:text-primary transition-colors text-center">
                          {project.title}
                        </h3>

                        <p className="text-muted-foreground mb-3">
                          {project.description}
                        </p>

                        <ul className="space-y-3 mb-6">
                          {project.highlights.map((h, i) => (
                            <li key={i} className="flex gap-3 text-sm text-muted-foreground">
                              <span className="text-primary font-bold">→</span>
                              <span>{h}</span>
                            </li>
                          ))}
                        </ul>

                        <div className="flex flex-wrap gap-2 mb-6">
                          {project.tech.map((tech) => (
                            <span
                              key={tech}
                              className="px-3 py-1 text-xs bg-primary/10 text-primary 
                        rounded-md border border-primary/20"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>

                        <Button variant="outline" className="gap-2 hover:text-primary cursor-pointer">
                          <ExternalLink className="w-4 h-4" />
                          View Project
                        </Button>
                      </div>

                      <div className="relative">
                        <Image
                          src={project.image || "/placeholder.svg"}
                          alt={project.title}
                          fill
                          className="object-cover"
                          sizes="(min-width: 768px) 50vw, 100vw"
                        />
                      </div>

                    </div>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>

            <CarouselPrevious />
            <CarouselNext />
          </Carousel>
        </div>


        <div className="hidden md:block">
          <Carousel
            opts={{ align: "center", loop: true, containScroll: "trimSnaps" }}
            className="w-full"
          >
            <CarouselContent className="h-[70vh] overflow-hidden">
              {projects.map((project, index) => (
                <CarouselItem key={index} className="px-4 basis-[90%] lg:basis-[85%]">
                  <div
                    className="group rounded-lg border border-border 
              hover:border-primary/50 bg-card/20 hover:bg-card/30 
              transition-smooth overflow-hidden"
                  >
                    <div className="grid grid-cols-1 md:grid-cols-[1fr_1.5fr] min-h-80">

                      <div className="p-8">
                        <h3 className="text-2xl font-bold mb-6 group-hover:text-primary transition-colors text-center">
                          {project.title}
                        </h3>

                        <p className="text-muted-foreground mb-3">
                          {project.description}
                        </p>

                        <ul className="space-y-3 mb-6">
                          {project.highlights.map((h, i) => (
                            <li key={i} className="flex gap-3 text-sm text-muted-foreground">
                              <span className="text-primary font-bold">→</span>
                              <span>{h}</span>
                            </li>
                          ))}
                        </ul>

                        <div className="flex flex-wrap gap-2 mb-6">
                          {project.tech.map((tech) => (
                            <span
                              key={tech}
                              className="px-3 py-1 text-xs bg-primary/10 text-primary 
                        rounded-md border border-primary/20"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>

                        <Button variant="outline" className="gap-2 hover:text-primary cursor-pointer">
                          <ExternalLink className="w-4 h-4" />
                          View Project
                        </Button>
                      </div>

                      <div className="relative">
                        <Image
                          src={project.image || "/placeholder.svg"}
                          alt={project.title}
                          fill
                          className="object-cover"
                          sizes="(min-width: 768px) 50vw, 100vw"
                        />
                      </div>

                    </div>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>

            <CarouselPrevious
              className="
        h-12 w-12 
        bg-primary/10 text-primary 
        border border-primary/30
        hover:bg-primary/20 
        hover:text-primary
        focus-visible:ring-primary
        disabled:opacity-30
        cursor-pointer
      "
            />
            <CarouselNext
              className="
        h-12 w-12 
        bg-primary/10 text-primary 
        border border-primary/30
        hover:bg-primary/20 
        hover:text-primary
        focus-visible:ring-primary
        disabled:opacity-30
        cursor-pointer
      "
            />
          </Carousel>
        </div>

      </div>
    </section>
  )
}
