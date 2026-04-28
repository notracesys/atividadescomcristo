
import { SectionWrapper } from "@/components/ui/section-wrapper";
import { Smile, Heart, Star, Compass } from "lucide-react";

const results = [
  { text: "Conhecer mais sobre Jesus", icon: Heart },
  { text: "Aprender valores para a vida", icon: Compass },
  { text: "Desenvolver criatividade", icon: Star },
  { text: "Criar momentos em família", icon: Smile }
];

export function ResultsSection() {
  return (
    <SectionWrapper className="bg-background">
      <div className="text-center space-y-12">
        <h2 className="text-4xl md:text-6xl font-black text-primary">
          Dentro do kit, seu filho vai:
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {results.map((res, i) => (
            <div key={i} className="flex flex-col items-center gap-4 p-10 bg-white/40 rounded-[3rem] group hover:bg-white hover:shadow-xl transition-all border border-primary/5">
              <div className="p-6 bg-white rounded-full shadow-lg group-hover:scale-125 transition-all">
                <res.icon className="w-12 h-12 text-secondary fill-secondary/20" />
              </div>
              <p className="text-2xl font-black text-primary/70">{res.text}</p>
            </div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}
