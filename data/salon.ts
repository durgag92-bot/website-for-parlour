import {
  Brush,
  CalendarCheck,
  Gem,
  Heart,
  Instagram,
  Leaf,
  Scissors,
  Sparkles,
  SprayCan,
  WandSparkles
} from "lucide-react";

export const navLinks = [
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Gallery", href: "#gallery" },
  { label: "Experts", href: "#experts" },
  { label: "Offers", href: "#offers" },
  { label: "Contact", href: "#contact" }
];

export const services = [
  {
    title: "Hair Cut & Styling",
    price: "From $45",
    description: "Precision cuts, blowouts, curls, and polished styling for everyday glow.",
    image: "https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=900&q=80",
    icon: Scissors
  },
  {
    title: "Hair Spa",
    price: "From $60",
    description: "Deep nourishment rituals that restore softness, shine, and scalp balance.",
    image: "https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?auto=format&fit=crop&w=900&q=80",
    icon: Leaf
  },
  {
    title: "Facial Treatment",
    price: "From $70",
    description: "Glow-boosting facials tailored to your skin type and comfort.",
    image: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=900&q=80",
    icon: Sparkles
  },
  {
    title: "Bridal Makeup",
    price: "From $250",
    description: "Elegant HD bridal looks with trial, draping, hair, and long-wear finish.",
    image: "https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?auto=format&fit=crop&w=900&q=80",
    icon: Gem
  },
  {
    title: "Party Makeup",
    price: "From $120",
    description: "Soft glam, evening looks, and camera-ready finishing for every event.",
    image: "https://images.unsplash.com/photo-1522337660859-02fbefca4702?auto=format&fit=crop&w=900&q=80",
    icon: WandSparkles
  },
  {
    title: "Manicure & Pedicure",
    price: "From $40",
    description: "Luxury nail care with exfoliation, massage, polish, and cuticle care.",
    image: "https://images.unsplash.com/photo-1610992015732-2449b76344bc?auto=format&fit=crop&w=900&q=80",
    icon: Brush
  },
  {
    title: "Waxing",
    price: "From $30",
    description: "Comfort-first waxing services with premium products and hygienic care.",
    image: "https://images.unsplash.com/photo-1519415510236-718bdfcd89c8?auto=format&fit=crop&w=900&q=80",
    icon: SprayCan
  },
  {
    title: "Skin Care Treatment",
    price: "From $95",
    description: "Targeted treatments for hydration, clarity, tone, and healthy radiance.",
    image: "https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?auto=format&fit=crop&w=900&q=80",
    icon: Heart
  }
];

export const gallery = [
  {
    title: "Bridal glow transformation",
    tag: "Before / After",
    image: "https://images.unsplash.com/photo-1526045478516-99145907023c?auto=format&fit=crop&w=900&q=80"
  },
  {
    title: "Soft glam makeup",
    tag: "Makeup",
    image: "https://images.unsplash.com/photo-1512496015851-a90fb38ba796?auto=format&fit=crop&w=900&q=80"
  },
  {
    title: "Luxury hair styling",
    tag: "Hair",
    image: "https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?auto=format&fit=crop&w=900&q=80"
  },
  {
    title: "Radiance facial care",
    tag: "Skin",
    image: "https://images.unsplash.com/photo-1596755389378-c31d21fd1273?auto=format&fit=crop&w=900&q=80"
  },
  {
    title: "Elegant bridal details",
    tag: "Bridal",
    image: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=900&q=80"
  },
  {
    title: "Portfolio finish",
    tag: "Makeup",
    image: "https://images.unsplash.com/photo-1457972729786-0411a3b2b626?auto=format&fit=crop&w=900&q=80"
  }
];

export const experts = [
  {
    name: "Isabella Rose",
    position: "Creative Hair Director",
    experience: "12 years experience",
    photo: "https://images.unsplash.com/photo-1580618672591-eb180b1a973f?auto=format&fit=crop&w=700&q=80"
  },
  {
    name: "Maya Kapoor",
    position: "Bridal Makeup Artist",
    experience: "9 years experience",
    photo: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=700&q=80"
  },
  {
    name: "Sofia Laurent",
    position: "Senior Skin Therapist",
    experience: "10 years experience",
    photo: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=700&q=80"
  }
];

export const testimonials = [
  {
    name: "Ananya Sharma",
    quote: "The bridal trial felt so personal, and my wedding look stayed flawless all night.",
    rating: 5,
    photo: "https://i.pravatar.cc/160?img=32"
  },
  {
    name: "Priya Mehta",
    quote: "Their facials are gentle, luxurious, and the glow is real. I keep coming back.",
    rating: 5,
    photo: "https://i.pravatar.cc/160?img=47"
  },
  {
    name: "Sara Williams",
    quote: "The team understood exactly what I wanted and made the whole appointment feel calm.",
    rating: 5,
    photo: "https://i.pravatar.cc/160?img=5"
  }
];

export const offers = [
  {
    title: "Bridal Radiance Package",
    discount: "25% off",
    details: "Makeup trial, HD bridal look, hair styling, draping, and pre-wedding facial."
  },
  {
    title: "Seasonal Glow Ritual",
    discount: "Save $40",
    details: "Hydrating facial, hair spa, manicure, and pedicure for a refreshed finish."
  },
  {
    title: "Friends Beauty Day",
    discount: "Buy 2 get 1",
    details: "Party makeup and styling package for celebrations, shoots, and evenings out."
  }
];

export const instagramPosts = [
  "https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?auto=format&fit=crop&w=600&q=80",
  "https://images.unsplash.com/photo-1522337660859-02fbefca4702?auto=format&fit=crop&w=600&q=80",
  "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=600&q=80",
  "https://images.unsplash.com/photo-1526045478516-99145907023c?auto=format&fit=crop&w=600&q=80",
  "https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=600&q=80",
  "https://images.unsplash.com/photo-1596755389378-c31d21fd1273?auto=format&fit=crop&w=600&q=80"
];

export const socialLinks = [
  { label: "Instagram", href: "https://instagram.com", icon: Instagram },
  { label: "Facebook", href: "https://facebook.com", icon: CalendarCheck },
  { label: "Pinterest", href: "https://pinterest.com", icon: Sparkles }
];
