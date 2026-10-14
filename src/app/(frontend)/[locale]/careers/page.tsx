import { redirect } from "next/navigation";

const careersUrl = "https://ahujaresidencycareers.peoplestrong.com/home";

export default function CareersPage() {
  redirect(careersUrl);
}
