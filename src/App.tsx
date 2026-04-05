import { useState, useEffect } from 'react';
import { motion, useScroll, useSpring } from 'motion/react';
import { 
  Github, 
  Instagram, 
  Mail, 
  MessageCircle, 
  Trophy, 
  ExternalLink, 
  Code2, 
  User, 
  Briefcase, 
  Cpu, 
  Layers, 
  Send,
  Menu,
  X
} from 'lucide-react';

interface PortfolioData {
  personalInfo: {
    name: string;
    tagline: string;
    email: string;
    instagram: string;
    whatsapp: string;
    github: string;
    profileImage: string;
    bio: string;
  };
  achievements: Array<{
    title: string;
    category: string;
    year: string;
    image: string;
    description: string;
  }>;
  skills: Array<{ name: string; level: string }>;
  portfolio: Array<{
    title: string;
    description: string;
    tags: string[];
    link: string;
  }>;
}

export default function App() {
  const [data, setData] = useState<PortfolioData | null>(null);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  useEffect(() => {
    fetch('/api/data')
      .then(res => res.json())
      .then(setData)
      .catch(err => console.error("Error fetching data:", err));
  }, []);

  if (!data) return (
    <div className="h-screen w-full flex items-center justify-center bg-dark">
      <motion.div 
        animate={{ rotate: 360 }}
        transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
        className="w-12 h-12 border-4 border-maroon border-t-transparent rounded-full"
      />
    </div>
  );

  const navLinks = [
    { name: 'Home', href: '#home', icon: User },
    { name: 'About', href: '#about', icon: Code2 },
    { name: 'Experience', href: '#experience', icon: Trophy },
    { name: 'Skill', href: '#skills', icon: Cpu },
    { name: 'Portfolio', href: '#portfolio', icon: Layers },
    { name: 'Contact', href: '#contact', icon: Send },
  ];

  return (
    <div className="relative min-h-screen bg-dark overflow-x-hidden">
      {/* Scroll Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-maroon z-50 origin-left"
        style={{ scaleX }}
      />

      {/* Floating Navbar */}
      <nav className="fixed top-6 left-1/2 -translate-x-1/2 z-40 w-[90%] max-w-4xl">
        <div className="glass rounded-full px-6 py-3 flex items-center justify-between">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="text-xl font-black tracking-tighter text-gradient"
          >
            DAVIN.
          </motion.div>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-sm font-medium text-white/70 hover:text-maroon transition-colors"
              >
                {link.name}
              </a>
            ))}
          </div>

          {/* Mobile Menu Toggle */}
          <button 
            className="md:hidden text-white"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X /> : <Menu />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="md:hidden absolute top-full left-0 right-0 mt-4 glass rounded-2xl p-6 flex flex-col gap-4"
          >
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setIsMenuOpen(false)}
                className="flex items-center gap-3 text-lg font-medium text-white/70 hover:text-maroon transition-colors"
              >
                <link.icon size={20} />
                {link.name}
              </a>
            ))}
          </motion.div>
        )}
      </nav>

      {/* Hero Section */}
      <section id="home" className="relative min-h-screen flex items-center justify-center pt-20 px-6">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-1/4 -left-20 w-96 h-96 bg-maroon/20 rounded-full blur-[120px]" />
          <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-maroon/10 rounded-full blur-[120px]" />
        </div>

        <div className="container max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-12 lg:gap-24">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex-1 text-center lg:text-left"
          >
            <motion.span 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="inline-block px-4 py-1.5 rounded-full glass-maroon text-maroon text-xs font-bold uppercase tracking-widest mb-6"
            >
              Available for Projects
            </motion.span>
            <h1 className="text-6xl md:text-8xl lg:text-9xl font-black tracking-tighter leading-none mb-6">
              <span className="block">DAVIN</span>
              <span className="text-gradient">PANGESTU</span>
            </h1>
            <p className="text-xl md:text-2xl text-white/60 font-medium mb-10 max-w-2xl mx-auto lg:mx-0">
              {data.personalInfo.tagline}
            </p>
            <div className="flex flex-wrap justify-center lg:justify-start gap-4">
              <a href="#contact" className="px-8 py-4 bg-maroon text-white font-bold rounded-full hover:bg-burgundy transition-all glow-maroon glow-maroon-hover">
                Get In Touch
              </a>
              <a href="#portfolio" className="px-8 py-4 glass text-white font-bold rounded-full hover:bg-white/10 transition-all">
                View Portfolio
              </a>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative w-64 h-64 md:w-96 md:h-96"
          >
            <div className="absolute inset-0 bg-maroon rounded-3xl rotate-6 glow-maroon" />
            <div className="absolute inset-0 glass rounded-3xl -rotate-3" />
            <motion.div 
              className="relative w-full h-full rounded-3xl overflow-hidden group cursor-pointer"
              whileHover={{ scale: 1.05 }}
            >
              <img 
                src={data.personalInfo.profileImage} 
                alt={data.personalInfo.name}
                className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700"
                referrerPolicy="no-referrer"
              />
              <div className="absolute bottom-4 left-4 right-4 glass-maroon p-3 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity">
                <p className="text-xs font-bold text-center text-maroon">ESPORTS PRO & DEV</p>
              </div>
            </motion.div>
            
            {/* Floating Badges */}
            <motion.div 
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity }}
              className="absolute -top-6 -right-6 glass p-4 rounded-2xl glow-maroon"
            >
              <Trophy className="text-maroon" />
            </motion.div>
            <motion.div 
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 5, repeat: Infinity }}
              className="absolute -bottom-6 -left-6 glass p-4 rounded-2xl"
            >
              <Code2 className="text-white" />
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-32 px-6 relative">
        <div className="container max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="aspect-square rounded-3xl overflow-hidden glass p-2">
                <img 
                  src={data.personalInfo.profileImage} 
                  alt="Davin Pangestu"
                  className="w-full h-full object-cover rounded-2xl opacity-50 grayscale hover:grayscale-0 transition-all duration-700"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-dark via-transparent to-transparent" />
                <div className="absolute bottom-8 left-8 right-8 glass p-6 rounded-2xl">
                  <h3 className="text-2xl font-black mb-2">Crafting Digital Excellence</h3>
                  <p className="text-white/60 text-sm">Merging the precision of competitive gaming with the creativity of modern development.</p>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-5xl md:text-6xl font-black mb-8 tracking-tighter">
                ABOUT <span className="text-maroon">ME</span>
              </h2>
              <div className="space-y-6 text-lg text-white/70 leading-relaxed">
                <p>{data.personalInfo.bio}</p>
                <div className="grid grid-cols-2 gap-6 pt-6">
                  <div className="glass p-4 rounded-2xl">
                    <h4 className="text-maroon font-black text-2xl mb-1">3+</h4>
                    <p className="text-xs uppercase tracking-widest font-bold text-white/40">Years Experience</p>
                  </div>
                  <div className="glass p-4 rounded-2xl">
                    <h4 className="text-maroon font-black text-2xl mb-1">10+</h4>
                    <p className="text-xs uppercase tracking-widest font-bold text-white/40">Projects Done</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="py-32 px-6 bg-white/5">
        <div className="container max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-5xl md:text-6xl font-black mb-4 tracking-tighter">EXPERIENCE</h2>
            <p className="text-white/50 uppercase tracking-widest font-bold">Competitive Milestones</p>
          </div>

          <div className="grid gap-12">
            {data.achievements.map((ach, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="group relative glass rounded-[2rem] overflow-hidden flex flex-col lg:flex-row"
              >
                <div className="lg:w-1/2 h-80 lg:h-auto overflow-hidden">
                  <img 
                    src={ach.image} 
                    alt={ach.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="lg:w-1/2 p-12 flex flex-col justify-center">
                  <div className="flex items-center gap-4 mb-6">
                    <div className="p-3 glass-maroon rounded-xl">
                      <Trophy className="text-maroon" />
                    </div>
                    <span className="text-maroon font-black tracking-widest uppercase">{ach.year}</span>
                  </div>
                  <h3 className="text-4xl font-black mb-4 tracking-tight">{ach.title}</h3>
                  <p className="text-white/40 uppercase font-bold tracking-widest text-sm mb-6">{ach.category}</p>
                  <p className="text-white/70 text-lg leading-relaxed">{ach.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-32 px-6">
        <div className="container max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
            <div>
              <h2 className="text-5xl md:text-6xl font-black mb-4 tracking-tighter">TECHNICAL ARSENAL</h2>
              <p className="text-white/50 uppercase tracking-widest font-bold">Tools of the Trade</p>
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {data.skills.map((skill, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                whileHover={{ y: -10 }}
                className="glass p-8 rounded-3xl text-center group glow-maroon-hover transition-all"
              >
                <div className="w-12 h-12 glass-maroon rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:bg-maroon transition-colors">
                  <Cpu className="text-maroon group-hover:text-white transition-colors" />
                </div>
                <h4 className="font-black text-lg mb-1">{skill.name}</h4>
                <p className="text-white/40 text-xs uppercase tracking-widest font-bold">{skill.level}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Portfolio Section */}
      <section id="portfolio" className="py-32 px-6 bg-white/5">
        <div className="container max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-5xl md:text-6xl font-black mb-4 tracking-tighter">PORTFOLIO</h2>
            <p className="text-white/50 uppercase tracking-widest font-bold">Selected Works</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {data.portfolio.map((project, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="glass rounded-3xl overflow-hidden group glow-maroon-hover transition-all"
              >
                <div className="aspect-video bg-maroon/20 relative overflow-hidden">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <Layers className="text-maroon/40 w-16 h-16" />
                  </div>
                  <div className="absolute inset-0 bg-dark/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <a href={project.link} className="p-4 glass rounded-full hover:bg-maroon transition-colors">
                      <ExternalLink />
                    </a>
                  </div>
                </div>
                <div className="p-8">
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tags.map(tag => (
                      <span key={tag} className="text-[10px] uppercase font-black tracking-widest text-maroon bg-maroon/10 px-2 py-1 rounded-md">
                        {tag}
                      </span>
                    ))}
                  </div>
                  <h3 className="text-2xl font-black mb-3 tracking-tight">{project.title}</h3>
                  <p className="text-white/60 text-sm leading-relaxed">{project.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-32 px-6">
        <div className="container max-w-7xl mx-auto">
          <div className="glass rounded-[3rem] p-8 md:p-20 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-maroon/20 blur-[100px] -mr-32 -mt-32" />
            
            <div className="grid lg:grid-cols-2 gap-16 relative z-10">
              <div>
                <h2 className="text-5xl md:text-7xl font-black mb-8 tracking-tighter leading-none">
                  LET'S <span className="text-maroon">TALK</span>
                </h2>
                <p className="text-xl text-white/60 mb-12 max-w-md">
                  Have a project in mind or just want to chat about tech and esports? Feel free to reach out.
                </p>
                
                <div className="space-y-6">
                  <a href={`mailto:${data.personalInfo.email}`} className="flex items-center gap-6 group">
                    <div className="w-14 h-14 glass rounded-2xl flex items-center justify-center group-hover:bg-maroon transition-all">
                      <Mail className="text-white" />
                    </div>
                    <div>
                      <p className="text-xs uppercase tracking-widest font-bold text-white/40">Email Me</p>
                      <p className="text-lg font-bold">{data.personalInfo.email}</p>
                    </div>
                  </a>
                  <a href={`https://wa.me/${data.personalInfo.whatsapp}`} className="flex items-center gap-6 group">
                    <div className="w-14 h-14 glass rounded-2xl flex items-center justify-center group-hover:bg-maroon transition-all">
                      <MessageCircle className="text-white" />
                    </div>
                    <div>
                      <p className="text-xs uppercase tracking-widest font-bold text-white/40">WhatsApp</p>
                      <p className="text-lg font-bold">{data.personalInfo.whatsapp}</p>
                    </div>
                  </a>
                  <div className="flex gap-4 pt-6">
                    <a href={data.personalInfo.github} className="w-12 h-12 glass rounded-xl flex items-center justify-center hover:bg-maroon transition-all">
                      <Github size={20} />
                    </a>
                    <a href={`https://instagram.com/${data.personalInfo.instagram.replace('@', '')}`} className="w-12 h-12 glass rounded-xl flex items-center justify-center hover:bg-maroon transition-all">
                      <Instagram size={20} />
                    </a>
                  </div>
                </div>
              </div>

              <div className="glass p-8 md:p-12 rounded-[2rem]">
                <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-xs uppercase tracking-widest font-bold text-white/40 ml-2">Name</label>
                      <input type="text" className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 focus:outline-none focus:border-maroon transition-colors" placeholder="Your Name" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs uppercase tracking-widest font-bold text-white/40 ml-2">Email</label>
                      <input type="email" className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 focus:outline-none focus:border-maroon transition-colors" placeholder="Your Email" />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs uppercase tracking-widest font-bold text-white/40 ml-2">Message</label>
                    <textarea rows={4} className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 focus:outline-none focus:border-maroon transition-colors resize-none" placeholder="Your Message"></textarea>
                  </div>
                  <button className="w-full py-5 bg-maroon text-white font-black uppercase tracking-widest rounded-2xl hover:bg-burgundy transition-all glow-maroon glow-maroon-hover flex items-center justify-center gap-3">
                    Send Message <Send size={18} />
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 border-t border-white/5">
        <div className="container max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <p className="text-white/40 text-sm font-medium">
            © 2026 Davin Pangestu Kusumo. All rights reserved.
          </p>
          <div className="flex items-center gap-8">
            <a href="#home" className="text-xs uppercase tracking-widest font-bold text-white/40 hover:text-maroon transition-colors">Home</a>
            <a href="#about" className="text-xs uppercase tracking-widest font-bold text-white/40 hover:text-maroon transition-colors">About</a>
            <a href="#portfolio" className="text-xs uppercase tracking-widest font-bold text-white/40 hover:text-maroon transition-colors">Portfolio</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
