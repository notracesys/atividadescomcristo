
import { SectionWrapper } from "@/components/ui/section-wrapper";
import { CheckCircle2, Users, Sun, Shield, Zap } from "lucide-react";

const benefits = [
  { title: "Ensina a Palavra de Deus de forma leve", icon: Sun },
  { title: "Aproxima pais e filhos", icon: Users },
  { title: "Desenvolve caráter desde cedo", icon: Shield },
  { title: "Diminui o tempo de tela", icon: Zap },
  { title: "Prático e pronto para usar", icon: CheckCircle2 }
];

export function Benefits() {
  return (
    <SectionWrapper className="bg-secondary/10">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-4xl font-black text-center mb-16 text-primary">
          Benefícios que transformam sua família
        </h2>
        <div className="space-y-4">
          {benefits.map((benefit, i) => (
            <div key={i} className="flex items-center gap-6 bg-white p-6 rounded-3xl shadow-sm border border-primary/5 hover:translate-x-2 transition-transform">
              <div className="p-3 bg-secondary rounded-full">
                <benefit.icon className="w-6 h-6 text-primary" />
              </div>
              <span className="text-xl font-bold text-primary/80">{benefit.title}</span>
            </div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}
