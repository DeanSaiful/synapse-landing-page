// All editable copy for the page lives here.

export const brand = {
  name: "Synapse",
  email: "hello@synapse.ai",
  phone: "+1 (415) 555-0142",
};

/** Nav links point at sections on this page. "#footer" scrolls to the very bottom. */
export const nav = {
  links: [
    { label: "About", href: "#about" },
    { label: "Results", href: "#stats" },
    { label: "Tools", href: "#featured" },
    { label: "Reviews", href: "#testimonials" },
    { label: "Contact", href: "#footer" },
  ],
  // Point this at your app's sign-in page (e.g. "https://app.example.com/login") and rename it "Sign in".
  // Until then it goes to the early-access form at the bottom of the page.
  cta: { label: "Get access", href: "#join" },
};

export const hero = {
  // Each line is a list of [word, bold?] pairs.
  lines: [
    [
      ["AI", true],
      ["Made", true],
      ["Simple", false],
    ],
    [
      ["&", false],
      ["Powerful", false],
    ],
  ] as [string, boolean][][],
  image: "/images/hero.jpg",
};

export type ToolType = "Chatbot" | "Image Gen" | "Automation" | "Analytics";
export type Industry = "Retail" | "Finance" | "Healthcare" | "Media" | "SaaS";

/** Budget ranges, in $/month, used by the hero search to filter the tools grid. */
export const budgets = [
  { label: "Under $50/mo", min: 0, max: 49.99 },
  { label: "$50–$75/mo", min: 50, max: 75 },
  { label: "Over $75/mo", min: 75.01, max: Infinity },
];

export const search = {
  type: { label: "Looking for", placeholder: "Select a type", options: ["Chatbot", "Image Gen", "Automation", "Analytics"] as ToolType[] },
  budget: { label: "Budget", placeholder: "Select budget" },
  industry: { label: "Industry", placeholder: "Select industry", options: ["Retail", "Finance", "Healthcare", "Media", "SaaS"] as Industry[] },
  buttonLabel: "Search AI tools",
};

export const about = {
  heading: { pre: "Helping you", bold: "build smarter", sub: "with AI that elevates your work" },
  counter: { value: 26, label: ["Industries", "Served"] },
  left: {
    title: "Personalized AI Solutions",
    text: "We listen to your needs and build models that truly fit your business.",
  },
  right: {
    title: "Expert Guidance at Every Step",
    text: "From your first prompt to full deployment, we're here to make it simple.",
  },
  greenCard: { line1: "AI, Made is", line2: "Remarkably Simple." },
  image: "/images/about.jpg",
};

export const stats = [
  { value: 8, suffix: "k", label: ["Satisfied", "Clients"] },
  { value: 14, suffix: "k", label: ["Models", "Deployed"] },
  { value: 16, suffix: "k", label: ["Active", "Builders"] },
  { value: 26, suffix: "k", label: ["Positive", "Reviews"] },
];

export const featured = {
  heading: { thin: "Discover", bold: "Featured AI Tools" },
  text: "Each tool offers unique features, exceptional accuracy and fast performance, built for real-world results.",
  tools: [
    { name: "Nova Chat", subtitle: "Conversational AI Assistant", type: "Chatbot", price: 49, industries: ["Retail", "SaaS", "Finance"], specs: ["128k ctx", "50ms", "40 langs", "API"], image: "/images/tool-1.jpg" },
    { name: "Prism Studio", subtitle: "Image Generation Suite", type: "Image Gen", price: 39, industries: ["Media", "Retail"], specs: ["4K output", "2s", "60 styles", "API"], image: "/images/tool-2.jpg" },
    { name: "Flowbot", subtitle: "Workflow Automation", type: "Automation", price: 59, industries: ["SaaS", "Finance", "Healthcare"], specs: ["300 apps", "Real-time", "No-code", "API"], image: "/images/tool-3.jpg" },
    { name: "Lens Analytics", subtitle: "Predictive Insights Engine", type: "Analytics", price: 89, industries: ["Finance", "Retail", "Healthcare"], specs: ["1B rows", "Live", "SQL", "API"], image: "/images/tool-4.jpg" },
    { name: "Echo Voice", subtitle: "Voice Assistant & Speech", type: "Chatbot", price: 29, industries: ["Healthcare", "Media"], specs: ["90 voices", "80ms", "30 langs", "API"], image: "/images/tool-5.jpg" },
    { name: "Sentinel", subtitle: "AI Moderation & Review", type: "Automation", price: 69, industries: ["Media", "SaaS"], specs: ["99.8% acc", "20ms", "Multi-modal", "API"], image: "/images/tool-6.jpg" },
  ] as { name: string; subtitle: string; type: ToolType; price: number; industries: Industry[]; specs: string[]; image: string }[],
};

export const testimonials = {
  text: "Founders, engineers and product teams ship faster with Synapse. Here's what a few of them told us after going live.",
  // `rating` drives both the number and the stars. `image` is optional: without a photo the card shows initials.
  items: [
    {
      rating: 5,
      lead: "Live in under a week.",
      quote: "I launched my AI chatbot in less than a week. The team handled the hard parts and our support tickets dropped by half.",
      name: "Daniel S",
      role: "Startup Founder",
      image: "/images/person-1.png",
    },
    {
      rating: 4.8,
      lead: "Our pipeline runs itself.",
      quote: "Flowbot replaced three internal scripts and a spreadsheet nobody trusted. Reports now land in Slack before standup.",
      name: "Marcus H",
      role: "Head of Operations",
      image: "/images/person-2.png",
    },
    {
      rating: 4.6,
      lead: "The API just works.",
      quote: "Clean docs, fast responses and real people on the other end when we needed them. Integration took one afternoon.",
      name: "Jay Sha",
      role: "Lead Engineer",
      image: "/images/person-3.png",
    },
  ],
};

export const cta = {
  line1: "Join our",
  line2: "Community",
  pill: "Get early access to new models, tutorials and an active community of AI builders.",
  emailPlaceholder: "Your email",
  buttonLabel: "Join the community",
  // Set to a form endpoint (e.g. Formspree) to collect sign-ups. Left empty, the form opens an email to brand.email instead.
  formAction: "",
};

/** Links with an empty href are hidden until you add a page for them. */
export const footer = {
  columns: [
    {
      title: "Quick Links",
      links: [
        { label: "Home", href: "#top" },
        { label: "About Us", href: "#about" },
        { label: "Reviews", href: "#testimonials" },
        { label: "Contact Us", href: `mailto:${brand.email}` },
      ],
    },
    {
      title: "Products",
      links: [
        { label: "AI Tools", href: "#featured" },
        { label: "Pricing", href: "#featured" },
        { label: "How we work", href: "#about" },
        { label: "Terms & Agreement", href: "" },
        { label: "Privacy Policy", href: "" },
      ],
    },
    {
      title: "Resources",
      links: [
        { label: "Community", href: "#join" },
        { label: "Support", href: `mailto:${brand.email}?subject=Support` },
        { label: "Docs", href: "" },
        { label: "What is AI", href: "" },
      ],
    },
  ],
  contactTitle: "Contact us",
};
