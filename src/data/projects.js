export const WORK_CATEGORIES = ['All', 'Full-Stack', 'AI / ML', 'Agentic AI', 'Systems & IoT', 'Client Work'];

export const PROJECTS = [
  {
    slug: 'velzo',
    title: 'VELZO',
    subtitle: 'Multi-Role Tailoring, Fashion & Fabric Marketplace',
    lifecycle: 'Live · Active Build',
    lifecycleTone: 'live',
    category: 'Full-Stack',
    featured: true,
    role: 'Full-Stack Architecture & API',
    cardTags: ['Next.js', 'TypeScript', 'Express', 'Prisma'],
    stack: ['Next.js', 'TypeScript', 'Express', 'Prisma ORM', 'Supabase PostgreSQL'],
    takeaway: 'Separated frontend/backend commerce architecture serving Customers, Tailors, and Sellers over versioned /api/v1 routes and Supabase migrations.',
    repoUrl: '',
    liveUrl: 'https://velzo-iota.vercel.app/',
    demoUrl: 'https://velzo-iota.vercel.app/',
    caseStudyUrl: '/work/velzo',
    cardPrimaryTarget: 'live',
    statusNote: 'Live deployment available on Vercel at https://velzo-iota.vercel.app/ while active marketplace feature work continues.',
    problem: 'Local tailoring studios, independent fabric sellers, and customers typically coordinate measurements, cloth selection, and custom stitching across fragmented chats with no shared order state.',
    businessContext: 'Built to unify three distinct marketplace roles (Customer, Tailor, and Fabric Seller) in one platform while keeping deployment boundaries clear so the web client and Express API can scale or recover independently.',
    architecture: {
      title: 'VELZO Separated Client / Versioned API Architecture',
      nodes: [
        { x: 24, y: 80, w: 150, h: 66, label: 'Next.js Web Client', sub: 'TypeScript · Role UIs' },
        { x: 224, y: 80, w: 155, h: 66, label: 'Express API Server', sub: '/api/v1 · /api/health' },
        { x: 430, y: 80, w: 145, h: 66, label: 'Prisma ORM Layer', sub: 'Typed Migrations' },
        { x: 626, y: 80, w: 150, h: 66, label: 'Supabase Postgres', sub: 'Pooled + Direct' }
      ],
      edges: [
        { x1: 174, y1: 113, x2: 224, y2: 113, label: 'REST JSON' },
        { x1: 379, y1: 113, x2: 430, y2: 113, label: 'Queries' },
        { x1: 575, y1: 113, x2: 626, y2: 113, label: 'SSL / TLS' }
      ],
      notes: 'Role-scoped routes separate Customer browsing, Tailor order fulfillment, and Seller catalog updates behind a single versioned REST boundary.'
    },
    dataModel: `model User {
  id           String   @id @default(cuid())
  email        String   @unique
  role         Role
  createdAt    DateTime @default(now())
}

enum Role {
  CUSTOMER
  TAILOR
  SELLER
}

model CatalogItem {
  id        String   @id @default(cuid())
  sellerId  String
  title     String
  category  String
  priceInr  Int
  isActive  Boolean  @default(true)
}

model TailoringOrder {
  id           String   @id @default(cuid())
  customerId   String
  tailorId     String
  measurements Json
  status       String   @default("REQUESTED")
}`,
    apiSurface: [
      { method: 'GET', path: '/api/health', desc: 'Service liveness and database ping check' },
      { method: 'GET', path: '/api/v1/catalog', desc: 'Filter ready-made garments and fabrics by role or category' },
      { method: 'POST', path: '/api/v1/orders', desc: 'Create custom tailoring or marketplace order with measurements' },
      { method: 'PUT', path: '/api/v1/orders/:id/status', desc: 'Advance fulfillment status for authorized tailor or seller' }
    ],
    tradeoffs: [
      'Split Next.js UI and Express API into separate runtimes to keep Prisma database credentials strictly off the frontend build environment.',
      'Stored custom garment measurements as validated JSON columns to support diverse garment templates without destructive schema churn.'
    ],
    debuggingWins: [
      'Resolved Supabase PostgreSQL P1000/P1001 connectivity issues by separating pooled runtime connections from direct migration endpoints.',
      'Added a lightweight /api/health endpoint to catch cold-start or credential misconfiguration immediately after deployment.'
    ],
    outcome: 'Core multi-role backend contract, versioned REST routing, and Prisma migration pipeline established cleanly.',
    nextMilestone: 'Complete end-to-end tailor acceptance workflow, order timeline notifications, and public staging release.'
  },
  {
    slug: 'rentapp',
    title: 'RentApp (Oparent India)',
    subtitle: 'Peer-to-Peer Rental, Buy/Sell & Barter Marketplace',
    lifecycle: 'Live',
    lifecycleTone: 'live',
    category: 'Full-Stack',
    featured: true,
    role: 'End-to-End Product & Deployment',
    cardTags: ['Next.js', 'Node.js', 'Google OAuth', 'Razorpay'],
    stack: ['Next.js', 'React', 'Node.js', 'Google OAuth', 'Razorpay', 'Prisma'],
    takeaway: 'Multi-mode marketplace with a 5-step listing wizard, barter exchange flow, decoupled Razorpay initialization, and automated sitemap/JSON-LD SEO.',
    repoUrl: '',
    liveUrl: 'https://rent-app-lovat.vercel.app',
    demoUrl: 'https://rent-app-lovat.vercel.app',
    caseStudyUrl: '/work/rentapp',
    cardPrimaryTarget: 'caseStudy',
    statusNote: 'Case study hosted at https://profile-ruddy-ten.vercel.app/work/rentapp. If the separate backend host is on a free tier, initial API calls may experience a brief cold-start delay.',
    problem: 'General classifieds rarely support short-term peer rentals, refundable deposits, and direct item-for-item barter swaps in one structured user journey.',
    businessContext: 'Designed for Indian peer-to-peer commerce where users want flexibility to rent, buy, sell, or barter items with clear cost previews, fast mobile onboarding, and search-engine discoverability.',
    architecture: {
      title: 'RentApp Decoupled Frontend & Payment Boundary',
      nodes: [
        { x: 24, y: 80, w: 155, h: 66, label: 'Next.js on Vercel', sub: 'SEO · JSON-LD · Wizard' },
        { x: 228, y: 80, w: 150, h: 66, label: 'Node.js API', sub: 'OAuth · Listings · Barter' },
        { x: 428, y: 80, w: 150, h: 66, label: 'Prisma + SQL DB', sub: 'Items · Swaps · Orders' },
        { x: 628, y: 80, w: 148, h: 66, label: 'Razorpay / OAuth', sub: 'Runtime Secrets Only' }
      ],
      edges: [
        { x1: 179, y1: 113, x2: 228, y2: 113, label: 'HTTPS API' },
        { x1: 378, y1: 113, x2: 428, y2: 113, label: 'ORM' },
        { x1: 303, y1: 146, x2: 702, y2: 146, label: 'Deferred Runtime Payment Init', curved: true }
      ],
      notes: 'Isolating Razorpay key_id initialization at request runtime prevented Vercel static/frontend build failures when payment keys are absent.'
    },
    dataModel: `model Listing {
  id          String      @id @default(cuid())
  ownerId     String
  title       String
  mode        ListingMode
  dailyRate   Int?
  salePrice   Int?
  depositInr  Int?
  barterNote  String?
}

enum ListingMode {
  RENT
  BUY_SELL
  BARTER
}`,
    apiSurface: [
      { method: 'GET', path: '/api/listings', desc: 'Fetch searchable catalog filtered by rent, sale, or barter mode' },
      { method: 'POST', path: '/api/listings', desc: 'Persist validated payload from the 5-step listing wizard' },
      { method: 'POST', path: '/api/barter/proposals', desc: 'Submit peer-to-peer swap proposal linking offered and target items' },
      { method: 'POST', path: '/api/payments/order', desc: 'Create Razorpay checkout order lazily at runtime' }
    ],
    tradeoffs: [
      'Split listing creation into a 5-step wizard to lower mobile drop-off and isolate field validation per step.',
      'Decoupled frontend deployment on Vercel from backend payment SDK initialization so UI ships never break on missing secret keys.'
    ],
    debuggingWins: [
      'Removed build-time Razorpay SDK coupling after Vercel builds failed when key_id was absent during static compilation.',
      'Automated robots.txt, sitemap.xml, and structured JSON-LD generation to improve listing crawlability.'
    ],
    outcome: 'Live Vercel frontend with complete 5-step listing wizard, barter exchange flow, catalog cost calculator, and automated technical SEO.',
    nextMilestone: 'Add verified review signals, saved search alerts, and warmer backend health monitoring.'
  },
  {
    slug: 'warebot',
    title: 'WAREBOT (O.S.I.R.I.S. Robotic Interface)',
    subtitle: 'Autonomous Humanoid Warehouse Sorting Robot',
    lifecycle: 'Prototype',
    lifecycleTone: 'prototype',
    category: 'Systems & IoT',
    featured: true,
    role: 'Embedded Control & Vision Pipeline',
    cardTags: ['ESP32', 'ESP32-CAM', 'OpenCV', 'Flask'],
    stack: ['ESP32 DevKit', 'AI-Thinker ESP32-CAM', 'PCA9685', 'MG996R Servos', 'DC Gear Motors', 'Flask', 'OpenCV'],
    takeaway: '150 cm PVC-framed humanoid sorting prototype combining I2C multi-servo actuation with an external Flask + OpenCV bottle-detection stream.',
    repoUrl: '',
    demoUrl: '',
    statusNote: 'Hardware prototype — physical actuation and vision inference run on local lab hardware over LAN.',
    problem: 'Low-cost sorting assistance in small warehouses and campus labs often relies on expensive proprietary arms and industrial vision hardware.',
    businessContext: 'Built as a budget-conscious embedded robotics prototype to autonomously spot plastic bottles, align its gripper, pick them up, and place them in marked drop zones.',
    architecture: {
      title: 'WAREBOT Split Vision & Actuation Architecture',
      nodes: [
        { x: 24, y: 80, w: 155, h: 66, label: 'ESP32-CAM', sub: 'AI-Thinker MJPEG' },
        { x: 224, y: 80, w: 155, h: 66, label: 'Flask + OpenCV', sub: 'Bottle Detection Host' },
        { x: 424, y: 80, w: 155, h: 66, label: 'ESP32 DevKit', sub: 'I2C + Drive Control' },
        { x: 624, y: 80, w: 152, h: 66, label: 'PCA9685 + Motors', sub: 'MG996R Servos / DC' }
      ],
      edges: [
        { x1: 179, y1: 113, x2: 224, y2: 113, label: 'Wi-Fi Stream' },
        { x1: 379, y1: 113, x2: 424, y2: 113, label: 'HTTP Cmds' },
        { x1: 579, y1: 113, x2: 624, y2: 113, label: 'I2C PWM' }
      ],
      notes: 'Offloading OpenCV processing to a Flask server kept the microcontrollers responsive for deterministic PWM servo timing and chassis steering.'
    },
    dataModel: `Command Packet (JSON over local Wi-Fi):
{
  "state": "PICK_TARGET",
  "target": "plastic_bottle",
  "offset_x": -0.14,
  "distance_band": "NEAR",
  "arm_pose": {
    "shoulder": 72,
    "elbow": 110,
    "gripper": 35
  }
}`,
    apiSurface: [
      { method: 'GET', path: '/video_feed', desc: 'MJPEG stream ingested by Flask + OpenCV inference worker' },
      { method: 'GET', path: '/api/detection', desc: 'Latest bottle bounding box offset and confidence band' },
      { method: 'POST', path: '/cmd/pose', desc: 'Send PCA9685 target servo angles to ESP32 DevKit' },
      { method: 'POST', path: '/cmd/drive', desc: 'Dispatch DC gear motor steering command toward drop zone' }
    ],
    tradeoffs: [
      'Used a 150 cm PVC frame to keep structural weight and cost accessible while maintaining realistic pickup geometry.',
      'Offloaded vision inference from the ESP32-CAM to a Flask host because on-device memory could not sustain smooth OpenCV detection.'
    ],
    debuggingWins: [
      'Stabilized simultaneous MG996R servo twitching by moving PWM generation off raw GPIO onto a dedicated PCA9685 I2C driver with isolated servo power.',
      'Throttled frame processing resolution to keep detection-to-command latency predictable over local Wi-Fi.'
    ],
    outcome: 'Working end-to-end prototype demonstrating bottle detection, pickup articulation, and drop-zone navigation on off-the-shelf hardware.',
    nextMilestone: 'Add closed-loop encoder feedback for chassis positioning and onboard battery telemetry.'
  },
  {
    slug: 'ai-chef',
    title: 'AI Chef',
    subtitle: 'Ingredient Recognition & Dish Recommendation App',
    lifecycle: 'Prototype',
    lifecycleTone: 'prototype',
    category: 'AI / ML',
    featured: true,
    role: 'ML Pipeline & Flask Web App',
    cardTags: ['Python', 'Flask', 'MySQL', 'Image Input'],
    stack: ['Python', 'Flask', 'MySQL'],
    takeaway: 'Upload-to-recipe pipeline mapping detected food ingredients from images against a normalized MySQL recipe catalog for instant dish matching.',
    repoUrl: '',
    demoUrl: '',
    statusNote: 'Local prototype — requires a configured MySQL recipe database and Python Flask server to run.',
    problem: 'Home cooks frequently have spare ingredients on hand without an easy way to go directly from a quick kitchen photo to practical dish options.',
    businessContext: 'Created to pair lightweight visual ingredient recognition with fast relational ingredient-to-recipe querying rather than relying on heavy external APIs.',
    architecture: {
      title: 'AI Chef Upload-to-Recipe Recommendation Pipeline',
      nodes: [
        { x: 24, y: 80, w: 155, h: 66, label: 'Web Upload UI', sub: 'Ingredient Photo' },
        { x: 224, y: 80, w: 155, h: 66, label: 'Flask Server', sub: 'Validation & Routing' },
        { x: 424, y: 80, w: 155, h: 66, label: 'Ingredient Matcher', sub: 'Image Labels -> Tokens' },
        { x: 624, y: 80, w: 152, h: 66, label: 'MySQL Catalog', sub: 'Indexed Dish Joins' }
      ],
      edges: [
        { x1: 179, y1: 113, x2: 224, y2: 113, label: 'Multipart' },
        { x1: 379, y1: 113, x2: 424, y2: 113, label: 'Preprocess' },
        { x1: 579, y1: 113, x2: 624, y2: 113, label: 'SQL Match' }
      ],
      notes: 'Normalizing ingredients into a dedicated join table lets queries rank dishes by exact overlap count and highlight missing staples.'
    },
    dataModel: `CREATE TABLE recipes (
  id INT PRIMARY KEY AUTO_INCREMENT,
  title VARCHAR(120) NOT NULL,
  instructions TEXT NOT NULL
);

CREATE TABLE ingredients (
  id INT PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(80) UNIQUE NOT NULL
);

CREATE TABLE recipe_ingredients (
  recipe_id INT,
  ingredient_id INT,
  PRIMARY KEY (recipe_id, ingredient_id)
);`,
    apiSurface: [
      { method: 'POST', path: '/predict', desc: 'Validate image upload and extract matching ingredient tokens' },
      { method: 'POST', path: '/recommend', desc: 'Rank MySQL dishes by ingredient overlap score' },
      { method: 'GET', path: '/recipes/:id', desc: 'Fetch full ingredients list and step-by-step instructions' }
    ],
    tradeoffs: [
      'Used normalized MySQL join tables instead of embedded JSON blobs so partial-match ranking stays fast and indexable.',
      'Scoped uploads with explicit extension and size validation inside Flask to avoid unbounded temporary storage growth.'
    ],
    debuggingWins: [
      'Normalized singular/plural ingredient synonyms before querying to eliminate missed recipe matches.',
      'Handled ambiguous or low-confidence uploads with editable ingredient tags so users can adjust labels before recommending dishes.'
    ],
    outcome: 'Functional web prototype linking image-based ingredient detection to relational recipe recommendations.',
    nextMilestone: 'Add dietary filter facets and expand multi-ingredient detection accuracy.'
  },
  {
    slug: 'skin-cancer-recognition',
    title: 'Skin Cancer Recognition System',
    subtitle: 'Academic CNN Research Prototype (HAM10000)',
    lifecycle: 'Research Prototype',
    lifecycleTone: 'research',
    category: 'AI / ML',
    featured: false,
    role: 'Model Training & Evaluation Web UI',
    cardTags: ['TensorFlow', 'Keras', 'OpenCV', 'Flask'],
    stack: ['Python', 'Flask', 'TensorFlow', 'Keras', 'OpenCV', 'NumPy', 'Pandas'],
    takeaway: 'Academic CNN classifier trained on HAM10000 lesion images with OpenCV preprocessing — strictly a research prototype, not a medical diagnostic tool.',
    repoUrl: '',
    demoUrl: '',
    statusNote: 'Academic research prototype only. Not validated, certified, or intended for clinical or medical diagnosis.',
    problem: 'Exploring how convolutional neural networks classify dermatoscopic skin lesion categories from imbalanced public datasets like HAM10000.',
    businessContext: 'Built purely as an academic machine learning project demonstrating end-to-end data preprocessing, CNN training, evaluation, and Flask inference serving with clear non-clinical disclaimers.',
    architecture: {
      title: 'HAM10000 Training & Flask Inference Flow',
      nodes: [
        { x: 24, y: 80, w: 155, h: 66, label: 'HAM10000 Dataset', sub: 'Pandas Metadata' },
        { x: 224, y: 80, w: 155, h: 66, label: 'OpenCV / NumPy', sub: 'Resize & Normalize' },
        { x: 424, y: 80, w: 155, h: 66, label: 'Keras CNN Model', sub: 'TensorFlow Training' },
        { x: 624, y: 80, w: 152, h: 66, label: 'Flask Demo UI', sub: 'Research Output Only' }
      ],
      edges: [
        { x1: 179, y1: 113, x2: 224, y2: 113, label: 'Clean Split' },
        { x1: 379, y1: 113, x2: 424, y2: 113, label: 'Tensors' },
        { x1: 579, y1: 113, x2: 624, y2: 113, label: 'Inference' }
      ],
      notes: 'Every UI output pairs top predicted class probabilities with an explicit academic disclaimer stating it is not a medical diagnostic instrument.'
    },
    dataModel: `Inference Response (Research Demo):
{
  "disclaimer": "Academic research prototype only; not for medical diagnosis.",
  "input_shape": [224, 224, 3],
  "top_class": "nv",
  "probabilities": {
    "nv": 0.71,
    "bkl": 0.14,
    "mel": 0.08
  }
}`,
    apiSurface: [
      { method: 'POST', path: '/classify', desc: 'Preprocess uploaded image with OpenCV and return CNN class distribution' },
      { method: 'GET', path: '/health', desc: 'Confirm trained Keras model weights are loaded in memory' }
    ],
    tradeoffs: [
      'Prioritized reproducible OpenCV resizing and normalization identical across training and Flask inference rather than ad-hoc PIL pipelines.',
      'Surfaced full class probability distributions instead of a single hard label to reflect model uncertainty honestly.'
    ],
    debuggingWins: [
      'Eliminated silent inference skew after catching RGB/BGR channel ordering differences between OpenCV reads and Keras training inputs.',
      'Monitored class imbalance impact using Pandas metadata inspection prior to finalizing train/validation splits.'
    ],
    outcome: 'Completed academic research prototype demonstrating CNN image classification and disciplined preprocessing.',
    nextMilestone: 'Evaluate class-weighted loss comparisons and Grad-CAM explainability overlays for academic study.'
  },
  {
    slug: 'bank-management-system',
    title: 'Bank Management System',
    subtitle: 'Three-Tier Transactional Banking Architecture',
    lifecycle: 'Completed',
    lifecycleTone: 'completed',
    category: 'Full-Stack',
    featured: false,
    role: 'Backend REST API & Schema Design',
    cardTags: ['FastAPI', 'SQL', 'REST API', 'JavaScript'],
    stack: ['FastAPI', 'SQL', 'HTML', 'CSS', 'JavaScript'],
    takeaway: 'Clean three-tier FastAPI banking system enforcing Pydantic request validation, atomic balance updates, and immutable SQL transaction logs.',
    repoUrl: '',
    demoUrl: '',
    statusNote: 'Completed academic/engineering build — representative FastAPI contract is inspectable in the Engineering Lab.',
    problem: 'Basic CRUD tutorials often overlook transactional invariants like preventing negative balances, double-debits, or unvalidated account payloads.',
    businessContext: 'Engineered to practice strict three-tier separation (presentation, FastAPI business logic, relational SQL storage) with explicit validation and audit trails.',
    architecture: {
      title: 'Bank Management Three-Tier Architecture',
      nodes: [
        { x: 24, y: 80, w: 160, h: 66, label: 'Web Client', sub: 'HTML / CSS / JS' },
        { x: 242, y: 80, w: 190, h: 66, label: 'FastAPI Service Tier', sub: 'Validation · Transactions' },
        { x: 492, y: 80, w: 185, h: 66, label: 'Relational SQL DB', sub: 'Accounts · Ledger Rows' }
      ],
      edges: [
        { x1: 184, y1: 113, x2: 242, y2: 113, label: 'REST JSON' },
        { x1: 432, y1: 113, x2: 492, y2: 113, label: 'Atomic SQL' }
      ],
      notes: 'Business rules live solely in the FastAPI service layer; every deposit, withdrawal, and transfer appends a traceable ledger record.'
    },
    dataModel: `CREATE TABLE accounts (
  account_id VARCHAR(32) PRIMARY KEY,
  holder_name VARCHAR(120) NOT NULL,
  balance DECIMAL(12, 2) NOT NULL CHECK (balance >= 0)
);

CREATE TABLE transactions (
  txn_id VARCHAR(40) PRIMARY KEY,
  account_id VARCHAR(32) REFERENCES accounts(account_id),
  txn_type VARCHAR(16) NOT NULL,
  amount DECIMAL(12, 2) NOT NULL CHECK (amount > 0),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);`,
    apiSurface: [
      { method: 'POST', path: '/api/accounts', desc: 'Create validated account with non-negative initial balance' },
      { method: 'GET', path: '/api/accounts/{id}', desc: 'Retrieve account summary and current ledger balance' },
      { method: 'POST', path: '/api/transactions/transfer', desc: 'Execute atomic debit/credit transfer between accounts' },
      { method: 'GET', path: '/api/accounts/{id}/ledger', desc: 'List chronological transaction history rows' }
    ],
    tradeoffs: [
      'Enforced CHECK constraints at the SQL level in addition to FastAPI validation to guard invariants even under direct DB access.',
      'Chose an append-only transactions ledger rather than mutating historical rows.'
    ],
    debuggingWins: [
      'Returned consistent 400/404/409 HTTP status codes so client error states never silently swallowed failed transfers.',
      'Tested boundary amounts (zero, negative, over-balance) against the transfer route to guarantee rollback integrity.'
    ],
    outcome: 'Completed three-tier banking implementation demonstrating clean REST contracts and relational integrity.',
    nextMilestone: 'Archived as completed reference architecture; representative specs live in /lab.'
  },
  {
    slug: 'saravana-digital-studio',
    title: 'SDS – Saravana Digital Studio',
    subtitle: 'Brand Identity & 4K Launch Film',
    lifecycle: 'Client Delivery',
    lifecycleTone: 'client',
    category: 'Client Work',
    featured: false,
    role: 'Visual Identity & Motion Delivery',
    cardTags: ['Brand Identity', 'Monogram', '4K Vertical Video'],
    stack: ['Geometric Monogram Design', '4K Vertical Video Production'],
    takeaway: 'Delivered a crisp geometric monogram logo and a 20-second vertical 4K brand introduction film tailored for mobile-first social distribution.',
    repoUrl: '',
    demoUrl: '',
    statusNote: 'Completed client delivery for Saravana Digital Studio.',
    problem: 'A local digital studio needed a distinctive monogram identity and compact high-resolution intro asset ready for reels, WhatsApp Business, and client pitches.',
    businessContext: 'Delivered directly as part of the selective digital launch work for local businesses alongside engineering engagements.',
    architecture: {
      title: 'Creative & Launch Delivery Workflow',
      nodes: [
        { x: 24, y: 80, w: 160, h: 66, label: 'Brand Discovery', sub: 'Tone & Grid Direction' },
        { x: 242, y: 80, w: 190, h: 66, label: 'Geometric Monogram', sub: 'Vector Lockups' },
        { x: 492, y: 80, w: 185, h: 66, label: '20s 4K Vertical Film', sub: 'Mobile-Ready Export' }
      ],
      edges: [
        { x1: 184, y1: 113, x2: 242, y2: 113, label: 'Concepts' },
        { x1: 432, y1: 113, x2: 492, y2: 113, label: 'Animation' }
      ],
      notes: 'Designed vector geometry to stay legible from small social avatar sizes up to full 4K vertical frames.'
    },
    dataModel: `Deliverables Manifest:
- Geometric monogram vector master (light & dark lockups)
- 20-second vertical 4K (2160x3840) brand introduction film
- Social profile avatar crops and high-contrast exports`,
    apiSurface: [
      { method: 'GET', path: 'Deliverable 01', desc: 'Geometric monogram logo system in scalable formats' },
      { method: 'GET', path: 'Deliverable 02', desc: '20-second vertical 4K introduction video export' }
    ],
    tradeoffs: [
      'Prioritized clean geometric balance over ornamental gradients so the monogram works reliably on print, signage, and dark digital avatars.'
    ],
    debuggingWins: [
      'Verified mobile safe-zone framing inside the 9:16 4K export so captions and overlays do not obscure the mark on social platforms.'
    ],
    outcome: 'Shipped finalized monogram and 20-second vertical 4K film directly to the studio.',
    nextMilestone: 'Optional future web showcase integration on request.'
  },
  {
    slug: 'kv-travels',
    title: 'KV Travels',
    subtitle: 'Promotional Brand Video & Visual Assets',
    lifecycle: 'Client Delivery',
    lifecycleTone: 'client',
    category: 'Client Work',
    featured: false,
    role: 'Visual Assets & Promotional Media',
    cardTags: ['Brand Video', 'Visual Assets', 'Local Business'],
    stack: ['Promotional Video Production', 'Digital Visual Assets'],
    takeaway: 'Produced promotional video and cohesive visual assets giving a local cab booking business a sharper, more trustworthy digital presence.',
    repoUrl: '',
    demoUrl: '',
    statusNote: 'Completed client delivery for KV Travels.',
    problem: 'Local travel operators rely heavily on word-of-mouth and messaging apps, where dated flyers can hurt booking trust with new customers.',
    businessContext: 'Created crisp promotional video and shareable visual assets optimized for fast viewing and local customer outreach.',
    architecture: {
      title: 'Campaign Asset Delivery Pipeline',
      nodes: [
        { x: 24, y: 80, w: 160, h: 66, label: 'Service Brief', sub: 'Routes & Highlights' },
        { x: 242, y: 80, w: 190, h: 66, label: 'Visual Asset Pack', sub: 'Promo Graphics' },
        { x: 492, y: 80, w: 185, h: 66, label: 'Brand Promo Video', sub: 'Mobile Shareable' }
      ],
      edges: [
        { x1: 184, y1: 113, x2: 242, y2: 113, label: 'Copy & Grid' },
        { x1: 432, y1: 113, x2: 492, y2: 113, label: 'Final Cut' }
      ],
      notes: 'Kept pacing tight and typography legible on small smartphone screens for quick WhatsApp and social sharing.'
    },
    dataModel: `Deliverables Manifest:
- Promotional brand video cut for mobile sharing
- Cohesive visual assets for local cab booking outreach`,
    apiSurface: [
      { method: 'GET', path: 'Deliverable 01', desc: 'Promotional brand video tailored for customer outreach' },
      { method: 'GET', path: 'Deliverable 02', desc: 'Digital visual assets for messaging and social channels' }
    ],
    tradeoffs: [
      'Balanced crisp visual clarity with lightweight export sizing so customers on variable mobile connections load media instantly.'
    ],
    debuggingWins: [
      'Checked text legibility and contact-detail framing across compact mobile screens before final handoff.'
    ],
    outcome: 'Delivered complete promotional brand video and visual asset package to KV Travels.',
    nextMilestone: 'Ready to extend into a lightweight booking landing page whenever needed.'
  }
];

export const ADDITIONAL_BUILDS = [
  {
    title: 'Clicks',
    lifecycle: 'Live',
    lifecycleTone: 'live',
    category: 'Web / Photography',
    stack: ['React', 'Firebase'],
    summary: 'React and Firebase web photography application built for browsing and sharing visual collections.',
    liveUrl: 'https://clicks-new-kappa.vercel.app/',
    repoUrl: 'https://github.com/Gautam8003/clicks'
  },
  {
    title: 'Cashflow',
    lifecycle: '',
    lifecycleTone: 'completed',
    category: 'Utility Web App',
    stack: ['HTML', 'CSS', 'JavaScript'],
    summary: '10-member rotational financial pooling web app tracking contributions, turns, and group payouts cleanly.',
    liveUrl: '',
    repoUrl: ''
  }
];

export function getProjectBySlug(slug) {
  return PROJECTS.find((p) => p.slug === slug) || null;
}

export function getFeaturedProjects() {
  return PROJECTS.filter((p) => p.featured).slice(0, 4);
}
