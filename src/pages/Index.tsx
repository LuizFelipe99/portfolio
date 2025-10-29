import Hero from "@/components/Hero";
import About from "@/components/About";
import Projects from "@/components/Projects";
import Contact from "@/components/Contact";
import SocialLinks from "@/components/SocialLinks";

const Index = () => {
  return (
    <div className="min-h-screen">
      <SocialLinks />
      <Hero />
      <About />
      <Projects />
      <Contact />
      
      <footer className="py-8 text-center text-muted-foreground border-t border-border">
        <p>&copy; 2025 Luiz Felipe. Todos os direitos reservados.</p>
      </footer>
    </div>
  );
};

export default Index;
