type NewsPost = {
  author: string;
  excerpt: string;
  image: string;
  slug: string;
  title: string;
};

const uploads = "https://ahujaresidences.com/wp-content/uploads";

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
