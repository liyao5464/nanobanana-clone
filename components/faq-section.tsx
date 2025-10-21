import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"

const faqs = [
  {
    question: "What makes Nano Banana different from other AI image editors?",
    answer:
      "Nano Banana uses advanced AI models that excel at character consistency and scene preservation. Unlike other tools, we maintain the integrity of your original image while making precise edits based on natural language prompts.",
  },
  {
    question: "What file formats are supported?",
    answer:
      "We support all major image formats including JPG, PNG, WebP, and HEIC. Maximum file size is 50MB per image.",
  },
  {
    question: "How long does it take to generate an edited image?",
    answer:
      "Most edits are completed in 10-30 seconds depending on complexity. Our optimized infrastructure ensures fast processing times without compromising quality.",
  },
  {
    question: "Can I use Nano Banana for commercial projects?",
    answer:
      "Yes! All images generated with Nano Banana can be used for commercial purposes. You retain full rights to your creations.",
  },
  {
    question: "Is there a free trial available?",
    answer: "Yes, new users get 10 free generations to try out Nano Banana. No credit card required to start.",
  },
  {
    question: "What kind of edits can I make?",
    answer:
      "You can make a wide range of edits including style changes, object modifications, background replacements, lighting adjustments, and character edits while maintaining consistency.",
  },
]

export function FAQSection() {
  return (
    <section id="faq" className="py-20 bg-secondary/30">
      <div className="container">
        <div className="mx-auto max-w-3xl text-center mb-12">
          <h2 className="text-3xl font-bold text-foreground mb-4 md:text-4xl">Frequently Asked Questions</h2>
          <p className="text-lg text-muted-foreground leading-relaxed">Everything you need to know about Nano Banana</p>
        </div>

        <div className="mx-auto max-w-3xl">
          <Accordion type="single" collapsible className="w-full">
            {faqs.map((faq, index) => (
              <AccordionItem key={index} value={`item-${index}`}>
                <AccordionTrigger className="text-left text-foreground">{faq.question}</AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed">{faq.answer}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  )
}
