type ContactCardBase = {
  image: string;
  label: string;
};

const contactImages = {
  ahmedabad:
    "https://ahujaresidences.com/wp-content/uploads/elementor/thumbs/header-img-tourist-places-to-visit-in-noida-rq39um2m0bywzd14z2um375t3q0vqrndwzsx52g7ko.jpg",
  bangalore:
    "https://ahujaresidences.com/wp-content/uploads/elementor/thumbs/banglore-rq1zdrowzvz0mkxi7he82u2hs19buxkpl6p0w0sj88.jpg",
  chennai:
    "https://ahujaresidences.com/wp-content/uploads/elementor/thumbs/1692873808056-120x60px-1-r5p2alsnqowqt267xwkofhuvo3w1xmnnj11fy4dgew.webp",
  delhi:
    "https://ahujaresidences.com/wp-content/uploads/elementor/thumbs/1598451818686-Delhi-rq39uxcoacecuokr57q4x4bc8chab4w5yjmqwdzhi0.jpg",
  gurugram:
    "https://ahujaresidences.com/wp-content/uploads/elementor/thumbs/1603167267424-Gurugram-r5p2alsnqowqt267xwkofhuvo3w1xmnnj11fy4dgew.jpg",
  gurugramNonJapanese:
    "https://ahujaresidences.com/wp-content/uploads/elementor/thumbs/Crest-FACAD-1-r5sif5lbxs0mp5crqykbjdfguwz5sphnkapfwst654.jpg",
  mumbai:
    "https://ahujaresidences.com/wp-content/uploads/elementor/thumbs/1602268875261-Ahmedabad-r5p2alsnqowqt267xwkofhuvo3w1xmnnj11fy4dgew.jpg",
  pune:
    "https://ahujaresidences.com/wp-content/uploads/elementor/thumbs/1670849152426-120x60px-1-rq39uk6xmnwcc53va21cy7mvwya5bdfx8qhy6iizx4.jpg",
} as const;

export const corporateOfficeImage =
  "https://ahujaresidences.com/wp-content/uploads/2025/03/about_1.png";

export type ContactCard = ContactCardBase &
  (
    | {
        contactName: string;
        kind: "phone";
        phone: string;
        href?: never;
      }
    | {
        contactName?: never;
        kind: "link";
        phone?: never;
        href: string;
      }
  );

export const serviceApartmentContacts: readonly ContactCard[] = [
  {
    image: contactImages.gurugram,
    kind: "phone",
    label: "Gurugram Japanese",
    contactName: "Parul Wadhwa",
    phone: "+919599814237",
  },
  {
    image: contactImages.delhi,
    kind: "phone",
    label: "Delhi & Noida",
    contactName: "Surinder Kaur",
    phone: "+918800977171",
  },
  {
    image: contactImages.gurugramNonJapanese,
    kind: "phone",
    label: "Gurugram Non-Japanese",
    contactName: "Aditya Kumar",
    phone: "+919560655066",
  },
  {
    image: contactImages.mumbai,
    kind: "phone",
    label: "Mumbai",
    contactName: "Desidar Elias Sequeira",
    phone: "+919220904630",
  },
  {
    image: contactImages.ahmedabad,
    kind: "phone",
    label: "Ahmedabad",
    contactName: "Dharmesh Mehta",
    phone: "+917838947410",
  },
  {
    image: contactImages.chennai,
    kind: "phone",
    label: "Chennai",
    contactName: "Juhi Verma",
    phone: "+917428918185",
  },
  {
    image: contactImages.bangalore,
    kind: "phone",
    label: "Bangalore",
    contactName: "N. M. Chengappa",
    phone: "+919220904013",
  },
];

export const hotelContacts: readonly ContactCard[] = [
  {
    image: contactImages.gurugram,
    kind: "link",
    label: "Gurugram",
    href: "/hotels?city=Gurugram",
  },
  {
    image: contactImages.delhi,
    kind: "link",
    label: "New Delhi",
    href: "/hotels?city=Delhi",
  },
  {
    image: contactImages.ahmedabad,
    kind: "link",
    label: "Noida",
    href: "/hotels?city=Noida",
  },
  {
    image: contactImages.pune,
    kind: "link",
    label: "Pune",
    href: "/hotels?city=Pune",
  },
];

export const eventContacts: readonly ContactCard[] = [
  {
    image: contactImages.gurugram,
    kind: "link",
    label: "Gurugram",
    href: "/meetings#gurugram-meeting-rooms-title",
  },
  {
    image: contactImages.delhi,
    kind: "link",
    label: "New Delhi",
    href: "/meetings#delhi-meeting-rooms-title",
  },
  {
    image: contactImages.pune,
    kind: "link",
    label: "Pune",
    href: "/meetings#pune-meeting-rooms-title",
  },
];
