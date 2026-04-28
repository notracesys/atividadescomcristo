
import { SectionWrapper } from "@/components/ui/section-wrapper";
import { BookOpen, AlertCircle, CheckCircle2, CloudRain, Sun } from "lucide-react";

export function ProblemSolution() {
  return (
    <div className="bg-white">
      <SectionWrapper className="bg-background/30">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 text-destructive font-bold uppercase tracking-widest text-sm">
              <CloudRain className="w-5 h-5" />
              O Grande Desafio
            </div>
            <h2 className="text-4xl md:text-5xl font-headline font-bold text-foreground">
              Seus filhos estão perdendo a conexão com o que realmente importa?
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Sabemos o quanto é difícil competir com telas, jogos e distrações constantes. 
              Muitos pais se sentem perdidos na hora de ensinar a Bíblia de forma que a criança realmente entenda e se interesse.
            </p>
            <ul className="space-y-4">
              {[
                "Dificuldade em explicar conceitos bíblicos complexos",
                "Falta de tempo para preparar atividades criativas",
                "Crianças desinteressadas em métodos de ensino tradicionais",
                "Sentimento de culpa por não dedicar tempo à espiritualidade"
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-3">
                  <AlertCircle className="w-5 h-5 text-destructive mt-1 shrink-0" />
                  <span className="font-medium">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-white p-8 md:p-12 rounded-[2.5rem] shadow-2xl border-t-8 border-accent relative overflow-hidden">
            <div className="absolute top-0 right-0 p-4 opacity-5">
              <Sun className="w-32 h-32 text-accent" />
            </div>
            
            <div className="relative z-10 space-y-6">
              <div className="inline-flex items-center gap-2 text-accent font-bold uppercase tracking-widest text-sm">
                <Sun className="w-5 h-5" />
                A Solução Perfeita
              </div>
              <h3 className="text-3xl font-headline font-bold text-foreground">
                Cristo Para Crianças é a luz que sua família precisava.
              </h3>
              <p className="text-lg text-muted-foreground">
                Um material estruturado por especialistas em pedagogia e teologia infantil para transformar a hora do devocional no momento favorito do dia.
              </p>
              <ul className="space-y-4">
                {[
                  "Atividades práticas e dinâmicas para todas as idades",
                  "Linguagem simples, clara e muito carinhosa",
                  "Material pronto para imprimir e usar imediatamente",
                  "Aproximação real entre pais e filhos através da fé"
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-accent mt-1 shrink-0" />
                    <span className="font-bold text-foreground">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </SectionWrapper>
    </div>
  );
}
