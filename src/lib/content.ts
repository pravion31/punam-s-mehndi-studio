export type Testimonial = {
  name: string;
  occasion: string;
  quote: string;
};

export const TESTIMONIALS: Testimonial[] = [
  {
    name: "Shruti Deshmukh",
    occasion: "Bridal",
    quote:
      "The detailing was absolutely beautiful. Everyone loved the design and the entire experience was wonderful. My bridal mehndi looked exactly like I imagined.",
  },
  {
    name: "Aarti Kulkarni",
    occasion: "Engagement",
    quote:
      "Punam understood my style instantly. The engagement design was elegant, neat and perfect for my ring ceremony photos.",
  },
  {
    name: "Neha Sharma",
    occasion: "Baby Shower",
    quote:
      "She created such a thoughtful baby shower design with sweet little motifs. Very patient and so comfortable to sit with.",
  },
  {
    name: "Pooja Wankhade",
    occasion: "Festival",
    quote:
      "Booked for Karwa Chauth and the colour came out deep and rich. Clean lines and a lovely finish — will book again for Teej.",
  },
  {
    name: "Rutuja Patil",
    occasion: "Family Function",
    quote:
      "We booked group mehndi for the whole family. Everyone got a unique design and the timing was managed beautifully.",
  },
  {
    name: "Sneha Joshi",
    occasion: "Bridal",
    quote:
      "From consultation to the final design, everything felt personal. She added our initials so gracefully into the pattern.",
  },
  {
    name: "Kavita Raut",
    occasion: "Engagement",
    quote:
      "Very professional and calm throughout. The Arabic style she suggested suited my outfit perfectly.",
  },
  {
    name: "Manasi Ingle",
    occasion: "Baby Shower",
    quote:
      "Lovely experience for my godh bharai. Gentle, creative and the design stayed beautiful for days.",
  },
  {
    name: "Priya Tayde",
    occasion: "Family Function",
    quote:
      "She covered all our guests without rushing anyone. The designs were varied and everyone was happy.",
  },
];

export type Pkg = {
  name: string;
  price: string;
  note?: string;
  features: string[];
  cta: string;
  popular?: boolean;
};

export const PACKAGES: Pkg[] = [
  {
    name: "Arabic Mehndi",
    price: "₹400",
    features: ["Elegant Arabic design", "Suitable for small occasions", "Simple / medium coverage"],
    cta: "Book Now",
  },
  {
    name: "Engagement Package",
    price: "₹2,000",
    features: ["Engagement designs", "Custom pattern consultation", "Elegant hand coverage"],
    cta: "Book Engagement",
  },
  {
    name: "Baby Shower Package",
    price: "₹2,000",
    features: ["Customized motherhood design", "Baby-inspired motifs", "Personalization"],
    cta: "Book Baby Shower",
  },
  {
    name: "Bridal Package",
    price: "₹4,000",
    popular: true,
    features: [
      "Detailed bridal designs",
      "Hands",
      "Optional extended arms",
      "Feet designs",
      "Personalized names / initials",
      "Wedding motifs",
      "Custom pattern consultation",
    ],
    cta: "Get Bridal Quote",
  },
  {
    name: "Event / Group Package",
    price: "Custom Quote",
    note: "Tailored to your guest count",
    features: [
      "Multiple guests",
      "Family functions",
      "Wedding functions",
      "Large celebrations",
      "Group booking",
    ],
    cta: "Request Custom Quote",
  },
];

export const FAQS = [
  {
    q: "How early should I book bridal mehndi?",
    a: "For wedding season dates, it is best to enquire as early as possible — many brides reserve their date a few months in advance. Once your date is discussed, the slot is held according to the booking confirmation process.",
  },
  {
    q: "What is the starting price for bridal mehndi?",
    a: "Bridal mehndi starts from ₹4,000. The final price depends on design detail, coverage (hands, arms, feet), personalization and the venue.",
  },
  {
    q: "What is the Arabic mehndi starting price?",
    a: "Arabic mehndi starts from ₹400 and is ideal for simple occasions, guests and quick yet elegant designs.",
  },
  {
    q: "Do you provide engagement mehndi?",
    a: "Yes. Engagement mehndi starts from ₹2,000 and can be kept minimal or detailed, with initials and ring-ceremony friendly patterns.",
  },
  {
    q: "Do you provide baby shower mehndi?",
    a: "Yes. Baby shower mehndi starts from ₹2,000 with motherhood-inspired motifs, baby footprints and personalized elements.",
  },
  {
    q: "Can I share my own mehndi reference design?",
    a: "Absolutely. You are welcome to share reference images on WhatsApp. Your references help shape a design created especially for you.",
  },
  {
    q: "Do you travel to wedding venues?",
    a: "On-location service is available for selected home, venue and event bookings. Travel is discussed while confirming your booking based on distance and timing.",
  },
  {
    q: "Do you accept group bookings?",
    a: "Yes. Group and event bookings for wedding guests, family functions and gatherings are welcome. Share your guest count for a custom quote.",
  },
  {
    q: "Is advance payment required?",
    a: "Payment terms depend on the booking confirmation policy discussed for your date and event. This is shared clearly with you before your slot is reserved.",
  },
  {
    q: "How is the final price calculated?",
    a: "Final pricing depends on design complexity, coverage area, number of people, event location and any customization such as names, initials or wedding motifs.",
  },
];
