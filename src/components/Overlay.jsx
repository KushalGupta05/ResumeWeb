import { motion } from 'framer-motion';

const Section = ({ children, className = "" }) => (
  <section className={`h-screen w-full flex flex-col justify-center px-8 md:px-24 pointer-events-none ${className}`}>
    <div className="pointer-events-auto">
      {children}
    </div>
  </section>
);

export default function Overlay() {
  return (
    <div className="w-full text-text">
      {/* Hero Section */}
      <Section className="items-center text-center">
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="font-mono text-xs tracking-[8px] text-accent font-semibold mb-6 uppercase"
        >
          Data Analyst · ML Engineer
        </motion.p>
        <motion.h1 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.5, delay: 0.2, ease: "easeOut" }}
          className="font-display text-6xl md:text-8xl font-black tracking-tighter leading-[0.85] mb-6 drop-shadow-xl"
        >
          EXPLORE THE<br />
          <span className="bg-gradient-to-br from-accent to-accentTeal bg-clip-text text-transparent">
            DATA ECOSYSTEM
          </span>
        </motion.h1>
        <motion.p 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.8 }}
          className="text-textSec text-lg tracking-[5px] font-light uppercase"
        >
          Kushal Gupta
        </motion.p>
      </Section>

      {/* About Section */}
      <Section className="items-start max-w-4xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, x: -50, filter: 'blur(10px)' }}
          whileInView={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
          transition={{ duration: 1.2 }}
          className="glass-panel p-10 md:p-14 border-white/40 bg-white/30 backdrop-blur-2xl"
        >
          <p className="font-mono text-xs tracking-[4px] text-accent font-bold mb-4">THE ARCHITECT</p>
          <h2 className="font-display text-5xl font-bold mb-6 tracking-tight">Sculpting Raw Data.</h2>
          <div className="space-y-4 text-textSec leading-relaxed text-xl font-light">
            <p>
              I am deeply passionate about <strong>machine learning, constraint optimization, and data analytics</strong>. My flagship project is a production-grade constraint optimization system awarded a <strong>Government of India Copyright Certificate</strong>.
            </p>
            <p>
              Currently navigating the digital frontier at G.H. Raisoni College of Engineering, Nagpur, seeking opportunities where algorithmic thinking resolves real-world chaos.
            </p>
          </div>
        </motion.div>
      </Section>

      {/* Project 1 */}
      <Section className="items-end max-w-6xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, x: 50, filter: 'blur(10px)' }}
          whileInView={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
          transition={{ duration: 1.2 }}
          className="glass-panel p-10 md:p-12 max-w-2xl border-white/40 bg-white/30 backdrop-blur-2xl"
        >
          <span className="inline-block px-4 py-1.5 bg-accent/10 text-accent font-mono text-xs font-bold tracking-widest rounded-full mb-6">
            © COPYRIGHT CERTIFIED
          </span>
          <h3 className="font-display text-4xl font-bold mb-4 leading-tight">NEP-2020 Timetable Generator</h3>
          <p className="text-textSec text-lg leading-relaxed mb-8 font-light">
            A production-grade constraint optimization system generating conflict-free academic timetables fully compliant with India's NEP-2020 guidelines. Models faculty workload and room capacities as hard mathematical constraints.
          </p>
          <div className="flex gap-3 flex-wrap">
            {['Python', 'CP-SAT', 'OR-Tools'].map(tech => (
              <span key={tech} className="px-5 py-2 bg-white/60 shadow-sm border border-black/5 rounded-full font-mono text-xs font-semibold text-textSec">
                {tech}
              </span>
            ))}
          </div>
        </motion.div>
      </Section>

      {/* Project 2 */}
      <Section className="items-start max-w-6xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, x: -50, filter: 'blur(10px)' }}
          whileInView={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
          transition={{ duration: 1.2 }}
          className="glass-panel p-10 md:p-12 max-w-2xl border-white/40 bg-white/30 backdrop-blur-2xl"
        >
          <span className="inline-block px-4 py-1.5 bg-accentTeal/10 text-accentTeal font-mono text-xs font-bold tracking-widest rounded-full mb-6">
            DATA ANALYTICS
          </span>
          <h3 className="font-display text-4xl font-bold mb-4 leading-tight">Customer Segmentation Engine</h3>
          <p className="text-textSec text-lg leading-relaxed mb-8 font-light">
            End-to-end ML pipeline applying K-Means clustering on vast consumer datasets to identify distinct market segments, delivering actionable marketing insights via silhouette scores and high-dimensional visualization.
          </p>
          <div className="flex gap-3 flex-wrap">
            {['Pandas', 'Scikit-learn', 'K-Means'].map(tech => (
              <span key={tech} className="px-5 py-2 bg-white/60 shadow-sm border border-black/5 rounded-full font-mono text-xs font-semibold text-textSec">
                {tech}
              </span>
            ))}
          </div>
        </motion.div>
      </Section>

      {/* Contact Section */}
      <Section className="items-center text-center">
        <motion.h2 
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2 }}
          className="font-display text-6xl md:text-8xl font-black mb-12 tracking-tighter"
        >
          INITIATE<br />CONTACT
        </motion.h2>
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="flex flex-wrap gap-6 justify-center"
        >
          <a href="mailto:kushal.gupta120805@gmail.com" className="px-10 py-5 rounded-full font-bold text-sm tracking-widest uppercase border border-black/10 bg-white/50 backdrop-blur-xl hover:bg-text hover:text-white transition-all duration-500 transform hover:-translate-y-2 shadow-lg">
            Transmit Email
          </a>
          <a href="https://linkedin.com/in/kushal-gupta-4b4696279" target="_blank" rel="noreferrer" className="px-10 py-5 rounded-full font-bold text-sm tracking-widest uppercase border border-black/10 bg-white/50 backdrop-blur-xl hover:bg-text hover:text-white transition-all duration-500 transform hover:-translate-y-2 shadow-lg">
            LinkedIn Data
          </a>
          <a href="https://github.com/KushalGupta05" target="_blank" rel="noreferrer" className="px-10 py-5 rounded-full font-bold text-sm tracking-widest uppercase border border-black/10 bg-white/50 backdrop-blur-xl hover:bg-text hover:text-white transition-all duration-500 transform hover:-translate-y-2 shadow-lg">
            Access GitHub
          </a>
        </motion.div>
        <p className="mt-32 text-xs font-mono tracking-widest text-textSec/50 uppercase">© 2026 Kushal Gupta. End of transmission.</p>
      </Section>
    </div>
  );
}
