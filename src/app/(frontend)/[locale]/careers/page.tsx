import { redirect } from "next/navigation";

const careersUrl = "https://ahujaresidences.zohorecruit.in/jobs/Careers";

export default function CareersPage() {
  redirect(careersUrl);
}
