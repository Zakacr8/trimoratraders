import React from "react";
import ShopDetails from "@/components/ShopDetails";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "T9 Professional Trimmer & Product Details | Trimora Traders",
  description: "Shop T9 Professional Trimmer for Rs. 1,399 Only! One Year Warranty, Open Parcel Allowed, Free Delivery All Over Pakistan.",
  // other metadata
};

const ShopDetailsPage = () => {
  return (
    <main>
      <ShopDetails />
    </main>
  );
};

export default ShopDetailsPage;
