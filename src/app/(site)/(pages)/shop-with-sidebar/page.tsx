import React from "react";
import ShopWithSidebar from "@/components/ShopWithSidebar";

import { Metadata } from "next";
export const metadata: Metadata = {
  title: "Shop Trimmers & Grooming Kits | Trimora Traders",
  description: "Explore T9 Professional Trimmers, Beard Trimmers, Hair Clippers, and Barber Tools with Free Delivery All Over Pakistan.",
  // other metadata
};

const ShopWithSidebarPage = () => {
  return (
    <main>
      <ShopWithSidebar />
    </main>
  );
};

export default ShopWithSidebarPage;
