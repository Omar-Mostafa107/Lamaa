/**
 * LAMAA | لَمعة — English Dictionary (Editorial Brand Voice)
 */
window.LAMAA_I18N = window.LAMAA_I18N || {};
window.LAMAA_I18N.en = {
  meta: {
    title: 'LAMAA | لَمعة — Premium Mobile Car Care Experience in Egypt',
    description: 'Exceptional care. Wherever you are. Professional mobile car detailing delivered directly to your doorstep in Egypt.'
  },
  skipToContent: 'Skip to main content',
  currency: 'EGP',
  durationUnit: 'min',
  hoursApprox: 'hrs approx.',
  fromLabel: 'Starting from',
  nav: {
    home: 'Home',
    services: 'Services',
    packages: 'Packages',
    howItWorks: 'How It Works',
    about: 'About',
    contact: 'Contact',
    bookNow: 'Book Now',
    menuOpen: 'Open menu',
    menuClose: 'Close menu'
  },
  hero: {
    eyebrow: 'Mobile Automotive Care Studio — Egypt',
    headline: 'Your car deserves more than a wash.',
    tagline: 'Exceptional care. Wherever you are.',
    copy: 'Professional car detailing delivered directly to your doorstep or workplace — executed with dedicated tools, paint-safe formulas, and quiet precision.',
    primaryCta: 'Book Now',
    secondaryCta: 'Explore Services',
    scrollCue: 'Scroll to explore',
    metaNote: 'Self-contained mobile units — Greater Cairo & Giza',
    captionLeft: 'Atelier-grade mobile detailing',
    captionRight: 'Home • Office • Compound'
  },
  services: {
    eyebrow: 'Our Services',
    title: 'Crafted for Cairo roads and discerning owners',
    lead: 'Each treatment is tailored for Egypt’s sun, fine desert dust, and daily driving — using pH-balanced formulas safe for modern clear coats and natural leather.',
    bookService: 'Book this service',
    priceDisclaimer: 'Note: Listed prices are illustrative sample rates in EGP and can be edited based on vehicle category and condition.',
    items: {
      exterior: {
        name: 'Exterior Detailing',
        desc: 'Multi-stage pH-neutral snow foam wash, safe decontamination, meticulous wheel and glass detailing, and swirl-free microfiber drying.'
      },
      interior: {
        name: 'Interior Deep Cleaning',
        desc: 'Thorough vacuuming, steam-assisted fabric and carpet refresh, vent and console detailing, and residue-free cabin sanitization.'
      },
      paint: {
        name: 'Paint Protection',
        desc: 'Surface preparation, light gloss enhancement, and durable polymer or wax sealant designed to enrich paint depth and ease maintenance.'
      },
      ceramic: {
        name: 'Ceramic Coating',
        desc: 'High-density hydrophobic coating that shields paintwork from dust and UV exposure while delivering a crisp, glass-like reflection.'
      },
      leather: {
        name: 'Interior Leather Care',
        desc: 'Gentle pore cleansing with soft natural-bristle brushes followed by breathable conditioning that restores a supple, factory-matte finish.'
      },
      full: {
        name: 'Full Car Detailing',
        desc: 'Our comprehensive interior and exterior renewal combining deep cabin care, precision exterior detailing, and protective surface finishing.'
      }
    }
  },
  packages: {
    eyebrow: 'Service Packages',
    title: 'Clear tiers tailored to your vehicle',
    lead: 'Select your vehicle category to preview illustrative EGP pricing, compare inclusions side by side, and customize with add-ons in the booking form.',
    vehiclePrompt: 'Select vehicle category for illustrative pricing:',
    popularBadge: 'Most Selected',
    selectedBadge: 'Selected',
    selectBtn: 'Select Package',
    selectedBtn: 'Selected — Continue to Book',
    priceDisclaimer: 'All figures are illustrative, editable sample prices in Egyptian Pounds (EGP).',
    compareTitle: 'Package Comparison',
    compareFeatureCol: 'Included Care',
    vehicles: {
      sedan: { name: 'Sedan / Coupe', note: 'Standard sizing' },
      suv: { name: 'SUV / Crossover', note: 'Extended area (+20%)' },
      luxury: { name: 'Luxury / Large SUV', note: 'Extended care (+35%)' }
    },
    items: {
      essential: {
        tier: 'Tier 01',
        name: 'Essential',
        subtitle: 'Refined routine upkeep delivered right to your driveway or office.',
        features: [
          'Safe pH-neutral exterior wash & microfiber dry',
          'Thorough interior vacuuming',
          'Dashboard and interior panel cleaning',
          'Streak-free exterior & interior glass cleaning'
        ]
      },
      premium: {
        tier: 'Tier 02',
        name: 'Premium',
        subtitle: 'Balanced depth for cabins and wheels that deserve unhurried attention.',
        features: [
          'Everything in Essential',
          'Deep interior cleaning including vents & fabrics',
          'Detailed wheel, barrel, and arch cleaning',
          'Matte-satin interior finishing & UV dressing'
        ]
      },
      signature: {
        tier: 'Tier 03',
        name: 'Signature',
        subtitle: 'Complete visual renewal with gloss refinement and lasting protection.',
        features: [
          'Everything in Premium',
          'Paint detailing & surface decontamination',
          'Premium protective paint sealant',
          'Additional leather & exterior trim finishing treatments'
        ]
      }
    },
    matrix: [
      { label: 'Safe exterior wash & microfiber drying', essential: true, premium: true, signature: true },
      { label: 'Interior vacuum & dashboard cleaning', essential: true, premium: true, signature: true },
      { label: 'Deep interior & air-vent detailing', essential: false, premium: true, signature: true },
      { label: 'Detailed wheel & arch cleaning', essential: false, premium: true, signature: true },
      { label: 'Paint detailing & premium protection', essential: false, premium: false, signature: true },
      { label: 'Additional leather & trim finishing treatments', essential: false, premium: false, signature: true }
    ]
  },
  beforeAfter: {
    eyebrow: 'Before & After',
    title: 'From fine desert dust to quiet mirror depth',
    lead: 'Drag the handle horizontally — or use your keyboard arrows — to inspect the finish before and after a full detailing session.',
    beforeLabel: 'Before',
    afterLabel: 'After',
    sliderAria: 'Before and after car detailing comparison slider',
    notes: [
      {
        title: 'Safe desert-dust removal',
        desc: 'Pre-wash encapsulation lifts fine Cairo dust before any contact wash, helping preserve clear-coat clarity.'
      },
      {
        title: 'Crisp natural reflection',
        desc: 'Plush microfiber drying and protective finishing leave an honest, distortion-free gloss.'
      }
    ]
  },
  howItWorks: {
    eyebrow: 'How It Works',
    title: 'Three quiet steps without leaving your day',
    lead: 'Designed to fit seamlessly around home mornings, compound schedules, or office hours.',
    steps: [
      {
        num: '01',
        title: 'Choose Your Service',
        desc: 'Pick your vehicle category, select a package and optional add-ons, and preview the estimated cost instantly.'
      },
      {
        num: '02',
        title: 'Select Your Location',
        desc: 'Share your address and preferred time window, then send your request via WhatsApp for confirmation.'
      },
      {
        num: '03',
        title: 'Enjoy Your Car’s New Look',
        desc: 'Our equipped mobile unit arrives at your doorstep and completes every detail while you go about your day.'
      }
    ],
    stripTitle: 'Self-contained mobile care unit',
    stripText: 'We arrive with dedicated detailing tools and formulas — all we need is a safe, accessible parking spot.'
  },
  whyLamaa: {
    eyebrow: 'Why LAMAA',
    title: 'Care that respects both your vehicle and your time',
    quote: 'We do not rush automotive care. The real difference lives in the seams, vents, and edges most washes overlook.',
    intro: 'LAMAA was conceived as a calm, dependable alternative to hurried wash bays and waiting rooms — built on transparent standards.',
    pillars: [
      {
        num: '01',
        title: 'Convenience at your doorstep',
        desc: 'We come to your home, compound, or workplace so your schedule stays uninterrupted.'
      },
      {
        num: '02',
        title: 'Professional detailing',
        desc: 'Dedicated tools per surface and gentle formulas chosen for paint, glass, wheels, and natural leather.'
      },
      {
        num: '03',
        title: 'Careful attention to details',
        desc: 'From door jambs and air vents to stitched leather bolsters — nothing is treated as an afterthought.'
      },
      {
        num: '04',
        title: 'Flexible booking',
        desc: 'Pick a time slot that suits you and reschedule easily through direct WhatsApp coordination.'
      },
      {
        num: '05',
        title: 'Transparent service packages',
        desc: 'Know exactly what is included and review your estimated total before confirming your appointment.'
      }
    ]
  },
  booking: {
    eyebrow: 'Booking Request',
    title: 'Reserve your mobile detailing session',
    lead: 'Configure your vehicle, package, and preferred time below, then send your prepared request via WhatsApp to confirm availability.',
    step1: 'Vehicle & Package',
    step2: 'Optional Add-Ons',
    step3: 'Date & Location',
    step4: 'Contact Details',
    vehicleLabel: 'Vehicle Category',
    packageLabel: 'Service Package',
    addonsHint: 'Enhance your session with targeted treatments (optional).',
    addons: {
      leather_care: 'Natural Leather Conditioning',
      engine_bay: 'Safe Engine Bay Detailing',
      glass_sealant: 'Hydrophobic Glass Sealant',
      headlight_restore: 'Headlight Clarity Restoration',
      ceramic_boost: 'Express Ceramic Spray Sealant'
    },
    fields: {
      date: 'Preferred Date',
      time: 'Preferred Time Slot',
      area: 'Service Area',
      address: 'Detailed Address (Compound / Street / Landmark)',
      addressPlaceholder: 'e.g., Palm Hills, Villa 14, near Gate 2',
      name: 'Full Name',
      namePlaceholder: 'Enter your full name',
      phone: 'Mobile Number (Egypt)',
      phonePlaceholder: '010XXXXXXXX',
      carModel: 'Vehicle Make & Model (Optional)',
      carModelPlaceholder: 'e.g., Mercedes C200 - 2023',
      notes: 'Additional Notes (Optional)',
      notesPlaceholder: 'Any vehicle notes or gate access instructions'
    },
    submitBtn: 'Review & Prepare Booking Request',
    summary: {
      title: 'Booking Summary',
      vehicle: 'Vehicle',
      package: 'Package',
      addons: 'Add-ons',
      noAddons: 'None selected',
      dateTime: 'Preferred Slot',
      notSelected: 'Not selected yet',
      location: 'Area',
      duration: 'Estimated Duration',
      totalLabel: 'Estimated Total',
      disclaimer: 'Illustrative editable estimate. Your appointment is only finalized once the LAMAA team confirms availability via WhatsApp.'
    },
    validation: {
      banner: 'Please review the highlighted required fields before continuing.',
      dateRequired: 'Please select a preferred date.',
      datePast: 'Please select today or a future date.',
      timeRequired: 'Please select a preferred time slot.',
      areaRequired: 'Please choose your service area.',
      addressRequired: 'Please enter a detailed address or compound location.',
      nameRequired: 'Please enter your full name (at least 2 characters).',
      phoneRequired: 'Please enter a valid Egyptian mobile number (e.g., 01012345678).'
    },
    confirmation: {
      badge: 'Booking Request Prepared',
      title: 'Your request is ready for WhatsApp confirmation',
      refLabel: 'Temporary Reference:',
      notice: 'Important: This request has not been confirmed by LAMAA yet. Click the WhatsApp button below to send your details directly to our team to finalize your appointment.',
      whatsappBtn: 'Send Request via WhatsApp',
      copyBtn: 'Copy Summary',
      copied: 'Summary copied',
      editBtn: 'Edit Details',
      newBtn: 'Start New Request'
    },
    whatsappTemplate: {
      greeting: 'Hello LAMAA team, I would like to request a mobile car detailing appointment:',
      ref: 'Reference',
      name: 'Name',
      phone: 'Phone',
      vehicle: 'Vehicle Category',
      carModel: 'Vehicle Model',
      pkg: 'Package',
      addons: 'Add-ons',
      date: 'Preferred Date',
      time: 'Preferred Time',
      area: 'Area',
      address: 'Address',
      notes: 'Notes',
      estimate: 'Illustrative Estimate',
      footer: 'Looking forward to your confirmation.'
    }
  },
  testimonials: {
    eyebrow: 'Client Impressions',
    title: 'What the LAMAA experience feels like',
    lead: 'Illustrative sample impressions demonstrating the calm, detail-led service experience we design for.',
    demoBadge: 'Sample / Demo Testimonials — Not verified customer reviews',
    items: [
      {
        quote: 'What stood out most was the calm organization. The team arrived on time and restored both the cabin and paintwork right at our driveway without any rush.',
        author: 'Karim M. — Sample Demo',
        meta: 'Fifth Settlement • Signature Package'
      },
      {
        quote: 'The leather seats came back with a clean, factory-matte finish instead of greasy shine. Effortless when you cannot spare hours at a wash bay.',
        author: 'Nada S. — Sample Demo',
        meta: 'Sheikh Zayed • Premium + Leather Care'
      },
      {
        quote: 'Clear package options and genuine care around wheels, door jambs, and air vents make a noticeable difference over ordinary car washes.',
        author: 'Tarek A. — Sample Demo',
        meta: 'Maadi • Full Car Detailing'
      }
    ]
  },
  faq: {
    eyebrow: 'FAQ',
    title: 'Clear answers before you book',
    lead: 'Everything you need to know about coverage, timing, booking confirmation, and rescheduling.',
    items: [
      {
        q: 'Where is LAMAA currently available?',
        a: 'We primarily serve Greater Cairo and Giza, including New Cairo, Sheikh Zayed, Maadi, Zamalek, Heliopolis, and 6th of October. Select your area in the booking form and our team will confirm coverage via WhatsApp.'
      },
      {
        q: 'How long does a detailing session take?',
        a: 'Sessions typically range from 75 minutes for the Essential package to around 3.5 hours for the Signature package, with additional time for specialized add-ons or ceramic coating.'
      },
      {
        q: 'Which vehicle types are supported?',
        a: 'We service sedans, coupes, crossovers, SUVs, and luxury or performance vehicles, adapting tools and products to each vehicle’s paint finish and interior materials.'
      },
      {
        q: 'How does booking and confirmation work?',
        a: 'Select your vehicle, package, add-ons, and preferred time slot in our booking form, then send the generated summary via WhatsApp. Our team confirms availability and arrival details directly with you.'
      },
      {
        q: 'What payment methods are accepted?',
        a: 'Payment is settled upon completion and inspection of your vehicle via cash or bank transfer / InstaPay, as agreed when confirming your booking.'
      },
      {
        q: 'What is the cancellation or rescheduling policy?',
        a: 'You may reschedule or cancel free of charge via WhatsApp at least 4 hours before your confirmed time window so we can adjust our mobile schedule.'
      }
    ]
  },
  finalCta: {
    eyebrow: 'Ready When You Are',
    headline: 'Ready to give your car a different experience?',
    cta: 'Book Your Experience'
  },
  footer: {
    desc: 'A mobile automotive detailing studio in Egypt — exceptional care, wherever you are.',
    navTitle: 'Navigation',
    contactTitle: 'Contact (Editable Placeholders)',
    socialTitle: 'Social (Editable Placeholders)',
    placeholderNote: 'Note: Contact details and social links are editable placeholders for demo purposes.',
    copyright: '© 2026 LAMAA | لَمعة. All rights reserved.'
  },
  mobileBar: {
    label: 'Doorstep mobile detailing',
    cta: 'Book Now'
  }
};
