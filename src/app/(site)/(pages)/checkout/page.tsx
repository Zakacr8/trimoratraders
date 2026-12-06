import React from "react";
import Checkout from "@/components/Checkout";

import { Metadata } from "next";
export const metadata: Metadata = {
  title: "Checkout (COD) | Trimora Traders",
  description: "Complete your Cash on Delivery (COD) order with Trimora Traders. Free Delivery All Over Pakistan.",
  // other metadata
};

const CheckoutPage = () => {
  return (
    <main>
      <Checkout />
    </main>
  );
};

export default CheckoutPage;
