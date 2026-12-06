"use client";
import React from "react";
import HeroCarousel from "./HeroCarousel";
import HeroFeature from "./HeroFeature";
import Image from "next/image";
import Link from "next/link";
import { useDispatch } from "react-redux";
import { AppDispatch } from "@/redux/store";
import { updateproductDetails } from "@/redux/features/product-details";
import shopData from "@/components/Shop/shopData";
import { formatPrice } from "@/utils/formatPrice";

const Hero = () => {
  const dispatch = useDispatch<AppDispatch>();
  const t9Gold = shopData[0];
  const t9Black = shopData[1];

  const handleSelectProduct = (product: (typeof shopData)[number]) => {
    dispatch(updateproductDetails({ ...product }));
  };

  return (
    <section className="overflow-hidden pb-10 lg:pb-12.5 xl:pb-15 pt-57.5 sm:pt-45 lg:pt-30 xl:pt-51.5 bg-[#E5EAF4]">
      <div className="max-w-[1170px] w-full mx-auto px-4 sm:px-8 xl:px-0">
        <div className="flex flex-wrap gap-5">
          <div className="xl:max-w-[757px] w-full">
            <div className="relative z-1 rounded-[10px] bg-white overflow-hidden">
              {/* <!-- bg shapes --> */}
              <Image
                src="/images/hero/hero-bg.png"
                alt="hero bg shapes"
                className="absolute right-0 bottom-0 -z-1"
                width={534}
                height={520}
              />

              <HeroCarousel />
            </div>
          </div>

          <div className="xl:max-w-[393px] w-full">
            <div className="flex flex-col sm:flex-row xl:flex-col gap-5">
              <div className="w-full relative rounded-[10px] bg-white p-4 sm:p-7.5">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <h2 className="max-w-[175px] font-semibold text-dark text-xl mb-14">
                      <Link
                        href="/shop-details"
                        onClick={() => handleSelectProduct(t9Gold)}
                        className="hover:text-blue ease-out duration-200"
                      >
                        {t9Gold.title}
                      </Link>
                    </h2>

                    <div>
                      <p className="font-medium text-green text-custom-sm mb-1.5">
                        One Year Warranty • COD
                      </p>
                      <span className="flex items-center gap-3">
                        <span className="font-semibold text-heading-6 text-red">
                          {formatPrice(t9Gold.discountedPrice)}
                        </span>
                        <span className="font-medium text-lg text-dark-4 line-through">
                          {formatPrice(t9Gold.price)}
                        </span>
                      </span>
                    </div>
                  </div>

                  <Link
                    href="/shop-details"
                    onClick={() => handleSelectProduct(t9Gold)}
                    className="shrink-0"
                  >
                    <Image
                      src="/images/products/t9-gold-1.svg"
                      alt={t9Gold.title}
                      width={135}
                      height={150}
                    />
                  </Link>
                </div>
              </div>

              <div className="w-full relative rounded-[10px] bg-white p-4 sm:p-7.5">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <h2 className="max-w-[175px] font-semibold text-dark text-xl mb-14">
                      <Link
                        href="/shop-details"
                        onClick={() => handleSelectProduct(t9Black)}
                        className="hover:text-blue ease-out duration-200"
                      >
                        {t9Black.title}
                      </Link>
                    </h2>

                    <div>
                      <p className="font-medium text-dark-4 text-custom-sm mb-1.5">
                        Open Parcel Allowed
                      </p>
                      <span className="flex items-center gap-3">
                        <span className="font-semibold text-heading-6 text-red">
                          {formatPrice(t9Black.discountedPrice)}
                        </span>
                        <span className="font-medium text-lg text-dark-4 line-through">
                          {formatPrice(t9Black.price)}
                        </span>
                      </span>
                    </div>
                  </div>

                  <Link
                    href="/shop-details"
                    onClick={() => handleSelectProduct(t9Black)}
                    className="shrink-0"
                  >
                    <Image
                      src="/images/products/t9-black-1.svg"
                      alt={t9Black.title}
                      width={135}
                      height={150}
                    />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* <!-- Hero features --> */}
      <HeroFeature />
    </section>
  );
};

export default Hero;
