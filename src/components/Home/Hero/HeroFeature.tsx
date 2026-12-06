import React from "react";
import Image from "next/image";
import { brandConfig } from "@/config/brand";

const featureData = [
  {
    img: "/images/icons/icon-01.svg",
    title: "Free Delivery Pakistan",
    description: "Nationwide free COD shipping",
  },
  {
    img: "/images/icons/icon-02.svg",
    title: "Open Parcel Allowed",
    description: "Check quality before payment",
  },
  {
    img: "/images/icons/icon-03.svg",
    title: "One Year Warranty",
    description: "Reliable Trimora quality cover",
  },
  {
    img: "/images/icons/icon-04.svg",
    title: "Call / WhatsApp Support",
    description: `${brandConfig.phoneDisplay} • COD Orders`,
  },
];

const HeroFeature = () => {
  return (
    <div className="max-w-[1170px] w-full mx-auto px-4 sm:px-8 xl:px-0">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-7.5 mt-10">
        {featureData.map((item, key) => (
          <div className="flex items-center gap-4" key={key}>
            <Image src={item.img} alt={item.title} width={40} height={41} />

            <div>
              <h3 className="font-medium text-lg text-dark">{item.title}</h3>
              <p className="text-sm">{item.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default HeroFeature;
