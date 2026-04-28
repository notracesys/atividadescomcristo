
import { SectionWrapper } from "@/components/ui/section-wrapper";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import Image from "next/image";
import { BadgeCheck, Download, Lock } from "lucide-react";

export function MockupSection() {
  const mockupImg = PlaceHolderImages.find(img => img.id === 'kit-mockup');

  return (
    <SectionWrapper className="bg-background overflow-hidden">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
        <div className="relative order-2 md:order-1">
          <div className="absolute inset-0 bg-primary/5 rounded-full blur-3xl" />
          <div className="relative rotate-[-3deg] hover:rotate-0 transition-transform duration-500">
             {mockupImg && (
              <Image 
                src={mockupImg.imageUrl} 
                alt={mockupImg.description} 
                width={800} 
                height={600}
                className="rounded-[3rem] shadow-2xl border-4 border-white bg-white"
                data-ai-hint={mockupImg.imageHint}
              />
            )}
            {/* Decors */}
            <div className="absolute -top-10 -right-10 bg-secondary p-6 rounded-3xl shadow-xl animate-pulse">
               <span className="block text-3xl font-black text-primary">Digital</span>
               <span className="text-xs font-bold uppercase tracking-widest text-primary/60">Acesso Imediato</span>
            </div>
          </div>
        </div>

        <div className="space-y-10 order-1 md:order-2">
          <h2 className="text-4xl font-black text-primary">Prova de Segurança</h2>
          <div className="space-y-6">
            <div className="flex gap-4 items-start">
              <div className="p-3 bg-green-100 rounded-2xl">
                <Lock className="w-6 h-6 text-green-600" />
              </div>
              <div>
                <p className="text-xl font-bold">Compra 100% segura</p>
                <p className="text-muted-foreground">Processado por plataforma criptografada.</p>
              </div>
            </div>
            <div className="flex gap-4 items-start">
              <div className="p-3 bg-blue-100 rounded-2xl">
                <Download className="w-6 h-6 text-blue-600" />
              </div>
              <div>
                <p className="text-xl font-bold">Produto Digital</p>
                <p className="text-muted-foreground">Nada de frete, receba direto no seu e-mail.</p>
              </div>
            </div>
            <div className="flex gap-4 items-start">
              <div className="p-3 bg-yellow-100 rounded-2xl">
                <BadgeCheck className="w-6 h-6 text-yellow-600" />
              </div>
              <div>
                <p className="text-xl font-bold">Garantia de 7 dias</p>
                <p className="text-muted-foreground">Risco zero. Satisfação ou seu dinheiro de volta.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}
