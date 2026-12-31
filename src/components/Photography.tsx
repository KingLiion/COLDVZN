import { useState, type CSSProperties } from 'react';
import { ArrowUpRight, Grid3X3, LayoutDashboard } from 'lucide-react';
import { categories, photos, portfolioPhotos } from '../photography';
import { ImageStage, useImageStage } from './ImageStage';

export function Photography() {
  const [filter, setFilter] = useState('');
  const [collage, setCollage] = useState(true);
  const selection = filter ? photos.filter(photo => photo.category === filter) : photos;
  const stage = useImageStage(selection.length);
  const active = selection[stage.carousel.current];
  const curated = collage && !filter;
  const start = curated ? portfolioPhotos.length : 0;

  function changeCategory(value: string) {
    stage.carousel.pause();
    stage.carousel.select(0);
    stage.setFit(false);
    setFilter(value);
  }

  const tiles = selection.map((photo, index) => (
    <button type="button" className="photo-card" key={photo.source}
      style={{ '--slot': 'abcdefghi'[index % 9] } as CSSProperties}
      onClick={() => stage.choose(index)} aria-label={photo.title}>
      <img src={photo.preview} alt={photo.title} loading="lazy" decoding="async" />
      <span className="photo-caption">
        <span>{photo.category && <small>{photo.category}</small>}{photo.title}</span>
        <ArrowUpRight size={22} />
      </span>
    </button>
  ));

  return (
    <section id="photography" className="photo-section" lang="en" aria-labelledby="photo-heading">
      <ImageStage stage={stage} source={active.source} caption={active.title} />
      <div className="photo-toolbar wrap">
        <div className="photo-filters" role="group" aria-label="Photo category">
          {['', ...categories].map(category => (
            <button type="button" key={category} aria-pressed={filter === category}
              onClick={() => changeCategory(category)}>{category || 'All'}</button>
          ))}
        </div>
        <span className="photo-count" aria-live="polite">{selection.length} {selection.length === 1 ? 'photo' : 'photos'}</span>
        <div className="view-switch" role="group" aria-label="Gallery view">
          <button type="button" aria-label="Collage" title="Collage" aria-pressed={collage}
            onClick={() => setCollage(true)}><LayoutDashboard size={19} /></button>
          <button type="button" aria-label="Grid" title="Grid" aria-pressed={!collage}
            onClick={() => setCollage(false)}><Grid3X3 size={19} /></button>
        </div>
      </div>
      <div className="photo-wall" key={(collage ? 'collage-' : 'grid-') + filter}>
        {curated && <>
          <div className="photo-layout city-set">{tiles.slice(0, 9)}</div>
          <div className="photo-layout travel-set">{tiles.slice(9, start)}</div>
        </>}
        {tiles.length > start && (
          <div className={collage ? 'photo-masonry' : 'photo-grid'}>{tiles.slice(start)}</div>
        )}
      </div>
    </section>
  );
}
