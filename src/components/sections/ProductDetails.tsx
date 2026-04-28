
import { SectionWrapper } from "@/components/ui/section-wrapper";
import { Card, CardContent } from "@/components/ui/card";
import { Users, Palette, BookOpen, Music, Star, Smile } from "lucide-react";
import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";

const components = [
  {
    title: "Historinhas Ilustradas",
    desc: "Contos bíblicos narrados com uma linguagem que a criança entende de verdade.",
    icon: BookOpen,
    color: "bg-blue-100 text-blue-600"
  },
  {
    title: "Atividades de Colorir",
    desc: "Desenhos exclusivos que reforçam o aprendizado através da arte.",
    icon: Palette,
    color: "bg-purple-100 text-purple-600"
  },
  {
    title: "Guia para Pais",
    desc: "Passo a passo de como conduzir cada lição sem estresse.",
    icon: Users,
    color: "bg-green-100 text-green-600"
  },
  {
    title: "Dinâmicas em Grupo",
    desc: "Brincadeiras que envolvem toda a família e ensinam virtudes.",
    icon: Smile,
    color: "bg-yellow-100 text-yellow-600"
  }
];

export function ProductDetails() {
  const kitImg = PlaceHolderImages.find(img => img.id === 'kit-components');

  return (
    <SectionWrapper>
      <div className="text-center space-y-4 mb-16">
        <h2 className="text-4xl md:text-5xl font-headline font-bold text-foreground">
          O que você vai encontrar no Kit
        </h2>
        <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
          Um universo de aprendizado espiritual desenhado para capturar a imaginação e o coração dos pequenos.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-center">
        <div className="space-y-8 order-2 lg:order-1">
          {components.slice(0, 2).map((item, i) => (
            <Card key={i} className="border-none shadow-lg hover:shadow-xl transition-shadow rounded-2xl overflow-hidden group">
              <CardContent className="p-8 flex gap-6">
                <div className={`p-4 rounded-2xl h-fit ${item.color} group-hover:scale-110 transition-transform`}>
                  <item.icon className="w-8 h-8" />
                </div>
                <div className="space-y-2">
                  <h4 className="text-xl font-bold">{item.title}</h4>
                  <p className="text-muted-foreground">{item.desc}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="order-1 lg:order-2 flex justify-center">
          <div className="relative w-full max-w-md">
            <div className="absolute inset-0 bg-primary/20 rounded-full blur-3xl" />
            <div className="relative rounded-[2rem] overflow-hidden border-4 border-white shadow-2xl rotate-3 scale-110 bg-white">
               {kitImg && (
                 <Image 
                  src={kitImg.imageUrl} 
                  alt={kitImg.description} 
                  width={800} 
                  height={600}
                  className="w-full h-auto object-cover"
                  data-ai-hint={kitImg.imageHint}
                />
               )}
            </div>
            <div className="absolute -bottom-8 -left-8 bg-accent text-white px-6 py-4 rounded-2xl shadow-xl font-bold text-lg animate-bounce">
              +50 Atividades!
            </div>
          </div>
        </div>

        <div className="space-y-8 order-3">
          {components.slice(2, 4).map((item, i) => (
            <Card key={i} className="border-none shadow-lg hover:shadow-xl transition-shadow rounded-2xl overflow-hidden group">
              <CardContent className="p-8 flex gap-6">
                <div className={`p-4 rounded-2xl h-fit ${item.color} group-hover:scale-110 transition-transform`}>
                  <item.icon className="w-8 h-8" />
                </div>
                <div className="space-y-2">
                  <h4 className="text-xl font-bold">{item.title}</h4>
                  <p className="text-muted-foreground">{item.desc}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}
