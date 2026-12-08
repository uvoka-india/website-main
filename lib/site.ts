// Single source of truth for facts that agents, answer engines and the page all read.
// Update SITE_UPDATED whenever the site content changes (sitemap, llms.txt and markdown are generated from this file).

export const SITE_URL = "https://www.uvoka.in"
export const SITE_UPDATED = "2026-12-09"
export const SITE_PUBLISHED = "2025-01-01"

export const ORG = {
  name: "UVOKA",
  legalName: "UVOKA",
  description:
    "UVOKA is a LinkedIn personal branding agency based in Hyderabad, India. We help founders, executives, professionals and companies build LinkedIn presences that lead, influence and last, through profile optimization, ghostwritten content, company branding, employee generated content (EGC), Instagram personal branding, lead generation and distribution.",
  email: "srihita@uvoka.co.in",
  telephone: "+91-7702141838",
  city: "Hyderabad",
  region: "Telangana",
  country: "IN",
  logo: `${SITE_URL}/uvoka%20purple.png`,
  image: `${SITE_URL}/homepage.png`,
  linkedin: "https://www.linkedin.com/company/uvoka/",
  founder: {
    name: "Srihita Vanguri",
    jobTitle: "Founder & CEO",
    linkedin: "https://www.linkedin.com/in/srihitavanguri/",
    alumniOf: "Indian School of Business",
  },
}

export type Service = {
  slug: string
  name: string
  description: string
  headline: string
  metaDescription: string
  intro: string
  forWho: string[]
  includes: string[]
  outcomes: string[]
  how: string
}

export const SERVICES: Service[] = [
  {
    slug: "linkedin-personal-branding",
    name: "LinkedIn Personal Branding",
    description:
      "Profile optimization, content strategy and ghostwritten LinkedIn posts for founders, executives and professionals. UVOKA has built personal brands for 200+ clients and generated 100 million+ organic views.",
    headline: "LinkedIn Personal Branding and Ghostwriting for Founders and Executives",
    metaDescription:
      "Done-for-you LinkedIn personal branding by UVOKA: profile optimization, content strategy, ghostwritten posts and carousels. 200+ clients, 100M+ organic views, 100% more profile impressions in 30 days, guaranteed.",
    intro:
      "UVOKA's LinkedIn personal branding service is a done-for-you program for founders, CXOs, consultants and professionals who want to be known for their expertise. We start with a 50-60 question onboarding call to capture your stories, optimize your headline, bio and banner within 24 hours, then build content pillars using TOFU, MOFU and BOFU frameworks. Every Monday you get a Notion board of ghostwritten posts and designed carousels in your voice, and approving them takes about 15-20 minutes a week. We track performance weekly and send a detailed analysis every month. UVOKA has built personal brands for 200+ clients, generating 100 million+ organic views, 20+ media features and an average 500% increase in impressions. We guarantee a 100% increase in your LinkedIn profile impressions within 30 days.",
    forWho: [
      "Founders and CEOs building founder-led brands",
      "C-level executives, including leaders at Big4 firms",
      "MBB and independent consultants",
      "Chartered accountants, lawyers and VCs",
      "Leaders in fintech, risk management, real estate and B2B SaaS",
    ],
    includes: [
      "Onboarding call (50-60 questions) to capture your story and voice",
      "Profile optimization: headline, about section, banner and featured section",
      "Content strategy and content pillars (TOFU, MOFU, BOFU)",
      "Ghostwritten posts: 8, 9 or 13 pieces a month depending on the package",
      "Design: banners, featured graphics and carousels (180° and 360° packages)",
      "Community and network building and outreach (360° package)",
      "Weekly tracking and a monthly performance analysis",
    ],
    outcomes: [
      "100 million+ organic views generated across clients",
      "Clients ranked in the Favikon Top 6% of LinkedIn creators in India and the UAE",
      "A client earned the LinkedIn Top Voice badge",
      "Client posts picked up by media, including Fox Story India",
    ],
    how: "Onboarding call, profile optimization in 24 hours, content pillars, a weekly Notion content calendar, real-time approvals over WhatsApp or Slack, and weekly and monthly reporting.",
  },
  {
    slug: "company-branding",
    name: "Company Branding",
    description:
      "Building a company's LinkedIn brand alongside its founder's, so the two presences amplify each other.",
    headline: "LinkedIn Company Page Branding That Works With Your Founder's Brand",
    metaDescription:
      "UVOKA builds your company's LinkedIn brand alongside your founder's, with one strategy, one voice and content that makes the two presences amplify each other.",
    intro:
      "UVOKA's company branding service builds your company's LinkedIn presence alongside your founder's personal brand, so the two reinforce each other instead of competing for attention. Most company pages post announcements that few people see, while founders' posts reach far more people. We connect the two: one positioning, one consistent corporate voice, and a content plan in which the company page and the founder's profile share and extend each other's stories. The same team that writes your founder's content plans and writes the company's, which keeps messaging aligned across leadership and brand. The work follows UVOKA's standard process of onboarding, content pillars, a weekly content calendar, quick approvals and weekly and monthly reporting. Company branding is often combined with Employee Generated Content (EGC) so your team's voices add reach and credibility as well.",
    forWho: [
      "Startups and scale-ups whose founder already posts on LinkedIn",
      "B2B companies that want their company page to drive trust and leads",
      "Leadership teams that want consistent messaging across profiles",
    ],
    includes: [
      "Brand positioning and a consistent corporate voice",
      "Company page content strategy aligned with the founder's content",
      "Ghostwritten and designed company posts",
      "Team alignment on messaging",
      "Weekly tracking and monthly reporting",
    ],
    outcomes: ["Brand consistency across company and founder", "A clear corporate voice", "Team alignment on messaging"],
    how: "Onboarding with founders and marketing, a shared positioning, a joint company and founder content calendar, and weekly and monthly reporting.",
  },
  {
    slug: "employee-generated-content",
    name: "Employee Generated Content (EGC)",
    description:
      "Turning employees into trusted voices for the brand by helping teams share authentic stories on LinkedIn.",
    headline: "Employee Generated Content (EGC) and Employee Advocacy on LinkedIn",
    metaDescription:
      "UVOKA's EGC program turns your employees into your brand's most trusted voices on LinkedIn, with authentic stories that expand reach and credibility.",
    intro:
      "Employee Generated Content (EGC) is content your employees publish on their own LinkedIn profiles about their work, expertise and company. Because people trust people more than brand pages, EGC reaches more people and earns more credibility than company posts alone. UVOKA's EGC service turns your employees into your brand's most trusted voices. We identify the team members with stories worth telling, help them find their angle, and create authentic posts in each person's own voice, so the content sounds like them rather than like marketing copy. Each voice is coordinated with the company's positioning, so the combined effect builds one clear brand story while every post stays personal. EGC works especially well alongside founder branding and company branding as part of UVOKA's distribution service.",
    forWho: [
      "Companies that want reach beyond their company page",
      "Teams in hiring mode that want to show culture authentically",
      "B2B brands whose experts and leaders are their best marketing",
    ],
    includes: [
      "Selecting employees and finding each person's angle",
      "Content strategy coordinated with the company's positioning",
      "Posts written in each employee's own voice",
      "Weekly tracking and monthly reporting",
    ],
    outcomes: ["Employee advocacy at scale", "Authentic reach", "More team voices behind the brand"],
    how: "Onboarding with leadership, interviews with participating employees, individual content calendars, and weekly and monthly reporting.",
  },
  {
    slug: "instagram-personal-branding",
    name: "Instagram Personal Branding",
    description:
      "Reels, carousels and visual storytelling that show the person behind the expertise and grow an engaged Instagram audience.",
    headline: "Instagram Personal Branding for Founders and Professionals",
    metaDescription:
      "UVOKA builds your personal brand on Instagram with reels, carousels and visual storytelling that show the person behind the expertise.",
    intro:
      "UVOKA's Instagram personal branding service builds your presence on Instagram with content that shows the person behind the expertise. LinkedIn shows what you know; Instagram shows who you are, and audiences increasingly check both before they trust someone. We plan and create reels, carousels and visual stories that carry the same positioning as your LinkedIn brand, adapted to how Instagram audiences discover and engage with people. The goal is an engaged audience, not vanity metrics: people who follow you because they relate to your story and value your perspective. The service uses the same UVOKA process as LinkedIn branding, with onboarding, content pillars, a planned calendar, quick approvals and regular performance reviews, and it can run on its own or alongside LinkedIn personal branding.",
    forWho: [
      "Founders and professionals who already have a LinkedIn brand",
      "Experts whose audience spends time on Instagram",
      "Leaders who want to show the person behind the title",
    ],
    includes: ["Content strategy for Instagram", "Reels and carousels", "Visual storytelling", "Audience growth tracking"],
    outcomes: ["An engaged Instagram audience", "A consistent brand across LinkedIn and Instagram"],
    how: "Onboarding, content pillars adapted to Instagram, a planned content calendar, quick approvals and regular reporting.",
  },
  {
    slug: "linkedin-lead-generation",
    name: "Lead Generation",
    description:
      "An organic, personalized LinkedIn outreach method that turns connections into qualified leads and opportunities.",
    headline: "Organic LinkedIn Lead Generation Through Personalized Outreach",
    metaDescription:
      "UVOKA builds a sustainable LinkedIn lead pipeline with organic, personalized outreach that turns connections into qualified opportunities. No spam automation.",
    intro:
      "UVOKA's LinkedIn lead generation service builds a sustainable pipeline through organic, personalized outreach rather than mass automated messages. It works best on top of a strong personal brand: once your profile and content establish credibility, the right people are far more likely to accept, reply and convert. We define your ideal buyers, grow your network with relevant connections, and start personal conversations that turn those connections into qualified opportunities. Because the outreach is personal and built on content people have already seen, it protects your reputation and your LinkedIn account while producing leads that are genuinely interested. Outreach is included in UVOKA's 360° package together with community and network building, and it is also available as a focused lead generation engagement.",
    forWho: [
      "Founders and consultants who sell high-value B2B services",
      "Professionals who want opportunities, not just followers",
      "Clients with an established LinkedIn brand ready to convert",
    ],
    includes: [
      "Ideal customer profile definition",
      "Network building with relevant connections",
      "Personalized outreach and conversation starters",
      "Pipeline tracking and reporting",
    ],
    outcomes: ["Organic growth", "Qualified leads", "Personalized outreach that protects your reputation"],
    how: "Define your ideal buyers, build a relevant network, run personalized outreach, and report on the pipeline weekly.",
  },
  {
    slug: "distribution",
    name: "Distribution",
    description:
      "End-to-end distribution for marketing, from founder-led branding to company branding to EGC.",
    headline: "End-to-End LinkedIn Distribution: Founder, Company and Employee Content",
    metaDescription:
      "UVOKA runs your LinkedIn distribution end to end, combining founder-led branding, company branding and employee generated content into one system.",
    intro:
      "UVOKA's distribution service runs your marketing distribution on LinkedIn end to end, combining founder-led branding, company branding and employee generated content (EGC) into one system. Great content only matters if the right people see it. Instead of relying on a single company page, distribution puts your story in front of buyers through the people they already trust: your founder, your leaders and your team. We plan one positioning and coordinate who says what and when, so every post supports the same narrative and each voice amplifies the others. One team handles strategy, writing, design and reporting across all of these channels, so you get the reach of many voices with the consistency of one brand. Distribution is the most complete way to work with UVOKA.",
    forWho: [
      "Companies that want founder, company and team content handled by one team",
      "B2B brands that rely on trust and word of mouth",
    ],
    includes: [
      "Founder-led branding",
      "Company page branding",
      "Employee generated content (EGC)",
      "One coordinated content calendar",
      "Weekly tracking and monthly reporting",
    ],
    outcomes: ["Reach through many trusted voices", "One consistent brand story"],
    how: "One positioning, one coordinated calendar across founder, company and employee profiles, and weekly and monthly reporting.",
  },
]

export const STATS = [
  { value: "100M+", label: "organic views generated for clients" },
  { value: "200+", label: "clients served" },
  { value: "India, USA, UAE, Africa", label: "client markets", text: "Clients in India, the USA, the UAE and Africa" },
  { value: "20+", label: "media features for clients" },
  { value: "500%", label: "average increase in impressions" },
  { value: "100%", label: "guaranteed increase in profile impressions within 30 days" },
]

export const PRESS = [
  {
    outlet: "Al Jazeera",
    title: "Why is Prada caught in a sandal scandal in India?",
    url: "https://www.aljazeera.com/news/2025/7/1/why-is-prada-caught-in-a-sandal-scandal-in-india",
    date: "2025-07-01",
  },
  {
    outlet: "Deccan Business",
    title: "Personal branding is more than a buzzword, and UVOKA is proving it every day",
    url: "https://deccanbusiness.com/personal-branding-is-more-than-a-buzzword-and-uvoka-is-proving-it-every-day/",
  },
  {
    outlet: "The Telegraph News",
    title: "Personal branding is more than a buzzword, and UVOKA is proving it every day",
    url: "https://thetelegraphnews.com/personal-branding-is-more-than-a-buzzword-and-uvoka-is-proving-it-every-day/",
  },
]

export const FAVIKON_RANKINGS = [
  "Top 6% of LinkedIn creators in India",
  "Top 6% of LinkedIn creators in the UAE",
  "Top 13% of LinkedIn creators in India",
  "Top 16% of LinkedIn creators in India",
]

export const CASE_STUDIES = [
  {
    name: "Sagarika Chakraborty",
    role: "CEO Gulf & India, IIRIS Consulting; Times 40 Under 40",
    challenge: "Knew what she stood for but not how to show up consistently or position her brand on LinkedIn.",
    result: "A defined brand positioning and content in her voice; one of her posts was picked up by Fox Story India.",
    quote:
      "From the very beginning, UVOKA brought clarity, strategy, and intention to the table. The content we've built together doesn't just sound like me, it feels like me.",
  },
  {
    name: "Chandrashekar D P, PhD",
    role: "Edupreneur, author, TEDx speaker and business coach",
    challenge: "Wanted LinkedIn content that is strategic, consistent and aligned with his values.",
    result: "Recognized as a Favikon Top 15% LinkedIn creator in India within three months.",
    quote:
      "In just three months, their strategic approach helped me achieve recognition as a Favikon Top 15% LinkedIn creator in India.",
  },
  {
    name: "Rakeshkumar S Bhatia",
    role: "Commercial real estate professional",
    challenge: "Unsure which niche to build his personal brand around.",
    result: "A clear niche and the LinkedIn Top Voice badge.",
    quote:
      "She not only helped me work on my niche, she helped me earn a Top Voice badge as well.",
  },
]

export const FAQS = [
  {
    q: "What does UVOKA do?",
    a: "UVOKA is a LinkedIn personal branding agency. We optimize your LinkedIn profile, build your content strategy, ghostwrite and design your posts, grow your network and community, and track results every week. We also offer company branding, employee generated content (EGC), Instagram personal branding, lead generation and distribution.",
  },
  {
    q: "Who is UVOKA for?",
    a: "Founders, CXOs and senior executives, consultants, chartered accountants, lawyers, VCs and companies who want a credible, visible presence on LinkedIn. Our clients include C-level executives from Big4 firms and MBB consultants, across fintech, risk management, real estate and B2B SaaS.",
  },
  {
    q: "Where is UVOKA based, and do you work with international clients?",
    a: "UVOKA is based in Hyderabad, India, and works remotely with clients in India, the USA, the UAE and Africa.",
  },
  {
    q: "What results has UVOKA delivered?",
    a: "UVOKA has served 200+ clients and generated 100 million+ organic views on LinkedIn, which has led to media features, viral posts, speaking engagements, publications and new career and business opportunities for clients.",
  },
  {
    q: "Is there a guarantee?",
    a: "Yes. We guarantee a 100% increase in your LinkedIn profile impressions within 30 days.",
  },
  {
    q: "How does the process work?",
    a: "1) An onboarding call where we ask 50-60 questions about your personal and professional life. 2) Profile optimization of your headline, bio and banner, delivered within 24 hours. 3) Content pillars built with TOFU, MOFU and BOFU frameworks. 4) A Notion content calendar shared every Monday. 5) A WhatsApp or Slack group for real-time graphics approval. 6) Weekly progress tracking and a detailed monthly analysis.",
  },
  {
    q: "How much of my time does it take?",
    a: "About 15-20 minutes a week. We share your content every Monday in a Notion board, so there are no follow-ups; you only review and approve.",
  },
  {
    q: "What packages do you offer?",
    a: "Three packages. 90° (Essential Branding): profile optimization, content strategy and 8 content pieces a month. 180° (Strategic Growth): profile optimization, content strategy, 9 content pieces a month and design (banner, featured section, carousels). 360° (Complete Domination): everything in 180° with 13 content pieces a month, plus community and network building and outreach. Add-ons include newsletter ghostwriting, website development and website copy. Pricing is tailored; contact us for a quote.",
  },
  {
    q: "How do I get started with UVOKA?",
    a: "Email srihita@uvoka.co.in, call +91 77021 41838, or message UVOKA on LinkedIn at linkedin.com/company/uvoka. We will set up an onboarding call.",
  },
]

export const PACKAGES = [
  {
    name: "90° Package",
    tier: "Essential Branding",
    content: "8 pieces/month",
    includes: ["Profile optimization", "Content strategy", "8 content pieces a month"],
  },
  {
    name: "180° Package",
    tier: "Strategic Growth",
    content: "9 pieces/month",
    includes: ["Profile optimization", "Content strategy", "9 content pieces a month", "Design (banner, featured, carousels)"],
  },
  {
    name: "360° Package",
    tier: "Complete Domination",
    content: "13 pieces/month",
    includes: [
      "Profile optimization",
      "Content strategy",
      "13 content pieces a month",
      "Design (banner, featured, carousels)",
      "Community and network building",
      "Outreach",
    ],
  },
]

export const ADD_ONS = ["Newsletter ghostwriting", "Website development", "Website copy"]

export const PROCESS = [
  { title: "Onboarding call", text: "We ask 50-60 questions about your personal and professional life to understand your stories." },
  { title: "Profile optimization", text: "Headline, bio, banner and more, delivered within 24 hours." },
  { title: "Content pillars", text: "A topic mix built with TOFU, MOFU and BOFU frameworks." },
  { title: "Content calendar", text: "A Notion board of content every Monday; 15-20 minutes of your time to approve." },
  { title: "Graphics approval", text: "A WhatsApp or Slack group for real-time collaboration." },
  { title: "Progress report", text: "Weekly tracking and a detailed monthly analysis." },
]

export function serviceFaqs(s: Service) {
  return [
    { q: `What is UVOKA's ${s.name} service?`, a: s.intro },
    { q: `Who is ${s.name} for?`, a: s.forWho.join(". ") + "." },
    { q: `What is included in ${s.name}?`, a: s.includes.join(". ") + "." },
    { q: `How does ${s.name} work at UVOKA?`, a: s.how },
    {
      q: `How much does ${s.name} cost?`,
      a: "Pricing is tailored to your goals and quoted after a short call. LinkedIn work is offered in three packages: 90° (8 content pieces a month), 180° (9 pieces plus design) and 360° (13 pieces plus design, community building and outreach).",
    },
  ]
}

export const TEAM = [
  { name: "Srihita Vanguri", role: "Founder & CEO", linkedin: "https://www.linkedin.com/in/srihitavanguri/" },
  { name: "Mihika Mathur", role: "Content Strategist", linkedin: "https://www.linkedin.com/in/mihikamathur99/" },
  { name: "Rupali Kala", role: "Content Writer", linkedin: "https://www.linkedin.com/in/rupalikala/" },
  { name: "Snigdha Mohapatra", role: "Graphic Designer", linkedin: "https://www.linkedin.com/in/snigdhamohapatra7816/" },
  { name: "Manisha Mandal", role: "Community Manager", linkedin: "https://www.linkedin.com/in/manishamandalpersonalbrandingstrategist/" },
]
