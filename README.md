# ServiceSense AI — AI-Powered Service Advisor for Bangladesh 🇧🇩

[![License: MIT](https://img.shields.io/badge/License-MIT-teal.svg)](https.mit-license.org)
[![Google Gemini API](https://img.shields.io/badge/AI-Google%20Gemini%202.0-0d9488.svg)](https://aistudio.google.com)
[![Bangladesh Market](https://img.shields.io/badge/Market-Bangladesh%20%28BDT%20%E0%A6%BF%29-f59e0b.svg)](#)

> **Hackathon MVP Submission**: An AI-powered service advisor and verified technician marketplace tailored for Bangladesh households, vehicle owners, and small businesses.

---

## 📌 Problem & Solution

### The Problem
Customers across Bangladesh struggle to identify the correct technician or root cause when an appliance, vehicle, plumbing system, electrical line, or office equipment breaks down. Relying on informal word-of-mouth or Facebook groups often leads to wrong service selection, overcharging, delays, and poor quality work.

### The Solution: ServiceSense AI
**ServiceSense AI** acts as a multimodal technical service advisor. Customers upload a photo of the damaged component or describe the issue in **English, Bangla, or Banglish**. Using **Google Gemini Multimodal AI**, the platform instantly provides:
1. **Technical Root Cause Diagnosis**: Identifies likely component failure and underlying defect.
2. **Safety Precaution Alert**: Immediate first-aid actions (e.g. circuit breaker isolation, water valve shutoff).
3. **Transparent BDT (৳) Cost Estimate**: Fair market rate range across Dhaka, Chattogram, and Sylhet with itemized labor, diagnostic, and spare parts estimates.
4. **Structured Job Description**: Auto-generates a clear work order scope for the technician.
5. **Intelligent Worker Matching**: Ranks verified local technicians by skill relevance, neighborhood proximity, customer rating, pricing index, and immediate availability.

---

## 🌟 Key Features

* 📸 **Multimodal Gemini AI Diagnosis**: Upload photos or describe problems via text or voice.
* 🎙️ **Voice Recognition in Bangla & English**: Speak problems naturally using the browser microphone.
* ⚡ **1-Click Preloaded Bangladesh Scenarios**: AC cooling failure, Frost fridge ice blockage, Concealed pipe leaks, Bike engine misfires, Office DB board sparking.
* 👨‍🔧 **30+ Verified Bangladeshi Technicians**: Profiles with `NID Verified`, `Police Cleared`, `Gree Certified`, `Walton Expert`, and `BTEB Diploma` badges.
* 📍 **Live Dispatch & GPS Route Tracking Simulator**: Real-time canvas map tracking technician dispatch from booking to completion.
* 🛡️ **30-Day Digital Warranty & Printable Invoice**: Digital certificate with unique booking reference ID (`SS-BD-2026-XXXXXX`).
* ৳ **Bangladesh Market Price Index**: Transparent reference table for 50+ common repairs to prevent overcharging.
* 🧭 **Interactive Symptom Troubleshooter Wizard**: Step-by-step decision tree for users without a camera.
* 🌐 **Dual Language (English & বাংলা)**: Full English and Bengali translation toggle.

---

## 🛠️ Technology Stack

* **Frontend**: HTML5, Vanilla JavaScript (ES Modules), Modern Vanilla CSS3 (CSS Custom Properties, Glassmorphism, Responsive Grid)
* **AI Engine**: Google Gemini API (`gemini-2.0-flash` / `gemini-1.5-flash`) via REST API + Domain-Expert Local Fallback Engine
* **Icons & Fonts**: Google Fonts (`Inter`, `Hind Siliguri`), SVG Data Vectors
* **Backend / Server**: Lightweight Python 3 HTTP Server

---

## 🚀 Quick Start & Local Setup

```bash
# Clone the repository
git clone https://github.com/Mahamudul-H-Siam/Hack-Day.git
cd Hack-Day

# Start the local development server
python3 server.py
```

Open `http://localhost:3000` in your web browser.

---

## ⚡ How to Configure Gemini AI API Key

1. Click the **Gemini AI** button in the top navigation bar.
2. Enter your free API key from [Google AI Studio](https://aistudio.google.com/app/apikey).
3. Select your preferred model (`gemini-2.0-flash` or `gemini-1.5-pro`).
4. Saved securely in your browser's `localStorage`.

*Note: If no API key is supplied, ServiceSense AI seamlessly runs using its built-in Bangladesh Domain Expert Diagnostic Engine.*

---

## 📜 License

Distributed under the MIT License. See `LICENSE` for more information.
