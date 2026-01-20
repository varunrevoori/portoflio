import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Building2, Calendar, Award, FileCheck } from 'lucide-react';

const experience = {
  role: 'Full Stack Developer Intern',
  company: 'FluitionSphere',
  period: 'June 2025 – September 2025',
  points: [
    'Built a full-stack employee performance tracking platform with ReactJS, TypeScript, Node.js, and MongoDB',
    'Integrated Jira and Git for comprehensive work monitoring',
    'Implemented LLM-based evaluation and XGBoost models to analyze productivity and code quality',
    'Delivered data-driven insights through scalable RESTful APIs',
  ],
};

const achievements = [
  { title: '3rd Place', description: 'Startup Competition - ED Cell VNRVJIET' },
  { title: '3rd Place', description: 'Webthon at VNRVJIET' },
  { title: 'Organizer', description: 'International Conference on Applied Mathematics & Advanced Data Analytics' },
];

const certifications = [
  'Machine Learning Specialization by Andrew Ng',
  'NPTEL Certification in Fundamentals of AI',
  'Microsoft Data Analytics Certification',
];

const ExperienceSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="experience" className="py-24 bg-muted/30" ref={ref}>
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-primary font-medium text-sm tracking-wider uppercase">Background</span>
          <h2 className="text-3xl md:text-4xl font-bold mt-2">Experience & Achievements</h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {/* Experience Card */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="p-6 rounded-xl bg-card border border-border"
          >
            <div className="flex items-start gap-4 mb-6">
              <div className="w-12 h-12 rounded-lg gradient-bg flex items-center justify-center flex-shrink-0">
                <Building2 className="text-primary-foreground" size={24} />
              </div>
              <div>
                <h3 className="text-xl font-semibold">{experience.role}</h3>
                <p className="text-primary font-medium">{experience.company}</p>
                <div className="flex items-center gap-1 text-sm text-muted-foreground mt-1">
                  <Calendar size={14} />
                  {experience.period}
                </div>
              </div>
            </div>
            <ul className="space-y-3">
              {experience.points.map((point, index) => (
                <li key={index} className="flex items-start gap-3 text-sm text-muted-foreground">
                  <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 flex-shrink-0" />
                  {point}
                </li>
              ))}
            </ul>
          </motion.div>

          <div className="space-y-6">
            {/* Achievements */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="p-6 rounded-xl bg-card border border-border"
            >
              <div className="flex items-center gap-3 mb-4">
                <Award className="text-primary" size={24} />
                <h3 className="text-lg font-semibold">Achievements</h3>
              </div>
              <div className="space-y-3">
                {achievements.map((achievement, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <span className="px-2 py-0.5 text-xs font-medium gradient-bg text-primary-foreground rounded">
                      {achievement.title}
                    </span>
                    <span className="text-sm text-muted-foreground">{achievement.description}</span>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Certifications */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="p-6 rounded-xl bg-card border border-border"
            >
              <div className="flex items-center gap-3 mb-4">
                <FileCheck className="text-primary" size={24} />
                <h3 className="text-lg font-semibold">Certifications</h3>
              </div>
              <ul className="space-y-2">
                {certifications.map((cert, index) => (
                  <li key={index} className="flex items-center gap-2 text-sm text-muted-foreground">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                    {cert}
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;
