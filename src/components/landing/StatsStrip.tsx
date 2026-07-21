import { Counter } from "@/components/landing/Counter";

const stats = [
  { target: 1200, suffix: "+", label: "Plots & Files Sold" },
  { target: 850, suffix: "+", label: "Happy Investors" },
  { target: 12, suffix: "+", label: "Years in Business" },
  { target: 15, suffix: "", label: "Active Projects" },
];

export function StatsStrip() {
  return (
    <section className="border-y border-black/5 bg-white">
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-8 px-4 py-14 sm:px-6 md:grid-cols-4 lg:px-8">
        {stats.map((stat) => (
          <div key={stat.label} className="text-center">
            <p className="font-display text-4xl font-bold text-primary sm:text-5xl">
              <Counter target={stat.target} suffix={stat.suffix} />
            </p>
            <p className="mt-2 text-sm font-medium text-neutral-500">{stat.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
