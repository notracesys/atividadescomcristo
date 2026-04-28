
import { Button } from "@/components/ui/button";
import { ShieldCheck, Star } from "lucide-react";
import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";

export function Hero() {
  const heroImg = PlaceHolderImages.find(img => img.id === 'hero-christ');

  return (
    <header className="relative min-h-[90vh] flex items-center overflow-hidden pt-12 pb-24 md:pt-20 md:pb-40 text-white">
      {/* Background Image Container */}
      <div className="absolute inset-0 z-0">
        <Image 
          src="/fundo.png" 
          alt="Background" 
          fill 
          priority
          className="object-cover"
        />
        {/* Overlay para contraste e legibilidade do texto */}
        <div className="absolute inset-0 bg-primary/40 backdrop-blur-[2px]" />
        
        {/* Transição suave para a cor areia do fundo da página - Ajustada para exatos 10% */}
        <div className="absolute inset-x-0 bottom-0 h-[10%] bg-gradient-to-t from-background via-background/50 to-transparent" />
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-2 gap-12 items-center relative z-10">
        <div className="space-y-6 text-center md:text-left">
          <div className="inline-flex items-center gap-2 bg-green-500/10 backdrop-blur-md px-4 py-2 rounded-full text-green-400 font-bold text-xs uppercase tracking-widest border border-green-500/20">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
            </span>
            Estamos Online
          </div>
          
          <div className="space-y-0">
            <div className="relative w-full max-w-[650px] mx-auto md:mx-0">
              <Image 
                src="/titulo.png" 
                alt="Transforme o futuro do seu filho com valores que realmente importam" 
                width={1000} 
                height={400}
                className="w-full h-auto drop-shadow-[0_4px_10px_rgba(0,0,0,0.3)]"
                priority
              />
            </div>
            
            <p className="text-xl md:text-2xl text-white drop-shadow-md max-w-lg leading-relaxed mx-auto md:mx-0 font-medium">
              Ensine fé, caráter e propósito de forma leve, divertida e sem esforço com o nosso kit exclusivo.
            </p>
          </div>
          
          <div className="flex flex-col items-center md:items-start gap-6 pt-4">
            <Button asChild size="lg" className="bg-accent hover:bg-accent/90 text-white font-black text-xl px-10 py-8 h-auto shadow-[0_10px_30px_-10px_rgba(34,197,94,0.5)] hover:scale-105 transition-all w-full md:w-auto rounded-full">
              <a href="https://pay.kirvano.com/b7947859-a5f3-4654-bd96-ae4632e6a52b">
                ADQUIRIR O KIT AGORA
              </a>
            </Button>
            
            <div className="flex items-center gap-3 text-white font-bold text-sm drop-shadow-sm">
              <div className="flex items-center gap-1">
                <ShieldCheck className="w-4 h-4 text-secondary" />
                Compra 100% segura
              </div>
              <span className="w-1 h-1 bg-white/50 rounded-full" />
              <span>Acesso imediato</span>
            </div>
          </div>
        </div>

        <div className="relative group perspective-1000 hidden md:block">
          <div className="absolute inset-0 bg-secondary rotate-3 rounded-[3rem] opacity-20 scale-105 transition-transform group-hover:rotate-6" />
          <div className="relative rounded-[3rem] overflow-hidden shadow-2xl border-8 border-white bg-white">
            {heroImg && (
              <Image 
                src={heroImg.imageUrl} 
                alt={heroImg.description} 
                width={1200} 
                height={800}
                className="object-cover w-full aspect-[4/3]"
                data-ai-hint={heroImg.imageHint}
              />
            )}
          </div>
          {/* Floaters */}
          <div className="absolute -top-6 -left-6 bg-secondary text-primary p-4 rounded-2xl shadow-lg animate-bounce">
            <Star className="w-8 h-8 fill-primary" />
          </div>
          <div className="absolute -bottom-6 -right-6 bg-white p-4 rounded-2xl shadow-lg animate-pulse">
            <div className="flex gap-1">
              {[1,2,3,4,5].map(i => <Star key={i} className="w-4 h-4 text-secondary fill-secondary" />)}
            </div>
            <p className="text-[10px] font-bold text-primary uppercase mt-1">Aprovado por Pais</p>
          </div>
        </div>
      </div>
    </header>
  );
}
