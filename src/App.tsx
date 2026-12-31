import { useState } from 'react';
import { MotionConfig } from 'motion/react';
import { Navigation } from './components/Navigation';
import { Hero } from './components/Hero';
import { Gallery3D } from './components/Gallery3D';
import { TechStack } from './components/TechStack';
import { Projects } from './components/Projects';
import { Photography } from './components/Photography';
import { About } from './components/About';
import { Contact } from './components/Contact';
import { ModelViewer } from './components/MediaViewer';
import { graphicDesignProjects, threeDProjects } from './projects';
import './index.css';
import './styles/portfolio.css';
import './styles/articles.css';
import './styles/gallery.css';
import './styles/navigation.css';
import './styles/resume.css';

export default function App() {
  const [modelOpen, setModelOpen] = useState(false);
  const openModel = () => setModelOpen(true);
  const [interactive, setInteractive] = useState<boolean>();

  return (
    <MotionConfig reducedMotion="user">
      <Navigation />
      <main>
        <Hero interactive={interactive} onReady={setInteractive}
          onOpen={openModel} />
        <Gallery3D />
        <TechStack />
        <Projects id="3d-projects" title="3D Projects" projects={threeDProjects}
          subtitle="Featured case studies of my 3D design work" onOpen={openModel} />
        <Projects id="graphic-design" title="Graphic Design" projects={graphicDesignProjects}
          subtitle="Brand identities and visual communication projects" onOpen={openModel} />
        <Photography />
        <About />
      </main>
      <Contact />
      {modelOpen && <ModelViewer onClose={() => setModelOpen(false)} />}
    </MotionConfig>
  );
}
