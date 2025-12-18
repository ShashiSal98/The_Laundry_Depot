import { Card, CardContent } from "@/components/ui/card";
import serviceWash from "@/assets/service-wash.jpg";
import serviceDryClean from "@/assets/service-dryclean.jpg";
import serviceIron from "@/assets/service-iron.jpg";

const services = [
  {
    title: "Laundry Service",
    description: "Professional washing and folding services for all your everyday clothes and linens.",
    image: serviceWash,
  },
  {
    title: "Dry Cleaning",
    description: "Expert dry-cleaning for delicate fabrics, formal wear, and specialty garments.",
    image: serviceDryClean,
  },
  {
    title: "Ironing & Pressing",
    description: "Crisp, professional pressing to keep your clothes looking their absolute best.",
    image: serviceIron,
  },
];

const Services = () => {
  return (
    <section className="py-20 px-4">
      <div className="container mx-auto">
        <div className="text-center mb-16 animate-in fade-in slide-in-from-bottom-4 duration-700">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-foreground">
            Our Services
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Professional care for all your laundry needs
          </p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <Card 
              key={index} 
              className="overflow-hidden hover:shadow-[var(--shadow-soft)] transition-[var(--transition-smooth)] animate-in fade-in slide-in-from-bottom-4 duration-700 border-border"
              style={{ animationDelay: `${index * 150}ms` }}
            >
              <div className="aspect-square overflow-hidden">
                <img 
                  src={service.image} 
                  alt={service.title}
                  className="w-full h-full object-cover hover:scale-105 transition-[var(--transition-smooth)]"
                />
              </div>
              <CardContent className="p-6">
                <h3 className="text-2xl font-semibold mb-3 text-foreground">
                  {service.title}
                </h3>
                <p className="text-muted-foreground">
                  {service.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
