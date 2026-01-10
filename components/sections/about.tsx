export function About() {
  return (
    <section className="relative w-full py-24 px-4 sm:px-6 lg:px-8 bg-background">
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
          <div className="flex items-center justify-center">
            <div className="relative w-full max-w-sm">
              <svg className="w-full h-full" viewBox="0 0 300 300" xmlns="http://www.w3.org/2000/svg">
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
    </section>
  )
}
