# ServiceSense AI — Devpost Submission Package 🚀

Copy and paste the sections below directly into your **Devpost Project Submission Form**:

---

## 📌 Project Title & Tagline

* **Project Title**: `ServiceSense AI — AI-Powered Service Advisor for Bangladesh`
* **Elevator Pitch**: `An AI-powered service advisor and verified technician marketplace for Bangladesh that diagnoses appliance, vehicle, plumbing, and electrical issues using Gemini multimodal AI, estimates fair BDT price ranges, and matches verified local technicians.`

---

## 📖 Project Story (Markdown with LaTeX Math)

Copy the markdown below into the **About the project** text area in Devpost:

```markdown
## 💡 Inspiration

In Bangladesh, households, vehicle owners, and small businesses face significant challenges whenever an appliance, motorbike, plumbing system, or electrical board breaks down:
- **Unclear Root Cause**: Customers often don't know what is actually broken or which specialist they need.
- **Overcharging & Price Fraud**: Informal pricing leaves customers vulnerable to unfair charges for minor repairs or spare parts.
- **Lack of Verification**: Relying on unverified contacts or Facebook groups results in delays and inconsistent quality.

We built **ServiceSense AI** to democratize access to expert technical advice. By pairing Google Gemini's multimodal vision and natural language capabilities with local Bangladeshi market pricing and verified technician directories, we bring complete transparency, safety, and speed to every service call.

---

## ⚙️ What It Does

1. **Multimodal Problem Diagnosis**: Users upload a photo of the damaged component or describe the problem in **English, Bangla (বাংলা), or Banglish** (or speak via microphone).
2. **Technical Assessment**: Gemini AI identifies the likely technical defect, assigns an urgency level (`Emergency`, `High`, `Moderate`, `Minor`), and provides immediate safety precautions.
3. **Transparent BDT (৳) Pricing**: Provides a localized price estimate range with itemized breakdown for callout fees, labor, and spare parts.
4. **Structured Work Order Scope**: Auto-generates a clean checklist for the technician and pre-service questions for the homeowner.
5. **Intelligent Worker Matching**: Scores and ranks verified local technicians across Dhaka, Chattogram, and Sylhet.
6. **Live Dispatch & Digital Warranty**: Features interactive GPS canvas tracking, live technician chat, and downloadable 30-day warranty receipts.

---

## 🧮 Mathematical Modeling & Scoring Algorithm

To provide fair, unbiased worker recommendations, ServiceSense AI evaluates technicians using a multi-criteria scoring function:

$$\text{Score} = w_{\text{skill}} S_{\text{cat}} + w_{\text{dist}} D_{\text{prox}} + w_{\text{trust}} R_{\text{rating}} + w_{\text{cost}} P_{\text{afford}} + w_{\text{avail}} A_{\text{status}}$$

Where the weights are calibrated for Bangladesh urban density:
- \(w_{\text{skill}} = 0.35\): Category Specialization Match score \(S_{\text{cat}} \in [0, 100]\)
- \(w_{\text{dist}} = 0.25\): Proximity & Distance Index \(D_{\text{prox}} = \max(0, 100 - 15 \cdot d_{\text{km}})\)
- \(w_{\text{trust}} = 0.20\): Verified Rating & Job Volume Factor \(R_{\text{rating}} = 100 \cdot \left(\frac{\text{Rating} - 4.0}{1.0}\right) \cdot \min\left(1, \frac{\text{Jobs}}{500}\right)\)
- \(w_{\text{cost}} = 0.10\): Price Affordability Index \(P_{\text{afford}} = \max\left(0, 100 \cdot \frac{700 - \text{Rate}_{\text{BDT}}}{300}\right)\)
- \(w_{\text{avail}} = 0.10\): Express Dispatch Status \(A_{\text{status}} \in \{0, 100\}\)

The fair market price estimate range \(P_{\text{est}}\) is calculated as:

\[P_{\text{est}} = \mu_{\text{inspection}} + \mu_{\text{labor}} + \sum_{i=1}^{n} C_{\text{parts}, i} \pm 1.96 \sigma_{\text{market}}\]

---

## 🛠️ How We Built It

- **AI Engine**: Integrated **Google Gemini 2.0 Flash / 1.5 Flash** REST API with structured JSON schema prompting (`responseMimeType: "application/json"`).
- **Offline Resilience Engine**: Built an in-browser Bangladesh Domain Expert Heuristic Engine for zero-latency fallback diagnosis.
- **Frontend Architecture**: Pure HTML5, Vanilla JavaScript (ES Modules), and modern CSS3 design tokens with dark/light glassmorphism styling.
- **Speech & Audio**: Browser SpeechRecognition API calibrated for `bn-BD` and `en-US`.
- **Canvas GPS Simulation**: HTML5 Canvas API rendering real-time animated dispatch routes in Dhaka.

---

## 🚧 Challenges We Ran Into

- **Multilingual Banglish NLP**: Handling mixed Bangla-English phrasing (*"AC cholche kintu room thanda hocche na"*) required carefully crafted system prompts for Gemini.
- **Structured JSON Reliability**: Ensuring Gemini always returned strictly formatted JSON for pricing arrays and job scope lists without markdown artifacts.
- **Zero Placeholder Polish**: Building authentic vector SVG visual presets and realistic verified technician profiles across Dhaka, Chattogram, and Sylhet.

---

## 🏆 Accomplishments That We're Proud Of

- **100% Market Calibrated**: Features realistic Bangladeshi Taka (৳ BDT) rates, Dhaka neighborhoods (Dhanmondi, Gulshan, Uttara, Mirpur, Old Dhaka), and NID-verified technician credentials.
- **Instant Demo Experience**: Includes 5 pre-loaded 1-click test scenarios (AC cooling failure, Refrigerator ice clog, Bathroom pipe leak, Motorbike misfire, Office DB board spark).
- **Complete End-to-End Workflow**: From initial photo upload to AI analysis, worker booking, live chat, GPS tracking, and printable warranty invoice.

---

## 📚 What We Learned

- How to structure multimodal vision prompts for Gemini 2.0 Flash to extract structured technical repairs.
- Designing accessible, dual-language UIs tailored for South Asian emerging markets.

---

## 🔮 What's Next for ServiceSense AI

- **WhatsApp & IMO Bot Integration**: Diagnose issues directly via WhatsApp voice notes.
- **bKash & Nagad Escrow Payments**: Lock payment upon booking and release only when customer verifies job completion.
- **IoT Sensor Diagnostics**: Connect smart energy meters to detect power spikes before breaker failure.
```

---

## 🏷️ Devpost Tags ("Built with")

Copy and paste these tags into the **Built with** section:

```
google-gemini, gemini-api, javascript, html5, css3, python, rest-api, multimodal-ai, nlp, speech-recognition, canvas-api, bangladesh, bengali-language, i18n, marketplace
```

---

## 🔗 "Try it out" Links

* **GitHub Code Repository**: `https://github.com/Mahamudul-H-Siam/Hack-Day`
* **Local Live Demo**: `http://localhost:3000`

---

## 🎥 Video Demo Link & Screenshots Guidance

* **Video Link**: Record a 1-2 minute video using Loom / YouTube showing:
  1. Opening `http://localhost:3000`
  2. Clicking a 1-click demo (e.g. *1.5 Ton AC Running but Not Cooling*)
  3. Clicking **"Analyze Problem with AI"** and demonstrating the diagnosis + BDT price range + verified workers
  4. Clicking **"Book Technician"** and showing the Live GPS Tracker & Chat
