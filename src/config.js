/**
 * LAMAA | لَمعة — Editable Business & Pricing Configuration
 * All prices are illustrative sample rates in EGP and easily editable.
 * Contact details and WhatsApp number are editable placeholders ready for production.
 */
window.LAMAA_CONFIG = {
  brand: {
    nameEn: 'LAMAA',
    nameAr: 'لَمعة',
    year: 2026
  },
  contact: {
    // Editable business WhatsApp number (international format without +)
    whatsappNumber: '201000000000',
    phoneDisplay: '+20 100 000 0000',
    email: 'concierge@lamaa-example.eg',
    hoursAr: 'يومياً: 9:00 صباحاً – 8:00 مساءً',
    hoursEn: 'Daily: 9:00 AM – 8:00 PM',
    social: {
      instagram: 'https://instagram.com/lamaa.care.example',
      facebook: 'https://facebook.com/lamaa.care.example',
      tiktok: 'https://tiktok.com/@lamaa.care.example'
    }
  },
  // Ready for future backend API integration (keep null for frontend + WhatsApp handoff)
  api: {
    bookingEndpoint: null
  },
  vehicles: [
    { id: 'sedan', multiplier: 1.0 },
    { id: 'suv', multiplier: 1.2 },
    { id: 'luxury', multiplier: 1.35 }
  ],
  packages: [
    {
      id: 'essential',
      basePrice: 850,
      durationMins: 75,
      featured: false
    },
    {
      id: 'premium',
      basePrice: 1650,
      durationMins: 135,
      featured: true
    },
    {
      id: 'signature',
      basePrice: 2950,
      durationMins: 210,
      featured: false
    }
  ],
  services: [
    {
      id: 'exterior',
      startingPrice: 950,
      durationMins: 90,
      image: 'assets/service-exterior.jpg',
      mappedPackage: 'essential',
      mappedAddon: null,
      featured: true
    },
    {
      id: 'interior',
      startingPrice: 1250,
      durationMins: 120,
      image: 'assets/service-interior.jpg',
      mappedPackage: 'premium',
      mappedAddon: null,
      featured: false
    },
    {
      id: 'paint',
      startingPrice: 2400,
      durationMins: 180,
      image: 'assets/service-paint.jpg',
      mappedPackage: 'signature',
      mappedAddon: null,
      featured: false
    },
    {
      id: 'ceramic',
      startingPrice: 7500,
      durationMins: 270,
      image: 'assets/service-ceramic.jpg',
      mappedPackage: 'signature',
      mappedAddon: 'ceramic_boost',
      featured: false
    },
    {
      id: 'leather',
      startingPrice: 1100,
      durationMins: 90,
      image: 'assets/service-leather.jpg',
      mappedPackage: 'premium',
      mappedAddon: 'leather_care',
      featured: false
    },
    {
      id: 'full',
      startingPrice: 2950,
      durationMins: 210,
      image: 'assets/service-full.jpg',
      mappedPackage: 'signature',
      mappedAddon: null,
      featured: false
    }
  ],
  addons: [
    { id: 'leather_care', price: 450, durationMins: 35 },
    { id: 'engine_bay', price: 350, durationMins: 30 },
    { id: 'glass_sealant', price: 300, durationMins: 25 },
    { id: 'headlight_restore', price: 400, durationMins: 40 },
    { id: 'ceramic_boost', price: 950, durationMins: 50 }
  ],
  timeSlots: [
    { id: '09:00', labelEn: '09:00 AM', labelAr: '09:00 صباحاً' },
    { id: '11:30', labelEn: '11:30 AM', labelAr: '11:30 صباحاً' },
    { id: '14:00', labelEn: '02:00 PM', labelAr: '02:00 ظهراً' },
    { id: '16:30', labelEn: '04:30 PM', labelAr: '04:30 عصراً' }
  ],
  areas: [
    { id: 'new_cairo', ar: 'القاهرة الجديدة / التجمع', en: 'New Cairo / Fifth Settlement' },
    { id: 'sheikh_zayed', ar: 'الشيخ زايد', en: 'Sheikh Zayed' },
    { id: 'maadi', ar: 'المعادي', en: 'Maadi' },
    { id: 'zamalek', ar: 'الزمالك / جاردن سيتي', en: 'Zamalek / Garden City' },
    { id: 'october', ar: '6 أكتوبر', en: '6th of October' },
    { id: 'heliopolis', ar: 'مصر الجديدة / مدينة نصر', en: 'Heliopolis / Nasr City' },
    { id: 'other', ar: 'منطقة أخرى (تُحدد في العنوان)', en: 'Other area (specify in address)' }
  ],
  images: {
    hero: 'assets/hero.jpg',
    before: 'assets/before.jpg',
    after: 'assets/after.jpg'
  }
};
