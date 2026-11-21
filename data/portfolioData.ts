export interface PortfolioStat {
  value: string;
  label: string;
  detail: string;
}

export interface StudioCapability {
  id: string;
  title: string;
  description: string;
}

export interface FeaturedPortfolioItem {
  id: string;
  title: string;
  category: string;
  description: string;
  gradient: string;
  links: {
    label: string;
    url: string;
    type: 'app' | 'web';
  }[];
}

export interface AndroidAppItem {
  id: number;
  name: string;
  url: string;
  note?: string;
}

export interface AndroidAppCategory {
  id: string;
  title: string;
  count: number;
  apps: AndroidAppItem[];
}

export interface WebsitePortfolioItem {
  number: number;
  name: string;
  domain: string;
  url: string;
}

export interface WebsitePortfolioCategory {
  id: string;
  title: string;
  count: number;
  websites: WebsitePortfolioItem[];
}

export const PORTFOLIO_PDF_PATH = '/assets/aistudio/Novexa-Solutions-portfolio_3b18f836.pdf';

export const PORTFOLIO_STATS: PortfolioStat[] = [
  {
    value: '100',
    label: 'Websites Delivered',
    detail: 'Across 16 industry verticals worldwide'
  },
  {
    value: '12',
    label: 'Published Android Apps',
    detail: 'Live production builds on Google Play'
  },
  {
    value: '6 yrs',
    label: 'Development Experience',
    detail: 'Serving clients in the UK, USA, Europe & Australia'
  }
];

export const STUDIO_LEAD_NOTE =
  'Ateeq Lateef — Lahore, Pakistan, working with clients in the USA, UK, Europe & Australia';

export const STUDIO_CAPABILITIES: StudioCapability[] = [
  {
    id: 'web-ecommerce',
    title: 'Websites & E-Commerce',
    description:
      '100 websites delivered across fashion, beauty, supplements, fragrances, food, healthcare, corporate, and specialist services.'
  },
  {
    id: 'android-flutter',
    title: 'Android & Flutter Apps',
    description:
      '12 published Android applications on Google Play spanning marketplaces, restaurant ordering, on-demand ecosystems, and offline POS.'
  },
  {
    id: 'end-to-end',
    title: 'Lead-to-Launch Execution',
    description:
      'Full lifecycle delivery covering UI/UX implementation, frontend & mobile engineering, backend integration, and store deployment.'
  },
  {
    id: 'partnerships',
    title: 'Direct & White-Label Delivery',
    description:
      'Partnering directly with ambitious businesses or delivering confidentially as a white-label engineering arm for partner agencies.'
  }
];

export const FEATURED_PORTFOLIO_WORK: FeaturedPortfolioItem[] = [
  {
    id: 'tejarah-world',
    title: 'Tejarah World Marketplace',
    category: 'Marketplace — Android App + Website',
    description:
      'A full marketplace with customer shopping app and web store — our flagship Flutter build, where Ateeq was lead developer.',
    gradient: 'from-blue-600 via-blue-700 to-indigo-800',
    links: [
      {
        label: 'Google Play App',
        url: 'https://play.google.com/store/apps/details?id=zarin.tejarahworld.com.user',
        type: 'app'
      },
      {
        label: 'Visit Website',
        url: 'https://tejarahworld.com',
        type: 'web'
      }
    ]
  },
  {
    id: 'ranchers-cafe',
    title: 'Ranchers Cafe',
    category: 'Food & Restaurants',
    description:
      'Customer ordering app on Google Play backed by the Ranchers Cafe website.',
    gradient: 'from-sky-500 via-blue-600 to-indigo-700',
    links: [
      {
        label: 'Google Play App',
        url: 'https://play.google.com/store/apps/details?id=com.ranchers.customer',
        type: 'app'
      },
      {
        label: 'Visit Website',
        url: 'https://rancherscafe.com',
        type: 'web'
      }
    ]
  },
  {
    id: 'khidmah360',
    title: 'Khidmah360',
    category: 'On-Demand Services',
    description:
      'A matched pair of apps — one for customers booking home services, one for service partners fulfilling them.',
    gradient: 'from-indigo-600 via-blue-700 to-sky-700',
    links: [
      {
        label: 'Customer App',
        url: 'https://play.google.com/store/apps/details?id=khidmah360user.zarin.solutions',
        type: 'app'
      },
      {
        label: 'Partner App',
        url: 'https://play.google.com/store/apps/details?id=khidmah360partner.zarin.solutions',
        type: 'app'
      }
    ]
  },
  {
    id: 'zarin-pos-whatsaichat',
    title: "Zarin POS & What's Ai Chat",
    category: 'Business & AI',
    description:
      'A complete offline point-of-sale system, and an AI-powered CRM that runs customer conversations on WhatsApp.',
    gradient: 'from-cyan-600 via-sky-600 to-blue-700',
    links: [
      {
        label: 'Zarin POS App',
        url: 'https://play.google.com/store/apps/details?id=pos.zarin.solutions',
        type: 'app'
      },
      {
        label: "What's Ai Chat App",
        url: 'https://play.google.com/store/apps/details?id=whatsaichat.com',
        type: 'app'
      }
    ]
  }
];

export const ANDROID_APP_CATEGORIES: AndroidAppCategory[] = [
  {
    id: 'ecommerce-shopping',
    title: 'E-commerce & Shopping Apps',
    count: 4,
    apps: [
      {
        id: 1,
        name: 'Tejarah World Marketplace',
        url: 'https://play.google.com/store/apps/details?id=zarin.tejarahworld.com.user'
      },
      {
        id: 2,
        name: 'Friday Charm',
        url: 'https://play.google.com/store/apps/details?id=com.fridaycharm'
      },
      {
        id: 3,
        name: 'Rehmania Herbs',
        url: 'https://play.google.com/store/apps/details?id=rehmaniaherbs.zarin.solutions'
      },
      {
        id: 4,
        name: 'Sargodha Autos',
        url: 'https://play.google.com/store/apps/details?id=sgdautos.zarin.solutions'
      }
    ]
  },
  {
    id: 'food-restaurant',
    title: 'Food & Restaurant Apps',
    count: 3,
    apps: [
      {
        id: 5,
        name: 'Ranchers Cafe',
        url: 'https://play.google.com/store/apps/details?id=com.ranchers.customer'
      },
      {
        id: 6,
        name: 'Tandoori Restaurant Pakistan',
        url: 'https://play.google.com/store/apps/details?id=com.blink.tandoori'
      },
      {
        id: 7,
        name: 'David Kebab',
        url: 'https://play.google.com/store/apps/details?id=davidkebab.zarin.solutions'
      }
    ]
  },
  {
    id: 'on-demand-services',
    title: 'On-Demand & Home Services Apps',
    count: 2,
    apps: [
      {
        id: 8,
        name: 'Khidmah360 On Demand Services',
        url: 'https://play.google.com/store/apps/details?id=khidmah360user.zarin.solutions'
      },
      {
        id: 9,
        name: 'Khidmah360 Partner',
        url: 'https://play.google.com/store/apps/details?id=khidmah360partner.zarin.solutions'
      }
    ]
  },
  {
    id: 'business-productivity',
    title: 'Business & Productivity Apps',
    count: 2,
    apps: [
      {
        id: 10,
        name: 'Zarin POS – Complete Offline POS',
        url: 'https://play.google.com/store/apps/details?id=pos.zarin.solutions'
      },
      {
        id: 11,
        name: "What's Ai Chat – AI CRM for WhatsApp",
        url: 'https://play.google.com/store/apps/details?id=whatsaichat.com'
      }
    ]
  },
  {
    id: 'delivery-logistics',
    title: 'Delivery & Logistics Apps',
    count: 1,
    apps: [
      {
        id: 12,
        name: 'Hero Deliver Express',
        url: 'https://play.google.com/store/apps/details?id=herodeliver.zarin.solutions'
      }
    ]
  }
];

export const ANDROID_FLUTTER_EXPERTISE: string[] = [
  'Cross-platform Flutter & native Android application architecture',
  'Dual-sided marketplace & on-demand customer/partner ecosystems',
  'Offline-first POS & inventory synchronization',
  'AI & WhatsApp CRM messaging integrations',
  'End-to-end Google Play Console release & compliance management'
];

export const WEBSITE_PORTFOLIO_CATEGORIES: WebsitePortfolioCategory[] = [
  {
    id: 'fashion-clothing',
    title: 'E-commerce Websites: Fashion & Clothing',
    count: 7,
    websites: [
      { number: 1, name: 'Polka Dots', domain: 'www.polkadots.pk', url: 'https://www.polkadots.pk' },
      { number: 2, name: 'Original.pk', domain: 'original.pk', url: 'https://original.pk' },
      { number: 3, name: 'Heer Rang', domain: 'heerrang.pk', url: 'https://heerrang.pk' },
      { number: 4, name: 'Yes Online', domain: 'yesonline.pk', url: 'https://yesonline.pk' },
      { number: 5, name: 'Hang Ten Pakistan', domain: 'hangten.com.pk', url: 'https://hangten.com.pk' },
      { number: 6, name: 'Zaaviay', domain: 'zaaviay.pk', url: 'https://zaaviay.pk' },
      { number: 7, name: 'Jade Online', domain: 'www.jadeonline.pk', url: 'https://www.jadeonline.pk' }
    ]
  },
  {
    id: 'beauty-cosmetics',
    title: 'E-commerce Websites: Beauty & Cosmetics',
    count: 6,
    websites: [
      { number: 8, name: 'Skinbase', domain: 'skinbase.pk', url: 'https://skinbase.pk' },
      { number: 9, name: 'Charisma', domain: 'www.charisma.com.pk', url: 'https://www.charisma.com.pk' },
      { number: 10, name: 'Care Cosmetics', domain: 'carecosmetics.com.pk', url: 'https://carecosmetics.com.pk' },
      { number: 11, name: 'The Beauty World', domain: 'thebeautyworld.com.pk', url: 'https://thebeautyworld.com.pk' },
      { number: 12, name: 'Malak', domain: 'malak.com.pk', url: 'https://malak.com.pk' },
      { number: 13, name: 'Gabrini', domain: 'gabrini.pk', url: 'https://gabrini.pk' }
    ]
  },
  {
    id: 'supplements-wellness',
    title: 'E-commerce Websites: Supplements & Wellness',
    count: 6,
    websites: [
      { number: 14, name: 'Fitzone', domain: 'fitzone.pk', url: 'https://fitzone.pk' },
      { number: 15, name: 'ESN', domain: 'int.esn.com', url: 'https://int.esn.com' },
      { number: 16, name: 'GNC', domain: 'www.gnc.com', url: 'https://www.gnc.com' },
      { number: 17, name: 'Dymatize', domain: 'dymatize.com', url: 'https://dymatize.com' },
      { number: 18, name: 'Healthorry', domain: 'healthorry.com', url: 'https://healthorry.com' },
      { number: 19, name: 'NB Care', domain: 'nbcare.store', url: 'https://nbcare.store' }
    ]
  },
  {
    id: 'perfumes-fragrances',
    title: 'E-commerce Websites: Perfumes & Fragrances',
    count: 7,
    websites: [
      { number: 20, name: 'Lattafa Pakistan', domain: 'lattafapakistan.com', url: 'https://lattafapakistan.com' },
      { number: 21, name: 'Swiss Arabian', domain: 'swissarabian.com', url: 'https://swissarabian.com' },
      { number: 22, name: 'Friday Charm', domain: 'www.fridaycharm.com', url: 'https://www.fridaycharm.com' },
      { number: 23, name: 'Perfume Dubai', domain: 'perfumedubai.com', url: 'https://perfumedubai.com' },
      { number: 24, name: 'Al Jazeera Perfumes', domain: 'uae.aljazeeraperfumes.com/en', url: 'https://uae.aljazeeraperfumes.com/en' },
      { number: 25, name: 'Fragrant Counter', domain: 'www.fragrantcounter.shop', url: 'https://www.fragrantcounter.shop' },
      { number: 26, name: 'Veil & Vapor', domain: 'veilandvapor.com', url: 'https://veilandvapor.com' }
    ]
  },
  {
    id: 'general-ecommerce',
    title: 'E-commerce Websites: General E-commerce',
    count: 16,
    websites: [
      { number: 27, name: 'P448', domain: 'p448.com', url: 'https://p448.com' },
      { number: 28, name: 'Power Sheds', domain: 'www.powersheds.com', url: 'https://www.powersheds.com' },
      { number: 29, name: 'Well & Well', domain: 'www.wellandwell.fr', url: 'https://www.wellandwell.fr' },
      { number: 30, name: 'Fleishigs', domain: 'fleishigs.com', url: 'https://fleishigs.com' },
      { number: 31, name: 'Paper & Tea', domain: 'www.paperandtea.com', url: 'https://www.paperandtea.com' },
      { number: 32, name: 'Patiala Diamonds', domain: 'www.patialadiamonds.com', url: 'https://www.patialadiamonds.com' },
      { number: 33, name: 'Jewelex Jewelry', domain: 'jewelexjewelry.com', url: 'https://jewelexjewelry.com' },
      { number: 34, name: 'Ocio', domain: 'ocio.pk', url: 'https://ocio.pk' },
      { number: 35, name: 'Tejarah World', domain: 'tejarahworld.com', url: 'https://tejarahworld.com' },
      { number: 36, name: 'Sargodha Autos', domain: 'sargodhaautos.com', url: 'https://sargodhaautos.com' },
      { number: 37, name: 'MR DIY', domain: 'mrdiy.pk', url: 'https://mrdiy.pk' },
      { number: 38, name: 'Bacha Store', domain: 'bachastore.com', url: 'https://bachastore.com' },
      { number: 39, name: 'Market Mix Mart', domain: 'marketmixmart.com', url: 'https://marketmixmart.com' },
      { number: 40, name: 'AD Collection Worldwide', domain: 'adcollectionworldwide.com', url: 'https://adcollectionworldwide.com' },
      { number: 41, name: 'Premium Bag', domain: 'www.premiumbag.store', url: 'https://www.premiumbag.store' },
      { number: 42, name: 'Coffee Day Shop', domain: 'coffeedayshop.com', url: 'https://coffeedayshop.com' }
    ]
  },
  {
    id: 'restaurant-food',
    title: 'Restaurant & Food Websites',
    count: 6,
    websites: [
      { number: 43, name: 'Dawn BBQ Restaurant', domain: 'dawnbbqrestaurant.com', url: 'https://dawnbbqrestaurant.com' },
      { number: 44, name: 'Tandoori Restaurants', domain: 'tandoorirestaurants.pk', url: 'https://tandoorirestaurants.pk' },
      { number: 45, name: 'Ranchers Cafe', domain: 'rancherscafe.com', url: 'https://rancherscafe.com' },
      { number: 46, name: 'Emamabadi Barfi', domain: 'emanabadibarfi.com', url: 'https://emanabadibarfi.com' },
      { number: 47, name: 'Dar Al Mahi', domain: 'dar-almahi.com', url: 'https://dar-almahi.com' },
      { number: 48, name: 'Coffee Day Shop', domain: 'coffeedayshop.com', url: 'https://coffeedayshop.com' }
    ]
  },
  {
    id: 'corporate-business',
    title: 'Corporate & Business Websites',
    count: 10,
    websites: [
      { number: 49, name: 'Chief', domain: 'www.chief.com.pk', url: 'https://www.chief.com.pk' },
      { number: 50, name: 'Xanders', domain: 'xanders.pk', url: 'https://xanders.pk' },
      { number: 51, name: 'Old Mill Textiles', domain: 'oldmilltextiles.com', url: 'https://oldmilltextiles.com' },
      { number: 52, name: 'Suetzco', domain: 'suetzco.com', url: 'https://suetzco.com' },
      { number: 53, name: 'Gulf Trading UAE', domain: 'gulftrading-uae.com', url: 'https://gulftrading-uae.com' },
      { number: 54, name: 'Vertex Power Solution', domain: 'vertexpowersolution.com', url: 'https://vertexpowersolution.com' },
      { number: 55, name: 'Dativo PK', domain: 'dativopk.com', url: 'https://dativopk.com' },
      { number: 56, name: 'Bashir United Technologies', domain: 'bashirunitedtechnologies.com', url: 'https://bashirunitedtechnologies.com' },
      { number: 57, name: 'Skylinks SPC', domain: 'skylinksspc.com', url: 'https://skylinksspc.com' },
      { number: 58, name: 'Accounting Lodge', domain: 'accountinglodge.com', url: 'https://accountinglodge.com' }
    ]
  },
  {
    id: 'technology-digital',
    title: 'Technology & Digital Services',
    count: 7,
    websites: [
      { number: 59, name: 'Zarin Solutions', domain: 'zarin.solutions', url: 'https://zarin.solutions' },
      { number: 60, name: 'United Web Studios', domain: 'unitedwebstudios.com', url: 'https://unitedwebstudios.com' },
      { number: 61, name: 'Haris Web Studio', domain: 'hariswebstudio.com', url: 'https://hariswebstudio.com' },
      { number: 62, name: 'Safal Tech Solution', domain: 'www.safaltechsolution.com', url: 'https://www.safaltechsolution.com' },
      { number: 63, name: 'Klicksy Digitizing', domain: 'klicksydigitizing.com', url: 'https://klicksydigitizing.com' },
      { number: 64, name: 'Forex Premium Bots', domain: 'forexpremiumbots.com', url: 'https://forexpremiumbots.com' },
      { number: 65, name: 'CBNC Corporation', domain: 'cbnccorpation.com', url: 'https://cbnccorpation.com' }
    ]
  },
  {
    id: 'healthcare-medical',
    title: 'Healthcare & Medical Websites',
    count: 3,
    websites: [
      { number: 66, name: 'FOY Dental Care', domain: 'www.foydentalcare.site', url: 'https://www.foydentalcare.site' },
      { number: 67, name: 'Peaceway Rehabilitation Center', domain: 'peacewayrehabilitationcenter.com', url: 'https://peacewayrehabilitationcenter.com' },
      { number: 68, name: 'IQRA Mental Health', domain: 'iqramentalhealth.com', url: 'https://iqramentalhealth.com' }
    ]
  },
  {
    id: 'hotel-travel-hospitality',
    title: 'Hotel, Travel & Hospitality',
    count: 3,
    websites: [
      { number: 69, name: 'Hotel Faran', domain: 'www.hotelfaranpk.online', url: 'https://www.hotelfaranpk.online' },
      { number: 70, name: 'Mahod & Camp', domain: 'www.mahodandcamp.online', url: 'https://www.mahodandcamp.online' },
      { number: 71, name: 'Ahsan Naz Group Tickets', domain: 'ahsannazgroupstickets.com', url: 'https://ahsannazgroupstickets.com' }
    ]
  },
  {
    id: 'home-professional-services',
    title: 'Home & Professional Services',
    count: 8,
    websites: [
      { number: 72, name: 'Remodeling.ae', domain: 'remodeling.ae', url: 'https://remodeling.ae' },
      { number: 73, name: 'Wallmend', domain: 'wallmend.com', url: 'https://wallmend.com' },
      { number: 74, name: 'HAU Services', domain: 'hauservices.com', url: 'https://hauservices.com' },
      { number: 75, name: 'Anfa Towing', domain: 'anfatowing.site', url: 'https://anfatowing.site' },
      { number: 76, name: 'Home Guard Security', domain: 'homeguardsecurity.uk', url: 'https://homeguardsecurity.uk' },
      { number: 77, name: 'Alka Fire', domain: 'alkafire.com', url: 'https://alkafire.com' },
      { number: 78, name: 'Maid My Day Cleaning', domain: 'www.maidmydaycleaning.site', url: 'https://www.maidmydaycleaning.site' },
      { number: 79, name: '34 Organic Cleaner', domain: 'www.34organiccleaner.online', url: 'https://www.34organiccleaner.online' }
    ]
  },
  {
    id: 'welfare-nonprofit',
    title: 'Welfare & Non-Profit',
    count: 3,
    websites: [
      { number: 80, name: 'Saving Lives Welfare', domain: 'savingliveswelfare.org', url: 'https://savingliveswelfare.org' },
      { number: 81, name: 'JFHW Welfare Foundation', domain: 'jfhwelfarefoundation.org', url: 'https://jfhwelfarefoundation.org' },
      { number: 82, name: 'Revive Revival of Change', domain: 'reviverevivalofchange.com', url: 'https://reviverevivalofchange.com' }
    ]
  },
  {
    id: 'creative-lifestyle',
    title: 'Creative & Lifestyle',
    count: 4,
    websites: [
      { number: 83, name: "Asia's Collection", domain: 'asiascollection.com', url: 'https://asiascollection.com' },
      { number: 84, name: 'Azamora by AF', domain: 'azamorabyaf.com', url: 'https://azamorabyaf.com' },
      { number: 85, name: 'Hijab by FH', domain: 'hijabbyfh.com', url: 'https://hijabbyfh.com' },
      { number: 86, name: 'Hadia Paint Studio', domain: 'hadiapaintstudio.com', url: 'https://hadiapaintstudio.com' }
    ]
  },
  {
    id: 'sports-fitness',
    title: 'Sports & Fitness',
    count: 3,
    websites: [
      { number: 87, name: 'NA Fitness', domain: 'nafitness.pk', url: 'https://nafitness.pk' },
      { number: 88, name: 'Velzo Sports', domain: 'velzosports.com', url: 'https://velzosports.com' },
      { number: 89, name: 'Callaway Golf', domain: 'www.callawaygolf.com', url: 'https://www.callawaygolf.com' }
    ]
  },
  {
    id: 'education-professional',
    title: 'Education & Professional Services',
    count: 4,
    websites: [
      { number: 90, name: 'Tutor Tide HK', domain: 'tutortidehk.com', url: 'https://tutortidehk.com' },
      { number: 91, name: 'Abacus Consulting', domain: 'www.abacusconsulting.online', url: 'https://www.abacusconsulting.online' },
      { number: 92, name: 'Rubio Law Firm', domain: 'www.rubiolawfirm.site', url: 'https://www.rubiolawfirm.site' },
      { number: 93, name: 'Busy.pk', domain: 'busy.pk', url: 'https://busy.pk' }
    ]
  },
  {
    id: 'other-projects',
    title: 'Other Projects',
    count: 7,
    websites: [
      { number: 94, name: 'JYXcel', domain: 'jyxcel.com', url: 'https://jyxcel.com' },
      { number: 95, name: 'RCM Crest', domain: 'rcmcrest.com', url: 'https://rcmcrest.com' },
      { number: 96, name: 'Ainua Essence', domain: 'ainuaessence.com', url: 'https://ainuaessence.com' },
      { number: 97, name: 'Le Basse Khass', domain: 'lebassekhass.com', url: 'https://lebassekhass.com' },
      { number: 98, name: 'Nashar News', domain: 'nasharnews.com', url: 'https://nasharnews.com' },
      { number: 99, name: 'Dastakdo', domain: 'dastakdo.com', url: 'https://dastakdo.com' },
      { number: 100, name: 'Zynveros', domain: 'zynveros.com', url: 'https://zynveros.com' }
    ]
  }
];

export const PORTFOLIO_DISCLAIMER =
  'Disclaimer: All websites and mobile applications showcased in this portfolio are the intellectual property of their respective owners and clients. Projects reflect development, design, and engineering contributions delivered directly or in partnership. Note: Sargodha Autos appears under both web and mobile app deliverables while counted once within the 12 published Android applications total.';
