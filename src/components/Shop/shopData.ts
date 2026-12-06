import { Product } from "@/types/product";

const shopData: Product[] = [
  {
    id: 1,
    title: "T9 Professional Trimmer",
    category: "Hair Trimmers",
    badge: "Best Seller",
    warranty: "One Year Warranty",
    reviews: 128,
    price: 1999,
    discountedPrice: 1399,
    description:
      "T9 Professional Trimmer – Rs. 1,399 Only! Heavy-duty cordless metal body trimmer with zero-gap stainless steel T-blade, 4 limit combs, USB rechargeable battery, One Year Warranty, Open Parcel Allowed, and Free Delivery All Over Pakistan.",
    specs: [
      { label: "Brand / Store", value: "Trimora Traders" },
      { label: "Model", value: "T9 Professional Trimmer (Vintage Gold)" },
      { label: "Blade Type", value: "Precision Zero-Gap Stainless Steel T-Blade" },
      { label: "Guide Combs", value: "4 Limit Combs (1.5mm, 2mm, 3mm, 4mm)" },
      { label: "Power & Charging", value: "USB Rechargeable Lithium Battery (120+ min runtime)" },
      { label: "Warranty", value: "One Year Official Replacement Warranty" },
      { label: "Delivery & COD", value: "Free Delivery All Over Pakistan • Cash on Delivery (COD)" },
      { label: "Parcel Policy", value: "Open Parcel Allowed Before Payment" },
    ],
    imgs: {
      thumbnails: [
        "/images/products/t9-gold-1.svg",
        "/images/products/t9-gold-2.svg",
      ],
      previews: [
        "/images/products/t9-gold-1.svg",
        "/images/products/t9-gold-2.svg",
      ],
    },
  },
  {
    id: 2,
    title: "T9 Pro Matte Black Trimmer",
    category: "Hair Trimmers",
    badge: "Open Parcel",
    warranty: "One Year Warranty",
    reviews: 64,
    price: 2199,
    discountedPrice: 1549,
    description:
      "Sleek matte black & gold T9 Professional edition featuring anti-slip knurled grip, ultra-quiet high-torque motor, and fast USB charging. Shipped nationwide via COD.",
    specs: [
      { label: "Brand / Store", value: "Trimora Traders" },
      { label: "Model", value: "T9 Pro Matte Black Edition" },
      { label: "Blade Type", value: "Titanium-Coated T-Blade" },
      { label: "Guide Combs", value: "4 Combs + Cleaning Brush + Oil" },
      { label: "Warranty", value: "One Year Warranty" },
      { label: "Delivery", value: "Free Delivery All Over Pakistan (COD)" },
    ],
    imgs: {
      thumbnails: [
        "/images/products/t9-black-1.svg",
        "/images/products/t9-black-2.svg",
      ],
      previews: [
        "/images/products/t9-black-1.svg",
        "/images/products/t9-black-2.svg",
      ],
    },
  },
  {
    id: 3,
    title: "Cordless Pro Barber Hair Clipper",
    category: "Hair Clippers",
    badge: "Barber Grade",
    warranty: "One Year Warranty",
    reviews: 49,
    price: 3299,
    discountedPrice: 2499,
    description:
      "Full-size cordless barber clipper with adjustable taper lever, digital LED battery percentage readout, and turbo RPM motor built for effortless home and salon fades.",
    specs: [
      { label: "Brand / Store", value: "Trimora Traders" },
      { label: "Model", value: "Trimora Pro Clipper 100-LED" },
      { label: "Display", value: "Digital LED Battery & Turbo RPM Indicator" },
      { label: "Motor", value: "High-Torque Low-Noise Rotary Motor" },
      { label: "Warranty", value: "One Year Warranty" },
      { label: "Delivery", value: "Free Delivery All Over Pakistan (COD)" },
    ],
    imgs: {
      thumbnails: [
        "/images/products/clipper-pro-1.svg",
        "/images/products/clipper-pro-2.svg",
      ],
      previews: [
        "/images/products/clipper-pro-1.svg",
        "/images/products/clipper-pro-2.svg",
      ],
    },
  },
  {
    id: 4,
    title: "All-in-One Men's Grooming Kit",
    category: "Grooming Kits",
    badge: "Complete Set",
    warranty: "One Year Warranty",
    reviews: 73,
    price: 2899,
    discountedPrice: 2199,
    description:
      "Multi-head rechargeable men's grooming station with full-size trimmer, foil shaver attachment, nose detailer, 3 guide combs, and charging dock.",
    specs: [
      { label: "Brand / Store", value: "Trimora Traders" },
      { label: "Attachments", value: "T-Blade, Foil Shaver, Nose & Ear Head, Stand" },
      { label: "Water Resistance", value: "Washable Detachable Heads" },
      { label: "Warranty", value: "One Year Warranty" },
      { label: "Delivery", value: "Free Delivery All Over Pakistan • Open Parcel Allowed" },
    ],
    imgs: {
      thumbnails: [
        "/images/products/grooming-kit-1.svg",
        "/images/products/grooming-kit-2.svg",
      ],
      previews: [
        "/images/products/grooming-kit-1.svg",
        "/images/products/grooming-kit-2.svg",
      ],
    },
  },
  {
    id: 5,
    title: "Twin-Foil Barber Finishing Shaver",
    category: "Foil Shavers",
    badge: "Zero-Fade",
    warranty: "One Year Warranty",
    reviews: 37,
    price: 2499,
    discountedPrice: 1899,
    description:
      "Dual titanium gold micro-foil shaver engineered for ultra-close necklines, clean cheek shaves, and skin-fade finishing without razor irritation.",
    specs: [
      { label: "Brand / Store", value: "Trimora Traders" },
      { label: "Foils", value: "Hypoallergenic Dual Titanium Gold Foils" },
      { label: "Runtime", value: "90 Minutes Cordless Use" },
      { label: "Warranty", value: "One Year Warranty" },
      { label: "Delivery", value: "Free Delivery All Over Pakistan (COD)" },
    ],
    imgs: {
      thumbnails: [
        "/images/products/foil-shaver-1.svg",
        "/images/products/foil-shaver-2.svg",
      ],
      previews: [
        "/images/products/foil-shaver-1.svg",
        "/images/products/foil-shaver-2.svg",
      ],
    },
  },
  {
    id: 6,
    title: "Precision Beard & Stubble Trimmer",
    category: "Beard Trimmers",
    badge: "20 Lengths",
    warranty: "One Year Warranty",
    reviews: 52,
    price: 2100,
    discountedPrice: 1599,
    description:
      "Rechargeable stainless steel beard trimmer with precision zoom dial from 0.5mm to 10mm for sharp stubble, clean beard lines, and daily trimming.",
    specs: [
      { label: "Brand / Store", value: "Trimora Traders" },
      { label: "Length Dial", value: "0.5mm – 10mm Precision Zoom Wheel" },
      { label: "Blades", value: "Self-Sharpening Stainless Steel Blades" },
      { label: "Warranty", value: "One Year Warranty" },
      { label: "Delivery", value: "Free Delivery All Over Pakistan (COD)" },
    ],
    imgs: {
      thumbnails: [
        "/images/products/beard-trimmer-1.svg",
        "/images/products/beard-trimmer-2.svg",
      ],
      previews: [
        "/images/products/beard-trimmer-1.svg",
        "/images/products/beard-trimmer-2.svg",
      ],
    },
  },
  {
    id: 7,
    title: "Rechargeable Nose & Ear Trimmer",
    category: "Nose & Ear",
    badge: "Travel Size",
    warranty: "One Year Warranty",
    reviews: 41,
    price: 1299,
    discountedPrice: 899,
    description:
      "Compact gunmetal rotary nose, ear, and eyebrow detail trimmer with 360-degree skin-safe guard and USB rechargeability.",
    specs: [
      { label: "Brand / Store", value: "Trimora Traders" },
      { label: "Blade Head", value: "360° Dual-Edge Stainless Rotary Blade" },
      { label: "Power", value: "USB Rechargeable" },
      { label: "Warranty", value: "One Year Warranty" },
      { label: "Delivery", value: "Free Delivery All Over Pakistan (COD)" },
    ],
    imgs: {
      thumbnails: [
        "/images/products/nose-trimmer-1.svg",
        "/images/products/nose-trimmer-2.svg",
      ],
      previews: [
        "/images/products/nose-trimmer-1.svg",
        "/images/products/nose-trimmer-2.svg",
      ],
    },
  },
  {
    id: 8,
    title: "Pro Barber Shears & Comb Kit",
    category: "Barber Tools",
    badge: "Salon Kit",
    warranty: "Quality Checked",
    reviews: 29,
    price: 1699,
    discountedPrice: 1199,
    description:
      "Stainless steel barber cutting shears paired with an anti-static carbon cutting comb for clean trimming, beard shaping, and home styling.",
    specs: [
      { label: "Brand / Store", value: "Trimora Traders" },
      { label: "Material", value: "Tempered Stainless Steel Shears + Carbon Comb" },
      { label: "Parcel Policy", value: "Open Parcel Allowed Before Payment" },
      { label: "Delivery", value: "Free Delivery All Over Pakistan (COD)" },
    ],
    imgs: {
      thumbnails: [
        "/images/products/barber-tools-1.svg",
        "/images/products/barber-tools-2.svg",
      ],
      previews: [
        "/images/products/barber-tools-1.svg",
        "/images/products/barber-tools-2.svg",
      ],
    },
  },
];

export default shopData;
