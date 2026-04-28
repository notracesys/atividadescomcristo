
"use client";

import { SectionWrapper } from "@/components/ui/section-wrapper";
import { Star, Quote } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

const reviews = [
  {
    name: "Ana Paula",
    role: "Mãe da Gabi (5 anos)",
    text: "Minhas filhas amaram! Elas pedem todo dia pra fazer as atividades do kit.",
    initials: "AP",
    image: "/pessoa1.jpg"
  },
  {
    name: "Ricardo Silva",
    role: "Pai do Leo (7 anos)",
    text: "O melhor investimento que fiz esse ano. Consegui tirar meu filho do celular e agora temos um momento especial de pai e filho aprendendo sobre Deus.",
    initials: "RS",
    image: "/pessoa2.jpg"
  },
  {
    name: "Maria Eduarda",
    role: "Professora de EBD",
    text: "Material de altíssima qualidade! Uso nas minhas aulas e as crianças ficam encantadas com as histórias ilustradas. É prático e muito fiel à Bíblia.",
    initials: "ME",
    image: "/pessoa3.jpg"
  }
];

export function ReviewsSection() {
  return (
    <SectionWrapper className="bg-background pt-0">
      <div className="max-w-5xl mx-auto overflow-hidden rounded-[2.5rem] shadow-2xl bg-white border-4 border-primary">
        {/* Header Azul */}
        <div className="bg-primary py-8 px-6 text-center">
          <h2 className="text-2xl md:text-4xl font-black text-secondary leading-tight uppercase">
            O QUE AS FAMÍLIAS ESTÃO <br />
            <span className="text-white">DIZENDO SOBRE O KIT</span>
          </h2>
        </div>

        {/* Conteúdo: Depoimentos */}
        <div className="p-6 md:p-12 space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {reviews.map((review, i) => (
              <div key={i} className="flex flex-col bg-[#FFFBEB] p-8 rounded-[2rem] border-2 border-dashed border-primary/10 relative group hover:border-accent/30 transition-colors">
                <div className="absolute top-4 right-6 opacity-10 group-hover:opacity-20 transition-opacity">
                  <Quote className="w-12 h-12 text-primary" />
                </div>
                
                <div className="flex gap-1 mb-4">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star key={star} className="w-4 h-4 fill-secondary text-secondary" />
                  ))}
                </div>

                <p className="text-primary font-medium leading-relaxed mb-6 italic">
                  "{review.text}"
                </p>

                <div className="mt-auto flex items-center gap-4">
                  <Avatar className="w-12 h-12 border-2 border-white shadow-md">
                    {review.image && (
                      <AvatarImage src={review.image} alt={review.name} className="object-cover" />
                    )}
                    <AvatarFallback className="bg-primary text-white font-bold">
                      {review.initials}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="font-black text-primary leading-none uppercase text-sm">
                      {review.name}
                    </p>
                    <p className="text-xs text-primary/60 font-bold mt-1">
                      {review.role}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Rodapé da seção de reviews */}
          <div className="pt-8 border-t-2 border-dashed border-primary/10 text-center">
            <p className="text-primary font-black uppercase tracking-widest text-sm">
              Mais de <span className="text-accent text-lg">2.500 famílias</span> transformadas em todo o Brasil!
            </p>
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}
