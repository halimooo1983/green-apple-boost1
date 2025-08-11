import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { Heart, Shield, Leaf } from "lucide-react";

const NutritionInfoSection = () => {
  const scrollRef = useScrollAnimation();

  return (
    <section className="py-20 px-4 bg-background">
      <div className="container mx-auto max-w-6xl">
        <div 
          ref={scrollRef}
          className="scroll-animate text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-overlay">
            Nutrition <span className="text-primary">Rooted in Tradition</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Every serving delivers pure, natural nutrition with no artificial additives or preservatives.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Nutrition Facts Image */}
          <div className="relative hover-lift">
            <div className="absolute inset-0 bg-gradient-cta opacity-10 blur-2xl rounded-3xl"></div>
            <img
              src="/src/assets/images/nutrition-info.jpg"
              alt="Dried Mango Nutrition Facts - 100% Natural"
              className="relative z-10 w-full h-auto rounded-3xl shadow-card"
            />
          </div>

          {/* Health Benefits Content */}
          <div className="space-y-8">
            <div className="grid gap-6">
              <div className="flex items-start gap-4 hover-lift">
                <div className="w-12 h-12 bg-gradient-cta rounded-full flex items-center justify-center flex-shrink-0">
                  <Heart className="w-6 h-6 text-primary-foreground" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-card-foreground mb-2">
                    Heart-Healthy Nutrition
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    Rich in potassium and natural fiber, supporting cardiovascular health and maintaining healthy blood pressure levels.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 hover-lift">
                <div className="w-12 h-12 bg-gradient-cta rounded-full flex items-center justify-center flex-shrink-0">
                  <Shield className="w-6 h-6 text-primary-foreground" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-card-foreground mb-2">
                    Antioxidant Power
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    Packed with vitamin C and natural antioxidants that support immune function and protect against free radicals.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 hover-lift">
                <div className="w-12 h-12 bg-gradient-cta rounded-full flex items-center justify-center flex-shrink-0">
                  <Leaf className="w-6 h-6 text-primary-foreground" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-card-foreground mb-2">
                    Clean Energy Source
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    Natural sugars provide sustained energy without crashes, perfect for active lifestyles and workouts.
                  </p>
                </div>
              </div>
            </div>

            <div className="pt-6 border-t border-border">
              <p className="text-sm text-muted-foreground italic">
                <span className="text-primary font-semibold">100% Natural</span> • No Added Sugars • 
                Non-GMO • Vegan • Gluten-Free
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default NutritionInfoSection;