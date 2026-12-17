export interface PortfolioStat {
  value: string;
  label: string;
}

export interface DeliveredAppItem {
  id: number;
  name: string;
  category: string;
  playStoreUrl: string;
}

export interface WebsiteCategoryGroup {
  id: string;
  title: string;
  projects: {
    name: string;
    url?: string;
  }[];
}

export interface MarketReferenceApp {
  name: string;
  category: string;
  downloads: string;
  playStoreUrl: string;
}

export const PORTFOLIO_STATS: PortfolioStat[] = [
  {
    value: '90+',
    label: 'Android Apps Published'
  },
  {
    value: '110+',
    label: 'Websites Delivered'
  },
  {
    value: '6+ Years',
    label: 'Experience'
  }
];

// Section A — Delivered Client Apps (12 featured)
export const DELIVERED_CLIENT_APPS: DeliveredAppItem[] = [
  {
    id: 1,
    name: 'Tejarah World Marketplace',
    category: 'E-commerce & Shopping',
    playStoreUrl: 'https://play.google.com/store/apps/details?id=zarin.tejarahworld.com.user'
  },
  {
    id: 2,
    name: 'Friday Charm',
    category: 'E-commerce & Shopping',
    playStoreUrl: 'https://play.google.com/store/apps/details?id=com.fridaycharm'
  },
  {
    id: 3,
    name: 'Rehmania Herbs',
    category: 'E-commerce & Shopping',
    playStoreUrl: 'https://play.google.com/store/apps/details?id=rehmaniaherbs.zarin.solutions'
  },
  {
    id: 4,
    name: 'Sargodha Autos',
    category: 'E-commerce & Shopping',
    playStoreUrl: 'https://play.google.com/store/apps/details?id=sgdautos.zarin.solutions'
  },
  {
    id: 5,
    name: 'Ranchers Cafe',
    category: 'Food & Restaurant',
    playStoreUrl: 'https://play.google.com/store/apps/details?id=com.ranchers.customer'
  },
  {
    id: 6,
    name: 'Tandoori Restaurant Pakistan',
    category: 'Food & Restaurant',
    playStoreUrl: 'https://play.google.com/store/apps/details?id=com.blink.tandoori'
  },
  {
    id: 7,
    name: 'David Kebab',
    category: 'Food & Restaurant',
    playStoreUrl: 'https://play.google.com/store/apps/details?id=davidkebab.zarin.solutions'
  },
  {
    id: 8,
    name: 'Khidmah360 User App',
    category: 'On-demand & Home Services',
    playStoreUrl: 'https://play.google.com/store/apps/details?id=khidmah360user.zarin.solutions'
  },
  {
    id: 9,
    name: 'Khidmah360 Partner',
    category: 'On-demand & Home Services',
    playStoreUrl: 'https://play.google.com/store/apps/details?id=khidmah360partner.zarin.solutions'
  },
  {
    id: 10,
    name: 'Zarin POS – Complete Offline POS',
    category: 'Business & Productivity',
    playStoreUrl: 'https://play.google.com/store/apps/details?id=pos.zarin.solutions'
  },
  {
    id: 11,
    name: "What's Ai Chat – AI CRM for WhatsApp",
    category: 'Business & Productivity',
    playStoreUrl: 'https://play.google.com/store/apps/details?id=whatsaichat.com'
  },
  {
    id: 12,
    name: 'Hero Deliver Express',
    category: 'Delivery & Logistics',
    playStoreUrl: 'https://play.google.com/store/apps/details?id=herodeliver.zarin.solutions'
  }
];

// Section B — Websites Delivered (110+)
// Only Hussain Leather Sports has an external link; all others are names only.
export const WEBSITE_CATEGORY_GROUPS: WebsiteCategoryGroup[] = [
  {
    id: 'recent-work',
    title: 'Recent Work',
    projects: [
      {
        name: 'Hussain Leather Sports',
        url: 'https://hussainleathersports.com'
      }
    ]
  },
  {
    id: 'fashion-clothing',
    title: 'E-commerce (Fashion & Clothing)',
    projects: [
      { name: 'Polka Dots' },
      { name: 'Original.pk' },
      { name: 'Heer Rang' },
      { name: 'Yes Online' },
      { name: 'Hang Ten Pakistan' },
      { name: 'Zaaviay' },
      { name: 'Jade Online' }
    ]
  },
  {
    id: 'beauty-cosmetics',
    title: 'Beauty & Cosmetics',
    projects: [
      { name: 'Skinbase' },
      { name: 'Charisma' },
      { name: 'Care Cosmetics' },
      { name: 'The Beauty World' },
      { name: 'Malak' },
      { name: 'Gabrini' }
    ]
  },
  {
    id: 'supplements-wellness',
    title: 'Supplements & Wellness',
    projects: [
      { name: 'Fitzone' },
      { name: 'ESN' },
      { name: 'GNC' },
      { name: 'Dymatize' },
      { name: 'Healthorry' },
      { name: 'NB Care' }
    ]
  },
  {
    id: 'perfumes-fragrances',
    title: 'Perfumes & Fragrances',
    projects: [
      { name: 'Lattafa Pakistan' },
      { name: 'Swiss Arabian' },
      { name: 'Friday Charm' },
      { name: 'Perfume Dubai' },
      { name: 'Al Jazeera Perfumes' },
      { name: 'Fragrant Counter' },
      { name: 'Veil & Vapor' }
    ]
  },
  {
    id: 'general-ecommerce',
    title: 'General E-commerce',
    projects: [
      { name: 'P448' },
      { name: 'Power Sheds' },
      { name: 'Well & Well' },
      { name: 'Fleishigs' },
      { name: 'Paper & Tea' },
      { name: 'Patiala Diamonds' },
      { name: 'Jewelex Jewelry' },
      { name: 'Ocio' },
      { name: 'Tejarah World' },
      { name: 'Sargodha Autos' },
      { name: 'MR DIY' },
      { name: 'Bacha Store' },
      { name: 'Market Mix Mart' },
      { name: 'AD Collection Worldwide' },
      { name: 'Premium Bag' },
      { name: 'Coffee Day Shop' }
    ]
  },
  {
    id: 'restaurants-food',
    title: 'Restaurants & Food',
    projects: [
      { name: 'Dawn BBQ Restaurant' },
      { name: 'Tandoori Restaurants' },
      { name: 'Ranchers Cafe' },
      { name: 'Emamabadi Barfi' },
      { name: 'Dar Al Mahi' }
    ]
  },
  {
    id: 'corporate-business',
    title: 'Corporate & Business',
    projects: [
      { name: 'Chief' },
      { name: 'Xanders' },
      { name: 'Old Mill Textiles' },
      { name: 'Suetzco' },
      { name: 'Gulf Trading UAE' },
      { name: 'Vertex Power Solution' },
      { name: 'Dativo PK' },
      { name: 'Bashir United Technologies' },
      { name: 'Skylinks SPC' },
      { name: 'Accounting Lodge' }
    ]
  },
  {
    id: 'technology-digital',
    title: 'Technology & Digital Services',
    projects: [
      { name: 'Zarin Solutions' },
      { name: 'United Web Studios' },
      { name: 'Haris Web Studio' },
      { name: 'Safal Tech Solution' },
      { name: 'Klicksy Digitizing' },
      { name: 'Forex Premium Bots' },
      { name: 'CBNC Corporation' }
    ]
  },
  {
    id: 'healthcare',
    title: 'Healthcare',
    projects: [
      { name: 'FOY Dental Care' },
      { name: 'Peaceway Rehabilitation Center' },
      { name: 'IQRA Mental Health' }
    ]
  },
  {
    id: 'hotel-travel-hospitality',
    title: 'Hotel, Travel & Hospitality',
    projects: [
      { name: 'Hotel Faran' },
      { name: 'Mahod & Camp' },
      { name: 'Ahsan Naz Group Tickets' }
    ]
  },
  {
    id: 'home-professional-services',
    title: 'Home & Professional Services',
    projects: [
      { name: 'Remodeling.ae' },
      { name: 'Wallmend' },
      { name: 'HAU Services' },
      { name: 'Anfa Towing' },
      { name: 'Home Guard Security' },
      { name: 'Alka Fire' },
      { name: 'Maid My Day Cleaning' },
      { name: '34 Organic Cleaner' }
    ]
  },
  {
    id: 'welfare-non-profit',
    title: 'Welfare & Non-profit',
    projects: [
      { name: 'Saving Lives Welfare' },
      { name: 'JFHW Welfare Foundation' },
      { name: 'Revive Revival of Change' }
    ]
  },
  {
    id: 'creative-lifestyle',
    title: 'Creative & Lifestyle',
    projects: [
      { name: "Asia's Collection" },
      { name: 'Azamora by AF' },
      { name: 'Hijab by FH' },
      { name: 'Hadia Paint Studio' }
    ]
  },
  {
    id: 'sports-fitness',
    title: 'Sports & Fitness',
    projects: [
      { name: 'NA Fitness' },
      { name: 'Velzo Sports' },
      { name: 'Callaway Golf' }
    ]
  },
  {
    id: 'education-professional',
    title: 'Education & Professional Services',
    projects: [
      { name: 'Tutor Tide HK' },
      { name: 'Abacus Consulting' },
      { name: 'Rubio Law Firm' },
      { name: 'Busy.pk' }
    ]
  },
  {
    id: 'other',
    title: 'Other',
    projects: [
      { name: 'JYXcel' },
      { name: 'RCM Crest' },
      { name: 'Ainua Essence' },
      { name: 'Le Basse Khass' },
      { name: 'Nashar News' },
      { name: 'Dastakdo' },
      { name: 'Zynveros' }
    ]
  }
];

export const MARKET_REFERENCE_CATEGORIES: string[] = [
  'Restaurant Management & POS',
  'Pakistani Restaurant Ordering Apps',
  'Food Ordering & Delivery',
  'Grocery Delivery & Mini Mart',
  'E-commerce Stores & Online Shops',
  'Boutique & Fashion Shopping',
  'Health & Pharmacy',
  'Local Business & Services'
];

// Section C — Market Reference Apps (Exactly 47 items — NOT Novexa Solutions' work)
export const MARKET_REFERENCE_APPS: MarketReferenceApp[] = [
  // 1. Restaurant Management & POS (5)
  {
    name: 'Splendid Accounts',
    category: 'Restaurant Management & POS',
    downloads: '10K+',
    playStoreUrl: 'https://play.google.com/store/apps/details?id=com.isplendid.invoicing'
  },
  {
    name: 'Foodnerd – Food Delivery App',
    category: 'Restaurant Management & POS',
    downloads: '5K+',
    playStoreUrl: 'https://play.google.com/store/apps/details?id=com.menumonkey.app'
  },
  {
    name: 'Hisaab – Digital Credit Ledger',
    category: 'Restaurant Management & POS',
    downloads: '50K+',
    playStoreUrl: 'https://play.google.com/store/apps/details?id=com.app.retailohisaab'
  },
  {
    name: 'ePOSmatic-POS',
    category: 'Restaurant Management & POS',
    downloads: '1K+',
    playStoreUrl: 'https://play.google.com/store/apps/details?id=com.eposmatic.pointofsale'
  },
  {
    name: 'Oscar POS – POS Software',
    category: 'Restaurant Management & POS',
    downloads: '1K+',
    playStoreUrl: 'https://play.google.com/store/apps/details?id=com.oscarmobile'
  },

  // 2. Pakistani Restaurant Ordering Apps (4)
  {
    name: 'Dastak Xpress-Food App',
    category: 'Pakistani Restaurant Ordering Apps',
    downloads: '100K+',
    playStoreUrl: 'https://play.google.com/store/apps/details?id=com.dastak'
  },
  {
    name: 'Mehman Nawaz: Share Free Food',
    category: 'Pakistani Restaurant Ordering Apps',
    downloads: '50K+',
    playStoreUrl: 'https://play.google.com/store/apps/details?id=com.mehmannawaz'
  },
  {
    name: 'FoodPapa Restaurant',
    category: 'Pakistani Restaurant Ordering Apps',
    downloads: '10K+',
    playStoreUrl: 'https://play.google.com/store/apps/details?id=com.foodpaparestaurant.app'
  },
  {
    name: 'Yum Foody',
    category: 'Pakistani Restaurant Ordering Apps',
    downloads: '10K+',
    playStoreUrl: 'https://play.google.com/store/apps/details?id=pk.com.yumfoody.customer'
  },

  // 3. Food Ordering & Delivery (3)
  {
    name: 'FoRun: Ride, Food & Gifts',
    category: 'Food Ordering & Delivery',
    downloads: '100K+',
    playStoreUrl: 'https://play.google.com/store/apps/details?id=com.whetcloud.forunpoint.user'
  },
  {
    name: 'Foran Delivery: Grocery & Food',
    category: 'Food Ordering & Delivery',
    downloads: '1K+',
    playStoreUrl: 'https://play.google.com/store/apps/details?id=com.foranuser.userapp'
  },
  {
    name: 'KhasApp-Grocery & Food Fun',
    category: 'Food Ordering & Delivery',
    downloads: '10K+',
    playStoreUrl: 'https://play.google.com/store/apps/details?id=com.khas.app'
  },

  // 4. Grocery Delivery & Mini Mart (8)
  {
    name: 'Shopeedo Eats – Food & Grocery',
    category: 'Grocery Delivery & Mini Mart',
    downloads: '1K+',
    playStoreUrl: 'https://play.google.com/store/apps/details?id=com.shopeedo.customer'
  },
  {
    name: 'Farm to Home: Online Groceries',
    category: 'Grocery Delivery & Mini Mart',
    downloads: '50K+',
    playStoreUrl: 'https://play.google.com/store/apps/details?id=com.switchsolutions.farmtohome'
  },
  {
    name: 'Quality Kiryana Store',
    category: 'Grocery Delivery & Mini Mart',
    downloads: '1K+',
    playStoreUrl: 'https://play.google.com/store/apps/details?id=pk.qualitystore.app'
  },
  {
    name: 'DealMart – Grocery App',
    category: 'Grocery Delivery & Mini Mart',
    downloads: '5K+',
    playStoreUrl: 'https://play.google.com/store/apps/details?id=jadoontechnologies.dealmart'
  },
  {
    name: 'Darewro',
    category: 'Grocery Delivery & Mini Mart',
    downloads: '10K+',
    playStoreUrl: 'https://play.google.com/store/apps/details?id=com.darewro.customer'
  },
  {
    name: 'FaceKart-Food & Services',
    category: 'Grocery Delivery & Mini Mart',
    downloads: '10K+',
    playStoreUrl: 'https://play.google.com/store/apps/details?id=com.facekart.app'
  },
  {
    name: 'TamamGo',
    category: 'Grocery Delivery & Mini Mart',
    downloads: '10K+',
    playStoreUrl: 'https://play.google.com/store/apps/details?id=com.aamexpress.fooddelivery'
  },
  {
    name: 'NayaBazar: Grocery Delivery',
    category: 'Grocery Delivery & Mini Mart',
    downloads: '10K+',
    playStoreUrl: 'https://play.google.com/store/apps/details?id=com.nightcoders.nayabazar'
  },

  // 5. E-commerce Stores & Online Shops (6)
  {
    name: 'ShoppersPk Pakistan Shopping',
    category: 'E-commerce Stores & Online Shops',
    downloads: '10K+',
    playStoreUrl: 'https://play.google.com/store/apps/details?id=com.shopperspk.webit'
  },
  {
    name: 'Gufhtugu-Urdu Books Library',
    category: 'E-commerce Stores & Online Shops',
    downloads: '100K+',
    playStoreUrl: 'https://play.google.com/store/apps/details?id=com.gufhtugupublication'
  },
  {
    name: 'DigiBazar – Online Shopping',
    category: 'E-commerce Stores & Online Shops',
    downloads: '100K+',
    playStoreUrl: 'https://play.google.com/store/apps/details?id=com.androidapp.digibazar.digibazar'
  },
  {
    name: 'Readings',
    category: 'E-commerce Stores & Online Shops',
    downloads: '10K+',
    playStoreUrl: 'https://play.google.com/store/apps/details?id=pk.com.reading'
  },
  {
    name: 'Sahulat Bazaar',
    category: 'E-commerce Stores & Online Shops',
    downloads: '50K+',
    playStoreUrl: 'https://play.google.com/store/apps/details?id=com.aqib_ali.model_bazar'
  },
  {
    name: 'HHC Dropshipping',
    category: 'E-commerce Stores & Online Shops',
    downloads: '50K+',
    playStoreUrl: 'https://play.google.com/store/apps/details?id=com.hhcdsapp'
  },

  // 6. Boutique & Fashion Shopping (3)
  {
    name: 'Estreet.pk Online Shopping App',
    category: 'Boutique & Fashion Shopping',
    downloads: '1K+',
    playStoreUrl: 'https://play.google.com/store/apps/details?id=com.shopping.estreetpk'
  },
  {
    name: 'Dressfair.Pk Online Shopping',
    category: 'Boutique & Fashion Shopping',
    downloads: '5K+',
    playStoreUrl: 'https://play.google.com/store/apps/details?id=com.dressfairpk'
  },
  {
    name: 'Rollover Kids Company',
    category: 'Boutique & Fashion Shopping',
    downloads: '10K+',
    playStoreUrl: 'https://play.google.com/store/apps/details?id=pk.rollover'
  },

  // 7. Health & Pharmacy (2)
  {
    name: 'SAKOON-Pharmacy & Healthcare',
    category: 'Health & Pharmacy',
    downloads: '10K+',
    playStoreUrl: 'https://play.google.com/store/apps/details?id=com.healthcaremartpharmacy.sakoon'
  },
  {
    name: 'Ailaaj-Speak to Online Doctor',
    category: 'Health & Pharmacy',
    downloads: '50K+',
    playStoreUrl: 'https://play.google.com/store/apps/details?id=com.augmentcare.patient'
  },

  // 8. Local Business & Services (16)
  {
    name: 'Dho Dey',
    category: 'Local Business & Services',
    downloads: '1K+',
    playStoreUrl: 'https://play.google.com/store/apps/details?id=com.onesbit.dhodey'
  },
  {
    name: 'JABCHAHO: Laundry Made Easy',
    category: 'Local Business & Services',
    downloads: '10K+',
    playStoreUrl: 'https://play.google.com/store/apps/details?id=com.ezlifetech.jabchaho'
  },
  {
    name: 'Oar App-Home Services',
    category: 'Local Business & Services',
    downloads: '50K+',
    playStoreUrl: 'https://play.google.com/store/apps/details?id=oar.customer'
  },
  {
    name: 'SFYKEA',
    category: 'Local Business & Services',
    downloads: '1K+',
    playStoreUrl: 'https://play.google.com/store/apps/details?id=com.carantechnologies.sfykea'
  },
  {
    name: 'Pak Drive Passenger',
    category: 'Local Business & Services',
    downloads: '10K+',
    playStoreUrl: 'https://play.google.com/store/apps/details?id=pakdrive.id3409'
  },
  {
    name: 'Moveit: Your Moving Partner',
    category: 'Local Business & Services',
    downloads: '10K+',
    playStoreUrl: 'https://play.google.com/store/apps/details?id=com.customermoveit'
  },
  {
    name: 'Easy Darzi App | Darzi Helper',
    category: 'Local Business & Services',
    downloads: '1K+',
    playStoreUrl: 'https://play.google.com/store/apps/details?id=pk.techkarigar.darzi'
  },
  {
    name: 'AR Home Services',
    category: 'Local Business & Services',
    downloads: '10K+',
    playStoreUrl: 'https://play.google.com/store/apps/details?id=ar.free.srvices'
  },
  {
    name: 'Salontoday',
    category: 'Local Business & Services',
    downloads: '5K+',
    playStoreUrl: 'https://play.google.com/store/apps/details?id=com.salontoday.pk'
  },
  {
    name: 'DarzeeBook: Tailor Book App',
    category: 'Local Business & Services',
    downloads: '5K+',
    playStoreUrl: 'https://play.google.com/store/apps/details?id=com.darzeebook.darzee'
  },
  {
    name: 'Haazir',
    category: 'Local Business & Services',
    downloads: '50K+',
    playStoreUrl: 'https://play.google.com/store/apps/details?id=com.haazir.app'
  },
  {
    name: 'Helper Bazar',
    category: 'Local Business & Services',
    downloads: '10K+',
    playStoreUrl: 'https://play.google.com/store/apps/details?id=com.hb.services.helper_bazar'
  },
  {
    name: 'FixDar',
    category: 'Local Business & Services',
    downloads: '50K+',
    playStoreUrl: 'https://play.google.com/store/apps/details?id=com.fixdarpk'
  },
  {
    name: 'Apni Sawari – Book Cab & Ride',
    category: 'Local Business & Services',
    downloads: '10K+',
    playStoreUrl: 'https://play.google.com/store/apps/details?id=com.apnisawari.customerApp'
  },
  {
    name: 'BusCaro',
    category: 'Local Business & Services',
    downloads: '10K+',
    playStoreUrl: 'https://play.google.com/store/apps/details?id=com.buscaro.passenger'
  },
  {
    name: 'Truckload.pk Truck Booking APP',
    category: 'Local Business & Services',
    downloads: '1K+',
    playStoreUrl: 'https://play.google.com/store/apps/details?id=com.truckload.shipper'
  }
];
