import { useId, useState } from 'react';
import { ArrowDownToLine, ArrowUpRight, MapPin, Minus, Plus } from 'lucide-react';

interface Entry {
  date?: string;
  title: string;
  place: string;
  detail: string;
  link?: [string, string];
}

const experience: Entry[] = [
  {
    date: '03/2025', title: 'VR Operator', place: 'Miniatur Wunderland · Hamburg',
    detail: 'Ich betreue die Gäste bei ihren VR-Erlebnissen, warte die Technik und übernehme die Tagesleitung.',
  },
  {
    date: '10/2024 – 01/2025', title: '3D Artist', place: 'VBS Digital GmbH · Wiesbaden',
    detail: 'Bei VBS Digital habe ich 3D-Visualisierungen und Renderings erstellt sowie Animationen und Grafiken gestaltet.',
  },
  {
    date: '2023 – 2024', title: 'Praktikum im 3D-Design', place: 'Rückwand24',
    detail: 'Für Kundenprojekte habe ich Designs entwickelt und Produkte in unterschiedlichen Wohnräumen visualisiert.',
  },
  {
    date: '09/2021 – 04/2022', title: 'Produktentwicklung', place: 'BeerBaller GmbH · Darmstadt',
    detail: 'Von der ersten Spielidee bis zur fertigen Verpackung habe ich zwei Produkte mitentwickelt und die Logos und das Spieldesign gestaltet.',
    link: ['BuzzCups ansehen', '#buzz-cups'],
  },
  {
    date: '01/2017', title: 'Verlagspraktikum', place: 'Flummi Verlag · Wiesbaden',
    detail: 'Im Verlag habe ich Texte geschrieben, Seiten gestaltet und Logos entworfen.',
  },
];

const education: Entry[] = [
  {
    date: '06/2023', title: 'Bachelor of Arts (Hons.)', place: 'SAE Institut · Frankfurt am Main',
    detail: 'Game Art und 3D Animation. Im Studium habe ich meine gestalterischen Techniken vertieft und gelernt, Projekte zu planen, Zielgruppen zu analysieren und Geschäftskonzepte zu entwickeln.',
  },
  {
    date: '09/2021', title: 'Diploma', place: 'SAE Institut · Frankfurt am Main',
    detail: 'Game Art und 3D Animation. Neben den Grundlagen der Gestaltung habe ich mich mit Modellierung, Rigging, Animation und Licht in Echtzeitumgebungen beschäftigt.',
  },
  {
    date: '2019', title: 'Abitur', place: 'Gymnasium',
    detail: 'Während der Schulzeit habe ich eine Ausbildung zum Mediator absolviert. Diese Erfahrung hilft mir, bei Konflikten im Team gemeinsam Lösungen zu finden.',
  },
];

const skills: Entry[] = [
  {
    title: '3D Design', place: 'Blender, 3ds Max, Maya, ZBrush, Substance 3D, Unreal Engine',
    detail: 'Ich modelliere und texturiere Objekte für Echtzeitumgebungen. Mit der Beleuchtung arbeite ich Oberflächen und kleine Gebrauchsspuren heraus.',
    link: ['London Street ansehen', '#london-street-ue5'],
  },
  {
    title: 'Grafikdesign', place: 'Illustrator, Photoshop, Figma, Canva',
    detail: 'Ich entwerfe Logos und Verpackungen und zeige mit 3D-Modellen, wie das fertige Produkt aussehen kann.',
    link: ['Pfanner Blueberry ansehen', '#pfanner-iced-tea'],
  },
  {
    title: 'Fotografie', place: 'Architektur, Landschaft und Street Photography',
    detail: 'Beim Fotografieren achte ich besonders auf Licht, Perspektive und die Linien, die den Blick durch ein Bild führen.',
    link: ['Zur Fotografie', '#photography'],
  },
  {
    title: 'Entwicklung', place: 'React, Three.js, WebGL, GLSL',
    detail: 'Im Browser mache ich 3D-Modelle interaktiv. Die Londoner Telefonzelle lässt sich direkt auf der Seite von allen Seiten betrachten.',
    link: ['Zum 3D-Modell', '#london-telephone-box'],
  },
];

const sections = ['Beruf', 'Ausbildung', 'Skills', 'Persönlich'];
const documents = [
  ['Lebenslauf', '/assets/Lebenslauf.pdf'],
  ['Arbeitszeugnis', '/assets/Arbeitszeugnis_Leon Kaltenschnee_signed (3).pdf'],
];

function Timeline({ entries }: { entries: Entry[] }) {
  const [selected, setSelected] = useState<number | null>(0);
  const id = useId();
  return (
    <ol className="career">
      {entries.map(({ date, title, place, detail, link }, index) => {
        const open = selected === index;
        return (
          <li key={title}>
            <button type="button" aria-expanded={open} aria-controls={id + index}
              onClick={() => setSelected(open ? null : index)}>
              <span>
                {date && <small>{date}</small>}
                <strong>{title}</strong>
                <span>{place}</span>
              </span>
              {open ? <Minus size={19} /> : <Plus size={19} />}
            </button>
            <div className="career-detail" id={id + index} hidden={!open}>
              <p>{detail}</p>
              {link && <a href={link[1]}>{link[0]} <ArrowUpRight size={16} /></a>}
            </div>
          </li>
        );
      })}
    </ol>
  );
}

export function About() {
  const [section, setSection] = useState(0);
  return (
    <section id="about" aria-labelledby="about-title">
      <div className="resume wrap">
        <div className="resume-profile">
          <div className="resume-portrait">
            <img src="/portfolio/portrait.webp" alt="Leon Kaltenschnee" width="1067" height="1600" loading="lazy" />
            <div>
              <p><MapPin size={16} /> Hamburg, DE</p>
              <h3>Leon<br /><span>Kaltenschnee.</span></h3>
            </div>
          </div>
          <div className="resume-docs">
            {documents.map(([title, url]) => (
              <div key={url}>
                <a href={url} target="_blank" rel="noopener noreferrer">{title} <small>PDF</small></a>
                <a href={url} download aria-label={title + ' herunterladen'} title={title + ' herunterladen'}><ArrowDownToLine size={18} /></a>
              </div>
            ))}
          </div>
        </div>
        <div className="resume-body">
          <h2 id="about-title">About <span>Me.</span></h2>
          <p>Ich bin Leon, 3D Artist und Designer aus Hamburg. Ich gestalte Produkte und Räume, vom ersten Entwurf bis zur begehbaren 3D-Szene.</p>
          <div className="resume-nav" role="group" aria-label="Lebenslauf">
            {sections.map((label, index) => (
              <button type="button" key={label} aria-pressed={section === index} aria-controls="resume-content"
                onClick={() => setSection(index)}>{label}</button>
            ))}
          </div>
          <div key={section} id="resume-content">
            {section < 3 ? <Timeline entries={[experience, education, skills][section]} /> : (
              <div className="personal">
                <h3>Meine Geschichte</h3>
                <p>Im Studium in Frankfurt habe ich entdeckt, wie viel mir das Gestalten von 3D-Objekten bedeutet. Mich interessieren besonders die kleinen Details. Wo ist der Lack am Türrahmen abgenutzt? Wie spiegelt sich das Straßenlicht auf dem nassen Pflaster?</p>
                <p>Diese Beobachtungen nehme ich auch beim Fotografieren mit. In meiner Freizeit spiele ich Geige, seit ich ein Kind bin. Animationsfilme und die Welten in Videospielen inspirieren mich immer wieder zu eigenen Szenen.</p>
                <a href="#contact">Kontakt aufnehmen <ArrowUpRight size={17} /></a>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
