import { Card } from "@/components/ui/card"
import { Star } from "lucide-react"

const testimonials = [
  {
    name: "Sarah Chen",
    role: "Digital Artist",
    content:
      "Nano Banana has completely transformed my workflow. The character consistency is unmatched, and the results are always stunning.",
    rating: 5,
    avatar: "/professional-woman-portrait.png",
  },
  {
    name: "Marcus Rodriguez",
    role: "Content Creator",
    content:
      "I've tried many AI image editors, but nothing comes close to the quality and speed of Nano Banana. It's a game-changer!",
    rating: 5,
    avatar: "/professional-man-portrait.png",
  },
  {
    name: "Emily Watson",
    role: "Photographer",
    content:
      "The scene preservation feature is incredible. I can make complex edits without losing the essence of my original photos.",
    rating: 5,
    avatar: "/photographer-woman-portrait.jpg",
  },
]

export function TestimonialsSection() {
  return (
    <section id="testimonials" className="py-20">
      <div className="container">
        <div className="mx-auto max-w-3xl text-center mb-12">
          <h2 className="text-3xl font-bold text-foreground mb-4 md:text-4xl">What Our Users Say</h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Join thousands of creators who trust Nano Banana for their image editing needs
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="p-6">
              <div className="flex gap-1 mb-4">
                {Array.from({ length: testimonial.rating }).map((_, i) => (
                  <Star key={i} className="h-5 w-5 fill-primary text-primary" />
                ))}
              </div>
              <p className="text-foreground mb-6 leading-relaxed">"{testimonial.content}"</p>
              <div className="flex items-center gap-3">
                <img
                  src={testimonial.avatar || "/placeholder.svg"}
                  alt={testimonial.name}
                  className="h-12 w-12 rounded-full object-cover"
                />
                <div>
                  <p className="font-semibold text-foreground">{testimonial.name}</p>
                  <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
