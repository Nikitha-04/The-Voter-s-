/* ============================================
   VOTER'S ROADMAP — Queue Status
   Crowdsourced wait times + reporting modal
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {
  initQueueStatus();
  initQueueModal();
  renderBarChart();
  startAutoRefresh();
});

/* ========== QUEUE DATA ========== */
let queueData = [
  { id: 1, name: 'Govt. Sr. Sec. School, Moti Bagh', city: 'New Delhi', address: 'Moti Bagh, New Delhi', queue: 'low', wait: 12, trend: 'stable', lastUpdated: Date.now() - 120000 },
  { id: 2, name: 'BMC School, Dadar', city: 'Mumbai', address: 'Dadar West, Mumbai', queue: 'high', wait: 50, trend: 'increasing', lastUpdated: Date.now() - 300000 },
  { id: 3, name: 'GHMC School, Ameerpet', city: 'Hyderabad', address: 'Ameerpet, Hyderabad', queue: 'high', wait: 55, trend: 'increasing', lastUpdated: Date.now() - 180000 },
  { id: 4, name: 'Govt. School, Indiranagar', city: 'Bangalore', address: 'Indiranagar, Bangalore', queue: 'high', wait: 40, trend: 'decreasing', lastUpdated: Date.now() - 240000 },
  { id: 5, name: 'Corporation School, T. Nagar', city: 'Chennai', address: 'T. Nagar, Chennai', queue: 'medium', wait: 25, trend: 'stable', lastUpdated: Date.now() - 60000 },
  { id: 6, name: 'Govt. Inter College, Hazratganj', city: 'Lucknow', address: 'Hazratganj, Lucknow', queue: 'medium', wait: 35, trend: 'increasing', lastUpdated: Date.now() - 200000 },
  { id: 7, name: 'ZP School, Shivajinagar', city: 'Pune', address: 'Shivajinagar, Pune', queue: 'low', wait: 15, trend: 'decreasing', lastUpdated: Date.now() - 90000 },
  { id: 8, name: 'Corporation School, Park Street', city: 'Kolkata', address: 'Park Street, Kolkata', queue: 'medium', wait: 22, trend: 'stable', lastUpdated: Date.now() - 150000 },
  { id: 9, name: 'Govt. School, C-Scheme', city: 'Jaipur', address: 'C-Scheme, Jaipur', queue: 'medium', wait: 28, trend: 'decreasing', lastUpdated: Date.now() - 280000 },
];

// Load any crowdsourced data from localStorage
function loadCrowdsourcedData() {
  const saved = localStorage.getItem('voter-queue-reports');
  if (saved) {
    try {
      const reports = JSON.parse(saved);
      reports.forEach(report => {
        const station = queueData.find(s => s.id === report.stationId);
        if (station) {
          station.queue = report.level;
          station.wait = report.wait;
          station.lastUpdated = report.timestamp;
          station.trend = report.wait > station.wait ? 'increasing' : report.wait < station.wait ? 'decreasing' : 'stable';
        }
      });
    } catch (e) { /* ignore */ }
  }
}

/* ========== RENDER QUEUE CARDS ========== */
function initQueueStatus() {
  loadCrowdsourcedData();
  renderQueueCards();
}

function renderQueueCards() {
  const grid = document.getElementById('queue-grid');
  grid.innerHTML = '';

  queueData.forEach(station => {
    const card = document.createElement('div');
    card.className = 'card queue-card';
    card.id = `queue-card-${station.id}`;

    const trendIcon = station.trend === 'increasing' ? '📈' : station.trend === 'decreasing' ? '📉' : '➡️';
    const trendText = station.trend.charAt(0).toUpperCase() + station.trend.slice(1);
    const queueEmoji = station.queue === 'low' ? '🟢' : station.queue === 'medium' ? '🟡' : '🔴';
    const timeAgo = getTimeAgo(station.lastUpdated);

    card.innerHTML = `
      <div class="queue-card__header">
        <h4 class="queue-card__name">${station.name}</h4>
        <span class="badge badge--${station.queue}">${queueEmoji} ${station.queue.charAt(0).toUpperCase() + station.queue.slice(1)}</span>
      </div>
      <div class="queue-card__address">
        <span>📍</span>
        <span>${station.address}</span>
      </div>
      <div class="queue-card__stats">
        <div class="queue-card__stat">
          <div class="queue-card__stat-value queue-card__stat-value--${station.queue}">${station.wait}</div>
          <div class="queue-card__stat-label">Est. Minutes</div>
        </div>
        <div class="queue-card__stat">
          <div class="queue-card__stat-value" style="font-size: 1.3rem;">${trendIcon}</div>
          <div class="queue-card__stat-label">${trendText}</div>
        </div>
      </div>
      <div class="queue-card__updated">Updated ${timeAgo}</div>
    `;

    grid.appendChild(card);
  });
}

/* ========== MODAL ========== */
function initQueueModal() {
  const overlay = document.getElementById('modal-overlay');
  const modal = document.getElementById('queue-modal');
  const openBtn = document.getElementById('queue-report-btn');
  const closeBtn = document.getElementById('modal-close');
  const submitBtn = document.getElementById('report-submit');
  const stationSelect = document.getElementById('report-station');
  let selectedLevel = null;

  // Populate station dropdown
  queueData.forEach(station => {
    const opt = document.createElement('option');
    opt.value = station.id;
    opt.textContent = `${station.name} — ${station.city}`;
    stationSelect.appendChild(opt);
  });

  // Open modal
  openBtn.addEventListener('click', () => {
    overlay.classList.add('modal-overlay--active');
    modal.classList.add('modal--active');
    modal.setAttribute('aria-hidden', 'false');
    modal.focus();
  });

  // Close modal
  function closeModal() {
    overlay.classList.remove('modal-overlay--active');
    modal.classList.remove('modal--active');
    modal.setAttribute('aria-hidden', 'true');
    openBtn.focus();
  }

  closeBtn.addEventListener('click', closeModal);
  overlay.addEventListener('click', closeModal);
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && modal.classList.contains('modal--active')) {
      closeModal();
    }
  });

  // Crowd level buttons
  document.querySelectorAll('.crowd-level-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.crowd-level-btn').forEach(b => {
        b.style.borderColor = 'transparent';
        b.style.transform = 'scale(1)';
      });
      btn.style.borderColor = 'var(--accent-primary)';
      btn.style.transform = 'scale(1.05)';
      selectedLevel = btn.dataset.level;
    });
  });

  // Submit report
  submitBtn.addEventListener('click', () => {
    const stationId = parseInt(stationSelect.value);
    const waitTime = parseInt(document.getElementById('report-wait').value);
    const comment = document.getElementById('report-comment').value;

    if (!stationId || !selectedLevel || isNaN(waitTime)) {
      showToast('⚠️ Please fill in all required fields.');
      return;
    }

    // Save to localStorage
    const reports = JSON.parse(localStorage.getItem('voter-queue-reports') || '[]');
    reports.push({
      stationId,
      level: selectedLevel,
      wait: waitTime,
      comment,
      timestamp: Date.now()
    });
    localStorage.setItem('voter-queue-reports', JSON.stringify(reports));

    // Update local data
    const station = queueData.find(s => s.id === stationId);
    if (station) {
      const oldWait = station.wait;
      station.queue = selectedLevel;
      station.wait = waitTime;
      station.lastUpdated = Date.now();
      station.trend = waitTime > oldWait ? 'increasing' : waitTime < oldWait ? 'decreasing' : 'stable';
    }

    renderQueueCards();
    closeModal();
    showToast('✅ Thank you! Your report has been submitted.');
    launchConfetti();

    // Reset form
    stationSelect.value = '';
    document.getElementById('report-wait').value = '';
    document.getElementById('report-comment').value = '';
    document.querySelectorAll('.crowd-level-btn').forEach(b => {
      b.style.borderColor = 'transparent';
      b.style.transform = 'scale(1)';
    });
    selectedLevel = null;
  });
}

/* ========== BAR CHART ========== */
function renderBarChart() {
  const chart = document.getElementById('queue-bar-chart');
  chart.innerHTML = '';

  const hours = ['7AM', '8AM', '9AM', '10AM', '11AM', '12PM', '1PM', '2PM', '3PM', '4PM', '5PM', '6PM'];
  const waitTimes = [10, 18, 35, 45, 55, 42, 30, 25, 38, 48, 35, 15];
  const maxWait = Math.max(...waitTimes);

  hours.forEach((hour, i) => {
    const bar = document.createElement('div');
    bar.className = 'bar-chart__bar';
    const percent = (waitTimes[i] / maxWait) * 100;
    bar.style.height = `${percent}%`;
    bar.dataset.label = hour;
    bar.dataset.value = `${waitTimes[i]}m`;

    // Color based on wait time
    if (waitTimes[i] <= 20) {
      bar.style.background = 'linear-gradient(to top, #2CB67D, #3FC68E)';
    } else if (waitTimes[i] <= 35) {
      bar.style.background = 'linear-gradient(to top, #FF8906, #FFA02E)';
    } else {
      bar.style.background = 'linear-gradient(to top, #E53170, #FF4081)';
    }

    chart.appendChild(bar);
  });
}

/* ========== AUTO REFRESH ========== */
function startAutoRefresh() {
  setInterval(() => {
    // Simulate small random changes
    queueData.forEach(station => {
      const change = Math.floor(Math.random() * 7) - 3; // -3 to +3
      station.wait = Math.max(3, Math.min(90, station.wait + change));

      if (station.wait <= 15) station.queue = 'low';
      else if (station.wait <= 35) station.queue = 'medium';
      else station.queue = 'high';

      if (change > 1) station.trend = 'increasing';
      else if (change < -1) station.trend = 'decreasing';
      else station.trend = 'stable';

      station.lastUpdated = Date.now();
    });

    renderQueueCards();
  }, 30000); // every 30 seconds
}

/* ========== HELPERS ========== */
function getTimeAgo(timestamp) {
  const seconds = Math.floor((Date.now() - timestamp) / 1000);
  if (seconds < 60) return 'just now';
  if (seconds < 3600) return `${Math.floor(seconds / 60)} min ago`;
  if (seconds < 86400) return `${Math.floor(seconds / 3600)} hr ago`;
  return `${Math.floor(seconds / 86400)} day(s) ago`;
}
