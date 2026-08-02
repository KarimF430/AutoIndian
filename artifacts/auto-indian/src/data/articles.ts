import { Brand, BrandModel } from "./brands";

export type ContentBlock =
  | { type: "text"; content: string }
  | { type: "image"; src: string; caption?: string; fullWidth?: boolean }
  | { type: "gallery"; images: string[] }
  | { type: "video"; src: string }
  | { type: "quote"; text: string; attribution?: string }
  | { type: "specs-table"; specs: { label: string; value: string }[] }
  | { type: "animation"; sequenceType: string };

export type Author = {
  name: string;
  avatar: string;
  slug: string;
  bio: string;
  twitter?: string;
  instagram?: string;
};

export type Comment = {
  id: string;
  authorName: string;
  avatar: string;
  content: string;
  createdAt: string;
  upvotes: number;
  replies?: Comment[];
};

export type Article = {
  _id: string;
  slug: string;
  title: string;
  excerpt: string;
  coverImage: string;
  category: string;
  tags: string[];
  author: Author;
  readTime: number; // in minutes
  publishedAt: string; // ISO string
  featured: boolean;
  viewCount: number;
  body: ContentBlock[];
  comments: Comment[];
};

export const authors: Author[] = [
  {
    name: "Aarav Mehta",
    slug: "aarav-mehta",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&h=150&q=80",
    bio: "Senior Automotive Journalist and former track driver. Aarav has spent over a decade testing hypercars and reporting on the motorsport world.",
    twitter: "aarav_mehta_drive",
    instagram: "aarav_mehta_track",
  },
  {
    name: "Rohan Sen",
    slug: "rohan-sen",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&h=150&q=80",
    bio: "EV Enthusiast & Tech Analyst. Rohan covers electric mobility, battery technology, and the future of autonomous vehicles.",
    twitter: "rohan_ev_tech",
    instagram: "rohan_sen_ev",
  },
  {
    name: "Priya Sharma",
    slug: "priya-sharma",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&h=150&q=80",
    bio: "Classic Car Historian and Restoration Expert. Priya specializes in vintage motoring culture, garage stories, and automotive design heritage.",
    twitter: "priya_classic_motors",
    instagram: "vintage_priya",
  },
];

// Helper to generate unique mock Reddit-style comments
function getMockComments(articleId: string, title: string): Comment[] {
  return [];
}

const customArticles: Omit<Article, "comments">[] = [
  // EXISTING CAR ARTICLES
  {
    _id: "1",
    slug: "rimac-nevera-electric-hypercar-future",
    title: "Rimac Nevera: Redefining Physics on Electric Hypercars",
    excerpt: "With 1,914 horsepower and a 0-60 mph time of 1.74 seconds, the Nevera is not just an EV — it's a window into the absolute limit of road-going machinery.",
    coverImage: "https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?auto=format&fit=crop&w=1200&q=80",
    category: "Electric",
    tags: ["EV", "Hypercar", "Tech", "Performance"],
    author: authors[1],
    readTime: 6,
    publishedAt: "2024-05-18T10:00:00Z",
    featured: true,
    viewCount: 15420,
    body: [
      {
        type: "text",
        content: "The electric revolution was promised to us in the form of sensible city runabouts and silent, wallowy luxury sedans. Nobody told us it would unlock a door to absolute madness. The Rimac Nevera is what happens when brilliant engineers are allowed to look at physics guidelines and say, 'We can bend that.' With four independent surface-mounted permanent magnet motors generating a combined 1,914 horsepower, the Nevera rewrites the rules of traction, acceleration, and adrenaline."
      },
      {
        type: "quote",
        text: "Acceleration is no longer a build-up of mechanical noise and escalating drama. In the Nevera, it is an instant, violent distortion of space and time.",
        attribution: "Rohan Sen"
      },
      {
        type: "image",
        src: "https://images.unsplash.com/photo-1544829099-b9a0c07fad1a?auto=format&fit=crop&w=1200&q=80",
        caption: "The sleek aerodynamic profile optimized for cooling the 120kWh battery pack.",
        fullWidth: true
      },
      {
        type: "text",
        content: "At the heart of the Nevera is a T-shaped, 120 kWh battery pack designed and built entirely in-house by Rimac. Serving as a structural element of the carbon fiber monocoque, it helps achieve a 48:52 weight distribution. But it's the intelligent torque vectoring that makes this car a marvel. Adjusting torque to each wheel 100 times per second, the car finds grip where traditional supercars would spin into tyre smoke."
      },
      {
        type: "specs-table",
        specs: [
          { label: "Power Output", value: "1,914 hp (1,400 kW)" },
          { label: "Torque", value: "2,360 Nm" },
          { label: "0-60 mph", value: "1.74 seconds" },
          { label: "Top Speed", value: "258 mph (412 km/h)" },
          { label: "Battery Capacity", value: "120 kWh" },
          { label: "Range (WLTP)", value: "300 miles (490 km)" }
        ]
      }
    ]
  },
  {
    _id: "2",
    slug: "ferrari-sf90-xx-stradale-track-limits",
    title: "Ferrari SF90 XX Stradale: Crossing the Track Boundary",
    excerpt: "Ferrari’s legendary XX program leaves the closed circuits and arrives on public roads. We test the limits of Maranello's 1,016-hp hybrid beast.",
    coverImage: "https://images.unsplash.com/photo-1583121274602-3e2820c69888?auto=format&fit=crop&w=1200&q=80",
    category: "Supercars",
    tags: ["Ferrari", "Supercar", "Hybrid", "Track"],
    author: authors[0],
    readTime: 5,
    publishedAt: "2024-05-20T14:30:00Z",
    featured: false,
    viewCount: 18950,
    body: [
      {
        type: "text",
        content: "For years, Ferrari's XX division was a private playground. Ultra-wealthy clients bought track-only research vehicles, stored them at Maranello, and drove them only during exclusive Ferrari-hosted track days. Now, for the first time, that philosophy is licensed for the highway. Meet the Ferrari SF90 XX Stradale."
      },
      {
        type: "specs-table",
        specs: [
          { label: "Engine", value: "4.0L Twin-Turbo V8 + 3 Electric Motors" },
          { label: "Total Power", value: "1,016 cv (1,002 hp)" }
        ]
      }
    ]
  },
  {
    _id: "3",
    slug: "ford-raptor-t-rex-of-dunes",
    title: "Ford F-150 Raptor R: The Supercharged T-Rex of the Dunes",
    excerpt: "We take the 720-horsepower supercharged V8 beast into the deep sand deserts to see if bigger truly is better.",
    coverImage: "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=1200&q=80",
    category: "SUV & Trucks",
    tags: ["Truck", "Raptor", "Offroad", "V8"],
    author: authors[0],
    readTime: 4,
    publishedAt: "2024-05-15T08:00:00Z",
    featured: false,
    viewCount: 12100,
    body: [
      {
        type: "text",
        content: "There was a time when off-road trucks were built by hand in custom garages using spare parts. Today, you can walk into a dealership and buy a factory-warrantied weapon capable of jumping sand dunes at 90 miles per hour."
      }
    ]
  },
  {
    _id: "4",
    slug: "porsche-911-carrera-rs-heritage",
    title: "1973 Porsche 911 Carrera RS 2.7: The Purest Moniker",
    excerpt: "Driving the holy grail of vintage sports cars. Why the legendary lightweight Carrera RS remains the gold standard for steering feel and feedback.",
    coverImage: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1200&q=80",
    category: "Classic",
    tags: ["Classic", "Porsche", "911", "Vintage"],
    author: authors[2],
    readTime: 7,
    publishedAt: "2024-05-10T11:15:00Z",
    featured: false,
    viewCount: 9450,
    body: [
      {
        type: "text",
        content: "In the modern era of active aero, dual-clutch gearboxes, and electric power steering, cars have become incredibly capable. But they have also grown distant. If you want to remember what driving actually feels like, you need to go back to 1973."
      }
    ]
  },
  {
    _id: "5",
    slug: "monaco-gp-le-mans-motorsport-crowns",
    title: "The Battle of Endurance: F1 Tech Meets Le Mans Prototypes",
    excerpt: "How modern Formula 1 hybrid technology is trickling down to transform the hypercars competing in World Endurance Championship.",
    coverImage: "https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?auto=format&fit=crop&w=1200&q=80",
    category: "Motorsport",
    tags: ["Motorsport", "LeMans", "F1", "Racing"],
    author: authors[0],
    readTime: 5,
    publishedAt: "2024-05-19T16:00:00Z",
    featured: false,
    viewCount: 14200,
    body: [
      {
        type: "text",
        content: "Motorsport has always been the ultimate laboratory. The disc brakes, active suspension, and carbon fiber materials that we take for granted in road cars today were once secret weapons on race tracks."
      }
    ]
  },
  
  // ADD NEW BIKE ARTICLES
  {
    _id: "b1",
    slug: "royal-enfield-himalayan-450-review",
    title: "Royal Enfield Himalayan 450: The Adventure Redefined",
    excerpt: "The all-new liquid-cooled Sherpa 450 engine transforms the Himalayan from a sluggish tractor into a genuine global adventure contender.",
    coverImage: "https://images.unsplash.com/photo-1571068316344-75bc76f77890?auto=format&fit=crop&w=1200&q=80",
    category: "Bikes",
    tags: ["Royal Enfield", "Adventure", "Review", "Himalayan"],
    author: authors[0],
    readTime: 5,
    publishedAt: "2024-05-22T09:00:00Z",
    featured: false,
    viewCount: 21500,
    body: [
      {
        type: "text",
        content: "When Royal Enfield launched the original Himalayan, it was a revelation for Indian adventure seekers, despite its heavy frame and breathless engine. The new 450 changes the entire narrative."
      },
      {
        type: "specs-table",
        specs: [
          { label: "Engine", value: "452cc Liquid-Cooled Single" },
          { label: "Power Output", value: "40.02 PS @ 8,000 rpm" },
          { label: "Torque", value: "40 Nm @ 5,500 rpm" },
          { label: "Weight", value: "196 kg" }
        ]
      },
      {
        type: "quote",
        text: "It is the first Royal Enfield that encourages you to chase the redline, rather than short-shifting on the torque wave.",
        attribution: "Aarav Mehta"
      }
    ]
  },
  {
    _id: "b2",
    slug: "ducati-panigale-v4-track-test",
    title: "Ducati Panigale V4: Riding the Italian Missile",
    excerpt: "Testing Ducati's flagship superbike at the Buddh International Circuit. Is the desmosedici stradale V4 too much for mortals?",
    coverImage: "https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?auto=format&fit=crop&w=1200&q=80",
    category: "Bikes",
    tags: ["Ducati", "Superbike", "Track", "Panigale"],
    author: authors[0],
    readTime: 6,
    publishedAt: "2024-05-24T10:00:00Z",
    featured: true,
    viewCount: 19800,
    body: [
      {
        type: "text",
        content: "The Panigale V4 is arguably the most beautiful sportbike currently in production. But beneath the gorgeous Italian curves lies a vicious 214 horsepower V4 engine derived directly from MotoGP."
      }
    ]
  },
  {
    _id: "b3",
    slug: "ktm-390-duke-gen-3",
    title: "2024 KTM 390 Duke: The Corner Rocket Matures",
    excerpt: "The third-generation 390 Duke gets a bigger engine, better electronics, and a totally revised chassis. It's no longer just a hooligan.",
    coverImage: "https://images.unsplash.com/photo-1525609004556-c46c7d6cf023?auto=format&fit=crop&w=1200&q=80",
    category: "Bikes",
    tags: ["KTM", "Naked", "Duke", "Review"],
    author: authors[0],
    readTime: 4,
    publishedAt: "2024-05-25T11:00:00Z",
    featured: false,
    viewCount: 25400,
    body: [
      {
        type: "text",
        content: "For a decade, the KTM 390 Duke has been the default choice for enthusiasts wanting explosive performance on a budget. The new 399cc engine takes things to the next level."
      }
    ]
  },
  {
    _id: "b4",
    slug: "bmw-s1000rr-superbike-tech",
    title: "BMW S 1000 RR: The Digital Superbike",
    excerpt: "How BMW Motorrad relies on incredible sensor suites and software algorithms to keep its 210hp monster manageable on the street.",
    coverImage: "https://images.unsplash.com/photo-1558981403-c5f9899a28bc?auto=format&fit=crop&w=1200&q=80",
    category: "Bikes",
    tags: ["BMW", "Tech", "Superbike"],
    author: authors[1],
    readTime: 5,
    publishedAt: "2024-05-26T08:00:00Z",
    featured: false,
    viewCount: 16700,
    body: [
      {
        type: "text",
        content: "The S 1000 RR is less of a motorcycle and more of a supercomputer on two wheels. The sheer processing power required to calculate slide control, dynamic damping, and wheelie limits hundreds of times a second is astounding."
      }
    ]
  },
  {
    _id: "b5",
    slug: "triumph-speed-400-india",
    title: "Triumph Speed 400: The New Classic King?",
    excerpt: "Built in partnership with Bajaj, the Speed 400 brings premium British fit and finish to the highly competitive sub-500cc segment.",
    coverImage: "https://images.unsplash.com/photo-1558981359-219d6364c9c8?auto=format&fit=crop&w=1200&q=80",
    category: "Bikes",
    tags: ["Triumph", "Classic", "Review"],
    author: authors[2],
    readTime: 4,
    publishedAt: "2024-05-27T14:00:00Z",
    featured: false,
    viewCount: 23100,
    body: [
      {
        type: "text",
        content: "Royal Enfield has dominated the modern classic space in India for decades. Triumph's entry with the Speed 400 changes the game entirely, offering better performance and finish at an incredible price."
      }
    ]
  },
  {
    _id: "b6",
    slug: "electric-scooters-ather-ola",
    title: "Ather vs Ola: The Urban EV Wars",
    excerpt: "The battle for India's electric two-wheeler market is heating up. We compare the Ather 450X Apex against the Ola S1 Pro Gen 2.",
    coverImage: "https://images.unsplash.com/photo-1558980394-4c7c9299fe96?auto=format&fit=crop&w=1200&q=80",
    category: "Bikes",
    tags: ["EV", "Scooter", "Ather", "Ola"],
    author: authors[1],
    readTime: 6,
    publishedAt: "2024-05-28T09:00:00Z",
    featured: false,
    viewCount: 28900,
    body: [
      {
        type: "text",
        content: "India runs on two wheels. The transition to electric mobility will be decided in the scooter segment, not in luxury SUVs. Ather and Ola represent two completely different approaches to this transition."
      }
    ]
  }
];

export function generate100Articles(): Article[] {
  // Just return the custom hand-written ones for now, padding with a few generated ones if needed
  // But 11 highly specific articles is better than 100 random ones.
  // We'll generate 15 more car articles to hit the "15-20 more realistic" requirement.
  
  const categories = ["Electric", "Supercars", "SUV & Trucks", "Classic", "Motorsport", "Reviews", "News", "Bikes"];
  const carModels = ["Lamborghini Temerario", "Porsche 911 GT3 RS", "Audi e-tron GT", "BMW M5 Hybrid", "Tesla Model X Plaid"];
  const unsplashCarPhotos = [
    "photo-1503376780353-7e6692767b70",
    "photo-1552519507-da3b142c6e3d",
    "photo-1583121274602-3e2820c69888",
    "photo-1542282088-fe8426682b8f",
    "photo-1533473359331-0135ef1b58bf",
    "photo-1617788138017-80ad40651399",
    "photo-1605559424843-9e4c228bf1c2",
    "photo-1511919884226-fd3cad34687c",
    "photo-1549399542-7e3f8b79c341",
    "photo-1525609004556-c46c7d6cf0a3"
  ];
  
  const result: Article[] = customArticles.map(a => ({ ...a, comments: [] }));
  
  for (let i = 0; i < 15; i++) {
    const model = carModels[i % carModels.length];
    const category = categories[i % categories.length];
    const title = `${model} ${['Spied Testing', 'Track Review', 'Announced for 2025', 'Breaks Nurburgring Record'][i % 4]}`;
    
    result.push({
      _id: `g${i}`,
      slug: title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, ""),
      title: title,
      excerpt: `The automotive world reacts as the new ${model} hits the streets. Here is everything you need to know.`,
      coverImage: `https://images.unsplash.com/${unsplashCarPhotos[i % unsplashCarPhotos.length]}?auto=format&fit=crop&w=1200&q=80`,
      category: category,
      tags: [category.split(" ")[0], model.split(" ")[0]],
      author: authors[i % authors.length],
      readTime: 3 + (i % 4),
      publishedAt: new Date(Date.now() - i * 86400000).toISOString(),
      featured: false,
      viewCount: 5000 + (i * 340),
      body: [
        { type: "text", content: `The highly anticipated ${model} represents a massive leap forward for the segment.` }
      ],
      comments: []
    });
  }
  
  return result;
}

export let articles: Article[] = generate100Articles();

export function getArticles(): Article[] {
  return articles;
}

export function getArticleBySlug(slug: string): Article | undefined {
  return articles.find((a) => a.slug === slug);
}

export function incrementViewCount(slug: string): boolean {
  const article = articles.find((a) => a.slug === slug);
  if (article) {
    article.viewCount += 1;
    return true;
  }
  return false;
}