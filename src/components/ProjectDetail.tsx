import { useRef, useState } from 'react';
import { motion, useInView } from 'motion/react';
import { ArrowDownRight, ArrowLeft, Calendar, ExternalLink, Images, Maximize, Tag } from 'lucide-react';
import { booth, media, type Project } from '../projects';
import { ProjectImages } from './ProjectImages';
import { ImageStage, useImageStage } from './ImageStage';
import TurntableModel from './TurntableModel';

interface Props {
  project: Project;
  onOpen: () => void;
}

function ArticleHeader({ project, onOpen }: Props) {
  const header = useRef<HTMLElement>(null);
  const near = useInView(header, { margin: '400px 0px', once: true });
  const [interactive, setInteractive] = useState(false);
  const isBooth = project === booth;

  return (
    <header className={`case-cover${isBooth ? ' booth-cover' : ''}`} ref={header}>
      <div className="cover-image" aria-hidden="true">
        <img src={media(project.cover)} loading="lazy" decoding="async" alt="" />
      </div>
      <div className="wrap case-inner">
        <div className="case-copy">
          <div className="case-meta">
            <span>{project.category}</span>
            <span><Calendar size={15} />{project.date}</span>
          </div>
          <h2>{project.headline[0]}<br /><span>{project.headline[1]}.</span></h2>
          <p>{project.subtitle}</p>
          <div className="case-actions">
            <a className="pill primary" href={`#${project.id}-overview`}>View project <ArrowDownRight size={18} /></a>
            <a className="pill" href={`#${project.id}-gallery`}>
              <Images size={17} /> Gallery
            </a>
          </div>
        </div>
        {isBooth && near && <div className="case-stage">
          <TurntableModel onReady={setInteractive} />
        </div>}
        <div className="case-footer">
          <a href="#home"><ArrowLeft size={17} /> Back to Home</a>
          {isBooth && interactive && <button type="button" aria-label="Open full screen" className="icon-button" onClick={onOpen}>
            <Maximize size={17} />
          </button>}
        </div>
      </div>
    </header>
  );
}

export function ProjectDetail({ project, onOpen }: Props) {
  const { id, title, description, challenge, technologies, solution, results } = project;
  const stage = useImageStage(project.images.length, true);
  const index = stage.carousel.current;

  return (
    <article id={id} className="case-study bg-black">
      <ArticleHeader project={project} onOpen={onOpen} />
      <div id={`${id}-overview`} className="classic case-story max-w-6xl mx-auto px-4 md:px-6">
        <h3 className="story-title mb-4">{title}</h3>
        <p className="story-text text-white/70 max-w-3xl mb-12">{description}</p>
      </div>
      <ImageStage stage={stage} project={project} source={media(project.images[index])} caption={project.captions[index]} />
      <div className="classic case-process max-w-6xl mx-auto px-4 md:px-6">

        {/* Content Grid */}
        <div className="grid md:grid-cols-3 gap-8 md:gap-12 mb-16">
          {/* Challenge */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="md:col-span-2"
          >
            <h3 className="text-white mb-4 flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-ice-400/20 flex items-center justify-center">
                <Tag size={16} className="text-ice-400" />
              </div>
              The Challenge
            </h3>
            <p className="story-text text-white/70 leading-relaxed">
              {challenge}
            </p>
          </motion.div>

          {/* Technologies */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <h3 className="text-white mb-4">Technologies</h3>
            <div className="flex flex-wrap gap-2">
              {technologies.map((tech, index) => (
                <span
                  key={index}
                  className="px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 text-white/80 text-sm"
                >
                  {tech}
                </span>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Solution */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h3 className="text-white mb-4">The Solution</h3>
          <p className="story-text text-white/70 leading-relaxed max-w-4xl">
            {solution}
          </p>
        </motion.div>

      </div>
      <ProjectImages project={project} choose={stage.choose} />
      <div className="classic case-results max-w-6xl mx-auto px-4 md:px-6">

        {/* Results */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="rounded-3xl bg-gradient-to-br from-zinc-900 to-black border border-white/10 p-8 md:p-12"
        >
          <h3 className="text-white mb-6">Results & Impact</h3>
          <div className="grid md:grid-cols-2 gap-4">
            {results.map((result, index) => (
              <div key={index} className="flex items-start gap-3">
                <div className="w-6 h-6 rounded-full bg-ice-400/20 flex items-center justify-center flex-shrink-0 mt-1">
                  <ExternalLink size={14} className="text-ice-400" />
                </div>
                <p className="text-white/70">{result}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </article>
  );
}
