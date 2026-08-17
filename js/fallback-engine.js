/**
 * ServiceSense AI — High-Fidelity Domain Expert Diagnostic Engine
 * Generates accurate technical diagnostics, safety instructions, fair BDT price ranges,
 * and structured job scopes tailored to Bangladesh context.
 */

const FallbackDiagnosticEngine = {
  analyze(text, categoryId, hasImage) {
    const cleanText = (text || '').toLowerCase();

    // 1. AC & Cooling patterns
    if (categoryId === 'ac_cooling' || cleanText.includes('ac') || cleanText.includes('cooling') || cleanText.includes('thanda') || cleanText.includes('ঠান্ডা') || cleanText.includes('বাতাস') || cleanText.includes('compressor') || cleanText.includes('গ্যাস')) {
      if (cleanText.includes('water') || cleanText.includes('leak') || cleanText.includes('পানি') || cleanText.includes('পানি পড়ছে')) {
        return {
          issue_name_en: 'AC Indoor Unit Drain Line Clog & Sump Overflow',
          issue_name_bn: 'এসির ইনডোর ইউনিটের ড্রেন পাইপ জ্যাম ও পানি উপচে পড়া',
          category: 'ac_cooling',
          urgency: 'Medium',
          safety_precautions_en: 'Turn off the AC to prevent water dripping onto electrical wall outlets or furniture below.',
          safety_precautions_bn: 'এসির নিচের বৈদ্যুতিক প্লাগ ও দেয়াল সুরক্ষিত রাখতে অবিলম্বে এসি বন্ধ করুন।',
          price_range_bdt: { min: 800, max: 1800, avg: 1250 },
          cost_breakdown: [
            { item_en: 'Drain Tray & Sludge Pipe High-Pressure Flushing', item_bn: 'ড্রেন পাইপ ওয়াশ ও প্রেসার ক্লিয়ারিং', cost_bdt: 500 },
            { item_en: 'Drain Pipe Extension / Level Realignment', item_bn: 'ড্রেন পাইপ লেভেল অ্যাডজাস্টমেন্ট', cost_bdt: 350 },
            { item_en: 'General Jet Chemical Wash', item_bn: 'ইনডোর ব্লোয়ার কেমিক্যাল ওয়াশ', cost_bdt: 400 }
          ],
          job_description_en: '1. Remove indoor front panel and clear slime buildup from condensation tray.\n2. Flush 1/2" flexible drain line with compressed air/water pump.\n3. Verify indoor unit horizontal tilt spirit level.',
          job_description_bn: '১. ইনডোর কভার খুলে ড্রেন ট্রে পরিষ্কার করা।\n২. ড্রেন পাইপে জমে থাকা ময়লা প্রেসার ওয়াশ দিয়ে দূর করা।\n৩. পানির ড্রপ ঠিকমত বের হচ্ছে কিনা স্পিরিট লেভেল দিয়ে নিশ্চিত করা।',
          questions_to_ask_worker_en: [
            'Will you use pressurized water to clear the outdoor drain outlet?',
            'Is the indoor back-tray also unclogged?'
          ],
          questions_to_ask_worker_bn: [
            'ড্রেন পাইপের ভেতরের ব্লক সম্পূর্ণ পরিষ্কার হয়েছে কি?',
            'কাজের পর পুনরায় পানি চুইয়ে পড়লে সার্ভিস ওয়ারেন্টি থাকবে কি?'
          ]
        };
      }

      // Default AC not cooling / gas
      return {
        issue_name_en: 'AC Run-Capacitor Failure & Low Refrigerant Pressure',
        issue_name_bn: 'এসির কম্প্রেসর ক্যাপাসিটর ত্রুটি এবং গ্যাস প্রেসার কমে যাওয়া',
        category: 'ac_cooling',
        urgency: 'Medium',
        safety_precautions_en: 'Do not keep AC running continuously on high setting if warm air is blowing, as the compressor can overheat.',
        safety_precautions_bn: 'ঠান্ডা বাতাস না এলে জোর করে চালিয়ে রাখবেন না, এতে কম্প্রেসর মোটর নষ্ট হতে পারে।',
        price_range_bdt: { min: 1200, max: 2800, avg: 1950 },
        cost_breakdown: [
          { item_en: 'Diagnostic & Pressure Gauge Testing', item_bn: 'ডায়াগনসিস ও গ্যাস প্রেসার টেস্ট', cost_bdt: 400 },
          { item_en: 'Heavy Duty AC Capacitor (45/50 uF)', item_bn: 'অরিজিনাল এসি ক্যাপাসিটর পরিবর্তন', cost_bdt: 950 },
          { item_en: 'R410A / R32 Gas Top-up', item_bn: 'গ্যাস প্রেসার টপ-আপ', cost_bdt: 1200 }
        ],
        job_description_en: '1. Test capacitor capacitance microfarads with multimeter.\n2. Connect manifold gauge to check running PSI against manufacturer rating.\n3. Clean outdoor condenser coil fin blockages.',
        job_description_bn: '১. মাল্টিমিটার দিয়ে ক্যাপাসিটর মাইক্রোফ্যারাড টেস্ট করা।\n২. গ্যাস প্রেসার গেজ দিয়ে পিএসআই মাপা।\n৩. আউটডোর ইউনিটের ময়লা পরিষ্কার করা।',
        questions_to_ask_worker_en: [
          'What is the capacitance reading on the old vs new capacitor?',
          'Will you provide a 30-day cooling warranty?'
        ],
        questions_to_ask_worker_bn: [
          'নতুন ক্যাপাসিটরটি কি অরিজিনাল ব্র্যান্ডের?',
          'গ্যাস প্রেসার কত উঠেছিল তা কি গেজে দেখাতে পারবেন?'
        ]
      };
    }

    // 2. Electrical & IPS
    if (categoryId === 'electrical_ips' || cleanText.includes('electric') || cleanText.includes('spark') || cleanText.includes('fuse') || cleanText.includes('breaker') || cleanText.includes('ips') || cleanText.includes('কারেন্ট') || cleanText.includes('আগুন') || cleanText.includes('ব্রেকার') || cleanText.includes('শর্ট')) {
      return {
        issue_name_en: 'Main Circuit Breaker Overheating & Phase Terminal Arcing',
        issue_name_bn: 'মেইন সার্কিট ব্রেকারে লুজ কানেকশন ও অতিরিক্ত লোডজনিত স্পার্ক',
        category: 'electrical_ips',
        urgency: 'Emergency',
        safety_precautions_en: 'Turn off the main incoming power switch immediately. Do not touch charred wires with bare hands.',
        safety_precautions_bn: 'অবিলম্বে মেইন সুইচ বন্ধ করুন। খালি পায়ে হাত দেবেন না। ফায়ার সেফটি মেনে চলুন।',
        price_range_bdt: { min: 1800, max: 4800, avg: 3100 },
        cost_breakdown: [
          { item_en: 'Emergency Electrician On-Site Callout', item_bn: 'জরুরি ইলেকট্রিশিয়ান ভিজিট ফি', cost_bdt: 600 },
          { item_en: 'Industrial Grade 40A/63A DP MCB Breaker', item_bn: 'ব্র্যান্ডেড ডিপি সার্কিট ব্রেকার পার্টস', cost_bdt: 1600 },
          { item_en: 'High-Amperage Terminal Lugs & Phase Balancing', item_bn: 'রি-ওয়্যারিং ও কপার লাক্স ক্ল্যাম্পিং', cost_bdt: 900 }
        ],
        job_description_en: '1. Safely disconnect main load and inspect busbar scorch marks.\n2. Crimp heavy duty copper ring terminals.\n3. Install new branded MCB and verify neutral integrity with multimeter.',
        job_description_bn: '১. মেইন পাওয়ার অফ করে পুড়ে যাওয়া তারের অংশ বাদ দেওয়া।\n২. কপার লাক্স ক্ল্যাম্পিং করে নতুন ব্রেকার লাগানো।\n৩. লোড টেস্ট করে ভোল্টেজ স্ট্যাবিলিটি নিশ্চিত করা।',
        questions_to_ask_worker_en: [
          'Is the new circuit breaker genuine Havells/Schneider/ABB?',
          'Will you check earthing resistance with an earth tester?'
        ],
        questions_to_ask_worker_bn: [
          'নতুন ব্রেকারটি কি অরিজিনাল ব্র্যান্ডের?',
          'নিউট্রাল ও আর্থিং ভোল্টেজ পরীক্ষা করা হয়েছে কি?'
        ]
      };
    }

    // 3. Plumbing & Water Motors
    if (categoryId === 'plumbing_pumps' || cleanText.includes('plumb') || cleanText.includes('pipe') || cleanText.includes('water') || cleanText.includes('motor') || cleanText.includes('ট্যাপ') || cleanText.includes('পাম্প') || cleanText.includes('মোটর') || cleanText.includes('পাইপ') || cleanText.includes('পানি উঠছে না')) {
      return {
        issue_name_en: 'Water Pump Suction Cavitation & Foot Valve Air Leak',
        issue_name_bn: 'পানির মোটরে বাতাস ঢুকে পানি না উঠা ও ফুট ভালভ সমস্যা',
        category: 'plumbing_pumps',
        urgency: 'High',
        safety_precautions_en: 'Do not run the water motor dry for more than 2 minutes to prevent mechanical seal burnout.',
        safety_precautions_bn: 'পানি না উঠলে মোটর দীর্ঘক্ষণ চালিয়ে রাখবেন না, এতে মোটরের কয়েল ও সিল পুড়ে যাবে।',
        price_range_bdt: { min: 1000, max: 2800, avg: 1800 },
        cost_breakdown: [
          { item_en: 'Pump Suction Priming & Air Leak Localization', item_bn: 'মোটর প্রুনিং ও এয়ার লিকেজ সমাধান', cost_bdt: 500 },
          { item_en: 'Heavy Brass Foot Valve / Non-Return Valve', item_bn: 'ভারী পিতলের ফুট ভালভ পরিবর্তন', cost_bdt: 850 },
          { item_en: 'PPR Pipe Union Socket & Gasket Replacement', item_bn: 'ইউনিয়ন সকেট ও গ্যাসকেট লেবার', cost_bdt: 450 }
        ],
        job_description_en: '1. Inspect underground reservoir suction pipe line for air draw.\n2. Replace faulty bottom foot valve with heavy brass valve.\n3. Prime water pump chamber and verify full delivery pressure to rooftop tank.',
        job_description_bn: '১. রিজার্ভারের সাকশন পাইপে বাতাস ঢুকছে কিনা পরীক্ষা করা।\n২. নিচে ফুট ভালভ পরিবর্তন করা এবং পাম্প চেম্বার প্রাইম করা।\n৩. ছাদের ট্যাংকে পানির প্রেসার নিশ্চিত করা।',
        questions_to_ask_worker_en: [
          'Did you use Teflon tape and high-grade seal cement on the threaded joints?',
          'Is the delivery pressure normal at the rooftop tank?'
        ],
        questions_to_ask_worker_bn: [
          'পাইপের থ্রেডে পর্যাপ্ত টেফলন টেপ দেওয়া হয়েছে কি?',
          'ছাদের ট্যাংকে পানি স্বাভাবিক গতিতে পৌঁছাচ্ছে কি?'
        ]
      };
    }

    // 4. Vehicle / Motorbike / Car
    if (categoryId === 'vehicle_bike_car' || cleanText.includes('car') || cleanText.includes('bike') || cleanText.includes('motorcycle') || cleanText.includes('engine') || cleanText.includes('গাড়ি') || cleanText.includes('বাইক') || cleanText.includes('ইঞ্জিন') || cleanText.includes('ক্লাচ')) {
      return {
        issue_name_en: 'Engine Fuel Injection Inconsistency & Spark Plug Carbonization',
        issue_name_bn: 'ইঞ্জিনে তেল-বাতাস সরবরাহ ত্রুটি ও স্পার্ক প্লাগে কার্বন জমা',
        category: 'vehicle_bike_car',
        urgency: 'Medium',
        safety_precautions_en: 'Avoid aggressive throttle acceleration to avoid stalling in active traffic.',
        safety_precautions_bn: 'জোর করে পিকআপ টানবেন না, নিরাপদ স্থানে পার্ক করে মেকানিক দেখান।',
        price_range_bdt: { min: 800, max: 2400, avg: 1550 },
        cost_breakdown: [
          { item_en: 'Carburetor / Injector Ultrasonic Cleaning & Tuning', item_bn: 'কার্বুরেটর/ইনজেক্টর টিউনিং ও ক্লিন', cost_bdt: 550 },
          { item_en: 'Original Iridium Spark Plug', item_bn: 'নতুন স্পার্ক প্লাগ', cost_bdt: 500 },
          { item_en: 'Air Filter Cleaning & Tappet Clearance Setting', item_bn: 'এয়ার ফিল্টার ও ইঞ্জিন টিউনিং লেবার', cost_bdt: 500 }
        ],
        job_description_en: '1. Remove spark plug, check electrode gap and clean carbon.\n2. Clean carburetor jets with carb spray.\n3. Inspect air intake filter and adjust idle RPM.',
        job_description_bn: '১. স্পার্ক প্লাগ পরিষ্কার ও গ্যাপ ঠিক করা।\n২. কার্বুরেটর খুলে জেট পরিষ্কার করা।\n৩. এয়ার ফিল্টার ক্লিন করে সঠিক আরপিএম মিলানো।',
        questions_to_ask_worker_en: [
          'Is the spark plug heat range matching model manual?',
          'Is the fuel filter clean?'
        ],
        questions_to_ask_worker_bn: [
          'বাইকের মডেল অনুযায়ী সঠিক প্লাগ লাগানো হয়েছে কি?',
          'মাইলেজ সেটিং ঠিক করা হয়েছে কি?'
        ]
      };
    }

    // Default Generic Smart Diagnostic
    return {
      issue_name_en: 'Mechanical/Electrical Component Degradation',
      issue_name_bn: 'যন্ত্রাংশের অভ্যন্তরীণ মেকানিক্যাল বা ইলেকট্রিক্যাল ত্রুটি',
      category: categoryId || 'ac_cooling',
      urgency: 'Medium',
      safety_precautions_en: 'Isolate power supply to prevent further component strain.',
      safety_precautions_bn: 'যন্ত্রটি মেইন পাওয়ার থেকে বিচ্ছিন্ন রাখুন যাতে অতিরিক্ত ক্ষতি না হয়।',
      price_range_bdt: { min: 900, max: 2500, avg: 1650 },
      cost_breakdown: [
        { item_en: 'Specialist Comprehensive Diagnostics', item_bn: 'অভিজ্ঞ টেকনিশিয়ান ডায়াগনসিস ফি', cost_bdt: 400 },
        { item_en: 'Defective Core Part Replacement', item_bn: 'ত্রুটিযুক্ত পার্টস রিপ্লেসমেন্ট', cost_bdt: 850 },
        { item_en: 'Calibration & Performance Testing', item_bn: 'সার্ভিস ও টিউনিং লেবার', cost_bdt: 400 }
      ],
      job_description_en: '1. Conduct electrical multimeter test.\n2. Isolate malfunctioning internal sub-assembly.\n3. Install genuine replacement component and test performance.',
      job_description_bn: '১. পূর্ণাঙ্গ টেকনিক্যাল টেস্ট সম্পন্ন করা।\n২. ত্রুটিযুক্ত অংশ পরিবর্তন করা।\n৩. সার্ভিস পরবর্তী পারফরম্যান্স নিশ্চিত করা।',
      questions_to_ask_worker_en: [
        'Do you provide an on-site service warranty in Bangladesh?',
        'Are the replacement parts brand original?'
      ],
      questions_to_ask_worker_bn: [
        'কাজের পর কতদিনের সার্ভিস ওয়ারেন্টি পাবো?',
        'নতুন পার্টসগুলো কি অরিজিনাল ব্র্যান্ডের?'
      ]
    };
  }
};

window.FallbackDiagnosticEngine = FallbackDiagnosticEngine;
