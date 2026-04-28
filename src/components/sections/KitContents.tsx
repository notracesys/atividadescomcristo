
import { SectionWrapper } from "@/components/ui/section-wrapper";
import { BookOpen, Gamepad2, ScrollText, Palette, Star } from "lucide-react";

const contents = [
  {
    title: "Atividades Bíblicas Interativas",
    desc: "Exercícios que prendem a atenção e ensinam verdades bíblicas.",
    icon: ScrollText,
    color: "bg-blue-100 text-blue-600"
  },
  {
    title: "Jogos Educativos",
    desc: "Aprenda brincando com jogos que reforçam o caráter cristão.",
    icon: Gamepad2,
    color: "bg-yellow-100 text-yellow-600"
  },
  {
    title: "Histórias Ilustradas",
    desc: "Narrativas visuais que dão vida às passagens da Bíblia.",
    icon: BookOpen,
    color: "bg-purple-100 text-purple-600"
  },
  {
    title: "Desenhos para Colorir",
    desc: "Arte terapia cristã para desenvolver a criatividade e a fé.",
    icon: Palette,
    color: "bg-green-100 text-green-600"
  }
];

export function KitContents() {
  return (
    <SectionWrapper className="bg-background">
      <div className="text-center space-y-6 mb-16">
        <h2 className="text-4xl md:text-5xl font-black text-primary">
          O que você vai encontrar no Kit
        </h2>
        <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
          Um material completo e diversificado para nunca faltar assunto no devocional.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {contents.map((item, i) => (
          <div key={i} className="bg-white/50 p-8 rounded-[2.5rem] space-y-6 hover:shadow-xl transition-all border-2 border-transparent hover:border-primary/10 group">
            <div className={`p-5 rounded-[2rem] w-fit ${item.color} group-hover:scale-110 transition-transform`}>
              <item.icon className="w-10 h-10" />
            </div>
            <h4 className="text-xl font-black text-primary leading-tight">
              {item.title}
            </h4>
            <p className="text-muted-foreground">
              {item.desc}
            </p>
          </div>
        ))}
      </div>
    </SectionWrapper>
  );
}
