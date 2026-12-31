import { ArrowUp, ArrowUpRight } from 'lucide-react';

const socialLinks = [
  ['ArtStation', 'https://www.artstation.com/leon_kaltenschnee'],
  ['LinkedIn', 'https://www.linkedin.com/in/leon-kaltenschnee-05a865286/'],
  ['Instagram', 'https://instagram.com/leoon.2001'],
  ['Discord', 'https://discordapp.com/users/leonkaltenschnee'],
];

export function Contact() {
  return (
    <footer id="contact">
      <div className="wrap section">
        <h2>Kontakt<span>.</span></h2>
        <div className="contact-links">
          <div>
            <a className="contact-mail" href="mailto:coldsnowleon@gmail.com">coldsnowleon@gmail.com <ArrowUpRight /></a>
            <a href="tel:+491721395432">+49 172 1395432</a>
          </div>
          <div className="socials">
            {socialLinks.map(([label, url]) => (
              <a key={label} href={url} target="_blank" rel="noopener noreferrer">{label} <ArrowUpRight size={16} /></a>
            ))}
          </div>
        </div>
        <div className="credits">
          <span>© {new Date().getFullYear()} Leon Kaltenschnee</span>
          <a href="#home">Nach oben <ArrowUp size={16} /></a>
        </div>
      </div>
    </footer>
  );
}
