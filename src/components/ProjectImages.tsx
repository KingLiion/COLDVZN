import { ArrowUpRight } from 'lucide-react';
import { imageSize, media, type Project } from '../projects';

interface Props {
  project: Project;
  choose: (index: number) => void;
}

export function ProjectImages({ project, choose }: Props) {
  // Put the technical and detail images together just after the design process.
  const first = project.images.length > 4 ? 3 : 0;
  const images = project.images.slice(first);
  return (
    <div className="article-spread">
      <div className="spread-heading wrap">
        <h3>{project.headline.join(' ')}<span>.</span></h3>
        <a href={'#' + project.id + '-gallery'}>View all {project.images.length} <ArrowUpRight size={18} /></a>
      </div>
      <div className="spread-images">
        {images.map((image, i) => {
          const index = first + i;
          return (
            <button type="button" className="spread-shot" key={image} onClick={() => choose(index)}
              aria-label={'Show ' + project.captions[index] + ' in gallery'}>
              <img src={media(image)} {...imageSize(image)} alt={project.captions[index]} loading="lazy" decoding="async" />
              <span><b>{String(index + 1).padStart(2, '0')}</b>{project.captions[index]}<ArrowUpRight size={20} /></span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
