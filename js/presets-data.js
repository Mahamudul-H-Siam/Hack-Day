/**
 * ServiceSense AI — Realistic Preloaded Bangladesh Scenarios
 * Vector SVG illustrations + Authentic Technical Diagnostics
 */

// Helper to generate base64 SVG Data URI for 100% reliable browser rendering
function createSvgDataUri(svgContent) {
  const clean = svgContent.trim();
  // Safe btoa with UTF-8 encoding
  const base64 = btoa(unescape(encodeURIComponent(clean)));
  return 'data:image/svg+xml;base64,' + base64;
}

const PRESETS_DATA = [
  {
    id: 'ac_not_cooling',
    category: 'ac_cooling',
    titleEn: '1.5 Ton AC Running but Not Cooling',
    titleBn: 'এসি চলছে কিন্তু ঘর ঠান্ডা হচ্ছে না',
    icon: '❄️',
    descriptionEn: 'The AC indoor unit turns on and blows air, but after 30 minutes the room is still warm. The outdoor unit fan spins, but there is a strange humming sound every few minutes.',
    descriptionBn: 'এসির ইনডোর ফ্যান চলছে এবং বাতাস দিচ্ছে কিন্তু আধা ঘণ্টা পরেও রুম ঠান্ডা হচ্ছে না। আউটডোরে ফ্যান ঘোরে কিন্তু মাঝে মাঝে গোঁ গোঁ শব্দ হচ্ছে।',
    imageSvg: createSvgDataUri(`
      <svg width="600" height="400" viewBox="0 0 600 400" xmlns="http://www.w3.org/2000/svg">
        <rect width="600" height="400" fill="#0f172a"/>
        <rect x="50" y="60" width="500" height="150" rx="16" fill="#f8fafc" stroke="#cbd5e1" stroke-width="4"/>
        <line x1="80" y1="180" x2="520" y2="180" stroke="#0284c7" stroke-width="6" stroke-linecap="round"/>
        <circle cx="480" cy="110" r="10" fill="#22c55e"/>
        <text x="440" y="115" fill="#64748b" font-family="sans-serif" font-size="16" font-weight="bold">24°C</text>
        <rect x="80" y="90" width="140" height="50" rx="6" fill="#e2e8f0"/>
        <text x="95" y="122" fill="#0369a1" font-family="sans-serif" font-size="18" font-weight="bold">GREE INVERTER</text>
        
        <!-- Air flow lines -->
        <path d="M 120 220 Q 150 280 200 320" stroke="#38bdf8" stroke-width="4" fill="none" stroke-dasharray="6,6"/>
        <path d="M 300 220 Q 300 280 300 330" stroke="#38bdf8" stroke-width="4" fill="none" stroke-dasharray="6,6"/>
        <path d="M 480 220 Q 450 280 400 320" stroke="#38bdf8" stroke-width="4" fill="none" stroke-dasharray="6,6"/>
        
        <!-- Diagnostic tag -->
        <rect x="50" y="340" width="500" height="40" rx="8" fill="#1e293b"/>
        <text x="70" y="365" fill="#f59e0b" font-family="sans-serif" font-size="14" font-weight="bold">⚠️ Diagnostic: Compressor Capacitor Failure / R32 Gas Low Pressure</text>
      </svg>
    `),
    aiDiagnosis: {
      issue_name_en: 'AC Compressor Run-Capacitor Failure & Refrigerant Depletion',
      issue_name_bn: 'এসির কম্প্রেসর ক্যাপাসিটর ত্রুটি এবং গ্যাস কম হওয়া',
      category: 'ac_cooling',
      urgency: 'Medium',
      safety_precautions_en: 'Turn off the AC via remote and switch off the dedicated 20A circuit breaker to prevent compressor motor burnout.',
      safety_precautions_bn: 'কম্প্রেসর অতিরিক্ত গরম হয়ে স্থায়ী ক্ষতি এড়াতে রিমোট দিয়ে এসি বন্ধ করুন এবং এসি পয়েন্টের সার্কিট ব্রেকার অফ রাখুন।',
      price_range_bdt: { min: 1200, max: 2800, avg: 1950 },
      cost_breakdown: [
        { item_en: 'Specialist Diagnostic & Pressure Testing', item_bn: 'ডায়াগনসিস ও প্রেসার টেস্ট ফি', cost_bdt: 400 },
        { item_en: 'Heavy Duty AC Capacitor (45/50 uF)', item_bn: 'অরিজিনাল এসি ক্যাপাসিটর রিপ্লেসমেন্ট', cost_bdt: 950 },
        { item_en: 'R410A / R32 Gas Top-up (if needed)', item_bn: 'গ্যাস প্রেসার টপ-আপ (প্রয়োজনে)', cost_bdt: 1200 }
      ],
      job_description_en: '1. Test outdoor compressor starting capacitor with capacitance meter.\n2. Measure suction & discharge pressure using manifold gauges.\n3. Clean outdoor condenser coil fin blockages.\n4. Check for flare nut oil leak traces on copper pipes.',
      job_description_bn: '১. আউটডোর ইউনিটের কম্প্রেসর স্টার্টিং ক্যাপাসিটর মাল্টিমিটার দিয়ে পরীক্ষা করুন।\n২. গ্যাস প্রেসার চেক করুন এবং ফ্লেয়ার নাটে লিকেজ আছে কিনা দেখুন।\n৩. কনডেন্সার কয়েল এবং এয়ার ফিল্টার মাস্টার ওয়াশ করুন।',
      questions_to_ask_worker_en: [
        'Will you provide a 30-day cooling warranty on the replaced capacitor?',
        'Do you use original Korean/Japanese dual-run capacitors or local copies?',
        'What is the running PSI pressure reading after refrigerant top-up?'
      ],
      questions_to_ask_worker_bn: [
        'ক্যাপাসিটর পরিবর্তন করলে কত দিনের সার্ভিস ওয়ারেন্টি দেবেন?',
        'গ্যাস রিফিল করার পর প্রেসার কত পিএসআই (PSI) উঠেছে তা দেখাবেন কি?',
        'নতুন পার্টসটির সাথে কোনো ম্যানুফ্যাকচারার বক্স বা গ্যারান্টি স্লিপ আছে কি?'
      ]
    }
  },

  {
    id: 'refrigerator_frost_issue',
    category: 'refrigerator_freezer',
    titleEn: 'Frost Refrigerator Bottom Cooling Stopped',
    titleBn: 'ফ্রিজের নিচে ঠান্ডা নেই কিন্তু ডিপে বরফের পাহাড়',
    icon: '🧊',
    descriptionEn: 'Walton Non-Frost Refrigerator: The freezer on top has thick ice buildup on the back panel, but the lower refrigerator section is warm and milk/vegetables are spoiling.',
    descriptionBn: 'ওয়ালটন নন-ফ্রস্ট ফ্রিজ: ওপরের ডিপে অতিরিক্ত বরফ জমে আছে কিন্তু নিচের নরমাল চেম্বারে বাতাস ঠান্ডা আসছে না, খাবার নষ্ট হচ্ছে।',
    imageSvg: createSvgDataUri(`
      <svg width="600" height="400" viewBox="0 0 600 400" xmlns="http://www.w3.org/2000/svg">
        <rect width="600" height="400" fill="#0f172a"/>
        <rect x="180" y="30" width="240" height="340" rx="14" fill="#f1f5f9" stroke="#94a3b8" stroke-width="4"/>
        <line x1="180" y1="150" x2="420" y2="150" stroke="#64748b" stroke-width="3"/>
        <circle cx="390" cy="90" r="4" fill="#0284c7"/>
        <circle cx="390" cy="250" r="4" fill="#0284c7"/>
        
        <!-- Ice crystals -->
        <rect x="210" y="55" width="180" height="75" rx="6" fill="#e0f2fe" stroke="#38bdf8" stroke-width="2"/>
        <text x="235" y="98" fill="#0284c7" font-family="sans-serif" font-size="16" font-weight="bold">ICE BLOCKED</text>
        
        <!-- Lower section warning -->
        <rect x="210" y="170" width="180" height="170" rx="6" fill="#fff1f2" stroke="#fda4af" stroke-width="2"/>
        <text x="245" y="260" fill="#e11d48" font-family="sans-serif" font-size="16" font-weight="bold">WARM +18°C</text>
      </svg>
    `),
    aiDiagnosis: {
      issue_name_en: 'Defrost Heater & Bimetal Thermal Sensor Failure',
      issue_name_bn: 'ডিফ্রস্ট হিটার ও বায়োমেটাল থার্মাল সেন্সর ত্রুটি',
      category: 'refrigerator_freezer',
      urgency: 'Medium',
      safety_precautions_en: 'Unplug the refrigerator for 6 hours with freezer door open, or avoid forcefully chipping ice with knives as it will puncture aluminum evaporator tubes.',
      safety_precautions_bn: 'ছুরি বা ধারালো বস্তু দিয়ে বরফ খুঁটবেন না, এতে কয়েল ছিদ্র হয়ে গ্যাস বের হয়ে যাবে। ফ্রিজ বন্ধ রেখে দরজা খুলে রাখুন।',
      price_range_bdt: { min: 1400, max: 2600, avg: 1850 },
      cost_breakdown: [
        { item_en: 'Inspection & Air Duct Unclogging', item_bn: 'ডাক্টিং ক্লিন ও ডায়াগনসিস ফি', cost_bdt: 450 },
        { item_en: 'Replacement Defrost Glass Heater / Bimetal', item_bn: 'ডিফ্রস্ট হিটার ও থার্মাল সেন্সর পার্টস', cost_bdt: 900 },
        { item_en: 'Defrost Timer / PCB Check & Labor', item_bn: 'টাইমার টিউনিং ও লেবার চার্জ', cost_bdt: 500 }
      ],
      job_description_en: '1. Remove freezer rear panel and safely thaw iced evaporator coils.\n2. Continuity test on defrost heating element and bimetal thermal fuse.\n3. Test timer motor cycling and check motorized damper flap directing airflow to fresh food chamber.',
      job_description_bn: '১. ডিপ চেম্বারের পেছনের প্যানেল খুলে হিটার ও বায়োমেটাল ফিউজ চেক করা।\n২. ফ্যান মোটর ও এয়ার ডাক্ট বরফে বন্ধ হয়েছে কিনা দেখে ক্লিয়ার করা।\n৩. নতুন সেন্সর বসিয়ে নরমাল চেম্বারে এয়ারফ্লো নিশ্চিত করা।',
      questions_to_ask_worker_en: [
        'Did you test the defrost timer mechanism?',
        'Is the replacement defrost heater genuine copper/quartz glass?',
        'Do you provide on-site repair warranty in Dhaka?'
      ],
      questions_to_ask_worker_bn: [
        'ডিফ্রস্ট টাইমার ঠিকমতো কাজ করছে কিনা মেপে দেখেছেন?',
        'নতুন হিটার কি অরিজিনাল কোয়ার্টজ নাকি লোকাল?',
        'কাজের পর কতদিনের সার্ভিস ওয়ারেন্টি পাবো?'
      ]
    }
  },

  {
    id: 'bathroom_pipe_leak',
    category: 'plumbing_pumps',
    titleEn: 'Concealed Bathroom Wall Pipe Leak & Dampness',
    titleBn: 'বাথরুমের দেয়ালে পাইপ লিকেজ ও ড্যাম্পিং',
    icon: '🔧',
    descriptionEn: 'Water is seeping through the master bathroom tiles in an apartment in Dhanmondi, causing yellow damp patches and bubbling paint on the adjacent bedroom wall.',
    descriptionBn: 'ধানমন্ডির ফ্ল্যাটের বাথরুমের দেয়ালের ভেতর থেকে পানি চুইয়ে পাশের বেডরুমের দেয়ালে স্যাঁতসেঁতে হয়ে রং নষ্ট হচ্ছে।',
    imageSvg: createSvgDataUri(`
      <svg width="600" height="400" viewBox="0 0 600 400" xmlns="http://www.w3.org/2000/svg">
        <rect width="600" height="400" fill="#0f172a"/>
        <rect x="80" y="60" width="440" height="280" rx="12" fill="#334155"/>
        <!-- Wall crack and water seeping -->
        <path d="M 280 80 Q 290 160 270 220 Q 300 280 290 320" stroke="#38bdf8" stroke-width="8" fill="none"/>
        <circle cx="270" cy="220" r="14" fill="#0284c7" opacity="0.8"/>
        <!-- Tiles grid -->
        <line x1="80" y1="140" x2="520" y2="140" stroke="#475569" stroke-width="2"/>
        <line x1="80" y1="220" x2="520" y2="220" stroke="#475569" stroke-width="2"/>
        <line x1="200" y1="60" x2="200" y2="340" stroke="#475569" stroke-width="2"/>
        <line x1="380" y1="60" x2="380" y2="340" stroke="#475569" stroke-width="2"/>
        <text x="140" y="370" fill="#f8fafc" font-family="sans-serif" font-size="16" font-weight="bold">CPVC Concealed Joint Leak Detected</text>
      </svg>
    `),
    aiDiagnosis: {
      issue_name_en: 'Concealed CPVC/PPR Concealed Pipe Joint Rupture',
      issue_name_bn: 'দেয়ালের ভেতরের সিপিভিসি/পিপিআর পাইপ জয়েন্ট ফেটে পানি লিকেজ',
      category: 'plumbing_pumps',
      urgency: 'High',
      safety_precautions_en: 'Turn off the main overhead water tank isolation ball valve immediately to stop internal wall soaking.',
      safety_precautions_bn: 'ছাদের বা বাথরুমের মেইন ইনলেট স্টপ ভালভ তৎক্ষণাৎ বন্ধ করুন যাতে পানি দেয়াল বেয়ে আরও বেশি ক্ষতি না করে।',
      price_range_bdt: { min: 1500, max: 3500, avg: 2400 },
      cost_breakdown: [
        { item_en: 'Acoustic/Pressure Leak Localization', item_bn: 'সুনির্দিষ্ট লিকেজ স্পট চিহ্নিতকরণ', cost_bdt: 600 },
        { item_en: 'Tile Opening & PPR Pipe Hot-Melt Fusion Joint', item_bn: 'টাইলস সাবধানে কাটা ও পাইপ সকেটিং', cost_bdt: 1200 },
        { item_en: 'High Pressure Water Testing & Waterproof Plaster', item_bn: 'প্রেসার টেস্ট ও ওয়াটারপ্রুফিং', cost_bdt: 600 }
      ],
      job_description_en: '1. Pinpoint exact leaking PPR/CPVC joint using pressure test gauge without excessive tile breaking.\n2. Cut damaged pipe section and re-weld using PPR heat fusion tool with new brass elbow.\n3. Pressure test at 6 bar for 20 mins before re-cementing.',
      job_description_bn: '১. অপ্রয়োজনীয় টাইলস ভাঙা এড়িয়ে নির্দিষ্ট লিকেজ পয়েন্ট খুঁজে বের করা।\n২. নষ্ট পাইপের অংশ কেটে হট-মেল্ট ওয়েল্ডিং মেশিনের সাহায্যে নতুন ফিটিংস লাগানো।\n৩. টাইলস প্লাস্টারের আগে ৬ বার প্রেসার দিয়ে নিশ্চিত হওয়া।',
      questions_to_ask_worker_en: [
        'Do you have a thermal/pressure leak detector to avoid breaking extra tiles?',
        'Do you use standard PPR heat fusion machines or glue joints?'
      ],
      questions_to_ask_worker_bn: [
        'টাইলস বেশি না ভেঙে নির্দিষ্ট জায়গা খোঁজার অভিজ্ঞতা ও যন্ত্র আছে কি?',
        'পাইপ জোড়া লাগানোর জন্য কি হট-মেল্ট ওয়েল্ডিং মেশিন ব্যবহার করবেন?'
      ]
    }
  },

  {
    id: 'bike_misfire_smoke',
    category: 'vehicle_bike_car',
    titleEn: 'Motorbike Engine Stuttering & Black Smoke',
    titleBn: 'বাইকের ইঞ্জিন ঝাঁকুনি দিচ্ছে ও কালো ধোঁয়া ছাড়ছে',
    icon: '🚗',
    descriptionEn: 'Yamaha FZ-S / Honda 150cc: When twisting the throttle, the engine sputters, jerks violently in 2nd/3rd gear, and has poor mileage with black smoke from exhaust.',
    descriptionBn: 'বাইকে এক্সিলারেটর দিলে পিকআপ নিচ্ছে না, ঝাঁকুনি দিচ্ছে এবং সাইলেন্সার দিয়ে কালো ধোঁয়া বের হচ্ছে। মাইলেজ কমে গেছে।',
    imageSvg: createSvgDataUri(`
      <svg width="600" height="400" viewBox="0 0 600 400" xmlns="http://www.w3.org/2000/svg">
        <rect width="600" height="400" fill="#0f172a"/>
        <circle cx="300" cy="200" r="120" fill="#1e293b" stroke="#f59e0b" stroke-width="4"/>
        <text x="210" y="190" fill="#f8fafc" font-family="sans-serif" font-size="20" font-weight="bold">ENGINE MISFIRE</text>
        <text x="225" y="225" fill="#94a3b8" font-family="sans-serif" font-size="14">Fuel Injection / Spark Plug</text>
        <path d="M 420 200 Q 500 160 550 180" stroke="#64748b" stroke-width="12" fill="none"/>
        <circle cx="560" cy="180" r="24" fill="#334155"/>
        <text x="170" y="360" fill="#ef4444" font-family="sans-serif" font-size="15" font-weight="bold">⚠️ Carbon Fouled Spark Plug & Clogged Injector</text>
      </svg>
    `),
    aiDiagnosis: {
      issue_name_en: 'Carburetor Rich Fuel Mixture & Carbon Fouled Spark Plug',
      issue_name_bn: 'স্পার্ক প্লাগে কার্বন জমা ও কার্বুরেটর/ইনজেক্টর তেল-বাতাস অনুপাত সমস্যা',
      category: 'vehicle_bike_car',
      urgency: 'Medium',
      safety_precautions_en: 'Avoid high RPM revving to prevent cylinder head valve carbon buildup and premature catalytic converter degradation.',
      safety_precautions_bn: 'জোর করে টানবেন না, এতে ইঞ্জিন ওভারহিট ও পিস্টনের ক্ষতি হতে পারে। নিকটস্থ টেকনিশিয়ানকে দেখান।',
      price_range_bdt: { min: 800, max: 2200, avg: 1400 },
      cost_breakdown: [
        { item_en: 'Carburetor / Injector Ultrasonic Cleaning', item_bn: 'কার্বুরেটর/ইনজেক্টর টিউনিং ও পরিষ্কার', cost_bdt: 500 },
        { item_en: 'Original NGK Iridium / Copper Spark Plug', item_bn: 'নতুন অরিজিনাল স্পার্ক প্লাগ', cost_bdt: 450 },
        { item_en: 'Air Filter Cleaning & Tappet Valve Clearance Tuning', item_bn: 'এয়ার ফিল্টার ও ট্যাপিং টিউনিং লেবার', cost_bdt: 450 }
      ],
      job_description_en: '1. Inspect spark plug tip for rich fuel carbon fouling and measure gap.\n2. Dismantle carburetor jets, clean with carb cleaner spray and set air-fuel pilot screw.\n3. Wash foam air filter element and check choke cable free play.',
      job_description_bn: '১. স্পার্ক প্লাগ খুলে পরিষ্কার ও সঠিক গ্যাপ মিলিয়ে দেখা।\n২. কার্বুরেটর খুলে জেট পরিষ্কার ও সঠিক তেল-বাতাসের অনুপাত মিলানো।\n৩. এয়ার ফিল্টার ও ইঞ্জিন অয়েল লেভেল পরীক্ষা করা।',
      questions_to_ask_worker_en: [
        'Do you tune the carburetor using a tachometer to set idle RPM properly?',
        'Is the spark plug heat rating matching the manufacturer spec?'
      ],
      questions_to_ask_worker_bn: [
        'কার্বুরেটরের পাইলট স্ক্রু ঠিকমতো অ্যাডজাস্ট করা হয়েছে কি?',
        'স্পার্ক প্লাগটি কি আমার বাইকের মডেলের সাথে সামঞ্জস্যপূর্ণ?'
      ]
    }
  },

  {
    id: 'office_db_spark',
    category: 'electrical_ips',
    titleEn: 'Office Main DB Box Sparking & Burnt Smell',
    titleBn: 'অফিসের মেইন ডিস্ট্রিবিউশন বোর্ডে স্পার্ক ও পোড়া গন্ধ',
    icon: '⚡',
    descriptionEn: 'In an office in Banani, the 63A main circuit breaker is buzzing loud with sparks visible when turning on all ACs and lights. Strong plastic burning smell.',
    descriptionBn: 'বনানীর অফিসে সব এসি অন করলেই মেইন ডিস্ট্রিবিউশন বোর্ডে কটকট শব্দ ও আগুনের ফুলকি দেখা যাচ্ছে এবং পোড়া প্লাস্টিকের তীব্র গন্ধ বের হচ্ছে।',
    imageSvg: createSvgDataUri(`
      <svg width="600" height="400" viewBox="0 0 600 400" xmlns="http://www.w3.org/2000/svg">
        <rect width="600" height="400" fill="#0f172a"/>
        <rect x="150" y="50" width="300" height="300" rx="10" fill="#1e293b" stroke="#e2e8f0" stroke-width="4"/>
        <rect x="180" y="80" width="60" height="90" rx="4" fill="#3b82f6"/>
        <rect x="260" y="80" width="60" height="90" rx="4" fill="#ef4444"/>
        <rect x="340" y="80" width="60" height="90" rx="4" fill="#3b82f6"/>
        
        <!-- Sparks -->
        <polygon points="290,180 300,160 295,190 315,175 290,210" fill="#f59e0b"/>
        <circle cx="290" cy="180" r="16" fill="#fbbf24" opacity="0.6"/>
        <text x="140" y="380" fill="#ef4444" font-family="sans-serif" font-size="16" font-weight="bold">CRITICAL HAZARD: 63A Loose Neutral Terminal</text>
      </svg>
    `),
    aiDiagnosis: {
      issue_name_en: 'Loose Phase/Neutral Busbar Arcing & Overloaded 63A Breaker',
      issue_name_bn: 'মেইন ডিবি বোর্ডে লুজ কানেকশন আর্কিং ও ওভারলোড সার্কিট ব্রেকার',
      category: 'electrical_ips',
      urgency: 'Emergency',
      safety_precautions_en: 'IMMEDIATELY switch off the main upstream sub-station or building breaker if safely accessible. DO NOT touch with bare hands. Have a CO2 fire extinguisher ready.',
      safety_precautions_bn: 'তৎক্ষণাৎ সাব-স্টেশন বা মেইন গেটের ব্রেকার বন্ধ করুন। খালি পায়ে হাত দেবেন না। ফায়ার এক্সটিংগুইশার প্রস্তুত রাখুন।',
      price_range_bdt: { min: 2000, max: 5500, avg: 3600 },
      cost_breakdown: [
        { item_en: 'Emergency Night/Express Electrician Callout', item_bn: 'জরুরি ইলেকট্রিশিয়ান ভিজিট ফি', cost_bdt: 800 },
        { item_en: 'Schneider/Havells 63A 3-Pole MCB / Busbar Lug Replacement', item_bn: 'ব্র্যান্ডেড ৬৩ এম্পিয়ার ব্রেকার ও লাক্স পার্টস', cost_bdt: 2100 },
        { item_en: 'Phase Balancing & High Amperage Torque Tightening', item_bn: 'ফেজ ব্যালান্সিং ও রি-ওয়্যারিং লেবার', cost_bdt: 700 }
      ],
      job_description_en: '1. Safely de-energize and lock-out the main DB feed.\n2. Cut heat-degraded copper wire ends, crimp new tin-plated heavy copper lugs.\n3. Replace melted MCB breaker with genuine industrial grade breaker.\n4. Measure individual phase load currents with clamp meter to rebalance AC loads.',
      job_description_bn: '১. মেইন পাওয়ার অফ করে টেস্ট ল্যাম্প দিয়ে বিদ্যুৎ প্রবাহ শূন্য করা।\n২. পুড়ে যাওয়া তারের অংশ কেটে নতুন কপার লাক্স ক্ল্যাম্প করা।\n৩. নতুন অরিজিনাল ৬৩এ ট্রিপ ব্রেকার লাগানো ও ক্ল্যাম্প মিটার দিয়ে ৩-ফেজ লোড ব্যালান্স করা।',
      questions_to_ask_worker_en: [
        'Do you have a clamp meter to measure active phase load balance in Amps?',
        'Do you provide industrial standard copper terminal crimping?'
      ],
      questions_to_ask_worker_bn: [
        'লোড ব্যালান্স পরীক্ষা করার জন্য ক্ল্যাম্প মিটার আছে কি?',
        'নতুন ব্রেকারটি কি অরিজিনাল ব্র্যান্ডের (Havells/Schneider/ABB)?'
      ]
    }
  }
];

window.PRESETS_DATA = PRESETS_DATA;
