import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { ExternalLink, Github, Rocket, Layout, Briefcase, Brain, Gavel, Package } from 'lucide-react';

const projects = [
  {
    title: 'Toys Rental System',
    description: 'A platform enabling families to rent quality toys, promoting sustainability and affordability in children\'s playtime.',
    tech: ['React', 'Node.js', 'MongoDB', 'Stripe'],
    icon: Package,
    featured: true,
    status: 'In Development',
  },
  {
    title: 'Billboards Marketplace',
    description: 'Connect billboard owners with marketers. Post advertising spaces, and let brands reach out for prime billboard placements.',
    tech: ['React', 'TypeScript', 'Node.js', 'Maps API'],
    icon: Layout,
    featured: true,
    status: 'In Development',
  },
  {
    title: 'Job Portal System',
    description: 'Full-stack job portal with AI-powered virtual interviews, hackathon management, and LLM-based candidate assessment.',
    tech: ['React', 'Node.js', 'MongoDB', 'Vapi AI'],
    icon: Briefcase,
    link: 'https://github.com/varunrevoori/portal-final',
  },
  {
    title: 'Craft Recommendation Platform',
    description: 'Built with Graph Neural Networks achieving 89% recommendation accuracy. Features gamified interface and material purchasing.',
    tech: ['GNN', 'Flask', 'React', 'Python'],
    icon: Brain,
    link: 'https://github.com/varunrevoori/craft-based-application',
  },
  {
    title: 'Law AI Assistant',
    description: 'AI legal research assistant with 92% citation-verification accuracy using fine-tuned LLMs and RAG-based retrieval.',
    tech: ['LangChain', 'ChromaDB', 'RAG', 'NLP'],
    icon: Gavel,
    link: 'https://github.com/varunrevoori/LegalAI',
  },
];

const ProjectsSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="projects" className="py-24 bg-background" ref={ref}>
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-primary font-medium text-sm tracking-wider uppercase">Portfolio</span>
          <h2 className="text-3xl md:text-4xl font-bold mt-2">Featured Projects</h2>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={`group relative p-6 rounded-xl border transition-all duration-300 ${
                project.featured
                  ? 'border-primary/30 bg-gradient-to-br from-primary/5 to-accent/5'
                  : 'border-border bg-card hover:border-primary/30'
              }`}
            >
              {project.featured && (
                <div className="absolute -top-3 left-4">
                  <span className="px-3 py-1 text-xs font-medium gradient-bg text-primary-foreground rounded-full flex items-center gap-1">
                    <Rocket size={12} />
                    {project.status}
                  </span>
                </div>
              )}

              <div className="w-12 h-12 mb-4 rounded-lg bg-secondary flex items-center justify-center group-hover:bg-primary/10 transition-colors">
                <project.icon className="text-primary" size={24} />
              </div>

              <h3 className="text-xl font-semibold mb-2">{project.title}</h3>
              <p className="text-muted-foreground text-sm mb-4 leading-relaxed">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-2 mb-4">
                {project.tech.map((tech) => (
                  <span
                    key={tech}
                    className="px-2 py-1 text-xs bg-secondary text-secondary-foreground rounded"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {project.link && (
                <div className="flex items-center gap-3 pt-4 border-t border-border">
                  <motion.a
                    href={project.link}
                    className="text-sm text-muted-foreground hover:text-primary flex items-center gap-1 transition-colors"
                    whileHover={{ x: 3 }}
                  >
                    <ExternalLink size={14} />
                    View Project
                  </motion.a>
                  <motion.a
                    href="#"
                    className="text-sm text-muted-foreground hover:text-primary flex items-center gap-1 transition-colors"
                    whileHover={{ x: 3 }}
                  >
                    <Github size={14} />
                    Source
                  </motion.a>
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
