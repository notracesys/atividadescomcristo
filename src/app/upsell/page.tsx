'use client';

import { SectionWrapper } from "@/components/ui/section-wrapper";
import { Button } from "@/components/ui/button";
import { CheckCircle2, ArrowRight, MessageCircle, Star, Heart } from "lucide-react";
import Image from "next/image";

export default function UpsellPage() {
  return (
    <main className="min-h-screen bg-background pb-20">
      {/* Barra de Progresso Superior */}
      <div className="bg-primary/10 py-4 text-center">
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-center gap-4">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center font-bold">1</div>
            <span className="text-sm font-bold text-primary opacity-50">Kit de Atividades</span>
          </div>
          <div className="w-12 h-0.5 bg-primary/20" />
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-accent text-white flex items-center justify-center font-bold animate-pulse">2</div>
            <span className="text-sm font-black text-primary">Oferta Especial</span>
          </div>
        </div>
      </div>

      <SectionWrapper className="pt-12">
        <div className="max-w-5xl mx-auto overflow-hidden rounded-[2.5rem] shadow-2xl bg-white border-4 border-primary">
          {/* Header de Impacto */}
          <div className="bg-primary py-10 px-6 text-center relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-full opacity-10">
               <div className="absolute top-0 left-0 w-20 h-20 bg-white rounded-full blur-3xl" />
               <div className="absolute bottom-0 right-0 w-20 h-20 bg-secondary rounded-full blur-3xl" />
            </div>
            
            <h2 className="text-3xl md:text-5xl font-black text-white leading-tight uppercase relative z-10">
              ESPERE! <span className="text-secondary">Sua encomenda está quase pronta...</span>
            </h2>
            <p className="text-white/80 font-bold mt-4 text-lg md:text-xl relative z-10">
              Quer saber exatamente o que ensinar <span className="text-secondary underline">TODOS OS DIAS</span> para o seu filho?
            </p>
          </div>

          <div className="p-6 md:p-12 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Lado Esquerdo: Imagem do Produto */}
            <div className="relative group">
              <div className="relative z-10 rounded-[2.5rem] overflow-hidden border-8 border-background shadow-xl bg-white aspect-[4/5] flex items-center justify-center p-4">
                <div className="relative w-full h-full">
                  <Image 
                    src="/biblia.png" 
                    alt="Bíblia Narrada & Comentada" 
                    fill
                    className="object-contain"
                    priority
                  />
                </div>
              </div>

              {/* Float Card - Acesso Imediato com Animação */}
              <div className="absolute -top-6 -right-6 bg-accent text-white p-4 rounded-2xl shadow-lg z-20 flex items-center gap-3 animate-pulse">
                <CheckCircle2 className="w-6 h-6" />
                <span className="font-bold text-sm">Acesso Imediato</span>
              </div>
            </div>

            {/* Lado Direito: Texto e Benefícios */}
            <div className="space-y-8">
              <div className="space-y-4">
                <div className="inline-flex items-center gap-2 bg-secondary/20 text-primary px-4 py-2 rounded-full text-xs font-black uppercase tracking-widest">
                  <Star className="w-4 h-4 fill-primary" />
                  Upgrade Exclusivo
                </div>
                <h3 className="text-2xl md:text-3xl font-black text-primary leading-tight">
                  Não apenas histórias, mas um <span className="text-accent">direcionamento real</span> para o coração da criança.
                </h3>
                <p className="text-lg text-muted-foreground font-medium">
                  Com este material inédito, você não terá mais dúvidas sobre como explicar passagens bíblicas. Nós dizemos exatamente o que cada fala significa para o aprendizado deles.
                </p>
              </div>

              <div className="space-y-4">
                {[
                  { title: "Comentários Guiados", desc: "Explicações simples sobre o que a criança aprende com cada cena.", icon: MessageCircle },
                  { title: "Narrativa Envolvente", desc: "Textos adaptados para prender a atenção e emocionar os pequenos.", icon: Heart },
                  { title: "Valores Claros", desc: "Identificação imediata das virtudes em cada capítulo.", icon: CheckCircle2 }
                ].map((item, i) => (
                  <div key={i} className="flex gap-4">
                    <div className="shrink-0 w-12 h-12 bg-background rounded-2xl flex items-center justify-center">
                      <item.icon className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <p className="font-black text-primary leading-none uppercase text-sm mb-1">{item.title}</p>
                      <p className="text-sm text-muted-foreground leading-snug">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Área de Oferta Final */}
          <div className="bg-[#FFFBEB] border-t-4 border-dashed border-primary/20 p-8 md:p-12">
            <div className="max-w-2xl mx-auto text-center space-y-8">
              <div className="space-y-2">
                <p className="text-primary/60 font-bold line-through">Preço normal: R$ 97,00</p>
                <div className="flex items-center justify-center gap-2">
                  <span className="text-2xl font-bold text-primary">Leve agora por apenas:</span>
                  <span className="text-5xl font-black text-accent">R$ 9,90</span>
                </div>
                <p className="text-xs font-black text-accent uppercase tracking-widest">Oferta disponível apenas nesta página</p>
              </div>

              <div className="flex flex-col items-center gap-4">
                <Button asChild size="lg" className="bg-[#22C55E] hover:bg-[#1eb054] text-white font-black text-sm min-[320px]:text-base sm:text-xl md:text-2xl px-6 py-6 md:px-12 md:py-10 h-auto w-full md:w-auto rounded-full shadow-[0_10px_30px_-10px_rgba(34,197,94,0.6)] hover:scale-105 transition-all group">
                  <a href="https://pay.kirvano.com/45152727-a5c4-4931-8683-b460416560a7">
                    SIM! ADICIONAR AO MEU PEDIDO
                    <ArrowRight className="w-5 h-5 md:w-6 md:h-6 group-hover:translate-x-2 transition-transform" />
                  </a>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </SectionWrapper>
    </main>
  );
}
