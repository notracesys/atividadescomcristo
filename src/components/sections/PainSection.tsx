
"use client";

import { SectionWrapper } from "@/components/ui/section-wrapper";
import { X } from "lucide-react";
import Image from "next/image";

const pains = [
  "Tem dificuldade em ensinar a Bíblia de forma que seu filho entenda?",
  "Sente que as crianças estão cada vez mais conectadas com o mundo e menos com Deus?",
  "Não tem tempo nem ideias para criar atividades que ensinem valores cristãos?",
  "Quer ver seu filho crescendo com fé, caráter e propósito?"
];

export function PainSection() {
  return (
    <SectionWrapper className="bg-background">
      <div className="max-w-[500px] mx-auto">
        {/* Card Container */}
        <div className="bg-primary rounded-[2.5rem] overflow-hidden shadow-2xl border-4 border-primary">
          
          {/* Header Title */}
          <div className="py-6 px-6 text-center">
            <h2 className="text-2xl md:text-3xl font-black text-white uppercase tracking-tight">
              Você se preocupa com isso?
            </h2>
          </div>
          
          {/* Content Body */}
          <div className="bg-white rounded-t-[2.5rem] p-6 md:p-8 flex flex-col items-center gap-8">
            
            {/* Illustration Section - Enquadramento preciso */}
            <div className="relative w-full flex justify-center">
              <div className="relative w-full max-w-[280px] aspect-[4/5] overflow-hidden rounded-3xl">
                <Image 
                  src="/mãe.png" 
                  alt="Mãe preocupada" 
                  fill
                  className="object-cover object-top scale-110"
                  priority
                />
                
                {/* Heart Cloud / Thought Bubble */}
                <div className="absolute top-4 right-4 animate-bounce duration-[3000ms] z-20">
                  <div className="relative">
                    <div className="bg-white p-2 rounded-full shadow-xl flex items-center justify-center border-2 border-muted">
                      <div className="bg-[#EF4444] p-1.5 rounded-full">
                        <svg className="w-5 h-5 text-white fill-current" viewBox="0 0 24 24">
                          <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                        </svg>
                      </div>
                      <div className="absolute -bottom-2 left-4 w-4 h-4 bg-white rotate-45 border-r-2 border-b-2 border-muted" />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* List of Pains */}
            <div className="w-full space-y-6 py-4">
              {pains.map((pain, i) => (
                <div key={i} className="flex items-start gap-4 group">
                  <div className="shrink-0 mt-1">
                    <div className="bg-[#EF4444] rounded-full p-1.5 shadow-md border-2 border-white group-hover:rotate-90 transition-transform duration-300">
                      <X className="w-4 h-4 text-white stroke-[4]" />
                    </div>
                  </div>
                  <p className="text-lg font-bold text-primary leading-tight">
                    {pain}
                  </p>
                </div>
              ))}
            </div>

          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}
