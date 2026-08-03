import Image from "next/image";
import { AboutSectionHeading } from "./AboutSectionHeading";
import { DirectorDialogTrigger } from "./DirectorDialogTrigger";
import { LinkedInLink, ProfileCard } from "./ProfileCard";
import type { Profile } from "./ProfileCard";

type BiographyBlock =
  | { items: readonly string[]; type: "list" }
  | { text: string; type: "paragraph" };

type Director = Profile & {
  biography: readonly BiographyBlock[];
  id: string;
  linkedin?: string;
};

const directors: readonly Director[] = [
  {
    biography: [
      {
        text: "Mrs. Rashmi Ahuja is the visionary founder and Chairperson of Ahuja Residences. What began in 1982 as a modest bed-and-breakfast with just two rooms has today grown under her leadership into a renowned hospitality brand offering a diverse portfolio of hotels and serviced apartments across India.",
        type: "paragraph",
      },
      {
        text: "With her impeccable presence and unwavering focus on operational excellence, Mrs. Ahuja has consistently steered the company toward sustainable and profitable growth. Her strategic insight ensures that every expansion opportunity aligns with the brand’s core values while optimising performance.",
        type: "paragraph",
      },
      {
        text: "Mrs. Ahuja’s legacy is not just in building a business but in crafting memorable guest experiences, nurturing a culture of service, and setting new benchmarks in the Indian hospitality industry.",
        type: "paragraph",
      },
    ],
    image:
      "https://ahujaresidences.com/wp-content/uploads/2025/05/Rashmi-Ahuja.jpg",
    id: "rashmi-ahuja",
    name: "Mrs. Rashmi Ahuja",
    role: "Chairperson, Ahuja Residences",
  },
  {
    biography: [
      {
        text: "Jaideep Ahuja is Managing Director & CEO of Ahuja Residency Pvt. Ltd., one of India’s foremost hospitality groups. A B.Com (Hons) graduate of Shri Ram College of Commerce, Delhi, he holds an MSc in Management from the London School of Economics and is pursuing the Owner President Management Program at Harvard Business School.",
        type: "paragraph",
      },
      {
        text: "After four years with Accenture, Jaideep joined the family enterprise in 2002 and has led its expansion into a diversified portfolio:",
        type: "paragraph",
      },
      {
        items: [
          "A nationwide network of serviced apartments in Delhi, Gurugram, Ahmedabad, Mumbai, and Chennai",
          "Budget hotels under the Ahuja Residences brand",
          "Apartment hotels ‘AR Suites’ in Pune, Noida, and Manesar",
          "Boutique hotels under the ‘Air’ brand, operational in Gurugram with upcoming properties in Bengaluru and Pune",
          "Yuhi Hospitality, India’s specialist in Japanese accommodation",
          "Lime Services, a full-service property-management subsidiary",
        ],
        type: "list",
      },
      {
        text: "Jaideep serves on the CII Northern Region Council and has previously chaired CII Delhi (2024–25). He was also a member of the National Management Team of CII Young Indians and is now an active member of YPO Delhi.",
        type: "paragraph",
      },
      {
        text: "He was the President of the Millennium City Guest House Association for several years. Passionate about education, he sits on the Court of Guru Gobind Singh Indraprastha University and previously chaired the Governing Council of Kamala Nehru College, Delhi University.",
        type: "paragraph",
      },
      {
        text: "Away from work, he enjoys exercising and indulging in sports like tennis and golf.",
        type: "paragraph",
      },
    ],
    image: "https://ahujaresidences.com/wp-content/uploads/2025/03/45657.jpg",
    id: "jaideep-ahuja",
    linkedin: "https://www.linkedin.com/in/jaideepahuja/",
    name: "Mr. Jaideep Ahuja",
    role: "Managing Director & CEO",
  },
  {
    biography: [
      {
        text: "Kanika Ahuja graduated from Jesus and Mary College with a Bachelors in Commerce. She then pursued a masters in HR and Management from the International Management Institute. In 2001, she became the Director of Ahuja Residency and has been working in the company for the last two decades. She takes care of the design aspect of the properties.",
        type: "paragraph",
      },
      {
        text: "Kanika recently co-launched her own Interior Design studio, ‘Turn it Around’ and has undertaken over 100 spaces since 2019. She is also a proud former committee member of the Young FICCI Ladies Organisation.",
        type: "paragraph",
      },
    ],
    image: "https://ahujaresidences.com/wp-content/uploads/2025/03/98551.jpg",
    id: "kanika-ahuja",
    name: "Mrs. Kanika Ahuja",
    role: "Director",
  },
  {
    biography: [
      {
        text: "An alumnus of St. Stephen’s College, Delhi University, and IMD Business School, Lausanne, Arun Kumar Batra is a Chartered Accountant who brings more than three decades of cross-industry leadership to the Ahuja fold.",
        type: "paragraph",
      },
      {
        text: "He has worked at Nestlé and took the helm of Eternit Everest Ltd. as Managing Director and CEO later. Subsequently, as Regional Managing Director for South Asia at Group 4 Securicor, he steered multi-country teams through complex market dynamics, achieving sustained growth.",
        type: "paragraph",
      },
      {
        text: "Post his corporate career, Mr Batra founded a boutique consultancy, guiding clients on restructuring, cost optimisation, corporate governance, and C-suite talent acquisition, while serving as an Independent Director on the board of SIS India.",
        type: "paragraph",
      },
      {
        text: "He is also the Founder Member and Governing Council member of the Rajiv Gandhi Cancer Institute & Research Centre.",
        type: "paragraph",
      },
      {
        text: "His breadth of experience and values-driven leadership are set to enrich Ahuja’s strategic vision.",
        type: "paragraph",
      },
    ],
    image: "https://ahujaresidences.com/wp-content/uploads/2025/05/ffffff.jpg",
    id: "arun-kumar-batra",
    name: "Mr. Arun Kumar Batra",
    role: "Independent Director",
  },
  {
    biography: [
      {
        text: "A Merit Holder In The CA Examination, Mr. Suresh worked for ‘The Container Corporation Of India’ before setting up his own accountancy firm.",
        type: "paragraph",
      },
      {
        text: "Mr Aggarwal plays a vital role as independent director in advising on all the future growth plans for the brand.",
        type: "paragraph",
      },
    ],
    image:
      "https://ahujaresidences.com/wp-content/uploads/2025/05/68701-1.jpg",
    id: "suresh-aggarwal",
    name: "Mr. Suresh Aggarwal",
    role: "Independent Director",
  },
  {
    biography: [
      {
        text: "Rakesh was last working with Tata Teleservices Ltd – TTL – where he managed locations across the country. He reported to the Managing Director. From 2011 until his superannuation in December 2023 at TTL, he reported to the Chairman of the Board and Audit Committee as the Chief Ethics Counsellor and Chief Safety Officer.",
        type: "paragraph",
      },
      {
        text: "Rakesh also has to his credit the facility start-up of four large companies in multiple locations in India and around the world. These were enablement centres for Hughes Software, Oracle Software, Wipro BPO, and Quatrro Global Services Ltd.",
        type: "paragraph",
      },
      {
        text: "He was also visiting faculty at Tata Management Training Center, Pune, and conducted Master Class sessions on Ethics, FMSS, and EHS at various Tata Group companies. Over 12 years, Rakesh designed and facilitated business FMSS and EHS programme roll-outs for various Tata operating companies.",
        type: "paragraph",
      },
      {
        text: "Rakesh has assisted senior colleagues at the Tata Group Ethics office in architecting courses on gender sensitivity and the redraft of the Tata Code of Conduct 2015.",
        type: "paragraph",
      },
      {
        text: "Today, after working for large Indian and multinational companies in multi-cultural and multi-locational formats, Rakesh advises organisations on building and strengthening their FMSS portfolios and ethical and safety ecosystems.",
        type: "paragraph",
      },
    ],
    image:
      "https://ahujaresidences.com/wp-content/uploads/2025/09/rakesh-sharma.jpg",
    id: "rakesh-sharma",
    name: "Mr. Rakesh Sharma",
    role: "Independent Director",
  },
] as const;

export function AboutDirectors() {
  return (
    <section
      aria-labelledby="about-directors-title"
      className="scroll-mt-[110px] px-5 pt-[90px] pb-[110px] sm:px-8"
      id="our_team"
    >
      <AboutSectionHeading id="about-directors-title" title="Board of Directors" />

      <div className="mx-auto mt-[70px] grid max-w-[1160px] gap-x-5 gap-y-16 sm:grid-cols-2 lg:grid-cols-3">
        {directors.map((director) => (
          <ProfileCard
            actions={
              <>
                <DirectorDialogTrigger
                  dialogId={`director-${director.id}`}
                  name={director.name}
                />
                {director.linkedin ? (
                  <LinkedInLink href={director.linkedin} name={director.name} />
                ) : null}
              </>
            }
            imageSizes="(min-width: 1200px) 373px, (min-width: 1024px) 30vw, (min-width: 640px) 45vw, calc(100vw - 40px)"
            key={director.name}
            profile={director}
          />
        ))}
      </div>

      {directors.map((director) => (
        <DirectorDialog director={director} key={director.id} />
      ))}
    </section>
  );
}

function DirectorDialog({ director }: { director: Director }) {
  const dialogId = `director-${director.id}`;
  const titleId = `${dialogId}-title`;

  return (
    <dialog
      aria-labelledby={titleId}
      className="m-auto max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-[960px] overflow-y-auto bg-white p-0 text-black shadow-2xl backdrop:bg-black/65"
      id={dialogId}
    >
      <form className="sticky top-0 z-20 flex h-0 justify-end" method="dialog">
        <button
          aria-label="Close profile"
          className="text-brand mt-4 mr-4 flex h-11 w-11 cursor-pointer items-center justify-center rounded-full bg-white shadow-md hover:bg-[#f3f4ee] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
          type="submit"
        >
          <svg aria-hidden="true" className="h-5 w-5" viewBox="0 0 20 20">
            <path
              d="m4 4 12 12M16 4 4 16"
              fill="none"
              stroke="currentColor"
              strokeLinecap="round"
              strokeWidth="1.8"
            />
          </svg>
        </button>
      </form>
      <div className="grid gap-8 p-6 sm:p-8 md:grid-cols-[280px_1fr] md:gap-10">
        <div className="relative aspect-square overflow-hidden md:mt-1">
          <Image
            alt={director.name}
            className="object-cover"
            fill
            sizes="(min-width: 768px) 280px, calc(100vw - 80px)"
            src={director.image}
          />
        </div>
        <div className="pr-0 md:pr-6">
          <h2
            className="font-display text-brand pr-12 text-[1.8rem] leading-tight font-normal sm:text-[2rem]"
            id={titleId}
          >
            {director.name}
          </h2>
          <p className="text-brand mt-2 text-lg font-semibold">{director.role}</p>
          <div className="mt-6 space-y-4 text-[0.95rem] leading-[1.65] text-[#444]">
            {director.biography.map((block, index) =>
              block.type === "paragraph" ? (
                <p key={`${index}-${block.text}`}>{block.text}</p>
              ) : (
                <ul className="list-disc space-y-1 pl-5" key={index}>
                  {block.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              ),
            )}
          </div>
        </div>
      </div>
    </dialog>
  );
}
