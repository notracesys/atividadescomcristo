
"use client";

import { useState } from "react";
import { SectionWrapper } from "@/components/ui/section-wrapper";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Sparkles, Wand2, Loader2, Quote } from "lucide-react";
import { personalizedSpiritualSpark } from "@/ai/flows/personalized-spiritual-spark-flow";

export function PersonalizedSpark() {
  const [age, setAge] = useState<string>("5");
  const [virtue, setVirtue] = useState<string>("Gentileza");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<string | null>(null);

  async function handleGenerate() {
    setLoading(true);
    setResult(null);
    try {
      const response = await personalizedSpiritualSpark({
        childAge: parseInt(age),
        virtueToFocus: virtue
      });
      setResult(response.activityIdea);
    } catch (error) {
      console.error(error);
      setResult("Oops! Algo deu errado. Tente novamente.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <SectionWrapper className="bg-primary/5">
      <div className="max-w-4xl mx-auto">
        <div className="text-center space-y-4 mb-12">
          <div className="inline-flex items-center gap-2 bg-accent/10 text-accent px-4 py-2 rounded-full font-bold text-sm">
            <Wand2 className="w-4 h-4" />
            Ferramenta Inteligente
          </div>
          <h2 className="text-4xl font-headline font-bold">Gerador de Faísca Espiritual</h2>
          <p className="text-lg text-muted-foreground">
            Quer um gostinho do que tem no kit? Escolha a idade do seu filho e uma virtude, e nossa IA criará uma atividade rápida agora mesmo!
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
          <Card className="border-none shadow-xl bg-white rounded-3xl p-4">
            <CardHeader>
              <CardTitle>Personalizar Atividade</CardTitle>
              <CardDescription>Preencha os dados abaixo</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="age">Idade da Criança (3 a 12 anos)</Label>
                <Select value={age} onValueChange={setAge}>
                  <SelectTrigger id="age" className="rounded-xl h-12 border-primary/20">
                    <SelectValue placeholder="Selecione a idade" />
                  </SelectTrigger>
                  <SelectContent>
                    {[3,4,5,6,7,8,9,10,11,12].map(num => (
                      <SelectItem key={num} value={num.toString()}>{num} anos</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="virtue">Virtude para Focar</Label>
                <Select value={virtue} onValueChange={setVirtue}>
                  <SelectTrigger id="virtue" className="rounded-xl h-12 border-primary/20">
                    <SelectValue placeholder="Selecione uma virtude" />
                  </SelectTrigger>
                  <SelectContent>
                    {["Amor", "Gentileza", "Paciência", "Honestidade", "Coragem", "Gratidão", "Fé"].map(v => (
                      <SelectItem key={v} value={v}>{v}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <Button 
                onClick={handleGenerate} 
                disabled={loading}
                className="w-full bg-accent hover:bg-accent/90 text-white font-bold h-14 rounded-xl shadow-lg transition-all"
              >
                {loading ? (
                  <>
                    <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                    Gerando faísca...
                  </>
                ) : (
                  <>
                    <Sparkles className="w-5 h-5 mr-2" />
                    GERAR ATIVIDADE AGORA
                  </>
                )}
              </Button>
            </CardContent>
          </Card>

          <div className="h-full">
            {result ? (
              <div className="bg-white p-8 rounded-3xl shadow-xl border-2 border-primary h-full flex flex-col items-center justify-center text-center animate-in fade-in zoom-in duration-500">
                <div className="p-3 bg-primary/20 rounded-full mb-6">
                  <Quote className="w-8 h-8 text-accent fill-accent opacity-50" />
                </div>
                <h4 className="text-2xl font-bold mb-4">Sua Atividade Personalizada:</h4>
                <p className="text-xl text-foreground/80 leading-relaxed italic">
                  "{result}"
                </p>
                <div className="mt-8 p-4 bg-secondary rounded-2xl text-sm font-medium">
                  Isso é apenas 1% do que você encontrará no kit completo!
                </div>
              </div>
            ) : (
              <div className="bg-white/50 border-2 border-dashed border-primary/30 p-8 rounded-3xl h-full flex flex-col items-center justify-center text-center text-muted-foreground">
                <Sparkles className="w-12 h-12 mb-4 opacity-20" />
                <p className="text-lg">Preencha o formulário ao lado e clique em gerar para ver a mágica acontecer!</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}
