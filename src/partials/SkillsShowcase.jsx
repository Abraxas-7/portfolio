import LogoLoop from "../components/ui/LogoLoop/LogoLoop";
import { useGlobalContext } from "../context/GlobalContext";

export default function SkillsShowcase() {
  const { theme } = useGlobalContext();

  const fadeOutColor = theme === "light" ? "#ffffff" : "#0d0d0d";

  const languages = [
    { src: "../../public/logos/git.png", alt: "Git" },
    { src: "../../public/logos/git.png", alt: "Git" },
    { src: "../../public/logos/git.png", alt: "Git" },
    { src: "../../public/logos/git.png", alt: "Git" },
    { src: "../../public/logos/git.png", alt: "Git" },
  ];

  const frameworks = [
    { src: "../../public/logos/git.png", alt: "Git" },
    { src: "../../public/logos/git.png", alt: "Git" },
    { src: "../../public/logos/git.png", alt: "Git" },
    { src: "../../public/logos/git.png", alt: "Git" },
    { src: "../../public/logos/git.png", alt: "Git" },
  ];

  const tools = [
    { src: "../../public/logos/git.png", alt: "Git" },
    { src: "../../public/logos/git.png", alt: "Git" },
    { src: "../../public/logos/git.png", alt: "Git" },
    { src: "../../public/logos/git.png", alt: "Git" },
  ];

  return (
    <section className="space-y-10 py-16">
      {/* LINGUAGGI */}
      <div className="space-y-2">
        <LogoLoop
          logos={languages}
          speed={120}
          gap={28}
          logoHeight={40}
          pauseOnHover
          fadeOut
          fadeOutColor={fadeOutColor}
          scaleOnHover
        />
      </div>

      {/* FRAMEWORK */}
      <div className="space-y-2">
        <LogoLoop
          logos={frameworks}
          speed={-140}
          gap={30}
          logoHeight={40}
          pauseOnHover
          fadeOut
          fadeOutColor={fadeOutColor}
          scaleOnHover
        />
      </div>

      {/* TOOLS */}
      <div className="space-y-2">
        <LogoLoop
          logos={tools}
          speed={100}
          gap={30}
          logoHeight={38}
          pauseOnHover
          fadeOut
          fadeOutColor={fadeOutColor}
          scaleOnHover
        />
      </div>
    </section>
  );
}
