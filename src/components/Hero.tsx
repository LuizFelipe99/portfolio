import { ArrowRight, Code2, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";

const Hero = () => {
  return (
    <section id="home" className="min-h-screen flex items-center relative overflow-hidden px-6 py-20">
      {/* Grid pattern background */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.03)_1px,transparent_1px)] bg-[size:72px_72px]" />
      
      {/* Glowing orbs */}
      <div className="absolute top-1/3 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-[120px] animate-float" />
      <div className="absolute bottom-1/3 right-1/4 w-96 h-96 bg-accent/20 rounded-full blur-[120px] animate-float" style={{ animationDelay: '2s' }} />

      <div className="max-w-7xl mx-auto w-full grid lg:grid-cols-2 gap-12 items-center relative z-10">
        <div className="space-y-8 animate-slide-in">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 border border-primary/20 rounded-full text-sm">
            <Sparkles className="w-4 h-4 text-primary" />
            <span>Disponível para novos projetos</span>
          </div>
          
          <div className="space-y-4">
            <h1 className="text-6xl md:text-7xl font-bold leading-tight">
              Criando
              <br />
              <span className="gradient-text">experiências</span>
              <br />
              digitais
            </h1>
            <p className="text-xl text-muted-foreground max-w-lg">
              Desenvolvedor Full Stack especializado em criar soluções web modernas 
              e interfaces que encantam usuários.
            </p>
          </div>
          
          <div className="flex gap-4 flex-wrap">
            <Button 
              size="lg" 
              className="bg-primary hover:bg-primary/90 glow group"
              onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
            >
              Ver Trabalhos
              <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button 
              size="lg" 
              variant="outline"
              className="border-border hover:bg-card"
              onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
            >
              <Code2 className="mr-2 w-4 h-4" />
              Vamos Conversar
            </Button>
          </div>

          <div className="flex gap-8 pt-8">
            <div>
              <div className="text-3xl font-bold text-primary">5+</div>
              <div className="text-sm text-muted-foreground">Anos de Experiência</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-primary">5+</div>
              <div className="text-sm text-muted-foreground">Projetos Completos</div>
            </div>
            {/* <div>
              <div className="text-3xl font-bold text-primary">30+</div>
              <div className="text-sm text-muted-foreground">Clientes Satisfeitos</div>
            </div> */}
          </div>
        </div>

        <div className="relative lg:h-[600px] animate-fade-in" style={{ animationDelay: '0.2s' }}>
          <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-transparent to-accent/20 rounded-3xl" />
          <div className="absolute inset-4 bg-card border border-border rounded-3xl backdrop-blur-sm flex items-center justify-center">
            <div className="text-center space-y-4 p-8">
              <Code2 className="w-24 h-24 mx-auto text-primary animate-float" />
              <p className="text-muted-foreground">
                Transformando ideias em código
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
