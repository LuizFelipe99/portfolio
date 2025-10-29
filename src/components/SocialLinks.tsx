import { Linkedin, Instagram, Github, Mail } from "lucide-react";

const SocialLinks = () => {
  const socials = [
    {
      icon: <Linkedin className="w-5 h-5" />,
      href: "https://www.linkedin.com/in/luiz-felipe-tomaz-6143031b2/",
      label: "LinkedIn",
      color: "hover:text-[#0A66C2]"
    },
    {
      icon: <Instagram className="w-5 h-5" />,
      href: "https://www.instagram.com/luiz_felipe_tomaz/",
      label: "Instagram",
      color: "hover:text-[#E4405F]"
    },
    {
      icon: <Github className="w-5 h-5" />,
      href: "https://github.com/LuizFelipe99",
      label: "GitHub",
      color: "hover:text-foreground"
    },
    {
      icon: <Mail className="w-5 h-5" />,
      href: "mailto:luizfelipetomaz30@gmail.com",
      label: "Email",
      color: "hover:text-primary"
    }
  ];

  return (
    <div className="fixed right-6 top-1/2 -translate-y-1/2 z-50 hidden lg:flex flex-col gap-3">
      <div className="flex flex-col gap-3 bg-card/80 backdrop-blur-lg border border-border rounded-2xl p-3 shadow-[var(--shadow-card)]">
        {socials.map((social, index) => (
          <a
            key={index}
            href={social.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={social.label}
            className={`w-11 h-11 flex items-center justify-center text-muted-foreground ${social.color} transition-all hover:scale-110 rounded-lg hover:bg-primary/10`}
          >
            {social.icon}
          </a>
        ))}
      </div>
    </div>
  );
};

export default SocialLinks;
