export type Project = {
  id: string;
  cardTitle: string;
  cardSubtitle: string;
  thumbnail: string;
  headline: [string, string];
  cover: string;
  title: string;
  subtitle: string;
  category: string;
  date: string;
  description: string;
  challenge: string;
  solution: string;
  results: string[];
  images: string[];
  captions: string[];
  technologies: string[];
};

export const media = (name: string) => `/portfolio/${name}.webp`;

export function imageSize(name: string) {
  switch (name) {
    case 'jade': case 'vein': case 'desert': case 'gold': case 'midnight': case 'grey':
      return { width: 1920, height: 1440 };
    case 'bath': case 'light': case 'mirrorbath': case 'living':
      return { width: 1920, height: 1207 };
    case 'london5': return { width: 1920, height: 749 };
    case 'london6': return { width: 1920, height: 1301 };
    case 'london8': return { width: 1739, height: 1920 };
    case 'package': return { width: 1252, height: 1920 };
    default: return { width: 1920, height: 1080 };
  }
}

export const threeDProjects: Project[] = [
  {
    id: "interior-visualization",
    cardTitle: "3D Interior & Product Visualization",
    cardSubtitle: "Tabletops and Countertops",
    thumbnail: "office",
    headline: ["Interior","Visualization"],
    cover: "kitchen",
    title: "3D Interior & Product Visualization – Tabletops and Countertops",
    subtitle: "Product Visualization",
    category: "Digital 3D",
    date: "June 2023 - December 2024",
    description: "This project was created during my work as a 3D Artist at Rückwand24 with the goal of realistically visualizing high-quality tabletops and countertops in interior scenes. The renderings were used for presenting materials and products to give clients a clear understanding of how surfaces integrate into real residential and working environments.",
    challenge: "Creating convincing product visualizations within realistic interior environments while maintaining both atmospheric design and clear product focus. The challenge was to develop scenes that not only showcase the product technically correctly but also make it emotionally compelling.",
    solution: "I developed a modular approach to scene construction, establishing clear design principles for contemporary Scandinavian interior styling. Each environment was carefully composed to balance aesthetic interior design with strong product emphasis. I used physically-based materials to achieve realistic surface responses, strategic lighting to guide viewer attention, and layered design elements (furniture, plants, artwork) that create familiar, contemporary spaces without distracting from the main product.",
    results: ["High-quality product visualizations for marketing materials","Professional interior staging for e-commerce and catalogs","Multiple scene variations showcasing product versatility","Production-ready assets for client presentations"],
    images: ["office","kitchen","room","table","desk","dining"],
    captions: ["Home office", "Open kitchen", "Dining space", "Kitchen island", "Desk detail", "Dining table"],
    technologies: ["Blender","Substance 3D Designer","Substance 3D Painter","Adobe Creative Suite","Photoshop"],
  },
  {
    id: "material-surface-visualization",
    cardTitle: "Material Visualization",
    cardSubtitle: "Contemporary Art",
    thumbnail: "vein",
    headline: ["Stone &","Marble"],
    cover: "jade",
    title: "3D Material & Surface Visualization – Stone Tabletops and Countertops",
    subtitle: "Material Visualization",
    category: "Digital 3D",
    date: "June 2023 - December 2024",
    description: "This project was developed during my work as a 3D Artist at Rückwand24 and focuses on the visualization of stone and marble surfaces used for tabletops and countertops. The goal was to create high-quality material presentations that clearly communicate color, pattern, and surface characteristics. The visualizations were designed to help customers understand how different materials look and behave in realistic interior environments.",
    challenge: "The main challenge was translating complex stone and marble materials into believable digital surfaces while preserving their natural variation, depth, and reflectivity. Each material has unique veins, color shifts, and surface characteristics that needed to be represented accurately. At the same time, the visualizations had to remain clear and consistent so that clients could easily compare different material options.",
    solution: "I developed a workflow focused on physically based material creation and clean product-focused scene composition. Using Substance 3D tools, I created and refined realistic stone materials with detailed surface maps controlling roughness, reflections, and microstructure. In Blender, I built simple but elegant interior contexts that provide scale and realism while keeping the material as the central visual element. Lighting setups were carefully designed to reveal surface details and highlight the natural patterns of the materials.",
    results: ["Realistic digital representations of multiple stone and marble materials","Clear visual comparison between different surface styles and colors","High-quality product imagery for marketing and online product catalogs","Production-ready assets for product presentation and customer visualization"],
    images: ["jade","vein","desert","gold","midnight","grey"],
    captions: ["Amazonia Jade", "Calacatta Vein", "Desert Brown", "Marble Gold", "Midnight Black", "Urban Grey"],
    technologies: ["Blender","Substance 3D Designer","Substance 3D Painter","Adobe Creative Suite","Photoshop"],
  },
  {
    id: "london-street-ue5",
    cardTitle: "London Street (UE5.1)",
    cardSubtitle: "Realtime Environment / Lighting",
    thumbnail: "london1",
    headline: ["London","Street"],
    cover: "london3",
    title: "Atmospheric Realtime Environment - London Street (UE5.1)",
    subtitle: "Real-time Environment / Lighting",
    category: "Digital 3D",
    date: "February 2026",
    description: "The goal of this project was the development of a high-quality real-time environment with a strong focus on lighting, material response, and atmosphere. A single consistent scene was iteratively reinterpreted through varying lighting and weather conditions (daylight, evening, fog and rain) to showcase mood, reflections and material response in Unreal Engine 5.1. Assets were produced with a production-oriented workflow prioritizing modularity and performance.",
    challenge: "Maintaining visual quality and performance in a real-time scene while achieving convincing material response (especially on wet surfaces) and atmospheric depth. The project required balancing asset reuse via modular building blocks and high-fidelity hero assets.",
    solution: "A modular street architecture enabled efficient asset reuse. Materials were authored in Substance Designer/Painter with deliberate roughness variation and localized wear. Lighting scenarios (warm/cold contrast, volumetric fog, and rain reflections) were iterated to define depth, guide the viewer and create distinct moods across the same geometry.",
    results: ["Featured on ArtStation","Production-ready modular environment","Optimized real-time rendering in UE5.1"],
    images: ["london1","london2","london3","london4","london5","london6","london7","london8"],
    captions: ["London street", "Underground at night", "Street lighting", "Wet pavement", "Asset breakdown", "Paving material", "Lighting study", "Modular façades"],
    technologies: ["Substance 3D Designer","Substance 3D Painter","3ds Max","Maya","Blender","Unreal Engine","Photoshop"],
  },
  {
    id: "mirror-product-visualization",
    cardTitle: "Mirror Product Visualization",
    cardSubtitle: "Reflective Surfaces",
    thumbnail: "mirror",
    headline: ["Mirror","Study"],
    cover: "bath",
    title: "3D Interior Visualization – Mirror Product Rendering",
    subtitle: "Product Visualization",
    category: "Digital 3D",
    date: "June 2023 - December 2024",
    description: `This project was created during my professional work as a 3D Artist at Rückwand24 and focuses on the realistic visualization of a decorative wall mirror within carefully designed interior environments. The goal was to present the mirror not as an isolated product, but as part of contemporary living spaces that communicate both function and atmosphere.

To achieve this, I developed several interior scenes including a bathroom and a living room environment. Each scene was designed to demonstrate how the mirror integrates naturally into modern interior design while maintaining a clear visual focus on the product itself. The renderings simulate real residential spaces and provide viewers with a realistic sense of scale, placement, and spatial interaction.

A major aspect of the project was the accurate representation of reflective surfaces and spatial depth. Mirrors are particularly challenging in 3D visualization because they require believable reflections of the surrounding environment while avoiding visual clutter or distracting elements. Therefore, the scenes were carefully structured to control what appears within the mirror reflection, ensuring that the reflections enhance the realism of the space without overwhelming the composition.

The visual style follows a contemporary interior design language commonly used in modern furniture catalogs and online product presentations. Recognizable design elements such as minimal furniture, soft lighting, plants, textured walls, and decorative accessories create an authentic lifestyle setting that helps customers imagine the product in their own homes.

The final renderings were used as high-quality product imagery for marketing and product presentation, demonstrating how professional 3D visualization can effectively communicate design, material quality, and spatial context to customers.`,
    challenge: `One of the main challenges of this project was achieving convincing mirror reflections within complex interior scenes while maintaining a clear and controlled visual composition.

Because mirrors reflect the entire surrounding environment, every object placed in the scene needs to be carefully considered. Uncontrolled reflections can easily create visual noise or distract from the main product. Additionally, the lighting needed to be carefully balanced so that the reflective surface behaves realistically while the surrounding interior remains visually appealing and readable.

Another challenge was maintaining the mirror as the visual focal point while still creating a believable interior environment that feels natural and lived in.`,
    solution: `To address these challenges, I developed a structured workflow focused on controlled scene composition, realistic lighting setups, and physically based materials.

First, I designed the interior environments in a modular way. Furniture, plants, and decorative objects were placed strategically so that they appear naturally within the mirror reflections without distracting from the product itself. This allowed the reflections to support the realism of the scene while maintaining visual clarity.

Within Blender, I used physically based rendering techniques to accurately simulate reflective surfaces and realistic material behavior. Lighting setups were carefully arranged using a combination of natural light sources and subtle interior lighting to create soft shadows and believable light distribution across the space.

Camera composition also played an important role in the final images. I selected angles that clearly present the mirror’s shape, frame, and placement while allowing the reflected environment to extend the perceived depth of the scene. By carefully balancing interior design, lighting, and reflection behavior, the final renders create a convincing and visually appealing product presentation.

This workflow demonstrates my ability to translate real-world interior design principles into digital environments and to produce production-ready visualizations suitable for marketing, e-commerce platforms, and professional product presentations.`,
    results: ["High-quality mirror product visualizations for marketing and online presentation","Realistic interior scenes demonstrating product placement and spatial interaction","Accurate handling of reflections and lighting within complex 3D environments","Professional visualization pipeline used in a real production environment"],
    images: ["mirrorbath","bath","light","living","mirror"],
    captions: ["Bathroom mirror", "Reflections", "Vanity lighting", "Living room", "Backlit mirror"],
    technologies: ["Blender","Substance 3D Designer","Substance 3D Painter","Adobe Creative Suite","Photoshop"],
  },
  {
    id: "london-telephone-box",
    cardTitle: "London Telephone Box",
    cardSubtitle: "Game Assets / Props",
    thumbnail: "booth1",
    headline: ["London","Telephone Box"],
    cover: "night",
    title: "London Telephone Box",
    subtitle: "Game Assets / Props",
    category: "Digital 3D",
    date: "July 2023",
    description: "As part of my Bachelor's project, titled \"Modern London Street,\" I had the exciting opportunity to create a contemporary London street in a 3D environment. During the implementation, I incorporated the famous red London telephone booth. These telephone booths have become an iconic symbol of the British capital, representing the charm and history of the city.",
    challenge: "In my project, I strived to capture the essence of modern London by meticulously designing the street with attention to detail. The inclusion of the red telephone booth was essential in conveying the character and ambiance of the cityscape.",
    solution: "By faithfully recreating this iconic element, I aimed to pay homage to its significance in the cultural fabric of London, utilizing high-quality texturing and precise modeling techniques to match real-world references.",
    results: ["Featured on ArtStation","Realistic Game Asset Creation","High-detail Hard Surface Modeling"],
    images: ["booth1","booth2","booth5","booth3","booth4"],
    captions: ["Telephone box", "Weathering detail", "High angle", "Mesh and normal map", "Texture layout"],
    technologies: ["Blender","Substance Painter","Unreal Engine","ZBrush"],
  },
];

export const graphicDesignProjects: Project[] = [
  {
    id: "buzz-cups",
    cardTitle: "BuzzCups - Party Game",
    cardSubtitle: "Product Design | Packaging & Branding",
    thumbnail: "buzz1",
    headline: ["BuzzCups","Party Game"],
    cover: "buzz1",
    title: "BuzzCups – A Fast-Paced Party Game",
    subtitle: "Game Design | Product Design | Packaging",
    category: "Game & Product Design",
    date: "November 2024",
    description: `BuzzCups is a party game concept that I developed from the initial idea to the final product design. The project combines game mechanics, visual design, and product development into one cohesive experience.

The core gameplay revolves around speed, pattern recognition, and quick decision-making. Players receive six colorful cups and must arrange them according to formations shown on shuffled cards. Once a player completes the correct configuration, they buzz in to claim the card. However, buzzing with the wrong formation results in losing a previously won card, adding tension and strategy to the fast-paced gameplay.

Beyond the mechanics, I designed the complete visual identity of the game. This includes the card system that communicates the formations clearly, the colorful cup design, and the packaging that reflects the energetic and social nature of the game.

The game features two gameplay modes: a Classic version focusing on two-dimensional formations and an Extreme version introducing additional spatial challenges such as pyramids, stacking variations, upside-down placements, and more complex spatial configurations. The goal was to create a simple concept that becomes increasingly challenging and engaging as players progress.`,
    challenge: "Developing a party game that is easy to understand but still dynamic and competitive, while designing a visual system that clearly communicates the gameplay mechanics. The challenge was balancing intuitive rules with visually clear card instructions and creating a cohesive product design that works both as a game and as a marketable product.",
    solution: "I developed the core game mechanics, designed the card system that visually communicates the required cup formations, and created the full product design including packaging and branding. The cards were designed to quickly communicate spatial arrangements through clear visual cues, while the packaging uses bold colors and dynamic typography to reflect the fast-paced nature of the game. By designing every element—from gameplay to visual communication—I created a cohesive game experience that is both intuitive and visually engaging.",
    results: ["Complete original party game concept developed","Custom card system designed for intuitive gameplay","Full product and packaging design created","Cohesive visual identity connecting gameplay and branding"],
    images: ["buzz1","buzz2","buzz3","buzz4","buzz5","buzz6","buzz7","buzz8"],
    captions: ["Game set", "Cups and buzzer", "Packaging", "Card designs", "Game components", "Box and contents", "Card set", "Game overview"],
    technologies: ["Illustrator","Photoshop","Product Design","Game Design"],
  },
  {
    id: "pfanner-iced-tea",
    cardTitle: "Pfanner Iced Tea – Blueberry",
    cardSubtitle: "Packaging Design | Competition Concept",
    thumbnail: "package",
    headline: ["Pfanner","Blueberry"],
    cover: "pfanner",
    title: "Pfanner Iced Tea – Blueberry",
    subtitle: "Packaging Design | Competition Concept",
    category: "Packaging",
    date: "September 2024",
    description: `This packaging design draft was created as part of an open design competition by Pfanner. The basis of the project was a predefined template structure consisting of the Pfanner logo, a vertical dividing line, and the basic lettering. These elements formed the design framework within which a free, independent interpretation could be developed.

The goal of my design was to portray the blueberry flavor emotionally and visually powerfully – deliberately detached from the classic core range. The focus was on a strong taste association, dynamism, and a high level of recognizability. Through intense color contrasts, a dense illustrative imagery, and dynamic compositions, freshness, fruitiness, and energy were to be conveyed.

A central concept of the design is the two‑sided logic of the packaging: the design is split in the middle so that each side functions as an independent product view. The two glasses pick up this idea and ensure that each side is perceived as a complete, balanced composition on the shelf.

Visually, the design combines illustrative elements with typographic areas and textures. The background typography is not primarily intended for readability, but serves as a graphic device to reinforce the varietal identity. The result is a visually loud, experimental packaging developed specifically for a competition and concept context.

Strengths of the design

- Independent, illustrative brand interpretation
- Strong communication of taste and freshness
- Bold color and imagery with high attention factor
- Clear conceptual idea through the two‑sided design
- Conscious handling of predefined brand elements

Tools & implementation

Adobe Illustrator
Developed vector elements, typography, layout structure, and graphic details

Adobe Photoshop
Image editing, illustration, color corrections, textures, and compositing

Project context

This project is to be understood as a conceptual competition design. It shows my approach to working with fixed brand guidelines and deliberately interpreting them creatively without losing their function or recognizability.`,
    challenge: "Working within strict brand guidelines while still producing something visually distinctive.",
    solution: "Exploited the two‑sided template to create a split composition and used bold colors to stand out.",
    results: ["Entered into competition","Positive feedback from peers"],
    images: ["package","pfanner"],
    captions: ["Packaging artwork", "Product mockup"],
    technologies: ["Illustrator","Photoshop"],
  },
];

export const booth = threeDProjects.find(project => project.id === 'london-telephone-box')!;

export const featured = [
  ...threeDProjects.filter(({ id }) => ['interior-visualization', 'london-street-ue5', 'london-telephone-box'].includes(id)),
  ...graphicDesignProjects.slice(0, 2),
];
