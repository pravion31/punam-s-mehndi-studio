import bridal1 from "@/assets/hero-bridal.jpg";
import bridal2 from "@/assets/bridal-2.jpg";
import arabic1 from "@/assets/arabic-1.jpg";
import arabic2 from "@/assets/arabic-2.jpg";
import engagement1 from "@/assets/engagement-1.jpg";
import babyshower1 from "@/assets/babyshower-1.jpg";
import traditional1 from "@/assets/traditional-1.jpg";
import minimal1 from "@/assets/minimal-1.jpg";
import festival1 from "@/assets/festival-1.jpg";
import feet1 from "@/assets/feet-1.jpg";
import haldi1 from "@/assets/haldi-1.jpg";
import birthday1 from "@/assets/birthday-1.jpg";
import group1 from "@/assets/group-1.jpg";
import family1 from "@/assets/family-1.jpg";
import artist from "@/assets/artist-applying.jpg";

export type GalleryItem = {
  id: string;
  src: string;
  alt: string;
  title: string;
  category: string;
  type: string;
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
    src: bridal1,
    alt: "Bridal mehndi design on a bride's hands resting on burgundy silk",
    title: "Royal Bridal Hands",
    category: "Bridal",
    type: "Full Bridal Coverage",
  },
  {
    id: "g2",
    src: arabic1,
    alt: "Bold Arabic mehndi floral design on the back of a hand",
    title: "Arabic Vine Flow",
    category: "Arabic",
    type: "Arabic Style",
  },
  {
    id: "g3",
    src: engagement1,
    alt: "Engagement mehndi design on a hand wearing a diamond ring",
    title: "Ring Ceremony Grace",
    category: "Engagement",
    type: "Engagement Design",
  },
  {
    id: "g4",
    src: traditional1,
    alt: "Traditional Indian mehndi with paisley motifs on hands and forearms",
    title: "Paisley Heritage",
    category: "Traditional",
    type: "Traditional Indian",
  },
  {
    id: "g5",
    src: babyshower1,
    alt: "Baby shower mehndi with motherhood motifs",
    title: "Motherhood Motifs",
    category: "Baby Shower",
    type: "Baby Shower Special",
  },
  {
    id: "g6",
    src: minimal1,
    alt: "Minimal fine-line floral mehndi design on a hand",
    title: "Fine Line Bloom",
    category: "Minimal",
    type: "Minimal Design",
  },
  {
    id: "g7",
    src: festival1,
    alt: "Festival mehndi on hands holding a brass diya with marigolds",
    title: "Festival of Lights",
    category: "Festival",
    type: "Festive Mehndi",
  },
  {
    id: "g8",
    src: feet1,
    alt: "Bridal mehndi design on a bride's feet with gold anklets",
    title: "Bridal Feet Artistry",
    category: "Feet Mehndi",
    type: "Bridal Feet",
  },
  {
    id: "g9",
    src: bridal2,
    alt: "Detailed bridal mehndi with bride motif on palms and forearms",
    title: "The Bride Portrait",
    category: "Bridal",
    type: "Story Bridal Design",
  },
  {
    id: "g10",
    src: arabic2,
    alt: "Indo-Arabic mandala mehndi design on a hand",
    title: "Mandala Indo-Arabic",
    category: "Arabic",
    type: "Indo-Arabic",
  },
  {
    id: "g11",
    src: haldi1,
    alt: "Bride at haldi ceremony with mehndi covered hands",
    title: "Haldi Morning",
    category: "Traditional",
    type: "Haldi Function",
  },
  {
    id: "g12",
    src: family1,
    alt: "Two pairs of hands with matching delicate mehndi designs",
    title: "Sisters in Sync",
    category: "Minimal",
    type: "Family Function",
  },
  {
    id: "g13",
    src: birthday1,
    alt: "Simple elegant mehndi design for a birthday celebration",
    title: "Birthday Delicate",
    category: "Minimal",
    type: "Celebration Design",
  },
  {
    id: "g14",
    src: group1,
    alt: "Group of wedding guests showing their mehndi designs together",
    title: "Guest Mehndi Circle",
    category: "Festival",
    type: "Group Booking",
  },
  {
    id: "g15",
    src: artist,
    alt: "Mehndi artist applying a henna design with a cone",
    title: "In the Making",
    category: "Traditional",
    type: "Behind the Art",
  },
  {
    id: "g16",
    src: engagement1,
    alt: "Elegant engagement mehndi pattern with rose petals",
    title: "Petal Promise",
    category: "Engagement",
    type: "Engagement Design",
  },
  {
    id: "g17",
    src: babyshower1,
    alt: "Baby shower mehndi with tiny baby foot motifs",
    title: "Little Footprints",
    category: "Baby Shower",
    type: "Baby Shower Special",
  },
  {
    id: "g18",
    src: feet1,
    alt: "Traditional mehndi anklet design on feet",
    title: "Anklet Pattern",
    category: "Feet Mehndi",
    type: "Feet Design",
  },
];
