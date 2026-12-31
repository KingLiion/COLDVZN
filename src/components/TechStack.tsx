// The last value compensates for transparent padding around each supplied logo.
const tools = [
  { name: 'Blender', logo: 'Blender_logo_no_text.svg.png', scale: 1.14 },
  { name: '3ds Max', logo: 'autodesk-3ds-max-product-icon-1282x.png', scale: 1 },
  { name: 'Maya', logo: 'Mayalogo.png', scale: 1.31 },
  { name: 'Unreal Engine', logo: 'icons8-unreal-engine-500.png', scale: 1.14 },
  { name: 'ZBrush', logo: 'zbrush.svg', scale: 1.05 },
  { name: 'Substance Painter', logo: 'painterlogo.png', scale: 1.41 },
  { name: 'Substance Designer', logo: 'designerlogo.png', scale: 1.32 },
  { name: 'Creative Cloud', logo: 'Adobe_Creative_Cloud_rainbow_icon.svg.png', scale: 1.02 },
  { name: 'Photoshop', logo: 'adobe-tools.png', scale: 1 },
  { name: 'Figma', logo: 'icons8-figma-480.png', scale: 1.17 },
  { name: 'Canva', logo: 'canvalogo.png', scale: 1.16 },
  { name: 'Microsoft Office', logo: 'MSOffice.png', scale: 1 },
];

export function TechStack() {
  return (
    <section id="tools" className="wrap section tools">
      <h2>Software &amp; Tools<span>.</span></h2>
      <ul className="logos">
        {tools.map(tool => (
          <li key={tool.name}>
            <span className="tool-icon">
              <img src={'/assets/' + tool.logo} alt="" loading="lazy"
                style={{ transform: `scale(${tool.scale})` }} />
            </span>
            {tool.name}
          </li>
        ))}
      </ul>
    </section>
  );
}
