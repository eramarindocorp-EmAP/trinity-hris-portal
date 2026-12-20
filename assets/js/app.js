import { createClient } from './neon-client.js';

const AUTH_URL = 'https://ep-quiet-hat-biimid6y.neonauth.c-5.ap-southeast-1.aws.neon.tech/trinity_dev/auth';
const DATA_API_URL = 'https://ep-quiet-hat-biimid6y.apirest.c-5.ap-southeast-1.aws.neon.tech/trinity_dev/rest/v1';

const neon = createClient({
  auth: { url: AUTH_URL },
  dataApi: { url: DATA_API_URL, options: { db: { schema: 'white_orchid' } } }
});

const $ = (id) => document.getElementById(id);
const modal = $('modal');
const feedback = $('authFeedback');
let currentUser = null;
let language = 'id';

const translations = {
  id: {
    workspace:'TRINITY WORKSPACE',dashboard:'Dashboard',organization:'Organisasi',positions:'Job & Position',salary:'Struktur Gaji',
    allowances:'Tunjangan',governance:'Governance',audit:'Audit Trail',authOnly:'Hanya akses terautentikasi',
    peopleGovernance:'People Governance',signIn:'Masuk',signOut:'Keluar',heroText:'Arsitektur tenaga kerja terpadu, tata kelola kompensasi, dan operasi human capital yang akuntabel.',
    secureAccess:'Akses ruang kerja aman ↗',viewGovernance:'Lihat kerangka governance',systemOverview:'IKHTISAR SISTEM',commandDashboard:'Dashboard Komando',
    illustrative:'Target desain dan kerangka referensi — bukan total karyawan atau payroll.',positionTarget:'Target kerangka posisi',
    targetOnly:'Target desain · posisi belum diimpor',provinceTarget:'Target cakupan provinsi',mappingPending:'Data pemetaan menunggu impor',
    gradeFramework:'Kerangka salary grade',provisional:'Model referensi sementara',experienceFramework:'Level pengalaman',sixLevels:'Enam level sementara',
    workforceDesign:'DESAIN TENAGA KERJA',architecture:'Arsitektur terintegrasi',architectureText:'Kerangka terpadu untuk job family, katalog posisi, level pengalaman, dan referensi wilayah.',
    signInForLive:'Masuk dengan akun resmi untuk membaca data referensi dari Neon.',familiesLoaded:'Job family dimuat',provincesLoaded:'Pemetaan provinsi dimuat',
    experienceLoaded:'Level pengalaman dimuat',jobFamilies:'Job families',provinceRegister:'Daftar provinsi',secureLayer:'LAPISAN DATA AMAN',
    secureText:'Akses data terautentikasi, row-level security, serta izin baca terbatas per kolom.',authConfigured:'Neon Auth telah dikonfigurasi',
    rlsEnabled:'RLS aktif pada tabel aplikasi',columnRestricted:'Kolom kompensasi sensitif dibatasi',adminProvision:'Perlu provisioning pengguna resmi',
    workforceCatalog:'KATALOG TENAGA KERJA',jobPositionRegister:'Register Job & Position',jobCatalogText:'Katalog posisi yang dimasukkan ke Neon. Nilai evaluasi dan data internal terbatas tidak ditampilkan.',
    jobTitle:'Nama jabatan',family:'Family',status:'Status',salaryGovernance:'TATA KELOLA GAJI',salaryBook:'White Orchid Salary Book',
    salaryText:'Daftar grade dan status persetujuan. Nominal gaji, midpoint, dan multiplier tidak disediakan melalui portal ini.',
    gradeLevel:'Level grade',approvalStatus:'Status persetujuan',amountsHidden:'Nilai kompensasi tetap terbatas dan tidak ditampilkan.',
    benefitGovernance:'TATA KELOLA TUNJANGAN',allowanceCatalog:'Katalog Tunjangan',allowanceText:'Katalog komponen tunjangan dan status persetujuan; tarif dan nilai perhitungan tidak ditampilkan.',
    allowanceName:'Nama tunjangan',basis:'Dasar perhitungan',auditTrail:'Audit Trail',auditText:'Data audit tidak dibuka pada portal referensi ini. Akses audit memerlukan kebijakan role dan persetujuan tersendiri.',
    governancePrinciples:'Prinsip Governance',principleOne:'Identitas dan akses terkendali.',principleTwo:'Standar jabatan dan kompensasi yang konsisten.',
    principleThree:'Persetujuan yang dapat ditelusuri dan akuntabel.',signInWhiteOrchid:'Masuk ke White Orchid',
    loginDescription:'Gunakan akun yang telah diotorisasi administrator. Pendaftaran publik dinonaktifkan.',
    emailAddress:'Alamat email',password:'Kata sandi',accountHelp:'Belum memiliki akun? Hubungi administrator Human Capital untuk provisioning akun. Jangan mengirimkan password melalui chat atau email.'
  },
  en: {
    workspace:'TRINITY WORKSPACE',dashboard:'Dashboard',organization:'Organization',positions:'Job & Position',salary:'Salary Structure',
    allowances:'Allowances',governance:'Governance',audit:'Audit Trail',authOnly:'Authenticated access only',
    peopleGovernance:'People Governance',signIn:'Sign in',signOut:'Sign out',heroText:'Integrated workforce architecture, compensation governance, and accountable human-capital operations.',
    secureAccess:'Access secure workspace ↗',viewGovernance:'View governance framework',systemOverview:'SYSTEM OVERVIEW',commandDashboard:'Command dashboard',
    illustrative:'Design targets and reference framework — not employee or payroll totals.',positionTarget:'Position framework target',
    targetOnly:'Design target · not imported positions',provinceTarget:'Province coverage target',mappingPending:'Province mapping dataset pending import',
    gradeFramework:'Salary grade framework',provisional:'Provisional reference model',experienceFramework:'Experience levels',sixLevels:'Six provisional levels',
    workforceDesign:'WORKFORCE DESIGN',architecture:'Integrated architecture',architectureText:'Unified framework for job families, position catalogue, experience levels, and location references.',
    signInForLive:'Sign in with an authorized account to read reference data from Neon.',familiesLoaded:'Job families loaded',provincesLoaded:'Province mappings loaded',
    experienceLoaded:'Experience levels loaded',jobFamilies:'Job families',provinceRegister:'Province register',secureLayer:'SECURE DATA LAYER',
    secureText:'Authenticated data access, row-level security, and restricted column-level read permissions.',authConfigured:'Neon Auth configured',
    rlsEnabled:'RLS enabled on application tables',columnRestricted:'Sensitive compensation columns restricted',adminProvision:'Authorized user provisioning required',
    workforceCatalog:'WORKFORCE CATALOG',jobPositionRegister:'Job & Position Register',jobCatalogText:'Position records imported into Neon. Internal evaluation scores and restricted fields are not displayed.',
    jobTitle:'Job title',family:'Family',status:'Status',salaryGovernance:'SALARY GOVERNANCE',salaryBook:'White Orchid Salary Book',
    salaryText:'Grade codes and approval status only. Salary amounts, midpoints, and multipliers are not provided through this portal.',
    gradeLevel:'Grade level',approvalStatus:'Approval status',amountsHidden:'Compensation values remain restricted and are not displayed.',
    benefitGovernance:'BENEFIT GOVERNANCE',allowanceCatalog:'Allowance catalogue',allowanceText:'Allowance components and approval status only; rates and calculation amounts are not displayed.',
    allowanceName:'Allowance name',basis:'Calculation basis',auditTrail:'Audit Trail',auditText:'Audit records are not exposed in this reference portal. Audit access requires a separate role policy and approval.',
    governancePrinciples:'Governance principles',principleOne:'Controlled identity and access.',principleTwo:'Consistent job and compensation standards.',
    principleThree:'Traceable and accountable approvals.',signInWhiteOrchid:'Sign in to White Orchid',
    loginDescription:'Use an account authorized by an administrator. Public registration is disabled.',
    emailAddress:'Email address',password:'Password',accountHelp:'No account yet? Contact the Human Capital administrator for account provisioning. Never share your password in chat or email.'
  }
};

function applyLanguage() {
  document.documentElement.lang = language;
  document.querySelectorAll('[data-i18n]').forEach((node) => {
    const key = node.dataset.i18n;
    if (translations[language][key]) node.textContent = translations[language][key];
  });
  $('lang').textContent = language === 'id' ? 'ID / EN' : 'EN / ID';
}

function openModal(message) {
  modal.hidden = false;
  document.body.style.overflow = 'hidden';
  feedback.textContent = message || '';
  feedback.className = 'auth-feedback' + (message ? ' info' : '');
  window.setTimeout(() => $('email').focus(), 0);
}
function closeModal() {
  modal.hidden = true;
  document.body.style.overflow = '';
}
function showFeedback(message, kind) {
  feedback.textContent = message;
  feedback.className = 'auth-feedback ' + (kind || 'info');
}
function toggleProtected(isAuthed) {
  document.querySelectorAll('.auth-section').forEach((section) => { section.hidden = !isAuthed; });
  document.querySelectorAll('[data-private]').forEach((link) => { link.classList.toggle('nav-disabled', !isAuthed); });
}
function setSession(user) {
  currentUser = user || null;
  $('loginBtn').hidden = !!currentUser;
  $('sessionControls').hidden = !currentUser;
  $('sessionUser').textContent = currentUser ? (currentUser.name || currentUser.email || 'Authorized user') : '';
  toggleProtected(!!currentUser);
  $('liveSummary').hidden = !currentUser;
  $('organizationLists').hidden = !currentUser;
  if (!currentUser) {
    $('familyCount').textContent = '—';
    $('provinceCount').textContent = '—';
    $('experienceCount').textContent = '—';
  }
}

async function queryRows(table, columns, orderColumn) {
  let query = neon.from(table).select(columns);
  if (orderColumn) query = query.order(orderColumn, { ascending: true });
  const result = await query.limit(500);
  if (result.error) throw result.error;
  return Array.isArray(result.data) ? result.data : [];
}

function addCell(row, value) {
  const cell = document.createElement('td');
  cell.textContent = value === null || value === undefined || value === '' ? '—' : String(value);
  row.appendChild(cell);
}
function drawTable(tbodyId, rows, columns, emptyText) {
  const tbody = $(tbodyId);
  tbody.replaceChildren();
  if (!rows.length) {
    const tr = document.createElement('tr');
    const td = document.createElement('td');
    td.colSpan = columns.length;
    td.className = 'empty-cell';
    td.textContent = emptyText;
    tr.appendChild(td);
    tbody.appendChild(tr);
    return;
  }
  rows.forEach((item) => {
    const tr = document.createElement('tr');
    columns.forEach((column) => addCell(tr, item[column]));
    tbody.appendChild(tr);
  });
}
function drawList(id, rows, labelKey, codeKey, emptyText) {
  const list = $(id);
  list.replaceChildren();
  if (!rows.length) {
    const li = document.createElement('li');
    li.className = 'empty-list';
    li.textContent = emptyText;
    list.appendChild(li);
    return;
  }
  rows.forEach((item) => {
    const li = document.createElement('li');
    const strong = document.createElement('strong');
    strong.textContent = item[labelKey] || item[codeKey] || '—';
    const small = document.createElement('small');
    small.textContent = item[codeKey] || '';
    li.append(strong, small);
    list.appendChild(li);
  });
}

async function loadReferenceData() {
  const [grades, families, provinces, experiences, jobs, allowances] = await Promise.all([
    queryRows('salary_grades', 'grade_code,grade_level,approval_status', 'grade_level'),
    queryRows('job_families', 'family_code,family_name,validation_status', 'family_code'),
    queryRows('province_register', 'province_code,province_name,location_code,mapping_status', 'province_name'),
    queryRows('experience_levels', 'experience_code,level_order,description,approval_status', 'level_order'),
    queryRows('job_catalog', 'job_code,job_title,family_code,proposed_grade_code,grade_status,job_description_status', 'job_code'),
    queryRows('allowance_catalog', 'allowance_code,allowance_name,calculation_basis,approval_status', 'allowance_code')
  ]);

  $('familyCount').textContent = String(families.length);
  $('provinceCount').textContent = String(provinces.length);
  $('experienceCount').textContent = String(experiences.length);
  $('jobCount').textContent = jobs.length + ' RECORDS';
  $('allowanceCount').textContent = allowances.length + ' ITEMS';

  drawList('familyRows', families, 'family_name', 'family_code', language === 'id' ? 'Belum ada data job family.' : 'No job family data imported.');
  drawList('provinceRows', provinces, 'province_name', 'province_code', language === 'id' ? 'Belum ada pemetaan provinsi.' : 'No province mappings imported.');
  drawTable('jobRows', jobs, ['job_code','job_title','family_code','proposed_grade_code','grade_status'], language === 'id' ? 'Belum ada posisi yang diimpor ke katalog.' : 'No positions have been imported to the catalogue.');
  drawTable('gradeRows', grades, ['grade_code','grade_level','approval_status'], language === 'id' ? 'Data grade belum tersedia.' : 'No grade data available.');
  drawTable('allowanceRows', allowances, ['allowance_code','allowance_name','calculation_basis','approval_status'], language === 'id' ? 'Belum ada komponen tunjangan.' : 'No allowance components available.');
}

async function syncSession() {
  try {
    const result = await neon.auth.getSession();
    const user = result && result.data ? result.data.user : null;
    setSession(user);
    if (user) {
      try {
        await loadReferenceData();
      } catch (error) {
        console.error('Neon reference data request failed:', error);
        showFeedback(language === 'id'
          ? 'Sesi aktif, tetapi pembacaan data referensi gagal. Periksa izin Data API dan RLS.'
          : 'Session is active, but reference data could not be loaded. Check Data API permissions and RLS.', 'error');
      }
    }
    return user;
  } catch (error) {
    console.error('Neon Auth session check failed:', error);
    setSession(null);
    return null;
  }
}

$('loginBtn').addEventListener('click', () => openModal(''));
$('heroLogin').addEventListener('click', () => openModal(''));
$('closeModal').addEventListener('click', closeModal);
modal.addEventListener('click', (event) => { if (event.target === modal) closeModal(); });
document.addEventListener('keydown', (event) => { if (event.key === 'Escape' && !modal.hidden) closeModal(); });

$('loginForm').addEventListener('submit', async (event) => {
  event.preventDefault();
  const email = $('email').value.trim();
  const password = $('password').value;
  const button = $('submitLogin');
  button.disabled = true;
  button.textContent = language === 'id' ? 'Memverifikasi…' : 'Verifying…';
  showFeedback(language === 'id' ? 'Menghubungkan ke Neon Auth…' : 'Connecting to Neon Auth…', 'info');
  try {
    const result = await neon.auth.signIn.email({ email, password, rememberMe: true });
    const user = result && result.data ? result.data.user : null;
    if (!user) throw new Error('No user session returned');
    setSession(user);
    await loadReferenceData();
    closeModal();
    $('loginForm').reset();
    window.location.hash = '#overview';
  } catch (error) {
    console.error('Sign-in failed:', error);
    showFeedback(language === 'id'
      ? 'Login belum berhasil. Periksa email/kata sandi atau pastikan akun sudah dibuat dan diotorisasi administrator.'
      : 'Sign-in failed. Check the email/password or confirm the account has been provisioned and authorized by an administrator.', 'error');
  } finally {
    button.disabled = false;
    button.textContent = translations[language].signIn;
  }
});

$('logoutBtn').addEventListener('click', async () => {
  const button = $('logoutBtn');
  button.disabled = true;
  try {
    await neon.auth.signOut();
    setSession(null);
    window.location.hash = '#overview';
  } catch (error) {
    console.error('Sign-out failed:', error);
    alert(language === 'id' ? 'Keluar gagal. Silakan muat ulang halaman.' : 'Sign out failed. Please reload the page.');
  } finally {
    button.disabled = false;
  }
});

$('lang').addEventListener('click', () => {
  language = language === 'id' ? 'en' : 'id';
  applyLanguage();
});

document.querySelectorAll('[data-private]').forEach((link) => {
  link.addEventListener('click', (event) => {
    if (!currentUser) {
      event.preventDefault();
      openModal(language === 'id' ? 'Silakan masuk untuk membuka modul internal.' : 'Please sign in to open the internal module.');
    }
  });
});
document.querySelectorAll('.nav').forEach((link) => {
  link.addEventListener('click', () => {
    document.querySelectorAll('.nav').forEach((item) => item.classList.remove('active'));
    link.classList.add('active');
  });
});

applyLanguage();
syncSession();
window.addEventListener('focus', syncSession);