// Central place for all event details & contact info.
// Update values here and they change everywhere on the site.

export const site = {
  name: "Odisha Master Chef",
  edition: "2026",
  tagline: "The Ultimate Kitchen Battle",
  presenter: "Mandi Darbar 2.0",
  auditionDate: "December 15",
  auditionDateFull: "15 December 2026",
  auditionTime: "9 AM – 12 PM",
  auditionFee: "Free",
  auditionFeeNote: "Free Audition Rahiba",

  phoneDisplay: "+91 91140 65575",
  phoneE164: "+919114065575",
  whatsappNumber: "919114065575", // used for wa.me links (country code, no +)
  email: "Firoj.Saikh@gmail.com",

  venue: "Mandi Darbar 2.0",
  addressLines: ["Near IIIT College, IIIT Square,", "Gothapatana, Bhubaneswar, Odisha"],
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=" +
    encodeURIComponent("Mandi Darbar 2.0, IIIT Square, Gothapatana, Bhubaneswar, Odisha"),

  // Event video opened from the "Watch Event Video" card
  eventVideoUrl: "https://www.youtube.com/watch?v=tHxuah0qFmo",
  social: {
    // Decoded from the official YouTube QR code
    youtube: "https://youtube.com/@odishamastarchef",
    // TODO: replace with the exact profile URLs once received from the client
    instagram:
      "https://www.instagram.com/explore/search/keyword/?q=" + encodeURIComponent("odisha master chef"),
    facebook: "https://www.facebook.com/search/top?q=" + encodeURIComponent("Saikh Firoz"),
  },
};

export const navLinks = [
  { label: "Home", href: "/#home" },
  { label: "About", href: "/#about" },
  { label: "Competition", href: "/#categories" },
  { label: "Gallery", href: "/#gallery" },
  { label: "Contact", href: "/#contact" },
];

export const categories = [
  {
    title: "Traditional Odia",
    desc: "Classic Odia recipes with authentic taste",
    image: "/images/chickpea-curry-hd.webp",
    icon: "leaf",
  },
  {
    title: "Modern Odia",
    desc: "Odia flavors with a modern twist",
    image: "/images/shrimp-rice-stack-hd.webp",
    icon: "utensils",
  },
  {
    title: "Fusion & Innovation",
    desc: "Creative dishes inspired by Odisha",
    image: "/images/rasgulla-hd.webp",
    icon: "bulb",
  },
];

// Every "Register" button opens the registration form; the form then sends the details on WhatsApp.
export const registerUrl = "/register#form"; // lands straight on the form
