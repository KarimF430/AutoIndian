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
  const result: Article[] = customArticles.map(a => ({ ...a, comments: [] }));
  
  const carModels = [
    {
      name: "Lamborghini Temerario",
      category: "Supercars",
      tags: ["Lamborghini", "Supercar", "V8", "Hybrid"],
      excerpt: "Lamborghini's twin-turbo V8 hybrid replaces the Huracán with 907 hp of fury. We drive it hard on the streets of Milan to understand what the future of the Raging Bull looks like.",
      readTime: 7,
      body: [
        { type: "text" as const, content: "The Lamborghini Temerario is not just a replacement for the Huracán — it is a declaration of intent from Sant'Agata Bolognese. Powered by a new 4.0-litre twin-turbocharged V8 engine paired with three electric motors, the Temerario produces a combined 907 hp, making it the most powerful V8-powered Lamborghini ever built. But numbers alone don't tell the story. What Lamborghini has created here is a car that manages to feel both brutally fast and surprisingly civilised, a duality that few supercars achieve." },
        { type: "quote" as const, text: "The Temerario doesn't just accelerate — it teleports. The instant torque from the electric motors fills every gap in the turbo curve, creating a seamless wall of thrust that pins you to the seat.", attribution: "Aarav Mehta" },
        { type: "text" as const, content: "The heart of the Temerario is a masterpiece of engineering. The 4.0-litre V8 revs to 10,000 rpm — yes, ten thousand — producing 789 hp on its own. Add the three electric motors and you get a combined output that rivals hypercars costing twice as much. The flat-plane crank V8 sounds unlike any Lamborghini before it; higher-pitched, more frantic, almost Ferrari-like in its intensity." },
        { type: "image" as const, src: "https://images.unsplash.com/photo-1544829099-b9a0c07fad1a?auto=format&fit=crop&w=1200&q=80", caption: "The Temerario's aggressive profile is designed for maximum downforce at speeds above 200 km/h.", fullWidth: true },
        { type: "specs-table" as const, specs: [
          { label: "Engine", value: "4.0L Twin-Turbo V8 + 3 Electric Motors" },
          { label: "Combined Power", value: "907 hp (676 kW)" },
          { label: "Combined Torque", value: "730 Nm (engine) + electric" },
          { label: "0-100 km/h", value: "2.7 seconds" },
          { label: "Top Speed", value: "340+ km/h" },
          { label: "Battery Capacity", value: "3.8 kWh SuperCapacitor" },
          { label: "Weight", value: "1,690 kg (dry)" },
          { label: "Transmission", value: "8-speed dual-clutch" }
        ]},
        { type: "text" as const, content: "On the road, the Temerario is a revelation. The steering is laser-sharp, with a weight and directness that connects you to the front axle in a way the Huracán never managed. The new carbon-fibre monocoque chassis is 10% stiffer than its predecessor, and you feel every bit of that rigidity through the seat. Bumps are absorbed with a composure that speaks to Lamborghini's improved damper tuning, yet the car remains flat and planted through corners with an urgency that keeps your pulse elevated." },
        { type: "text" as const, content: "The hybrid system doesn't just add power — it transforms the driving experience. In EV mode, the Temerario can cruise silently for up to 10 km, perfect for leaving your gated community without waking the neighbours. But switch to Corsa mode and all systems fire simultaneously, unleashing the full 907 hp through all four wheels. The transition between modes is seamless, with the V8 firing up with a theatrical bark that sends a shiver down your spine." },
        { type: "quote" as const, text: "What Lamborghini has done is make the hybrid system feel like a performance enhancer, not an emissions compromise. Every kilowatt is deployed with purpose.", attribution: "Rohan Sen" },
        { type: "text" as const, content: "The interior follows Lamborghini's fighter-jet philosophy but with a modern twist. The 12.3-inch digital instrument cluster is configurable and sharp, while the central 8.4-inch touchscreen handles infotainment. Physical toggle switches for drive modes sit on the steering wheel, encouraging you to experiment. The seats are supportive without being punishing, and visibility — always a Lamborghini weak point — has improved thanks to slimmer A-pillars." },
        { type: "text" as const, content: "At an expected price of ₹4.5 crore in India, the Temerario competes with the Ferrari 296 GTB and McLaren Artura. But Lamborghini's advantage is character. Where the Italian rivals feel clinical and precise, the Temerario feels alive — a living, breathing machine that rewards bravery and punishes complacency. It is the supercar for people who love driving, not just showing up." }
      ]
    },
    {
      name: "Porsche 911 GT3 RS",
      category: "Supercars",
      tags: ["Porsche", "911", "Track", "Naturally Aspirated"],
      excerpt: "The Porsche 911 GT3 RS is the most focused road-legal 911 ever made. We take it to the Buddh International Circuit to find out if it lives up to the hype.",
      readTime: 8,
      body: [
        { type: "text" as const, content: "There are fast cars, and then there is the Porsche 911 GT3 RS. This is not a car you simply drive — it is a car you experience, absorb, and remember for the rest of your driving life. With its naturally aspirated 4.0-litre flat-six engine screaming to 9,000 rpm, massive rear wing generating 409 kg of downforce, and a chassis tuned by people who race for a living, the GT3 RS is the closest thing to a GT3 race car you can buy with a number plate." },
        { type: "image" as const, src: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1200&q=80", caption: "The massive rear wing isn't just for show — it generates real downforce that transforms high-speed stability.", fullWidth: true },
        { type: "specs-table" as const, specs: [
          { label: "Engine", value: "4.0L Flat-6 Naturally Aspirated" },
          { label: "Power", value: "518 hp @ 8,500 rpm" },
          { label: "Torque", value: "465 Nm @ 6,300 rpm" },
          { label: "0-100 km/h", value: "3.2 seconds" },
          { label: "Top Speed", value: "296 km/h" },
          { label: "Weight", value: "1,450 kg" },
          { label: "Downforce", value: "409 kg at 200 km/h" },
          { label: "Transmission", value: "7-speed PDK" }
        ]},
        { type: "text" as const, content: "At the Buddh International Circuit, the GT3 RS reveals its true nature. On the straights, the flat-six engine is a masterpiece of mechanical symphony. There are no turbos to muffle the sound, no electric motors to smooth the delivery. Just 518 hp from a four-litre engine that revs to the moon. The gear changes from the 7-speed PDK are imperceptibly fast, and the paddle shifters have a satisfying mechanical click that reminds you this is a serious machine." },
        { type: "quote" as const, text: "The GT3 RS doesn't just go around corners — it defies physics. The amount of grip available through high-speed direction changes is genuinely bewildering.", attribution: "Aarav Mehta" },
        { type: "text" as const, content: "But it is in the corners where the GT3 RS truly earns its legend status. The rear-axle steering, which turns the rear wheels in the opposite direction to the fronts at low speeds, makes the car feel smaller than it is. Turn-in is immediate and precise, with a level of front-end grip that borders on supernatural. The carbon-ceramic brakes provide stopping power that defies the laws of physics, and the brake pedal feel is consistently reassuring even after repeated hard laps." },
        { type: "text" as const, content: "The suspension is where Porsche's motorsport expertise truly shines. The double-wishbone front and multi-link rear setup, combined with adaptive dampers, allows the GT3 RS to transition from a comfortable road car to a track weapon at the turn of a dial. In Comfort mode, it absorbs bumps with surprising grace. In Track mode, it becomes rigid and responsive, communicating every surface change through the steering wheel and seat." },
        { type: "text" as const, content: "For Indian buyers, the GT3 RS is priced at approximately ₹3.5 crore, making it one of the most expensive 911s ever sold in the country. But for that money, you get a car that can embarrass supercars costing twice as much on a racetrack. It is not the fastest in a straight line, but it is arguably the most rewarding car to drive fast. And for the true driving enthusiast, that is worth every rupee." }
      ]
    },
    {
      name: "Audi e-tron GT",
      category: "Electric",
      tags: ["Audi", "Electric", "EV", "Grand Tourer"],
      excerpt: "Audi's flagship electric grand tourer promises to blend luxury with performance. We test it on the Mumbai-Pune expressway to see if it delivers.",
      readTime: 6,
      body: [
        { type: "text" as const, content: "The Audi e-tron GT is what happens when a luxury carmaker takes electrification seriously. Unlike many EVs that feel like science experiments, the e-tron GT feels like a proper Audi — refined, beautifully built, and engineered to the highest standards. But with 646 hp from its dual-motor setup, it also has the performance to embarrass sports cars. The question is: can it be both?" },
        { type: "specs-table" as const, specs: [
          { label: "Motor", value: "Dual Permanent Magnet Synchronous" },
          { label: "Power", value: "646 hp (475 kW)" },
          { label: "Torque", value: "830 Nm" },
          { label: "0-100 km/h", value: "3.3 seconds" },
          { label: "Top Speed", value: "250 km/h (limited)" },
          { label: "Battery", value: "93.4 kWh usable" },
          { label: "Range (WLTP)", value: "488 km" },
          { label: "Charging", value: "270 kW DC fast charge" }
        ]},
        { type: "text" as const, content: "On the Mumbai-Pune expressway, the e-tron GT reveals its dual personality. In Comfort mode, it is a serene grand tourer that glides over imperfections with the composure of a luxury sedan. The air suspension absorbs everything the road throws at it, and the cabin is whisper-quiet. Switch to Dynamic mode and the character transforms — the suspension lowers, the steering weights up, and the dual motors deliver their combined 830 Nm of torque with explosive urgency." },
        { type: "quote" as const, text: "The e-tron GT proves that electric cars can have soul. It doesn't just accelerate — it breathes, reacts, and rewards the driver in ways that few EVs manage.", attribution: "Rohan Sen" },
        { type: "image" as const, src: "https://images.unsplash.com/photo-1617788138017-80ad40651399?auto=format&fit=crop&w=1200&q=80", caption: "The e-tron GT's low, wide stance gives it a presence that commands attention on the road.", fullWidth: false },
        { type: "text" as const, content: "The interior is classic Audi — clean, logical, and beautifully finished. The 12.3-inch Virtual Cockpit display is crisp and configurable, while the 10.1-inch MMI touchscreen handles infotainment. The materials are top-notch, with optional Valcona leather and carbon-fibre trim. The back seat is surprisingly spacious for a car this sleek, and the 405-litre boot is practical enough for weekend getaways." },
        { type: "text" as const, content: "At an expected price of ₹1.8 crore in India, the e-tron GT positions itself against the Porsche Taycan and Tesla Model S. It may not be as sporty as the Taycan or as tech-focused as the Tesla, but it offers something neither can: the perfect balance of luxury, performance, and everyday usability. For the Indian executive who wants to go electric without compromise, the e-tron GT is the answer." }
      ]
    },
    {
      name: "Tesla Model X Plaid",
      category: "Electric",
      tags: ["Tesla", "Electric", "SUV", "Autopilot"],
      excerpt: "Tesla's flagship SUV gets the Plaid treatment with over 1,000 hp. We test it in Bangalore's traffic to see if raw power translates to real-world usability.",
      readTime: 6,
      body: [
        { type: "text" as const, content: "The Tesla Model X Plaid is the fastest production SUV ever made. With 1,020 hp from its tri-motor setup, it accelerates from 0-100 km/h in 2.5 seconds — quicker than most supercars. But the real question for Indian buyers is not how fast it goes, but how well it lives with the realities of Indian roads, traffic, and charging infrastructure." },
        { type: "specs-table" as const, specs: [
          { label: "Motor", value: "Tri-Motor AWD" },
          { label: "Power", value: "1,020 hp (760 kW)" },
          { label: "Torque", value: "1,420 Nm" },
          { label: "0-100 km/h", value: "2.5 seconds" },
          { label: "Top Speed", value: "262 km/h" },
          { label: "Battery", value: "100 kWh" },
          { label: "Range (EPA)", value: "543 km" },
          { label: "Seating", value: "6 or 7 passengers" }
        ]},
        { type: "text" as const, content: "In Bangalore's notorious traffic, the Model X Plaid is surprisingly manageable. The one-pedal driving mode makes stop-and-go traffic less fatiguing, and the Autopilot system handles highway cruising with competence. The falcon-wing doors, while dramatic, are genuinely practical in tight parking spaces — they open upwards instead of outwards, making it easier to load children and groceries in cramped garages." },
        { type: "quote" as const, text: "The Model X Plaid is a paradox — it's the fastest SUV in the world, yet it's also one of the most practical family cars you can buy. Tesla has achieved something remarkable.", attribution: "Priya Sharma" },
        { type: "image" as const, src: "https://images.unsplash.com/photo-1560958089-b8a1929cea89?auto=format&fit=crop&w=1200&q=80", caption: "The Model X Plaid's minimalist interior is dominated by a 17-inch central touchscreen.", fullWidth: true },
        { type: "text" as const, content: "The interior is pure Tesla — minimalist to the point of being spartan. The 17-inch central touchscreen controls everything from climate to steering adjustment. There are no physical buttons, which takes getting used to but eventually feels intuitive. The panoramic windshield is spectacular, flooding the cabin with natural light and creating an airy, spacious feeling." },
        { type: "text" as const, content: "The ride quality is firm but not harsh, and the air suspension does a reasonable job of smoothing out rough surfaces. However, the low-profile tyres struggle with India's potholed roads, and you'll want to stick to smoother highways. The range of 543 km is achievable in real-world conditions, and Tesla's Supercharger network, while limited in India, is growing. At ₹2 crore, it's not cheap, but nothing with 1,020 hp ever is." }
      ]
    },
    {
      name: "BMW M5 Hybrid",
      category: "Supercars",
      tags: ["BMW", "M5", "Hybrid", "Performance Sedan"],
      excerpt: "The new BMW M5 goes hybrid with 718 hp. We test it on the narrow roads of Goa to see if a 2.5-tonne sedan can still be a driver's car.",
      readTime: 7,
      body: [
        { type: "text" as const, content: "The BMW M5 has always been the ultimate sleeper — a luxury sedan that can embarrass sports cars at the traffic lights. The new G90 generation takes this philosophy further with a plug-in hybrid powertrain that produces a staggering 718 hp. But with the added weight of batteries and electric motors, can the new M5 still deliver the driving experience that made its predecessors legendary?" },
        { type: "specs-table" as const, specs: [
          { label: "Engine", value: "4.4L Twin-Turbo V8 + Electric Motor" },
          { label: "Combined Power", value: "718 hp (535 kW)" },
          { label: "Combined Torque", value: "1,000 Nm" },
          { label: "0-100 km/h", value: "3.5 seconds" },
          { label: "Top Speed", value: "305 km/h" },
          { label: "Battery", value: "18.6 kWh" },
          { label: "EV Range", value: "69 km (WLTP)" },
          { label: "Weight", value: "2,445 kg" }
        ]},
        { type: "text" as const, content: "On the narrow, winding roads of Goa, the M5's size becomes apparent. At 5.1 metres long and nearly 2.5 tonnes, it is not a car that dances through tight hairpins. But BMW's engineers have worked miracles with the chassis. The rear-wheel steering makes the car feel smaller than it is, and the adaptive M suspension manages the weight with surprising competence. The steering is quick and precise, though it lacks the feedback of older M cars." },
        { type: "quote" as const, text: "The new M5 is not the sharpest tool in the shed, but it's the most versatile. It can carry four adults in luxury, then rocket down a highway at 300 km/h without breaking a sweat.", attribution: "Aarav Mehta" },
        { type: "image" as const, src: "https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=1200&q=80", caption: "The M5's aggressive front end houses a twin-turbo V8 paired with an electric motor.", fullWidth: true },
        { type: "text" as const, content: "The hybrid system is the star of the show. In EV mode, the M5 can cruise silently for up to 69 km, making it perfect for short commutes. But the real magic happens when both power sources work together. The electric motor fills the turbo lag, creating a seamless wave of torque that pins you to the seat. The 8-speed automatic gearbox is smooth and quick, and the xDrive all-wheel-drive system provides incredible traction in all conditions." },
        { type: "text" as const, content: "The interior is a masterclass in luxury. The curved display housing the instrument cluster and infotainment is sharp and responsive. The Merino leather seats are supremely comfortable, and the Bowers & Wilkins sound system is one of the best in any car. The rear seat is spacious enough for three adults, and the 500-litre boot is practical for weekend getaways." },
        { type: "text" as const, content: "At an expected price of ₹2.5 crore in India, the M5 competes with the Mercedes-AMG E63 and Porsche Panamera. It may not be as raw as the old M5, but it's more complete, more versatile, and more relevant for the modern world. For the executive who wants performance without sacrificing practicality, the new M5 is the ultimate choice." }
      ]
    },
    {
      name: "Ford F-150 Raptor R",
      category: "SUV & Trucks",
      tags: ["Ford", "Raptor", "Off-Road", "V8"],
      excerpt: "The Ford F-150 Raptor R packs a supercharged V8 and is built to conquer deserts. We take it to the Thar Desert to test its off-road credentials.",
      readTime: 6,
      body: [
        { type: "text" as const, content: "The Ford F-150 Raptor R is not a truck — it is a weapon. With a supercharged 5.2-litre V8 producing 720 hp, FOX Live Valve suspension with 15 inches of travel, and 37-inch all-terrain tyres, it is designed to conquer terrain that would destroy most vehicles. We took it to the Thar Desert in Rajasthan to see if it lives up to its legendary reputation." },
        { type: "specs-table" as const, specs: [
          { label: "Engine", value: "5.2L Supercharged V8" },
          { label: "Power", value: "720 hp (537 kW)" },
          { label: "Torque", value: "868 Nm" },
          { label: "0-100 km/h", value: "4.5 seconds" },
          { label: "Suspension", value: "FOX 3.1 Live Valve" },
          { label: "Tyres", value: "37-inch BFGoodrich KO2" },
          { label: "Ground Clearance", value: "333 mm" },
          { label: "Water Fording", value: "900 mm" }
        ]},
        { type: "text" as const, content: "In the Thar Desert, the Raptor R comes alive. The supercharged V8 roars as it powers through sand dunes, the suspension absorbing impacts that would launch other trucks into the air. The 37-inch tyres dig into loose sand with authority, and the four-wheel-drive system distributes power with precision. It is not fast in the traditional sense — it is unstoppable." },
        { type: "quote" as const, text: "The Raptor R doesn't care what's underneath it — sand, rocks, mud, or nothing. It just goes. It is the most capable off-road vehicle I have ever driven.", attribution: "Aarav Mehta" },
        { type: "image" as const, src: "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=1200&q=80", caption: "The Raptor R's 37-inch tyres and FOX suspension make it unstoppable in the desert.", fullWidth: true },
        { type: "text" as const, content: "On the road, the Raptor R is surprisingly civilised. The cabin is well-insulated, and the 10-speed automatic gearbox shifts smoothly. The ride quality is firm but controlled, and the steering is light enough for easy manoeuvring. It is not a car you'd want to drive through Mumbai traffic every day, but for weekend adventures, it is unmatched." },
        { type: "text" as const, content: "For Indian buyers, the Raptor R is available as a CBU import at approximately ₹1.2 crore. It is expensive, but you are buying more than a truck — you are buying the ability to go anywhere, do anything, and look good doing it. For the adventurous Indian who wants the ultimate off-road toy, the Raptor R is the only choice." }
      ]
    },
    {
      name: "Porsche 911 Carrera RS 2.7",
      category: "Classic",
      tags: ["Porsche", "Classic", "911", "Vintage"],
      excerpt: "The 1973 Porsche 911 Carrera RS 2.7 is the most iconic 911 ever made. We drove a pristine example to understand why it commands millions at auction.",
      readTime: 8,
      body: [
        { type: "text" as const, content: "In the modern era of active aero, dual-clutch gearboxes, and electric power steering, cars have become incredibly capable. But they have also grown distant. If you want to remember what driving actually feels like, you need to go back to 1973. The Porsche 911 Carrera RS 2.7 is not just a car — it is a time machine that transports you to an era when driving was raw, mechanical, and deeply personal." },
        { type: "image" as const, src: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1200&q=80", caption: "The iconic ducktail spoiler of the Carrera RS 2.7 — one of the most recognisable design elements in automotive history.", fullWidth: true },
        { type: "specs-table" as const, specs: [
          { label: "Engine", value: "2.7L Flat-6 Naturally Aspirated" },
          { label: "Power", value: "210 hp @ 6,300 rpm" },
          { label: "Torque", value: "255 Nm @ 5,100 rpm" },
          { label: "0-100 km/h", value: "5.8 seconds" },
          { label: "Top Speed", value: "245 km/h" },
          { label: "Weight", value: "1,075 kg" },
          { label: "Production", value: "1,580 units (1973)" },
          { label: "Current Value", value: "₹15-25 crore" }
        ]},
        { type: "text" as const, content: "The moment you turn the key, the air-cooled flat-six erupts with a mechanical symphony that no modern car can replicate. There is no sound insulation, no turbo whoosh, no electric whine — just the raw, unfiltered sound of combustion. The steering is heavy at low speeds but comes alive above 60 km/h, communicating every surface change through the thin wooden rim of the steering wheel." },
        { type: "quote" as const, text: "Driving a 1973 RS is like having a conversation with the car. Every input is answered with feedback. It is the most honest driving experience I have ever had.", attribution: "Priya Sharma" },
        { type: "text" as const, content: "The 2.7-litre engine produces just 210 hp — less than a modern hot hatch. But the RS weighs only 1,075 kg, which means the power-to-weight ratio is still competitive. More importantly, the driving experience is unfiltered. There is no traction control, no stability control, no ABS. Just you, the car, and the road. It demands respect, skill, and attention, but it rewards bravery with an experience that no modern car can match." },
        { type: "text" as const, content: "Today, a pristine Carrera RS 2.7 commands between ₹15-25 crore at auction, making it one of the most valuable 911s in existence. Only 1,580 were built, and many have been crashed, modified, or lost to time. For the collector with deep pockets and a passion for driving purity, the RS 2.7 is the ultimate trophy. It is not just a car — it is a piece of automotive history that happens to be incredibly fun to drive." }
      ]
    },
    {
      name: "Monaco GP & Le Mans",
      category: "Motorsport",
      tags: ["F1", "Le Mans", "Motorsport", "Endurance"],
      excerpt: "How modern Formula 1 hybrid technology is trickling down to transform the hypercars competing in the World Endurance Championship.",
      readTime: 7,
      body: [
        { type: "text" as const, content: "Motorsport has always been the ultimate laboratory. The disc brakes, active suspension, and carbon fiber materials that we take for granted in road cars today were once secret weapons on race tracks. Now, a new convergence is happening between Formula 1 and the World Endurance Championship, and the technology transfer is accelerating at an unprecedented rate." },
        { type: "image" as const, src: "https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?auto=format&fit=crop&w=1200&q=80", caption: "The intersection of F1 and endurance racing is creating a new generation of hypercars.", fullWidth: true },
        { type: "text" as const, content: "The 2024 WEC season has been a watershed moment for endurance racing. Ferrari's 499P, powered by a hybrid V6 derived from F1 technology, won Le Mans for the first time in 50 years. Toyota's GR010 Hybrid continues to dominate, while Peugeot's 9X8 and Porsche's 963 LMDh are pushing the boundaries of what a hybrid race car can achieve. The technology sharing between F1 and WEC has never been more direct." },
        { type: "quote" as const, text: "The lines between F1 and endurance racing are blurring. The hybrid systems, energy recovery, and aerodynamic concepts are converging in ways that benefit both series and, ultimately, road car buyers.", attribution: "Aarav Mehta" },
        { type: "specs-table" as const, specs: [
          { label: "Ferrari 499P", value: "3.0L V6 Hybrid — 680 hp total" },
          { label: "Toyota GR010", value: "3.5L V6 Hybrid — 680 hp total" },
          { label: "Porsche 963", value: "4.6L V8 Hybrid — 680 hp total" },
          { label: "Peugeot 9X8", value: "2.6L V6 Hybrid — 680 hp total" },
          { label: "Energy Recovery", value: "Front axle regen + battery" },
          { label: "Deployment", value: "Manual boost via steering wheel button" }
        ]},
        { type: "text" as const, content: "For Indian motorsport fans, the F1-WEC convergence offers a new perspective on racing. While India doesn't have an F1 team, the technology developed in these series will eventually find its way into Indian cars. Tata Motors' partnership with Jaguar Land Rover, Mahindra's Formula E programme, and the growing interest in motorsport across the country suggest that India is not just a spectator — it is becoming a participant in the automotive technology revolution." },
        { type: "text" as const, content: "The 2025 season promises even more convergence. Aston Martin will enter WEC with a car developed using F1 aerodynamic knowledge, while Cadillac's new LMDh entry leverages technology from its Formula 1 programme. The result is a golden age of endurance racing, where the cars are faster, more efficient, and more relevant to road cars than ever before. For enthusiasts, it is the best time to be alive." }
      ]
    }
  ];

  // Add the detailed articles
  for (const articleData of carModels) {
    result.push({
      _id: `d${result.length}`,
      slug: articleData.name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, ""),
      title: articleData.name,
      excerpt: articleData.excerpt,
      coverImage: `https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1200&q=80`,
      category: articleData.category,
      tags: articleData.tags,
      author: authors[result.length % authors.length],
      readTime: articleData.readTime,
      publishedAt: new Date(Date.now() - result.length * 86400000).toISOString(),
      featured: false,
      viewCount: 5000 + (result.length * 340),
      body: articleData.body,
      comments: []
    });
  }

  // Generate additional varied articles
  const extraArticles = [
    {
      title: "KTM 390 Duke Gen 3 vs TVS Apache RR 310",
      category: "Bikes" as const,
      tags: ["KTM", "TVS", "Naked", "Comparison"],
      excerpt: "India's two most popular performance motorcycles go head to head. We compare the third-generation KTM 390 Duke against the TVS Apache RR 310 on track and road.",
      readTime: 6,
      body: [
        { type: "text" as const, content: "The sub-400cc performance segment in India has never been more competitive. KTM's third-generation 390 Duke brings a bigger engine, better electronics, and a revised chassis, while TVS's Apache RR 310 continues to impress with its track-focused dynamics and refined powertrain. We took both bikes to the Kari Motor Speedway in Coimbatore to settle this battle once and for all." },
        { type: "specs-table" as const, specs: [
          { label: "KTM 390 Duke", value: "399cc, 46 hp, 164 kg" },
          { label: "TVS Apache RR 310", value: "312cc, 34 hp, 174 kg" },
          { label: "KTM Price", value: "₹3.12 lakh" },
          { label: "TVS Price", value: "₹2.65 lakh" }
        ]},
        { type: "text" as const, content: "On the track, the KTM 390 Duke is the clear winner. The new 399cc engine produces 46 hp, which is a significant jump from the previous generation's 43 hp. The electronics package, including ride-by-wire, traction control, and quickshifter, makes it feel like a much more expensive motorcycle. The TVS Apache RR 310, while slower in a straight line, makes up for it with superior aerodynamics and a more planted feel at high speeds." },
        { type: "quote" as const, text: "The KTM 390 Duke is the hooligan of the group — it wants to wheelie, slide, and generally cause mischief. The Apache is the sensible choice, but the KTM is the fun choice.", attribution: "Aarav Mehta" },
        { type: "text" as const, content: "On the road, the story changes. The Apache RR 310's full fairing provides better wind protection, making it a more comfortable long-distance tourer. The KTM's upright riding position is more versatile for city riding, but the lack of wind protection becomes tiring on highways. Both bikes offer excellent build quality, but the TVS feels slightly more premium in its finishes." }
      ]
    },
    {
      title: "Honda City vs Maruti Suzuki Ciaz",
      category: "Reviews" as const,
      tags: ["Honda", "Maruti", "Sedan", "Comparison"],
      excerpt: "The Honda City and Maruti Suzuki Ciaz have battled for decades. We compare the latest versions to see which sedan deserves your money.",
      readTime: 5,
      body: [
        { type: "text" as const, content: "The mid-size sedan segment in India has been dominated by the Honda City for over two decades. But Maruti Suzuki's Ciaz has been quietly gaining ground, offering a compelling mix of features, efficiency, and value. We compare both cars to determine which one deserves the crown." },
        { type: "specs-table" as const, specs: [
          { label: "Honda City", value: "1.5L i-VTEC, 119 hp, CVT" },
          { label: "Maruti Ciaz", value: "1.5L K15C, 103 hp, 6AT" },
          { label: "City Price", value: "₹11.82 - 15.63 lakh" },
          { label: "Ciaz Price", value: "₹9.42 - 12.38 lakh" }
        ]},
        { type: "text" as const, content: "The Honda City has always been the driver's choice in this segment. Its 1.5-litre i-VTEC engine is refined and responsive, and the CVT gearbox is smooth and efficient. The steering is direct and the suspension is well-tuned for Indian roads. The Ciaz, while not as engaging to drive, offers a more comfortable ride and better fuel efficiency." },
        { type: "text" as const, content: "In terms of interior quality, the City takes the lead with its premium materials and build quality. The 8-inch touchscreen infotainment system is intuitive and feature-rich. The Ciaz's interior is functional but feels dated compared to the City. However, the Ciaz offers more rear seat space and a larger boot, making it more practical for families." }
      ]
    },
    {
      title: "Royal Enfield Himalayan 450 Long-Term Review",
      category: "Bikes" as const,
      tags: ["Royal Enfield", "Adventure", "Review", "Long-Term"],
      excerpt: "After 5,000 km with the new Himalayan 450, here's what we've learned about India's most ambitious adventure motorcycle.",
      readTime: 8,
      body: [
        { type: "text" as const, content: "When Royal Enfield launched the original Himalayan, it was a revelation for Indian adventure seekers, despite its heavy frame and breathless engine. The new 450 changes the entire narrative. After spending 5,000 km with the new Himalayan 450 — including a 2,000 km ride through Ladakh — we can confidently say this is the most significant motorcycle Royal Enfield has ever built." },
        { type: "specs-table" as const, specs: [
          { label: "Engine", value: "452cc Liquid-Cooled Single" },
          { label: "Power", value: "40.02 PS @ 8,000 rpm" },
          { label: "Torque", value: "40 Nm @ 5,500 rpm" },
          { label: "Weight", value: "196 kg" },
          { label: "Seat Height", value: "845 mm" },
          { label: "Fuel Tank", value: "17 litres" },
          { label: "Price", value: "₹2.69 lakh (ex-showroom)" }
        ]},
        { type: "text" as const, content: "The new Sherpa 450 engine is a revelation. Where the old 411cc engine felt agricultural and underpowered, the new 452cc liquid-cooled unit is smooth, responsive, and genuinely quick. It produces 40 PS and 40 Nm, which is more than enough for both highway cruising and off-road adventures. The 6-speed gearbox is slick and precise, and the slip-and-assist clutch reduces lever effort significantly." },
        { type: "quote" as const, text: "The Himalayan 450 is the first Royal Enfield that encourages you to chase the redline, rather than short-shifting on the torque wave. It has completely changed my perception of the brand.", attribution: "Aarav Mehta" },
        { type: "image" as const, src: "https://images.unsplash.com/photo-1571068316344-75bc76f77890?auto=format&fit=crop&w=1200&q=80", caption: "The Himalayan 450's new liquid-cooled engine is a massive improvement over the old air-cooled unit.", fullWidth: true },
        { type: "text" as const, content: "On the road, the Himalayan 450 is a different animal. The new chassis is lighter and stiffer, making it more agile in corners while maintaining the composed ride quality that adventure bikes demand. The suspension, with 200mm of travel at the front and 190mm at the rear, soaks up everything from potholes to gravel tracks with ease. The brakes, with a 320mm front disc, provide strong and progressive stopping power." },
        { type: "text" as const, content: "In Ladakh, the Himalayan 450 truly shines. At altitudes above 4,000 metres, where the old Himalayan would gasp for air, the new engine continues to pull strongly. The fuel injection system handles the thin air remarkably well, and the 17-litre tank provides enough range between fuel stops. The dual-purpose tyres grip well on both tarmac and gravel, and the upright riding position reduces fatigue on long days in the saddle." },
        { type: "text" as const, content: "After 5,000 km, the Himalayan 450 has proven itself as a genuine adventure motorcycle. It is not perfect — the seat could be more comfortable for long distances, the wind protection is inadequate at highway speeds, and the instrumentation could be more intuitive. But these are minor complaints about a motorcycle that represents a massive leap forward for Royal Enfield. At ₹2.69 lakh, it offers incredible value for money and is arguably the best adventure bike in India today." }
      ]
    }
  ];

  for (const data of extraArticles) {
    result.push({
      _id: `e${result.length}`,
      slug: data.title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, ""),
      title: data.title,
      excerpt: data.excerpt,
      coverImage: `https://images.unsplash.com/photo-1558981403-c5f9899a28bc?auto=format&fit=crop&w=1200&q=80`,
      category: data.category,
      tags: data.tags,
      author: authors[result.length % authors.length],
      readTime: data.readTime,
      publishedAt: new Date(Date.now() - result.length * 86400000).toISOString(),
      featured: false,
      viewCount: 5000 + (result.length * 340),
      body: data.body,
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