import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { ExternalLink, Github, Star } from "lucide-react";

interface Project {
  title: string;
  description: string;
  tech: string[];
  featured?: boolean;
  github?: string;
  live?: string;
}

const projects: Project[] = [
  {
    title: "AI-Based Question Paper Generator",
    description: "Web app that generates question papers using AI based on subject, difficulty and marks distribution. Includes secure admin panel.",
    tech: ["Python", "Flask", "OpenAI API", "MySQL", "HTML/CSS"],
    github: "https://github.com/vijaybhope07",
  },
  {
    title: "RoomBridge – Smart Roommate Matching",
    description: "AI-based compatibility scoring system with real-time chat and location-based filtering for roommate discovery.",
    tech: ["React 18", "TypeScript", "Firebase", "Tailwind CSS", "Gemini AI"],
    featured: true,
    github: "https://github.com/vijaybhope07",
  },
  {
    title: "Real Estate Management System",
    description: "Full-stack property management system with authentication and CRUD operations.",
    tech: ["HTML", "CSS", "JavaScript", "Bootstrap", "PHP", "MySQL"],
    github: "https://github.com/vijaybhope07",
  },
];

const ProjectsSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="projects" className="py-12 px-4">
      <div className="max-w-5xl mx-auto" ref={ref}>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="section-heading"
        >
          Featured <span className="neon-text">Projects</span>
        </motion.h2>

        <div className="grid gap-6">
          {projects.map((p, i) => (
            <motion.div
              key={p.title}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.15 * i }}
              className={`glass-card-hover p-6 md:p-8 cursor-pointer ${
                p.featured ? "border-neon-purple/30 neon-glow" : ""
              }`}
              onClick={() => p.github && window.open(p.github, "_blank")}
            >
              <div className="flex items-start justify-between mb-3">
                <div>
                  {p.featured && (
                    <span className="inline-flex items-center gap-1 text-xs text-neon-cyan font-medium mb-2">
                      <Star size={12} fill="currentColor" /> Featured Project
                    </span>
                  )}
                  <h3 className="text-xl md:text-2xl font-display font-bold text-foreground">
                    {p.title}
                  </h3>
                </div>
                <div className="flex gap-2 shrink-0">
                  {p.github && (
                    <a
                      href={p.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="p-2 rounded-lg border border-border text-muted-foreground hover:text-foreground hover:border-neon-purple/40 transition-all"
                    >
                      <Github size={18} />
                    </a>
                  )}
                  {p.live && (
                    <a
                      href={p.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="p-2 rounded-lg border border-border text-muted-foreground hover:text-foreground hover:border-neon-cyan/40 transition-all"
                    >
                      <ExternalLink size={18} />
                    </a>
                  )}
                </div>
              </div>

              <p className="text-muted-foreground mb-4 leading-relaxed">{p.description}</p>

              <div className="flex flex-wrap gap-2">
                {p.tech.map((t) => (
                  <span
                    key={t}
                    className="text-xs px-3 py-1 rounded-full bg-muted text-muted-foreground border border-border"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
