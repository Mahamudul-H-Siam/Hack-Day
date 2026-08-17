/**
 * ServiceSense AI — Internationalization (English & বাংলা)
 * Clean, accurate translations for Bangladesh market
 */

const I18N = {
  currentLang: 'en',
  
  translations: {
    en: {
      appName: 'ServiceSense AI',
      tagline: 'AI-Powered Service Advisor for Bangladesh',
      heroPill: '⚡ Powered by Google Gemini Multimodal AI',
      heroTitle: 'Instant Problem Diagnosis & <span class="highlight">Verified Service Matching</span>',
      heroSubtitle: 'Describe the issue or upload a photo of your AC, fridge, vehicle, or electrical system. Get instant technical root cause, fair Bangladesh price estimates, and top-rated verified technicians.',
      
      tabAiDiag: 'AI Advisor',
      tabSymptomWizard: 'Symptom Guide',
      tabPriceIndex: 'Market Rates (৳)',
      tabFindPros: 'Verified Pros',
      tabTracker: 'Live Tracker',
      tabJoinPro: 'Become a Pro',

      photoUploadTitle: 'Upload or Drop Photo of the Problem',
      photoUploadSub: 'Supports JPG, PNG, WEBP (Max 10MB)',
      btnCamera: 'Take Photo',
      btnPresets: 'Try Sample Preset',
      removePhoto: 'Remove',
      
      problemDescLabel: 'Describe the issue (English, বাংলা, or Banglish):',
      problemDescPlaceholder: 'e.g., The AC compressor starts with a clicking sound, runs for 2 minutes, but room is not getting cold...',
      voiceTooltip: 'Click to speak problem in Bangla or English',
      
      categoryLabel: 'Service Category (Optional):',
      autoDetectCat: '✨ Auto-Detect with AI',
      
      quickScenariosLabel: 'Try 1-Click Test Scenarios:',
      btnAnalyze: 'Analyze Problem with AI',
      btnAnalyzing: 'Analyzing with Multimodal AI...',
      
      diagResultsTitle: 'AI Diagnostic Assessment',
      diagResultsSubtitle: 'Generated using Gemini Multimodal Analysis for Bangladesh Market',
      urgencyHigh: 'High Urgency',
      urgencyMed: 'Moderate Urgency',
      urgencyLow: 'Minor Maintenance',
      urgencyHazard: '⚠️ Critical Safety Hazard',
      
      safetyAlertHeader: 'Safety Precaution & Immediate Action',
      estPriceHeader: 'Transparent Estimated Price Range',
      laborCost: 'Standard Labor',
      inspectionFee: 'Inspection & Call-out',
      partsEstimate: 'Estimated Parts / Gas',
      
      rootCauseHeader: 'Technical Root Cause Analysis',
      jobScopeHeader: 'Structured Job Description for Technician',
      btnCopyScope: 'Copy Scope',
      scopeCopied: 'Copied to Clipboard!',
      questionsHeader: 'Questions to Ask the Technician on Arrival',
      
      matchedWorkersHeader: 'Recommended Verified Technicians',
      sortMatch: 'Best Match',
      sortRating: 'Highest Rating',
      sortDistance: 'Nearest to You',
      sortPrice: 'Lowest Cost',
      
      btnBookNow: 'Book Technician',
      btnCall: 'Call Pro',
      btnChat: 'Chat',
      
      // Wizard
      wizardTitle: 'Interactive Diagnostic Wizard',
      wizardSub: 'Step-by-step troubleshooting assistant when you don\'t have a photo',
      
      // Price Index
      priceIndexTitle: 'Bangladesh Transparent Service Pricing',
      priceIndexSub: 'Verified standard rates across Dhaka, Chittagong, and major cities',
      searchPricePlaceholder: 'Search service (e.g., AC Master Service, Gas Refill, Water Motor rewiring)...',
      
      // Booking & Tracking
      dispatchTitle: 'Live Service Dispatch & Tracking',
      dispatchSub: 'Real-time GPS status and job lifecycle for Bangladesh households',
      warrantyTitle: 'ServiceSense 30-Day Digital Warranty',
      
      // Footer
      footerTagline: 'Empowering homeowners, vehicle owners & businesses across Bangladesh with AI transparency and verified skilled technicians.',
      footerRights: '© 2026 ServiceSense AI Bangladesh. All rights reserved.'
    },

    bn: {
      appName: 'সার্ভিস-সেন্স এআই',
      tagline: 'বাংলাদেশের জন্য এআই-চালিত সার্ভিস অ্যাডভাইজার',
      heroPill: '⚡ গুগল জেমিনাই মাল্টিমোডাল এআই দ্বারা পরিচালিত',
      heroTitle: 'সঠিক সমস্যা নির্ণয় এবং <span class="highlight">ভেরিফায়েড টেকনিশিয়ান ম্যাচিং</span>',
      heroSubtitle: 'আপনার এসি, ফ্রিজ, বাইক, গাড়ি বা ইলেকট্রিক লাইনের ছবি তুলুন অথবা বাংলায় সমস্যাটি লিখুন। নিমেষেই জানুন আসল ত্রুটি, ন্যায্য বাজারদর (৳) এবং ডাকুন বিশ্বস্ত ভেরিফায়েড টেকনিশিয়ান।',
      
      tabAiDiag: 'এআই ডায়াগনসিস',
      tabSymptomWizard: 'সমস্যা গাইড',
      tabPriceIndex: 'বাজারদর তালিকা (৳)',
      tabFindPros: 'ভেরিফায়েড টেকনিশিয়ান',
      tabTracker: 'লাইভ ট্র্যাকার',
      tabJoinPro: 'টেকনিশিয়ান হাব',

      photoUploadTitle: 'নষ্ট যন্ত্রাংশ বা সমস্যার ছবি আপলোড করুন',
      photoUploadSub: 'JPG, PNG, WEBP সাপোর্ট করে (সর্বোচ্চ ১০ এমবি)',
      btnCamera: 'ছবি তুলুন',
      btnPresets: 'ডেমো নমুনা',
      removePhoto: 'মুছুন',
      
      problemDescLabel: 'সমস্যার বিবরণ লিখুন (বাংলা, ইংরেজি বা বাংলিশ):',
      problemDescPlaceholder: 'যেমন: এসি চলছে কিন্তু বাতাস ঠান্ডা হচ্ছে না, আউটডোর ইউনিট থেকে খটখট শব্দ আসছে...',
      voiceTooltip: 'মুখে বলে সমস্যা রেকর্ড করতে ক্লিক করুন',
      
      categoryLabel: 'সার্ভিস ক্যাটাগরি (ঐচ্ছিক):',
      autoDetectCat: '✨ এআই স্বয়ংক্রিয়ভাবে শনাক্ত করবে',
      
      quickScenariosLabel: '১-ক্লিকে টেস্ট ডেমো দেখুন:',
      btnAnalyze: 'এআই দিয়ে বিশ্লেষণ করুন',
      btnAnalyzing: 'এআই দিয়ে পুঙ্খানুপুঙ্খ বিশ্লেষণ চলছে...',
      
      diagResultsTitle: 'এআই টেকনিক্যাল ডায়াগনস্টিক রিপোর্ট',
      diagResultsSubtitle: 'বাংলাদেশ মার্কেট ডাটা ও জেমিনাই মাল্টিমোডাল এআই দ্বারা প্রস্তুতকৃত',
      urgencyHigh: 'জরুরি মেরামত প্রয়োজন',
      urgencyMed: 'মাঝারি জরুরি',
      urgencyLow: 'সাধারণ রক্ষণাবেক্ষণ',
      urgencyHazard: '⚠️ বিপজ্জনক বৈদ্যুতিক ঝুঁকি',
      
      safetyAlertHeader: 'জরুরি নিরাপত্তা সতর্কতা ও করণীয়',
      estPriceHeader: 'ন্যায্য আনুমানিক খরচ (টাকা ৳)',
      laborCost: 'টেকনিশিয়ান লেবার চার্জ',
      inspectionFee: 'ভিজিট ও ডায়াগনসিস ফি',
      partsEstimate: 'সম্ভাব্য পার্টস / গ্যাস খরচ',
      
      rootCauseHeader: 'আসল প্রযুক্তিগত ত্রুটির কারণ',
      jobScopeHeader: 'টেকনিশিয়ানের জন্য কাজের সুনির্দিষ্ট তালিকা (Job Scope)',
      btnCopyScope: 'কাজের তালিকা কপি করুন',
      scopeCopied: 'ক্লিপবোর্ডে কপি করা হয়েছে!',
      questionsHeader: 'টেকনিশিয়ান আসলে যে প্রশ্নগুলো জিজ্ঞাসা করবেন',
      
      matchedWorkersHeader: 'আপনার এলাকার সেরা ভেরিফায়েড টেকনিশিয়ান',
      sortMatch: 'সর্বোচ্চ ম্যাচ স্কোর',
      sortRating: 'সেরা রেটিং',
      sortDistance: 'নিকটতম দূরত্ব',
      sortPrice: 'কম খরচ',
      
      btnBookNow: 'টেকনিশিয়ান বুক করুন',
      btnCall: 'কল করুন',
      btnChat: 'চ্যাট',
      
      wizardTitle: 'ইন্টারেক্টিভ সমস্যা সমাধান গাইড',
      wizardSub: 'ছবি না থাকলে ধাপভিত্তিক প্রশ্নের মাধ্যমে সঠিক ত্রুটি জানুন',
      
      priceIndexTitle: 'বাংলাদেশে সার্ভিস ও মেরামতের ন্যায্য মূল্য তালিকা',
      priceIndexSub: 'ঢাকা ও প্রধান শহরের যাচাইকৃত রেট কার্ড — অতিরিক্ত চার্জ থেকে বাঁচুন',
      searchPricePlaceholder: 'সার্ভিস খুঁজুন (যেমন: এসি মাস্টার সার্ভিস, গ্যাস রিফিল, পানির মোটর ওয়্যারিং)...',
      
      dispatchTitle: 'লাইভ টেকনিশিয়ান ট্র্যাকিং ও আপডেট',
      dispatchSub: 'রিয়েল-টাইম জিপিএস ট্র্যাকিং ও সার্ভিস আপডেট',
      warrantyTitle: 'সার্ভিস-সেন্স ৩০ দিনের ডিজিটাল ওয়ারেন্টি কার্ড',
      
      footerTagline: 'বাংলাদেশের গৃহস্থালি, যানবাহন ও ব্যবসায়ীদের জন্য এআই-চালিত স্বচ্ছ ও বিশ্বস্ত সার্ভিস প্ল্যাটফর্ম।',
      footerRights: '© ২০২৬ সার্ভিস-সেন্স এআই বাংলাদেশ। সর্বস্বত্ব সংরক্ষিত।'
    }
  },

  get(key) {
    const lang = this.currentLang || 'en';
    if (this.translations[lang] && this.translations[lang][key]) {
      return this.translations[lang][key];
    }
    return this.translations['en'][key] || key;
  },

  setLang(lang) {
    this.currentLang = lang === 'bn' ? 'bn' : 'en';
    localStorage.setItem(CONFIG.STORAGE_KEYS.LANGUAGE, this.currentLang);
    document.body.classList.toggle('lang-bn', this.currentLang === 'bn');
    document.documentElement.lang = this.currentLang;
    this.updateDom();
  },

  updateDom() {
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      const val = this.get(key);
      if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
        if (el.hasAttribute('placeholder')) {
          el.setAttribute('placeholder', val);
        }
      } else {
        el.innerHTML = val;
      }
    });

    // Update buttons
    const langBtn = document.getElementById('btnLangToggle');
    if (langBtn) {
      langBtn.textContent = this.currentLang === 'en' ? 'বাংলা' : 'EN';
    }
  }
};

window.I18N = I18N;
