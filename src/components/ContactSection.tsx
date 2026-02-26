import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { Mail, Github, Linkedin, Send, Phone } from "lucide-react";

const socials = [
  { icon: Github, href: "https://github.com/vijaybhope07", label: "GitHub" },
  { icon: Linkedin, href: "https://linkedin.com/in/vijay-bhope-b2b113343", label: "LinkedIn" },
  { icon: Mail, href: "mailto:vijaybhope07@gmail.com", label: "Email" },
  { icon: Phone, href: "tel:+918767356325", label: "Phone" },
];

const ContactSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const [submitted, setSubmitted] = useState(false);

  return (
    <section id="contact" className="py-12 px-4">
      <div className="max-w-4xl mx-auto" ref={ref}>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="section-heading"
        >
          Get In <span className="neon-text">Touch</span>
        </motion.h2>

        <div className="grid md:grid-cols-2 gap-8">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.2 }}
          >
            <p className="text-muted-foreground mb-6 leading-relaxed">
              I'm always open to discussing new projects, creative ideas, or opportunities to be part of something great.
            </p>

            <div className="mb-6 space-y-3">
              <div className="flex items-center gap-3 text-muted-foreground">
                <Mail size={20} className="text-neon-cyan" />
                <a href="mailto:vijaybhope07@gmail.com" className="hover:text-foreground transition-colors">
                  vijaybhope07@gmail.com
                </a>
              </div>
              <div className="flex items-center gap-3 text-muted-foreground">
                <Phone size={20} className="text-neon-purple" />
                <a href="tel:+918767356325" className="hover:text-foreground transition-colors">
                  +91 8767356325
                </a>
              </div>
            </div>

            <div className="flex gap-3">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 rounded-xl border border-border text-muted-foreground hover:text-foreground hover:border-neon-purple/40 hover:neon-glow transition-all duration-300"
                  aria-label={s.label}
                >
                  <s.icon size={20} />
                </a>
              ))}
            </div>
          </motion.div>

          <motion.form
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.3 }}
            className="flex flex-col gap-4"
            onSubmit={(e) => {
              e.preventDefault();
              const formData = new FormData(e.currentTarget);
              const name = formData.get('name');
              const email = formData.get('email');
              const message = formData.get('message');
              
              const subject = `Portfolio Contact from ${name}`;
              const body = `Name: ${name}%0D%0AEmail: ${email}%0D%0A%0D%0AMessage:%0D%0A${message}`;
              
              window.open(`https://mail.google.com/mail/?view=cm&fs=1&to=vijaybhope07@gmail.com&su=${encodeURIComponent(subject)}&body=${body}`, '_blank');
              
              setSubmitted(true);
              setTimeout(() => setSubmitted(false), 3000);
            }}
          >
            <input className="glow-input" name="name" placeholder="Your Name" required />
            <input className="glow-input" name="email" type="email" placeholder="Your Email" required />
            <textarea className="glow-input min-h-[120px] resize-none" name="message" placeholder="Your Message" required />
            <button type="submit" className="gradient-btn-primary flex items-center justify-center gap-2">
              {submitted ? "Opening Gmail..." : <>Send Message <Send size={16} /></>}
            </button>
          </motion.form>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
