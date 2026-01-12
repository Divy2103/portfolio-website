import { ArrowDown, ArrowRight, ChevronDown, ChevronsDown, Download } from "lucide-react"
import { Button } from "@/components/ui/button"

export function Hero() {
  return (
    <section className="relative min-h-screen w-full overflow-hidden bg-gradient-to-b from-background via-background to-card/10 dark:from-background dark:via-background dark:to-card/5">
      {/* Subtle background elements */}
      <div className="absolute inset-0 opacity-30 dark:opacity-15">
        <div className="absolute top-32 right-20 w-64 h-64 bg-primary/8 rounded-full blur-3xl"></div>
        <div className="absolute bottom-32 left-20 w-80 h-80 bg-accent/5 rounded-full blur-3xl"></div>
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-screen flex items-center">
        <div className="grid md:grid-cols-2 gap-12 items-center w-full">
          {/* Left column - Text */}
          <div className="space-y-8">
            <div className="space-y-4">
              <h1 className="text-5xl sm:text-6xl font-bold text-foreground leading-tight">Divy Kaila</h1>
              <p className="text-xl font-semibold text-muted-foreground">Data Engineer</p>
              <p className="text-base text-muted-foreground max-w-md leading-relaxed">
                Designing scalable data infrastructure and modern ETL/ELT pipelines with Databricks, Snowflake, and AWS.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <a href="#projects">
                <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground gap-2 group cursor-pointer">
                  View Projects <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Button>
              </a>
              <a href="/Divy_Kaila_Data_Engineer_Resume.pdf" download="Divy_Kaila_Data_Engineer_Resume.pdf">
                <Button
                  size="lg"
                  variant="outline"
                  className="gap-2 border-border hover:text-primary hover:bg-transparent text-foreground cursor-pointer"
                >
                  <Download className="w-4 h-4" />
                  Resume
                </Button>
              </a>
            </div>

            <div className="flex gap-6 pt-4">
              <a href="https://github.com/Divy2103" target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-primary transition-colors duration-300">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v 3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                </svg>
              </a>
              <a href="https://www.linkedin.com/in/divy-kaila-833b27272/" target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-primary transition-colors duration-300">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.475-2.236-1.986-2.236-1.081 0-1.722.731-2.004 1.438-.103.25-.129.599-.129.948v5.419h-3.554s.05-8.736 0-9.637h3.554v1.364c.425-.654 1.185-1.586 2.882-1.586 2.105 0 3.685 1.375 3.685 4.331v5.528zM5.337 5.129c-1.144 0-1.915-.758-1.915-1.704 0-.952.759-1.704 1.915-1.704 1.154 0 1.916.752 1.916 1.704 0 .946-.762 1.704-1.916 1.704zm1.61 15.323H3.73V7.815h3.217v12.637zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.225 0z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Right column - Data engineering visualization */}
          <div className="hidden md:flex items-center justify-center">
            <div className="relative w-full max-w-sm">
              <svg className="w-full h-full" viewBox="0 0 280 280" xmlns="http://www.w3.org/2000/svg">
                {/* Concentric circles representing data layers */}
                <circle
                  cx="150"
                  cy="150"
                  r="120"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1"
                  className="text-primary"
                  opacity="0.15"
                />
                <circle
                  cx="150"
                  cy="150"
                  r="90"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1"
                  className="text-primary"
                  opacity="0.25"
                />
                <circle
                  cx="150"
                  cy="150"
                  r="60"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1"
                  className="text-primary"
                  opacity="0.35"
                />
                <circle cx="150" cy="150" r="30" fill="currentColor" className="text-accent" opacity="0.6" />

                {/* Data points around circles */}
                <circle cx="270" cy="150" r="6" fill="currentColor" className="text-primary" opacity="0.7" />
                <circle cx="217" cy="103" r="6" fill="currentColor" className="text-primary" opacity="0.6" />
                <circle cx="217" cy="197" r="6" fill="currentColor" className="text-primary" opacity="0.6" />
                <circle cx="150" cy="30" r="6" fill="currentColor" className="text-accent" opacity="0.5" />
                <circle cx="150" cy="270" r="6" fill="currentColor" className="text-accent" opacity="0.5" />

                {/* Center label */}
                <text x="150" y="155" textAnchor="middle" className="text-sm font-semibold fill-foreground">
                  Data
                </text>
              </svg>
            </div>
          </div>
        </div>
      </div>

      {/* <a
      href="#about"
      aria-label="Scroll to next section"
      className="absolute bottom-6 left-1/2 -translate-x-1/2 text-muted-foreground hover:text-primary transition-colors cursor-pointer z-20"
    >
      <ChevronsDown className="w-6 h-6 md:w-8 md:h-8 animate-pulse" />
    </a> */}

      <div
        className="absolute bottom-6 left-1/2 -translate-x-1/2 text-muted-foreground hover:text-primary transition-colors"
      >
        <div className="w-6 h-10 rounded-full border border-muted-foreground flex justify-center">
          <span className="w-1 h-2 bg-muted-foreground rounded-full mt-2 animate-bounce" />
        </div>
      </div>

    </section>
  )
}
