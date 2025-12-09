import { Zap, Droplets, Wifi, Sparkles, Wrench, HelpCircle } from "lucide-react";

const categories = [
  {
    icon: Zap,
    label: "Electricity",
    examples: ["Fan not working", "Light issues", "Power outlet"],
    color: "bg-yellow-500/10 text-yellow-600",
  },
  {
    icon: Droplets,
    label: "Water/Plumbing",
    examples: ["No water supply", "Leakage", "Drain blocked"],
    color: "bg-blue-500/10 text-blue-600",
  },
  {
    icon: Wifi,
    label: "WiFi/Network",
    examples: ["Slow speed", "No connection", "Router issues"],
    color: "bg-purple-500/10 text-purple-600",
  },
  {
    icon: Sparkles,
    label: "Cleanliness",
    examples: ["Room cleaning", "Common areas", "Garbage"],
    color: "bg-green-500/10 text-green-600",
  },
  {
    icon: Wrench,
    label: "Maintenance",
    examples: ["Furniture repair", "Door/Window", "AC service"],
    color: "bg-orange-500/10 text-orange-600",
  },
  {
    icon: HelpCircle,
    label: "Other",
    examples: ["General issues", "Suggestions", "Queries"],
    color: "bg-slate-500/10 text-slate-600",
  },
];

export function Categories() {
  return (
    <section className="py-20 bg-secondary/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            AI-Powered Categories
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Our AI automatically detects the category from your complaint description
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {categories.map((category, index) => (
            <div
              key={category.label}
              className="p-6 bg-card rounded-xl shadow-card hover:shadow-card-hover transition-all duration-300 animate-fade-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className={`w-12 h-12 rounded-lg ${category.color} flex items-center justify-center mb-4`}>
                <category.icon className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-semibold mb-3">{category.label}</h3>
              <div className="flex flex-wrap gap-2">
                {category.examples.map((example) => (
                  <span
                    key={example}
                    className="px-2 py-1 bg-muted rounded-md text-xs text-muted-foreground"
                  >
                    {example}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
