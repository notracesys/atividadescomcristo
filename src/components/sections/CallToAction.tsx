
import { SectionWrapper } from "@/components/ui/section-wrapper";
import { Button } from "@/components/ui/button";
import { Lock, ShieldCheck, Mail, Zap, Star } from "lucide-react";

export function CallToAction() {
  return (
    <SectionWrapper className="bg-primary">
      <div className="text-center space-y-12 max-w-4xl mx-auto">
        <div className="space-y-4">
          <div className="flex justify-center gap-1 mb-6">
            {[1,2,3,4,5].map(i => <Star key={i} className="w-8 h-8 text-accent fill-accent" />)}
          </div>
          <h2 className="text-5xl md:text-7xl font-headline font-bold text-foreground">
            Sua jornada começa agora!
          </h2>
          <p className="text-2xl text-foreground/80 font-medium">
            Aproveite nossa oferta especial de lançamento por tempo limitado.
          </p>
        </div>

        <div className="bg-white rounded-[3rem] p-8 md:p-16 shadow-2xl relative overflow-hidden group">
          <div className="absolute top-0 left-0 w-full h-4 bg-accent" />
          
          <div className="space-y-8 relative z-10">
            <div className="space-y-2">
              <span className="text-muted-foreground line-through text-2xl">De R$ 197,00</span>
              <div className="flex items-center justify-center gap-2">
                <span className="text-2xl font-bold">Por apenas </span>
                <span className="text-6xl md:text-8xl font-black text-accent">R$ 47</span>
                <span className="text-2xl font-bold">,90</span>
              </div>
              <p className="text-sm font-bold text-accent uppercase tracking-widest">Pagamento único • Acesso Vitalício</p>
            </div>

            <Button size="lg" className="w-full bg-accent hover:bg-accent/90 text-white font-bold text-2xl px-8 py-10 h-auto rounded-3xl shadow-xl hover:scale-105 transition-all">
              SIM! QUERO MEU KIT AGORA
            </Button>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-8 border-t border-muted">
              <div className="flex flex-col items-center gap-2">
                <div className="p-3 bg-green-100 rounded-full">
                  <Lock className="w-6 h-6 text-green-600" />
                </div>
                <span className="text-xs font-bold uppercase">Compra Segura</span>
              </div>
              <div className="flex flex-col items-center gap-2">
                <div className="p-3 bg-blue-100 rounded-full">
                  <Zap className="w-6 h-6 text-blue-600" />
                </div>
                <span className="text-xs font-bold uppercase">Acesso Imediato</span>
              </div>
              <div className="flex flex-col items-center gap-2">
                <div className="p-3 bg-purple-100 rounded-full">
                  <ShieldCheck className="w-6 h-6 text-purple-600" />
                </div>
                <span className="text-xs font-bold uppercase">Garantia 7 Dias</span>
              </div>
            </div>
          </div>
        </div>

        <p className="text-foreground/60 text-sm">
          Acesso imediato via e-mail após a confirmação do pagamento. <br />
          Dúvidas? Entre em contato: suporte@cristoparacriancas.com
        </p>
      </div>
    </SectionWrapper>
  );
}
