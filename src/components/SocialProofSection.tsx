import { Card, CardContent } from "@/components/ui/card";
import { Star } from "lucide-react";

const testimonials = [
  {
    name: "Sarah Johnson",
    rating: 5,
    text: "These dried apples are absolutely delicious! Perfect texture and natural sweetness. My kids love them as a healthy snack.",
    avatar: "/src/assets/images/customer1.jpg"
  },
  {
    name: "Mike Chen",
    rating: 5,
    text: "Great quality and freshness. The resealable pack is super convenient. Will definitely order again!",
    avatar: "/src/assets/images/customer2.jpg"
  },
  {
    name: "Emily Rodriguez",
    rating: 5,
    text: "Finally found dried apples that aren't too tough or too sweet. These are just perfect for my morning yogurt.",
    avatar: "/src/assets/images/customer3.jpg"
  }
];

const SocialProofSection = () => {
  return (
    <section className="py-20 px-4 bg-secondary/30">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            What Our <span className="text-primary">Customers</span> Say
          </h2>
          <p className="text-lg text-muted-foreground">
            Don't just take our word for it - see what others are saying about our dried apples.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="bg-card border-border hover:shadow-card transition-smooth">
              <CardContent className="p-6">
                <div className="flex items-center mb-4">
                  <img
                    src={testimonial.avatar}
                    alt={`${testimonial.name} - Customer Review`}
                    className="w-12 h-12 rounded-full object-cover mr-4"
                  />
                  <div>
                    <h4 className="font-semibold text-card-foreground">{testimonial.name}</h4>
                    <div className="flex space-x-1">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-primary text-primary" />
                      ))}
                    </div>
                  </div>
                </div>
                <blockquote className="text-muted-foreground italic leading-relaxed">
                  "{testimonial.text}"
                </blockquote>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SocialProofSection;