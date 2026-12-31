import { useState, useEffect, useRef, type MouseEvent } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, ChevronDown, Menu, X } from 'lucide-react';
import { graphicDesignProjects, media, threeDProjects } from '../projects';

const menuItems = [
  ['home', 'Home'], ['projects', 'Projects'], ['tools', 'Tools'],
  ['photography', 'Photography'], ['about', 'About Me'], ['contact', 'Contact'],
];

const groups = [
  { id: '3d-projects', label: '3D Projects', projects: threeDProjects },
  { id: 'graphic-design', label: 'Graphic Design', projects: graphicDesignProjects },
];

const projectSections = new Set(groups.flatMap(group => [group.id, ...group.projects.map(p => p.id)]));

export function Navigation() {
  const [active, setActive] = useState('home');
  const [mobile, setMobile] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const bar = useRef<HTMLElement>(null);
  const burger = useRef<HTMLButtonElement>(null);
  const projects = useRef<HTMLButtonElement>(null);

  function close() {
    setExpanded(false);
    setMobile(false);
  }

  useEffect(() => {
    const hash = window.location.hash;
    if (hash) document.fonts.ready.then(() => {
      if (window.location.hash === hash) document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: 'instant' });
    });

    const sections = Array.from(document.querySelectorAll('main > section[id], article[id], footer[id]'));
    function update() {
      const bottom = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
      const section = sections.filter(el => el.getBoundingClientRect().top <= window.innerHeight * .32).pop();
      setActive(bottom ? 'contact' : section?.id || 'home');
    }
    const desktop = window.matchMedia('(min-width: 768px)');
    update();
    desktop.addEventListener('change', close);
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      desktop.removeEventListener('change', close);
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);

  useEffect(() => {
    if (!expanded && !mobile) return;
    function outside(e: Event) {
      if (!bar.current?.contains(e.target as Node)) close();
    }
    function escape(e: KeyboardEvent) {
      if (e.key !== 'Escape') return;
      if (expanded) {
        setExpanded(false);
        projects.current?.focus();
      } else {
        close();
        burger.current?.focus();
      }
    }
    document.addEventListener('pointerdown', outside);
    document.addEventListener('focusin', outside);
    document.addEventListener('keydown', escape);
    return () => {
      document.removeEventListener('pointerdown', outside);
      document.removeEventListener('focusin', outside);
      document.removeEventListener('keydown', escape);
    };
  }, [expanded, mobile]);

  function navigate(e: MouseEvent<HTMLAnchorElement>) {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    const hash = e.currentTarget.hash;
    const target = document.getElementById(hash.slice(1));
    if (!target) return;
    e.preventDefault();
    close();
    if (window.location.hash !== hash) history.pushState(null, '', hash);
    requestAnimationFrame(() => {
      const far = Math.abs(target.getBoundingClientRect().top) > window.innerHeight * 2;
      target.scrollIntoView({ behavior: far ? 'instant' : 'auto' });
      target.setAttribute('tabindex', '-1');
      target.focus({ preventScroll: true });
    });
  }

  return (
    <nav ref={bar} className={'site-menu classic' + (mobile ? ' phone-menu' : '')} aria-label="Hauptnavigation">
      <button ref={burger} type="button" className="nav-burger" aria-controls="nav-links"
        aria-label={mobile ? 'Menü schließen' : 'Menü öffnen'} aria-expanded={mobile}
        onClick={() => mobile ? close() : setMobile(true)}>
        {mobile ? <X /> : <Menu />}
      </button>
      <ul className="nav-links" id="nav-links">
        {menuItems.map(([id, label]) => {
          const selected = id === active || (id === 'projects' && projectSections.has(active));
          return (
            <li key={id} className={selected ? 'nav-current' : undefined}>
              {selected && <motion.span className="nav-highlight" layoutId="activeTab"
                transition={{ type: 'spring', stiffness: 440, damping: 36 }} />}
              {id !== 'projects' ? (
                <a className="nav-link" href={'#' + id} onClick={navigate} aria-current={selected ? 'location' : undefined}>{label}</a>
              ) : <>
                <button ref={projects} type="button" className="nav-link" aria-expanded={expanded}
                  aria-controls="project-links" onClick={() => setExpanded(!expanded)}
                  onKeyDown={e => {
                    if (e.key === 'ArrowDown') {
                      e.preventDefault();
                      setExpanded(true);
                      requestAnimationFrame(() => bar.current?.querySelector<HTMLAnchorElement>('#project-links a')?.focus());
                    }
                  }}>
                  {label} <ChevronDown size={16} />
                </button>
                <div id="project-links" className="project-links" hidden={!expanded}>
                  <a className="project-index" href="#projects" onClick={navigate}>Selected projects <ArrowUpRight size={18} /></a>
                  {groups.map(group => (
                    <div className="nav-group" key={group.id}>
                      <a className="nav-category" href={'#' + group.id} onClick={navigate}>
                        {group.label} <ArrowUpRight size={15} />
                      </a>
                      {group.projects.map(project => (
                        <a key={project.id} href={'#' + project.id} onClick={navigate}
                          aria-current={active === project.id ? 'location' : undefined}>
                          <img src={media(project.thumbnail)} alt="" loading="lazy" />
                          {project.headline.join(' ')}
                        </a>
                      ))}
                    </div>
                  ))}
                </div>
              </>}
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
