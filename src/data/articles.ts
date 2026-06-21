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
  const commentAuthors = [
    { name: "Gearhead99", avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=100&h=100&q=80" },
    { name: "Petrol_Head_Ind", avatar: "https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?auto=format&fit=crop&w=100&h=100&q=80" },
    { name: "EV_Pioneer", avatar: "https://images.unsplash.com/photo-1527983359383-4758693f760c?auto=format&fit=crop&w=100&h=100&q=80" },
    { name: "Camber_Angle", avatar: "https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?auto=format&fit=crop&w=100&h=100&q=80" },
    { name: "ApexClipper", avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=100&h=100&q=80" },
    { name: "BoostedV8", avatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=100&h=100&q=80" },
  ];

  return [
    {
      id: `${articleId}-c1`,
      authorName: commentAuthors[0].name,
      avatar: commentAuthors[0].avatar,
      content: `Honestly, this write-up on ${title} is exactly what I've been waiting for. The technical details are spot on!`,
      createdAt: "3h ago",
      upvotes: 42,
      replies: [
        {
          id: `${articleId}-c1r1`,
          authorName: commentAuthors[1].name,
          avatar: commentAuthors[1].avatar,
          content: "Totally agree. Especially the parts covering the suspension geometry. Mindblowing tech.",
          createdAt: "2h ago",
          upvotes: 18,
          replies: [
            {
              id: `${articleId}-c1r1r1`,
              authorName: commentAuthors[0].name,
              avatar: commentAuthors[0].avatar,
              content: "Yeah, Fox really outdid themselves this time.",
              createdAt: "1h ago",
              upvotes: 7
            }
          ]
        }
      ]
    },
    {
      id: `${articleId}-c2`,
      authorName: commentAuthors[2].name,
      avatar: commentAuthors[2].avatar,
      content: "I'm still a bit skeptical about the long-term reliability of this system. The software complexity is insane.",
      createdAt: "5h ago",
      upvotes: 29,
      replies: [
        {
          id: `${articleId}-c2r1`,
          authorName: commentAuthors[3].name,
          avatar: commentAuthors[3].avatar,
          content: "That's standard for all modern hypercars/high-end vehicles now though. You just get used to it or buy classics.",
          createdAt: "4h ago",
          upvotes: 15
        }
      ]
    },
    {
      id: `${articleId}-c3`,
      authorName: commentAuthors[4].name,
      avatar: commentAuthors[4].avatar,
      content: "Can we talk about that pricing though? Incredible specs, but out of reach for 99.9% of us.",
      createdAt: "8h ago",
      upvotes: 56,
      replies: [
        {
          id: `${articleId}-c3r1`,
          authorName: commentAuthors[5].name,
          avatar: commentAuthors[5].avatar,
          content: "That's why it's poster-car material. We are here to admire the engineering pinnacle!",
          createdAt: "6h ago",
          upvotes: 31
        }
      ]
    }
  ];
}

const initialArticles: Omit<Article, "comments">[] = [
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
    publishedAt: "2026-06-18T10:00:00Z",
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
      },
      {
        type: "text",
        content: "To experience the acceleration is to feel your internal organs press flat against your spine. In traditional ICE hypercars, the power builds. In the Rimac, all 2,360 Nm of torque are dumped onto the pavement the microsecond your foot twitches. It is an experience that leaves seasoned drivers breathless, and perhaps slightly terrified. The future is electric, and it is blindingly fast."
      },
      {
        type: "gallery",
        images: [
          "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&w=600&q=80",
          "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=600&q=80",
          "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=600&q=80"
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
    publishedAt: "2026-06-20T14:30:00Z",
    featured: true,
    viewCount: 18950,
    body: [
      {
        type: "text",
        content: "For years, Ferrari's XX division was a private playground. Ultra-wealthy clients bought track-only research vehicles, stored them at Maranello, and drove them only during exclusive Ferrari-hosted track days. Now, for the first time, that philosophy is licensed for the highway. Meet the Ferrari SF90 XX Stradale."
      },
      {
        type: "image",
        src: "https://images.unsplash.com/photo-1511919884226-fd3cad34687c?auto=format&fit=crop&w=1200&q=80",
        caption: "The radical rear wing is the first fixed spoiler on a road-going Ferrari since the iconic F50.",
        fullWidth: false
      },
      {
        type: "text",
        content: "By pairing a 4.0-liter twin-turbo V8 with three electric motors, Ferrari has extracted a total of 1,016 horsepower. That represents a 30-hp bump over the standard SF90, but the numbers don't tell the real story. The XX is about extreme aerodynamics, reduced weight, and raw track focus."
      },
      {
        type: "specs-table",
        specs: [
          { label: "Engine", value: "4.0L Twin-Turbo V8 + 3 Electric Motors" },
          { label: "Total Power", value: "1,016 cv (1,002 hp)" },
          { label: "Downforce at 250 km/h", value: "530 kg" },
          { label: "Dry Weight", value: "1,560 kg" },
          { label: "Gearbox", value: "8-speed Dual-Clutch" }
        ]
      },
      {
        type: "quote",
        text: "The way the SF90 XX turns into high-speed corners defies belief. It generates so much aero load that the tires feel practically fused to the tarmac.",
        attribution: "Aarav Mehta"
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
    publishedAt: "2026-06-15T08:00:00Z",
    featured: false,
    viewCount: 12100,
    body: [
      {
        type: "text",
        content: "There was a time when off-road trucks were built by hand in custom garages using spare parts. Today, you can walk into a dealership and buy a factory-warrantied weapon capable of jumping sand dunes at 90 miles per hour. The Ford F-150 Raptor R represents the absolute zenith of this internal combustion excess."
      },
      {
        type: "specs-table",
        specs: [
          { label: "Engine", value: "5.2L Supercharged V8 (Predator)" },
          { label: "Power Output", value: "720 hp" },
          { label: "Suspension", value: "Fox Live Valve Shocks with 14-inch travel" },
          { label: "Tires", value: "37-inch BFGoodrich All-Terrain" }
        ]
      },
      {
        type: "text",
        content: "Under the towering hood scoop lives a modified version of the Shelby GT500's 5.2-liter supercharged V8. Delivering 720 horsepower and a soundtrack that borders on thunderous, the Raptor R doesn't just drive over obstacles — it pulverizes them. The suspension setup is equally impressive, with Fox dual-valve bypass shocks constantly adapting to the terrain under you. In deep sand, it glides, climbs, and roars like a prehistoric predator."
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
    publishedAt: "2026-06-10T11:15:00Z",
    featured: false,
    viewCount: 9450,
    body: [
      {
        type: "text",
        content: "In the modern era of active aero, dual-clutch gearboxes, and electric power steering, cars have become incredibly capable. But they have also grown distant. If you want to remember what driving actually feels like — when your fingers can feel the grain of the asphalt through the steering wheel — you need to go back to 1973. Specifically, to the Porsche 911 Carrera RS 2.7."
      },
      {
        type: "quote",
        text: "There is no filter here. No traction control, no ABS, no power assistance. Just a mechanical linkage between your hands, your feet, and the rear wheels.",
        attribution: "Priya Sharma"
      },
      {
        type: "specs-table",
        specs: [
          { label: "Engine", value: "2.7L Naturally Aspirated Flat-6" },
          { label: "Power Output", value: "210 hp @ 6,300 rpm" },
          { label: "Weight", value: "975 kg (Lightweight version)" },
          { label: "Signature Feature", value: "Ducktail Spoiler" }
        ]
      },
      {
        type: "text",
        content: "Designed as a homologation special for Group 4 racing, the RS 2.7 was stripped of everything unnecessary. The steel panels were thinner, the glass was lightweight, and the interior lacked rear seats or soundproofing. The result was a sports car weighing under a tonne, powered by a mechanical fuel-injected flat-6 that loves to rev. It remains one of the most rewarding and sought-after machines in automotive history."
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
    publishedAt: "2026-06-19T16:00:00Z",
    featured: false,
    viewCount: 14200,
    body: [
      {
        type: "text",
        content: "Motorsport has always been the ultimate laboratory. The disc brakes, active suspension, and carbon fiber materials that we take for granted in road cars today were once secret weapons on race tracks. Today, the hottest front in this engineering transfer is the hybrid powertrain."
      },
      {
        type: "text",
        content: "In both Formula 1 and the World Endurance Championship (WEC) Hypercar class, manufacturers are pushing the efficiency limits of hybrid units. Systems like the MGU-K (Motor Generator Unit - Kinetic) extract energy during braking, store it in advanced battery packs, and deploy it to eliminate turbo lag or boost top-end performance. We analyze how teams like Ferrari and Toyota are taking racing algorithms and putting them directly into production lines."
      }
    ]
  },
  {
    _id: "6",
    slug: "hyundai-ioniq-5n-review",
    title: "Review: Can the Hyundai Ioniq 5 N Convince Purists?",
    excerpt: "Hyundai simulates gear shifts, rev limits, and engine noise in an EV. It sounds like a gimmick on paper, but on track, it’s a revelation.",
    coverImage: "https://images.unsplash.com/photo-1707149722384-f7b6b1d4c2df?auto=format&fit=crop&w=1200&q=80",
    category: "Reviews",
    tags: ["EV", "Review", "Hyundai", "HotHatch"],
    author: authors[1],
    readTime: 6,
    publishedAt: "2026-06-21T09:00:00Z",
    featured: false,
    viewCount: 22100,
    body: [
      {
        type: "text",
        content: "When Hyundai announced that its 641-horsepower high-performance electric vehicle, the Ioniq 5 N, would feature an 'electronic shift' mode that mimics a dual-clutch transmission and an engine soundtrack that bounces off an artificial redline, the internet laughed. It sounded like the ultimate gimmick — a desperate attempt to make a digital appliance feel analog."
      },
      {
        type: "quote",
        text: "Ten minutes on track changes everything. The Ioniq 5 N is the first electric car that communicates in a language performance drivers understand.",
        attribution: "Rohan Sen"
      },
      {
        type: "specs-table",
        specs: [
          { label: "Power Output", value: "641 hp (with N Grin Boost)" },
          { label: "0-60 mph", value: "3.2 seconds" },
          { label: "Battery Capacity", value: "84.0 kWh" },
          { label: "Simulation Modes", value: "N e-Shift, N Active Sound+" }
        ]
      },
      {
        type: "text",
        content: "By interrupting motor torque to simulate shift shocks and matching the interior synthetic audio to the 'revs' of the electric motor, Hyundai has created a feedback loop. You know exactly how fast you are entering a corner based on the sound and the simulated gear you are in. It proves that EV performance doesn't have to be sterile. It can be engaging, loud, and incredibly fun."
      }
    ]
  },
  {
    _id: "7",
    slug: "tesla-roadster-delayed-again-next-gen-expectations",
    title: "News: Tesla Roadster Pushed to 2027 Amid New Designs",
    excerpt: "Elon Musk hints at collaborative engineering with SpaceX for the next-generation Roadster, promising rocket thrusters and flight capability.",
    coverImage: "https://images.unsplash.com/photo-1617788138017-80ad40651399?auto=format&fit=crop&w=1200&q=80",
    category: "News",
    tags: ["News", "Tesla", "Roadster", "EV"],
    author: authors[1],
    readTime: 3,
    publishedAt: "2026-06-22T06:00:00Z",
    featured: false,
    viewCount: 30500,
    body: [
      {
        type: "text",
        content: "The wait for the second-generation Tesla Roadster continues. Originally unveiled in 2017 with a promise of a 2020 launch, the electric supercar has been delayed once again. According to recent announcements, production is now scheduled to start no earlier than late 2026, meaning deliveries will likely slide into 2027."
      },
      {
        type: "text",
        content: "However, the delay comes with a wild promise. Tesla is reportedly redesigning the vehicle from the ground up to integrate SpaceX cold-gas thruster technology. The thrusters, which would be hidden behind the license plate, would theoretically allow the vehicle to accelerate from 0 to 60 mph in under 1 second, or even briefly hover. Whether these specs make it to production remains to be seen, but the Roadster continues to capture the imagination of the EV world."
      }
    ]
  }
];

// Unsplash IDs suitable for car articles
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
  "photo-1525609004556-c46c7d6cf0a3",
  "photo-1553440569-bcc63803a83d",
  "photo-1568605117036-5fe5e7bab0b7",
  "photo-1502877338535-766e1452684a",
  "photo-1614162692292-7ac56d7f7f1e",
  "photo-1617814076367-b759c7d7e738",
  "photo-1707149722384-f7b6b1d4c2df",
  "photo-1567818735868-e71b99932e29",
  "photo-1492144534655-ae79c964c9d7",
  "photo-1494976388531-d1058494cdd8",
  "photo-1523275335684-37898b6baf30",
  "photo-1562591176-80db867a55b6",
  "photo-1563720223185-11003d516935",
  "photo-1551524559-8af4e6624178",
  "photo-1506015391300-4802dc74de2e",
  "photo-1519641471654-76ce0107ad1b"
];

const categories = ["Electric", "Supercars", "SUV & Trucks", "Classic", "Motorsport", "Reviews", "News"];

const carModels = [
  "Lamborghini Temerario", "Porsche 911 GT3 RS", "Audi e-tron GT", "BMW M5 Hybrid", "Tesla Model X Plaid",
  "Chevrolet Corvette E-Ray", "Aston Martin Valour", "Ferrari Dodici Cilindri", "McLaren Artura Spider",
  "Ford Mustang Dark Horse", "Dodge Charger Daytona EV", "Toyota Land Cruiser 250", "Mercedes-AMG ONE",
  "Pagani Utopia", "Koenigsegg Jesko Absolut", "Bugatti Tourbillon", "Maserati GranTurismo Folgore",
  "Rivian R1S Gen 2", "Cybertruck Cyberbeast", "Hyundai N Vision 74", "Mazda Iconic SP", "Nissan GT-R R35",
  "Honda Civic Type R", "Subaru WRX tS", "Lexus LFR", "Singer Reimagined 911", "Ruf CTR3", "GMA T.50"
];

const adjectives = ["Evolution", "Reign", "Genesis", "Legacy", "Pinnacle", "Limit", "Rage", "Spirit", "Precision", "Dominance", "Symphony"];

function generate100Articles(): Article[] {
  const result: Article[] = [];
  
  // 1. Add the initial high-quality articles first
  initialArticles.forEach((art) => {
    result.push({
      ...art,
      comments: getMockComments(art._id, art.title)
    });
  });

  // 2. Generate up to 100 articles
  for (let i = 8; i <= 100; i++) {
    const model = carModels[i % carModels.length];
    const adj = adjectives[i % adjectives.length];
    const category = categories[i % categories.length];
    const author = authors[i % authors.length];
    
    const title = `${model}: The ${adj} of Modern Performance`;
    const slug = title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
    const excerpt = `A deep dive into the engineering, driving dynamics, and custom technology that separates the new ${model} from its rivals.`;
    
    const photoId = unsplashCarPhotos[i % unsplashCarPhotos.length];
    const coverImage = `https://images.unsplash.com/${photoId}?auto=format&fit=crop&w=1200&q=80`;
    const secondaryPhotoId = unsplashCarPhotos[(i + 5) % unsplashCarPhotos.length];
    const secondaryImage = `https://images.unsplash.com/${secondaryPhotoId}?auto=format&fit=crop&w=800&q=80`;

    const tags = [category.split(" ")[0], model.split(" ")[0], "Performance", "Review"];
    const readTime = 3 + (i % 8);
    const viewCount = 1200 + (i * 243) + (i % 7 * 150);
    
    // Create staggered historical dates
    const dateObj = new Date("2026-06-22T12:00:00Z");
    dateObj.setDate(dateObj.getDate() - (i - 7));
    const publishedAt = dateObj.toISOString();

    const body: ContentBlock[] = [
      {
        type: "text",
        content: `Every once in a while, a manufacturer produces a vehicle that alters our perception of speed, build quality, and automotive design. The new ${model} is exactly that machine. In an era where compliance and mass manufacturing dominate, this vehicle represents a bold statement of passion, engineering excellence, and driver-focused excitement.`
      },
      {
        type: "specs-table",
        specs: [
          { label: "Base Model", value: model },
          { label: "Class Segment", value: category },
          { label: "Est. Power Output", value: `${500 + (i * 8) % 600} Horsepower` },
          { label: "Top Track Speed", value: `${155 + (i * 3) % 110} mph` },
          { label: "Estimated Weight", value: `${1200 + (i * 12) % 1000} kg` }
        ]
      },
      {
        type: "quote",
        text: `The mechanical integrity and the sheer visceral noise of the ${model} makes it one of the absolute highlights of this model year.`,
        attribution: author.name
      },
      {
        type: "image",
        src: secondaryImage,
        caption: `Visual capture of the ${model} styling elements and design stance.`,
        fullWidth: false
      },
      {
        type: "text",
        content: `Driving the ${model} on real-world roads reveals an unexpected layer of refinement. While the track performance gets the headlines, it's the daily usability, intelligent adaptive dampers, and outstanding interior quality that will make this a modern legend. This is more than a garage queen; it's a vehicle built to be driven, and driven hard.`
      }
    ];

    result.push({
      _id: String(i),
      slug,
      title,
      excerpt,
      coverImage,
      category,
      tags,
      author,
      readTime,
      publishedAt,
      featured: i === 8 || i === 15,
      viewCount,
      body,
      comments: getMockComments(String(i), title)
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
