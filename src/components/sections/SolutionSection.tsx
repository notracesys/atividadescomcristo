
"use client";

import { SectionWrapper } from "@/components/ui/section-wrapper";
import { CheckCircle2, ArrowRight, ShieldCheck, Lock, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import Image from "next/image";

const benefits = [
  { 
    title: "Ensina a Palavra de Deus", 
    desc: "de forma leve, divertida e envolvente.",
    icon: CheckCircle2 
  },
  { 
    title: "Atividades prontas", 
    desc: "que economizam seu tempo e facilitam sua vida.",
    icon: CheckCircle2 
  },
  { 
    title: "Ajuda a formar valores", 
    desc: "cristãos e fortalece a fé desde cedo.",
    icon: CheckCircle2 
  },
  { 
    title: "Ideal para pais, professores", 
    desc: "e ministérios infantis.",
    icon: CheckCircle2 
  }
];

export function SolutionSection() {
  return (
    <SectionWrapper className="bg-background pt-0">
      <div className="max-w-5xl mx-auto overflow-hidden rounded-[2.5rem] shadow-2xl bg-white border-4 border-primary">
        {/* Header Azul com Texto Amarelo */}
        <div className="bg-primary py-8 px-6 text-center relative overflow-hidden">
          <h2 className="text-2xl md:text-4xl font-black text-secondary leading-tight uppercase">
            A SOLUÇÃO QUE VAI TRANSFORMAR <br />
            A ROTINA DA <span className="text-white">SUA FAMÍLIA!</span>
          </h2>
          {/* Seta Amarela decorativa */}
          <div className="absolute right-4 bottom-2 md:right-10 md:bottom-4 animate-bounce">
            <svg width="40" height="40" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-secondary rotate-12">
              <path d="M16 13L12 17L8 13M12 7V17" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
        </div>

        {/* Conteúdo: Benefícios + Imagem */}
        <div className="p-6 md:p-12 grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          <div className="space-y-8">
            {benefits.map((benefit, i) => (
              <div key={i} className="flex gap-4 group">
                <div className="shrink-0">
                  <div className="bg-[#22C55E] rounded-full p-1 border-2 border-white shadow-md">
                    <CheckCircle2 className="w-6 h-6 text-white stroke-[3]" />
                  </div>
                </div>
                <div className="text-primary">
                  <p className="text-xl font-black leading-tight">
                    {benefit.title} <br />
                    <span className="font-medium text-lg opacity-80">{benefit.desc}</span>
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="relative group">
            <div className="relative z-10 scale-90 transition-transform duration-500 hover:scale-100 flex justify-center">
              <Image 
                src="/livro.png" 
                alt="Kit de Atividades com Cristo" 
                width={500} 
                height={600}
                className="w-full h-auto max-w-[350px] drop-shadow-[0_20px_50px_rgba(0,0,0,0.2)]"
                priority
              />
            </div>
            
            {/* Selo de Coração - Posicionado na ponta inferior direita */}
            <div className="absolute -right-2 -bottom-4 z-20 scale-90 md:scale-100 rotate-12 animate-pulse">
              <div className="relative">
                <svg width="140" height="140" viewBox="0 0 24 24" fill="#EF4444" className="drop-shadow-xl">
                  <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-4">
                  <span className="text-[10px] font-black text-white leading-none uppercase tracking-tighter">
                    FEITO COM <br />
                    <span className="text-lg">AMOR PARA</span> <br />
                    CADA DETALHE
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Seção Inferior: Dentro do kit seu filho vai */}
        <div className="bg-[#FFFBEB] border-t-4 border-dashed border-primary/20 p-8 md:p-12">
          <div className="text-center mb-10">
            <h3 className="text-2xl md:text-3xl font-black text-primary uppercase">
              DENTRO DO KIT, SEU FILHO VAI:
            </h3>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
            {/* Coluna 1 */}
            <div className="flex flex-col items-center text-center space-y-4">
              <div className="w-20 h-20 rounded-full bg-white border-2 border-[#EF4444] flex items-center justify-center shadow-lg group hover:scale-110 transition-transform">
                <svg width="40" height="40" viewBox="0 0 24 24" fill="#EF4444">
                  <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                </svg>
              </div>
              <p className="text-sm md:text-base font-black text-primary uppercase leading-tight max-w-[140px]">
                CONHECER MAIS SOBRE JESUS
              </p>
            </div>

            {/* Coluna 2 */}
            <div className="flex flex-col items-center text-center space-y-4 md:border-l-2 md:border-dashed md:border-primary/10">
              <div className="w-20 h-20 rounded-full bg-white border-2 border-primary flex items-center justify-center shadow-lg group hover:scale-110 transition-transform">
                <div className="bg-primary w-12 h-14 rounded-md relative flex flex-col items-center justify-center text-white">
                  <div className="absolute top-1 left-1 right-1 h-0.5 bg-white/30" />
                  <span className="text-xs font-bold">+</span>
                  <div className="absolute bottom-1 left-1 right-1 h-0.5 bg-white/30" />
                </div>
              </div>
              <p className="text-sm md:text-base font-black text-primary uppercase leading-tight max-w-[140px]">
                APRENDER VALORES QUE LEVAM PARA A VIDA
              </p>
            </div>

            {/* Coluna 3 */}
            <div className="flex flex-col items-center text-center space-y-4 md:border-l-2 md:border-dashed md:border-primary/10">
              <div className="w-20 h-20 rounded-full bg-white border-2 border-[#FACC15] flex items-center justify-center shadow-lg group hover:scale-110 transition-transform">
                <svg width="40" height="40" viewBox="0 0 24 24" fill="#FACC15">
                  <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
                </svg>
              </div>
              <p className="text-sm md:text-base font-black text-primary uppercase leading-tight max-w-[140px]">
                DESENVOLVER CRIATIVIDADE E COORDENAÇÃO
              </p>
            </div>

            {/* Coluna 4 */}
            <div className="flex flex-col items-center text-center space-y-4 md:border-l-2 md:border-dashed md:border-primary/10">
              <div className="w-20 h-20 rounded-full bg-white border-2 border-[#22C55E] flex items-center justify-center shadow-lg group hover:scale-110 transition-transform">
                <div className="grid grid-cols-2 gap-1 p-2">
                  <div className="w-4 h-4 bg-[#22C55E] rounded-full" />
                  <div className="w-4 h-4 bg-[#22C55E] rounded-full" />
                  <div className="w-4 h-4 bg-[#22C55E] rounded-full" />
                  <div className="w-4 h-4 bg-[#22C55E] rounded-full" />
                </div>
              </div>
              <p className="text-sm md:text-base font-black text-primary uppercase leading-tight max-w-[140px]">
                TER MOMENTOS ESPECIAIS EM FAMÍLIA
              </p>
            </div>
          </div>

          {/* CTA Final */}
          <div className="space-y-6 flex flex-col items-center">
            <Button asChild size="lg" className="bg-[#22C55E] hover:bg-[#1eb054] text-white font-black text-xl md:text-2xl px-12 py-10 h-auto w-full md:w-auto rounded-full shadow-[0_10px_30px_-10px_rgba(34,197,94,0.6)] hover:scale-105 transition-all group">
              <a href="https://pay.kirvano.com/b7947859-a5f3-4654-bd96-ae4632e6a52b">
                QUERO O MEU KIT AGORA
                <ArrowRight className="w-6 h-6 group-hover:translate-x-2 transition-transform" />
              </a>
            </Button>
            
            <div className="flex flex-wrap justify-center gap-6 text-[10px] md:text-xs font-bold text-primary/60 uppercase tracking-widest">
              <div className="flex items-center gap-2">
                <Lock className="w-4 h-4 text-primary/40" />
                Compra Segura
              </div>
              <div className="flex items-center gap-2">
                <Zap className="w-4 h-4 text-primary/40" />
                Acesso Imediato
              </div>
            </div>
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}
