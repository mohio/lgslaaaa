const { createServer } = require("http");
const { parse } = require("url");
const next = require("next");
const fs = require("fs");
const path = require("path");

const dev = process.env.NODE_ENV !== "production";
const hostname = process.env.HOST || "localhost";
const port = parseInt(process.env.PORT || "3000", 10);

// Get the project root directory
const projectRoot = __dirname;

// Initialize Next.js app
const app = next({ dev, hostname, port });
const handle = app.getRequestHandler();

// Data directory for CMS
const dataDir = path.join(projectRoot, "data");
if (!fs.existsSync(dataDir)) {
  fs.mkdirSync(dataDir, { recursive: true });
}

// Uploads directory
const uploadsDir = path.join(projectRoot, "public", "uploads");
if (!fs.existsSync(uploadsDir)) {
  fs.mkdirSync(uploadsDir, { recursive: true });
}

console.log("Project root:", projectRoot);
console.log("Data directory:", dataDir);
console.log("Uploads directory:", uploadsDir);

// Initialize default data files if they don't exist
const defaultData = {
  settings: {
    siteName: "GAN Group",
    siteTagline: "Барилгын цогц үйлчилгээг нэг дороос",
    phone1: "7777-7107",
    phone2: "9911-8172",
    phone3: "9906-4466",
    email: "info@gan.mn",
    address: "Улаанбаатар хот, СБД, 3-р хороо, Сөүлийн гудамж, Сөүл Плаза, 603",
    facebook: "",
    instagram: "",
    linkedin: "",
  },
  services: [
    { id: 1, title: "Зөвлөх үйлчилгээ", description: "Төслийн менежмент, инженерчлэл", icon: "MessageSquare" },
    { id: 2, title: "Зураг төсөл", description: "Иж бүрэн зураг төсөл", icon: "PenTool" },
    { id: 3, title: "Төсөвт өртөг", description: "Барилгын төслийн санхүүгийн тооцоолол", icon: "Calculator" },
    { id: 4, title: "Каркас үйлдвэрлэл", description: "Ган каркас үйлдвэрлэл", icon: "Layers" },
    { id: 5, title: "Барилгын өргөтгөл", description: "Өргөтгөл, давхар нэмэх", icon: "Home" },
    { id: 6, title: "Барилга угсралт", description: "Бүх төрлийн барилга угсралт", icon: "Building2" },
  ],
  projects: [
    { id: 1, title: "Амины орон сууц", category: "Каркас + Угсралт", image: "project01.jpg" },
    { id: 2, title: "Барилгын өргөтгөл", category: "Барилга давхарлах", image: "project05.jpg" },
    { id: 3, title: "Дээврийн каркас", category: "Каркас угсралт", image: "project10.jpg" },
    { id: 4, title: "Үйлчилгээний барилга", category: "Зураг төсөл + Гүйцэтгэл", image: "project15.jpg" },
    { id: 5, title: "Хотхоны төсөл", category: "Цогц шийдэл", image: "project20.jpg" },
    { id: 6, title: "Амины орон сууц", category: "Каркас үйлдвэрлэл", image: "project25.jpg" },
  ],
  companies: [
    { id: 1, name: "Прайм Стийл ХХК", description: "Төсөл, зөвлөх, төсөв, каркас", logo: "primesteel.png" },
    { id: 2, name: "Юнирүүтс ХХК", description: "Зураг төсөл", logo: "uniroots.png" },
    { id: 3, name: "Префаб Хаус ХХК", description: "Барилга угсралт", logo: "prebhouse.png" },
  ],
  stats: {
    projects: "200+",
    years: "10+",
    companies: "3",
  },
  heroMedia: {
    type: "video",
    videoUrl: "https://pub-4fd1372fe4174db1963cfd915801ba21.r2.dev/hero.mp4",
    imageUrl: "https://pub-4fd1372fe4174db1963cfd915801ba21.r2.dev/project%2001.JPG",
  },
  sliderImages: [
    "https://pub-4fd1372fe4174db1963cfd915801ba21.r2.dev/project%2001.JPG",
    "https://pub-4fd1372fe4174db1963cfd915801ba21.r2.dev/project%2002.JPG",
    "https://pub-4fd1372fe4174db1963cfd915801ba21.r2.dev/project%2003.JPG",
    "https://pub-4fd1372fe4174db1963cfd915801ba21.r2.dev/project%2004.JPG",
    "https://pub-4fd1372fe4174db1963cfd915801ba21.r2.dev/project%2005.JPG",
    "https://pub-4fd1372fe4174db1963cfd915801ba21.r2.dev/project%2006.JPG",
    "https://pub-4fd1372fe4174db1963cfd915801ba21.r2.dev/project%2007.JPG",
    "https://pub-4fd1372fe4174db1963cfd915801ba21.r2.dev/project%2008.JPG",
    "https://pub-4fd1372fe4174db1963cfd915801ba21.r2.dev/project%2009.JPG",
    "https://pub-4fd1372fe4174db1963cfd915801ba21.r2.dev/project%2010.JPG",
  ],
  admins: [
    { username: "admin", password: "gan2024" }
  ],
  projectDetails: [
    {
      id: 1,
      title: "Амины орон сууц - А төсөл",
      category: "Каркас + Угсралт",
      location: "Хан-Уул дүүрэг",
      year: "2024",
      duration: "6 сар",
      area: "450 м²",
      description: "Орчин үеийн хийцтэй, 2 давхар амины орон сууцны барилга. Ган каркас технологи ашиглан богино хугацаанд, өндөр чанартай баригдсан.",
      features: ["Ган каркас систем", "Дулаалга технологи", "Орчин үеийн дизайн", "Эрчим хүчний хэмнэлт"],
      images: [
        "https://pub-4fd1372fe4174db1963cfd915801ba21.r2.dev/project%2001.JPG",
        "https://pub-4fd1372fe4174db1963cfd915801ba21.r2.dev/project%2002.JPG",
        "https://pub-4fd1372fe4174db1963cfd915801ba21.r2.dev/project%2003.JPG",
        "https://pub-4fd1372fe4174db1963cfd915801ba21.r2.dev/project%2004.JPG"
      ]
    },
    {
      id: 2,
      title: "Барилгын өргөтгөл - Б төсөл",
      category: "Барилга давхарлах",
      location: "Баянзүрх дүүрэг",
      year: "2023",
      duration: "4 сар",
      area: "320 м²",
      description: "Одоо байгаа барилга дээр 2 давхар нэмж өргөтгөсөн. Барилгын үндсэн бүтцэд нөлөөлөхгүйгээр шинэ давхруудыг ган каркасаар барьсан.",
      features: ["Давхар нэмэх технологи", "Хөнгөн жин бүтэц", "Хурдан угсралт", "Барилгын бат бөх байдал"],
      images: [
        "https://pub-4fd1372fe4174db1963cfd915801ba21.r2.dev/project%2005.JPG",
        "https://pub-4fd1372fe4174db1963cfd915801ba21.r2.dev/project%2006.JPG",
        "https://pub-4fd1372fe4174db1963cfd915801ba21.r2.dev/project%2007.JPG",
        "https://pub-4fd1372fe4174db1963cfd915801ba21.r2.dev/project%2008.JPG"
      ]
    },
    {
      id: 3,
      title: "Дээврийн каркас - В төсөл",
      category: "Каркас угсралт",
      location: "Сонгинохайрхан дүүрэг",
      year: "2024",
      duration: "2 сар",
      area: "180 м²",
      description: "Орон сууцны барилгын дээврийн хийцийг ган каркасаар шинэчилсэн. Дээврийн доторлогоо болон дулаалгын ажлуудыг хамт гүйцэтгэсэн.",
      features: ["Дээврийн ган каркас", "Усны тусгаарлагч", "Дулаан тусгаарлагч", "Урт насалт материал"],
      images: [
        "https://pub-4fd1372fe4174db1963cfd915801ba21.r2.dev/project%2009.JPG",
        "https://pub-4fd1372fe4174db1963cfd915801ba21.r2.dev/project%2010.JPG",
        "https://pub-4fd1372fe4174db1963cfd915801ba21.r2.dev/project%2011.JPG",
        "https://pub-4fd1372fe4174db1963cfd915801ba21.r2.dev/project%2012.JPG"
      ]
    },
    {
      id: 4,
      title: "Үйлчилгээний барилга",
      category: "Зураг төсөл + Гүйцэтгэл",
      location: "Сүхбаатар дүүрэг",
      year: "2023",
      duration: "8 сар",
      area: "1200 м²",
      description: "3 давхар үйлчилгээний барилга. Зураг төслөөс эхлээд бүрэн гүйцэтгэл хүртэл цогц үйлчилгээ үзүүлсэн.",
      features: ["Цогц шийдэл", "Олон функцийн зай", "Орчин үеийн хийц", "Эрчим хүчний системүүд"],
      images: [
        "https://pub-4fd1372fe4174db1963cfd915801ba21.r2.dev/project%2013.JPG",
        "https://pub-4fd1372fe4174db1963cfd915801ba21.r2.dev/project%2014.JPG",
        "https://pub-4fd1372fe4174db1963cfd915801ba21.r2.dev/project%2015.JPG",
        "https://pub-4fd1372fe4174db1963cfd915801ba21.r2.dev/project%2016.JPG"
      ]
    },
    {
      id: 5,
      title: "Хотхоны төсөл",
      category: "Цогц шийдэл",
      location: "Налайх дүүрэг",
      year: "2024",
      duration: "12 сар",
      area: "5000 м²",
      description: "20 амины орон сууц бүхий хотхон. Бүх барилгыг ган каркас технологиор баригдсан. Дэд бүтэц, тохижилтын ажлуудыг хамт гүйцэтгэсэн.",
      features: ["Хотхон төлөвлөлт", "Дэд бүтэц", "Ландшафт дизайн", "Аюулгүй байдал"],
      images: [
        "https://pub-4fd1372fe4174db1963cfd915801ba21.r2.dev/project%2017.JPG",
        "https://pub-4fd1372fe4174db1963cfd915801ba21.r2.dev/project%2018.JPG",
        "https://pub-4fd1372fe4174db1963cfd915801ba21.r2.dev/project%2019.JPG",
        "https://pub-4fd1372fe4174db1963cfd915801ba21.r2.dev/project%2020.JPG"
      ]
    },
    {
      id: 6,
      title: "Амины орон сууц - Б төсөл",
      category: "Каркас үйлдвэрлэл",
      location: "Чингэлтэй дүүрэг",
      year: "2023",
      duration: "5 сар",
      area: "380 м²",
      description: "Захиалагчийн хүсэлтээр тусгай дизайнтай баригдсан амины орон сууц. Үйлдвэрлэлээс угсралт хүртэл бүрэн хариуцсан.",
      features: ["Тусгай дизайн", "Премиум материал", "Ухаалаг гэр систем", "Өндөр дулаалга"],
      images: [
        "https://pub-4fd1372fe4174db1963cfd915801ba21.r2.dev/project%2021.JPG",
        "https://pub-4fd1372fe4174db1963cfd915801ba21.r2.dev/project%2022.JPG",
        "https://pub-4fd1372fe4174db1963cfd915801ba21.r2.dev/project%2023.JPG",
        "https://pub-4fd1372fe4174db1963cfd915801ba21.r2.dev/project%2024.JPG"
      ]
    }
  ],
  companyDetails: {
    "prime-steel": {
      slug: "prime-steel",
      name: "Прайм Стийл ХХК",
      logo: "https://pub-4fd1372fe4174db1963cfd915801ba21.r2.dev/primesteel.png",
      tagline: "Ган каркас үйлдвэрлэлийн тэргүүлэгч",
      description: "Прайм Стийл ХХК нь 2014 онд үүсгэн байгуулагдсан бөгөөд Монгол улсын барилгын салбарт ган каркас технологийг нэвтрүүлэгч тэргүүлэх компани юм.\n\nБид орчин үеийн технологи, дэвшилтэт тоног төхөөрөмж ашиглан дотоодын болон олон улсын стандартад нийцсэн ган каркас бүтээгдэхүүн үйлдвэрлэдэг.",
      color: "#E63946",
      heroImage: "https://pub-4fd1372fe4174db1963cfd915801ba21.r2.dev/project%2010.JPG",
      services: [
        { title: "Ган каркас үйлдвэрлэл", description: "Орон сууц, үйлдвэрийн барилгын ган каркас", icon: "Layers" },
        { title: "Төсөв тооцоо", description: "Барилгын төслийн нарийвчилсан төсөв", icon: "Calculator" },
        { title: "Зөвлөх үйлчилгээ", description: "Инженерийн зөвлөгөө, шийдэл", icon: "MessageSquare" },
        { title: "Зураг төсөл", description: "Ган каркасын зураг төсөл боловсруулалт", icon: "Ruler" }
      ],
      stats: [
        { value: "150+", label: "Амжилттай төсөл" },
        { value: "10+", label: "Жилийн туршлага" },
        { value: "50+", label: "Мэргэжилтэн" },
        { value: "100%", label: "Сэтгэл ханамж" }
      ],
      achievements: [
        "ISO 9001:2015 чанарын удирдлагын систем",
        "Монгол улсын шилдэг 100 аж ахуйн нэгж",
        "Барилгын салбарын инноваци шагнал",
        "Олон улсын түншлэл"
      ],
      projects: [
        "https://pub-4fd1372fe4174db1963cfd915801ba21.r2.dev/project%2001.JPG",
        "https://pub-4fd1372fe4174db1963cfd915801ba21.r2.dev/project%2005.JPG",
        "https://pub-4fd1372fe4174db1963cfd915801ba21.r2.dev/project%2010.JPG",
        "https://pub-4fd1372fe4174db1963cfd915801ba21.r2.dev/project%2015.JPG"
      ]
    },
    "uniroots": {
      slug: "uniroots",
      name: "Юнирүүтс ХХК",
      logo: "https://pub-4fd1372fe4174db1963cfd915801ba21.r2.dev/uniroots.png",
      tagline: "Зураг төслийн мэргэжлийн шийдэл",
      description: "Юнирүүтс ХХК нь архитектур, инженерийн зураг төсөл боловсруулах чиглэлээр мэргэшсэн компани юм.\n\nБид орон сууц, олон нийтийн барилга, үйлдвэрийн барилга, дэд бүтцийн төслүүдийн зураг төсөл боловсруулж, захиалагчийн хүсэл сонирхолд нийцсэн, стандартын шаардлага хангасан шийдлүүдийг санал болгодог.",
      color: "#2A9D8F",
      heroImage: "https://pub-4fd1372fe4174db1963cfd915801ba21.r2.dev/project%2020.JPG",
      services: [
        { title: "Архитектурын зураг төсөл", description: "Орон сууц, олон нийтийн барилга", icon: "PenTool" },
        { title: "Инженерийн зураг төсөл", description: "Бүтээц, цахилгаан, сантехник", icon: "Ruler" },
        { title: "Интерьер дизайн", description: "Дотоод зай төлөвлөлт", icon: "Building2" },
        { title: "3D визуализаци", description: "Бодит төрх дүрслэл", icon: "Target" }
      ],
      stats: [
        { value: "200+", label: "Зураг төсөл" },
        { value: "8+", label: "Жилийн туршлага" },
        { value: "25+", label: "Архитектор, инженер" },
        { value: "98%", label: "Үйлчлүүлэгчийн сэтгэл ханамж" }
      ],
      achievements: [
        "Архитекторуудын холбооны гишүүн",
        "BIM технологи нэвтрүүлсэн",
        "Тогтвортой барилгын зураг төсөл",
        "AutoCAD, Revit мэргэшсэн баг"
      ],
      projects: [
        "https://pub-4fd1372fe4174db1963cfd915801ba21.r2.dev/project%2020.JPG",
        "https://pub-4fd1372fe4174db1963cfd915801ba21.r2.dev/project%2021.JPG",
        "https://pub-4fd1372fe4174db1963cfd915801ba21.r2.dev/project%2022.JPG",
        "https://pub-4fd1372fe4174db1963cfd915801ba21.r2.dev/project%2025.JPG"
      ]
    },
    "prefab-house": {
      slug: "prefab-house",
      name: "Префаб Хаус ХХК",
      logo: "https://pub-4fd1372fe4174db1963cfd915801ba21.r2.dev/prebhouse.png",
      tagline: "Барилга угсралтын найдвартай түнш",
      description: "Префаб Хаус ХХК нь барилга угсралт, засвар үйлчилгээ, барилгын материал нийлүүлэлтийн чиглэлээр үйл ажиллагаа явуулдаг.\n\nБид модульчлагдсан барилга, угсармал байгууламж, орон сууцны барилга угсралтын ажлыг өндөр чанартай, цаг хугацаандаа гүйцэтгэдэг.",
      color: "#E9C46A",
      heroImage: "https://pub-4fd1372fe4174db1963cfd915801ba21.r2.dev/project%2030.JPG",
      services: [
        { title: "Барилга угсралт", description: "Бүх төрлийн барилга угсралтын ажил", icon: "HardHat" },
        { title: "Модульчлагдсан барилга", description: "Угсармал, шуурхай барилга", icon: "Building2" },
        { title: "Барилгын өргөтгөл", description: "Давхар нэмэх, өргөтгөх", icon: "Layers" },
        { title: "Засвар үйлчилгээ", description: "Их болон урсгал засвар", icon: "Users" }
      ],
      stats: [
        { value: "100+", label: "Угсарсан барилга" },
        { value: "7+", label: "Жилийн туршлага" },
        { value: "80+", label: "Ажилтан" },
        { value: "95%", label: "Цаг хугацаандаа" }
      ],
      achievements: [
        "Барилгын тусгай зөвшөөрөлтэй",
        "Хөдөлмөрийн аюулгүй байдлын гэрчилгээ",
        "Чанарын баталгаат үйлчилгээ",
        "24/7 засвар үйлчилгээ"
      ],
      projects: [
        "https://pub-4fd1372fe4174db1963cfd915801ba21.r2.dev/project%2030.JPG",
        "https://pub-4fd1372fe4174db1963cfd915801ba21.r2.dev/project%2031.JPG",
        "https://pub-4fd1372fe4174db1963cfd915801ba21.r2.dev/project%2032.JPG",
        "https://pub-4fd1372fe4174db1963cfd915801ba21.r2.dev/project%2034.JPG"
      ]
    }
  }
};

// Initialize data files
for (const [key, value] of Object.entries(defaultData)) {
  const filePath = path.join(dataDir, `${key}.json`);
  if (!fs.existsSync(filePath)) {
    fs.writeFileSync(filePath, JSON.stringify(value, null, 2));
  }
}

// Helper functions
function readData(filename) {
  const filePath = path.join(dataDir, `${filename}.json`);
  if (fs.existsSync(filePath)) {
    return JSON.parse(fs.readFileSync(filePath, "utf-8"));
  }
  return null;
}

function writeData(filename, data) {
  const filePath = path.join(dataDir, `${filename}.json`);
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2));
}

// Simple session storage (in production, use Redis or database)
const sessions = new Map();

function generateSessionId() {
  return Math.random().toString(36).substring(2) + Date.now().toString(36);
}

function parseCookies(cookieHeader) {
  const cookies = {};
  if (cookieHeader) {
    cookieHeader.split(";").forEach((cookie) => {
      const parts = cookie.split("=");
      cookies[parts[0].trim()] = parts[1]?.trim();
    });
  }
  return cookies;
}

// API handlers
function handleAPI(req, res) {
  const parsedUrl = parse(req.url, true);
  const { pathname, query } = parsedUrl;
  const cookies = parseCookies(req.headers.cookie);

  // CORS headers
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type, Authorization");

  if (req.method === "OPTIONS") {
    res.statusCode = 200;
    res.end();
    return true;
  }

  // Check authentication for protected routes
  const isAuthenticated = () => {
    const sessionId = cookies.sessionId;
    return sessionId && sessions.has(sessionId);
  };

  // Login endpoint
  if (pathname === "/api/auth/login" && req.method === "POST") {
    let body = "";
    req.on("data", (chunk) => { body += chunk; });
    req.on("end", () => {
      try {
        const { username, password } = JSON.parse(body);
        const admins = readData("admins");
        const admin = admins.find((a) => a.username === username && a.password === password);

        if (admin) {
          const sessionId = generateSessionId();
          sessions.set(sessionId, { username, createdAt: Date.now() });

          res.setHeader("Set-Cookie", `sessionId=${sessionId}; Path=/; HttpOnly; Max-Age=86400`);
          res.setHeader("Content-Type", "application/json");
          res.statusCode = 200;
          res.end(JSON.stringify({ success: true, message: "Амжилттай нэвтэрлээ" }));
        } else {
          res.setHeader("Content-Type", "application/json");
          res.statusCode = 401;
          res.end(JSON.stringify({ success: false, message: "Нэвтрэх нэр эсвэл нууц үг буруу" }));
        }
      } catch (error) {
        res.statusCode = 400;
        res.end(JSON.stringify({ success: false, message: "Invalid request" }));
      }
    });
    return true;
  }

  // Logout endpoint
  if (pathname === "/api/auth/logout" && req.method === "POST") {
    const sessionId = cookies.sessionId;
    if (sessionId) {
      sessions.delete(sessionId);
    }
    res.setHeader("Set-Cookie", "sessionId=; Path=/; HttpOnly; Max-Age=0");
    res.setHeader("Content-Type", "application/json");
    res.statusCode = 200;
    res.end(JSON.stringify({ success: true }));
    return true;
  }

  // Check auth endpoint
  if (pathname === "/api/auth/check") {
    res.setHeader("Content-Type", "application/json");
    res.statusCode = 200;
    res.end(JSON.stringify({ authenticated: isAuthenticated() }));
    return true;
  }

  // Public data endpoints (GET)
  if (pathname.startsWith("/api/data/") && req.method === "GET") {
    const dataType = pathname.replace("/api/data/", "");
    const data = readData(dataType);

    if (data !== null) {
      res.setHeader("Content-Type", "application/json");
      res.statusCode = 200;
      res.end(JSON.stringify(data));
    } else {
      res.statusCode = 404;
      res.end(JSON.stringify({ error: "Data not found" }));
    }
    return true;
  }

  // Protected data endpoints (POST/PUT)
  if (pathname.startsWith("/api/data/") && (req.method === "POST" || req.method === "PUT")) {
    if (!isAuthenticated()) {
      res.statusCode = 401;
      res.end(JSON.stringify({ error: "Unauthorized" }));
      return true;
    }

    const dataType = pathname.replace("/api/data/", "");
    let body = "";
    req.on("data", (chunk) => { body += chunk; });
    req.on("end", () => {
      try {
        const data = JSON.parse(body);
        writeData(dataType, data);
        res.setHeader("Content-Type", "application/json");
        res.statusCode = 200;
        res.end(JSON.stringify({ success: true, message: "Амжилттай хадгаллаа" }));
      } catch (error) {
        res.statusCode = 400;
        res.end(JSON.stringify({ error: "Invalid JSON data" }));
      }
    });
    return true;
  }

  // File upload endpoint with multipart form handling
  if (pathname === "/api/upload" && req.method === "POST") {
    if (!isAuthenticated()) {
      res.statusCode = 401;
      res.end(JSON.stringify({ error: "Unauthorized" }));
      return true;
    }

    // Use global uploadsDir
    if (!fs.existsSync(uploadsDir)) {
      fs.mkdirSync(uploadsDir, { recursive: true });
    }

    const chunks = [];
    req.on("data", (chunk) => chunks.push(chunk));
    req.on("end", () => {
      try {
        const buffer = Buffer.concat(chunks);
        const contentType = req.headers["content-type"] || "";

        let filename;
        let fileData;

        // Parse multipart form data
        if (contentType.includes("multipart/form-data")) {
          const boundary = contentType.split("boundary=")[1];
          if (boundary) {
            const parts = buffer.toString("binary").split("--" + boundary);

            for (const part of parts) {
              if (part.includes("filename=")) {
                // Extract filename from Content-Disposition
                const filenameMatch = part.match(/filename="([^"]+)"/);
                const originalName = filenameMatch ? filenameMatch[1] : "image.jpg";
                const ext = path.extname(originalName) || ".jpg";
                filename = `${Date.now()}-${Math.random().toString(36).substring(7)}${ext}`;

                // Extract file data (after double CRLF)
                const dataStart = part.indexOf("\r\n\r\n") + 4;
                const dataEnd = part.lastIndexOf("\r\n");
                if (dataStart > 3 && dataEnd > dataStart) {
                  fileData = Buffer.from(part.substring(dataStart, dataEnd), "binary");
                }
              }
            }
          }
        }

        // Fallback: treat entire buffer as file
        if (!filename) {
          filename = `${Date.now()}-${Math.random().toString(36).substring(7)}.jpg`;
          fileData = buffer;
        }

        if (fileData && fileData.length > 0) {
          const filepath = path.join(uploadsDir, filename);
          fs.writeFileSync(filepath, fileData);
          console.log("File saved to:", filepath);

          // Save to files metadata
          const filesMetadata = readData("files") || [];
          filesMetadata.unshift({
            name: filename,
            url: `/uploads/${filename}`,
            size: fileData.length,
            uploadedAt: new Date().toISOString()
          });
          writeData("files", filesMetadata);

          res.setHeader("Content-Type", "application/json");
          res.statusCode = 200;
          res.end(JSON.stringify({
            success: true,
            filename: filename,
            url: `/uploads/${filename}`,
            size: fileData.length
          }));
        } else {
          res.statusCode = 400;
          res.end(JSON.stringify({ error: "No file data received" }));
        }
      } catch (error) {
        console.error("Upload error:", error);
        res.statusCode = 500;
        res.end(JSON.stringify({ error: "Upload failed" }));
      }
    });
    return true;
  }

  // Get uploaded files list
  if (pathname === "/api/files" && req.method === "GET") {
    if (!isAuthenticated()) {
      res.statusCode = 401;
      res.end(JSON.stringify({ error: "Unauthorized" }));
      return true;
    }

    const filesMetadata = readData("files") || [];
    res.setHeader("Content-Type", "application/json");
    res.statusCode = 200;
    res.end(JSON.stringify(filesMetadata));
    return true;
  }

  // Delete file endpoint
  if (pathname.startsWith("/api/files/") && req.method === "DELETE") {
    if (!isAuthenticated()) {
      res.statusCode = 401;
      res.end(JSON.stringify({ error: "Unauthorized" }));
      return true;
    }

    const filename = pathname.replace("/api/files/", "");
    const filepath = path.join(uploadsDir, filename);

    try {
      // Delete physical file
      if (fs.existsSync(filepath)) {
        fs.unlinkSync(filepath);
      }

      // Remove from metadata
      const filesMetadata = readData("files") || [];
      const updatedFiles = filesMetadata.filter(f => f.name !== filename);
      writeData("files", updatedFiles);

      res.setHeader("Content-Type", "application/json");
      res.statusCode = 200;
      res.end(JSON.stringify({ success: true, message: "File deleted" }));
    } catch (error) {
      console.error("Delete error:", error);
      res.statusCode = 500;
      res.end(JSON.stringify({ error: "Delete failed" }));
    }
    return true;
  }

  // Serve uploaded files (static)
  if (pathname.startsWith("/uploads/")) {
    const filename = pathname.replace("/uploads/", "");
    const filepath = path.join(uploadsDir, filename);
    console.log("Serving file:", filepath);

    if (fs.existsSync(filepath)) {
      const ext = path.extname(filename).toLowerCase();
      const mimeTypes = {
        ".jpg": "image/jpeg",
        ".jpeg": "image/jpeg",
        ".png": "image/png",
        ".gif": "image/gif",
        ".webp": "image/webp",
        ".svg": "image/svg+xml"
      };

      res.setHeader("Content-Type", mimeTypes[ext] || "application/octet-stream");
      res.setHeader("Cache-Control", "public, max-age=31536000");
      res.statusCode = 200;
      fs.createReadStream(filepath).pipe(res);
      return true;
    } else {
      console.log("File not found:", filepath);
      res.statusCode = 404;
      res.end("File not found");
      return true;
    }
  }

  // Debug: List files in uploads directory
  if (pathname === "/api/debug/uploads" && req.method === "GET") {
    try {
      const files = fs.existsSync(uploadsDir) ? fs.readdirSync(uploadsDir) : [];
      res.setHeader("Content-Type", "application/json");
      res.statusCode = 200;
      res.end(JSON.stringify({
        uploadsDir: uploadsDir,
        exists: fs.existsSync(uploadsDir),
        files: files,
        projectRoot: projectRoot
      }));
    } catch (error) {
      res.statusCode = 500;
      res.end(JSON.stringify({ error: error.message }));
    }
    return true;
  }

  // Contact form submission
  if (pathname === "/api/contact" && req.method === "POST") {
    let body = "";
    req.on("data", (chunk) => { body += chunk; });
    req.on("end", () => {
      try {
        const contactData = JSON.parse(body);
        const contacts = readData("contacts") || [];
        contacts.push({
          ...contactData,
          id: Date.now(),
          createdAt: new Date().toISOString(),
          status: "new"
        });
        writeData("contacts", contacts);

        res.setHeader("Content-Type", "application/json");
        res.statusCode = 200;
        res.end(JSON.stringify({ success: true, message: "Таны хүсэлтийг хүлээн авлаа" }));
      } catch (error) {
        res.statusCode = 400;
        res.end(JSON.stringify({ error: "Invalid request" }));
      }
    });
    return true;
  }

  // Get contacts (admin only)
  if (pathname === "/api/contacts" && req.method === "GET") {
    if (!isAuthenticated()) {
      res.statusCode = 401;
      res.end(JSON.stringify({ error: "Unauthorized" }));
      return true;
    }

    const contacts = readData("contacts") || [];
    res.setHeader("Content-Type", "application/json");
    res.statusCode = 200;
    res.end(JSON.stringify(contacts));
    return true;
  }

  return false;
}

// Serve /uploads/* directly from disk.
// Next.js in production snapshots the public/ folder at startup, so files
// uploaded after the server starts would 404 until a restart. Serving them
// here makes new uploads visible immediately.
const UPLOAD_MIME_TYPES = {
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".png": "image/png",
  ".gif": "image/gif",
  ".webp": "image/webp",
  ".svg": "image/svg+xml",
  ".avif": "image/avif",
  ".bmp": "image/bmp",
  ".ico": "image/x-icon",
  ".mp4": "video/mp4",
  ".webm": "video/webm",
};

function serveUpload(req, res, pathname) {
  try {
    const relative = decodeURIComponent(pathname.replace(/^\/uploads\//, ""));
    const filepath = path.resolve(uploadsDir, relative);

    // Prevent path traversal - resolved path must stay inside uploadsDir
    if (!filepath.startsWith(path.resolve(uploadsDir) + path.sep)) {
      res.statusCode = 403;
      res.end("Forbidden");
      return;
    }

    if (!fs.existsSync(filepath) || !fs.statSync(filepath).isFile()) {
      res.statusCode = 404;
      res.end("Not Found");
      return;
    }

    const stat = fs.statSync(filepath);
    const ext = path.extname(filepath).toLowerCase();

    res.setHeader("Content-Type", UPLOAD_MIME_TYPES[ext] || "application/octet-stream");
    res.setHeader("Content-Length", stat.size);
    res.setHeader("Cache-Control", "public, max-age=31536000, immutable");
    res.statusCode = 200;

    if (req.method === "HEAD") {
      res.end();
      return;
    }

    const stream = fs.createReadStream(filepath);
    stream.on("error", () => {
      if (!res.headersSent) res.statusCode = 500;
      res.end();
    });
    stream.pipe(res);
  } catch (error) {
    console.error("Upload serve error:", error);
    res.statusCode = 500;
    res.end("Internal Server Error");
  }
}

app.prepare().then(() => {
  createServer(async (req, res) => {
    try {
      const parsedUrl = parse(req.url, true);

      // Serve uploaded files directly (visible immediately, no restart needed)
      if (parsedUrl.pathname.startsWith("/uploads/")) {
        serveUpload(req, res, parsedUrl.pathname);
        return;
      }

      // Handle API routes first
      if (parsedUrl.pathname.startsWith("/api/")) {
        const handled = handleAPI(req, res);
        if (handled) return;
      }

      // Let Next.js handle all other routes
      await handle(req, res, parsedUrl);
    } catch (err) {
      console.error("Error occurred handling", req.url, err);
      res.statusCode = 500;
      res.end("Internal Server Error");
    }
  })
    .once("error", (err) => {
      console.error(err);
      process.exit(1);
    })
    .listen(port, () => {
      console.log(`> Ready on http://${hostname}:${port}`);
      console.log(`> Environment: ${dev ? "development" : "production"}`);
    });
});
