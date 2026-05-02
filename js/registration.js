/* ============================================
   MY VOTE — Registration (Two-Path Flow)
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {
  initRegPaths();
  initUpdateForm();
  initCheckDetails();
  initApplyTabs();
  populateStateDropdowns();
});

/* ========== PATH SELECTOR ========== */
function initRegPaths() {
  const selector = document.getElementById('reg-path-selector');
  const panelHas = document.getElementById('panel-has-id');
  const panelNo = document.getElementById('panel-no-id');

  document.getElementById('path-yes').addEventListener('click', () => {
    selector.style.display = 'none';
    panelHas.style.display = 'block';
    panelHas.style.animation = 'fadeInUp 0.5s ease';
  });

  document.getElementById('path-no').addEventListener('click', () => {
    selector.style.display = 'none';
    panelNo.style.display = 'block';
    panelNo.style.animation = 'fadeInUp 0.5s ease';
  });

  document.getElementById('back-from-has').addEventListener('click', () => {
    panelHas.style.display = 'none';
    selector.style.display = 'grid';
  });

  document.getElementById('back-from-no').addEventListener('click', () => {
    panelNo.style.display = 'none';
    selector.style.display = 'grid';
  });

  // Eligibility checkboxes → show documents section
  const eligCbs = document.querySelectorAll('#panel-no-id .reg-eligibility input[type="checkbox"]');
  const eligResult = document.getElementById('elig-result');
  const docsSection = document.getElementById('docs-section');
  const applySection = document.getElementById('apply-section');

  eligCbs.forEach(cb => {
    cb.addEventListener('change', () => {
      const allChecked = Array.from(eligCbs).every(c => c.checked);
      if (allChecked) {
        eligResult.style.display = 'block';
        eligResult.innerHTML = '<div style="padding:var(--space-md);background:var(--accent-success-light);border-radius:var(--radius-md);border:1px solid var(--accent-success);color:var(--accent-success);font-weight:600;">✅ You are eligible to apply for a Voter ID!</div>';
        docsSection.style.display = 'block';
        docsSection.style.animation = 'fadeInUp 0.5s ease';
      } else {
        eligResult.style.display = 'none';
        docsSection.style.display = 'none';
        applySection.style.display = 'none';
      }
    });
  });

  // Document checkboxes → show apply section
  const docCbs = document.querySelectorAll('#docs-section input[type="checkbox"]');
  docCbs.forEach(cb => {
    cb.addEventListener('change', () => {
      const allChecked = Array.from(docCbs).every(c => c.checked);
      if (allChecked) {
        applySection.style.display = 'block';
        applySection.style.animation = 'fadeInUp 0.5s ease';
      } else {
        applySection.style.display = 'none';
      }
    });
  });
}

/* ========== CHECK DETAILS ========== */
function initCheckDetails() {
  const btn = document.getElementById('check-details-btn');
  if (!btn) return;

  btn.addEventListener('click', () => {
    const rawEpic = document.getElementById('check-epic').value.trim();
    const epic = rawEpic.replace(/[^a-z0-9]/gi, '').slice(0, 10).toUpperCase();
    const result = document.getElementById('check-result');

    if (!epic) { showToast('⚠️ Please enter your EPIC number.'); return; }
    if (epic.length < 10) { showToast('⚠️ EPIC number should be 10 characters.'); return; }

    result.innerHTML = '<div style="text-align:center;padding:var(--space-md);"><div class="spinner" style="margin:0 auto;"></div><p style="margin-top:8px;font-size:0.9rem;">Searching...</p></div>';

    setTimeout(() => {
      result.innerHTML = `
        <div style="padding:var(--space-md);background:var(--accent-success-light);border-radius:var(--radius-md);border:1px solid var(--accent-success);">
          <h4 style="color:var(--accent-success);margin-bottom:8px;">✅ Voter Found!</h4>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:6px;font-size:0.85rem;color:var(--text-secondary);">
            <div><strong>EPIC:</strong> ${epic}</div>
            <div><strong>Name:</strong> Voter Name</div>
            <div><strong>Constituency:</strong> Sample Assembly</div>
            <div><strong>Part No:</strong> 142</div>
          </div>
          <p style="margin-top:8px;font-size:0.8rem;color:var(--text-secondary);">💡 Simulated result. Visit <a href="https://voters.eci.gov.in" target="_blank" rel="noopener noreferrer">NVSP</a> for actual data.</p>
        </div>`;
    }, 1200);
  });
}

/* ========== UPDATE FORM ========== */
function initUpdateForm() {
  const sel = document.getElementById('update-type-select');
  const info = document.getElementById('update-info-box');
  if (!sel || !info) return;

  const forms = {
    address: { form: 'Form 8', desc: 'For shifting residence within or outside the constituency.' },
    shift: { form: 'Form 8', desc: 'Use Form 8 to shift residence to your new address.' },
    correction: { form: 'Form 8', desc: 'For correcting name, age, gender, or other electoral-roll details.' },
    photo: { form: 'Form 8', desc: 'For replacement EPIC or photograph-related correction requests.' }
  };

  sel.addEventListener('change', () => {
    const f = forms[sel.value];
    info.innerHTML = `<p style="color:var(--accent-info);font-weight:600;">📋 Form: ${f.form}</p><p style="color:var(--text-secondary);font-size:0.9rem;">${f.desc}</p>`;
  });
}

/* ========== APPLY TABS ========== */
function initApplyTabs() {
  const tabs = document.querySelectorAll('#apply-tabs .tab');
  const online = document.getElementById('apply-online');
  const offline = document.getElementById('apply-offline');
  if (!tabs.length) return;

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('tab--active'));
      tab.classList.add('tab--active');
      if (tab.dataset.tab === 'online') { online.style.display = ''; offline.style.display = 'none'; }
      else { online.style.display = 'none'; offline.style.display = ''; }
    });
  });
}

/* ========== INDIAN STATES DATA ========== */
const indianStates = {
  'Andhra Pradesh': { districts: ['Anantapur','Chittoor','East Godavari','Guntur','Krishna','Kurnool','Nellore','Prakasam','Srikakulam','Visakhapatnam','West Godavari','YSR Kadapa'] },
  'Arunachal Pradesh': { districts: ['Changlang','East Kameng','Itanagar','Papum Pare','Tawang','West Kameng'] },
  'Assam': { districts: ['Barpeta','Cachar','Dibrugarh','Guwahati','Jorhat','Kamrup','Nagaon','Tinsukia'] },
  'Bihar': { districts: ['Begusarai','Bhagalpur','Gaya','Muzaffarpur','Nalanda','Patna','Purnia','Vaishali'] },
  'Chhattisgarh': { districts: ['Bilaspur','Durg','Korba','Raipur','Rajnandgaon'] },
  'Goa': { districts: ['North Goa','South Goa'] },
  'Gujarat': { districts: ['Ahmedabad','Gandhinagar','Junagadh','Kutch','Rajkot','Surat','Vadodara'] },
  'Haryana': { districts: ['Ambala','Faridabad','Gurugram','Hisar','Karnal','Panipat','Rohtak'] },
  'Himachal Pradesh': { districts: ['Dharamshala','Hamirpur','Kullu','Mandi','Shimla','Solan'] },
  'Jharkhand': { districts: ['Bokaro','Dhanbad','Hazaribagh','Jamshedpur','Ranchi'] },
  'Karnataka': { districts: ['Bangalore Urban','Belgaum','Bellary','Dakshina Kannada','Dharwad','Gulbarga','Mysore','Shimoga','Udupi'] },
  'Kerala': { districts: ['Alappuzha','Ernakulam','Kannur','Kollam','Kottayam','Kozhikode','Malappuram','Palakkad','Thiruvananthapuram','Thrissur'] },
  'Madhya Pradesh': { districts: ['Bhopal','Gwalior','Indore','Jabalpur','Ujjain'] },
  'Maharashtra': { districts: ['Aurangabad','Kolhapur','Mumbai City','Mumbai Suburban','Nagpur','Nashik','Pune','Thane'] },
  'Manipur': { districts: ['Bishnupur','Imphal East','Imphal West','Thoubal'] },
  'Meghalaya': { districts: ['East Garo Hills','East Khasi Hills','Ri Bhoi','West Garo Hills'] },
  'Mizoram': { districts: ['Aizawl','Champhai','Kolasib','Lunglei'] },
  'Nagaland': { districts: ['Dimapur','Kohima','Mokokchung','Mon'] },
  'Odisha': { districts: ['Balasore','Bhubaneswar','Cuttack','Puri','Sambalpur'] },
  'Punjab': { districts: ['Amritsar','Bathinda','Jalandhar','Ludhiana','Mohali','Patiala'] },
  'Rajasthan': { districts: ['Ajmer','Alwar','Bikaner','Jaipur','Jodhpur','Kota','Udaipur'] },
  'Sikkim': { districts: ['East Sikkim','North Sikkim','South Sikkim','West Sikkim'] },
  'Tamil Nadu': { districts: ['Chennai','Coimbatore','Kanchipuram','Madurai','Salem','Thanjavur','Tiruchirappalli','Vellore'] },
  'Telangana': { districts: ['Adilabad','Hyderabad','Karimnagar','Khammam','Mahabubnagar','Medak','Nalgonda','Nizamabad','Ranga Reddy','Warangal'] },
  'Tripura': { districts: ['North Tripura','South Tripura','West Tripura'] },
  'Uttar Pradesh': { districts: ['Agra','Allahabad','Bareilly','Ghaziabad','Gorakhpur','Kanpur','Lucknow','Meerut','Noida','Varanasi'] },
  'Uttarakhand': { districts: ['Dehradun','Haridwar','Nainital','Udham Singh Nagar'] },
  'West Bengal': { districts: ['Darjeeling','Hooghly','Howrah','Kolkata','Malda','Nadia','North 24 Parganas'] },
  'Delhi': { districts: ['Central Delhi','East Delhi','New Delhi','North Delhi','South Delhi','South West Delhi','West Delhi'] },
  'Jammu & Kashmir': { districts: ['Anantnag','Baramulla','Jammu','Kathua','Srinagar','Udhampur'] },
  'Ladakh': { districts: ['Kargil','Leh'] },
  'Puducherry': { districts: ['Karaikal','Puducherry','Yanam'] },
  'Chandigarh': { districts: ['Chandigarh'] },
  'Andaman & Nicobar': { districts: ['South Andaman'] },
  'Lakshadweep': { districts: ['Lakshadweep'] }
};

function populateStateDropdowns() {
  const selects = document.querySelectorAll('#finder-state');
  const names = Object.keys(indianStates).sort();
  selects.forEach(sel => {
    names.forEach(s => {
      const o = document.createElement('option');
      o.value = s; o.textContent = s;
      sel.appendChild(o);
    });
  });
}

function populateDistricts(stateName, districtSelect) {
  districtSelect.innerHTML = '<option value="">Select District</option>';
  if (stateName && indianStates[stateName]) {
    indianStates[stateName].districts.forEach(d => {
      const o = document.createElement('option');
      o.value = d; o.textContent = d;
      districtSelect.appendChild(o);
    });
    districtSelect.disabled = false;
  } else { districtSelect.disabled = true; }
}
