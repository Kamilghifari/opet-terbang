import { motion, useMotionValue, useTransform } from 'framer-motion';
import { ExternalLink, Github, Play, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';

const projects = [
  {
    title: 'E-Commerce Platform',
    description: 'Platform e-commerce modern yang ada di HP bisa digunakan untuk belanja online.',
    tags: ['Tokopedia', 'Shopee', 'Lazada', 'TikTok Shop'],
    image: '🛒',
    color: 'from-blue-500/20 to-cyan-500/20',
    github: '#',
    demo: '#',
  },
  {
    title: 'Learning Platform',
    description: 'Platform pembelajaran online yang mempermudah kamu dalam belajar..',
    tags: ['Ruang Guru', 'Duolingo', 'Zenius', 'Quipper'],
    image: '📚',
    color: 'from-purple-500/20 to-pink-500/20',
    github: '#',
    demo: '#',
  },
  {
    title: 'Social Media Platform',
    description: 'Platform yang sangat berguna untuk social media dan sharing-sharing.',
    tags: ['WhatsApp', 'TikTok', 'Instagram', 'Facebook'],
    image: '📊',
    color: 'from-orange-500/20 to-red-500/20',
    github: '#',
    demo: '#',
  },
  {
    title: 'AI Content Platform',
    description: 'Situs atau APK berbasis AI untuk mempermudah mencari informasi.',
    tags: ['ChatGPT', 'Google', 'MetaAI', 'Gemini'],
    image: '🤖',
    color: 'from-green-500/20 to-teal-500/20',
    github: '#',
    demo: '#',
  },
  {
    title: 'Video Editing Tutorial',
    description: 'Video tutorial yang sudah tersebar di banyak platform yang dapat mempermudah pengerjaan suatu tugas.',
    tags: ['TikTok', 'Instagram', 'YouTube'],
    image: '🎬',
    color: 'from-red-500/20 to-orange-500/20',
    isContent: true,
    youtube: '#',
  },
  {
    title: 'Coding Tips & Tricks',
    description: 'Konten tips & tricks dalam melakukan programming atau coding.',
    tags: ['Instagram', 'TikTok', 'YouTube'],
    image: '💡',
    color: 'from-cyan-500/20 to-blue-500/20',
    isContent: true,
    youtube: '#',
  },
];

function ProjectCard({ project, index }) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  // Efek 3D Tilt berdasarkan posisi mouse
  const rotateX = useTransform(y, [-100, 100], [15, -15]);
  const rotateY = useTransform(x, [-100, 100], [-15, 15]);

  function handleMouseMove(event) {
    const rect = event.currentTarget.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    x.set(event.clientX - centerX);
    y.set(event.clientY - centerY);
  }

  function handleMouseLeave() {
    x.set(0);
    y.set(0);
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      style={{ perspective: 1000 }}
      className="group"
    >
      <motion.div
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{ rotateX, rotateY }}
        className="h-full p-6 glass rounded-[2rem] border border-white/10 shadow-card hover:shadow-glow transition-all duration-200 bg-card/40 backdrop-blur-xl relative overflow-hidden"
      >
        {/* Header Gambar Proyek */}
        <div className={`aspect-video rounded-2xl mb-6 flex flex-col items-center justify-center bg-gradient-to-br ${project.color} relative overflow-hidden`}>
          
          {/* Efek Cahaya Bergerak di BG */}
          <motion.div 
            animate={{ x: [-200, 400] }}
            transition={{ repeat: Infinity, duration: 4, ease: "linear" }}
            className="absolute inset-0 w-32 bg-white/5 skew-x-12 blur-3xl"
          />

          {/* EMOJI MELAYANG-LAYANG */}
          <motion.span 
            className="text-7xl z-10 select-none drop-shadow-2xl"
            animate={{ 
              y: [0, -20, 0], 
              rotate: [-2, 5, -2],
              scale: [1, 1.1, 1]
            }}
            transition={{
              duration: 4 + index,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          >
            {project.image}
          </motion.span>

          {/* BAYANGAN DI BAWAH EMOJI */}
          <motion.div 
            className="w-16 h-2 bg-black/20 rounded-full blur-md mt-4"
            animate={{ 
              scale: [0.7, 1.3, 0.7], 
              opacity: [0.2, 0.6, 0.2] 
            }}
            transition={{
              duration: 4 + index,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
        </div>
        
        {/* Konten Teks */}
        <div className="space-y-4">
          <div className="flex items-center gap-2">
            {project.isContent && (
              <span className="px-2 py-0.5 text-[10px] rounded-full bg-primary/20 text-primary font-black uppercase tracking-tighter">
                Content
              </span>
            )}
            <h3 className="font-display text-xl font-bold group-hover:text-primary transition-colors italic">
              {project.title}
            </h3>
          </div>
          
          <p className="text-sm text-muted-foreground leading-relaxed">
            {project.description}
          </p>
          
          <div className="flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="px-3 py-1 text-[10px] rounded-full bg-secondary/40 text-secondary-foreground border border-white/5 font-medium"
              >
                #{tag}
              </span>
            ))}
          </div>
          
          <div className="flex gap-3 pt-4">
            {project.github && (
              <Button variant="outline" size="sm" className="flex-1 rounded-xl h-10 text-xs border-primary/20 hover:bg-primary hover:text-white transition-all group/btn" asChild>
                <a href={project.github}>
                  <Github className="h-4 w-4 mr-2 group-hover/btn:rotate-12 transition-transform" />
                  Source
                </a>
              </Button>
            )}
            {project.demo && (
              <Button size="sm" className="flex-1 rounded-xl h-10 text-xs shadow-glow bg-primary hover:scale-105 transition-transform" asChild>
                <a href={project.demo}>
                  <ExternalLink className="h-4 w-4 mr-2" />
                  Live Demo
                </a>
              </Button>
            )}
            {project.youtube && (
              <Button size="sm" className="flex-1 rounded-xl h-10 text-xs bg-red-600 hover:bg-red-700 shadow-glow transition-all" asChild>
                <a href={project.youtube}>
                  <Play className="h-4 w-4 mr-2 fill-current" />
                  Watch
                </a>
              </Button>
            )}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function ProjectsSection() {
  return (
    <section id="projects" className="py-24 md:py-32 bg-muted/30 relative overflow-hidden">
      {/* Dekorasi Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-0 w-96 h-96 bg-primary/5 rounded-full blur-[150px]" />
        <div className="absolute bottom-1/4 right-0 w-96 h-96 bg-accent/5 rounded-full blur-[150px]" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <div className="flex items-center justify-center gap-2 mb-4">
            <Sparkles className="h-5 w-5 text-primary animate-pulse" />
            <span className="text-primary font-bold uppercase tracking-[0.4em] text-xs">My Masterpieces</span>
          </div>
          <h2 className="font-display text-4xl md:text-6xl font-black mb-6">
            Projects & Karya
          </h2>
          <div className="w-32 h-1.5 bg-gradient-to-r from-transparent via-primary to-transparent mx-auto rounded-full" />
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10 max-w-7xl mx-auto">
          {projects.map((project, index) => (
            <ProjectCard key={project.title} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}