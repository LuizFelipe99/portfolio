import { ExternalLink, Github } from "lucide-react";
import { Button } from "@/components/ui/button";

const Projects = () => {
  const projects = [
    {
      title: "Edusense - LXP ( Atuando )",
      description: "Plataforma de Gestão de Habilidades",
      image: "https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=800&q=80",
      tags: ["Angular JS", "Java Script", "SQL", "Integrações"],
      github: "#",
      live: "https://www.edusense.com.br/"
    },
    {
      title: "Gerenciamento de pedidos - Lanchonetes",
      description: "Plataforma completa de e-commerce com carrinho, pagamentos e área administrativa.",
      image: "https://images.unsplash.com/photo-1557821552-17105176677c?w=800&q=80",
      tags: ["Angular Framework", "Typescript", "SQL", "PHP"],
      github: "https://github.com/LuizFelipe99/lanchonete",
      live: "#"
    },
    {
      title: "Gerenciamento de alunos - Academia",
      description: "Dashboard interativo com gráficos em tempo real e visualização de dados complexos.",
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80",
      tags: ["HTML", "CSS", "JS", "PHP"],
      github: "https://github.com/LuizFelipe99/academia-web",
      live: "#"
    },
    {
      title: "Aplicativo para auxílio à alunos - Academia",
      description: "Aplicativo para gerenciamento de tarefas com sincronização em nuvem.",
      image: "https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?w=800&q=80",
      tags: ["React Native", "SQL", "PHP"],
      github: "https://github.com/LuizFelipe99/gym_app",
      live: "#"
    },

    // {
    //   title: "Sistema de Blog",
    //   description: "CMS completo para blogs com editor rico e SEO otimizado.",
    //   image: "https://images.unsplash.com/photo-1499750310107-5fef28a66643?w=800&q=80",
    //   tags: ["Next.js", "Markdown", "Tailwind"],
    //   github: "#",
    //   live: "#"
    // },
    // {
    //   title: "API RESTful",
    //   description: "API robusta com autenticação JWT e documentação completa.",
    //   image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800&q=80",
    //   tags: ["Node.js", "Express", "PostgreSQL"],
    //   github: "#",
    //   live: "#"
    // }
  ];

  return (
    <section id="projects" className="min-h-screen py-20 px-6">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-4">
          Meus <span className="gradient-text">Projetos</span>
        </h2>
        <p className="text-center text-muted-foreground mb-16 max-w-2xl mx-auto">
          Alguns dos projetos que desenvolvi com paixão e dedicação
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className="bg-card rounded-2xl overflow-hidden shadow-[var(--shadow-card)] border border-border hover:border-primary/50 transition-all hover:translate-y-[-8px] group"
            >
              <div className="relative overflow-hidden h-48">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-card to-transparent" />
              </div>

              <div className="p-6">
                <h3 className="text-xl font-bold mb-3">{project.title}</h3>
                <p className="text-muted-foreground mb-4 text-sm">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 bg-primary/10 border border-primary/30 rounded-md text-xs"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="flex gap-3">
                  <Button
                    size="sm"
                    variant="outline"
                    className="flex-1 border-primary/50 hover:bg-primary/10"
                    asChild
                  >
                    <a href={project.github} target="_blank" rel="noopener noreferrer">
                      <Github className="w-4 h-4 mr-2" />
                      Código
                    </a>
                  </Button>
                  <Button
                    size="sm"
                    className="flex-1 bg-primary hover:bg-primary/90"
                    asChild
                  >
                    <a href={project.live} target="_blank" rel="noopener noreferrer">
                      <ExternalLink className="w-4 h-4 mr-2" />
                      Ver Projeto
                    </a>
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
