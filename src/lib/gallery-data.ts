import m1 from "@/assets/m1.png";
import m3 from "@/assets/m3.png";
import m4 from "@/assets/m4.png";
import m5 from "@/assets/m5.png";
import m6 from "@/assets/m6.png";
import m7 from "@/assets/m7.png";
import m8 from "@/assets/m8.png";
import m9 from "@/assets/m9.png";
import m10 from "@/assets/m10.png";
import m11 from "@/assets/m11.png";
import m12 from "@/assets/m12.png";
import feet1 from "@/assets/feet-1.jpg";

export type CardAspect = "tall" | "wide" | "square" | "standard";

export type GalleryItem = {
  id: string;
  src: string;
  alt: string;
  title: string;
  category: string;
  type: string;
  aspect?: CardAspect;
  tag?: string;
};

export const GALLERY_CATEGORIES = [
  "All",
  "Bridal",
  "Arabic",
  "Engagement",
  "Baby Shower",
  "Traditional",
  "Minimal",
  "Festival",
  "Feet Mehndi",
] as const;

export const GALLERY: GalleryItem[] = [
  {
    id: "g1",
    src: m1,
    alt: "Royal bridal mehndi design by Punam Mehandi Art's",
    title: "Royal Bridal Signature",
    category: "Bridal",
    type: "Full Bridal Coverage",
    aspect: "tall",
    tag: "Featured Bridal",
  },
  {
    id: "g2",
    src: m8,
    alt: "Intricate bridal palms and forearms by Punam Mehandi Art's",
    title: "Heritage Bridal Palms",
    category: "Bridal",
    type: "Full Hand Bridal",
    aspect: "standard",
    tag: "Top Pick",
  },
  {
    id: "g3",
    src: m3,
    alt: "Graceful engagement ceremony mehndi design",
    title: "Engagement Grace & Ring Glow",
    category: "Engagement",
    type: "Engagement Special",
    aspect: "square",
  },
  {
    id: "g4",
    src: m4,
    alt: "Heritage traditional paisley and floral mehndi pattern",
    title: "Heritage Paisley Work",
    category: "Traditional",
    type: "Traditional Indian",
    aspect: "tall",
    tag: "Traditional",
  },
  {
    id: "g5",
    src: m9,
    alt: "Special festive and ceremonial mehndi design",
    title: "Sangeet Celebrations",
    category: "Festival",
    type: "Festive Special",
    aspect: "wide",
  },
  {
    id: "g6",
    src: m5,
    alt: "Delicate baby shower and festive celebration mehndi",
    title: "Motherhood & Celebration Bliss",
    category: "Baby Shower",
    type: "Baby Shower Special",
    aspect: "tall",
    tag: "Special",
  },
  {
    id: "g7",
    src: m6,
    alt: "Arabic flowing pattern with bold strokes and floral curves",
    title: "Modern Arabic Flow",
    category: "Arabic",
    type: "Arabic Style",
    aspect: "square",
  },
  {
    id: "g8",
    src: m10,
    alt: "Elaborate intricate mandala design by Punam Mehandi Art's",
    title: "Indo-Arabic Mandala Bloom",
    category: "Arabic",
    type: "Indo-Arabic",
    aspect: "tall",
  },
  {
    id: "g9",
    src: m7,
    alt: "Festive celebration mehndi for Teej, Karwa Chauth and Diwali",
    title: "Festive Splendour",
    category: "Festival",
    type: "Festive Mehndi",
    aspect: "standard",
  },
  {
    id: "g10",
    src: m11,
    alt: "Ring ceremony delicate engagement mehndi design",
    title: "Ring Ceremony Promise",
    category: "Engagement",
    type: "Engagement Design",
    aspect: "tall",
    tag: "Trending",
  },
  {
    id: "g11",
    src: m12,
    alt: "Delicate minimal and fine line celebration mehndi",
    title: "Delicate Fine Line Chic",
    category: "Minimal",
    type: "Minimal Design",
    aspect: "square",
  },
  {
    id: "g12",
    src: feet1,
    alt: "Bridal mehndi design on bride's feet with gold accents",
    title: "Bridal Feet Artistry",
    category: "Feet Mehndi",
    type: "Bridal Feet",
    aspect: "tall",
  },
];
