"use client";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import Link from "next/link";
import Image from "next/image";
import { useDispatch } from "react-redux";
import { AppDispatch } from "@/redux/store";
import { updateproductDetails } from "@/redux/features/product-details";
import shopData from "@/components/Shop/shopData";
import { brandConfig } from "@/config/brand";
import { formatPrice } from "@/utils/formatPrice";

import "swiper/css/pagination";
import "swiper/css";

const HeroCarousel = () => {
  const dispatch = useDispatch<AppDispatch>();
  const flagshipTrimmer = shopData[0];
  const matteTrimmer = shopData[1];

  const handleSelectProduct = (product: (typeof shopData)[number]) => {
    dispatch(updateproductDetails({ ...product }));
  };

  return (
    <Swiper
      spaceBetween={30}
      centeredSlides={true}
      autoplay={{
        delay: 3500,
        disableOnInteraction: false,
      }}
      pagination={{
        clickable: true,
      }}
      modules={[Autoplay, Pagination]}
      className="hero-carousel"
    >
      <SwiperSlide>
        <div className="flex items-center pt-6 sm:pt-0 flex-col-reverse sm:flex-row justify-between">
          <div className="max-w-[430px] py-10 sm:py-15 lg:py-20 pl-4 sm:pl-7.5 lg:pl-12.5 pr-4">
            <div className="flex items-center gap-4 mb-5 sm:mb-7">
              <span className="block font-semibold text-heading-4 sm:text-heading-2 text-blue">
                {formatPrice(flagshipTrimmer.discountedPrice)}
              </span>
              <span className="block text-dark text-sm sm:text-custom-sm leading-tight">
                <span className="line-through text-dark-4 block">
                  {formatPrice(flagshipTrimmer.price)}
                </span>
                <span className="font-semibold text-green">Free Delivery</span>
              </span>
            </div>

            <h1 className="font-semibold text-dark text-xl sm:text-3xl mb-3">
              <Link
                href="/shop-details"
                onClick={() => handleSelectProduct(flagshipTrimmer)}
                className="hover:text-blue ease-out duration-200"
              >
                T9 Professional Trimmer
              </Link>
            </h1>

            <p className="text-dark-2 text-custom-sm mb-3">
              One Year Warranty • Open Parcel Allowed • Premium Quality • Cash on
              Delivery (COD) All Over Pakistan.
            </p>

            <p className="text-dark font-medium text-sm" dir="rtl">
              {brandConfig.urduTagline}
            </p>

            <div className="flex flex-wrap items-center gap-3 mt-7">
              <Link
                href="/shop-details"
                onClick={() => handleSelectProduct(flagshipTrimmer)}
                className="inline-flex font-medium text-white text-custom-sm rounded-md bg-dark py-3 px-8 ease-out duration-200 hover:bg-blue"
              >
                Order Now (COD)
              </Link>
              <a
                href={brandConfig.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex font-medium text-dark text-custom-sm rounded-md border border-gray-3 bg-gray-1 py-3 px-6 ease-out duration-200 hover:border-blue hover:text-blue"
              >
                WhatsApp: {brandConfig.phoneDisplay}
              </a>
            </div>
          </div>

          <div className="pr-0 sm:pr-6">
            <Image
              src="/images/products/t9-gold-1.svg"
              alt="T9 Professional Trimmer"
              width={340}
              height={340}
              priority
            />
          </div>
        </div>
      </SwiperSlide>

      <SwiperSlide>
        <div className="flex items-center pt-6 sm:pt-0 flex-col-reverse sm:flex-row justify-between">
          <div className="max-w-[430px] py-10 sm:py-15 lg:py-20 pl-4 sm:pl-7.5 lg:pl-12.5 pr-4">
            <div className="flex items-center gap-4 mb-5 sm:mb-7">
              <span className="block font-semibold text-heading-4 sm:text-heading-2 text-blue">
                30%
              </span>
              <span className="block text-dark text-sm sm:text-custom-1 sm:leading-[24px]">
                COD
                <br />
                Pakistan
              </span>
            </div>

            <h2 className="font-semibold text-dark text-xl sm:text-3xl mb-3">
              <Link
                href="/shop-details"
                onClick={() => handleSelectProduct(matteTrimmer)}
                className="hover:text-blue ease-out duration-200"
              >
                Complete T9 Trimmer &amp; Barber Grooming Kits
              </Link>
            </h2>

            <p className="text-dark-2 text-custom-sm">
              Includes 4 precision guide combs (1.5mm–4mm), cleaning brush, blade
              oil &amp; USB fast charging. Check your open parcel before paying!
            </p>

            <div className="flex flex-wrap items-center gap-3 mt-8">
              <Link
                href="/shop-with-sidebar"
                className="inline-flex font-medium text-white text-custom-sm rounded-md bg-dark py-3 px-9 ease-out duration-200 hover:bg-blue"
              >
                Shop All Trimmers
              </Link>
            </div>
          </div>

          <div className="pr-0 sm:pr-6">
            <Image
              src="/images/products/t9-gold-2.svg"
              alt="T9 Professional Trimmer Complete Kit"
              width={340}
              height={340}
            />
          </div>
        </div>
      </SwiperSlide>
    </Swiper>
  );
};

export default HeroCarousel;
