export type ProductSpec = {
  label: string;
  value: string;
};

export type Product = {
  title: string;
  reviews: number;
  price: number;
  discountedPrice: number;
  id: number;
  category?: string;
  badge?: string;
  warranty?: string;
  description?: string;
  specs?: ProductSpec[];
  imgs?: {
    thumbnails: string[];
    previews: string[];
  };
};
