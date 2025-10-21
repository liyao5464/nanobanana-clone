import { Card } from "@/components/ui/card"

const showcaseItems = [
  {
    title: "Portrait Enhancement",
    description: "Transform portraits with natural lighting and style adjustments",
    image: "/professional-portrait-with-golden-hour-lighting.jpg",
  },
  {
    title: "Scene Transformation",
    description: "Change environments while preserving subject details",
    image: "/futuristic-cityscape-sunset.png",
  },
  {
    title: "Style Transfer",
    description: "Apply artistic styles while maintaining image coherence",
    image: "/artistic-painting-style-landscape.jpg",
  },
  {
    title: "Object Editing",
    description: "Modify specific objects with precision and context awareness",
    image: "/modern-product-photography-with-clean-background.jpg",
  },
]

export function ShowcaseSection() {
  return (
    <section id="showcase" className="py-20 bg-secondary/30">
      <div className="container">
        <div className="mx-auto max-w-3xl text-center mb-12">
          <h2 className="text-3xl font-bold text-foreground mb-4 md:text-4xl">Showcase Gallery</h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Explore stunning examples of what's possible with Nano Banana's AI-powered image editing
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {showcaseItems.map((item, index) => (
            <Card key={index} className="overflow-hidden group cursor-pointer hover:shadow-lg transition-shadow">
              <div className="aspect-square overflow-hidden">
                <img
                  src={item.image || "/placeholder.svg"}
                  alt={item.title}
                  className="h-full w-full object-cover transition-transform group-hover:scale-105"
                />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-semibold text-foreground mb-2">{item.title}</h3>
                <p className="text-muted-foreground">{item.description}</p>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
