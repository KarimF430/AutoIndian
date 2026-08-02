export type BrandModel = {
  name: string;
  slug: string;
  image: string;
  type: "car" | "bike";
  priceRange?: string;
};

export type Brand = {
  name: string;
  slug: string;
  logo: string;
  type: "car" | "bike" | "both";
  popular: boolean;
  models: BrandModel[];
};

export const brands: Brand[] = [
  {
    name: "Maruti Suzuki",
    slug: "maruti-suzuki",
    logo: "https://www.carlogos.org/car-logos/maruti-suzuki-logo.png",
    type: "car",
    popular: true,
    models: [
      { name: "Swift", slug: "swift", image: "https://images.unsplash.com/photo-1550355291-bbee04a92027?auto=format&fit=crop&w=600&q=80", type: "car", priceRange: "₹6.5L – ₹9.8L" },
      { name: "Baleno", slug: "baleno", image: "https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?auto=format&fit=crop&w=600&q=80", type: "car", priceRange: "₹6.9L – ₹10.1L" },
      { name: "Brezza", slug: "brezza", image: "https://images.unsplash.com/photo-1551830820-330a71b99659?auto=format&fit=crop&w=600&q=80", type: "car", priceRange: "₹8.3L – ₹14.1L" },
      { name: "Ertiga", slug: "ertiga", image: "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&w=600&q=80", type: "car", priceRange: "₹8.7L – ₹13.2L" },
    ],
  },
  {
    name: "Hyundai",
    slug: "hyundai",
    logo: "https://www.carlogos.org/car-logos/hyundai-logo.png",
    type: "car",
    popular: true,
    models: [
      { name: "Creta", slug: "creta", image: "https://images.unsplash.com/photo-1592198084033-aade902d1aae?auto=format&fit=crop&w=600&q=80", type: "car", priceRange: "₹10.9L – ₹20.1L" },
      { name: "i20", slug: "i20", image: "https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?auto=format&fit=crop&w=600&q=80", type: "car", priceRange: "₹7.2L – ₹11.8L" },
      { name: "Venue", slug: "venue", image: "https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?auto=format&fit=crop&w=600&q=80", type: "car", priceRange: "₹7.9L – ₹13.0L" },
      { name: "Tucson", slug: "tucson", image: "https://images.unsplash.com/photo-1619682817481-e994891cd1f5?auto=format&fit=crop&w=600&q=80", type: "car", priceRange: "₹29.0L – ₹34.9L" },
    ],
  },
  {
    name: "Tata",
    slug: "tata",
    logo: "https://www.carlogos.org/car-logos/tata-motors-logo.png",
    type: "car",
    popular: true,
    models: [
      { name: "Nexon", slug: "nexon", image: "https://images.unsplash.com/photo-1617788138017-80ad40651399?auto=format&fit=crop&w=600&q=80", type: "car", priceRange: "₹8.1L – ₹15.5L" },
      { name: "Punch", slug: "punch", image: "https://images.unsplash.com/photo-1609521263047-f8f205293f24?auto=format&fit=crop&w=600&q=80", type: "car", priceRange: "₹6.1L – ₹10.2L" },
      { name: "Harrier", slug: "harrier", image: "https://images.unsplash.com/photo-1625231338033-dd00fe9c9e52?auto=format&fit=crop&w=600&q=80", type: "car", priceRange: "₹14.8L – ₹24.5L" },
      { name: "Nexon EV", slug: "nexon-ev", image: "https://images.unsplash.com/photo-1593941707882-a56bbc8427f8?auto=format&fit=crop&w=600&q=80", type: "car", priceRange: "₹14.7L – ₹19.8L" },
    ],
  },
  {
    name: "Mahindra",
    slug: "mahindra",
    logo: "https://www.carlogos.org/car-logos/mahindra-logo.png",
    type: "car",
    popular: true,
    models: [
      { name: "Scorpio-N", slug: "scorpio-n", image: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=600&q=80", type: "car", priceRange: "₹13.5L – ₹24.5L" },
      { name: "XUV700", slug: "xuv700", image: "https://images.unsplash.com/photo-1568844293986-8d0400bd4745?auto=format&fit=crop&w=600&q=80", type: "car", priceRange: "₹14.1L – ₹27.0L" },
      { name: "Thar", slug: "thar", image: "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?auto=format&fit=crop&w=600&q=80", type: "car", priceRange: "₹10.6L – ₹17.5L" },
      { name: "XUV400 EV", slug: "xuv400-ev", image: "https://images.unsplash.com/photo-1581092795360-fd1ca04f0952?auto=format&fit=crop&w=600&q=80", type: "car", priceRange: "₹15.9L – ₹19.2L" },
    ],
  },
  {
    name: "Honda",
    slug: "honda",
    logo: "https://www.carlogos.org/car-logos/honda-logo.png",
    type: "both",
    popular: true,
    models: [
      { name: "City", slug: "city", image: "https://images.unsplash.com/photo-1540291038859-e7e3e9ef3873?auto=format&fit=crop&w=600&q=80", type: "car", priceRange: "₹11.9L – ₹15.8L" },
      { name: "Elevate", slug: "elevate", image: "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&w=600&q=80", type: "car", priceRange: "₹11.0L – ₹16.6L" },
      { name: "CB350", slug: "cb350", image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=600&q=80", type: "bike", priceRange: "₹2.1L – ₹2.35L" },
      { name: "Activa 6G", slug: "activa-6g", image: "https://images.unsplash.com/photo-1558618047-3ec83cebf7e0?auto=format&fit=crop&w=600&q=80", type: "bike", priceRange: "₹74K – ₹78K" },
    ],
  },
  {
    name: "Toyota",
    slug: "toyota",
    logo: "https://www.carlogos.org/car-logos/toyota-logo.png",
    type: "car",
    popular: true,
    models: [
      { name: "Fortuner", slug: "fortuner", image: "https://images.unsplash.com/photo-1590362891991-f776e747a588?auto=format&fit=crop&w=600&q=80", type: "car", priceRange: "₹33.4L – ₹49.7L" },
      { name: "Innova Crysta", slug: "innova-crysta", image: "https://images.unsplash.com/photo-1546614042-7df3c24c9e5d?auto=format&fit=crop&w=600&q=80", type: "car", priceRange: "₹19.8L – ₹26.8L" },
      { name: "Glanza", slug: "glanza", image: "https://images.unsplash.com/photo-1562141961-b61e2d44d1c6?auto=format&fit=crop&w=600&q=80", type: "car", priceRange: "₹6.9L – ₹10.2L" },
      { name: "Urban Cruiser Hyryder", slug: "hyryder", image: "https://images.unsplash.com/photo-1607853202273-797f1c22a38e?auto=format&fit=crop&w=600&q=80", type: "car", priceRange: "₹11.0L – ₹20.0L" },
    ],
  },
  {
    name: "Royal Enfield",
    slug: "royal-enfield",
    logo: "https://www.carlogos.org/motorcycle-logos/royal-enfield-logo.png",
    type: "bike",
    popular: true,
    models: [
      { name: "Classic 350", slug: "classic-350", image: "https://images.unsplash.com/photo-1558981403-c5f9899a28bc?auto=format&fit=crop&w=600&q=80", type: "bike", priceRange: "₹1.9L – ₹2.3L" },
      { name: "Meteor 350", slug: "meteor-350", image: "https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?auto=format&fit=crop&w=600&q=80", type: "bike", priceRange: "₹2.1L – ₹2.4L" },
      { name: "Himalayan", slug: "himalayan", image: "https://images.unsplash.com/photo-1571068316344-75bc76f77890?auto=format&fit=crop&w=600&q=80", type: "bike", priceRange: "₹2.1L – ₹2.6L" },
      { name: "Bullet 350", slug: "bullet-350", image: "https://images.unsplash.com/photo-1580310614729-ccd69652491d?auto=format&fit=crop&w=600&q=80", type: "bike", priceRange: "₹1.7L – ₹1.9L" },
    ],
  },
  {
    name: "KTM",
    slug: "ktm",
    logo: "https://www.carlogos.org/motorcycle-logos/ktm-logo.png",
    type: "bike",
    popular: true,
    models: [
      { name: "Duke 390", slug: "duke-390", image: "https://images.unsplash.com/photo-1525609004556-c46c7d6cf023?auto=format&fit=crop&w=600&q=80", type: "bike", priceRange: "₹3.1L – ₹3.4L" },
      { name: "RC 390", slug: "rc-390", image: "https://images.unsplash.com/photo-1558981285-6f0c68243335?auto=format&fit=crop&w=600&q=80", type: "bike", priceRange: "₹3.5L – ₹3.7L" },
      { name: "Duke 200", slug: "duke-200", image: "https://images.unsplash.com/photo-1541807084-5c52b6b3adef?auto=format&fit=crop&w=600&q=80", type: "bike", priceRange: "₹1.9L – ₹2.1L" },
      { name: "Adventure 390", slug: "adventure-390", image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=600&q=80", type: "bike", priceRange: "₹3.3L – ₹3.6L" },
    ],
  },
  {
    name: "BMW",
    slug: "bmw",
    logo: "https://www.carlogos.org/car-logos/bmw-logo.png",
    type: "both",
    popular: true,
    models: [
      { name: "3 Series", slug: "3-series", image: "https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=600&q=80", type: "car", priceRange: "₹46.9L – ₹65.0L" },
      { name: "5 Series", slug: "5-series", image: "https://images.unsplash.com/photo-1617202843885-4a2b04c82a42?auto=format&fit=crop&w=600&q=80", type: "car", priceRange: "₹65.9L – ₹85.0L" },
      { name: "X5", slug: "x5", image: "https://images.unsplash.com/photo-1561132822-eba97f33a9de?auto=format&fit=crop&w=600&q=80", type: "car", priceRange: "₹95.0L – ₹1.1Cr" },
      { name: "S 1000 RR", slug: "s1000rr", image: "https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?auto=format&fit=crop&w=600&q=80", type: "bike", priceRange: "₹20.8L – ₹22.0L" },
    ],
  },
  {
    name: "Bajaj",
    slug: "bajaj",
    logo: "https://www.carlogos.org/motorcycle-logos/bajaj-logo.png",
    type: "bike",
    popular: false,
    models: [
      { name: "Pulsar NS200", slug: "pulsar-ns200", image: "https://images.unsplash.com/photo-1563720223185-11003d516935?auto=format&fit=crop&w=600&q=80", type: "bike", priceRange: "₹1.4L – ₹1.6L" },
      { name: "Dominar 400", slug: "dominar-400", image: "https://images.unsplash.com/photo-1574054804775-a9a3d9a7f8ca?auto=format&fit=crop&w=600&q=80", type: "bike", priceRange: "₹2.4L – ₹2.5L" },
    ],
  },
];

export const popularBrands = brands.filter((b) => b.popular).slice(0, 9);

export function getBrandBySlug(slug: string): Brand | undefined {
  return brands.find((b) => b.slug === slug);
}

export function getModelsByBrand(brandSlug: string): BrandModel[] {
  const brand = getBrandBySlug(brandSlug);
  return brand ? brand.models : [];
}
