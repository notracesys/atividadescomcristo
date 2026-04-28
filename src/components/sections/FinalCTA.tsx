
import { SectionWrapper } from "@/components/ui/section-wrapper";
import { Button } from "@/components/ui/button";
import { Star, ArrowRight, ShieldCheck } from "lucide-react";

export function FinalCTA() {
  return (
    <SectionWrapper className="bg-primary pb-32">
      <div className="max-w-4xl mx-auto text-center space-y-12">
        <div className="space-y-6">
          <h2 className="text-4xl md:text-7xl font-black text-white leading-tight">
            Invista hoje no que realmente importa: <span className="text-secondary underline decoration-8 underline-offset-8">o futuro do seu filho</span>
          </h2>
          <p className="text-2xl text-white/80 font-medium">
            Não deixe para depois a educação espiritual de quem você mais ama.
          </p>
        </div>

        <div className="bg-white rounded-[3.5rem] p-10 md:p-20 shadow-[0_30px_60px_-15px_rgba(0,0,0,0.3)] relative overflow-hidden group">
          <div className="absolute top-0 left-0 w-full h-4 bg-secondary" />
          
          <div className="space-y-10 relative z-10">
            <div className="space-y-2">
              <div className="flex items-center justify-center gap-2">
                <span className="text-2xl font-bold text-primary/40 line-through">De R$ 197,00</span>
              </div>
              <div className="flex items-center justify-center gap-2">
                <span className="text-3xl font-bold text-primary">Por apenas </span>
                <span className="text-7xl md:text-9xl font-black text-accent">R$ 47</span>
                <span className="text-3xl font-bold text-primary">,90</span>
              </div>
              <p className="text-sm font-black text-accent uppercase tracking-[0.2em] bg-accent/10 py-2 inline-block px-6 rounded-full">
                OFERTA DE LANÇAMENTO
              </p>
            </div>

            <Button size="lg" className="w-full bg-accent hover:bg-accent/90 text-white font-black text-2xl px-8 py-10 h-auto rounded-[2rem] shadow-2xl hover:scale-105 transition-all group/btn">
              QUERO COMEÇAR AGORA
              <ArrowRight className="w-8 h-8 group-hover/btn:translate-x-2 transition-transform" />
            </Button>

            <div className="flex flex-wrap justify-center gap-8 pt-10 border-t border-muted">
               <div className="flex items-center gap-2 text-sm font-bold text-primary/60">
                 <ShieldCheck className="w-5 h-5 text-accent" />
                 PAGAMENTO ÚNICO
               </div>
               <div className="flex items-center gap-2 text-sm font-bold text-primary/60">
                 <ShieldCheck className="w-5 h-5 text-accent" />
                 ACESSO VITALÍCIO
               </div>
            </div>
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}
