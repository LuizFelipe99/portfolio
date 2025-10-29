import { Briefcase, GraduationCap, Award } from "lucide-react";

const About = () => {
  const timeline = [
    {
      icon: <GraduationCap className="w-5 h-5" />,
      year: "2015",
      title: "Início da Jornada",
      description: "Comecei meus estudos em desenvolvimento web e design"
    },
    {
      icon: <Briefcase className="w-5 h-5" />,
      year: "2022",
      title: "Primeiro Emprego Tech",
      description: "Entrei para uma startup como desenvolvedor júnior"
    },
    {
      icon: <Award className="w-5 h-5" />,
      year: "2025",
      title: "Desenvolvedor Sênior",
      description: "Liderando projetos e mentorando desenvolvedores"
    }
  ];

  const skills = [
    { name: "React & Next.js", level: 95 },
    { name: "TypeScript", level: 90 },
    { name: "Node.js", level: 85 },
    { name: "UI/UX Design", level: 85 },
    { name: "DevOps & Cloud", level: 65 },
    { name: "Angular JS", level: 95 },
    { name: "Angular Framework", level: 95 },
    { name: "PHP", level: 98 },
  ];

  return (
    <section id="about" className="py-32 px-6 relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(34,197,94,0.1),transparent_50%)]" />
      
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-6xl font-bold mb-4">
            Sobre <span className="gradient-text">Mim</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Desenvolvedor apaixonado por criar soluções que fazem diferença
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 mb-20">
          {/* Left column - Story */}
          <div className="space-y-6 animate-slide-in">
            <p className="text-lg text-muted-foreground leading-relaxed">
              Olá! Sou Luiz Felipe, um desenvolvedor full stack com mais de 5 anos de experiência 
              criando aplicações web modernas e escaláveis. Minha jornada na tecnologia 
              começou com uma curiosidade simples sobre como as coisas funcionam na internet.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Hoje, trabalho com algumas das tecnologias mais modernas do mercado, 
              ajudando empresas a transformar suas ideias em produtos digitais de sucesso. 
              Meu foco está em escrever código limpo, performático e manutenível.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Além do código, sou apaixonado por compartilhar conhecimento, contribuir 
              com a comunidade open source e estar sempre aprendendo novas tecnologias 
              e práticas de desenvolvimento.
            </p>

            {/* Timeline */}
            <div className="pt-8 space-y-6">
              {timeline.map((item, index) => (
                <div key={index} className="flex gap-4 group">
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 bg-primary/10 border border-primary/30 rounded-full flex items-center justify-center text-primary group-hover:bg-primary/20 transition-colors">
                      {item.icon}
                    </div>
                  </div>
                  <div className="pt-1">
                    <div className="text-sm text-primary font-semibold">{item.year}</div>
                    <div className="font-semibold mt-1">{item.title}</div>
                    <div className="text-sm text-muted-foreground mt-1">{item.description}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right column - Skills */}
          <div className="space-y-8 animate-fade-in" style={{ animationDelay: '0.2s' }}>
            <div className="bg-card border border-border rounded-2xl p-8 shadow-[var(--shadow-card)]">
              <h3 className="text-2xl font-bold mb-6">Minhas Skills</h3>
              <div className="space-y-6">
                {skills.map((skill, index) => (
                  <div key={index}>
                    <div className="flex justify-between mb-2">
                      <span className="font-medium">{skill.name}</span>
                      <span className="text-sm text-muted-foreground">{skill.level}%</span>
                    </div>
                    <div className="h-2 bg-muted rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-gradient-to-r from-primary to-accent rounded-full transition-all duration-1000"
                        style={{ width: `${skill.level}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-card border border-border rounded-2xl p-8 shadow-[var(--shadow-card)]">
              <h3 className="text-2xl font-bold mb-6">Ferramentas</h3>
              <div className="grid grid-cols-2 gap-4">
                {['VS Code', 'Git & GitHub', 'Figma', 'Docker', 'SQL', 'Vercel', 'Postman', 'XAMPP'].map((tool) => (
                  <div 
                    key={tool}
                    className="flex items-center gap-2 px-4 py-3 bg-background border border-border rounded-lg hover:border-primary/50 transition-colors"
                  >
                    <div className="w-2 h-2 bg-primary rounded-full" />
                    <span className="text-sm">{tool}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
