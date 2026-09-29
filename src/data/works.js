export const INDUSTRIES = ["Fashion", "Real Estate", "Healthcare", "Education", "F&B", "Others"];

// TODO: confirm the category list — the Figma only shows the closed dropdown
export const CATEGORIES = ["Films", "Design", "Social", "Digital", "Experiential"];

/*
 * Media items (banner and gallery) are either
 *   { type: "image", src, width, height, alt, position? }
 *   { type: "video", src, poster, width, height, alt }
 * Gallery items also take `layout`: "half" (square, two per row) or "full" (16:9, full width).
 * The banner shows a play button when it's a video; gallery videos loop muted while on screen.
 */

const CAPTION = {
  lines: ["Everybody was selling more space.", "So we decided to sell more time."],
  tag: "#GhostLogic:",
  tagline: "Elena and the art of Slow Living.",
};

const LOREM =
  "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Cras felis turpis, pretium sit amet dui eu, bibendum scelerisque urna. Vestibulum erat massa, mollis at ante sed, venenatis posuere lorem. Nullam cursus eros facilisis vulputate convallis. Cras odio nisl, mollis sit amet efficitur ac, euismod sit amet mi. Nullam vestibulum gravida mi nec tempus. Pellentesque habitant morbi tristique senectus et netus et malesuada fames ac turpis egestas. Pellentesque rutrum, quam in scelerisque porttitor, leo nisi rhoncus eros, at eleifend nisl nunc et metus. Sed et pellentesque massa. Phasellus a ultrices velit, eu pharetra eros. In id efficitur nunc. Duis a elementum dolor.";

const SHEIN_FIFA = {
  title: "SHEIN X FIFA",
  image: "/images/work-1.webp",
  imageWidth: 2752,
  imageHeight: 1536,
  imageAlt: "Fan in a Brasil FIFA World Cup jersey celebrating on a sofa",
  imagePosition: "center 34%",
  ...CAPTION,
  description: LOREM,
  details: { Client: "SHEIN", Year: "2026", Deliverables: "Film, social, OOH" },
  // TODO: add `src` of the campaign film to turn this into a playable video banner
  banner: {
    type: "image",
    src: "/images/work-1.webp",
    width: 2752,
    height: 1536,
    alt: "Fan in a Brasil FIFA World Cup jersey celebrating on a sofa",
    position: "center 34%",
  },
  gallery: [
    {
      layout: "half",
      type: "image",
      src: "/images/work/shein-x-fifa/gallery-1.webp",
      width: 1736,
      height: 1736,
      alt: "Rise and SHEIN — fan in an Argentina jersey, SHEIN × FIFA collection",
    },
    {
      layout: "half",
      type: "image",
      src: "/images/work/shein-x-fifa/gallery-1.webp",
      width: 1736,
      height: 1736,
      alt: "Rise and SHEIN — fan in an Argentina jersey, SHEIN × FIFA collection",
    },
    {
      layout: "full",
      type: "image",
      src: "/images/work/shein-x-fifa/gallery-2.webp",
      width: 1920,
      height: 1080,
      alt: "Rise and SHEIN — fan in a Brasil jersey, SHEIN × FIFA collection",
    },
  ],
};

const COME_HOME_TO_SINDH = {
  title: "Come Home\nto Sindh",
  image: "/images/work-2.webp",
  imageWidth: 1376,
  imageHeight: 768,
  imageAlt: "Come Home to Sindh book cover in ochre with blue ink",
  ...CAPTION,
  description: LOREM,
  details: { Client: "TBC", Year: "2026", Deliverables: "Book design" },
  banner: {
    type: "image",
    src: "/images/work-2.webp",
    width: 1376,
    height: 768,
    alt: "Come Home to Sindh book cover in ochre with blue ink",
  },
  gallery: [],
};

// Placeholder list mirroring the Figma, which repeats two projects.
// Replace with the real case studies and their tags. `id` is also the page slug (/work/<id>).
export const WORKS = [
  { id: "shein-x-fifa", industry: "Fashion", category: "Films", ...SHEIN_FIFA },
  { id: "come-home-to-sindh", industry: "Others", category: "Design", ...COME_HOME_TO_SINDH },
  { id: "shein-x-fifa-social", industry: "Fashion", category: "Social", ...SHEIN_FIFA },
  { id: "come-home-to-sindh-launch", industry: "Real Estate", category: "Design", ...COME_HOME_TO_SINDH },
];

export const getWork = (slug) => WORKS.find((work) => work.id === slug);

export const workHref = (work) => `/work/${work.id}`;
