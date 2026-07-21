import { Kicker } from "@/components/ui/Kicker";

const types = ["Residential Plots", "Investment Files", "Commercial Shops", "Mixed-Use Developments", "Overseas Investors"];

export function PortfolioTypes() {
  return (
    <section id="portfolio-types" className="bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-container px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <Kicker>Portfolio</Kicker>
          <h2 className="mt-3 font-display text-3xl font-bold text-surface sm:text-4xl">
            Made for every kind of investor
          </h2>
        </div>

        <hr className="mt-10 border-border" />

        <div className="flex flex-wrap justify-center gap-6 py-10 sm:gap-10">
          {types.map((type) => (
            <a
              key={type}
              href="#projects"
              className="flex w-32 flex-col items-center gap-3 rounded-xl p-4 text-center transition-transform duration-200 hover:-translate-y-1 sm:w-36"
            >
              <span className="flex h-14 w-14 items-center justify-center rounded-full bg-primary/10 text-primary">
                <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6" aria-hidden="true">
                  <path
                    d="M3 10.5L12 4l9 6.5M5 9.5V19a1 1 0 001 1h4v-5h4v5h4a1 1 0 001-1V9.5"
                    stroke="currentColor"
                    strokeWidth={1.8}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
              <span className="text-sm font-semibold text-surface">{type}</span>
            </a>
          ))}
        </div>

        <hr className="border-border" />
      </div>
    </section>
  );
}
