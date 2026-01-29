export type Language = 'en' | 'ar';

export interface Service {
  id: string;
  category: string;
  nameEn: string;
  nameAr: string;
  priceStart?: string;
  descriptionEn?: string;
  descriptionAr?: string;
  image?: string;
}

export interface Offer {
  id: string;
  titleEn: string;
  titleAr: string;
  price: string;
  descriptionEn: string;
  descriptionAr: string;
}

export interface BusinessInfo {
  nameEn: string;
  nameAr: string;
  phone1: string;
  phone2: string;
  addressEn: string;
  addressAr: string;
  locationLink: string;
  socials: {
    instagram: string;
    facebook: string;
    tiktok: string;
    snapchat: string;
    messenger: string;
  };
}

export enum AIModule {
  MAKEUP = 'Makeup',
  NAILS = 'Nails',
  HAIRSTYLE = 'Hairstyle',
  HAIRCOLOR = 'HairColor',
  LASHES = 'Lashes',
  BRIDAL = 'Bridal',
  SKIN = 'Skin',
  LOOKBOOK = 'Lookbook',
}
