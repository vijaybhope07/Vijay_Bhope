import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { Rocket, Briefcase, Building } from "lucide-react";

const stats = [
  { icon: Rocket, value: 3, suffix: "+", label: "Major Projects" },
  { icon: Briefcase, value: 2, suffix: "", label: "Internships" },
  { icon: Building, value: 1, suffix: "", label: "Startup Founded" },
];

const Counter = ({ target, suffix }: { target: number; suffix: string }) => {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const duration = 1500;
    const step = duration / target;
    const timer = setInterval(() => {
      start++;
      setCount(start);
      if (start >= target) clearInterval(timer);
    }, step);
    return () => clearInterval(timer);
  }, [inView, target]);

  return <span ref={ref}>{count}{suffix}</span>;
};

const AboutSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" className="py-24 px-4">
      <div className="max-w-5xl mx-auto" ref={ref}>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="section-heading"
        >
          About <span className="neon-text">Me</span>
        </motion.h2>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.2 }}
          className="glass-card p-8 mb-12 max-w-3xl mx-auto"
        >
          <p className="text-muted-foreground leading-relaxed">
            IT student with hands-on experience in Full Stack Development — HTML, CSS, JavaScript, React, PHP, and MySQL — along with a passion for building AI-powered applications. Founder of <span className="text-neon-cyan font-medium">HackMates</span>, leading internship programs in Web Development, Android, and Cloud Computing.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-3xl mx-auto">
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.3 + i * 0.15 }}
              className="glass-card-hover p-6 text-center"
            >
              <s.icon className="mx-auto mb-3 text-neon-purple" size={28} />
              <div className="text-3xl font-bold font-display text-foreground mb-1">
                <Counter target={s.value} suffix={s.suffix} />
              </div>
              <p className="text-sm text-muted-foreground">{s.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
