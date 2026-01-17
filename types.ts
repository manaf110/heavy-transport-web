
export interface LocaleContent {
  name: string;
  tagline: string;
  description: string;
  features: string[];
  specs: { label: string; value: string }[];
  whatsappMessage: string;
  ui: {
    orderNow: string;
    contact: string;
    brochure: string;
    specsTitle: string;
    reviews: string;
    limited: string;
  }
}

export interface ProductDetails {
  id: string;
  price: string;
  imageUrl: string;
  whatsappNumber: string;
  localized: {
    en: LocaleContent;
    ur: LocaleContent;
    ar: LocaleContent;
  };
}
