/* ============================================
   VOTER'S ROADMAP — Polling Station Finder
   Leaflet map + India-wide location selector
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {
  initPollingFinder();
});

let map;
let markers = [];
let userMarker = null;

/* ========== SIMULATED POLLING STATION DATA ========== */
const pollingStations = {
  'Delhi': {
    'New Delhi': [
      { name: 'Govt. Senior Secondary School, Moti Bagh', lat: 28.5820, lng: 77.1740, address: 'Moti Bagh, New Delhi - 110021', time: '7:00 AM - 6:00 PM', access: 'Wheelchair ramp, Braille signage', queue: 'low', wait: 12 },
      { name: 'Delhi Public Library, Sarojini Nagar', lat: 28.5745, lng: 77.2000, address: 'Sarojini Nagar, New Delhi - 110023', time: '7:00 AM - 6:00 PM', access: 'Ground floor, Wide entrance', queue: 'medium', wait: 25 },
      { name: 'Kendriya Vidyalaya, R.K. Puram', lat: 28.5648, lng: 77.1800, address: 'R.K. Puram Sector-2, New Delhi', time: '7:00 AM - 6:00 PM', access: 'Wheelchair accessible', queue: 'low', wait: 8 },
    ],
    'South Delhi': [
      { name: 'Govt. Boys School, Hauz Khas', lat: 28.5494, lng: 77.2001, address: 'Hauz Khas Village, South Delhi - 110016', time: '7:00 AM - 6:00 PM', access: 'Ground floor booth', queue: 'high', wait: 45 },
      { name: 'Community Centre, Malviya Nagar', lat: 28.5316, lng: 77.2120, address: 'Malviya Nagar, South Delhi - 110017', time: '7:00 AM - 6:00 PM', access: 'Ramp available', queue: 'low', wait: 10 },
    ],
    'East Delhi': [
      { name: 'MCD Primary School, Preet Vihar', lat: 28.6385, lng: 77.2948, address: 'Preet Vihar, East Delhi - 110092', time: '7:00 AM - 6:00 PM', access: 'Ground floor', queue: 'medium', wait: 20 },
    ],
    'North Delhi': [
      { name: 'Govt. Girls School, Civil Lines', lat: 28.6800, lng: 77.2250, address: 'Civil Lines, North Delhi - 110054', time: '7:00 AM - 6:00 PM', access: 'Fully accessible', queue: 'low', wait: 5 },
    ]
  },
  'Maharashtra': {
    'Mumbai City': [
      { name: 'BMC School, Dadar', lat: 19.0190, lng: 72.8426, address: 'Dadar West, Mumbai - 400028', time: '7:00 AM - 6:00 PM', access: 'Wheelchair ramp', queue: 'high', wait: 50 },
      { name: 'Municipal School, Worli', lat: 19.0103, lng: 72.8179, address: 'Worli Naka, Mumbai - 400018', time: '7:00 AM - 6:00 PM', access: 'Ground floor', queue: 'medium', wait: 30 },
    ],
    'Pune': [
      { name: 'ZP School, Shivajinagar', lat: 18.5312, lng: 73.8472, address: 'Shivajinagar, Pune - 411005', time: '7:00 AM - 6:00 PM', access: 'Ramp, Braille', queue: 'low', wait: 15 },
      { name: 'Community Hall, Kothrud', lat: 18.5074, lng: 73.8077, address: 'Kothrud, Pune - 411038', time: '7:00 AM - 6:00 PM', access: 'Fully accessible', queue: 'medium', wait: 22 },
    ],
    'Nagpur': [
      { name: 'Govt. School, Dharampeth', lat: 21.1466, lng: 79.0762, address: 'Dharampeth, Nagpur - 440010', time: '7:00 AM - 6:00 PM', access: 'Ground floor', queue: 'low', wait: 8 },
    ]
  },
  'Karnataka': {
    'Bangalore Urban': [
      { name: 'Govt. Higher Primary School, Indiranagar', lat: 12.9784, lng: 77.6408, address: 'Indiranagar, Bangalore - 560038', time: '7:00 AM - 6:00 PM', access: 'Wheelchair accessible', queue: 'high', wait: 40 },
      { name: 'BBMP Community Hall, Koramangala', lat: 12.9352, lng: 77.6245, address: 'Koramangala, Bangalore - 560034', time: '7:00 AM - 6:00 PM', access: 'Ramp available', queue: 'medium', wait: 28 },
      { name: 'Kendriya Vidyalaya, Malleswaram', lat: 13.0035, lng: 77.5648, address: 'Malleswaram, Bangalore - 560003', time: '7:00 AM - 6:00 PM', access: 'Fully accessible', queue: 'low', wait: 12 },
    ],
    'Mysore': [
      { name: 'Govt. School, Saraswathipuram', lat: 12.3132, lng: 76.6503, address: 'Saraswathipuram, Mysore - 570009', time: '7:00 AM - 6:00 PM', access: 'Ground floor', queue: 'low', wait: 10 },
    ]
  },
  'Tamil Nadu': {
    'Chennai': [
      { name: 'Corporation School, T. Nagar', lat: 13.0418, lng: 80.2341, address: 'T. Nagar, Chennai - 600017', time: '7:00 AM - 6:00 PM', access: 'Ramp, Signage', queue: 'medium', wait: 25 },
      { name: 'Govt. Higher Sec. School, Adyar', lat: 13.0067, lng: 80.2565, address: 'Adyar, Chennai - 600020', time: '7:00 AM - 6:00 PM', access: 'Wheelchair ramp', queue: 'low', wait: 14 },
    ],
    'Coimbatore': [
      { name: 'Panchayat Union School, RS Puram', lat: 11.0062, lng: 76.9553, address: 'RS Puram, Coimbatore - 641002', time: '7:00 AM - 6:00 PM', access: 'Ground floor', queue: 'low', wait: 9 },
    ]
  },
  'Telangana': {
    'Hyderabad': [
      { name: 'GHMC School, Ameerpet', lat: 17.4375, lng: 78.4483, address: 'Ameerpet, Hyderabad - 500016', time: '7:00 AM - 6:00 PM', access: 'Wheelchair ramp', queue: 'high', wait: 55 },
      { name: 'Govt. School, Mehdipatnam', lat: 17.3950, lng: 78.4424, address: 'Mehdipatnam, Hyderabad - 500028', time: '7:00 AM - 6:00 PM', access: 'Ground floor', queue: 'medium', wait: 30 },
      { name: 'Community Hall, Kukatpally', lat: 17.4948, lng: 78.3996, address: 'Kukatpally, Hyderabad - 500072', time: '7:00 AM - 6:00 PM', access: 'Fully accessible', queue: 'low', wait: 10 },
    ],
    'Warangal': [
      { name: 'ZP High School, Hanamkonda', lat: 17.9804, lng: 79.5941, address: 'Hanamkonda, Warangal - 506001', time: '7:00 AM - 6:00 PM', access: 'Ramp available', queue: 'low', wait: 7 },
    ],
    'Ranga Reddy': [
      { name: 'Govt. School, Shamshabad', lat: 17.2543, lng: 78.4265, address: 'Shamshabad, RR Dist - 501218', time: '7:00 AM - 6:00 PM', access: 'Ground floor', queue: 'medium', wait: 20 },
    ]
  },
  'Uttar Pradesh': {
    'Lucknow': [
      { name: 'Govt. Inter College, Hazratganj', lat: 26.8504, lng: 80.9462, address: 'Hazratganj, Lucknow - 226001', time: '7:00 AM - 6:00 PM', access: 'Wheelchair ramp', queue: 'medium', wait: 35 },
      { name: 'Primary School, Gomti Nagar', lat: 26.8568, lng: 80.9850, address: 'Gomti Nagar, Lucknow - 226010', time: '7:00 AM - 6:00 PM', access: 'Fully accessible', queue: 'low', wait: 12 },
    ],
    'Noida': [
      { name: 'Govt. School, Sector 62', lat: 28.6270, lng: 77.3650, address: 'Sector 62, Noida - 201301', time: '7:00 AM - 6:00 PM', access: 'Ground floor', queue: 'low', wait: 10 },
    ],
    'Varanasi': [
      { name: 'Municipal School, Godowlia', lat: 25.3176, lng: 82.9980, address: 'Godowlia, Varanasi - 221001', time: '7:00 AM - 6:00 PM', access: 'Ramp available', queue: 'high', wait: 45 },
    ]
  },
  'West Bengal': {
    'Kolkata': [
      { name: 'Corporation School, Park Street', lat: 22.5522, lng: 88.3525, address: 'Park Street, Kolkata - 700016', time: '7:00 AM - 6:00 PM', access: 'Wheelchair accessible', queue: 'medium', wait: 22 },
      { name: 'Govt. School, Salt Lake', lat: 22.5807, lng: 88.4137, address: 'Salt Lake, Kolkata - 700091', time: '7:00 AM - 6:00 PM', access: 'Fully accessible', queue: 'low', wait: 8 },
    ]
  },
  'Rajasthan': {
    'Jaipur': [
      { name: 'Govt. School, C-Scheme', lat: 26.9050, lng: 75.8015, address: 'C-Scheme, Jaipur - 302001', time: '7:00 AM - 6:00 PM', access: 'Ramp, Signage', queue: 'medium', wait: 28 },
      { name: 'Community Centre, Vaishali Nagar', lat: 26.9105, lng: 75.7370, address: 'Vaishali Nagar, Jaipur - 302021', time: '7:00 AM - 6:00 PM', access: 'Ground floor', queue: 'low', wait: 11 },
    ]
  },
  'Gujarat': {
    'Ahmedabad': [
      { name: 'AMC School, Navrangpura', lat: 23.0365, lng: 72.5614, address: 'Navrangpura, Ahmedabad - 380009', time: '7:00 AM - 6:00 PM', access: 'Wheelchair ramp', queue: 'medium', wait: 25 },
      { name: 'Govt. School, Maninagar', lat: 23.0063, lng: 72.6057, address: 'Maninagar, Ahmedabad - 380008', time: '7:00 AM - 6:00 PM', access: 'Ground floor', queue: 'low', wait: 13 },
    ],
    'Surat': [
      { name: 'SMC School, Adajan', lat: 21.1866, lng: 72.7873, address: 'Adajan, Surat - 395009', time: '7:00 AM - 6:00 PM', access: 'Fully accessible', queue: 'low', wait: 9 },
    ]
  },
  'Kerala': {
    'Thiruvananthapuram': [
      { name: 'Govt. LP School, Vanchiyoor', lat: 8.4892, lng: 76.9516, address: 'Vanchiyoor, Trivandrum - 695035', time: '7:00 AM - 6:00 PM', access: 'Ground floor', queue: 'low', wait: 10 },
    ],
    'Ernakulam': [
      { name: 'Govt. School, Fort Kochi', lat: 9.9641, lng: 76.2420, address: 'Fort Kochi, Ernakulam - 682001', time: '7:00 AM - 6:00 PM', access: 'Ramp available', queue: 'medium', wait: 18 },
    ]
  },
  'Punjab': {
    'Amritsar': [
      { name: 'Govt. School, Hall Gate', lat: 31.6340, lng: 74.8723, address: 'Hall Gate, Amritsar - 143001', time: '7:00 AM - 6:00 PM', access: 'Wheelchair accessible', queue: 'medium', wait: 20 },
    ],
    'Ludhiana': [
      { name: 'Municipal School, Civil Lines', lat: 30.9121, lng: 75.8573, address: 'Civil Lines, Ludhiana - 141001', time: '7:00 AM - 6:00 PM', access: 'Ground floor', queue: 'low', wait: 12 },
    ]
  }
};

/* ========== INIT ========== */
function initPollingFinder() {
  // Initialize map centered on India
  map = L.map('polling-map', {
    center: [20.5937, 78.9629],
    zoom: 5,
    zoomControl: true,
    scrollWheelZoom: true
  });

  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '© OpenStreetMap contributors',
    maxZoom: 18
  }).addTo(map);

  // Fix map rendering in hidden/scrolled sections
  setTimeout(() => map.invalidateSize(), 500);
  const finderSection = document.getElementById('finder');
  const mapObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        setTimeout(() => map.invalidateSize(), 200);
      }
    });
  });
  mapObserver.observe(finderSection);

  // Cascading dropdowns
  const stateSelect = document.getElementById('finder-state');
  const districtSelect = document.getElementById('finder-district');
  const constituencySelect = document.getElementById('finder-constituency');

  stateSelect.addEventListener('change', () => {
    const state = stateSelect.value;
    districtSelect.innerHTML = '<option value="">Select District</option>';
    constituencySelect.innerHTML = '<option value="">Select Constituency</option>';
    constituencySelect.disabled = true;

    if (state && indianStates[state]) {
      indianStates[state].districts.forEach(d => {
        const opt = document.createElement('option');
        opt.value = d;
        opt.textContent = d;
        districtSelect.appendChild(opt);
      });
      districtSelect.disabled = false;
    } else {
      districtSelect.disabled = true;
    }
  });

  districtSelect.addEventListener('change', () => {
    const state = stateSelect.value;
    const district = districtSelect.value;
    constituencySelect.innerHTML = '<option value="">Select Constituency</option>';

    if (state && district && pollingStations[state] && pollingStations[state][district]) {
      const stations = pollingStations[state][district];
      stations.forEach((s, i) => {
        const opt = document.createElement('option');
        opt.value = i;
        opt.textContent = s.name;
        constituencySelect.appendChild(opt);
      });
      constituencySelect.disabled = false;
    } else if (district) {
      // Generate simulated stations for districts without data
      const opt = document.createElement('option');
      opt.value = 'simulated';
      opt.textContent = `Govt. School, ${district}`;
      constituencySelect.appendChild(opt);
      constituencySelect.disabled = false;
    }
  });

  // Search button
  document.getElementById('finder-search').addEventListener('click', handleFinderSearch);

  // GPS button
  document.getElementById('finder-gps').addEventListener('click', handleGPSSearch);
}

/* ========== SEARCH ========== */
function handleFinderSearch() {
  const state = document.getElementById('finder-state').value;
  const district = document.getElementById('finder-district').value;

  if (!state || !district) {
    showToast('⚠️ Please select a state and district.');
    return;
  }

  clearMarkers();

  if (pollingStations[state] && pollingStations[state][district]) {
    const stations = pollingStations[state][district];
    const bounds = [];

    stations.forEach((station, index) => {
      const marker = createStationMarker(station, index);
      bounds.push([station.lat, station.lng]);
    });

    if (bounds.length > 0) {
      map.fitBounds(bounds, { padding: [50, 50], maxZoom: 14 });
    }

    showToast(`📍 Found ${stations.length} polling station(s) in ${district}, ${state}`);
  } else {
    // Simulate a station for districts without data
    simulateStation(state, district);
  }
}

function simulateStation(state, district) {
  // Use Nominatim to geocode the district
  const query = `${district}, ${state}, India`;
  fetch(`https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(query)}&limit=1`)
    .then(res => res.json())
    .then(data => {
      if (data.length > 0) {
        const lat = parseFloat(data[0].lat);
        const lng = parseFloat(data[0].lon);

        // Generate simulated stations around the location
        const simulated = [
          { name: `Govt. Primary School, ${district}`, lat: lat + 0.005, lng: lng + 0.003, address: `Ward 1, ${district}, ${state}`, time: '7:00 AM - 6:00 PM', access: 'Ground floor', queue: 'low', wait: Math.floor(Math.random() * 30) + 5 },
          { name: `Municipal Community Hall, ${district}`, lat: lat - 0.003, lng: lng + 0.007, address: `Ward 5, ${district}, ${state}`, time: '7:00 AM - 6:00 PM', access: 'Wheelchair ramp', queue: 'medium', wait: Math.floor(Math.random() * 30) + 10 },
          { name: `Zila Parishad School, ${district}`, lat: lat + 0.008, lng: lng - 0.004, address: `Ward 12, ${district}, ${state}`, time: '7:00 AM - 6:00 PM', access: 'Fully accessible', queue: 'low', wait: Math.floor(Math.random() * 20) + 5 },
        ];

        const bounds = [];
        simulated.forEach((station, index) => {
          createStationMarker(station, index);
          bounds.push([station.lat, station.lng]);
        });

        map.fitBounds(bounds, { padding: [50, 50], maxZoom: 14 });
        showToast(`📍 Found ${simulated.length} polling stations in ${district}, ${state}`);
      } else {
        showToast('⚠️ Could not locate this district. Try another one.');
      }
    })
    .catch(() => {
      showToast('⚠️ Network error. Please check your connection.');
    });
}

/* ========== GPS SEARCH ========== */
function handleGPSSearch() {
  if (!navigator.geolocation) {
    showToast('⚠️ Geolocation is not supported by your browser.');
    return;
  }

  showToast('📡 Detecting your location...');

  navigator.geolocation.getCurrentPosition(
    (position) => {
      const { latitude, longitude } = position.coords;
      clearMarkers();

      // Add user marker
      const userIcon = L.divIcon({
        className: 'user-marker',
        html: '<div style="width:20px;height:20px;background:#3DA9FC;border-radius:50%;border:3px solid #fff;box-shadow:0 0 10px rgba(61,169,252,0.5);animation:pulse 2s infinite;"></div>',
        iconSize: [20, 20],
        iconAnchor: [10, 10]
      });

      userMarker = L.marker([latitude, longitude], { icon: userIcon })
        .addTo(map)
        .bindPopup('<strong>📍 You are here</strong>')
        .openPopup();

      // Find nearest station
      let nearestStation = null;
      let minDist = Infinity;

      Object.keys(pollingStations).forEach(state => {
        Object.keys(pollingStations[state]).forEach(district => {
          pollingStations[state][district].forEach(station => {
            const dist = getDistance(latitude, longitude, station.lat, station.lng);
            if (dist < minDist) {
              minDist = dist;
              nearestStation = station;
            }
          });
        });
      });

      if (nearestStation) {
        createStationMarker(nearestStation, 0);

        // Draw line from user to station
        const line = L.polyline(
          [[latitude, longitude], [nearestStation.lat, nearestStation.lng]],
          { color: '#6C63FF', weight: 3, dashArray: '10 6', opacity: 0.8 }
        ).addTo(map);
        markers.push(line);

        map.fitBounds([[latitude, longitude], [nearestStation.lat, nearestStation.lng]], {
          padding: [60, 60],
          maxZoom: 15
        });

        showStationInfo(nearestStation);
        showToast(`📍 Nearest station: ${nearestStation.name} (~${Math.round(minDist)} km)`);
      } else {
        map.setView([latitude, longitude], 14);
        showToast('📍 Location found. Select your state and district for stations.');
      }
    },
    (error) => {
      showToast('⚠️ Unable to get your location. Please allow location access.');
    },
    { enableHighAccuracy: true, timeout: 10000 }
  );
}

/* ========== HELPERS ========== */
function createStationMarker(station, index) {
  const queueColors = { low: '#2CB67D', medium: '#FF8906', high: '#E53170' };
  const color = queueColors[station.queue] || '#6C63FF';

  const icon = L.divIcon({
    className: 'station-marker',
    html: `<div style="
      width: 32px; height: 32px;
      background: ${color};
      border-radius: 50% 50% 50% 0;
      transform: rotate(-45deg);
      border: 3px solid #fff;
      box-shadow: 0 3px 10px rgba(0,0,0,0.3);
      display: flex; align-items: center; justify-content: center;
    "><span style="transform: rotate(45deg); font-size: 14px; color: #fff; font-weight: bold;">${index + 1}</span></div>`,
    iconSize: [32, 32],
    iconAnchor: [16, 32],
    popupAnchor: [0, -32]
  });

  const marker = L.marker([station.lat, station.lng], { icon })
    .addTo(map)
    .bindPopup(`
      <div style="font-family: 'Inter', sans-serif; min-width: 200px;">
        <strong style="font-size: 14px;">${station.name}</strong><br>
        <span style="font-size: 12px; color: #6B6B8D;">📍 ${station.address}</span><br>
        <span style="font-size: 12px; color: #6B6B8D;">🕐 ${station.time}</span><br>
        <span style="font-size: 12px; color: #6B6B8D;">♿ ${station.access}</span><br>
        <span style="font-size: 12px; font-weight: 600; color: ${color};">👥 Queue: ${station.queue.charAt(0).toUpperCase() + station.queue.slice(1)} (~${station.wait} min)</span>
      </div>
    `);

  marker.on('click', () => showStationInfo(station));
  markers.push(marker);
  return marker;
}

function showStationInfo(station) {
  const infoPanel = document.getElementById('finder-station-info');
  document.getElementById('finder-sname').textContent = station.name;
  document.getElementById('finder-saddr').textContent = station.address;
  document.getElementById('finder-stime').textContent = station.time;
  document.getElementById('finder-saccess').textContent = station.access;

  const queueBadge = document.getElementById('finder-squeue');
  queueBadge.textContent = station.queue.charAt(0).toUpperCase() + station.queue.slice(1) + ` (~${station.wait} min)`;
  queueBadge.className = `badge badge--${station.queue}`;

  infoPanel.classList.add('finder__station-info--visible');
}

function clearMarkers() {
  markers.forEach(m => map.removeLayer(m));
  markers = [];
  if (userMarker) {
    map.removeLayer(userMarker);
    userMarker = null;
  }
  document.getElementById('finder-station-info').classList.remove('finder__station-info--visible');
}

function getDistance(lat1, lon1, lat2, lon2) {
  const R = 6371;
  const dLat = (lat2 - lat1) * Math.PI / 180;
  const dLon = (lon2 - lon1) * Math.PI / 180;
  const a = Math.sin(dLat/2) * Math.sin(dLat/2) +
    Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
    Math.sin(dLon/2) * Math.sin(dLon/2);
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}
