import { Sparkles, Layers, Wand2 } from "lucide-react"

const features = [
  {
    icon: Sparkles,
    title: "Advanced AI Model",
    description: "Powered by cutting-edge AI technology that understands context and preserves image quality.",
  },
  {
    icon: Layers,
    title: "Scene Preservation",
    description: "Maintain the integrity of your original image while making precise edits with natural language.",
  },
  {
    icon: Wand2,
    title: "Character Consistency",
    description: "Edit characters and objects while keeping their unique features and style perfectly intact.",
  },
]

export function FeaturesSection() {
  return (
    <section className="py-20 bg-secondary/30">
      <div className="container">
        <div className="grid md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div key={index} className="flex flex-col items-center text-center p-6">
              <div className="mb-4 rounded-full bg-primary/10 p-4">
                <feature.icon className="h-8 w-8 text-primary" />
              </div>
              <h3 className="mb-2 text-xl font-semibold text-foreground">{feature.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
