import Home from "@/components/Home";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Trimora Traders | T9 Professional Trimmer & Grooming Store Pakistan",
  description:
    "Trimora Traders – Available All Over Pakistan with Cash on Delivery (COD), Open Parcel Allowed, One Year Warranty & Free Delivery.",
  // other metadata
};

export default function HomePage() {
  return (
    <>
      <Home />
    </>
  );
}
