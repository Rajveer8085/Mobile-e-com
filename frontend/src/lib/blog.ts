export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  cover: string;
  author: string;
  date: string; // ISO
  readMins: number;
  tag: string;
  /** Simple HTML body (trusted, authored in-repo). */
  body: string;
}

// Authored in-repo (no CMS yet). Swap for a CMS/DB later if needed.
export const POSTS: BlogPost[] = [
  {
    slug: 'how-to-choose-the-right-phone-case',
    title: 'How to choose the right phone case in 2026',
    excerpt: 'Clear, silicone, leather or rugged? A simple guide to picking the cover that fits your phone and your lifestyle.',
    cover: 'https://picsum.photos/seed/blog-choose/1200/675',
    author: 'CoverKart Team',
    date: '2026-05-28',
    readMins: 5,
    tag: 'Guides',
    body: `
      <p>Your phone case is the one accessory you touch hundreds of times a day. Picking the right one is about balancing <strong>protection, feel and looks</strong>. Here is how we think about it.</p>
      <h2>1. Match the case to your lifestyle</h2>
      <p>If you are often outdoors or on a bike, a <strong>rugged case</strong> with raised edges and reinforced corners is worth it. If you mostly work at a desk, a slim <strong>clear</strong> or <strong>silicone</strong> case keeps things light.</p>
      <h2>2. Consider the material</h2>
      <ul>
        <li><strong>Polycarbonate (clear):</strong> shows off your phone, stays slim.</li>
        <li><strong>Liquid silicone:</strong> grippy, soft-touch, fingerprint resistant.</li>
        <li><strong>Leather:</strong> premium feel, ages beautifully.</li>
        <li><strong>TPU + PC (rugged):</strong> maximum drop protection.</li>
      </ul>
      <h2>3. Don't forget the fit</h2>
      <p>A great case has precise cutouts for every button, port and camera, plus a raised lip to protect the screen and lenses. Every CoverKart cover is modelled to the exact phone.</p>
      <p>Still unsure? Start with our <a href="/products">bestsellers</a> — they are loved for a reason.</p>
    `,
  },
  {
    slug: 'do-clear-cases-turn-yellow',
    title: 'Do clear cases really turn yellow? Here is the truth',
    excerpt: 'Yellowing is real — but avoidable. What causes it and how modern anti-yellowing coatings fix the problem.',
    cover: 'https://picsum.photos/seed/blog-yellow/1200/675',
    author: 'Meera Kapoor',
    date: '2026-05-12',
    readMins: 4,
    tag: 'Care',
    body: `
      <p>Older clear cases yellowed because of cheap TPU reacting with UV light, heat and oils from your hands. The good news: materials have improved a lot.</p>
      <h2>What causes yellowing</h2>
      <p>UV exposure and oxidation break down soft plastics over time. Heat from charging and sunlight speeds it up.</p>
      <h2>How we prevent it</h2>
      <p>Our clear cases use a hard-coated, anti-yellowing polycarbonate back with a treated bumper. They stay clearer for far longer than standard TPU.</p>
      <h2>Keep yours clear</h2>
      <ul>
        <li>Wipe it down weekly with mild soap and water.</li>
        <li>Avoid leaving the phone in direct sun for hours.</li>
        <li>Replace the case if it picks up deep scratches.</li>
      </ul>
    `,
  },
  {
    slug: 'rugged-vs-slim-cases',
    title: 'Rugged vs slim: which protection level do you need?',
    excerpt: 'Drop ratings explained, plus how to decide between everyday slimness and maximum protection.',
    cover: 'https://picsum.photos/seed/blog-rugged/1200/675',
    author: 'Rohit Desai',
    date: '2026-04-30',
    readMins: 6,
    tag: 'Guides',
    body: `
      <p>“Military-grade” gets thrown around a lot. Here is what actually matters when you compare protection.</p>
      <h2>Understanding drop ratings</h2>
      <p>A 3-metre drop rating means the case was tested to survive repeated drops from that height onto a hard surface. Higher is better — but usually means more bulk.</p>
      <h2>When slim is enough</h2>
      <p>For most people, a quality slim case with a raised lip handles everyday waist-height drops just fine.</p>
      <h2>When to go rugged</h2>
      <p>Active lifestyle, kids, construction sites, frequent travel — a rugged case is cheap insurance for an expensive phone.</p>
    `,
  },
];

export const getPost = (slug: string) => POSTS.find((p) => p.slug === slug);
