import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    question: "Are these dried apples naturally sweet?",
    answer: "Yes! Our dried apples contain only natural fruit sugars. We don't add any artificial sweeteners or sugar, so you get the pure, natural taste of apples."
  },
  {
    question: "How should I store my dried apples?",
    answer: "Keep them in the resealable package in a cool, dry place. Once opened, they'll stay fresh for weeks when properly sealed."
  },
  {
    question: "Are these suitable for vegans and vegetarians?",
    answer: "Absolutely! Our dried apples are 100% plant-based with no animal products or by-products used in processing."
  },
  {
    question: "What's the texture like?",
    answer: "Our dried apples have a perfectly soft and chewy texture - not too hard or tough like some dried fruits can be."
  },
  {
    question: "How are these apples processed?",
    answer: "We use a gentle dehydration process that preserves the natural flavor and nutrients while removing moisture for extended shelf life."
  },
  {
    question: "What size is the family pack?",
    answer: "Our family pack contains 16 oz (454g) of premium dried apples - perfect for sharing or enjoying over time."
  }
];

const FAQSection = () => {
  return (
    <section className="py-20 px-4 bg-background">
      <div className="container mx-auto max-w-4xl">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Frequently Asked <span className="text-primary">Questions</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            Got questions? We've got answers to help you make the best choice.
          </p>
        </div>

        <Accordion type="single" collapsible className="space-y-4">
          {faqs.map((faq, index) => (
            <AccordionItem 
              key={index} 
              value={`item-${index}`} 
              className="bg-card border border-border rounded-lg px-6"
            >
              <AccordionTrigger className="text-left font-semibold text-card-foreground hover:text-primary transition-smooth">
                {faq.question}
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground leading-relaxed pt-2 pb-4">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
};

export default FAQSection;