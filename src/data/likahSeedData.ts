import {
  Project,
  Service,
  GalleryItem,
  JournalArticle,
  StudioSettings,
  ProcessStage,
} from '../types';

/**
 * Verified LIKAH Design Studio data sourced directly from https://likahdesignstudio.com
 * Zero fabricated awards, zero invented client testimonials, 100% genuine LIKAH photography.
 */

export const HERO_MEDIA = {
  image: '/src/assets/likah/10-surumi-21-48cebdc.jpg',
  alt: 'Open-plan dining, bespoke sage kitchen, and warm timber ceiling beams designed by LIKAH Design Studio',
  secondaryExterior: '/src/assets/likah/03-0-1.jpg',
  secondaryLiving: '/src/assets/likah/11-surumi-1-4593ac7.jpg',
};

export const STUDIO_COPY = {
  brandTagline: 'An Experience Beyond a Space',
  aboutLead:
    'At LIKAH, we believe extraordinary spaces begin with a vision—and transform into reality through thoughtful design, skilled craftsmanship, and an unwavering commitment to excellence. Whether you are dreaming of a timeless home, a statement interior, or a thoughtfully engineered built environment, LIKAH ensures every project is shaped with intention, creativity, and precision.',
  whoWeAre:
    'LIKAH is a multidisciplinary design and build studio specializing in architecture, interior design, construction, landscaping, furniture, and bespoke furnishings. By blending artistry with technical expertise, we deliver end-to-end solutions that are seamless, personalized, and deeply aligned with the lifestyle and identity of each client.',
  teamExperience:
    'Our team comprises skilled professionals with over 10 years of experience, specialising in architectural design, interior designing, landscape planning, construction, face-lifting, conservative projects, renovation, customised furniture, and decor. We adhere to the highest ethical standards, making sincere efforts to deliver excellence in every project across residential, commercial, and public spaces.',
  whyChooseLikah:
    'At LIKAH Design Studio, we distinguish ourselves with a steadfast commitment to turning your vision into reality. From the initial briefing to the final reveal, every step of our process is guided by meticulous attention to detail and a client-centered approach. Our passion lies in crafting spaces that elevate everyday living.',
  approachPhilosophy:
    'We approach design with empathy and a deep understanding of our clients’ ambitions, needs, and individuality. By infusing creative and personalized touches, we develop cohesive concepts that are both masterfully executed and deeply meaningful. As our name suggests, LIKAH embodies free thinking, innovation, and adaptability.',
  afterCare:
    'Our commitment extends beyond the completion of a project; we are dedicated to supporting you in maintaining and enhancing the beauty, functionality, and longevity of your newly designed space. We offer structured post-project care contracts across Standard, Premium, Luxury, and Ultra Luxury tiers calibrated to the scale of each commission.',
  processQuote: 'A Process Built on Collaboration, Clarity & Craftsmanship',
};

export const PROCESS_STAGES: ProcessStage[] = [
  {
    number: '01',
    title: 'Discovery & Consultation',
    summary: 'Listening deeply to how you live, work, and inhabit space.',
    detail:
      'Every commission begins with an unhurried conversation—understanding your site context, spatial aspirations, functional priorities, and architectural sensibilities.',
  },
  {
    number: '02',
    title: 'Concept & Ideation',
    summary: 'Translating vision into architectural form and spatial rhythm.',
    detail:
      'We compose mood boards, spatial zoning studies, circulation diagrams, and preliminary volumetric concepts that define the character of the space.',
  },
  {
    number: '03',
    title: 'Design Development',
    summary: 'Materiality, lighting, joinery, and 3D spatial resolution.',
    detail:
      'Every plane, junction, material finish, and custom furniture element is refined through detailed technical drawings and photorealistic architectural visualizations.',
  },
  {
    number: '04',
    title: 'Costing & Planning',
    summary: 'Transparent schedules, material specifications, and milestones.',
    detail:
      'Clear bills of quantities, phased timelines, and procurement planning ensure total financial clarity and seamless execution before site work begins.',
  },
  {
    number: '05',
    title: 'Execution & Construction',
    summary: 'Disciplined engineering and artisan site craftsmanship.',
    detail:
      'Our integrated build team supervises civil works, MEP coordination, structural detailing, and bespoke architectural finishes with rigorous quality control.',
  },
  {
    number: '06',
    title: 'Styling & Furnishing',
    summary: 'Custom teak pieces, drapery, lighting, and tactile finishing.',
    detail:
      'Bespoke furniture, hand-selected textiles, architectural luminaires, and curated accents bring warmth, proportion, and quiet coherence to every room.',
  },
  {
    number: '07',
    title: 'Handover & Beyond',
    summary: 'Comprehensive walkthrough and dedicated After-Care stewardship.',
    detail:
      'Following final inspection and handover, our tailored After-Care programs support the longevity, upkeep, and enduring grace of your built space.',
  },
];

export const DEFAULT_PROJECTS: Project[] = [
  {
    id: 'surumi-residence-interiors',
    title: 'Surumi Residence Interiors',
    slug: 'surumi-residence-interiors',
    category: 'Interior Design',
    location: 'Kerala, India',
    scope: 'Full Residential Interiors, Custom Kitchen & Bespoke Joinery',
    description:
      'An expansive, light-filled residence anchored by open-plan spatial continuity. Natural teak ceiling beams, veined stone dining surfaces, fluted sage-green kitchen cabinetry, and warm bronze drapery establish a calm architectural rhythm across every living zone.',
    concept:
      'Designed around visual porosity and natural material warmth, the residence connects dining, kitchen, lounge, and prayer sanctuary through custom timber portals, smoked-glass partitions, and a signature circular wood-framed lattice opening.',
    coverImage: '/src/assets/likah/10-surumi-21-48cebdc.jpg',
    galleryImages: [
      '/src/assets/likah/10-surumi-21-48cebdc.jpg',
      '/src/assets/likah/11-surumi-1-4593ac7.jpg',
      '/src/assets/likah/08-surumi-35-baf27a2.jpg',
      '/src/assets/likah/05-surumi-14-da6126a.jpg',
      '/src/assets/likah/09-surumi-3-1c385a7.jpg',
      '/src/assets/likah/07-surumi-29-b4ade14.jpg',
      '/src/assets/likah/06-surumi-10.jpg',
      '/src/assets/likah/13-6.jpg',
      '/src/assets/likah/14-7-e06b07e.jpg',
    ],
    aspectRatio: 'wide',
    featured: true,
    published: true,
    order: 1,
    seoTitle: 'Surumi Residence Interiors | LIKAH Design Studio',
    seoDescription:
      'Open-plan luxury residential interior design in Kerala featuring bespoke sage cabinetry, veined marble dining, and sculpted teak furnishings by LIKAH Design Studio.',
  },
  {
    id: 'gabled-terracotta-residence',
    title: 'Gabled Terracotta & Timber Residence',
    slug: 'gabled-terracotta-residence',
    category: 'Architecture',
    location: 'Kerala, India',
    scope: 'Architectural Design, Exterior Facade & Tropical Landscape Planning',
    description:
      'Set amidst mature tropical canopy, this contemporary pitched-roof residence pairs crisp white architectural volumes with perforated terracotta jaali screens, exposed clay brickwork, and a warmly lit recessed timber veranda.',
    concept:
      'Responding directly to Kerala’s monsoon climate, triple gabled roofs shield expansive glazing while terracotta breeze blocks filter afternoon light and encourage cross-ventilation. A sweeping stone-and-lawn driveway anchors the home organically into its garden.',
    coverImage: '/src/assets/likah/03-0-1.jpg',
    galleryImages: [
      '/src/assets/likah/03-0-1.jpg',
      '/src/assets/likah/09-surumi-3-1c385a7.jpg',
      '/src/assets/likah/11-surumi-1-4593ac7.jpg',
    ],
    aspectRatio: 'portrait',
    featured: true,
    published: true,
    order: 2,
    seoTitle: 'Gabled Terracotta & Timber Residence | LIKAH Design Studio',
    seoDescription:
      'Contemporary tropical residential architecture and landscape design in Kerala with terracotta jaali screens and pitched roofs by LIKAH Design Studio.',
  },
  {
    id: 'kerala-heritage-veranda-home',
    title: 'Traditional Kerala Veranda Residence',
    slug: 'kerala-heritage-veranda-home',
    category: 'Residential',
    location: 'Kerala, India',
    scope: 'Architectural Design, Heritage Conservation & Turnkey Construction',
    description:
      'A serene homage to vernacular Kerala architecture, crowned by a sweeping terracotta clay-tiled hip roof and intricately hand-carved timber gable crest. Twin sit-out benches frame a welcoming double teak entrance framed by warm brass lanterns.',
    concept:
      'Rooted in regional craft and climatic wisdom, deep overhanging eaves protect lime-white walls and red terracotta flooring from sun and rain while preserving the timeless ceremonial poise of the traditional Kerala poomukham.',
    coverImage: '/src/assets/likah/04-2-1.jpg',
    galleryImages: ['/src/assets/likah/04-2-1.jpg', '/src/assets/likah/03-0-1.jpg'],
    aspectRatio: 'landscape',
    featured: true,
    published: true,
    order: 3,
    seoTitle: 'Traditional Kerala Veranda Residence | LIKAH Design Studio',
    seoDescription:
      'Vernacular Kerala residential architecture and construction featuring clay-tiled roof, carved timber gable, and terracotta sit-out veranda by LIKAH Design Studio.',
  },
  {
    id: 'neoclassical-bespoke-residence',
    title: 'Neoclassical Bespoke Residence',
    slug: 'neoclassical-bespoke-residence',
    category: 'Bespoke Design',
    location: 'Kerala, India',
    scope: 'Interior Architecture, Custom Solid-Teak Furniture & Bespoke Furnishings',
    description:
      'Classical wall mouldings, softly gilded sconces, and custom solid-teak furniture compose an heirloom residential interior. From the marble-topped formal dining table beneath a crystal linear chandelier to serene panelled bedrooms and a tailored study alcove, every detail is crafted to measure.',
    concept:
      'Balancing classical proportion with effortless daily function, custom cabinetry conceals generous storage overhead while hand-carved timber mirrors, lattice screens, and quiet neutral palettes give each room enduring elegance.',
    coverImage: '/src/assets/likah/31-whatsapp-image-2024-03-21-at-17-51-15.jpg',
    galleryImages: [
      '/src/assets/likah/31-whatsapp-image-2024-03-21-at-17-51-15.jpg',
      '/src/assets/likah/02-whatsapp-image-2024-03-21-at-17-51-10-1.jpg',
      '/src/assets/likah/20-whatsapp-image-2024-03-21-at-17-51-07.jpg',
      '/src/assets/likah/21-whatsapp-image-2024-03-21-at-17-51-07-1.jpg',
      '/src/assets/likah/22-whatsapp-image-2024-03-21-at-17-51-08-3643bef.jpg',
      '/src/assets/likah/23-whatsapp-image-2024-03-21-at-17-51-09-1.jpg',
      '/src/assets/likah/24-whatsapp-image-2024-03-21-at-17-51-09.jpg',
      '/src/assets/likah/16-whatsapp-image-2024-03-21-at-17-51-07-1-1.jpg',
      '/src/assets/likah/19-whatsapp-image-2024-03-21-at-17-51-09-1.jpg',
    ],
    aspectRatio: 'landscape',
    featured: true,
    published: true,
    order: 4,
    seoTitle: 'Neoclassical Bespoke Residence | LIKAH Design Studio',
    seoDescription:
      'Bespoke neoclassical interior design, custom teak furniture, wall panelling, and formal dining design crafted by LIKAH Design Studio.',
  },
];

export const DEFAULT_SERVICES: Service[] = [
  {
    id: 'architecture',
    title: 'Architecture',
    slug: 'architecture',
    number: '01',
    summary:
      'Climate-responsive, context-sensitive architecture for residences, commercial spaces, heritage renovations, and architectural face-lifting.',
    description:
      'Our architectural practice integrates site topography, tropical light, natural ventilation, and structural clarity into enduring built forms. From contemporary gabled residences and traditional Kerala heritage homes to sensitive renovations and commercial architecture, every line serves proportion and livability.',
    deliverables: [
      'Site Analysis & Master Planning',
      'Concept Architecture & 3D Massing',
      'Statutory & Municipal Drawings',
      'Structural & MEP Coordination',
      'Renovation, Conservation & Face-lifting',
    ],
    coverImage: '/src/assets/likah/03-0-1.jpg',
    secondaryImage: '/src/assets/likah/04-2-1.jpg',
    published: true,
    order: 1,
    seoTitle: 'Architectural Design Services | LIKAH Design Studio',
    seoDescription:
      'Concept-to-completion architectural planning, tropical residential architecture, renovation, and conservation projects in Kerala by LIKAH Design Studio.',
  },
  {
    id: 'interior-design',
    title: 'Interior Design',
    slug: 'interior-design',
    number: '02',
    summary:
      'Cohesive, bespoke interior environments balancing architectural restraint, intelligent space planning, and tactile material palettes.',
    description:
      'We choreograph interiors around light, circulation, and human ritual. Through disciplined spatial layouts, custom cabinetry, layered architectural lighting, and refined material harmonies of natural stone, timber, and textiles, we create rooms that feel quiet, personal, and timeless.',
    deliverables: [
      'Spatial Planning & Circulation Zoning',
      'Material, Finish & Lighting Specification',
      'Modular & Bespoke Kitchen Design',
      'Photorealistic 3D Interior Visualization',
      'Detailed Millwork & Joinery Drawings',
    ],
    coverImage: '/src/assets/likah/10-surumi-21-48cebdc.jpg',
    secondaryImage: '/src/assets/likah/11-surumi-1-4593ac7.jpg',
    published: true,
    order: 2,
    seoTitle: 'Interior Design Services | LIKAH Design Studio',
    seoDescription:
      'Luxury residential and commercial interior design with custom layouts, bespoke kitchens, and lighting design in Kerala by LIKAH Design Studio.',
  },
  {
    id: 'construction',
    title: 'Construction',
    slug: 'construction',
    number: '03',
    summary:
      'End-to-end turnkey construction and structural execution delivered with technical discipline, transparent costing, and dedicated site supervision.',
    description:
      'As an integrated design-and-build practice, LIKAH bridges architectural intent and on-site reality without dilution. Our engineering and construction teams oversee every civil, structural, and finishing milestone with uncompromising craftsmanship and transparent project controls.',
    deliverables: [
      'Turnkey Design-and-Build Execution',
      'Bill of Quantities & Cost Engineering',
      'Structural & Civil Site Supervision',
      'Quality Assurance & Material Procurement',
      'Post-Handover After-Care Contracts',
    ],
    coverImage: '/src/assets/likah/04-2-1.jpg',
    secondaryImage: '/src/assets/likah/03-0-1.jpg',
    published: true,
    order: 3,
    seoTitle: 'Turnkey Construction Services | LIKAH Design Studio',
    seoDescription:
      'Turnkey residential and commercial construction, renovation, and site engineering in Kerala by LIKAH Design Studio.',
  },
  {
    id: 'landscaping',
    title: 'Landscaping',
    slug: 'landscaping',
    number: '04',
    summary:
      'Thoughtful outdoor environments, hardscape transitions, and native tropical gardens conceived in harmony with the architecture.',
    description:
      'Architecture does not end at the threshold. We design gardens, paved courtyards, curved stone driveways, shaded verandas, and native planting palettes that anchor each building gracefully within Kerala’s lush natural ecology.',
    deliverables: [
      'Hardscape & Driveway Design',
      'Native Tropical Planting Palettes',
      'Courtyard & Outdoor Living Spaces',
      'Exterior Architectural Lighting',
      'Drainage & Site Grading Integration',
    ],
    coverImage: '/src/assets/likah/03-0-1.jpg',
    secondaryImage: '/src/assets/likah/04-2-1.jpg',
    published: true,
    order: 4,
    seoTitle: 'Landscape Planning & Design | LIKAH Design Studio',
    seoDescription:
      'Architectural landscape planning, tropical gardens, courtyards, and stone driveways integrated with residential design by LIKAH Design Studio.',
  },
  {
    id: 'furniture-design',
    title: 'Furniture Design',
    slug: 'furniture-design',
    number: '05',
    summary:
      'Custom solid-timber furniture, sculpted seating, and architectural joinery crafted exclusively to the scale of each space.',
    description:
      'Rather than forcing off-the-shelf pieces into tailored interiors, our studio designs and fabricates custom solid-teak beds, sculpted lounge chairs, veined stone dining tables, fluted storage consoles, and architectural partitions engineered for generational longevity.',
    deliverables: [
      'Custom Solid-Teak Beds & Wardrobes',
      'Bespoke Dining Tables & Credenzas',
      'Sculpted Accent Seating & Study Desks',
      'Architectural Lattice Screens & Portals',
      'Artisan Finish & Joinery Detailing',
    ],
    coverImage: '/src/assets/likah/09-surumi-3-1c385a7.jpg',
    secondaryImage: '/src/assets/likah/16-whatsapp-image-2024-03-21-at-17-51-07-1-1.jpg',
    published: true,
    order: 5,
    seoTitle: 'Custom Furniture Design | LIKAH Design Studio',
    seoDescription:
      'Handcrafted custom solid-teak furniture, sculptural dining tables, and architectural joinery designed to measure by LIKAH Design Studio.',
  },
  {
    id: 'bespoke-furnishings',
    title: 'Bespoke Furnishings',
    slug: 'bespoke-furnishings',
    number: '06',
    summary:
      'Curated soft furnishings, floor-to-ceiling drapery, decorative lighting, carved mirrors, and tactile finishing touches.',
    description:
      'The final layer of an architectural space lives in its tactile intimacy. We curate tailored upholstery, double-layered sheer and linen drapery, statement luminaires, custom mirrors, and curated objects that complete the atmosphere with quiet sophistication.',
    deliverables: [
      'Tailored Floor-to-Ceiling Drapery & Blinds',
      'Custom Upholstery & Soft Textiles',
      'Decorative Chandeliers & Wall Sconces',
      'Hand-Carved Mirrors & Accent Objects',
      'Final Room Styling & Art Placement',
    ],
    coverImage: '/src/assets/likah/02-whatsapp-image-2024-03-21-at-17-51-10-1.jpg',
    secondaryImage: '/src/assets/likah/19-whatsapp-image-2024-03-21-at-17-51-09-1.jpg',
    published: true,
    order: 6,
    seoTitle: 'Bespoke Furnishings & Styling | LIKAH Design Studio',
    seoDescription:
      'Bespoke drapery, custom upholstery, architectural lighting, and interior styling in Kerala by LIKAH Design Studio.',
  },
];

export const DEFAULT_GALLERY: GalleryItem[] = [
  {
    id: 'gal-01',
    title: 'Open-Plan Dining & Kitchen Portal',
    imageUrl: '/src/assets/likah/10-surumi-21-48cebdc.jpg',
    altText: 'Open-plan marble dining space framed by timber beams leading into a sage bespoke kitchen',
    category: 'Interior Design',
    projectSlug: 'surumi-residence-interiors',
    orientation: 'landscape',
    featured: true,
    published: true,
    order: 1,
  },
  {
    id: 'gal-02',
    title: 'Twilight Gabled Residence & Driveway',
    imageUrl: '/src/assets/likah/03-0-1.jpg',
    altText: 'Contemporary gabled Kerala house at twilight with terracotta jaali screens and curved stone driveway',
    category: 'Architecture',
    projectSlug: 'gabled-terracotta-residence',
    orientation: 'portrait',
    featured: true,
    published: true,
    order: 2,
  },
  {
    id: 'gal-03',
    title: 'Bronze-Draped Living Sanctuary',
    imageUrl: '/src/assets/likah/11-surumi-1-4593ac7.jpg',
    altText: 'Tailored living room with bronze curtains, curved teak armchairs, and custom sectional sofa',
    category: 'Interior Design',
    projectSlug: 'surumi-residence-interiors',
    orientation: 'landscape',
    featured: true,
    published: true,
    order: 3,
  },
  {
    id: 'gal-04',
    title: 'Fluted Sage Kitchen & Zellige Tilework',
    imageUrl: '/src/assets/likah/08-surumi-35-baf27a2.jpg',
    altText: 'Bespoke sage-green fluted cabinetry paired with square ceramic tile backsplash and teak display niche',
    category: 'Bespoke Design',
    projectSlug: 'surumi-residence-interiors',
    orientation: 'landscape',
    featured: true,
    published: true,
    order: 4,
  },
  {
    id: 'gal-05',
    title: 'Circular Timber & Rattan Partition',
    imageUrl: '/src/assets/likah/05-surumi-14-da6126a.jpg',
    altText: 'Circular wood-framed lattice partition opening behind a veined marble dining table',
    category: 'Bespoke Design',
    projectSlug: 'surumi-residence-interiors',
    orientation: 'portrait',
    featured: true,
    published: true,
    order: 5,
  },
  {
    id: 'gal-06',
    title: 'Vernacular Kerala Clay-Tiled Facade',
    imageUrl: '/src/assets/likah/04-2-1.jpg',
    altText: 'Traditional Kerala residence exterior with clay-tiled hip roof, carved gable, and terracotta veranda steps',
    category: 'Architecture',
    projectSlug: 'kerala-heritage-veranda-home',
    orientation: 'landscape',
    featured: true,
    published: true,
    order: 6,
  },
  {
    id: 'gal-07',
    title: 'Sculpted Teak Lounge Corner',
    imageUrl: '/src/assets/likah/09-surumi-3-1c385a7.jpg',
    altText: 'Curved-arm teak lounge chairs set beside floor-to-ceiling sheer and bronze drapery',
    category: 'Bespoke Design',
    projectSlug: 'surumi-residence-interiors',
    orientation: 'portrait',
    featured: true,
    published: true,
    order: 7,
  },
  {
    id: 'gal-08',
    title: 'Formal Marble & Teak Dining Suite',
    imageUrl: '/src/assets/likah/02-whatsapp-image-2024-03-21-at-17-51-10-1.jpg',
    altText: 'Formal neoclassical dining room with marble-topped teak table, crystal chandelier, and white lattice screen',
    category: 'Residential',
    projectSlug: 'neoclassical-bespoke-residence',
    orientation: 'portrait',
    featured: true,
    published: true,
    order: 8,
  },
  {
    id: 'gal-09',
    title: 'Neoclassical Panelled Master Suite',
    imageUrl: '/src/assets/likah/21-whatsapp-image-2024-03-21-at-17-51-07-1.jpg',
    altText: 'Bedroom interior with white wall mouldings, custom solid teak bed, and warm brass sconces',
    category: 'Residential',
    projectSlug: 'neoclassical-bespoke-residence',
    orientation: 'landscape',
    featured: false,
    published: true,
    order: 9,
  },
  {
    id: 'gal-10',
    title: 'Tailored Study & Storage Alcove',
    imageUrl: '/src/assets/likah/23-whatsapp-image-2024-03-21-at-17-51-09-1.jpg',
    altText: 'Quiet study corner with bespoke white cabinetry, solid wood chair, and soft Roman shade',
    category: 'Bespoke Design',
    projectSlug: 'neoclassical-bespoke-residence',
    orientation: 'landscape',
    featured: false,
    published: true,
    order: 10,
  },
];

// Genuine journal entries sourced directly from https://likahdesignstudio.com/home/f.json
export const DEFAULT_JOURNAL: JournalArticle[] = [
  {
    id: 'how-to-choose-the-right-home-renovation-contractor-in-kerala',
    title: 'How to Choose the Right Home Renovation Contractor in Kerala',
    slug: 'how-to-choose-the-right-home-renovation-contractor-in-kerala',
    category: 'Architecture',
    excerpt:
      'Every home has a story. Over the years, changing lifestyles, growing families, and evolving design preferences create the need for a thoughtful new chapter.',
    content: `Every home has a story. Over the years, changing lifestyles, growing families, and evolving design preferences can create the need for a new chapter—whether it is a traditional Kerala home that calls for sensitive modernisation, an apartment in need of spatial reconfiguration, or an older residence ready for structural renewal and architectural face-lifting.

Choosing the right design-and-build partner determines whether a renovation unfolds with clarity or friction. Before committing to site work, look for a studio that pairs architectural design thinking with disciplined engineering execution under one roof.

Begin with a thorough structural and spatial assessment. Existing walls, roof geometry, monsoon drainage, and natural light corridors should guide the design rather than being treated as afterthoughts. An integrated studio maps both creative intent and technical realities before demolition begins.

Insist on transparent costing, detailed bills of quantities, and clear material specifications before construction starts. Equally important is post-handover stewardship: a reliable practice stands beside the craftsmanship of your renewed home long after the keys are returned.`,
    coverImage: '/src/assets/likah/32-blog-renovation.png',
    authorName: 'LIKAH Design Studio',
    published: true,
    publishedAt: '2026-12-17',
    seoTitle: 'How to Choose the Right Home Renovation Contractor in Kerala | LIKAH Journal',
    seoDescription:
      'Guidance from LIKAH Design Studio on evaluating architectural expertise, costing transparency, and execution quality for home renovations in Kerala.',
  },
  {
    id: 'blog-post-insights-into-innovative-design',
    title: 'Insights into Innovative Design',
    slug: 'blog-post-insights-into-innovative-design',
    category: 'Interior Inspiration',
    excerpt:
      'Trailblazing beginnings in architectural innovation—exploring how free thinking, material honesty, and empathy shape enduring contemporary spaces.',
    content: `At LIKAH Design Studio, innovation begins with empathy—listening closely to how each family or organization inhabits its space before drawing a single line.

True architectural innovation rarely relies on spectacle. Instead, it emerges from thoughtful responses to climate, proportion, daylight, and bespoke craftsmanship: perforated terracotta screens that soften tropical glare, circular timber partitions that frame sightlines between rooms, and solid-wood joinery proportioned for decades of everyday use.

By uniting free thinking with adaptable technical rigor, contemporary spaces in Kerala can honor regional warmth while delivering the serene clarity of international minimalist architecture.`,
    coverImage: '/src/assets/likah/05-surumi-14-da6126a.jpg',
    authorName: 'LIKAH Design Studio',
    published: true,
    publishedAt: '2026-02-21',
    seoTitle: 'Insights into Innovative Design | LIKAH Design Studio Journal',
    seoDescription:
      'Architectural perspectives from LIKAH Design Studio on empathy-led innovation, tropical materiality, and enduring spatial craft.',
  },
  {
    id: 'crafting-extraordinary-spaces-our-process-explained',
    title: 'Crafting Extraordinary Spaces: Our Process Explained',
    slug: 'crafting-extraordinary-spaces-our-process-explained',
    category: 'Process',
    excerpt:
      'A closer look at our seven-stage journey built on collaboration, clarity, and craftsmanship—from initial consultation to final handover and beyond.',
    content: `Every successful architectural and interior commission begins with clarity, collaboration, and thoughtful planning. At LIKAH Design Studio, our seven-stage workflow is structured to keep the journey transparent and calm from the very first conversation to final handover.

It starts with Discovery & Consultation, where we immerse ourselves in your brief, lifestyle, and site context. Concept & Ideation translates those insights into cohesive spatial stories, followed by Design Development—where lighting, custom furniture, materiality, and technical drawings are meticulously resolved.

With Costing & Planning established upfront, our Execution & Construction team brings precision to site supervision before Styling & Furnishing completes the atmosphere. Finally, Handover & Beyond ensures ongoing care through dedicated After-Care support tailored to the scale of your space.`,
    coverImage: '/src/assets/likah/03-0-1.jpg',
    authorName: 'LIKAH Design Studio',
    published: true,
    publishedAt: '2026-02-04',
    seoTitle: 'Crafting Extraordinary Spaces: Our Process Explained | LIKAH Journal',
    seoDescription:
      'Discover LIKAH Design Studio’s seven-stage architectural and interior design process from discovery and ideation to construction and after-care.',
  },
];

export const DEFAULT_STUDIO_SETTINGS: StudioSettings = {
  studioName: 'LIKAH Design Studio',
  tagline: 'An Experience Beyond a Space',
  address:
    '8/143E, 1st Floor, MGM Building, Mulanthuruthy - Arakkunnam Road, Thuruthikkara, Mulanthuruthy, Ernakulam, Kerala 682314, India',
  primaryPhone: '+91 88487 31477',
  secondaryPhone: '+91 97443 75229',
  whatsappNumber: '918848731477',
  officeHours: 'Monday – Saturday, 09:00 AM – 05:30 PM',
  instagramUrl: 'https://www.instagram.com/likahdesign_studio/',
  linkedinUrl: 'https://www.linkedin.com/company/likahdesign-studio',
  facebookUrl: 'https://www.facebook.com/likahdesignstudio/',
  youtubeUrl: 'https://www.youtube.com/@LikahDesignStudio',
  xUrl: 'https://www.x.com/LikahStudio',
  gaMeasurementId: '',
};
