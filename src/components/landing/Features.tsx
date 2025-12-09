import { 
  Zap, 
  Brain, 
  Bell, 
  BarChart3, 
  MessageSquare, 
  Shield 
} from "lucide-react";

const features = [
  {
    icon: Brain,
    title: "AI Categorization",
    description: "Our NLP engine automatically detects and categorizes your complaint to the right department.",
  },
  {
    icon: Zap,
    title: "Instant Assignment",
    description: "Complaints are automatically routed to the correct department - electrical, plumbing, or network.",
  },
  {
    icon: Bell,
    title: "Real-time Tracking",
    description: "Track your complaint status live from submission to resolution with photo updates.",
  },
  {
    icon: MessageSquare,
    title: "AI Chatbot",
    description: "Get instant answers and resolution time predictions from our intelligent assistant.",
  },
  {
    icon: BarChart3,
    title: "Analytics Dashboard",
    description: "Admins can monitor performance, identify trends, and optimize resolution times.",
  },
  {
    icon: Shield,
    title: "Secure & Transparent",
    description: "All complaints are tracked transparently with complete history and resolution details.",
  },
];

export function Features() {
  return (
    <section className="py-20 bg-secondary/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Powerful Features
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Everything you need for efficient complaint management
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {features.map((feature, index) => (
            <div
              key={feature.title}
              className="group p-6 bg-card rounded-xl shadow-card hover:shadow-card-hover transition-all duration-300 hover:-translate-y-1 animate-fade-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="w-12 h-12 rounded-lg gradient-hero flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <feature.icon className="w-6 h-6 text-primary-foreground" />
              </div>
              <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
              <p className="text-muted-foreground text-sm">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
