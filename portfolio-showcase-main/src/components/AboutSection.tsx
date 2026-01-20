import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { GraduationCap, Award, Code2 } from 'lucide-react';

const AboutSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const stats = [
    { icon: GraduationCap, label: 'CGPA', value: '8.2/10' },
    { icon: Award, label: 'Competition Wins', value: '3+' },
    { icon: Code2, label: 'Projects Built', value: '5+' },
  ];

  return (
    <section id="about" className="py-24 bg-background" ref={ref}>
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-primary font-medium text-sm tracking-wider uppercase">About Me</span>
          <h2 className="text-3xl md:text-4xl font-bold mt-2">Get to Know Me</h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h3 className="text-2xl font-semibold mb-4">
              A passionate developer focused on building{' '}
              <span className="gradient-text">impactful solutions</span>
            </h3>
            <p className="text-muted-foreground mb-6 leading-relaxed">
              I'm a Computer Science student at VNR Vignana Jyothi Institute of Engineering and Technology, 
              specializing in Data Science. My journey in tech has led me to explore the intersection of 
              full-stack development and artificial intelligence.
            </p>
            <p className="text-muted-foreground mb-6 leading-relaxed">
              Currently, I'm building two exciting platforms: a <strong>Toys Rental System</strong> that 
              makes quality toys accessible to families, and a <strong>Billboards Marketplace</strong> 
              connecting advertisers with prime advertising spaces.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              I believe in writing clean, maintainable code and creating user experiences that truly make 
              a difference. When I'm not coding, you'll find me exploring new technologies and participating 
              in hackathons.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="grid grid-cols-1 sm:grid-cols-3 gap-6"
          >
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.4, delay: 0.4 + index * 0.1 }}
                className="p-6 rounded-xl card-gradient border border-border text-center"
              >
                <div className="w-12 h-12 mx-auto mb-4 rounded-lg gradient-bg flex items-center justify-center">
                  <stat.icon className="text-primary-foreground" size={24} />
                </div>
                <div className="text-2xl font-bold mb-1">{stat.value}</div>
                <div className="text-sm text-muted-foreground">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
