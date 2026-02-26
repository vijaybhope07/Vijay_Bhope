import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Trophy, Award, Smartphone, Medal } from "lucide-react";

const achievements = [
  { icon: Trophy, label: "Participation in Techathon 3.0" },
  { icon: Award, label: "Web Development Internship – Codec Technologies" },
  { icon: Smartphone, label: "Android App Development – Microdynamic" },
  { icon: Medal, label: "Runner Up – Olympiad 2017" },
];

const AchievementsSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="py-24 px-4">
      <div className="max-w-5xl mx-auto" ref={ref}>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="section-heading"
        >
          <span className="neon-text">Achievements</span>
        </motion.h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-3xl mx-auto">
          {achievements.map((a, i) => (
            <motion.div
              key={a.label}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.1 * i }}
              className="glass-card-hover p-5 flex items-center gap-4"
            >
              <div className="p-2 rounded-lg bg-neon-purple/10">
                <a.icon className="text-neon-purple" size={22} />
              </div>
              <span className="text-sm text-foreground">{a.label}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AchievementsSection;
