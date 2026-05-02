/* ============================================
   MY VOTE — Main Application Controller
   Sidebar nav, theme toggle, scroll animations
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  initSidebar();
  initScrollReveal();
  initTypingEffect();
  initPollingProcess();
  initAssistant();
});

/* ========== THEME TOGGLE ========== */
function initTheme() {
  const toggle = document.getElementById('theme-toggle');
  const icon = document.getElementById('theme-icon');
  const html = document.documentElement;
  const saved = localStorage.getItem('myvote-theme') || 'light';
  html.setAttribute('data-theme', saved);
  icon.textContent = saved === 'dark' ? '☀️' : '🌙';

  toggle.addEventListener('click', () => {
    const next = html.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
    html.setAttribute('data-theme', next);
    icon.textContent = next === 'dark' ? '☀️' : '🌙';
    localStorage.setItem('myvote-theme', next);
  });
}

/* ========== SIDEBAR NAVIGATION ========== */
function initSidebar() {
  const sidebar = document.getElementById('sidebar');
  const overlay = document.getElementById('sidebar-overlay');
  const toggle = document.getElementById('sidebar-toggle');
  const links = document.querySelectorAll('.sidebar__link[data-section]');

  // Mobile toggle
  toggle.addEventListener('click', () => {
    sidebar.classList.toggle('sidebar--open');
    overlay.classList.toggle('sidebar__overlay--active');
    toggle.setAttribute('aria-expanded', sidebar.classList.contains('sidebar--open') ? 'true' : 'false');
  });

  overlay.addEventListener('click', () => {
    sidebar.classList.remove('sidebar--open');
    overlay.classList.remove('sidebar__overlay--active');
    toggle.setAttribute('aria-expanded', 'false');
  });

  // Close on link click (mobile)
  links.forEach(link => {
    link.addEventListener('click', () => {
      sidebar.classList.remove('sidebar--open');
      overlay.classList.remove('sidebar__overlay--active');
      toggle.setAttribute('aria-expanded', 'false');
    });
  });

  // Active link on scroll
  const sections = document.querySelectorAll('.section[id]');
  const navObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.id;
        links.forEach(link => {
          link.classList.toggle('sidebar__link--active', link.getAttribute('data-section') === id);
        });
      }
    });
  }, { rootMargin: '-20% 0px -60% 0px', threshold: 0 });

  sections.forEach(s => navObserver.observe(s));
}

/* ========== SCROLL REVEAL ========== */
function initScrollReveal() {
  const reveals = document.querySelectorAll('.reveal');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) entry.target.classList.add('reveal--visible');
    });
  }, { rootMargin: '0px 0px -80px 0px', threshold: 0.1 });
  reveals.forEach(el => observer.observe(el));
}

/* ========== TYPING EFFECT ========== */
function initTypingEffect() {
  const el = document.getElementById('typed-text');
  const phrases = ['Your Vote. Your Voice.', 'Your Roadmap to Democracy.', 'Every Vote Counts.', 'Be the Change. Vote!'];
  let pi = 0, ci = 0, deleting = false, speed = 80;

  function type() {
    const phrase = phrases[pi];
    if (deleting) { el.textContent = phrase.substring(0, --ci); speed = 40; }
    else { el.textContent = phrase.substring(0, ++ci); speed = 80; }

    if (!deleting && ci === phrase.length) { speed = 2000; deleting = true; }
    else if (deleting && ci === 0) { deleting = false; pi = (pi + 1) % phrases.length; speed = 400; }
    setTimeout(type, speed);
  }
  type();
}

/* ========== POLLING PROCESS STEPPER ========== */
function initPollingProcess() {
  const tabs = Array.from(document.querySelectorAll('.polling-stepper__tab'));
  const panels = Array.from(document.querySelectorAll('[data-step-panel]'));
  const prev = document.getElementById('polling-prev');
  const next = document.getElementById('polling-next');
  const whyButtons = document.querySelectorAll('.polling-step__why');
  let activeIndex = 0;

  if (!tabs.length || !panels.length) return;

  function setActive(index) {
    activeIndex = (index + tabs.length) % tabs.length;
    const activeStep = tabs[activeIndex].dataset.step;

    tabs.forEach(tab => {
      const isActive = tab.dataset.step === activeStep;
      tab.classList.toggle('polling-stepper__tab--active', isActive);
      tab.setAttribute('aria-selected', isActive ? 'true' : 'false');
    });

    panels.forEach(panel => {
      const isActive = panel.dataset.stepPanel === activeStep;
      panel.hidden = !isActive;
      panel.classList.toggle('polling-step--active', isActive);
    });
  }

  tabs.forEach((tab, index) => {
    tab.addEventListener('click', () => setActive(index));
  });

  prev?.addEventListener('click', () => setActive(activeIndex - 1));
  next?.addEventListener('click', () => setActive(activeIndex + 1));

  whyButtons.forEach(button => {
    button.addEventListener('click', () => {
      const reason = button.nextElementSibling;
      const expanded = button.getAttribute('aria-expanded') === 'true';
      button.setAttribute('aria-expanded', expanded ? 'false' : 'true');
      if (reason) reason.hidden = expanded;
    });
  });
}

/* ========== TOAST ========== */
function showToast(msg, dur = 3000) {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.classList.add('toast--visible');
  setTimeout(() => t.classList.remove('toast--visible'), dur);
}

/* ========== RULE-BASED ASSISTANT ========== */
function initAssistant() {
  const panel = document.getElementById('assistant-panel');
  const toggle = document.getElementById('assistant-toggle');
  const body = document.getElementById('assistant-body');
  const close = document.getElementById('assistant-close');
  const form = document.getElementById('assistant-form');
  const input = document.getElementById('assistant-input');
  const messages = document.getElementById('assistant-messages');
  const chips = document.querySelectorAll('.assistant-panel__chips button');

  if (!panel || !toggle || !body || !form || !input || !messages) return;

  function setOpen(open) {
    body.hidden = !open;
    panel.classList.toggle('assistant-panel--open', open);
    toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    if (open) input.focus();
  }

  function addMessage(text, type) {
    const msg = document.createElement('div');
    msg.className = `assistant-message assistant-message--${type}`;
    msg.textContent = text;
    messages.appendChild(msg);
    messages.scrollTop = messages.scrollHeight;
  }

  function answerQuestion(question) {
    const q = question.toLowerCase();

    if (q.includes('register') || q.includes('new voter') || q.includes('form 6')) {
      return 'For a new voter, use Form 6 on voters.eci.gov.in. Keep a photo, age proof, and address proof ready. After submission, note the reference ID and track verification.';
    }
    if (q.includes('shift') || q.includes('address') || q.includes('moved') || q.includes('correction') || q.includes('photo') || q.includes('replacement')) {
      return 'Use Form 8 for shifting residence, correcting electoral-roll details, requesting a replacement EPIC, or marking as a Person with Disability. Submit it on the official voter portal or through your ERO.';
    }
    if (q.includes('document') || q.includes('proof') || q.includes('aadhaar') || q.includes('passport')) {
      return 'Common documents include a passport-size photo, age proof, and address proof such as Aadhaar, passport, bank passbook, utility bill, or other accepted documents listed in the official form.';
    }
    if (q.includes('polling') || q.includes('station') || q.includes('booth') || q.includes('where')) {
      return 'Use the Polling Station Finder in this app for a demo flow. For real assigned booth details, verify through voters.eci.gov.in or official ECI services before election day.';
    }
    if (q.includes('queue') || q.includes('wait') || q.includes('crowd')) {
      return 'The queue section is demo data saved in this browser. For a hackathon demo, it shows how crowdsourced wait-time reporting could work.';
    }
    if (q.includes('timeline') || q.includes('date') || q.includes('deadline') || q.includes('election day')) {
      return 'The timeline section explains registration, roll publication, campaign period, polling day, and results. Replace demo dates with official ECI dates for the election you present.';
    }
    if (q.includes('carry') || q.includes('voting day') || q.includes('vote')) {
      return 'On voting day, carry your EPIC/Voter ID or another accepted identity document, confirm your polling station, follow booth instructions, and cast your vote privately.';
    }
    if (q.includes('google') || q.includes('gemini') || q.includes('ai')) {
      return 'This offline assistant is rule-based for a reliable demo. To satisfy Google Services more strongly, connect this chat UI to Gemini API or store queue reports in Firebase.';
    }

    return 'I can help with registration, Form 6, Form 8, documents, polling stations, queue demo data, voting-day steps, and timeline questions. Try asking one of those directly.';
  }

  function submitQuestion(question) {
    const cleaned = question.trim();
    if (!cleaned) return;
    addMessage(cleaned, 'user');
    addMessage(answerQuestion(cleaned), 'bot');
    input.value = '';
  }

  toggle.addEventListener('click', () => setOpen(body.hidden));
  close.addEventListener('click', () => setOpen(false));
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    submitQuestion(input.value);
  });
  chips.forEach(chip => {
    chip.addEventListener('click', () => {
      setOpen(true);
      submitQuestion(chip.dataset.question || chip.textContent);
    });
  });
}

/* ========== CONFETTI ========== */
function launchConfetti() {
  const colors = ['#6C63FF', '#FF6584', '#2CB67D', '#FF8906', '#3DA9FC'];
  for (let i = 0; i < 40; i++) {
    const p = document.createElement('div');
    p.className = 'confetti-piece';
    p.style.left = Math.random() * 100 + 'vw';
    p.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
    p.style.animationDelay = Math.random() * 2 + 's';
    p.style.animationDuration = (2 + Math.random() * 2) + 's';
    p.style.width = (6 + Math.random() * 8) + 'px';
    p.style.height = (6 + Math.random() * 8) + 'px';
    p.style.borderRadius = Math.random() > 0.5 ? '50%' : '2px';
    document.body.appendChild(p);
    setTimeout(() => p.remove(), 4000);
  }
}
