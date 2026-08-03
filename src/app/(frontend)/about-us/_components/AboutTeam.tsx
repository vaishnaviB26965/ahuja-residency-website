import { AboutSectionHeading } from "./AboutSectionHeading";
import { LinkedInLink, ProfileCard } from "./ProfileCard";
import type { Profile } from "./ProfileCard";

type TeamMember = Profile & { linkedin?: string };

const teamMembers: readonly TeamMember[] = [
  {
    image:
      "https://ahujaresidences.com/wp-content/uploads/2025/04/1714376524-1-1.jpg",
    linkedin: "https://www.linkedin.com/in/sandeep-gauba-748162a/",
    name: "Mr. Sandeep Kumar",
    role: "COO Serviced Apartments",
  },
  {
    image: "https://ahujaresidences.com/wp-content/uploads/2025/04/57776.png",
    linkedin: "https://www.linkedin.com/in/rudra001/",
    name: "Mr. Rudra Pratap Singh",
    role: "COO - Hotels Division",
  },
  {
    image:
      "https://ahujaresidences.com/wp-content/uploads/2025/09/Sonal-Pathak_new.webp",
    linkedin: "https://www.linkedin.com/in/sphrdq/",
    name: "Ms. Sonal Pathak",
    role: "Chief Human Resource Officer",
  },
  {
    image:
      "https://ahujaresidences.com/wp-content/uploads/2025/04/1715840266-1.jpg",
    linkedin: "https://www.linkedin.com/in/ca-mukul-asthana-18144417/",
    name: "Mr. Mukul Asthana",
    role: "Chief Financial Officer",
  },
  {
    image:
      "https://ahujaresidences.com/wp-content/uploads/2025/05/1715840435-3-1.jpg",
    linkedin: "https://www.linkedin.com/in/sidharth-talwar-915340109/",
    name: "Mr. Sidharth Talwar",
    role: "CEO - Real Estate",
  },
  {
    image:
      "https://ahujaresidences.com/wp-content/uploads/2025/04/1714377452-1-1.jpg",
    name: "COL (Retd) Sk Tugnait",
    role: "VP Operations",
  },
  {
    image:
      "https://ahujaresidences.com/wp-content/uploads/2025/05/manish-kumar_imresizer.jpg",
    linkedin: "https://www.linkedin.com/in/manishsinghihm/",
    name: "Mr. Manish Kumar",
    role: "VP Business Development",
  },
  {
    image:
      "https://ahujaresidences.com/wp-content/uploads/2025/04/1714378973-1-1.jpg",
    linkedin: "https://www.linkedin.com/in/parul-wadhwa-86b1b348/",
    name: "Ms. Parul Wadhwa",
    role: "Head Japan Desk - PAN India",
  },
  {
    image: "https://ahujaresidences.com/wp-content/uploads/2025/04/63276-1.jpg",
    linkedin: "https://www.linkedin.com/in/aditya-kumar-9b6bbb20/",
    name: "Mr. Aditya Kumar",
    role: "Sales Head Extended Stays",
  },
  {
    image: "https://ahujaresidences.com/wp-content/uploads/2025/04/95211-1.jpg",
    name: "Mr. Bhanu Pratap",
    role: "Operations Head",
  },
  {
    image: "https://ahujaresidences.com/wp-content/uploads/2025/04/45703-1.jpg",
    linkedin: "https://www.linkedin.com/in/sunil-verma-0996b3163/",
    name: "Mr. Sunil Verma",
    role: "Housekeeping Head - Extended Stay",
  },
  {
    image: "https://ahujaresidences.com/wp-content/uploads/2025/04/57486.jpg",
    linkedin: "https://www.linkedin.com/in/mamta-pratap-9567b514/",
    name: "Ms. Mamta Pratap",
    role: "Sales Head - Hotels Division",
  },
  {
    image: "https://ahujaresidences.com/wp-content/uploads/2025/04/90586.jpg",
    linkedin: "https://www.linkedin.com/in/nitin-ahuja-24b18933/",
    name: "Mr. Nitin Ahuja",
    role: "Cluster General Manager",
  },
  {
    image:
      "https://ahujaresidences.com/wp-content/uploads/2025/04/1714373807-1.jpg",
    linkedin: "https://www.linkedin.com/in/bhaskar-makhija-9a09162a2/",
    name: "Mr. Bhaskar Makhija",
    role: "Hotel General Manager",
  },
  {
    image:
      "https://ahujaresidences.com/wp-content/uploads/2025/05/1717655540-1.jpg",
    linkedin: "https://www.linkedin.com/in/rai-singh-singhal-2a45b14b/",
    name: "Mr. Rai Singh Singhal",
    role: "Director of Engg. and Projects",
  },
  {
    image:
      "https://ahujaresidences.com/wp-content/uploads/2025/05/pradeep-sharma.jpg",
    name: "Mr. Pradeep Sharma",
    role: "General Manager HK - Hotels Division",
  },
] as const;

export function AboutTeam() {
  return (
    <section
      aria-labelledby="about-team-title"
      className="px-5 pt-[40px] pb-[120px] sm:px-8"
    >
      <AboutSectionHeading id="about-team-title" title="Meet Our Team" />

      <div className="mx-auto mt-[70px] grid max-w-[1160px] gap-x-10 gap-y-14 sm:grid-cols-2 lg:grid-cols-4">
        {teamMembers.map((member) => (
          <ProfileCard
            actions={
              member.linkedin ? (
                <LinkedInLink href={member.linkedin} name={member.name} />
              ) : undefined
            }
            key={member.name}
            profile={member}
          />
        ))}
      </div>
    </section>
  );
}
