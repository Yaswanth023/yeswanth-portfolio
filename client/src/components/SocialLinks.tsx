import { SiGithub, SiLinkedin, SiGmail } from "react-icons/si";

export function SocialLinks() {
  const socials = [
    { 
      icon: SiGithub, 
      href: "https://github.com", 
      label: "GitHub" 
    },
    { 
      icon: SiLinkedin, 
      href: "https://www.linkedin.com/in/yeswanth-sivarathri-63b019393/", 
      label: "LinkedIn" 
    },
    { 
      icon: SiGmail, 
      href: "mailto:yaswanthsivarathri8@gmail.com", 
      label: "Email" 
    }
  ];

  return (
    <div className="flex gap-4">
      {socials.map((social) => (
        <a
          key={social.label}
          href={social.href}
          target="_blank"
          rel="noopener noreferrer"
          className="p-3 rounded-full bg-muted/50 text-muted-foreground hover:bg-primary hover:text-white transition-all duration-300 hover:-translate-y-1"
          aria-label={social.label}
        >
          <social.icon className="w-5 h-5" />
        </a>
      ))}
    </div>
  );
}
