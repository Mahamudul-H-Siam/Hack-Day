/**
 * ServiceSense AI — Booking Engine, Live Dispatch Simulation & Digital Warranty Generator
 * Feature extensions: Live Technician Chat & Digital Invoice Modal
 */

const BookingEngine = {
  currentJob: null,
  trackerInterval: null,
  chatMessages: [],

  /**
   * Initialize a booking with a selected technician and diagnosis
   */
  startBookingModal(workerId, diagnosisData) {
    const worker = (window.WORKERS_DATA || []).find(w => w.id === workerId);
    if (!worker) return;

    const modal = document.getElementById('bookingModal');
    const modalContent = document.getElementById('bookingModalBody');
    if (!modal || !modalContent) return;

    const lang = I18N.currentLang || 'en';
    const loc = window.App ? window.App.getCurrentLocation() : { nameEn: 'Dhanmondi, Dhaka', nameBn: 'ধানমন্ডি, ঢাকা' };

    modalContent.innerHTML = `
      <div style="display: flex; gap: 1rem; align-items: center; background: var(--bg-card-secondary); padding: 1rem; border-radius: var(--radius-lg); margin-bottom: 1.25rem;">
        <img src="${worker.avatar}" style="width: 52px; height: 52px; border-radius: 50%;" />
        <div>
          <h4 style="margin: 0; font-size: 1.05rem;">${lang === 'bn' ? worker.nameBn : worker.nameEn}</h4>
          <p style="margin: 0; font-size: 0.85rem; color: var(--text-secondary);">${lang === 'bn' ? worker.titleBn : worker.titleEn}</p>
          <span style="font-size: 0.75rem; font-weight: 700; color: var(--primary-700);">★ ${worker.rating} (${worker.reviewsCount} reviews) • ৳${worker.hourlyRateBdt}/hr</span>
        </div>
      </div>

      <form id="bookingForm" onsubmit="BookingEngine.handleBookingSubmit(event, '${worker.id}')" style="display: flex; flex-direction: column; gap: 1rem;">
        <div>
          <label style="display: block; font-size: 0.85rem; font-weight: 600; margin-bottom: 0.35rem;">
            ${lang === 'bn' ? 'সার্ভিসের ধরন ও সময়:' : 'Service Timing:'}
          </label>
          <select id="bookTimeSlot" class="category-dropdown" style="width: 100%;">
            <option value="express">${lang === 'bn' ? '⚡ জরুরি এক্সপ্রেস (৩০-৪৫ মিনিটের মধ্যে আগমন)' : '⚡ Emergency Express (Arrive in 30-45 mins)'}</option>
            <option value="today_evening">${lang === 'bn' ? 'আজ সন্ধ্যা (৬:০০ - ৮:০০)' : 'Today Evening (6:00 PM - 8:00 PM)'}</option>
            <option value="tomorrow_morning">${lang === 'bn' ? 'আগামীকাল সকাল (১০:০০ - ১২:০০)' : 'Tomorrow Morning (10:00 AM - 12:00 PM)'}</option>
          </select>
        </div>

        <div>
          <label style="display: block; font-size: 0.85rem; font-weight: 600; margin-bottom: 0.35rem;">
            ${lang === 'bn' ? 'আপনার ঠিকানা ও ফ্ল্যাট নম্বর:' : 'Service Address & Flat/House:'}
          </label>
          <input type="text" id="bookAddress" class="search-input" required 
            placeholder="${lang === 'bn' ? 'যেমন: বাসা ৪২, রোড ৭/এ, ধানমন্ডি, ঢাকা' : 'e.g., House 42, Road 7/A, Dhanmondi, Dhaka'}" 
            value="${lang === 'bn' ? loc.nameBn : loc.nameEn}" />
        </div>

        <div>
          <label style="display: block; font-size: 0.85rem; font-weight: 600; margin-bottom: 0.35rem;">
            ${lang === 'bn' ? 'যোগাযোগের মোবাইল নম্বর (+৮৮০):' : 'Contact Mobile Number (+880):'}
          </label>
          <input type="tel" id="bookPhone" class="search-input" required 
            placeholder="017XXXXXXXX / 018XXXXXXXX" value="01711223344" />
        </div>

        <div>
          <label style="display: block; font-size: 0.85rem; font-weight: 600; margin-bottom: 0.35rem;">
            ${lang === 'bn' ? 'বিশেষ কোনো নির্দেশনা (ঐচ্ছিক):' : 'Special Notes / Entry Gate Instructions:'}
          </label>
          <textarea id="bookNotes" class="problem-textarea" style="height: 60px;" 
            placeholder="${lang === 'bn' ? 'যেমন: লিফট আছে, ৫ তলায়' : 'e.g., Elevator available, 5th floor'}"></textarea>
        </div>

        <div style="background: var(--primary-50); border: 1px solid var(--primary-200); padding: 0.85rem; border-radius: var(--radius-md); font-size: 0.8rem; color: var(--primary-900);">
          🛡️ <strong>${lang === 'bn' ? 'নিরাপত্তা গ্যারান্টি:' : 'Safety & Guarantee:'}</strong> ${lang === 'bn' ? 'সব টেকনিশিয়ান এনআইডি ভেরিফায়েড এবং সার্ভিস শেষে ৩০ দিনের ফ্রি সার্ভিস ওয়ারেন্টি প্রদান করা হবে।' : 'All pros are NID-verified and jobs include a 30-day ServiceSense warranty.'}
        </div>

        <div style="display: flex; gap: 0.75rem; justify-content: flex-end; margin-top: 0.5rem;">
          <button type="button" class="btn-secondary" onclick="document.getElementById('bookingModal').classList.remove('open')">
            ${lang === 'bn' ? 'বাতিল' : 'Cancel'}
          </button>
          <button type="submit" class="btn-primary">
            ${lang === 'bn' ? 'বুকিং নিশ্চিত করুন (ক্যাশ/বিকাশ অন ডেলিভারি)' : 'Confirm Booking (Cash/bKash On-Site)'}
          </button>
        </div>
      </form>
    `;

    modal.classList.add('open');
  },

  handleBookingSubmit(e, workerId) {
    e.preventDefault();
    const worker = (window.WORKERS_DATA || []).find(w => w.id === workerId);
    if (!worker) return;

    const address = document.getElementById('bookAddress')?.value || 'Dhaka';
    const phone = document.getElementById('bookPhone')?.value || '01700000000';
    const timeSlot = document.getElementById('bookTimeSlot')?.value || 'express';

    const jobId = 'SS-BD-' + Math.floor(100000 + Math.random() * 900000);

    const job = {
      id: jobId,
      createdAt: new Date().toISOString(),
      worker: worker,
      address: address,
      phone: phone,
      timeSlot: timeSlot,
      status: 'dispatched',
      stepIndex: 2,
      estimatedArrivalMins: 25,
      totalEstBdt: worker.hourlyRateBdt + 400
    };

    this.currentJob = job;
    this.chatMessages = [
      { sender: 'pro', text: I18N.currentLang === 'bn' ? `আসসালামু আলাইকুম! আমি ${worker.nameBn}। আমি আপনার লোকেশনে রওনা হয়েছি।` : `Assalamu Alaikum! This is ${worker.nameEn}. I am en route to your location.` }
    ];

    document.getElementById('bookingModal').classList.remove('open');

    if (window.App) {
      window.App.switchTab('tracker');
      window.App.showToast(I18N.currentLang === 'bn' ? 'বুকিং সফল হয়েছে! টেকনিশিয়ান রওনা হয়েছেন।' : 'Booking Confirmed! Technician is on the way.', 'success');
    }

    this.renderTrackerView();
    this.startSimulation();
  },

  renderTrackerView() {
    const container = document.getElementById('trackerContainer');
    if (!container) return;

    const lang = I18N.currentLang || 'en';

    if (!this.currentJob) {
      container.innerHTML = `
        <div style="text-align: center; padding: 4rem 1rem; color: var(--text-muted);">
          <div style="font-size: 3rem; margin-bottom: 1rem;">📍</div>
          <h3>${lang === 'bn' ? 'বর্তমানে কোনো সক্রিয় বুকিং নেই' : 'No Active Service Booking'}</h3>
          <p>${lang === 'bn' ? 'সমস্যা নির্ণয় করে যেকোনো ভেরিফায়েড টেকনিশিয়ান বুক করলেই লাইভ ট্র্যাক করতে পারবেন।' : 'Run an AI diagnosis and book a technician to track dispatch in real time.'}</p>
          <button class="btn-primary mt-3" onclick="window.App.switchTab('ai_diag')">${lang === 'bn' ? 'এআই ডায়াগনসিস শুরু করুন' : 'Start AI Diagnosis'}</button>
        </div>
      `;
      return;
    }

    const { job, worker } = { job: this.currentJob, worker: this.currentJob.worker };

    container.innerHTML = `
      <div class="results-header-banner" style="margin-bottom: 1.5rem;">
        <div class="results-title-group">
          <h2>${lang === 'bn' ? 'সার্ভিস অর্ডার নং:' : 'Service Order:'} #${job.id}</h2>
          <p>${lang === 'bn' ? 'গন্তব্য:' : 'Destination:'} ${job.address} • 📞 ${job.phone}</p>
        </div>
        <div class="results-badge-group">
          <span class="urgency-badge ${job.stepIndex === 4 ? 'low' : 'medium'}">
            ● ${this._getStatusLabel(job.stepIndex, lang)}
          </span>
        </div>
      </div>

      <div class="results-layout-grid">
        <div>
          <!-- Canvas Map Simulation -->
          <div class="tracking-map-canvas" id="mapCanvasContainer">
            <canvas id="liveTrackingCanvas" width="600" height="220" style="width: 100%; height: 100%;"></canvas>
          </div>

          <!-- Stepper Timeline -->
          <div class="tracker-timeline">
            <div class="tracker-timeline-item ${job.stepIndex >= 1 ? 'done' : ''}">
              <div class="tracker-timeline-bullet">✓</div>
              <div>
                <div class="tracker-timeline-title">${lang === 'bn' ? '১. এআই ডায়াগনসিস ও জব বুকিং সম্পন্ন' : '1. AI Diagnosis & Job Request Logged'}</div>
                <div class="tracker-timeline-time">${lang === 'bn' ? 'স্বয়ংক্রিয়ভাবে সিস্টেম রেকর্ড করা হয়েছে' : 'System auto-generated digital work order'}</div>
              </div>
            </div>

            <div class="tracker-timeline-item ${job.stepIndex >= 2 ? (job.stepIndex > 2 ? 'done' : 'active') : ''}">
              <div class="tracker-timeline-bullet">${job.stepIndex > 2 ? '✓' : '2'}</div>
              <div>
                <div class="tracker-timeline-title">${lang === 'bn' ? '২. টেকনিশিয়ান রওনা হয়েছেন (মোটরবাইকে)' : '2. Technician Dispatched & En Route'}</div>
                <div class="tracker-timeline-time">${lang === 'bn' ? 'আনুমানিক আগমন সময়: ' + job.estimatedArrivalMins + ' মিনিট' : 'Estimated Arrival: ' + job.estimatedArrivalMins + ' mins'}</div>
              </div>
            </div>

            <div class="tracker-timeline-item ${job.stepIndex >= 3 ? (job.stepIndex > 3 ? 'done' : 'active') : ''}">
              <div class="tracker-timeline-bullet">${job.stepIndex > 3 ? '✓' : '3'}</div>
              <div>
                <div class="tracker-timeline-title">${lang === 'bn' ? '৩. ঠিকানায় আগমন ও অন-সাইট চেকিং' : '3. Arrived at Location & Physical Check'}</div>
                <div class="tracker-timeline-time">${lang === 'bn' ? 'সমস্যা নিশ্চিতকরণ ও পার্টস চেকিং' : 'Safety inspection & component verification'}</div>
              </div>
            </div>

            <div class="tracker-timeline-item ${job.stepIndex >= 4 ? 'done' : ''}">
              <div class="tracker-timeline-bullet">${job.stepIndex >= 4 ? '✓' : '4'}</div>
              <div>
                <div class="tracker-timeline-title">${lang === 'bn' ? '৪. মেরামত সম্পন্ন ও ৩০ দিনের ওয়ারেন্টি প্রদান' : '4. Service Completed & Warranty Issued'}</div>
                <div class="tracker-timeline-time">${lang === 'bn' ? 'ডিজিটাল রশিদ ও ওয়ারেন্টি সক্রিয়' : 'Digital invoice & 30-day warranty card active'}</div>
              </div>
            </div>
          </div>

          <!-- Fast-Forward Simulation Actions -->
          <div style="display: flex; gap: 0.5rem; margin-top: 1rem;">
            <button class="btn-secondary" style="font-size: 0.85rem;" onclick="BookingEngine.advanceSimulation()">
              ⏩ ${lang === 'bn' ? 'সিমুলেশন পরবর্তী ধাপে নিন' : 'Advance Simulation Step'}
            </button>
            <button class="btn-secondary" style="font-size: 0.85rem;" onclick="BookingEngine.cancelJob()">
              ❌ ${lang === 'bn' ? 'অর্ডার বাতিল করুন' : 'Cancel Service'}
            </button>
          </div>
        </div>

        <!-- Right Side: Assigned Technician Card, Live Chat & Digital Warranty -->
        <div>
          <div class="diag-breakdown-card" style="margin-bottom: 1.5rem;">
            <h4 style="margin-bottom: 0.5rem;">${lang === 'bn' ? 'নিযুক্ত ভেরিফায়েড টেকনিশিয়ান:' : 'Assigned Service Pro:'}</h4>
            <div style="display: flex; gap: 1rem; align-items: center;">
              <img src="${worker.avatar}" style="width: 60px; height: 60px; border-radius: 50%; border: 2px solid var(--primary-500);" />
              <div>
                <h3 style="font-size: 1.15rem; margin-bottom: 0.15rem;">${lang === 'bn' ? worker.nameBn : worker.nameEn}</h3>
                <p style="font-size: 0.85rem; color: var(--text-secondary); margin-bottom: 0.25rem;">${lang === 'bn' ? worker.titleBn : worker.titleEn}</p>
                <div style="font-size: 0.8rem; font-weight: 700; color: var(--amber-600);">★ ${worker.rating} (${worker.reviewsCount} jobs)</div>
              </div>
            </div>

            <div style="display: flex; gap: 0.5rem; margin-top: 1rem;">
              <a href="tel:${worker.phone}" class="btn-primary" style="flex: 1; font-size: 0.85rem;">
                📞 ${lang === 'bn' ? 'কল করুন' : 'Call Pro'} (${worker.phone})
              </a>
            </div>
          </div>

          <!-- Live Interactive Chat Drawer -->
          <div class="chat-drawer-box">
            <div class="chat-drawer-header">
              <span>💬 ${lang === 'bn' ? 'টেকনিশিয়ান লাইভ চ্যাট' : 'Direct Pro Chat'}</span>
              <span style="font-size: 0.75rem; color: var(--success-600);">● Online</span>
            </div>
            <div id="chatMessagesScroll" class="chat-messages-scroll">
              ${this.chatMessages.map(msg => `
                <div class="chat-bubble ${msg.sender}">${msg.text}</div>
              `).join('')}
            </div>

            <div class="chat-quick-replies">
              <span class="chip-quick-reply" onclick="BookingEngine.sendChatMessage('${lang === 'bn' ? 'আপনি এখন কোথায় আছেন?' : 'Where are you right now?'}')">${lang === 'bn' ? 'কোথায় আছেন?' : 'Where are you?'}</span>
              <span class="chip-quick-reply" onclick="BookingEngine.sendChatMessage('${lang === 'bn' ? 'গেট দিয়ে ঢোকার আগে ফোন দিয়েন।' : 'Please call before gate entry.'}')">${lang === 'bn' ? 'গেটে কল দিন' : 'Call at gate'}</span>
              <span class="chip-quick-reply" onclick="BookingEngine.sendChatMessage('${lang === 'bn' ? 'গ্যাস কি সাথে এনেছেন?' : 'Did you bring spare parts?'}')">${lang === 'bn' ? 'পার্টস সাথে আছে?' : 'Brought parts?'}</span>
            </div>
          </div>

          <!-- Digital Warranty Card -->
          <div class="warranty-certificate">
            <div class="warranty-header">
              <span style="font-weight: 800; font-size: 0.95rem; color: var(--primary-800);">ServiceSense Guarantee</span>
              <span class="warranty-badge-pill">30-Day Warranty</span>
            </div>
            <p style="font-size: 0.825rem; color: var(--text-secondary); margin-bottom: 0.75rem;">
              ${lang === 'bn' ? 'এই মেরামতের উপর ৩০ দিনের ফ্রি ফলো-আপ সার্ভিস ওয়ারেন্টি সংরক্ষিত।' : 'Protected by 30-day on-site free recall warranty for Dhaka & CTG.'}
            </p>
            <div style="font-family: var(--font-mono); font-size: 0.75rem; background: var(--bg-card); padding: 0.5rem; border-radius: var(--radius-sm); border: 1px solid var(--border-subtle);">
              Ref: ${job.id} | Tech: ${worker.nameEn} | Auth: VERIFIED_PRO_BD
            </div>
            <button class="btn-secondary mt-3" style="width: 100%; font-size: 0.8rem;" onclick="BookingEngine.printInvoice()">
              📄 ${lang === 'bn' ? 'ডিজিটাল ইনভয়েস / রশিদ ডাউনলোড করুন' : 'Download Service Invoice PDF'}
            </button>
          </div>
        </div>
      </div>
    `;

    this._drawCanvasMap();
  },

  sendChatMessage(text) {
    if (!text || !this.currentJob) return;
    const lang = I18N.currentLang || 'en';

    this.chatMessages.push({ sender: 'user', text });
    this.renderTrackerView();

    // Auto respond from technician after short delay
    setTimeout(() => {
      let reply = lang === 'bn' ? 'জি ভাই, আমি কাছাকাছি পৌঁছাচ্ছি। ৫ মিনিটের মধ্যে আসছি।' : 'Yes sir, I am almost there. Reaching in 5 minutes.';
      if (text.includes('গেট') || text.includes('gate')) {
        reply = lang === 'bn' ? 'ঠিক আছে ভাই, গেটে এসে কল দিচ্ছি।' : 'Sure, I will call you as soon as I arrive at the main gate.';
      }
      this.chatMessages.push({ sender: 'pro', text: reply });
      this.renderTrackerView();
    }, 1200);
  },

  _getStatusLabel(stepIndex, lang) {
    if (stepIndex === 1) return lang === 'bn' ? 'অর্ডার গ্রহণ হয়েছে' : 'Order Received';
    if (stepIndex === 2) return lang === 'bn' ? 'টেকনিশিয়ান রওনা হয়েছেন' : 'Dispatched / En Route';
    if (stepIndex === 3) return lang === 'bn' ? 'ঠিকানায় উপস্থিত' : 'Arrived at Location';
    return lang === 'bn' ? 'মেরামত সম্পন্ন' : 'Service Completed';
  },

  _drawCanvasMap() {
    const canvas = document.getElementById('liveTrackingCanvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.fillStyle = '#0f172a';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.strokeStyle = '#334155';
    ctx.lineWidth = 14;
    ctx.beginPath();
    ctx.moveTo(40, 110);
    ctx.bezierCurveTo(180, 40, 320, 180, 540, 110);
    ctx.stroke();

    ctx.strokeStyle = '#64748b';
    ctx.lineWidth = 2;
    ctx.setLineDash([8, 8]);
    ctx.stroke();
    ctx.setLineDash([]);

    ctx.fillStyle = '#ef4444';
    ctx.beginPath();
    ctx.arc(540, 110, 12, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 10px sans-serif';
    ctx.fillText('HOME', 525, 90);

    const step = this.currentJob ? this.currentJob.stepIndex : 1;
    let proX = 60;
    let proY = 110;
    if (step === 2) { proX = 260; proY = 115; }
    if (step >= 3) { proX = 520; proY = 110; }

    ctx.fillStyle = '#0d9488';
    ctx.beginPath();
    ctx.arc(proX, proY, 14, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#ffffff';
    ctx.fillText('🛵 PRO', proX - 18, proY - 18);
  },

  advanceSimulation() {
    if (!this.currentJob) return;
    if (this.currentJob.stepIndex < 4) {
      this.currentJob.stepIndex += 1;
      if (this.currentJob.stepIndex === 3) {
        this.currentJob.estimatedArrivalMins = 0;
      }
      this.renderTrackerView();
      if (window.App) {
        const lang = I18N.currentLang || 'en';
        window.App.showToast(this._getStatusLabel(this.currentJob.stepIndex, lang), 'info');
      }
    } else {
      if (window.App) {
        window.App.showToast(I18N.currentLang === 'bn' ? 'সার্ভিস সম্পন্ন হয়েছে!' : 'Service is already complete!', 'success');
      }
    }
  },

  startSimulation() {
    if (this.trackerInterval) clearInterval(this.trackerInterval);
    this.trackerInterval = setInterval(() => {
      if (this.currentJob && this.currentJob.stepIndex < 4) {
        this.currentJob.stepIndex += 1;
        this.renderTrackerView();
      } else {
        clearInterval(this.trackerInterval);
      }
    }, 12000);
  },

  cancelJob() {
    if (confirm(I18N.currentLang === 'bn' ? 'আপনি কি নিশ্চিতভাবে এই বুকিং বাতিল করতে চান?' : 'Are you sure you want to cancel this booking?')) {
      this.currentJob = null;
      if (this.trackerInterval) clearInterval(this.trackerInterval);
      this.renderTrackerView();
      if (window.App) {
        window.App.showToast(I18N.currentLang === 'bn' ? 'বুকিং বাতিল করা হয়েছে।' : 'Booking has been cancelled.', 'info');
      }
    }
  },

  printInvoice() {
    window.print();
  }
};

window.BookingEngine = BookingEngine;
