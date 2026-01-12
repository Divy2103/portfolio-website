export function About() {
  return (
    <section id="about" className="relative w-full py-24 px-4 sm:px-6 lg:px-8 bg-background">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold text-foreground mb-16 text-center">About Me</h2>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Text content */}
          <div className="space-y-6 text-lg text-muted-foreground leading-relaxed">
            <p className="text-foreground font-medium">
              I'm a results-driven Data Engineer with hands-on experience building scalable ETL/ELT pipelines and
              cloud-native data workflows. My expertise spans the modern data stack including Databricks, Snowflake,
              Apache Airflow, and AWS.
            </p>
            <p>
              Currently working as a Jr. Data Engineer at Inferenz, I focus on designing analytics-ready data models,
              optimizing pipeline performance, and implementing industry-standard practices like the Medallion
              Architecture and Change Data Capture.
            </p>
            <p>
              I'm passionate about transforming raw data into actionable insights and building infrastructure that
              scales with business needs.
            </p>
          </div>

          {/* Data visualization element */}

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
