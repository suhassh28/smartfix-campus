import { 
  FileText, 
  Brain, 
  Send, 
  RefreshCw, 
  CheckCircle2,
  Star
} from "lucide-react";

const steps = [
  {
    icon: FileText,
    step: "01",
    title: "Submit Complaint",
    description: "Student fills out the complaint form with description and photos of the issue.",
  },
  {
    icon: Brain,
    step: "02",
    title: "AI Analysis",
    description: "Our AI analyzes the text and automatically categorizes the complaint.",
  },
  {
    icon: Send,
    step: "03",
    title: "Auto Assignment",
    description: "Complaint is instantly routed to the appropriate department.",
  },
  {
    icon: RefreshCw,
    step: "04",
    title: "Progress Updates",
    description: "Department updates status and uploads resolution photos.",
  },
  {
    icon: CheckCircle2,
    step: "05",
    title: "Resolution",
    description: "Student receives notification and views the solution with photos.",
  },
  {
    icon: Star,
    step: "06",
    title: "Rate & Feedback",
    description: "Student rates the resolution quality out of 5 stars.",
  },
];

export function HowItWorks() {
  return (
    <section className="py-20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            How It Works
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            A simple, streamlined process from complaint to resolution
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {steps.map((step, index) => (
              <div
                key={step.step}
                className="relative animate-fade-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                {/* Connector line */}
                {index < steps.length - 1 && index % 3 !== 2 && (
                  <div className="hidden lg:block absolute top-8 left-full w-full h-0.5 bg-border -z-10" />
                )}
                
                <div className="flex flex-col items-center text-center">
                  <div className="relative mb-4">
                    <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
                      <step.icon className="w-8 h-8 text-primary" />
                    </div>
                    <span className="absolute -top-2 -right-2 w-8 h-8 rounded-full gradient-hero text-primary-foreground text-sm font-bold flex items-center justify-center">
                      {step.step}
                    </span>
                  </div>
                  <h3 className="text-lg font-semibold mb-2">{step.title}</h3>
                  <p className="text-muted-foreground text-sm">{step.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
