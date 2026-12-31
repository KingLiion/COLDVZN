import { motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { media, type Project } from '../projects';
import { HoverCard } from './HoverCard';
import { ProjectDetail } from './ProjectDetail';

interface Props {
  id: '3d-projects' | 'graphic-design';
  title: string;
  subtitle: string;
  projects: Project[];
  onOpen: () => void;
}

export function Projects({ id, title, subtitle, projects, onOpen }: Props) {
  const graphic = id === 'graphic-design';
  return (
    <section id={id} lang="en" className="project-group bg-black">
      <div className="classic py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="classic-heading mb-4">{title}</h2>
            <p className="text-white/70 max-w-2xl mx-auto">{subtitle}</p>
          </div>
          <div className={`grid md:grid-cols-2 gap-8 md:gap-12 ${graphic ? 'graphic-cards' : 'lg:grid-cols-3'}`}>
            {projects.map((project, index) => (
              <HoverCard key={project.id} href={'#' + project.id}>
                <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }} transition={{ delay: (index % 3) * 0.1 }}
                  className="group rounded-3xl overflow-hidden bg-gradient-to-br from-zinc-900 to-zinc-950 shadow-2xl h-full">
                  <div className={`card-preview relative overflow-hidden ${graphic ? 'aspect-[4/3]' : 'aspect-video'}`}>
                    <img src={media(project.thumbnail)} alt="" loading="lazy" decoding="async" />
                    <img src={media(project.images.find(name => name !== project.thumbnail) ?? project.cover)}
                      alt="" loading="lazy" decoding="async" />
                    <span className="preview-open"><ArrowUpRight size={20} /></span>
                    {graphic && <span className="absolute top-4 left-4 px-3 py-1.5 rounded-full bg-ice-400/20 border border-ice-400/30 text-ice-400 text-sm backdrop-blur-sm">
                      {project.category}
                    </span>}
                  </div>
                  <div className="p-6">
                    <p className="text-white/60 mb-1 text-sm">{project.cardSubtitle}</p>
                    <h3 className="text-white group-hover:text-ice-400 transition-colors">{project.cardTitle}</h3>
                  </div>
                </motion.div>
              </HoverCard>
            ))}
          </div>
        </div>
      </div>
      {projects.map(project => <ProjectDetail key={project.id} project={project} onOpen={onOpen} />)}
    </section>
  );
}
