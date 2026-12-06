"use client";
import React from "react";
import Image from "next/image";
import Link from "next/link";
import { useDispatch } from "react-redux";
import { AppDispatch } from "@/redux/store";
import { updateproductDetails } from "@/redux/features/product-details";
import shopData from "@/components/Shop/shopData";
import { formatPrice } from "@/utils/formatPrice";

const PromoBanner = () => {
  const dispatch = useDispatch<AppDispatch>();
  const t9Product = shopData[0];
  const clipperProduct = shopData[2];
  const groomingKitProduct = shopData[3];

  const handleSelectProduct = (product: (typeof shopData)[number]) => {
    dispatch(updateproductDetails({ ...product }));
  };

  return (
    <section className="overflow-hidden py-20">
      <div className="max-w-[1170px] w-full mx-auto px-4 sm:px-8 xl:px-0">
        {/* <!-- promo banner big --> */}
        <div className="relative z-1 overflow-hidden rounded-lg bg-[#F5F5F7] py-12.5 lg:py-17.5 xl:py-22.5 px-4 sm:px-7.5 lg:px-14 xl:px-19 mb-7.5">
          <div className="max-w-[550px] w-full">
            <span className="block font-medium text-xl text-dark mb-3">
              {t9Product.title} — Trimora Traders
            </span>

            <h2 className="font-bold text-xl lg:text-heading-4 xl:text-heading-3 text-dark mb-5">
              {formatPrice(t9Product.discountedPrice)} ONLY
            </h2>

            <p className="text-dark-2">
              One Year Warranty • Open Parcel Allowed • Premium Quality • Free
              Delivery All Over Pakistan with Cash on Delivery (COD).
            </p>

            <Link
              href="/shop-details"
              onClick={() => handleSelectProduct(t9Product)}
              className="inline-flex font-medium text-custom-sm text-white bg-blue py-[11px] px-9.5 rounded-md ease-out duration-200 hover:bg-blue-dark mt-7.5"
            >
              Order Now (COD)
            </Link>
          </div>

          <Image
            src="/images/products/t9-gold-2.svg"
            alt="T9 Professional Trimmer Complete Kit"
            className="hidden sm:block absolute bottom-2 right-4 lg:right-16 -z-1"
            width={320}
            height={320}
          />
        </div>

        <div className="grid gap-7.5 grid-cols-1 lg:grid-cols-2">
          {/* <!-- promo banner small --> */}
          <div className="relative z-1 overflow-hidden rounded-lg bg-[#DBF4F3] py-10 xl:py-16 px-4 sm:px-7.5 xl:px-10">
            <Image
              src="/images/products/clipper-pro-1.svg"
              alt={clipperProduct.title}
              className="hidden sm:block absolute top-1/2 -translate-y-1/2 left-3 sm:left-8 -z-1"
              width={210}
              height={210}
            />

            <div className="sm:text-right">
              <span className="block text-lg text-dark mb-1.5">
                {clipperProduct.title}
              </span>

              <h2 className="font-bold text-xl lg:text-heading-4 text-dark mb-2.5">
                Barber-Grade Power
              </h2>

              <p className="font-semibold text-custom-1 text-teal">
                {formatPrice(clipperProduct.discountedPrice)} • Free Delivery
              </p>

              <Link
                href="/shop-details"
                onClick={() => handleSelectProduct(clipperProduct)}
                className="inline-flex font-medium text-custom-sm text-white bg-teal py-2.5 px-8.5 rounded-md ease-out duration-200 hover:bg-teal-dark mt-9"
              >
                Shop Clipper
              </Link>
            </div>
          </div>

          {/* <!-- promo banner small --> */}
          <div className="relative z-1 overflow-hidden rounded-lg bg-[#FFECE1] py-10 xl:py-16 px-4 sm:px-7.5 xl:px-10">
            <Image
              src="/images/products/grooming-kit-1.svg"
              alt={groomingKitProduct.title}
              className="hidden sm:block absolute top-1/2 -translate-y-1/2 right-3 sm:right-6 -z-1"
              width={210}
              height={210}
            />

            <div>
              <span className="block text-lg text-dark mb-1.5">
                {groomingKitProduct.title}
              </span>

              <h2 className="font-bold text-xl lg:text-heading-4 text-dark mb-2.5">
                Up to <span className="text-orange">25%</span> off
              </h2>

              <p className="max-w-[275px] text-custom-sm">
                Complete beard, hair, and foil shaver kit for{" "}
                {formatPrice(groomingKitProduct.discountedPrice)} with Open Parcel
                COD.
              </p>

              <Link
                href="/shop-details"
                onClick={() => handleSelectProduct(groomingKitProduct)}
                className="inline-flex font-medium text-custom-sm text-white bg-orange py-2.5 px-8.5 rounded-md ease-out duration-200 hover:bg-orange-dark mt-7.5"
              >
                Buy Now
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PromoBanner;
