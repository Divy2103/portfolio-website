import { ArrowRight, Download } from "lucide-react"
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
              <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground gap-2 group cursor-pointer">
                View Projects <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="gap-2 border-border hover:text-primary bg-transparent text-foreground cursor-pointer"
              >
                <Download className="w-4 h-4" />
                Resume
              </Button>
            </div>

            <div className="flex gap-6 pt-4">
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors duration-300">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v 3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                </svg>
              </a>
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors duration-300">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.475-2.236-1.986-2.236-1.081 0-1.722.731-2.004 1.438-.103.25-.129.599-.129.948v5.419h-3.554s.05-8.736 0-9.637h3.554v1.364c.425-.654 1.185-1.586 2.882-1.586 2.105 0 3.685 1.375 3.685 4.331v5.528zM5.337 5.129c-1.144 0-1.915-.758-1.915-1.704 0-.952.759-1.704 1.915-1.704 1.154 0 1.916.752 1.916 1.704 0 .946-.762 1.704-1.916 1.704zm1.61 15.323H3.73V7.815h3.217v12.637zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.225 0z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Right column - Data engineering visualization */}
          <div className="hidden md:flex items-center justify-center">
            <div className="relative w-full aspect-square max-w-sm">
              <svg className="w-full h-full" viewBox="0 0 350 350" xmlns="http://www.w3.org/2000/svg">
                <defs>
                  <linearGradient id="flowGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="currentColor" className="text-primary" stopOpacity="0.6" />
                    <stop offset="100%" stopColor="currentColor" className="text-accent" stopOpacity="0.3" />
                  </linearGradient>
                  <marker id="arrowhead" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto">
                    <polygon points="0 0, 10 3, 0 6" fill="currentColor" className="text-primary" opacity="0.5" />
                  </marker>
                </defs>

                {/* Background subtle grid */}
                <rect width="400" height="400" fill="none" />

                {/* Data Source - Left side */}
                <rect
                  x="30"
                  y="80"
                  width="60"
                  height="60"
                  rx="4"
                  fill="none"
                  stroke="currentColor"
                  className="text-primary"
                  strokeWidth="1.5"
                  opacity="0.4"
                />
                <text
                  x="60"
                  y="115"
                  textAnchor="middle"
                  fill="currentColor"
                  className="text-primary"
                  fontSize="10"
                  opacity="0.6"
                  fontFamily="system-ui"
                >
                  Data
                </text>
                <text
                  x="60"
                  y="128"
                  textAnchor="middle"
                  fill="currentColor"
                  className="text-primary"
                  fontSize="10"
                  opacity="0.6"
                  fontFamily="system-ui"
                >
                  Sources
                </text>

                {/* Ingestion arrow */}
                <path
                  d="M 120 110 L 160 110"
                  stroke="currentColor"
                  className="text-primary"
                  strokeWidth="2"
                  fill="none"
                  markerEnd="url(#arrowhead)"
                  opacity="0.5"
                />

                {/* Processing - Center top */}
                <circle
                  cx="200"
                  cy="110"
                  r="30"
                  fill="none"
                  stroke="currentColor"
                  className="text-primary"
                  strokeWidth="2"
                  opacity="0.6"
                />
                <text
                  x="200"
                  y="110"
                  textAnchor="middle"
                  dy="0.3em"
                  fill="currentColor"
                  className="text-primary"
                  fontSize="11"
                  opacity="0.7"
                  fontFamily="system-ui"
                  fontWeight="500"
                >
                  ETL
                </text>

                {/* Output arrow */}
                <path
                  d="M 240 110 L 280 110"
                  stroke="currentColor"
                  className="text-primary"
                  strokeWidth="2"
                  fill="none"
                  markerEnd="url(#arrowhead)"
                  opacity="0.5"
                />

                {/* Data Warehouse - Right side */}
                <rect
                  x="280"
                  y="80"
                  width="60"
                  height="60"
                  rx="4"
                  fill="none"
                  stroke="currentColor"
                  className="text-accent"
                  strokeWidth="1.5"
                  opacity="0.4"
                />
                <text
                  x="310"
                  y="115"
                  textAnchor="middle"
                  fill="currentColor"
                  className="text-accent"
                  fontSize="10"
                  opacity="0.6"
                  fontFamily="system-ui"
                >
                  Data
                </text>
                <text
                  x="310"
                  y="128"
                  textAnchor="middle"
                  fill="currentColor"
                  className="text-accent"
                  fontSize="10"
                  opacity="0.6"
                  fontFamily="system-ui"
                >
                  Lake
                </text>

                {/* Main data flow visualization */}
                <g opacity="0.5">
                  {/* Flow paths */}
                  <path
                    d="M 80 180 Q 150 220 200 200 T 320 180"
                    stroke="currentColor"
                    className="text-primary"
                    strokeWidth="1.5"
                    fill="none"
                    strokeDasharray="4,4"
                  />
                  <path
                    d="M 80 220 Q 150 240 200 260 T 320 240"
                    stroke="currentColor"
                    className="text-accent"
                    strokeWidth="1.5"
                    fill="none"
                    strokeDasharray="4,4"
                  />
                </g>

                {/* Processing stages - Bottom section */}
                <g>
                  {/* Stage 1 */}
                  <rect
                    x="40"
                    y="280"
                    width="50"
                    height="50"
                    rx="3"
                    fill="none"
                    stroke="currentColor"
                    className="text-primary"
                    strokeWidth="1"
                    opacity="0.5"
                  />
                  <text
                    x="65"
                    y="310"
                    textAnchor="middle"
                    dy="0.3em"
                    fill="currentColor"
                    className="text-primary"
                    fontSize="9"
                    opacity="0.6"
                    fontFamily="system-ui"
                  >
                    Store
                  </text>

                  {/* Stage 2 */}
                  <rect
                    x="125"
                    y="280"
                    width="50"
                    height="50"
                    rx="3"
                    fill="none"
                    stroke="currentColor"
                    className="text-primary"
                    strokeWidth="1"
                    opacity="0.5"
                  />
                  <text
                    x="150"
                    y="310"
                    textAnchor="middle"
                    dy="0.3em"
                    fill="currentColor"
                    className="text-primary"
                    fontSize="9"
                    opacity="0.6"
                    fontFamily="system-ui"
                  >
                    Clean
                  </text>

                  {/* Stage 3 */}
                  <rect
                    x="210"
                    y="280"
                    width="50"
                    height="50"
                    rx="3"
                    fill="none"
                    stroke="currentColor"
                    className="text-primary"
                    strokeWidth="1"
                    opacity="0.5"
                  />
                  <text
                    x="235"
                    y="310"
                    textAnchor="middle"
                    dy="0.3em"
                    fill="currentColor"
                    className="text-primary"
                    fontSize="9"
                    opacity="0.6"
                    fontFamily="system-ui"
                  >
                    Process
                  </text>

                  {/* Stage 4 */}
                  <rect
                    x="295"
                    y="280"
                    width="50"
                    height="50"
                    rx="3"
                    fill="none"
                    stroke="currentColor"
                    className="text-accent"
                    strokeWidth="1"
                    opacity="0.5"
                  />
                  <text
                    x="320"
                    y="310"
                    textAnchor="middle"
                    dy="0.3em"
                    fill="currentColor"
                    className="text-accent"
                    fontSize="9"
                    opacity="0.6"
                    fontFamily="system-ui"
                  >
                    Output
                  </text>

                  {/* Connectors between stages */}
                  <line
                    x1="90"
                    y1="305"
                    x2="125"
                    y2="305"
                    stroke="currentColor"
                    className="text-primary"
                    strokeWidth="1"
                    opacity="0.3"
                  />
                  <line
                    x1="175"
                    y1="305"
                    x2="210"
                    y2="305"
                    stroke="currentColor"
                    className="text-primary"
                    strokeWidth="1"
                    opacity="0.3"
                  />
                  <line
                    x1="260"
                    y1="305"
                    x2="295"
                    y2="305"
                    stroke="currentColor"
                    className="text-accent"
                    strokeWidth="1"
                    opacity="0.3"
                  />
                </g>
              </svg>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
