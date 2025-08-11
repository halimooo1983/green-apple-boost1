import { Button } from "@/components/ui/button";
import { ShoppingCart } from "lucide-react";

const HeroSection = () => {
  return (
    <section className="min-h-screen bg-gradient-hero flex items-center justify-center px-4 py-20 pt-32">
      <div className="container mx-auto max-w-6xl">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <div className="text-center lg:text-left space-y-8">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight text-overlay animate-fade-in">
              <span className="text-foreground">Dried Apple</span>{" "}
              <span className="text-primary">Delight</span>
            </h1>
            <h2 className="text-xl md:text-2xl text-muted-foreground font-medium animate-slide-up">
              Naturally Sweet, Soft, No Added Sugar
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed max-w-xl mx-auto lg:mx-0 animate-slide-up">
              Experience the perfect balance of sweetness and nutrition with our premium dried apples. 
              Hand-picked, naturally processed, and packed with goodness in every bite.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start animate-scale-in">
              <Button variant="cta-large" size="lg" className="px-8 py-4">
                <ShoppingCart className="w-5 h-5" />
                Shop on Amazon
              </Button>
            </div>
          </div>

          {/* Product Image */}
          <div className="relative animate-scale-in">
            <div className="relative mx-auto max-w-md lg:max-w-lg hover-lift">
              <div className="absolute inset-0 bg-gradient-cta opacity-20 blur-3xl rounded-full"></div>
              <img
                src="/src/assets/images/hero-product.jpg"
                alt="Nut Cravings Dried Apples - Premium Quality"
                className="relative z-10 w-full h-auto rounded-3xl shadow-card"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;