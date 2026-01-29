import { Service, Offer } from '../types';

export const SERVICES: Service[] = [
  {
    id: 'hair-cut',
    category: 'Hair',
    nameEn: 'Royal Haircut',
    nameAr: 'قص شعر ملكي',
    descriptionEn: 'Precision cut suited to your face shape.',
    descriptionAr: 'قص دقيق يناسب شكل وجهك.',
    image: 'https://picsum.photos/400/300?random=1'
  },
  {
    id: 'hair-color',
    category: 'Hair',
    nameEn: 'Full Color & Highlights',
    nameAr: 'صبغة وهايلايت',
    descriptionEn: 'Premium brands including L\'Oréal and Kevin Murphy.',
    descriptionAr: 'أفضل الماركات العالمية.',
    image: 'https://picsum.photos/400/300?random=2'
  },
  {
    id: 'bridal-makeup',
    category: 'Bridal',
    nameEn: 'Bridal Makeup Package',
    nameAr: 'بكج العروس الملكي',
    descriptionEn: 'Full glam makeup, lashes, and prep.',
    descriptionAr: 'مكياج كامل، رموش، وتجهيز البشرة.',
    image: 'https://picsum.photos/400/300?random=3'
  },
  {
    id: 'nails-gel',
    category: 'Nails',
    nameEn: 'Gel Extensions',
    nameAr: 'تركيب أظافر جل',
    descriptionEn: 'Durable, shiny, and sculpted to perfection.',
    descriptionAr: 'متينة، لامعة، ومنحوتة بدقة.',
    image: 'https://picsum.photos/400/300?random=4'
  },
  {
    id: 'protein',
    category: 'Hair',
    nameEn: 'Brazilian Protein Treatment',
    nameAr: 'بروتين برازيلي علاجي',
    descriptionEn: 'Silky smooth hair for months.',
    descriptionAr: 'شعر ناعم كالحرير لأشهر.',
    image: 'https://picsum.photos/400/300?random=5'
  }
];

export const OFFERS: Offer[] = [
  {
    id: 'offer-1',
    titleEn: 'Morning Glow',
    titleAr: 'إشراقة الصباح',
    price: '15 JOD',
    descriptionEn: 'Blowdry + Mani/Pedi (Sun-Tue 10am-2pm)',
    descriptionAr: 'سشوار + بديكير ومنيكير (الأحد-الثلاثاء ١٠-٢)'
  },
  {
    id: 'offer-2',
    titleEn: 'Bridal Trial',
    titleAr: 'بروفة العروس',
    price: '30 JOD',
    descriptionEn: 'Try your look before the big day.',
    descriptionAr: 'جربي اللوك قبل اليوم الكبير.'
  }
];