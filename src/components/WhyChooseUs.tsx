import { CheckCircle, Clock, Shield, Sparkles } from "lucide-react";

const features = [
  {
    icon: Sparkles,
    title: "Premium Quality",
    description: "Expert care and attention to every garment we handle",
  },
  {
    icon: Clock,
    title: "Fast Service",
    description: "Quick turnaround times without compromising quality",
  },
  {
    icon: Shield,
    title: "Safe & Reliable",
    description: "Trusted by the community for years of excellent service",
  },
  {
    icon: CheckCircle,
    title: "Satisfaction Guaranteed",
    description: "We ensure you're completely happy with every service",
  },
];

const WhyChooseUs = () => {
  return (
    <section className="py-20 px-4 bg-secondary">
      <div className="container mx-auto">
        <div className="text-center mb-16 animate-in fade-in slide-in-from-bottom-4 duration-700">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-foreground">
            Why Choose Us
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Your trusted partner for all laundry and dry-cleaning needs
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div 
                key={index}
                className="text-center animate-in fade-in slide-in-from-bottom-4 duration-700"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="inline-flex items-center justify-center w-16 h-16 mb-4 rounded-full bg-primary text-primary-foreground shadow-[var(--shadow-soft)]">
                  <Icon className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-semibold mb-2 text-foreground">
                  {feature.title}
                </h3>
                <p className="text-muted-foreground">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
