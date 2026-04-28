import { Hero } from "@/components/sections/Hero";
import { PainSection } from "@/components/sections/PainSection";
import { SolutionSection } from "@/components/sections/SolutionSection";
import { ReviewsSection } from "@/components/sections/ReviewsSection";

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <Hero />
      <PainSection />
      <SolutionSection />
      <ReviewsSection />
      
      <footer className="py-12 bg-primary text-white text-center text-sm">
        <div className="max-w-7xl mx-auto px-6">
          <p>© {new Date().getFullYear()} Kit de Atividades com Cristo. Todos os direitos reservados.</p>
        </div>
      </footer>
    </main>
  );
}
