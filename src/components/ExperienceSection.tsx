import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const experiences = [
  {
    role: "Web Application Development Intern",
    company: "Codec Technologies Pvt Ltd",
    period: "Dec 2025 – Feb 2026",
  },
  {
    role: "Mobile Application Development Intern",
    company: "Microdynamic Software Pvt Ltd",
    period: "June 2023 – Aug 2023",
  },
];

const ExperienceSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="experience" className="py-24 px-4">
      <div className="max-w-4xl mx-auto" ref={ref}>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="section-heading"
        >
          Work <span className="neon-text">Experience</span>
        </motion.h2>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-border" />

          {experiences.map((exp, i) => (
            <motion.div
              key={exp.role}
              initial={{ opacity: 0, x: i % 2 === 0 ? -40 : 40 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: 0.2 + i * 0.2 }}
              className={`relative flex mb-10 ${
                i % 2 === 0 ? "md:justify-start" : "md:justify-end"
              }`}
            >
              {/* Dot */}
              <div className="absolute left-4 md:left-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-neon-purple neon-glow z-10 top-6" />

              <div className={`ml-10 md:ml-0 md:w-5/12 glass-card-hover p-6 ${i % 2 === 0 ? "md:mr-auto md:pr-8" : "md:ml-auto md:pl-8"}`}>
                <span className="text-xs text-neon-cyan font-medium">{exp.period}</span>
                <h3 className="text-lg font-display font-bold text-foreground mt-1">{exp.role}</h3>
                <p className="text-muted-foreground text-sm mt-1">{exp.company}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;
