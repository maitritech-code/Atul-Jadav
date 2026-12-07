import type { Metadata } from "next";
import { ContactClient } from "@/components/ContactClient";

export const metadata: Metadata = {
  title: "સંપર્ક અને પ્રતિભાવ | Contact & Feedback",
  description:
    "અતુલ જાદવ સર સાથે સંપર્ક (Mo: 9879040225, Email: atuljadav16@gmail.com) અને શૈક્ષણિક પોર્ટલ માટે પ્રતિભાવ.",
};

export default function ContactPage() {
  return <ContactClient />;
}
