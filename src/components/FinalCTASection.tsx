import { Button } from "@/components/ui/button";
import { ShoppingCart, Clock } from "lucide-react";

const FinalCTASection = () => {
  return (
    <section className="py-20 px-4 bg-gradient-hero relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-cta opacity-10"></div>
      <div className="container mx-auto max-w-4xl relative z-10">
        <div className="text-center space-y-8">
          <h2 className="text-3xl md:text-5xl font-bold">
            Ready to Experience the <span className="text-primary">Perfect Snack</span>?
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Join thousands of satisfied customers who've made our dried apples their go-to healthy snack. 
            Order now and taste the difference quality makes.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button variant="cta-large" size="lg" className="px-10 py-4 text-xl">
              <ShoppingCart className="w-6 h-6" />
              Buy Now on Amazon
            </Button>
          </div>

          <div className="flex items-center justify-center gap-4 text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-primary" />
              <span>Fast shipping available</span>
            </div>
          </div>

          <div className="pt-8 border-t border-border">
            <p className="text-sm text-muted-foreground">
              Premium quality • Satisfaction guaranteed • Natural ingredients only
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FinalCTASection;