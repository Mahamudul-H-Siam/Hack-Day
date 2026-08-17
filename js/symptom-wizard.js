/**
 * ServiceSense AI — Interactive Symptom Decision Tree Wizard
 * Guides the user step-by-step to isolate appliance/electrical/vehicle failures
 */

const SymptomWizard = {
  currentStep: 1,
  selectedCategory: null,
  selectedSymptom: null,
  selectedCondition: null,

  categories: [
    { id: 'ac_cooling', nameEn: 'AC & Air Conditioner', nameBn: 'এসি ও এয়ার কুলার', icon: '❄️', descEn: 'Cooling, ice, water leak, fan issues', descBn: 'ঠান্ডা না হওয়া, বরফ জমা, পানি পড়া' },
    { id: 'electrical_ips', nameEn: 'Electrical & IPS / Solar', nameBn: 'ইলেকট্রিক ও আইপিএস/সোলার', icon: '⚡', descEn: 'Sparks, breaker trip, light flicker', descBn: 'স্পার্ক, ব্রেকার ট্রিপ, লাইট টিমটিম' },
    { id: 'plumbing_pumps', nameEn: 'Plumbing & Water Motors', nameBn: 'প্লাম্বিং ও পানির মোটর', icon: '🔧', descEn: 'Motor not pumping, leak, low pressure', descBn: 'পানি না উঠা, পাইপ লিকেজ, ট্যাপ নষ্ট' },
    { id: 'refrigerator_freezer', nameEn: 'Fridge & Deep Freezer', nameBn: 'ফ্রিজ ও ডিপ ফ্রিজার', icon: '🧊', descEn: 'Freezer ice build-up, lower chamber warm', descBn: 'বরফ আটকে যাওয়া, নিচ ঠান্ডা না হওয়া' },
    { id: 'vehicle_bike_car', nameEn: 'Motorbike & Car Mechanic', nameBn: 'বাইক ও কার মেকানিক', icon: '🚗', descEn: 'Engine jerk, black smoke, starting trouble', descBn: 'পিকআপ না নেওয়া, কালো ধোঁয়া, স্টার্ট সমস্যা' }
  ],

  symptomsMap: {
    ac_cooling: [
      { id: 'ac_sym_1', titleEn: 'Blowing Normal/Warm Air', titleBn: 'বাতাস আসছে কিন্তু ঠান্ডা হচ্ছে না', descEn: 'Fan runs inside, but temperature does not drop', descBn: 'ইনডোর ফ্যান ঘোরে কিন্তু রুম ঠান্ডা হয় না' },
      { id: 'ac_sym_2', titleEn: 'Water Dripping from Indoor Unit', titleBn: 'ইনডোর ইউনিট থেকে পানি পড়ছে', descEn: 'Drops water onto wall or floor inside room', descBn: 'দেয়াল বা ফ্লোরে টপটপ করে পানি পড়ছে' },
      { id: 'ac_sym_3', titleEn: 'Ice Buildup on Outdoor Copper Pipes', titleBn: 'আউটডোরের তামার পাইপে বরফ জমেছে', descEn: 'White frost layer on thin or thick copper pipe', descBn: 'বাইরের তামার পাইপ সাদা বরফে ঢেকে গেছে' },
      { id: 'ac_sym_4', titleEn: 'Loud Rattling / Squeaking Noise', titleBn: 'বিকট খটখট বা কিঁচকিঁচ শব্দ', descEn: 'Vibration noise from indoor blower or outdoor compressor', descBn: 'ইনডোর ব্লোয়ার বা আউটডোরে অতিরিক্ত কাঁপন' }
    ],
    electrical_ips: [
      { id: 'el_sym_1', titleEn: 'Circuit Breaker Trips When Turning on Load', titleBn: 'লোড দিলেই সার্কিট ব্রেকার পড়ে যায়', descEn: 'MCB switches off repeatedly after a few minutes', descBn: 'এসি বা গিজার অন করলেই মেইন ব্রেকার ট্রিপ করে' },
      { id: 'el_sym_2', titleEn: 'Burning Plastic Smell & Spark from Switchboard', titleBn: 'সুইচবোর্ডে পোড়া গন্ধ ও আগুনের ফুলকি', descEn: 'Hot wall plate with charred smell or sparks', descBn: 'সুইচবোর্ড অতিরিক্ত গরম ও ফুলকি বের হয়' },
      { id: 'el_sym_3', titleEn: 'IPS Overload / Continuous Alarm Beeping', titleBn: 'আইপিএস ক্রমাগত বিপ বিপ অ্যালার্ম দিচ্ছে', descEn: 'IPS beeps and does not switch to battery backup', descBn: 'বিদ্যুৎ গেলে আইপিএস ব্যাকআপ দিচ্ছে না' }
    ],
    plumbing_pumps: [
      { id: 'pl_sym_1', titleEn: 'Water Motor Runs but Rooftop Tank Does Not Fill', titleBn: 'মোটর ঘুরছে কিন্তু ছাদে পানি উঠছে না', descEn: 'Motor sounds normal or runs hot, but 0 water flow', descBn: 'মোটর চলে কিন্তু পাইপ দিয়ে পানি আসছে না' },
      { id: 'pl_sym_2', titleEn: 'Concealed Bathroom Wall Dampness / Seepage', titleBn: 'বাথরুমের দেয়ালে স্যাঁতসেঁতে ড্যাম্পিং', descEn: 'Water stains spreading to adjacent room wall paint', descBn: 'দেয়ালের ভেতর পাইপ লিকেজে রং নষ্ট হচ্ছে' },
      { id: 'pl_sym_3', titleEn: 'Low Water Flow in Overhead Shower / Faucets', titleBn: 'ঝরনা ও ট্যাপে পানির প্রেসার অত্যন্ত কম', descEn: 'Trickling water flow despite full tank', descBn: 'ছাদে পানি থাকা সত্ত্বেও ট্যাপে গতি নেই' }
    ],
    refrigerator_freezer: [
      { id: 'fr_sym_1', titleEn: 'Top Freezer Freezing, Bottom Chamber Warm', titleBn: 'ডিপে বরফ হচ্ছে কিন্তু নরমাল চেম্বার গরম', descEn: 'Defrost issue blocking cold airflow down below', descBn: 'নিচের চেম্বারে বাতাস যেতে পারছে না' },
      { id: 'fr_sym_2', titleEn: 'Continuous Running Without Auto-Cut Off', titleBn: 'কম্প্রেসর একটানা চলছে, অটো কাট হচ্ছে না', descEn: 'Compressor stays extremely hot without cycling off', descBn: 'ফ্রিজের দুই পাশ অতিরিক্ত গরম হয়ে থাকে' }
    ],
    vehicle_bike_car: [
      { id: 'vh_sym_1', titleEn: 'Engine Stuttering & Misfire on Throttle', titleBn: 'এক্সিলারেটরে টান দিলে ঝাঁকুনি দেয়', descEn: 'Jerking movement, poor mileage and black exhaust smoke', descBn: 'পিকআপ না নিয়ে ধোঁয়া ছাড়ছে ও তেল বেশি খাচ্ছে' },
      { id: 'vh_sym_2', titleEn: 'Self Starter Clicking but Engine Not Cranking', titleBn: 'সেলফ স্টার্ট দিলে কটকট শব্দ করে স্টার্ট হয় না', descEn: 'Battery or starter relay solenoid issue', descBn: 'ব্যাটারি বা সেলফ মোটরে কার্বন জমে যাওয়া' }
    ]
  },

  renderWizard(containerId) {
    const container = document.getElementById(containerId);
    if (!container) return;

    const lang = I18N.currentLang || 'en';

    let contentHtml = '';

    if (this.currentStep === 1) {
      contentHtml = `
        <div class="wizard-header text-center mb-4">
          <h3>${lang === 'bn' ? 'ধাপ ১: সার্ভিস ক্যাটাগরি নির্বাচন করুন' : 'Step 1: Select Equipment Category'}</h3>
          <p>${lang === 'bn' ? 'কোন যন্ত্রাংশ বা সার্ভিসে সমস্যা হচ্ছে?' : 'Which appliance or system requires diagnosis?'}</p>
        </div>
        <div class="wizard-options-grid">
          ${this.categories.map(cat => `
            <div class="wizard-opt-btn ${this.selectedCategory === cat.id ? 'selected' : ''}" onclick="SymptomWizard.selectCategory('${cat.id}')">
              <div class="wizard-opt-icon">${cat.icon}</div>
              <div class="wizard-opt-title">${lang === 'bn' ? cat.nameBn : cat.nameEn}</div>
              <div class="wizard-opt-desc">${lang === 'bn' ? cat.descBn : cat.descEn}</div>
            </div>
          `).join('')}
        </div>
      `;
    } else if (this.currentStep === 2) {
      const symptoms = this.symptomsMap[this.selectedCategory] || [];
      contentHtml = `
        <div class="wizard-header text-center mb-4">
          <button class="btn-secondary mb-2" onclick="SymptomWizard.goToStep(1)">← ${lang === 'bn' ? 'আগের ধাপ' : 'Back to Categories'}</button>
          <h3>${lang === 'bn' ? 'ধাপ ২: সুনির্দিষ্ট লক্ষণ বা আচরণ বাছাই করুন' : 'Step 2: What is the primary symptom?'}</h3>
          <p>${lang === 'bn' ? 'যন্ত্রটি চালানোর সময় কী ঘটছে?' : 'Select what happens when operating the system'}</p>
        </div>
        <div class="wizard-options-grid">
          ${symptoms.map(sym => `
            <div class="wizard-opt-btn ${this.selectedSymptom === sym.id ? 'selected' : ''}" onclick="SymptomWizard.selectSymptom('${sym.id}')">
              <div class="wizard-opt-title">${lang === 'bn' ? sym.titleBn : sym.titleEn}</div>
              <div class="wizard-opt-desc">${lang === 'bn' ? sym.descBn : sym.descEn}</div>
            </div>
          `).join('')}
        </div>
      `;
    }

    container.innerHTML = contentHtml;
  },

  selectCategory(catId) {
    this.selectedCategory = catId;
    this.currentStep = 2;
    this.renderWizard('wizardContainer');
  },

  selectSymptom(symId) {
    this.selectedSymptom = symId;
    // Auto populate the main problem input with the selected wizard details and run analysis
    const cat = this.categories.find(c => c.id === this.selectedCategory);
    const sym = (this.symptomsMap[this.selectedCategory] || []).find(s => s.id === symId);

    if (sym && window.App) {
      const desc = I18N.currentLang === 'bn' 
        ? `${cat.nameBn}: ${sym.titleBn}। বিস্তারিত: ${sym.descBn}।` 
        : `${cat.nameEn}: ${sym.titleEn}. Details: ${sym.descEn}.`;

      window.App.populateAndDiagnose({
        text: desc,
        categoryId: this.selectedCategory
      });
    }
  },

  goToStep(step) {
    this.currentStep = step;
    this.renderWizard('wizardContainer');
  }
};

window.SymptomWizard = SymptomWizard;
