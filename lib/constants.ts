export const BRAND = {
  name: "Niman Desi Kitchen",
  shortName: "Niman",
  tagline: "Flavours That Feel Like Home",
  phone: "8800218121",
  phoneDisplay: "8800218121",
  whatsapp: "918800218121",
  contactName: "Ravi",
  hours: "10 AM to 2 AM",
  cloudKitchenHours: "10 AM to 2 AM",
  cartHours: "6 PM to 12 AM",
  deliveryRate: "₹10/km",
  fssai: "22725925001484",
  locations: [
    {
      label: "Niman Cart",
      address: "Golf City, Plot 7 Market, Noida Sector 75",
    },
    {
      label: "Cloud Kitchen",
      address: "Dream Home 4, Sarfabad, Noida Sector 73, 201304",
    },
  ],
  customizeNote:
    "We can customize the taste and spice level of the meal according to your preference, to match your exact taste.",
} as const;

export const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "Menu", href: "#menu" },
  { label: "About", href: "#about" },
  { label: "Why Us", href: "#why-us" },
  { label: "Contact", href: "#contact" },
] as const;

export type MenuItem = {
  id: string;
  name: string;
  category: "chicken" | "mutton" | "egg" | "sides" | "dessert";
  description: string;
  image: string;
  variants: {
    label: string;
    weight: string;
    price: number;
    detail: string;
  }[];
};

export const MENU_ITEMS: MenuItem[] = [
  {
    id: "chicken-curry",
    name: "Premium Chicken Curry",
    category: "chicken",
    description:
      "Slow-cooked desi chicken in rich gravy with organic cold-press mustard oil and whole garlic. Village-style taste, premium finish.",
    image: "/images/chicken-curry.jpg",
    variants: [
      {
        label: "Full Portion",
        weight: "800gm",
        price: 560,
        detail: "7 pieces + 2 whole garlic",
      },
      {
        label: "Half Portion",
        weight: "400gm",
        price: 299,
        detail: "4 pieces + 1 whole garlic",
      },
    ],
  },
  {
    id: "mutton-curry",
    name: "Premium Mutton Curry",
    category: "mutton",
    description:
      "Tender mutton simmered traditionally with aromatic spices and Uttarakhand mustard oil. Deep, authentic desi flavour in every bite.",
    image: "/images/mutton-curry.jpg",
    variants: [
      {
        label: "Full Portion",
        weight: "1kg",
        price: 1100,
        detail: "8 pieces",
      },
      {
        label: "Half Portion",
        weight: "500gm",
        price: 550,
        detail: "4 pieces",
      },
    ],
  },
  {
    id: "egg-curry",
    name: "Egg Curry",
    category: "egg",
    description:
      "Home-style anda curry simmered in rich desi gravy with aromatic spices, comforting, hearty, and full of flavour.",
    image: "/images/egg-curry.jpg",
    variants: [
      {
        label: "2 Egg Curry",
        weight: "2 eggs",
        price: 120,
        detail: "2 boiled eggs in gravy",
      },
      {
        label: "4 Egg Curry",
        weight: "4 eggs",
        price: 200,
        detail: "4 boiled eggs in gravy",
      },
    ],
  },
  {
    id: "rice",
    name: "Steamed Rice",
    category: "sides",
    description:
      "Fluffy, aromatic rice, the perfect companion to our rich curries.",
    image: "/images/steamed-rice.jpg",
    variants: [
      { label: "Full", weight: "500gm", price: 100, detail: "Generous serving" },
      { label: "Half", weight: "250gm", price: 50, detail: "Light serving" },
    ],
  },
  {
    id: "tawa-roti",
    name: "Tawa Roti",
    category: "sides",
    description:
      "Soft, hot tawa rotis made fresh, ideal for scooping every drop of gravy.",
    image: "/images/tawa-roti.jpg",
    variants: [
      { label: "Per Piece", weight: "1 roti", price: 12, detail: "Freshly made" },
    ],
  },
  {
    id: "salad",
    name: "Fresh Salad",
    category: "sides",
    description:
      "Crisp garden salad to balance the richness of our curries.",
    image: "/images/salad.jpg",
    variants: [
      { label: "Bowl", weight: "1 serving", price: 30, detail: "Fresh cut" },
    ],
  },
  {
    id: "gulab-jamun",
    name: "Gulab Jamun",
    category: "dessert",
    description:
      "Soft, syrup-soaked gulab jamuns, the classic sweet finish to every desi meal.",
    image: "/images/gulab-jamun.jpg",
    variants: [
      { label: "Serving", weight: "1 piece", price: 30, detail: "Fresh & warm" },
    ],
  },
];

export const ABOUT_HIGHLIGHTS = [
  "Deshi style cooked",
  "Organic ingredients",
  "Cold press mustard oil",
  "Slow cooked, full of flavour",
  "Hygienic & healthy",
  "Custom spice level",
] as const;

export const WHY_US = [
  {
    icon: "Flame",
    title: "Deshi Style Cooked",
    description:
      "Authentic village-style recipes, slow cooked the traditional deshi way.",
  },
  {
    icon: "Leaf",
    title: "Organic Ingredients",
    description:
      "Premium organic ingredients chosen for purity, freshness and real taste.",
  },
  {
    icon: "Droplets",
    title: "Cold Press Mustard Oil",
    description:
      "Organic cold-press mustard oil from Uttarakhand in every pot.",
  },
  {
    icon: "Home",
    title: "Flavours Like Home",
    description:
      "That familiar homemade comfort, flavours that feel like home.",
  },
  {
    icon: "ShieldCheck",
    title: "Hygienic & Healthy",
    description:
      "Clean, careful preparation with the highest standards of freshness.",
  },
  {
    icon: "FlameKindling",
    title: "Custom Spice Level",
    description:
      "We customize taste and spice to match your exact preference.",
  },
] as const;

export const REVIEWS = [
  {
    name: "Priya Sharma",
    role: "Regular Customer",
    text: "Feels exactly like home cooked food. The mustard oil aroma takes me straight back to my grandmother's kitchen.",
    rating: 5,
  },
  {
    name: "Rahul Verma",
    role: "Food Enthusiast",
    text: "Best chicken curry in town. Rich gravy, tender pieces, and that authentic desi kick, absolutely premium.",
    rating: 5,
  },
  {
    name: "Ananya Gupta",
    role: "Local Resident",
    text: "Authentic desi flavour with modern delivery. Hygienic packaging and always piping hot. My go-to for weekend dinners.",
    rating: 5,
  },
  {
    name: "Vikram Singh",
    role: "Mutton Lover",
    text: "The mutton curry is outstanding. Soft meat, deep spices, and portions that actually fill you up. Worth every rupee.",
    rating: 5,
  },
] as const;

export const GALLERY_IMAGES = [
  {
    src: "/images/chicken-curry.jpg",
    alt: "Premium chicken curry",
    span: "md:col-span-2 md:row-span-2",
    dishId: "chicken-curry",
  },
  {
    src: "/images/mutton-curry.jpg",
    alt: "Rich mutton curry",
    span: "",
    dishId: "mutton-curry",
  },
  {
    src: "/images/egg-curry.jpg",
    alt: "Home-style egg curry",
    span: "",
    dishId: "egg-curry",
  },
  {
    src: "/images/tawa-roti.jpg",
    alt: "Fresh tawa roti",
    span: "",
    dishId: "tawa-roti",
  },
  {
    src: "/images/steamed-rice.jpg",
    alt: "Steamed rice",
    span: "",
    dishId: "rice",
  },
  {
    src: "/images/salad.jpg",
    alt: "Fresh garden salad",
    span: "",
    dishId: "salad",
  },
  {
    src: "/images/gulab-jamun.jpg",
    alt: "Gulab jamun",
    span: "",
    dishId: "gulab-jamun",
  },
  {
    src: "/images/kitchen-spices.jpg",
    alt: "Traditional Indian spices",
    span: "md:col-span-2",
  },
  {
    src: "/images/chili-spices.jpg",
    alt: "Aromatic spice powders",
    span: "",
  },
  {
    src: "/images/indian-feast.jpg",
    alt: "Desi feast plating",
    span: "",
  },
  {
    src: "/images/curry-closeup.jpg",
    alt: "Rich curry gravy",
    span: "md:col-span-2",
  },
] as const;

export const HERO_IMAGE = "/images/chicken-curry-hero.jpg";
