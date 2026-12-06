import Contact from "@/components/Contact";

import { Metadata } from "next";
export const metadata: Metadata = {
  title: "Contact Us | Trimora Traders",
  description: "Contact Trimora Traders on 0313 4463983 or trimoratraders@gmail.com. Punjab, 58590, Pakistan.",
  // other metadata
};

const ContactPage = () => {
  return (
    <main>
      <Contact />
    </main>
  );
};

export default ContactPage;
