
const initialDoctors = [{"id": 1, "name": "Angela  Apostol-Alday", "specialty": "Cardiology", "hospital": "Central Luzon Doctors Hospital", "target": 3}, {"id": 2, "name": "Joseph  Atanacio", "specialty": "Cardiology", "hospital": "Central Luzon Doctors Hospital", "target": 3}, {"id": 3, "name": "Adriano Magpali Jr.", "specialty": "Cardiology", "hospital": "Immaculate Concepcion Polyclinic Hospital", "target": 2}, {"id": 4, "name": "Arleen Cenizal", "specialty": "Cardiology", "hospital": "Jecsons Medical Center", "target": 3}, {"id": 5, "name": "Charo Cachero-Bustos", "specialty": "Cardiology", "hospital": "Jecsons Medical Center", "target": 3}, {"id": 6, "name": "Maria Monica Valdez", "specialty": "Cardiology", "hospital": "Jecsons Medical Center", "target": 3}, {"id": 7, "name": "Noel Lamorena", "specialty": "Cardiology", "hospital": "Jecsons Medical Center", "target": 3}, {"id": 8, "name": "Nonato Jowin Sison", "specialty": "Cardiology", "hospital": "Jecsons Medical Center", "target": 2}, {"id": 9, "name": "Rayzen Canono-Lim", "specialty": "Cardiology", "hospital": "Jecsons Medical Center", "target": 3}, {"id": 10, "name": "Andres Fausto", "specialty": "Cardiology", "hospital": "Sto. Niño Hospital Inc.", "target": 2}, {"id": 11, "name": "Lilibel Salamanca", "specialty": "Cardiology", "hospital": "Sto. Niño Hospital Inc.", "target": 2}, {"id": 12, "name": "Mary Julienne Therese Oliveros", "specialty": "Cardiology", "hospital": "Tarlac Medical Center", "target": 3}, {"id": 13, "name": "Mitomadung Pagompatun", "specialty": "Cardiology", "hospital": "Bataan Doctors Medical Center", "target": 2}, {"id": 14, "name": "Michael John San Gabriel", "specialty": "Cardiology", "hospital": "Bataan St. Joseph Hospital", "target": 2}, {"id": 15, "name": "Orlando Bugarin", "specialty": "Cardiology", "hospital": "Bugarin Clinic", "target": 2}, {"id": 16, "name": "Honesto Del Rosario", "specialty": "Cardiology", "hospital": "Clinica Del Rosario", "target": 2}, {"id": 17, "name": "Donald Rhey Puno", "specialty": "Cardiology", "hospital": "Good Samaritan Medical Center", "target": 2}, {"id": 18, "name": "Evangeline Salvador", "specialty": "Cardiology", "hospital": "Good Samaritan Medical Center", "target": 3}, {"id": 19, "name": "Jerome Reymatias", "specialty": "Cardiology", "hospital": "Good Samaritan Medical Center", "target": 3}, {"id": 20, "name": "Lester Lozano Salvador", "specialty": "Cardiology", "hospital": "Good Samaritan Medical Center", "target": 2}, {"id": 21, "name": "Paula Erika Reyes-Del Rosario", "specialty": "Cardiology", "hospital": "Good Samaritan Medical Center", "target": 2}, {"id": 22, "name": "Irma Claire Bautista", "specialty": "Cardiology", "hospital": "Isaac And Catalina Medical Center", "target": 2}, {"id": 23, "name": "Pamela Pomer-Oandasan", "specialty": "Cardiology", "hospital": "Isaac And Catalina Medical Center", "target": 2}, {"id": 24, "name": "Cheryl Peralta", "specialty": "Cardiology", "hospital": "James L. Gordon Memorial Hospital", "target": 2}, {"id": 25, "name": "Marietta Fanto-Ablang", "specialty": "Cardiology", "hospital": "James L. Gordon Memorial Hospital", "target": 2}, {"id": 26, "name": "Florencio Juatco", "specialty": "Cardiology", "hospital": "Juatco Medical Clinic", "target": 3}, {"id": 27, "name": "Arnel Gabriel", "specialty": "Cardiology", "hospital": "Nueva Ecija Doctors Hospital", "target": 3}, {"id": 28, "name": "Irene Celedonio-Gumboc", "specialty": "Cardiology", "hospital": "Nueva Ecija Doctors Hospital", "target": 3}, {"id": 29, "name": "Ma. Nerissa Sunga-Amansec", "specialty": "Cardiology", "hospital": "Nueva Ecija Doctors Hospital", "target": 3}, {"id": 30, "name": "Marikit Porneso", "specialty": "Cardiology", "hospital": "Nueva Ecija Doctors Hospital", "target": 3}, {"id": 31, "name": "Richard Amansec", "specialty": "Cardiology", "hospital": "Nueva Ecija Doctors Hospital", "target": 3}, {"id": 32, "name": "Joseph Christian Patricio", "specialty": "Cardiology", "hospital": "Patricio Sevilla Clinic", "target": 2}, {"id": 33, "name": "Maria Charisse Gutierrez", "specialty": "Cardiology", "hospital": "Primiere Medical Center", "target": 2}, {"id": 34, "name": "Nina Noreen Diansuy-Hugo", "specialty": "Cardiology", "hospital": "Primiere Medical Center", "target": 2}, {"id": 35, "name": "Rachel Garcia", "specialty": "Cardiology", "hospital": "Primiere Medical Center", "target": 3}, {"id": 36, "name": "Victor Jonathan Benitez", "specialty": "Cardiology", "hospital": "Primiere Medical Center", "target": 3}, {"id": 37, "name": "Onofre Gutierrez Iii", "specialty": "Cardiology", "hospital": "Central Luzon Doctors Hospital", "target": 3}, {"id": 38, "name": "David Calapatia", "specialty": "Diabetology", "hospital": "", "target": 2}, {"id": 39, "name": "Chito Abalos", "specialty": "Endocrinology", "hospital": "Holy Infant Clinic", "target": 2}, {"id": 40, "name": "Arnel Cunan", "specialty": "Endocrinology", "hospital": "Immaculate Concepcion Polyclinic Hospital", "target": 2}, {"id": 41, "name": "Ma. Agnes Soriano", "specialty": "Endocrinology", "hospital": "James L. Gordon Memorial Hospital", "target": 2}, {"id": 42, "name": "Gerald Bernal", "specialty": "Diabetology", "hospital": "", "target": 2}, {"id": 43, "name": "Rasty Mejia", "specialty": "Endocrinology", "hospital": "Klinika Mejia", "target": 2}, {"id": 44, "name": "Maricar Bustamante", "specialty": "Diabetology", "hospital": "", "target": 2}, {"id": 45, "name": "Lia Mae De Guzman-Casallo", "specialty": "Endocrinology", "hospital": "Nueva Ecija Doctors Hospital", "target": 2}, {"id": 46, "name": "Manolo Hernal", "specialty": "Endocrinology", "hospital": "Nueva Ecija Doctors Hospital", "target": 2}, {"id": 47, "name": "Ronaldo Toledo", "specialty": "Endocrinology", "hospital": "Sto. Niño Hospital Inc.", "target": 2}, {"id": 48, "name": "Danilo Baldemor", "specialty": "Diabetology", "hospital": "", "target": 2}, {"id": 49, "name": "Leorino Sobrepenia", "specialty": "Diabetology", "hospital": "", "target": 2}, {"id": 50, "name": "Beinjerinck Ivan Cudal", "specialty": "Endocrinology", "hospital": "Central Luzon Doctors Hospital", "target": 3}, {"id": 51, "name": "Mary Rose Tongol", "specialty": "Endocrinology", "hospital": "Central Luzon Doctors Hospital", "target": 3}, {"id": 52, "name": "Ma. Margarita Noreen Valdez", "specialty": "Endocrinology", "hospital": "Jecsons Medical Center", "target": 2}, {"id": 53, "name": "Mark Isiah Co", "specialty": "Endocrinology", "hospital": "Jecsons Medical Center", "target": 2}, {"id": 54, "name": "Anthony Dela Cruz", "specialty": "Endocrinology", "hospital": "Ace Medical Center - Baypointe Inc.", "target": 2}, {"id": 55, "name": "Elvira Valerio-Martinez", "specialty": "Endocrinology", "hospital": "Ace Medical Center - Baypointe Inc.", "target": 2}, {"id": 56, "name": "John Ryan Viar", "specialty": "Endocrinology", "hospital": "Ace Medical Center - Baypointe Inc.", "target": 2}, {"id": 57, "name": "Rosario Bongco", "specialty": "Endocrinology", "hospital": "Bongco Clinic", "target": 2}, {"id": 58, "name": "Chandy Lou Malong-Calanoc", "specialty": "Endocrinology", "hospital": "Good Samaritan Medical Center", "target": 2}, {"id": 59, "name": "Allanbert Sampana", "specialty": "Endocrinology", "hospital": "Primiere Medical Center", "target": 2}, {"id": 60, "name": "Joannalyn Reyes", "specialty": "Endocrinology", "hospital": "Primiere Medical Center", "target": 2}, {"id": 61, "name": "Jeannine Ann Salmon", "specialty": "Diabetology", "hospital": "", "target": 2}, {"id": 62, "name": "George Tan", "specialty": "Endocrinology", "hospital": "Saint George Medical Clinic", "target": 3}, {"id": 63, "name": "Alfed Salvador", "specialty": "Internal Medicine", "hospital": "Balanga Territorials", "target": 2}, {"id": 64, "name": "Patrick Vinluan", "specialty": "Internal Medicine", "hospital": "Balanga Territorials", "target": 2}, {"id": 65, "name": "Virgilio Vinluan", "specialty": "Internal Medicine", "hospital": "Balanga Territorials", "target": 2}, {"id": 66, "name": "Alma Marcaida", "specialty": "Internal Medicine", "hospital": "Bataan Doctors Medical Center", "target": 2}, {"id": 67, "name": "Jose Pio Reyes", "specialty": "Internal Medicine", "hospital": "Bataan Doctors Medical Center", "target": 2}, {"id": 68, "name": "Maria Concepcion Haluag Gungon", "specialty": "Internal Medicine", "hospital": "Bataan St. Joseph Hospital", "target": 2}, {"id": 69, "name": "Rizza Navarro", "specialty": "Internal Medicine", "hospital": "Bataan St. Joseph Hospital", "target": 2}, {"id": 70, "name": "Maria Michelle Chua", "specialty": "Internal Medicine", "hospital": "Bonifacio Chua Adult Clinic", "target": 2}, {"id": 71, "name": "Alexander Borja", "specialty": "Internal Medicine", "hospital": "Borja Clinic Cabiao", "target": 2}, {"id": 72, "name": "Carlos Bustamante", "specialty": "Internal Medicine", "hospital": "", "target": 2}, {"id": 73, "name": "Alexander Go", "specialty": "Internal Medicine", "hospital": "Central Luzon Doctors Hospital", "target": 2}, {"id": 74, "name": "Cristina Pascua", "specialty": "Internal Medicine", "hospital": "Central Luzon Doctors Hospital", "target": 2}, {"id": 75, "name": "Francis Ivan Pineda", "specialty": "Internal Medicine", "hospital": "Central Luzon Doctors Hospital", "target": 2}, {"id": 76, "name": "Ma. Theresa May Asprec", "specialty": "Internal Medicine", "hospital": "Central Luzon Doctors Hospital", "target": 2}, {"id": 77, "name": "Ariel Ilaya", "specialty": "Internal Medicine", "hospital": "Centro Medico De Santisimo Rosario Inc.", "target": 2}, {"id": 78, "name": "Angelica Joy Arafag", "specialty": "Internal Medicine", "hospital": "Good Samaritan Medical Center", "target": 2}, {"id": 79, "name": "Maria Rodalla Suratos", "specialty": "Internal Medicine", "hospital": "Good Samaritan Medical Center", "target": 2}, {"id": 80, "name": "Noel Rinosa", "specialty": "Internal Medicine", "hospital": "Good Samaritan Medical Center", "target": 2}, {"id": 81, "name": "Elaine Valerio-Tolenada", "specialty": "Internal Medicine", "hospital": "Immaculate Concepcion Polyclinic Hospital", "target": 2}, {"id": 82, "name": "Jesuchito Santos", "specialty": "Internal Medicine", "hospital": "Immaculate Concepcion Polyclinic Hospital", "target": 2}, {"id": 83, "name": "Anthony Tiu", "specialty": "Internal Medicine", "hospital": "Jecsons Medical Center", "target": 2}, {"id": 84, "name": "Carlson Manalo", "specialty": "Internal Medicine", "hospital": "Jecsons Medical Center", "target": 2}, {"id": 85, "name": "Kristofferson De Guzman", "specialty": "Internal Medicine", "hospital": "Jecsons Medical Center", "target": 2}, {"id": 86, "name": "Maritess Lo", "specialty": "Internal Medicine", "hospital": "Jecsons Medical Center", "target": 2}, {"id": 87, "name": "Sheryl Gutierrez", "specialty": "Internal Medicine", "hospital": "Jecsons Medical Center", "target": 2}, {"id": 88, "name": "Minette Makabali-Flores", "specialty": "Internal Medicine", "hospital": "Makabali-Flores Medical Clinic", "target": 2}, {"id": 89, "name": "Benny Lopez", "specialty": "Internal Medicine", "hospital": "Nueva Ecija Doctors Hospital", "target": 2}, {"id": 90, "name": "Aaron James Jose", "specialty": "Internal Medicine", "hospital": "Ramos General Hospital", "target": 2}, {"id": 91, "name": "Aldrin Gapay", "specialty": "Internal Medicine", "hospital": "Ramos General Hospital", "target": 2}, {"id": 92, "name": "Ellyson Ryan Paa", "specialty": "Internal Medicine", "hospital": "Ramos General Hospital", "target": 2}, {"id": 93, "name": "Ana Jenica De Leon", "specialty": "Internal Medicine", "hospital": "Ridon'S St. Jude Medical Center", "target": 2}, {"id": 94, "name": "Andres Aguada", "specialty": "Internal Medicine", "hospital": "Ridon'S St. Jude Medical Center", "target": 2}, {"id": 95, "name": "Armida Ocampo", "specialty": "Internal Medicine", "hospital": "Ridon'S St. Jude Medical Center", "target": 2}, {"id": 96, "name": "Josephine Escoto", "specialty": "Internal Medicine", "hospital": "Ridon'S St. Jude Medical Center", "target": 2}, {"id": 97, "name": "Wenvir Leyson", "specialty": "Internal Medicine", "hospital": "Ridon'S St. Jude Medical Center", "target": 2}, {"id": 98, "name": "James Raphael Estrada", "specialty": "Internal Medicine", "hospital": "Sto. Niño Hospital Inc.", "target": 2}, {"id": 99, "name": "Christian Solano", "specialty": "Internal Medicine", "hospital": "Solano Medical Clinic And Laboratory", "target": 2}, {"id": 100, "name": "Apollo Duque Ii", "specialty": "Internal Medicine", "hospital": "Tarlac Medical Center", "target": 2}, {"id": 101, "name": "Rommel Tucay", "specialty": "Internal Medicine", "hospital": "Tucay Multi-Specialty Hospital", "target": 2}, {"id": 102, "name": "Rika Mari Katherina De Borja", "specialty": "Nephrology", "hospital": "Central Luzon Doctors Hospital", "target": 2}, {"id": 103, "name": "Aileen Santos-Bautista", "specialty": "Nephrology", "hospital": "Immaculate Concepcion Polyclinic Hospital", "target": 2}, {"id": 104, "name": "Christian Bernard Cheng", "specialty": "Nephrology", "hospital": "Jecsons Medical Center", "target": 2}, {"id": 105, "name": "Karina Ann Lamorena-Realo", "specialty": "Nephrology", "hospital": "Jecsons Medical Center", "target": 3}, {"id": 106, "name": "Lloyd Everett Lim", "specialty": "Nephrology", "hospital": "Jecsons Medical Center", "target": 2}, {"id": 107, "name": "Rosabelle Facton", "specialty": "Nephrology", "hospital": "Jecsons Medical Center", "target": 3}, {"id": 108, "name": "Janice Rivera", "specialty": "Nephrology", "hospital": "Ramos General Hospital", "target": 2}, {"id": 109, "name": "Celine Anne Go Atienza", "specialty": "Nephrology", "hospital": "Tarlac Medical Center", "target": 2}, {"id": 110, "name": "Mae Anne Tapispisan", "specialty": "Nephrology", "hospital": "Tarlac Medical Center", "target": 2}, {"id": 111, "name": "Monina Cleofas Lucas", "specialty": "Nephrology", "hospital": "Tarlac Medical Center", "target": 2}, {"id": 112, "name": "Anna Patricia Loo", "specialty": "Nephrology", "hospital": "Jecsons Medical Center", "target": 3}, {"id": 113, "name": "Hezel Diwa", "specialty": "Nephrology", "hospital": "Bataan St. Joseph Hospital", "target": 2}, {"id": 114, "name": "Lorelei Tong", "specialty": "Nephrology", "hospital": "Bataan St. Joseph Hospital", "target": 2}, {"id": 115, "name": "Rommel Bataclan", "specialty": "Nephrology", "hospital": "Bataclan Obgyne And Medical Clinic", "target": 2}, {"id": 116, "name": "Carlo Antonio Boado", "specialty": "Nephrology", "hospital": "Good Samaritan Medical Center", "target": 3}, {"id": 117, "name": "Jovi Flauta-Orio", "specialty": "Nephrology", "hospital": "Good Samaritan Medical Center", "target": 3}, {"id": 118, "name": "Roland Valdez", "specialty": "Nephrology", "hospital": "Good Samaritan Medical Center", "target": 3}, {"id": 119, "name": "Olivia Idio", "specialty": "Nephrology", "hospital": "Isaac And Catalina Medical Center", "target": 2}, {"id": 120, "name": "Catherine Serrano", "specialty": "Nephrology", "hospital": "Nueva Ecija Doctors Hospital", "target": 3}, {"id": 121, "name": "Ma. Cristina Paynor", "specialty": "Nephrology", "hospital": "Nueva Ecija Doctors Hospital", "target": 3}, {"id": 122, "name": "Joseph San Pedro", "specialty": "Nephrology", "hospital": "Primiere Medical Center", "target": 2}, {"id": 123, "name": "Yumi Czarina Cruda", "specialty": "Nephrology", "hospital": "Primiere Medical Center", "target": 2}, {"id": 124, "name": "Edison Guerrero", "specialty": "Nephrology", "hospital": "Isaac and Catalina Medical Center", "target": 2}, {"id": 125, "name": "Maria Angelica Geronimo-Felipe", "specialty": "Neurology", "hospital": "Jecsons Medical Center", "target": 2}, {"id": 126, "name": "Wilfredo Jesus Calma", "specialty": "Neurology", "hospital": "Jecsons Medical Center", "target": 2}, {"id": 127, "name": "Maria Cecilia Mallari-Ocampo", "specialty": "Neurology", "hospital": "Ramos General Hospital", "target": 2}, {"id": 128, "name": "Ma. Magdalena De Jesus-Foo", "specialty": "Neurology", "hospital": "Ace Medical Center - Baypointe Inc.", "target": 2}, {"id": 129, "name": "Monette Junio-Cepeda", "specialty": "Neurology", "hospital": "Ace Medical Center - Baypointe Inc.", "target": 2}, {"id": 130, "name": "Winston George Salem", "specialty": "Neurology", "hospital": "Bataan St. Joseph Hospital", "target": 2}, {"id": 131, "name": "Ross Allan Mendoza", "specialty": "Neurology", "hospital": "Good Samaritan Medical Center", "target": 2}, {"id": 132, "name": "Ruby Rosario Duque", "specialty": "Neurology", "hospital": "Good Samaritan Medical Center", "target": 2}, {"id": 133, "name": "Paulita Pingul", "specialty": "Neurology", "hospital": "Isaac And Catalina Medical Center", "target": 2}, {"id": 134, "name": "Maria Annette Bautista", "specialty": "Neurology", "hospital": "Nueva Ecija Doctors Hospital", "target": 2}, {"id": 135, "name": "Jeremias Bautista", "specialty": "Neurology", "hospital": "Primiere Medical Center", "target": 2}];
let doctors = JSON.parse(localStorage.getItem('polished_doctors') || 'null') || initialDoctors;
let calls = JSON.parse(localStorage.getItem('polished_calls') || '[]');
let activeScreen = 'dashboard';
let activeFilter = 'All';
let currentDoctorId = null;

const $ = (id) => document.getElementById(id);
const monthKey = () => new Date().toISOString().slice(0,7);
const monthLabel = () => new Date().toLocaleDateString('en-PH', { month:'long', year:'numeric' });
const save = () => {
  localStorage.setItem('polished_doctors', JSON.stringify(doctors));
  localStorage.setItem('polished_calls', JSON.stringify(calls));
};

function esc(s) {
  return String(s ?? '').replace(/[&<>"']/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
}

function callsThisMonth() {
  const mk = monthKey();
  return calls.filter(c => c.dateVisited && c.dateVisited.slice(0,7) === mk);
}

function doctorMonthCalls(id) {
  return callsThisMonth().filter(c => Number(c.doctorId) === Number(id));
}

function metrics() {
  const monthCalls = callsThisMonth();
  const totalDoctors = doctors.length;
  const targetCalls = doctors.reduce((a,d) => a + Number(d.target || 0), 0);
  const actualCalls = monthCalls.length;
  const reachedIds = new Set(monthCalls.map(c => Number(c.doctorId)));
  const reachedDoctors = reachedIds.size;
  const targetMetDoctors = doctors.filter(d => doctorMonthCalls(d.id).length >= Number(d.target || 0)).length;
  const pendingDoctors = totalDoctors - targetMetDoctors;
  const callReach = totalDoctors ? reachedDoctors / totalDoctors * 100 : 0;
  const callRate = targetCalls ? actualCalls / targetCalls * 100 : 0;
  const strike = reachedDoctors ? targetMetDoctors / reachedDoctors * 100 : 0;
  return { totalDoctors, targetCalls, actualCalls, reachedDoctors, targetMetDoctors, pendingDoctors, callReach, callRate, strike };
}

function pct(n) { return Math.round(n) + '%'; }
function width(n) { return Math.min(100, Math.max(0, n)) + '%'; }

function renderDashboard() {
  const m = metrics();
  $('monthText').textContent = monthLabel();
  $('heroDoctors').textContent = m.totalDoctors;
  $('heroActual').textContent = m.actualCalls;
  $('heroTarget').textContent = m.targetCalls;
  $('reachValue').textContent = pct(m.callReach);
  $('rateValue').textContent = pct(m.callRate);
  $('strikeValue').textContent = pct(m.strike);
  $('reachBar').style.width = width(m.callReach);
  $('rateBar').style.width = width(m.callRate);
  $('strikeBar').style.width = width(m.strike);
  $('kpiBody').innerHTML = `
    <tr><td>Unique doctors reached</td><td>${m.reachedDoctors}/${m.totalDoctors}</td></tr>
    <tr><td>Doctors who hit target</td><td>${m.targetMetDoctors}</td></tr>
    <tr><td>Pending doctors</td><td>${m.pendingDoctors}</td></tr>
    <tr><td>Total monthly target calls</td><td>${m.targetCalls}</td></tr>
    <tr><td>Actual calls logged</td><td>${m.actualCalls}</td></tr>
  `;
  renderPriorityList();
}

function renderFilters() {
  const specs = ['All', ...Array.from(new Set(doctors.map(d => d.specialty).filter(Boolean))).sort()];
  $('filterChips').innerHTML = specs.map(s => `<button class="chip ${activeFilter===s?'active':''}" onclick="setFilter('${esc(s)}')">${esc(s)}</button>`).join('');
}

function setFilter(s) {
  activeFilter = s;
  renderDoctors();
}

function filteredDoctors() {
  const q = $('searchInput')?.value?.toLowerCase().trim() || '';
  return doctors.filter(d => {
    const status = doctorMonthCalls(d.id).length >= d.target ? 'Completed' : doctorMonthCalls(d.id).length > 0 ? 'In Progress' : 'Not Visited';
    const hay = `${d.name} ${d.specialty} ${d.hospital} ${status}`.toLowerCase();
    return (activeFilter === 'All' || d.specialty === activeFilter) && (!q || hay.includes(q));
  });
}

function statusFor(d) {
  const count = doctorMonthCalls(d.id).length;
  if (count >= d.target) return { label:'Completed', cls:'done' };
  if (count > 0) return { label:'In progress', cls:'pending' };
  return { label:'Not visited', cls:'none' };
}

function doctorCard(d) {
  const count = doctorMonthCalls(d.id).length;
  const st = statusFor(d);
  const hist = calls.filter(c => Number(c.doctorId) === Number(d.id)).sort((a,b)=>String(b.dateVisited).localeCompare(String(a.dateVisited)));
  const last = hist[0];
  return `<article class="doctor-card">
    <div class="doc-top">
      <div>
        <div class="doc-name">${esc(d.name)}</div>
        <div class="doc-meta">${esc(d.specialty)} · ${esc(d.hospital || 'No hospital/clinic')}</div>
        <div class="doc-meta">Coverage this month: <b>${count}/${d.target}</b>${last ? ` · Last: ${esc(last.dateVisited)}` : ''}</div>
      </div>
      <span class="status ${st.cls}">${st.label}</span>
    </div>
    <div class="progress" style="margin-top:12px"><i style="width:${width((count / Math.max(d.target,1))*100)}"></i></div>
    <div class="doc-actions">
      <button class="primary" onclick="openCall(${d.id})">Log Call</button>
      <button class="secondary" onclick="openHistory(${d.id})">History</button>
    </div>
  </article>`;
}

function renderDoctors() {
  renderFilters();
  const list = filteredDoctors();
  $('doctorCountLabel').textContent = `${list.length} shown`;
  $('doctorList').innerHTML = list.map(doctorCard).join('') || '<div class="empty">No doctors found.</div>';
}

function renderPriorityList() {
  const pending = doctors
    .filter(d => doctorMonthCalls(d.id).length < d.target)
    .sort((a,b) => (doctorMonthCalls(a.id).length / a.target) - (doctorMonthCalls(b.id).length / b.target))
    .slice(0,6);
  $('priorityList').innerHTML = pending.length ? pending.map(doctorCard).join('') : '<div class="empty">All doctors reached their monthly target.</div>';
}

function showScreen(name) {
  activeScreen = name;
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
  $(name).classList.add('active');
  $('nav-' + name).classList.add('active');
  if (name === 'dashboard') renderDashboard();
  if (name === 'doctors') renderDoctors();
  if (name === 'reports') renderReports();
}

function openCall(id) {
  currentDoctorId = id;
  const d = doctors.find(x => x.id === id);
  $('callTitle').textContent = 'Log Call';
  $('callDoctorName').textContent = d.name;
  $('dateVisited').value = new Date().toISOString().slice(0,10);
  $('productDiscussed').value = 'Xarelto';
  $('remarks').value = '';
  callDialog.showModal();
}

function saveCall() {
  if (!currentDoctorId) return;
  const dateVisited = $('dateVisited').value;
  if (!dateVisited) return alert('Please select date visited.');
  calls.push({ id: Date.now(), doctorId: currentDoctorId, dateVisited, product: $('productDiscussed').value, remarks: $('remarks').value.trim() });
  save();
  callDialog.close();
  renderAll();
}

function openHistory(id) {
  const d = doctors.find(x => x.id === id);
  const hist = calls.filter(c => Number(c.doctorId) === Number(id)).sort((a,b)=>String(b.dateVisited).localeCompare(String(a.dateVisited)));
  $('historyTitle').textContent = d.name;
  $('historySub').textContent = `${d.specialty} · ${d.hospital || 'No hospital/clinic'}`;
  $('historyBody').innerHTML = hist.length ? hist.map(c => `
    <div class="history-item">
      <b>${esc(c.dateVisited)} · ${esc(c.product)}</b>
      <div class="doc-meta">${esc(c.remarks || 'No remarks')}</div>
    </div>`).join('') : '<div class="empty">No call history yet.</div>';
  historyDialog.showModal();
}

function addDoctor() {
  const name = $('newName').value.trim();
  if (!name) return alert('Please enter doctor name.');
  doctors.push({
    id: Math.max(...doctors.map(d => d.id), 0) + 1,
    name,
    specialty: $('newSpecialty').value.trim() || 'Unspecified',
    hospital: $('newHospital').value.trim(),
    target: Number($('newTarget').value || 2)
  });
  save();
  addDoctorDialog.close();
  renderAll();
}

function openAddDoctor() {
  $('newName').value = '';
  $('newSpecialty').value = '';
  $('newHospital').value = '';
  $('newTarget').value = 2;
  addDoctorDialog.showModal();
}

function renderReports() {
  const m = metrics();
  $('reportSummary').innerHTML = `
    <table class="kpi-table">
      <tr><td>Call Reach</td><td>${pct(m.callReach)}</td></tr>
      <tr><td>Call Rate</td><td>${pct(m.callRate)}</td></tr>
      <tr><td>Strike</td><td>${pct(m.strike)}</td></tr>
      <tr><td>Actual Calls</td><td>${m.actualCalls}</td></tr>
      <tr><td>Target Calls</td><td>${m.targetCalls}</td></tr>
      <tr><td>Doctors Reached</td><td>${m.reachedDoctors}/${m.totalDoctors}</td></tr>
    </table>`;
}

function exportCSV() {
  const m = metrics();
  const rows = [
    ['Report Month', monthLabel()],
    ['Call Reach', pct(m.callReach)],
    ['Call Rate', pct(m.callRate)],
    ['Strike', pct(m.strike)],
    ['Actual Calls', m.actualCalls],
    ['Target Calls', m.targetCalls],
    [],
    ['Doctor Name','Specialty','Hospital/Clinic','Monthly Target','Month Calls','Status','Date Visited','Product Discussed','Remarks']
  ];
  doctors.forEach(d => {
    const hist = calls.filter(c => Number(c.doctorId) === Number(d.id)).sort((a,b)=>String(b.dateVisited).localeCompare(String(a.dateVisited)));
    const count = doctorMonthCalls(d.id).length;
    const st = statusFor(d).label;
    if (hist.length === 0) {
      rows.push([d.name,d.specialty,d.hospital,d.target,count,st,'','','']);
    } else {
      hist.forEach(c => rows.push([d.name,d.specialty,d.hospital,d.target,count,st,c.dateVisited,c.product,c.remarks]));
    }
  });
  const csv = rows.map(r => r.map(v => `"${String(v ?? '').replace(/"/g,'""')}"`).join(',')).join('\n');
  const blob = new Blob([csv], { type:'text/csv;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url; a.download = 'doctor-call-tracker-report.csv'; a.click();
  URL.revokeObjectURL(url);
}

function clearDemoData() {
  if(confirm('This will delete all logged calls on this device. Continue?')) {
    calls = [];
    save();
    renderAll();
  }
}

function renderAll() {
  renderDashboard();
  renderDoctors();
  renderReports();
}

document.addEventListener('DOMContentLoaded', () => {
  $('searchInput').addEventListener('input', renderDoctors);
  renderAll();
  showScreen('dashboard');
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('./service-worker.js').catch(() => {});
  }
});
