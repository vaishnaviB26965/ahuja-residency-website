type ResourcePost = {
  excerpt: string;
  image: string;
  slug: string;
  title: string;
};

type NewsPost = ResourcePost & {
  author: string;
};

const uploads = "https://ahujaresidences.com/wp-content/uploads";

export const blogPosts = [
  {
    title: "Host Your Next Big Event at Banquet Halls in Gurgaon",
    slug: "host-your-next-big-event-at-banquet-halls-in-gurgaon",
    image: `${uploads}/2026/07/Ahuja-Blog-3-1-1024x577.webp`,
    excerpt:
      "The execution of an Annual General Meeting (AGM) or a high-level leadership summit leaves zero margin for operational error. Unlike typical social gatherings, corporate governance…",
  },
  {
    title: "Monsoon Escapes: Discover Top Boutique Hotels Delhi",
    slug: "monsoon-escapes-discover-top-boutique-hotels-delhi",
    image: `${uploads}/2026/07/Ahuja-Blog-1-1-1024x577.webp`,
    excerpt:
      "The arrival of the monsoon across the National Capital Region brings a welcome relief from the brutal summer heat, but it also introduces its own…",
  },
  {
    title:
      "Indoor Wedding Planning: The Benefits of a Managed Conference Hall in Gurgaon",
    slug:
      "indoor-wedding-planning-the-benefits-of-a-managed-conference-hall-in-gurgaon",
    image: `${uploads}/2026/06/Ahuja-Blog-3-3-1024x577.webp`,
    excerpt:
      "A monsoon wedding sounds incredibly romantic on paper. You imagine cool breezes, a light drizzle, and beautiful green backdrops. But anyone who has lived through…",
  },
  {
    title:
      "Relocating for Work? Why Serviced Apartments Gurgaon Beat Traditional Hotels",
    slug:
      "relocating-for-work-why-serviced-apartments-gurgaon-beat-traditional-hotels",
    image: `${uploads}/2026/06/Ahuja-Blog-2-3-1024x577.webp`,
    excerpt:
      "Living out of a suitcase for a week is fine. It can even feel a bit like an adventure. But when a project stretches into…",
  },
  {
    title:
      "Staying Productive: The Best Hotels in Gurgaon for a Summer Business Stay",
    slug:
      "staying-productive-the-best-hotels-in-gurgaon-for-a-summer-business-stay",
    image: `${uploads}/2026/06/Ahuja-Blog-1-3-1024x577.webp`,
    excerpt:
      "Traveling to Gurgaon for work is challenging at the best of times. But when summer hits, the city becomes a different beast entirely. Temperatures regularly…",
  },
  {
    title: "Creative Event Ideas That Work Perfectly in Banquet Halls",
    slug:
      "memorable-milestones-creative-event-ideas-for-premium-banquet-halls-in-gurgaon",
    image: `${uploads}/2026/05/Ahuja-Blog-3-1024x577.jpg`,
    excerpt:
      "The era of the “stiff” corporate event is officially over. In 2026, whether you are planning a product launch or a team milestone, people expect…",
  },
  {
    title:
      "A Comprehensive Guide to Choosing the Best Hotel Room in Gurgaon",
    slug:
      "the-insiders-guide-finding-the-best-accommodation-near-galleria-market-gurgaon",
    image: `${uploads}/2026/05/Ahuja-Blog-2-1024x577.jpg`,
    excerpt:
      "Gurgaon is a city that never really stops. It is a place of high-stakes meetings, massive corporate parks, and a social scene that is constantly…",
  },
  {
    title: "Why Choose a Serviced Apartment over Standard Condos for Rent",
    slug:
      "why-golf-course-road-serviced-apartments-are-the-modern-answer-to-standard-condos-for-rent",
    image: `${uploads}/2026/05/Ahuja-Blog-1-1024x577.jpg`,
    excerpt:
      "When you are looking for a place to stay for a year or more, the choice usually boils down to two options. You can look…",
  },
  {
    title:
      "The 2026 Wedding Guide: Finding the Most Elegant Marriage Venue in Gurgaon.",
    slug: "the-2026-wedding-guide-finding-the-most-elegant-marriage-venue-in-gurgaon",
    image: `${uploads}/2026/05/Ahuja-Blog-3-1-1024x577.jpg`,
    excerpt:
      "Planning a wedding in Gurgaon is a massive task. By 2026, the trend has moved away from those huge, impersonal wedding factories. Couples today want…",
  },
] satisfies readonly ResourcePost[];

export const newsPosts = [
  {
    author: "Admin-Ahuja",
    title:
      "To Build Competitiveness and Support the Growth of Industry, Skill Development Will Be the Key Factor",
    slug:
      "to-build-competitiveness-and-support-the-growth-of-industry-skill-development-will-be-the-key-factor",
    image: `${uploads}/2025/03/blog-1.webp`,
    excerpt:
      "To build competitiveness and support the growth of industry, Skill Development will be the key factor.” ~Mr",
  },
  {
    author: "Admin-Ahuja",
    title: "Tech-enabled Conscious Living Hotel",
    slug: "tech-enabled-conscious-living-hotel",
    image: `${uploads}/2025/03/10658.jpg`,
    excerpt:
      "As all of us are increasingly aware of the impact of our actions on the environment. Hotels are also rapidly adopting sustainable and eco-friendly …",
  },
  {
    author: "Admin-Ahuja",
    title: "India’s Ahuja Residences Migrates to the Cloud with Hotelogix",
    slug: "indias-ahuja-residences-migrates-to-the-cloud-with-hotelogix",
    image: `${uploads}/2025/03/15039.jpg`,
    excerpt:
      "Hotelogix, an enterprise-grade cloud-based Hotel Property Management System provider, announced the adoption of its multi-property management solut…",
  },
  {
    author: "Admin-Ahuja",
    title:
      "Ahuja Residences Ties Up with Skilling NGO to Support Skill India Initiative",
    slug:
      "ahuja-residences-ties-up-with-skilling-ngo-to-support-skill-india-initiative",
    image: `${uploads}/2025/03/83070.jpg`,
    excerpt:
      "April 2022, Gujarat: Ahuja Residences and its sub-brand Yuhi Hospitality Services have joined hands with the Tourism & Hospit…",
  },
  {
    author: "Admin-Ahuja",
    title: "Ahuja Residences: Slow and Steady Wins the Race",
    slug: "ahuja-residences-slow-and-steady-wins-the-race",
    image: `${uploads}/2025/03/75952.jpg`,
    excerpt:
      "A mother-son duo opted for a ‘slow and steady’ land over a ‘fast and heady’ road to build Ahuja Residences into one of the …",
  },
  {
    author: "Admin-Ahuja",
    title:
      "AIR Conscious Living by Ahuja Residences, Gurugram, Gets a 4-Star Green Building Hotel Rating",
    slug:
      "air-conscious-living-by-ahuja-residences-gurugram-gets-a-4-star-green-building-hotel",
    image: `${uploads}/2025/03/26471.jpg`,
    excerpt:
      "India’s target of reducing the economy’s carbon concentration by 45% (compared to 2005) is certainly laudable, and the reduction in emissions b…",
  },
  {
    author: "Admin-Ahuja",
    title:
      "Jaideep Ahuja Assumes Chairmanship of CII Delhi, Pledges Commitment to Sustainable Growth",
    slug:
      "jaideep-ahuja-assumes-chairmanship-of-cii-delhi-pledges-commitment-to-sustainable-growth",
    image: `${uploads}/2025/03/8977.jpg`,
    excerpt:
      "As Jaideep Ahuja assumes the coveted post of CII Delhi, the industry can look forward to his leadership in steering the organization towards a futu…",
  },
  {
    author: "Admin-Ahuja",
    title: "Launch of 3 New Properties Across Gurugram",
    slug: "launch-of-3-new-properties-across-gurugram",
    image: `${uploads}/2025/11/Ahuja-New-Property-Launch.jpg`,
    excerpt:
      "Ahuja Residences expands its footprint with three new properties in Gurugram:",
  },
  {
    author: "Admin-Ahuja",
    title:
      "Celebrate Family Bonds with Ahuja Residences: Sunday Meals with Grandma and Grandpa",
    slug:
      "celebrate-family-bonds-with-ahuja-residences-sunday-meals-with-grandma-grandpa",
    image: `${uploads}/2025/11/Grandpa-Grandma-Event.jpg`,
    excerpt:
      "Ahuja Residences introduces a heartwarming Sunday tradition: Meals with Grandma and Grandpa. Families can now enjoy a buffet brunc…",
  },
] satisfies readonly NewsPost[];
