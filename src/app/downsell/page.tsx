'use client';

import { SectionWrapper } from "@/components/ui/section-wrapper";
import { Button } from "@/components/ui/button";
import { CheckCircle2, ArrowRight, Clock, Heart, ShieldCheck, AlertCircle } from "lucide-react";
import Image from "next/image";

export default function DownsellPage() {
  return (
    <main className="min-h-screen bg-background pb-20">
      {/* Barra de Progresso Superior - Estágio Final */}
      <div className="bg-primary/5 py-4 text-center">
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-center gap-4">
          <div className="flex items-center gap-2 opacity-30">
            <div className="w-6 h-6 rounded-full bg-primary text-white flex items-center justify-center text-xs font-bold">1</div>
            <span className="text-xs font-bold text-primary">Kit Completo</span>
          </div>
          <div className="w-8 h-0.5 bg-primary/10" />
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-[#EF4444] text-white flex items-center justify-center font-bold animate-pulse">!</div>
            <span className="text-sm font-black text-[#EF4444]">Oportunidade Final</span>
          </div>
        </div>
      </div>

      <SectionWrapper className="pt-8">
        <div className="max-w-4xl mx-auto overflow-hidden rounded-[2.5rem] shadow-2xl bg-white border-4 border-[#EF4444]/20">
          
          {/* Header Emocional */}
          <div className="bg-[#FFF1F2] py-12 px-6 text-center border-b-4 border-dashed border-[#EF4444]/10">
            <div className="inline-flex items-center gap-2 bg-white px-4 py-2 rounded-full shadow-sm mb-6 border border-[#EF4444]/10">
              <Heart className="w-5 h-5 text-[#EF4444] fill-[#EF4444]" />
              <span className="text-[#EF4444] font-black text-xs uppercase tracking-widest">Pensamos em você</span>
            </div>
            <h2 className="text-3xl md:text-5xl font-black text-primary leading-tight">
              Espere… <span className="text-[#EF4444]">não vá embora assim 😔</span>
            </h2>
            <p className="text-lg md:text-xl text-muted-foreground font-bold mt-4 max-w-2xl mx-auto">
              Talvez agora não seja o melhor momento pra você investir no kit completo… E tudo bem.
            </p>
          </div>

          <div className="p-8 md:p-12 space-y-12">
            
            {/* Seção de Conscientização */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
              <div className="space-y-6">
                <div className="bg-secondary/20 p-6 rounded-3xl border-2 border-dashed border-secondary">
                  <p className="text-xl font-black text-primary leading-tight mb-2">
                    Mas a verdade é uma só:
                  </p>
                  <p className="text-3xl font-black text-primary">
                    👉 O tempo do seu filho <span className="underline decoration-secondary decoration-4">não volta.</span>
                  </p>
                </div>
                <div className="flex gap-4 items-start">
                  <div className="p-3 bg-red-100 rounded-2xl">
                    <Clock className="w-6 h-6 text-[#EF4444]" />
                  </div>
                  <p className="text-muted-foreground font-medium italic">
                    Cada dia que passa é uma oportunidade perdida de ensinar valores que realmente importam. E o mundo lá fora... já está ensinando.
                  </p>
                </div>
              </div>

              <div className="relative group">
                <div className="relative z-10 rounded-[2rem] overflow-hidden border-4 border-white shadow-xl rotate-2 group-hover:rotate-0 transition-transform">
                  <Image 
                    src="/livro.png" 
                    alt="Versão Reduzida do Kit" 
                    width={400} 
                    height={500}
                    className="w-full h-auto"
                  />
                </div>
                <div className="absolute -bottom-4 -left-4 bg-accent text-white p-3 rounded-xl shadow-lg z-20 font-black text-sm uppercase">
                  Versão Essencial
                </div>
              </div>
            </div>

            {/* A Nova Oferta */}
            <div className="space-y-8 bg-background/50 p-8 rounded-[2.5rem] border-2 border-primary/5">
              <div className="text-center">
                <h3 className="text-2xl font-black text-primary uppercase tracking-tight">
                  Por isso, queremos te dar uma chance mais simples:
                </h3>
                <p className="text-accent font-bold">Acesso à Versão Reduzida do Kit de Atividades com Cristo</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                {[
                  { text: "Atividades selecionadas", icon: CheckCircle2 },
                  { text: "Conteúdo prático e fácil", icon: CheckCircle2 },
                  { text: "Ideal para começar hoje", icon: CheckCircle2 }
                ].map((item, i) => (
                  <div key={i} className="flex flex-col items-center text-center gap-3 bg-white p-6 rounded-2xl shadow-sm">
                    <item.icon className="w-8 h-8 text-accent" />
                    <span className="font-black text-primary text-sm uppercase leading-tight">{item.text}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Oferta de Preço e CTA */}
            <div className="text-center space-y-8 pt-4">
              <div className="space-y-2">
                <p className="text-lg font-bold text-primary/60 italic">É melhor começar com pouco do que não começar.</p>
                <div className="flex items-center justify-center gap-4">
                  <span className="text-2xl font-bold text-primary">Hoje por apenas:</span>
                  <span className="text-6xl md:text-8xl font-black text-accent">R$ 9,90</span>
                </div>
                <p className="text-xs font-black text-muted-foreground uppercase tracking-widest">(Sem compromisso, sem risco)</p>
              </div>

              <div className="flex flex-col items-center gap-6">
                <Button asChild size="lg" className="bg-[#22C55E] hover:bg-[#1eb054] text-white font-black text-[10px] min-[320px]:text-[11px] sm:text-base md:text-lg px-4 py-3 md:px-10 md:py-6 h-auto w-full md:w-auto rounded-full shadow-[0_10px_30px_-10px_rgba(34,197,94,0.6)] hover:scale-105 transition-all group">
                  <a href="https://pay.kirvano.com/06d13fad-47f8-4267-99af-02f6d8b5fb8b">
                    QUERO MEU ACESSO AGORA
                    <ArrowRight className="w-4 h-4 md:w-5 md:h-5 group-hover:translate-x-2 transition-transform ml-2" />
                  </a>
                </Button>

                <div className="flex items-center gap-8 text-[10px] font-black text-primary/40 uppercase tracking-widest">
                  <div className="flex items-center gap-2">
                    <ShieldCheck className="w-4 h-4" />
                    Garantia Total
                  </div>
                  <div className="flex items-center gap-2">
                    <AlertCircle className="w-4 h-4" />
                    Acesso Imediato
                  </div>
                </div>
              </div>

              <div className="pt-12 border-t-2 border-dashed border-primary/10">
                <p className="text-xl md:text-2xl font-black text-primary/70 leading-relaxed italic">
                  "Você não precisa ser perfeito... <br />
                  <span className="text-primary underline decoration-accent decoration-4">Você só precisa dar o primeiro passo.</span>"
                </p>
              </div>
            </div>

          </div>
        </div>
      </SectionWrapper>
    </main>
  );
}
