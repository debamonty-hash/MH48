// ─────────────────────────────────────────────────────────────────────────────
// All editable shop content lives in this file: shop details, cakes and prices,
// custom cake types and customer reviews. Change a name or price here and the
// card and its WhatsApp order message both update.
// ─────────────────────────────────────────────────────────────────────────────
import anniversaryImg from "@/assets/cakes/anniversary.jpg";
import blackForestImg from "@/assets/cakes/black-forest.jpg";
import butterscotchImg from "@/assets/cakes/butterscotch.jpg";
import chocolateOverloadImg from "@/assets/cakes/chocolate-overload.jpg";
import chocolateTruffleImg from "@/assets/cakes/chocolate-truffle.jpg";
import customBirthdayImg from "@/assets/cakes/custom-birthday.jpg";
import kitkatImg from "@/assets/cakes/kitkat.jpg";
import oreoImg from "@/assets/cakes/oreo.jpg";
import photoCakeImg from "@/assets/cakes/photo-cake.jpg";
import pineappleImg from "@/assets/cakes/pineapple.jpg";
import redVelvetImg from "@/assets/cakes/red-velvet.jpg";
import strawberryImg from "@/assets/cakes/strawberry.jpg";
import themeImg from "@/assets/cakes/theme.jpg";
import weddingImg from "@/assets/cakes/wedding.jpg";
import whiteForestImg from "@/assets/cakes/white-forest.jpg";

export const SHOP = {
  name: "CAKE MH-48",
  location: "Navi Mumbai",
  hours: "10 AM – 10 PM",
  hoursNote: "Open all days",
};

export type Cake = {
  id: string;
  name: string;
  description: string;
  /** Price in Indian Rupees (sample price). */
  price: number;
  image: string;
  tag?: string;
};

export const CAKES: Cake[] = [
  {
    id: "chocolate-truffle",
    name: "Chocolate Truffle Cake",
    description: "Rich chocolate sponge layered with silky dark ganache and truffles.",
    price: 699,
    image: chocolateTruffleImg,
    tag: "Bestseller",
  },
  {
    id: "black-forest",
    name: "Black Forest Cake",
    description: "Classic chocolate sponge, fresh cream, chocolate flakes and cherries.",
    price: 549,
    image: blackForestImg,
  },
  {
    id: "white-forest",
    name: "White Forest Cake",
    description: "Soft vanilla sponge wrapped in cream and white chocolate curls.",
    price: 579,
    image: whiteForestImg,
  },
  {
    id: "red-velvet",
    name: "Red Velvet Cake",
    description: "Velvety crimson layers with smooth cream cheese frosting.",
    price: 749,
    image: redVelvetImg,
    tag: "Loved",
  },
  {
    id: "butterscotch",
    name: "Butterscotch Cake",
    description: "Caramel drizzle, whipped cream and crunchy butterscotch praline.",
    price: 599,
    image: butterscotchImg,
  },
  {
    id: "strawberry",
    name: "Strawberry Cake",
    description: "Light strawberry cream topped with juicy fresh strawberries.",
    price: 629,
    image: strawberryImg,
  },
  {
    id: "pineapple",
    name: "Pineapple Cake",
    description: "Fluffy sponge with fresh cream, pineapple pieces and cherries.",
    price: 499,
    image: pineappleImg,
  },
  {
    id: "chocolate-overload",
    name: "Chocolate Overload Cake",
    description: "A chocolate lover's dream piled high with bars, brownies and drip.",
    price: 899,
    image: chocolateOverloadImg,
    tag: "Indulgent",
  },
  {
    id: "kitkat",
    name: "KitKat Cake",
    description: "Chocolate cake fenced with crisp wafer fingers and colourful gems.",
    price: 849,
    image: kitkatImg,
  },
  {
    id: "oreo",
    name: "Oreo Cake",
    description: "Cookies-and-cream frosting, chocolate drip and crunchy cookies.",
    price: 799,
    image: oreoImg,
  },
  {
    id: "photo-cake",
    name: "Photo Cake",
    description: "Your favourite memory printed in edible colours on a fresh cream cake.",
    price: 949,
    image: photoCakeImg,
    tag: "Personalised",
  },
  {
    id: "custom-birthday",
    name: "Custom Birthday Cake",
    description: "Designed around your theme, colours and name for the big day.",
    price: 1199,
    image: customBirthdayImg,
    tag: "Made to order",
  },
];

export type CustomCake = { title: string; caption: string; image: string };

export const CUSTOM_CAKES: CustomCake[] = [
  { title: "Wedding Cakes", caption: "Elegant tiers for your forever day", image: weddingImg },
  { title: "Birthday Cakes", caption: "Custom designs for every age", image: customBirthdayImg },
  { title: "Anniversary Cakes", caption: "Sweet ways to say I love you", image: anniversaryImg },
  { title: "Photo Cakes", caption: "Your memories, made edible", image: photoCakeImg },
  { title: "Theme-Based Cakes", caption: "Cartoons, hobbies, anything you imagine", image: themeImg },
];

export type Review = { name: string; rating: number; text: string; occasion: string };

// Demo reviews — replace with real customer feedback.
export const REVIEWS: Review[] = [
  {
    name: "Priya Sharma",
    rating: 5,
    occasion: "Birthday order",
    text: "The chocolate truffle cake was unbelievably soft and fresh. Everyone at the party asked where it was from!",
  },
  {
    name: "Rohan Patil",
    rating: 5,
    occasion: "Anniversary order",
    text: "Ordered on WhatsApp in two minutes and the red velvet cake looked exactly like the picture. Beautiful work.",
  },
  {
    name: "Sneha Kulkarni",
    rating: 5,
    occasion: "Kids' theme cake",
    text: "They made a jungle theme cake for my son and he was thrilled. Tasty, pretty and delivered right on time.",
  },
];
