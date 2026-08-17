/**
 * ServiceSense AI — Intelligent Worker Matching & Ranking Engine
 * Evaluates verified local Bangladeshi technicians using a multi-criteria scoring model.
 */

const WorkerMatcher = {
  /**
   * Match & rank workers based on diagnostic category, user location, and urgency
   */
  rankWorkers({ category, userLocationId, urgency = 'Medium', sortBy = 'match' }) {
    const allWorkers = window.WORKERS_DATA || [];
    
    // Filter by matching or adjacent category
    let candidates = allWorkers.filter(w => {
      if (w.category === category) return true;
      // General cross-category compatibility (e.g. electrical covers generator/ips, ac covers fridge)
      if (category === 'ac_cooling' && w.category === 'refrigerator_freezer') return true;
      if (category === 'refrigerator_freezer' && w.category === 'ac_cooling') return true;
      if (category === 'generator_commercial' && w.category === 'electrical_ips') return true;
      return false;
    });

    if (candidates.length === 0) {
      candidates = allWorkers; // Fallback to full pool if strict category has no matches
    }

    // Score each candidate (0 - 100)
    const scoredCandidates = candidates.map(worker => {
      let score = 0;

      // 1. Category Specialty Match (Max 35 pts)
      if (worker.category === category) {
        score += 35;
      } else {
        score += 20;
      }

      // 2. Proximity / Location Match (Max 25 pts)
      const servesArea = worker.serviceAreas && worker.serviceAreas.includes(userLocationId);
      const isBaseArea = worker.baseAreaId === userLocationId;

      let distance = worker.distanceKm || 2.5;
      if (isBaseArea) {
        score += 25;
        distance = Math.max(0.8, distance * 0.7);
      } else if (servesArea) {
        score += 18;
        distance = distance * 1.1;
      } else {
        score += 8;
        distance = distance * 1.8;
      }

      // 3. Customer Rating & Job History (Max 20 pts)
      const ratingFactor = (worker.rating - 4.0) / 1.0; // scale 4.0-5.0 to 0-1
      const jobFactor = Math.min(1.0, worker.jobsCompleted / 500);
      score += Math.round(ratingFactor * 12 + jobFactor * 8);

      // 4. Price Affordability (Max 10 pts)
      // Lower hourly rate gives slightly higher score
      const priceFactor = Math.max(0, (700 - worker.hourlyRateBdt) / 300);
      score += Math.round(priceFactor * 10);

      // 5. Availability & Urgency (Max 10 pts)
      if (worker.isAvailableNow) {
        score += 10;
      } else if (urgency === 'Emergency' || urgency === 'High') {
        score -= 15; // Penalty for busy tech during emergency
      }

      const matchPercent = Math.min(99, Math.max(72, Math.round(score)));

      return {
        ...worker,
        computedDistanceKm: parseFloat(distance.toFixed(1)),
        matchScore: matchPercent
      };
    });

    // Apply sorting
    if (sortBy === 'rating') {
      scoredCandidates.sort((a, b) => b.rating - a.rating);
    } else if (sortBy === 'distance') {
      scoredCandidates.sort((a, b) => a.computedDistanceKm - b.computedDistanceKm);
    } else if (sortBy === 'price') {
      scoredCandidates.sort((a, b) => a.hourlyRateBdt - b.hourlyRateBdt);
    } else {
      // Default: Best Match Score
      scoredCandidates.sort((a, b) => b.matchScore - a.matchScore);
    }

    return scoredCandidates;
  }
};

window.WorkerMatcher = WorkerMatcher;
