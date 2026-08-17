/**
 * ServiceSense AI — Bangladesh Transparent Service Pricing Index & Calculator
 * Comprehensive standard rates to protect consumers from overcharging.
 */

const PRICE_DATABASE = [
  // AC & Cooling
  { id: 'p_ac_01', category: 'ac_cooling', nameEn: 'AC Master Jet Chemical Wash (1.0 - 2.0 Ton)', nameBn: 'এসি মাস্টার জেট কেমিক্যাল ওয়াশ (১.০ - ২.০ টন)', priceMin: 800, priceMax: 1200, unit: 'per unit', notesEn: 'Includes indoor blower, filter & outdoor jet wash', notesBn: 'ইনডোর ও আউটডোর প্রেশার জেট ওয়াশসহ' },
  { id: 'p_ac_02', category: 'ac_cooling', nameEn: 'AC Full Refrigerant (Gas) Refill R410A / R32', nameBn: 'এসি সম্পূর্ণ গ্যাস রিফিল (R410A / R32)', priceMin: 2200, priceMax: 3500, unit: 'per unit', notesEn: 'Includes vacuuming & flare leak check', notesBn: 'ভ্যাকুয়াম ও লিকেজ টেস্টিংসহ' },
  { id: 'p_ac_03', category: 'ac_cooling', nameEn: 'AC Compressor Run Capacitor Replacement', nameBn: 'এসি কম্প্রেসর স্টার্টিং ক্যাপাসিটর পরিবর্তন', priceMin: 1000, priceMax: 1800, unit: 'per job', notesEn: 'Includes part + labor + 30-day warranty', notesBn: 'অরিজিনাল পার্টস ও ৩০ দিনের ওয়ারেন্টিসহ' },
  { id: 'p_ac_04', category: 'ac_cooling', nameEn: 'Split AC Dismantling & Shifting Installation', nameBn: 'এসি স্থানান্তর ও পুনরায় সংযোগ', priceMin: 1800, priceMax: 2800, unit: 'per unit', notesEn: 'Includes hanging bracket fitting', notesBn: 'ইনডোর-আউটডোর ফিটিংসহ' },

  // Electrical & IPS
  { id: 'p_el_01', category: 'electrical_ips', nameEn: 'Main DB Box Circuit Breaker Replacement', nameBn: 'মেইন ডিস্ট্রিবিউশন বোর্ড সার্কিট ব্রেকার রিপ্লেসমেন্ট', priceMin: 600, priceMax: 1500, unit: 'per job', notesEn: 'Labor charge + heavy copper terminal crimping', notesBn: 'লেবার চার্জ ও কপার লাক্স ক্ল্যাম্পিংসহ' },
  { id: 'p_el_02', category: 'electrical_ips', nameEn: 'Complete House Electrical Short Circuit Tracing', nameBn: 'বাড়ির শর্ট সার্কিট ফল্ট ট্রেসিং ও মেরামত', priceMin: 1200, priceMax: 2500, unit: 'per apartment', notesEn: 'Using insulation multimeter testing', notesBn: 'মাল্টিমিটার দিয়ে ফল্ট লাইন নির্ণয়' },
  { id: 'p_el_03', category: 'electrical_ips', nameEn: 'IPS / Inverter Battery Servicing & Distilled Water Top-up', nameBn: 'আইপিএস ব্যাটারি সার্ভিসিং ও ডিস্টিল্ড ওয়াটার রিফিল', priceMin: 500, priceMax: 900, unit: 'per unit', notesEn: 'Gravity check with hydrometer', notesBn: 'হাইড্রোমিটার দিয়ে অ্যাসিড গ্র্যাভিটি চেক' },
  { id: 'p_el_04', category: 'electrical_ips', nameEn: 'Concealed Wall Switchboard & Socket Replacement', nameBn: 'কনসিল্ড সুইচবোর্ড ও গ্যাং সুইচ পরিবর্তন', priceMin: 250, priceMax: 450, unit: 'per point', notesEn: 'Labor only (parts extra)', notesBn: 'শুধুমাত্র ফিটিং লেবার চার্জ' },

  // Plumbing & Pumps
  { id: 'p_pl_01', category: 'plumbing_pumps', nameEn: 'Water Motor / Submersible Pump Priming & Air Bleed', nameBn: 'পানির মোটরে এয়ার লক ছোটানো ও সাকশন মেরামত', priceMin: 600, priceMax: 1200, unit: 'per job', notesEn: 'Includes foot valve inspection', notesBn: 'ফুট ভালভ ক্লিয়ারসহ' },
  { id: 'p_pl_02', category: 'plumbing_pumps', nameEn: 'Bathroom Concealed Pipe Leak Heat-Fusion Repair', nameBn: 'বাথরুমের দেয়ালের ভেতরের পাইপ লিকেজ মেরামত', priceMin: 1500, priceMax: 3200, unit: 'per point', notesEn: 'Includes PPR fusion welding & test', notesBn: 'টাইলস সাবধানে কেটে পিপিআর হট-মেল্টিংসহ' },
  { id: 'p_pl_03', category: 'plumbing_pumps', nameEn: 'Kitchen Sink & Basin Drain Line Unclogging', nameBn: 'কিচেন সিঙ্ক ও বেসিন ড্রেন ব্লক মুক্তকরণ', priceMin: 500, priceMax: 900, unit: 'per line', notesEn: 'Using mechanical snake auger', notesBn: 'ড্রেন পাইপের তেল-ময়লা পরিষ্কার' },

  // Refrigerator & Freezer
  { id: 'p_fr_01', category: 'refrigerator_freezer', nameEn: 'Non-Frost Fridge Defrost Heater & Sensor Kit', nameBn: 'নন-ফ্রস্ট ফ্রিজ ডিফ্রস্ট হিটার ও সেন্সর মেরামত', priceMin: 1400, priceMax: 2400, unit: 'per job', notesEn: 'Includes heater part + labor', notesBn: 'অরিজিনাল হিটার ও বায়োমেটালসহ' },
  { id: 'p_fr_02', category: 'refrigerator_freezer', nameEn: 'Refrigerator R600a / R134a Gas Charge & Filter', nameBn: 'ফ্রিজ গ্যাস চার্জ ও ড্রায়ার ফিল্টার পরিবর্তন', priceMin: 1800, priceMax: 2800, unit: 'per unit', notesEn: 'Includes copper tubing brazing', notesBn: 'কপার ঝালাই ও নতুন ড্রায়ার ফিল্টারসহ' },

  // Vehicle & Motorbike
  { id: 'p_vh_01', category: 'vehicle_bike_car', nameEn: 'Motorbike Master Tuning & Carburetor/Injector Wash', nameBn: 'মোটরসাইকেল মাস্টার টিউনিং ও কার্বুরেটর ক্লিন', priceMin: 500, priceMax: 900, unit: 'per bike', notesEn: 'Includes spark plug check & tappet set', notesBn: 'প্লাগ চেক, চেইন টাইট ও এয়ার ফিল্টার ওয়াশ' },
  { id: 'p_vh_02', category: 'vehicle_bike_car', nameEn: 'Car OBD-2 Computer Diagnostic Scan & Report', nameBn: 'গাড়ির ওবিডি-২ কম্পিউটার স্ক্যান ও ফল্ট ক্লিয়ারেন্স', priceMin: 1000, priceMax: 1800, unit: 'per scan', notesEn: 'Includes engine, transmission, ABS fault check', notesBn: 'ইঞ্জিন, এবিএস ও হাইব্রিড সিস্টেম স্ক্যান' }
];

const PriceIndex = {
  renderPriceTable(containerId, filterCategory = 'all', searchQuery = '') {
    const container = document.getElementById(containerId);
    if (!container) return;

    const lang = I18N.currentLang || 'en';
    const query = (searchQuery || '').toLowerCase().trim();

    const filtered = PRICE_DATABASE.filter(item => {
      const matchCat = filterCategory === 'all' || item.category === filterCategory;
      const matchSearch = !query || 
        item.nameEn.toLowerCase().includes(query) || 
        item.nameBn.toLowerCase().includes(query) || 
        item.notesEn.toLowerCase().includes(query) || 
        item.notesBn.toLowerCase().includes(query);
      return matchCat && matchSearch;
    });

    if (filtered.length === 0) {
      container.innerHTML = `
        <div style="padding: 2.5rem; text-align: center; color: var(--text-muted);">
          <p>${lang === 'bn' ? 'কোনো সার্ভিস রেট পাওয়া যায়নি।' : 'No pricing records matched your search.'}</p>
        </div>
      `;
      return;
    }

    const html = `
      <table class="price-table">
        <thead>
          <tr>
            <th>${lang === 'bn' ? 'সার্ভিসের বিবরণ' : 'Service Description'}</th>
            <th>${lang === 'bn' ? 'ন্যায্য রেট রেঞ্জ (টাকা)' : 'Fair Price Range (BDT)'}</th>
            <th>${lang === 'bn' ? 'ভিত্তি' : 'Unit'}</th>
            <th>${lang === 'bn' ? 'অন্তর্ভুক্ত সুবিধা ও শর্ত' : 'Scope & Inclusions'}</th>
          </tr>
        </thead>
        <tbody>
          ${filtered.map(item => `
            <tr>
              <td class="service-name-cell">
                <div>${lang === 'bn' ? item.nameBn : item.nameEn}</div>
              </td>
              <td>
                <span class="price-tag-badge">৳${item.priceMin.toLocaleString()} – ৳${item.priceMax.toLocaleString()}</span>
              </td>
              <td><span style="font-size: 0.8rem; color: var(--text-muted);">${item.unit}</span></td>
              <td style="font-size: 0.85rem;">${lang === 'bn' ? item.notesBn : item.notesEn}</td>
            </tr>
          `).join('')}
        </tbody>
      </table>
    `;

    container.innerHTML = html;
  }
};

window.PriceIndex = PriceIndex;
