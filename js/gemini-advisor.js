/**
 * ServiceSense AI — Gemini Multimodal Diagnostic Advisor API Client
 * Connects to Google AI Studio / Gemini API REST endpoint
 */

const GeminiServiceAdvisor = {
  getApiKey() {
    return localStorage.getItem(CONFIG.STORAGE_KEYS.API_KEY) || '';
  },

  setApiKey(key) {
    const clean = (key || '').trim();
    if (clean) {
      localStorage.setItem(CONFIG.STORAGE_KEYS.API_KEY, clean);
    } else {
      localStorage.removeItem(CONFIG.STORAGE_KEYS.API_KEY);
    }
  },

  getModel() {
    return localStorage.getItem(CONFIG.STORAGE_KEYS.SELECTED_MODEL) || CONFIG.DEFAULT_MODEL;
  },

  setModel(modelId) {
    localStorage.setItem(CONFIG.STORAGE_KEYS.SELECTED_MODEL, modelId);
  },

  /**
   * Main Diagnostic Method:
   * Accepts user text description, image base64, optional preset, and category
   */
  async diagnoseServiceProblem({ text, imageBase64, imageMimeType, categoryId, presetId }) {
    // If a known preset was selected, return its verified high-precision preset data
    if (presetId && window.PRESETS_DATA) {
      const preset = window.PRESETS_DATA.find(p => p.id === presetId);
      if (preset && preset.aiDiagnosis) {
        // Small delay to simulate realistic AI reasoning
        await new Promise(r => setTimeout(r, 600));
        return {
          source: 'preset_verified',
          diagnosis: preset.aiDiagnosis
        };
      }
    }

    const apiKey = this.getApiKey();

    // If API Key is present, make real Google Gemini REST API call
    if (apiKey) {
      try {
        const result = await this._callGeminiApi({ text, imageBase64, imageMimeType, categoryId });
        return {
          source: 'gemini_api',
          diagnosis: result
        };
      } catch (err) {
        console.warn('Gemini API call failed, falling back to Domain Expert Engine:', err);
        const fallback = FallbackDiagnosticEngine.analyze(text, categoryId, !!imageBase64);
        return {
          source: 'fallback_engine',
          warning: 'Gemini API Error: ' + (err.message || 'Used expert local analysis'),
          diagnosis: fallback
        };
      }
    }

    // No API key -> use high fidelity Bangladesh domain expert diagnostic engine
    await new Promise(r => setTimeout(r, 750));
    const fallback = FallbackDiagnosticEngine.analyze(text, categoryId, !!imageBase64);
    return {
      source: 'fallback_engine',
      diagnosis: fallback
    };
  },

  /**
   * Private method to execute Gemini REST API generateContent
   */
  async _callGeminiApi({ text, imageBase64, imageMimeType, categoryId }) {
    const model = this.getModel();
    const apiKey = this.getApiKey();
    const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`;

    const promptSystem = `
You are ServiceSense AI, the expert technical service advisor for Bangladesh (Dhaka, Chittagong, Sylhet).
Analyze the customer's photo and text describing an appliance, electrical, plumbing, vehicle, or equipment failure.

Output ONLY valid JSON adhering strictly to this schema:
{
  "issue_name_en": "Precise technical issue name in English",
  "issue_name_bn": "সঠিক প্রযুক্তিগত ত্রুটির নাম বাংলায়",
  "category": "One of: ac_cooling, electrical_ips, plumbing_pumps, refrigerator_freezer, appliances_washer, vehicle_bike_car, generator_commercial, it_cctv_networking",
  "urgency": "One of: Emergency, High, Medium, Low",
  "safety_precautions_en": "Critical safety precaution & immediate first action in English",
  "safety_precautions_bn": "জরুরি নিরাপত্তা সতর্কতা ও প্রথম করণীয় বাংলায়",
  "price_range_bdt": {
    "min": number (fair min cost in BDT ৳),
    "max": number (fair max cost in BDT ৳),
    "avg": number (estimated avg cost in BDT ৳)
  },
  "cost_breakdown": [
    { "item_en": "Labor / Inspection / Part name in English", "item_bn": "আইটেম বাংলায়", "cost_bdt": number },
    { "item_en": "...", "item_bn": "...", "cost_bdt": number }
  ],
  "job_description_en": "Step-by-step professional work scope for the technician (numbered 1., 2., 3.)",
  "job_description_bn": "টেকনিশিয়ানের জন্য কাজের সুস্পষ্ট তালিকা বাংলায় (১., ২., ৩.)",
  "questions_to_ask_worker_en": [
    "Question 1 for technician",
    "Question 2 for technician"
  ],
  "questions_to_ask_worker_bn": [
    "প্রশ্ন ১",
    "প্রশ্ন ২"
  ]
}
`.trim();

    const parts = [
      { text: promptSystem },
      { text: `Customer Problem Description: "${text || 'Please inspect the uploaded photo'}"` }
    ];

    if (categoryId) {
      parts.push({ text: `Pre-selected Category: ${categoryId}` });
    }

    if (imageBase64) {
      const cleanBase64 = imageBase64.replace(/^data:image\/\w+;base64,/, '');
      parts.push({
        inlineData: {
          mimeType: imageMimeType || 'image/jpeg',
          data: cleanBase64
        }
      });
    }

    const payload = {
      contents: [
        {
          role: 'user',
          parts: parts
        }
      ],
      generationConfig: {
        temperature: 0.2,
        responseMimeType: 'application/json'
      }
    };

    const response = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(payload)
    });

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`HTTP ${response.status}: ${errorText}`);
    }

    const json = await response.json();
    const rawContent = json.candidates?.[0]?.content?.parts?.[0]?.text;
    if (!rawContent) {
      throw new Error('Empty response from Gemini API');
    }

    // Parse JSON
    try {
      return JSON.parse(rawContent);
    } catch (e) {
      // Clean potential markdown wrap
      const cleaned = rawContent.replace(/```json\n?|\n?```/g, '').trim();
      return JSON.parse(cleaned);
    }
  }
};

window.GeminiServiceAdvisor = GeminiServiceAdvisor;
