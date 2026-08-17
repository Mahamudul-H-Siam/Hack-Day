/**
 * ServiceSense AI — Core Application Controller
 * Handles UI events, multimodal diagnosis execution, image annotation pins, speech-to-text, and view state.
 */

const App = {
  currentTab: 'ai_diag',
  currentLocationId: 'dhaka_dhanmondi',
  uploadedImageBase64: null,
  uploadedImageMime: 'image/jpeg',
  selectedPresetId: null,
  latestDiagnosis: null,
  speechRecognition: null,
  isRecordingVoice: false,
  annotationPinPos: null,

  init() {
    this.loadSavedPreferences();
    this.initLocationSelector();
    this.initEventListeners();
    this.initPresetsUI();
    this.initSpeechRecognition();
    I18N.setLang(localStorage.getItem(CONFIG.STORAGE_KEYS.LANGUAGE) || 'en');
    this.updateApiKeyStatusUI();

    if (window.PriceIndex) {
      window.PriceIndex.renderPriceTable('priceTableContainer', 'all', '');
    }

    if (window.SymptomWizard) {
      window.SymptomWizard.renderWizard('wizardContainer');
    }

    this.renderTechnicianDirectory();
  },

  loadSavedPreferences() {
    const savedTheme = localStorage.getItem(CONFIG.STORAGE_KEYS.THEME) || 'light';
    document.documentElement.setAttribute('data-theme', savedTheme);

    const savedLoc = localStorage.getItem(CONFIG.STORAGE_KEYS.SAVED_LOCATION);
    if (savedLoc) this.currentLocationId = savedLoc;
  },

  toggleTheme() {
    const current = document.documentElement.getAttribute('data-theme') || 'light';
    const next = current === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    localStorage.setItem(CONFIG.STORAGE_KEYS.THEME, next);
  },

  getCurrentLocation() {
    return CONFIG.LOCATIONS_BD.find(l => l.id === this.currentLocationId) || CONFIG.LOCATIONS_BD[0];
  },

  initLocationSelector() {
    const select = document.getElementById('locationSelect');
    if (!select) return;

    select.innerHTML = CONFIG.LOCATIONS_BD.map(loc => `
      <option value="${loc.id}" ${loc.id === this.currentLocationId ? 'selected' : ''}>
        ${I18N.currentLang === 'bn' ? loc.nameBn : loc.nameEn}
      </option>
    `).join('');

    select.addEventListener('change', (e) => {
      this.currentLocationId = e.target.value;
      localStorage.setItem(CONFIG.STORAGE_KEYS.SAVED_LOCATION, this.currentLocationId);
      this.showToast(I18N.currentLang === 'bn' ? 'এলাকা পরিবর্তন করা হয়েছে।' : 'Location updated.', 'info');
      if (this.latestDiagnosis) {
        this.renderWorkerRecommendations(this.latestDiagnosis);
      }
      this.renderTechnicianDirectory();
    });
  },

  initPresetsUI() {
    const container = document.getElementById('presetChipsContainer');
    if (!container) return;

    const lang = I18N.currentLang || 'en';

    container.innerHTML = PRESETS_DATA.map(preset => `
      <button type="button" class="preset-chip" onclick="App.applyPreset('${preset.id}')">
        <span class="preset-icon">${preset.icon}</span>
        <span>${lang === 'bn' ? preset.titleBn : preset.titleEn}</span>
      </button>
    `).join('');
  },

  applyPreset(presetId) {
    const preset = PRESETS_DATA.find(p => p.id === presetId);
    if (!preset) return;

    this.selectedPresetId = presetId;
    const lang = I18N.currentLang || 'en';

    const textarea = document.getElementById('problemDescription');
    if (textarea) {
      textarea.value = lang === 'bn' ? preset.descriptionBn : preset.descriptionEn;
    }

    const catSelect = document.getElementById('categorySelect');
    if (catSelect) {
      catSelect.value = preset.category;
    }

    this.uploadedImageBase64 = preset.imageSvg;
    this.uploadedImageMime = 'image/svg+xml';
    this.renderImagePreview(preset.imageSvg, preset.titleEn);

    this.showToast(lang === 'bn' ? 'ডেমো পরিস্থিতি লোড হয়েছে!' : 'Preset scenario loaded!', 'info');
  },

  renderImagePreview(src, name) {
    const previewContainer = document.getElementById('imagePreviewContainer');
    const uploadDefault = document.getElementById('uploadZoneDefault');
    const previewImg = document.getElementById('imagePreviewImg');
    const previewName = document.getElementById('imagePreviewName');

    if (previewContainer && uploadDefault && previewImg) {
      previewImg.src = src;
      if (previewName) previewName.textContent = name || 'Uploaded Photo';
      previewContainer.style.display = 'block';
      uploadDefault.style.display = 'none';
    }
  },

  clearImageUpload() {
    this.uploadedImageBase64 = null;
    this.selectedPresetId = null;
    this.annotationPinPos = null;
    const previewContainer = document.getElementById('imagePreviewContainer');
    const uploadDefault = document.getElementById('uploadZoneDefault');
    const fileInput = document.getElementById('fileUploadInput');
    const pin = document.getElementById('annotationMarkerPin');

    if (previewContainer && uploadDefault) {
      previewContainer.style.display = 'none';
      uploadDefault.style.display = 'flex';
    }
    if (fileInput) fileInput.value = '';
    if (pin) pin.style.display = 'none';
  },

  initEventListeners() {
    const dropzone = document.getElementById('photoDropzone');
    const fileInput = document.getElementById('fileUploadInput');

    if (dropzone && fileInput) {
      dropzone.addEventListener('click', (e) => {
        // If an image is already showing, place an annotation marker pin
        const previewContainer = document.getElementById('imagePreviewContainer');
        if (previewContainer && previewContainer.style.display === 'block') {
          const rect = previewContainer.getBoundingClientRect();
          const x = ((e.clientX - rect.left) / rect.width) * 100;
          const y = ((e.clientY - rect.top) / rect.height) * 100;
          this.placeAnnotationPin(x, y);
          return;
        }

        if (!e.target.closest('#imagePreviewContainer') && !e.target.closest('.btn-upload-sub')) {
          fileInput.click();
        }
      });

      dropzone.addEventListener('dragover', (e) => {
        e.preventDefault();
        dropzone.classList.add('dragover');
      });

      dropzone.addEventListener('dragleave', () => {
        dropzone.classList.remove('dragover');
      });

      dropzone.addEventListener('drop', (e) => {
        e.preventDefault();
        dropzone.classList.remove('dragover');
        if (e.dataTransfer.files && e.dataTransfer.files[0]) {
          this.handleFileSelect(e.dataTransfer.files[0]);
        }
      });

      fileInput.addEventListener('change', (e) => {
        if (e.target.files && e.target.files[0]) {
          this.handleFileSelect(e.target.files[0]);
        }
      });
    }

    const priceSearch = document.getElementById('priceSearchInput');
    const priceCatFilter = document.getElementById('priceCatFilter');

    if (priceSearch) {
      priceSearch.addEventListener('input', (e) => {
        const cat = priceCatFilter ? priceCatFilter.value : 'all';
        PriceIndex.renderPriceTable('priceTableContainer', cat, e.target.value);
      });
    }

    if (priceCatFilter) {
      priceCatFilter.addEventListener('change', (e) => {
        const q = priceSearch ? priceSearch.value : '';
        PriceIndex.renderPriceTable('priceTableContainer', e.target.value, q);
      });
    }
  },

  placeAnnotationPin(xPercent, yPercent) {
    const pin = document.getElementById('annotationMarkerPin');
    if (!pin) return;
    this.annotationPinPos = { x: xPercent, y: yPercent };
    pin.style.left = `${xPercent}%`;
    pin.style.top = `${yPercent}%`;
    pin.style.display = 'block';

    const lang = I18N.currentLang || 'en';
    this.showToast(lang === 'bn' ? 'সমস্যার জায়গায় পিন বসানো হয়েছে!' : 'Diagnostic focus pin marked!', 'info');
  },

  handleFileSelect(file) {
    if (!file.type.startsWith('image/')) {
      this.showToast(I18N.currentLang === 'bn' ? 'অনুগ্রহ করে শুধুমাত্র ছবি ফাইল আপলোড করুন।' : 'Please upload a valid image file.', 'error');
      return;
    }

    this.uploadedImageMime = file.type;
    this.selectedPresetId = null;

    const reader = new FileReader();
    reader.onload = (e) => {
      this.uploadedImageBase64 = e.target.result;
      this.renderImagePreview(e.target.result, file.name);
      this.showToast(I18N.currentLang === 'bn' ? 'ছবি আপলোড হয়েছে!' : 'Photo uploaded successfully!', 'success');
    };
    reader.readAsDataURL(file);
  },

  initSpeechRecognition() {
    const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (SpeechRec) {
      this.speechRecognition = new SpeechRec();
      this.speechRecognition.continuous = false;
      this.speechRecognition.interimResults = false;

      this.speechRecognition.onresult = (event) => {
        const transcript = event.results[0][0].transcript;
        const textarea = document.getElementById('problemDescription');
        if (textarea) {
          textarea.value = (textarea.value ? textarea.value + ' ' : '') + transcript;
        }
        this.stopVoiceRecording();
        this.showToast(I18N.currentLang === 'bn' ? 'ভয়েস গ্রহণ করা হয়েছে!' : 'Voice input captured!', 'success');
      };

      this.speechRecognition.onerror = (event) => {
        console.warn('Speech recognition error:', event.error);
        this.stopVoiceRecording();
      };

      this.speechRecognition.onend = () => {
        this.stopVoiceRecording();
      };
    }
  },

  toggleVoiceInput() {
    if (!this.speechRecognition) {
      this.showToast(I18N.currentLang === 'bn' ? 'আপনার ব্রাউজারে ভয়েস সাপোর্ট নেই।' : 'Voice input not supported in this browser.', 'info');
      return;
    }

    if (this.isRecordingVoice) {
      this.speechRecognition.stop();
      this.stopVoiceRecording();
    } else {
      const lang = I18N.currentLang === 'bn' ? 'bn-BD' : 'en-US';
      this.speechRecognition.lang = lang;
      try {
        this.speechRecognition.start();
        this.isRecordingVoice = true;
        const btn = document.getElementById('voiceInputBtn');
        if (btn) btn.classList.add('recording');
        this.showToast(I18N.currentLang === 'bn' ? 'শুনছি... সমস্যাটি বলুন' : 'Listening... describe your problem', 'info');
      } catch (err) {
        console.error('Speech start failed:', err);
      }
    }
  },

  stopVoiceRecording() {
    this.isRecordingVoice = false;
    const btn = document.getElementById('voiceInputBtn');
    if (btn) btn.classList.remove('recording');
  },

  triggerCameraSnapshot() {
    const fileInput = document.getElementById('fileUploadInput');
    if (fileInput) {
      fileInput.setAttribute('capture', 'environment');
      fileInput.click();
    }
  },

  populateAndDiagnose({ text, categoryId }) {
    this.switchTab('ai_diag');
    const textarea = document.getElementById('problemDescription');
    if (textarea) textarea.value = text;

    const catSelect = document.getElementById('categorySelect');
    if (catSelect && categoryId) catSelect.value = categoryId;

    this.runAiDiagnosis();
  },

  async runAiDiagnosis() {
    const textarea = document.getElementById('problemDescription');
    const catSelect = document.getElementById('categorySelect');
    const text = textarea ? textarea.value.trim() : '';
    const categoryId = catSelect ? catSelect.value : '';

    if (!text && !this.uploadedImageBase64) {
      this.showToast(I18N.currentLang === 'bn' ? 'অনুগ্রহ করে সমস্যার বিবরণ লিখুন অথবা একটি ছবি আপলোড করুন।' : 'Please describe the issue or upload a photo.', 'error');
      return;
    }

    const submitBtn = document.getElementById('btnSubmitAnalyze');
    const resultsSection = document.getElementById('resultsSection');

    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.innerHTML = `
        <span class="animate-spin">⚙️</span>
        <span>${I18N.get('btnAnalyzing')}</span>
      `;
    }

    try {
      const response = await GeminiServiceAdvisor.diagnoseServiceProblem({
        text: text,
        imageBase64: this.uploadedImageBase64,
        imageMimeType: this.uploadedImageMime,
        categoryId: categoryId,
        presetId: this.selectedPresetId
      });

      const diagnosis = response.diagnosis;
      this.latestDiagnosis = diagnosis;

      this.renderDiagnosticResults(diagnosis);
      this.renderWorkerRecommendations(diagnosis);

      if (resultsSection) {
        resultsSection.classList.add('visible');
        resultsSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }

      this.showToast(I18N.currentLang === 'bn' ? 'এআই ডায়াগনসিস সফল হয়েছে!' : 'AI Diagnosis Complete!', 'success');
    } catch (err) {
      console.error('Diagnosis failed:', err);
      this.showToast('Diagnostic error: ' + (err.message || 'Please try again'), 'error');
    } finally {
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.innerHTML = `
          <span>✨</span>
          <span>${I18N.get('btnAnalyze')}</span>
        `;
      }
    }
  },

  renderDiagnosticResults(diag) {
    const lang = I18N.currentLang || 'en';

    const titleEl = document.getElementById('diagIssueTitle');
    const subEl = document.getElementById('diagCategorySubtitle');
    const urgencyBadge = document.getElementById('diagUrgencyBadge');

    if (titleEl) {
      titleEl.textContent = lang === 'bn' ? (diag.issue_name_bn || diag.issue_name_en) : diag.issue_name_en;
    }

    const catObj = CONFIG.SERVICE_CATEGORIES.find(c => c.id === diag.category);
    if (subEl && catObj) {
      subEl.textContent = `${catObj.icon} ${lang === 'bn' ? catObj.nameBn : catObj.nameEn}`;
    }

    if (urgencyBadge) {
      const urgencyClass = (diag.urgency || 'medium').toLowerCase();
      urgencyBadge.className = `urgency-badge ${urgencyClass}`;
      let urgencyText = diag.urgency;
      if (urgencyClass === 'emergency') urgencyText = I18N.get('urgencyHazard');
      else if (urgencyClass === 'high') urgencyText = I18N.get('urgencyHigh');
      else if (urgencyClass === 'medium') urgencyText = I18N.get('urgencyMed');
      else urgencyText = I18N.get('urgencyLow');
      urgencyBadge.innerHTML = urgencyText;
    }

    const safetyTextEl = document.getElementById('diagSafetyText');
    if (safetyTextEl) {
      safetyTextEl.textContent = lang === 'bn' 
        ? (diag.safety_precautions_bn || diag.safety_precautions_en) 
        : diag.safety_precautions_en;
    }

    const priceRangeEl = document.getElementById('diagPriceRange');
    if (priceRangeEl && diag.price_range_bdt) {
      const min = (diag.price_range_bdt.min || 1000).toLocaleString();
      const max = (diag.price_range_bdt.max || 2500).toLocaleString();
      priceRangeEl.innerHTML = `<span class="price-currency">৳</span> ${min} – ${max}`;
    }

    const breakdownEl = document.getElementById('diagCostBreakdownList');
    if (breakdownEl && diag.cost_breakdown) {
      breakdownEl.innerHTML = diag.cost_breakdown.map(item => `
        <div class="price-item-row">
          <span class="price-item-name">${lang === 'bn' ? (item.item_bn || item.item_en) : item.item_en}</span>
          <span class="price-item-val">৳${(item.cost_bdt || 0).toLocaleString()}</span>
        </div>
      `).join('');
    }

    const jobScopeEl = document.getElementById('diagJobScopeList');
    if (jobScopeEl) {
      const scopeText = lang === 'bn' ? (diag.job_description_bn || diag.job_description_en) : diag.job_description_en;
      const lines = scopeText.split('\n').filter(l => l.trim().length > 0);
      jobScopeEl.innerHTML = lines.map(line => `
        <li class="scope-checklist-item">
          <span class="scope-check-icon">✓</span>
          <span>${line}</span>
        </li>
      `).join('');
    }

    const questionsEl = document.getElementById('diagQuestionsList');
    if (questionsEl) {
      const qList = lang === 'bn' ? (diag.questions_to_ask_worker_bn || diag.questions_to_ask_worker_en) : diag.questions_to_ask_worker_en;
      if (qList && qList.length > 0) {
        questionsEl.innerHTML = qList.map(q => `
          <li style="margin-bottom: 0.4rem;">💬 <em>"${q}"</em></li>
        `).join('');
      }
    }
  },

  renderWorkerRecommendations(diag, sortBy = 'match') {
    const container = document.getElementById('recommendedWorkersList');
    if (!container) return;

    const lang = I18N.currentLang || 'en';
    const ranked = WorkerMatcher.rankWorkers({
      category: diag.category,
      userLocationId: this.currentLocationId,
      urgency: diag.urgency,
      sortBy: sortBy
    });

    if (ranked.length === 0) {
      container.innerHTML = `<p>${lang === 'bn' ? 'কোনো টেকনিশিয়ান পাওয়া যায়নি।' : 'No technicians available in this area.'}</p>`;
      return;
    }

    const countBadge = document.getElementById('workersCountBadge');
    if (countBadge) {
      countBadge.textContent = `${ranked.length} ${lang === 'bn' ? 'জন ভেরিফায়েড প্রো' : 'Verified Pros'}`;
    }

    container.innerHTML = ranked.slice(0, 5).map((w, index) => `
      <div class="worker-card ${index === 0 ? 'top-match' : ''}">
        <div class="worker-top-row">
          <img src="${w.avatar}" alt="${w.nameEn}" class="worker-avatar" />
          <div class="worker-info">
            <div class="worker-name-row">
              <span class="worker-name">${lang === 'bn' ? w.nameBn : w.nameEn}</span>
              <span class="match-score-pill">${w.matchScore}% Match</span>
            </div>
            <div class="worker-specialty">${lang === 'bn' ? w.titleBn : w.titleEn}</div>
            <div class="worker-badges-row">
              ${w.badges.map(b => `<span class="badge-tag verified">✓ ${b}</span>`).join('')}
            </div>
          </div>
        </div>

        <div class="worker-stats-row">
          <div>
            <div class="worker-stat-val" style="color: var(--amber-600);">★ ${w.rating}</div>
            <div class="worker-stat-lbl">${w.reviewsCount} ${lang === 'bn' ? 'রিভিউ' : 'reviews'}</div>
          </div>
          <div>
            <div class="worker-stat-val">${w.computedDistanceKm} km</div>
            <div class="worker-stat-lbl">${lang === 'bn' ? 'দূরত্ব' : 'Distance'}</div>
          </div>
          <div>
            <div class="worker-stat-val">৳${w.hourlyRateBdt}</div>
            <div class="worker-stat-lbl">${lang === 'bn' ? 'ঘণ্টাপ্রতি' : 'per hour'}</div>
          </div>
        </div>

        <div class="worker-card-actions">
          <button class="btn-primary btn-book-worker" onclick="BookingEngine.startBookingModal('${w.id}')">
            ⚡ ${lang === 'bn' ? 'টেকনিশিয়ান বুক করুন' : 'Book Technician'}
          </button>
          <a href="tel:${w.phone}" class="btn-call-worker" title="Call">
            📞 ${lang === 'bn' ? 'কল' : 'Call'}
          </a>
        </div>
      </div>
    `).join('');
  },

  renderTechnicianDirectory() {
    const container = document.getElementById('allProsDirectory');
    if (!container) return;

    const lang = I18N.currentLang || 'en';
    const allWorkers = window.WORKERS_DATA || [];

    container.innerHTML = allWorkers.map(w => `
      <div class="worker-card">
        <div class="worker-top-row">
          <img src="${w.avatar}" alt="${w.nameEn}" class="worker-avatar" />
          <div class="worker-info">
            <div class="worker-name-row">
              <span class="worker-name">${lang === 'bn' ? w.nameBn : w.nameEn}</span>
              <span style="font-size: 0.75rem; font-weight: 700; color: var(--primary-600);">${w.jobsCompleted} ${lang === 'bn' ? 'কাজ সম্পন্ন' : 'Jobs Done'}</span>
            </div>
            <div class="worker-specialty">${lang === 'bn' ? w.titleBn : w.titleEn}</div>
            <div class="worker-badges-row">
              ${w.badges.map(b => `<span class="badge-tag verified">✓ ${b}</span>`).join('')}
            </div>
          </div>
        </div>

        <p style="font-size: 0.8rem; margin: 0.5rem 0; color: var(--text-secondary);">
          ${lang === 'bn' ? w.bioBn : w.bioEn}
        </p>

        <div class="worker-stats-row">
          <div>
            <div class="worker-stat-val" style="color: var(--amber-600);">★ ${w.rating}</div>
            <div class="worker-stat-lbl">${w.reviewsCount} reviews</div>
          </div>
          <div>
            <div class="worker-stat-val">${w.experienceYears} yrs</div>
            <div class="worker-stat-lbl">${lang === 'bn' ? 'অভিজ্ঞতা' : 'Experience'}</div>
          </div>
          <div>
            <div class="worker-stat-val">৳${w.hourlyRateBdt}</div>
            <div class="worker-stat-lbl">${lang === 'bn' ? 'ঘণ্টা রেট' : 'Hourly Rate'}</div>
          </div>
        </div>

        <div class="worker-card-actions">
          <button class="btn-primary btn-book-worker" onclick="BookingEngine.startBookingModal('${w.id}')">
            ⚡ ${lang === 'bn' ? 'বুক করুন' : 'Book Pro'}
          </button>
          <a href="tel:${w.phone}" class="btn-call-worker">
            📞 ${lang === 'bn' ? 'কল' : 'Call'}
          </a>
        </div>
      </div>
    `).join('');
  },

  handleProRegistration(e) {
    e.preventDefault();
    const lang = I18N.currentLang || 'en';
    this.showToast(lang === 'bn' ? 'আবেদন জমা হয়েছে! আমাদের টিম ২৪ ঘণ্টার মধ্যে এনআইডি যাচাই করবে।' : 'Application Submitted! Our Dhaka team will verify your credentials within 24h.', 'success');
    e.target.reset();
  },

  copyJobScope() {
    if (!this.latestDiagnosis) return;
    const lang = I18N.currentLang || 'en';
    const text = lang === 'bn' 
      ? `সার্ভিস-সেন্স এআই কাজের বিবরণ:\nসমস্যা: ${this.latestDiagnosis.issue_name_bn}\nআনুমানিক খরচ: ৳${this.latestDiagnosis.price_range_bdt.min} - ৳${this.latestDiagnosis.price_range_bdt.max}\n\nকাজের তালিকা:\n${this.latestDiagnosis.job_description_bn}`
      : `ServiceSense AI Job Description:\nIssue: ${this.latestDiagnosis.issue_name_en}\nEstimated Cost: ৳${this.latestDiagnosis.price_range_bdt.min} - ৳${this.latestDiagnosis.price_range_bdt.max}\n\nWork Scope:\n${this.latestDiagnosis.job_description_en}`;

    navigator.clipboard.writeText(text).then(() => {
      this.showToast(I18N.get('scopeCopied'), 'success');
    });
  },

  switchTab(tabId) {
    this.currentTab = tabId;

    document.querySelectorAll('.nav-item-btn').forEach(btn => {
      btn.classList.toggle('active', btn.getAttribute('data-tab') === tabId);
    });

    document.querySelectorAll('.view-section').forEach(sec => {
      sec.classList.toggle('active', sec.id === `section_${tabId}`);
    });

    if (tabId === 'tracker') {
      BookingEngine.renderTrackerView();
    }
  },

  openApiKeyModal() {
    const modal = document.getElementById('apiKeyModal');
    const input = document.getElementById('apiKeyInput');
    const modelSelect = document.getElementById('apiModelSelect');

    if (input) input.value = GeminiServiceAdvisor.getApiKey();
    if (modelSelect) modelSelect.value = GeminiServiceAdvisor.getModel();
    if (modal) modal.classList.add('open');
  },

  saveApiKeySettings() {
    const input = document.getElementById('apiKeyInput');
    const modelSelect = document.getElementById('apiModelSelect');

    if (input) GeminiServiceAdvisor.setApiKey(input.value);
    if (modelSelect) GeminiServiceAdvisor.setModel(modelSelect.value);

    document.getElementById('apiKeyModal')?.classList.remove('open');
    this.updateApiKeyStatusUI();
    this.showToast(I18N.currentLang === 'bn' ? 'এআই সেটিংস সংরক্ষিত হয়েছে!' : 'AI settings saved!', 'success');
  },

  updateApiKeyStatusUI() {
    const keyBtn = document.getElementById('btnKeySettings');
    const statusText = document.getElementById('apiKeyStatusText');
    const hasKey = !!GeminiServiceAdvisor.getApiKey();

    if (keyBtn) {
      keyBtn.classList.toggle('warning', !hasKey);
    }
    if (statusText) {
      statusText.textContent = hasKey ? 'Gemini Live' : 'AI Active (Expert Engine)';
    }
  },

  showToast(message, type = 'info') {
    let stack = document.getElementById('toastStack');
    if (!stack) {
      stack = document.createElement('div');
      stack.id = 'toastStack';
      stack.className = 'toast-stack';
      document.body.appendChild(stack);
    }

    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    let icon = 'ℹ️';
    if (type === 'success') icon = '✅';
    if (type === 'error') icon = '⚠️';

    toast.innerHTML = `<span>${icon}</span><span>${message}</span>`;
    stack.appendChild(toast);

    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateY(10px)';
      setTimeout(() => toast.remove(), 300);
    }, 3500);
  }
};

window.App = App;

document.addEventListener('DOMContentLoaded', () => {
  App.init();
});
