import { Card, CardContent } from "@/components/ui/card";
import { Heart, Leaf, Shield, Package } from "lucide-react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

const features = [
  {
    icon: Heart,
    title: "Soft & Chewy Texture",
    description: "Perfectly dried to maintain that delightful chewy texture you'll love.",
    image: "/src/assets/images/feature1.jpg"
  },
  {
    icon: Leaf,
    title: "No Added Sugar & Vegan",
    description: "100% natural sweetness with no artificial additives. Completely plant-based.",
    image: "/src/assets/images/feature2.jpg"
  },
  {
    icon: Shield,
    title: "Premium Quality",
    description: "Hand-picked apples processed with care to preserve maximum nutrition.",
    image: "/src/assets/images/feature3.jpg"
  },
  {
    icon: Package,
    title: "Resealable Freshness",
    description: "Enhanced zipper seal technology keeps your dried apples fresh longer.",
    image: "/src/assets/images/feature4.jpg"
  }
];

const FeaturesSection = () => {
  const scrollRef = useScrollAnimation();

  return (
    <section className="py-20 px-4 bg-background">
      <div className="container mx-auto max-w-6xl">
        <div 
          ref={scrollRef}
          className="scroll-animate text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-overlay">
            Why Choose Our <span className="text-primary">Dried Apples</span>?
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Every bag is packed with nutrition, flavor, and the care that makes our dried apples stand out.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <Card key={index} className="bg-card border-border hover:shadow-card transition-smooth group hover-lift rounded-3xl">
              <CardContent className="p-6 text-center space-y-4">
                <div className="w-16 h-16 mx-auto mb-4 bg-gradient-cta rounded-full flex items-center justify-center group-hover:shadow-glow transition-smooth">
                  <feature.icon className="w-8 h-8 text-primary-foreground" />
                </div>
                <h3 className="text-xl font-semibold text-card-foreground">
                  {feature.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {feature.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Product Slices Image */}
        <div className="mt-16 text-center">
          <div className="relative mx-auto max-w-2xl hover-lift">
            <div className="absolute inset-0 bg-gradient-cta opacity-10 blur-2xl rounded-3xl"></div>
            <img
              src="/src/assets/images/product-slices.jpg"
              alt="Organic Dried Mango Slices - Salad Toppings, Trail Mix, Snacking"
              className="relative z-10 w-full h-auto rounded-3xl shadow-card"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;