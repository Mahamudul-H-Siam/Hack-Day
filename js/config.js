/**
 * ServiceSense AI — Configuration & Constants
 * Bangladesh On-Demand Service Marketplace
 */

const CONFIG = {
  APP_NAME: 'ServiceSense AI',
  APP_VERSION: '1.0.0',
  DEFAULT_MODEL: 'gemini-2.0-flash',
  SUPPORTED_MODELS: [
    { id: 'gemini-2.0-flash', name: 'Gemini 2.0 Flash (Fast & Accurate)' },
    { id: 'gemini-1.5-flash', name: 'Gemini 1.5 Flash (Standard Multimodal)' },
    { id: 'gemini-1.5-pro', name: 'Gemini 1.5 Pro (Complex Engineering)' }
  ],
  STORAGE_KEYS: {
    API_KEY: 'servicesense_gemini_api_key',
    SELECTED_MODEL: 'servicesense_model',
    LANGUAGE: 'servicesense_lang',
    THEME: 'servicesense_theme',
    SAVED_JOBS: 'servicesense_jobs_history',
    SAVED_LOCATION: 'servicesense_current_location'
  },
  CURRENCY: {
    code: 'BDT',
    symbol: '৳',
    nameEn: 'Taka',
    nameBn: 'টাকা'
  },
  LOCATIONS_BD: [
    { id: 'dhaka_dhanmondi', nameEn: 'Dhanmondi, Dhaka', nameBn: 'ধানমন্ডি, ঢাকা', lat: 23.7465, lng: 90.3760 },
    { id: 'dhaka_gulshan', nameEn: 'Gulshan 1 & 2, Dhaka', nameBn: 'গুলশান ১ ও ২, ঢাকা', lat: 23.7925, lng: 90.4078 },
    { id: 'dhaka_banani', nameEn: 'Banani, Dhaka', nameBn: 'বনানী, ঢাকা', lat: 23.7937, lng: 90.4066 },
    { id: 'dhaka_uttara', nameEn: 'Uttara, Dhaka', nameBn: 'উত্তরা, ঢাকা', lat: 23.8759, lng: 90.3795 },
    { id: 'dhaka_mirpur', nameEn: 'Mirpur (1-14), Dhaka', nameBn: 'মিরপুর, ঢাকা', lat: 23.8067, lng: 90.3683 },
    { id: 'dhaka_mohammadpur', nameEn: 'Mohammadpur, Dhaka', nameBn: 'মোহাম্মদপুর, ঢাকা', lat: 23.7658, lng: 90.3584 },
    { id: 'dhaka_badda', nameEn: 'Badda & Rampura, Dhaka', nameBn: 'বাড্ডা ও রামপুরা, ঢাকা', lat: 23.7806, lng: 90.4267 },
    { id: 'dhaka_motijheel', nameEn: 'Motijheel & Dilkusha, Dhaka', nameBn: 'মতিঝিল ও দিলকুশা, ঢাকা', lat: 23.7330, lng: 90.4172 },
    { id: 'dhaka_old', nameEn: 'Old Dhaka (Puran Dhaka)', nameBn: 'পুরান ঢাকা', lat: 23.7104, lng: 90.4074 },
    { id: 'ctg_agrabad', nameEn: 'Agrabad, Chattogram', nameBn: 'আগ্রাবাদ, চট্টগ্রাম', lat: 22.3275, lng: 91.8122 },
    { id: 'ctg_gec', nameEn: 'GEC Circle, Chattogram', nameBn: 'জিইসি মোড়, চট্টগ্রাম', lat: 22.3589, lng: 91.8213 },
    { id: 'sylhet_zindabazar', nameEn: 'Zindabazar, Sylhet', nameBn: 'জিন্দাবাজার, সিলেট', lat: 24.8949, lng: 91.8687 }
  ],
  SERVICE_CATEGORIES: [
    { id: 'ac_cooling', nameEn: 'AC & Cooling Solutions', nameBn: 'এসি ও কুলিং সার্ভিস', icon: '❄️' },
    { id: 'electrical_ips', nameEn: 'Electrical & IPS/Solar', nameBn: 'ইলেকট্রিক্যাল ও আইপিএস/সোলার', icon: '⚡' },
    { id: 'plumbing_pumps', nameEn: 'Plumbing & Water Motors', nameBn: 'প্লাম্বিং ও পানির মোটর', icon: '🔧' },
    { id: 'refrigerator_freezer', nameEn: 'Refrigerator & Deep Freezer', nameBn: 'ফ্রিজ ও ডিপ ফ্রিজার', icon: '🧊' },
    { id: 'appliances_washer', nameEn: 'Washing Machine & Microwave', nameBn: 'ওয়াশিং মেশিন ও মাইক্রোওয়েভ', icon: '🧺' },
    { id: 'vehicle_bike_car', nameEn: 'Car & Motorbike Diagnostics', nameBn: 'গাড়ি ও মোটরসাইকেল মেকানিক', icon: '🚗' },
    { id: 'generator_commercial', nameEn: 'Generator & Heavy Equipment', nameBn: 'জেনারেটর ও কমার্শিয়াল ইকুইপমেন্ট', icon: '⚙️' },
    { id: 'it_cctv_networking', nameEn: 'Office IT, Router & CCTV', nameBn: 'আইটি, সিসিটিভি ও নেটওয়ার্কিং', icon: '📹' }
  ]
};

window.CONFIG = CONFIG;
