/* ============================================
   VOTER'S ROADMAP — Election Timeline
   Animated timeline + countdown timer
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {
  renderTimeline();
  startCountdown();
});

/* ========== TIMELINE DATA (ECI-based) ========== */
const timelineEvents = [
  {
    date: 'March 15, 2026',
    title: 'Registration Opens',
    description: 'New voter registration and Form 6 submission begins. Check your eligibility and register early!',
    icon: '📋',
    image: 'assets/images/voter-registration.png',
    status: 'completed'
  },
  {
    date: 'April 10, 2026',
    title: 'Last Date to Register',
    description: 'Final deadline to submit new voter registration forms (Form 6). Don\'t miss this date!',
    icon: '⏰',
    image: 'assets/images/election-timeline.png',
    status: 'completed'
  },
  {
    date: 'April 25, 2026',
    title: 'Electoral Roll Published',
    description: 'Final electoral roll is published. Check your name and details on the voter list.',
    icon: '📜',
    image: 'assets/images/voter-registration.png',
    status: 'completed'
  },
  {
    date: 'May 5, 2026',
    title: 'Candidate List Announced',
    description: 'Election Commission publishes the official list of candidates contesting from each constituency.',
    icon: '👥',
    image: 'assets/images/polling-station.png',
    status: 'active'
  },
  {
    date: 'May 5 - May 28, 2026',
    title: 'Campaign Period',
    description: 'Candidates campaign in their constituencies. Attend rallies, read manifestos, and make an informed choice.',
    icon: '📢',
    image: 'assets/images/hero-banner.png',
    status: 'upcoming'
  },
  {
    date: 'May 30, 2026',
    title: '🗳️ Election Day!',
    description: 'Cast your vote at your designated polling station between 7:00 AM and 6:00 PM. Carry your Voter ID!',
    icon: '🗳️',
    image: 'assets/images/polling-station.png',
    status: 'upcoming',
    isElectionDay: true
  },
  {
    date: 'June 2, 2026',
    title: 'Results Declared',
    description: 'Election results are announced. The counting process is broadcast live by the Election Commission.',
    icon: '🏆',
    image: 'assets/images/voting-complete.png',
    status: 'upcoming'
  }
];

/* ========== RENDER TIMELINE ========== */
function renderTimeline() {
  const container = document.getElementById('timeline-container');
  container.innerHTML = '';

  timelineEvents.forEach((event, index) => {
    const item = document.createElement('div');
    item.className = 'timeline__item';
    item.style.opacity = '0';
    item.style.transform = index % 2 === 0 ? 'translateX(-50px)' : 'translateX(50px)';
    item.style.transition = `all 0.6s ease ${index * 0.15}s`;

    const dotClass = event.status === 'completed' ? 'timeline__dot--completed' : 
                     event.status === 'active' ? '' : 'timeline__dot--upcoming';

    const cardBorder = event.isElectionDay ? 'border: 2px solid var(--accent-secondary);' : '';
    const cardGlow = event.isElectionDay ? 'box-shadow: 0 0 20px rgba(255, 101, 132, 0.15);' : '';

    item.innerHTML = `
      <div class="timeline__dot ${dotClass}"></div>
      <div class="card timeline__card" style="${cardBorder} ${cardGlow}">
        <img src="${event.image}" alt="${event.title}" class="timeline__image">
        <span class="timeline__date">${event.date}</span>
        <h4 class="timeline__title">${event.icon} ${event.title}</h4>
        <p class="timeline__text">${event.description}</p>
        ${event.status === 'completed' ? '<span class="badge badge--low" style="margin-top: 8px;">✅ Completed</span>' : ''}
        ${event.status === 'active' ? '<span class="badge badge--medium" style="margin-top: 8px;">🔶 Current Phase</span>' : ''}
        ${event.isElectionDay ? '<span class="badge badge--high" style="margin-top: 8px;">📍 Mark Your Calendar!</span>' : ''}
      </div>
    `;

    container.appendChild(item);
  });

  // Animate timeline items on scroll
  const timelineObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateX(0)';
      }
    });
  }, { rootMargin: '0px 0px -50px 0px', threshold: 0.1 });

  document.querySelectorAll('.timeline__item').forEach(item => {
    timelineObserver.observe(item);
  });
}

/* ========== COUNTDOWN TIMER ========== */
function startCountdown() {
  // Find the next upcoming event
  const electionDay = timelineEvents.find(e => e.isElectionDay);
  const targetDate = new Date('2026-05-30T07:00:00+05:30');
  const label = document.getElementById('countdown-label');

  function updateCountdown() {
    const now = new Date();
    const diff = targetDate - now;

    if (diff <= 0) {
      document.getElementById('cd-days').textContent = '00';
      document.getElementById('cd-hours').textContent = '00';
      document.getElementById('cd-mins').textContent = '00';
      document.getElementById('cd-secs').textContent = '00';
      label.textContent = '🗳️ Election Day is HERE! Go vote!';
      label.style.color = 'var(--accent-secondary)';
      label.style.fontWeight = '700';
      label.style.fontSize = '1.1rem';
      return;
    }

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const mins = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    const secs = Math.floor((diff % (1000 * 60)) / 1000);

    animateValue('cd-days', days);
    animateValue('cd-hours', hours);
    animateValue('cd-mins', mins);
    animateValue('cd-secs', secs);

    label.innerHTML = `until <strong style="color: var(--accent-primary);">Election Day — May 30, 2026</strong>`;
  }

  function animateValue(elementId, newValue) {
    const el = document.getElementById(elementId);
    const formatted = String(newValue).padStart(2, '0');
    if (el.textContent !== formatted) {
      el.style.transform = 'translateY(-5px)';
      el.style.opacity = '0.5';
      setTimeout(() => {
        el.textContent = formatted;
        el.style.transform = 'translateY(0)';
        el.style.opacity = '1';
      }, 150);
      el.style.transition = 'all 0.15s ease';
    }
  }

  updateCountdown();
  setInterval(updateCountdown, 1000);
}
