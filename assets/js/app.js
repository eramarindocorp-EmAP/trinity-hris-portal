import { createClient, BetterAuthVanillaAdapter } from './neon-client.js?v=20261221-cookie-auth-07';

const AUTH_URL = 'https://ep-quiet-hat-biimid6y.neonauth.c-5.ap-southeast-1.aws.neon.tech/trinity_dev/auth';
const DATA_API_URL = 'https://ep-quiet-hat-biimid6y.apirest.c-5.ap-southeast-1.aws.neon.tech/trinity_dev/rest/v1';

const neon = createClient({
  auth: {
    url: AUTH_URL,
    // GitHub Pages and Neon Auth are separate origins. Explicitly include
    // credentials so the browser can accept/send the Neon HttpOnly session cookie.
    adapter: BetterAuthVanillaAdapter({ fetchOptions: { credentials: 'include' } })
  },
  dataApi: { url: DATA_API_URL, options: { db: { schema: 'white_orchid' } } }
});

const $ = (id) => document.getElementById(id);
const modal = $('modal');
const feedback = $('authFeedback');
let currentUser = null;
let language = 'id';
let authFlowMode = null;
let cachedJobRows = [];
let filteredJobRows = [];
let currentJobPage = 1;
const JOB_PAGE_SIZE = 50;


const translations = {
  id: {
    workspace:'TRINITY WORKSPACE',dashboard:'Dashboard',organization:'Organisasi',positions:'Job & Position',salary:'Struktur Gaji',
    allowances:'Tunjangan',governance:'Governance',audit:'Audit Trail',authOnly:'Hanya akses terautentikasi',
    peopleGovernance:'People Governance',signIn:'Masuk',signOut:'Keluar',heroText:'Arsitektur tenaga kerja terpadu, tata kelola kompensasi, dan operasi human capital yang akuntabel.',
    secureAccess:'Akses ruang kerja aman ↗',openWorkspace:'Buka ruang kerja internal ↗',viewGovernance:'Lihat kerangka governance',systemOverview:'IKHTISAR SISTEM',commandDashboard:'Dashboard Komando',
    illustrative:'Target desain dan kerangka referensi — bukan total karyawan atau payroll.',positionTarget:'Daftar Induk Jabatan',
    targetOnly:'5.000 entri draft · menunggu validasi',provinceTarget:'Cakupan 38 Provinsi',mappingPending:'Pemetaan zona · menunggu validasi',
    jobFamilyCount:'Job Families',familyCoverage:'10 keluarga · 250 disiplin',
    gradeFramework:'Salary Grades G1–G20',provisional:'Seluruh grade masih sementara',experienceFramework:'Level pengalaman',sixLevels:'Enam level sementara',
    workforceDesign:'DESAIN TENAGA KERJA',architecture:'Arsitektur terintegrasi',architectureText:'Kerangka terpadu untuk job family, katalog posisi, level pengalaman, dan referensi wilayah.',
    signInForLive:'Masuk dengan akun resmi untuk membaca data referensi dari Neon.',familiesLoaded:'Job family dimuat',provincesLoaded:'Pemetaan provinsi dimuat',
    experienceLoaded:'Level pengalaman dimuat',jobFamilies:'Job families',provinceRegister:'Daftar provinsi',zoneDisclaimer:'Z1–Z5 adalah pengelompokan geografis sementara, bukan diferensial gaji yang disetujui. Overlay IKN tetap terpisah.',secureLayer:'LAPISAN DATA AMAN',
    secureText:'Akses data terautentikasi, row-level security, serta izin baca terbatas per kolom.',authConfigured:'Neon Auth telah dikonfigurasi',
    rlsEnabled:'RLS aktif pada tabel aplikasi',columnRestricted:'Kolom kompensasi sensitif dibatasi',adminProvision:'Perlu provisioning pengguna resmi',sessionActive:'Sesi akun HRIS terotorisasi aktif',
    workforceCatalog:'KATALOG TENAGA KERJA',jobPositionRegister:'Register Job & Position',jobCatalogText:'5.000 entri draft dari 250 disiplin × 20 level karier. Semua entri menunggu evaluasi jabatan dan validasi Human Capital.',
    jobTitle:'Nama jabatan',family:'Family',status:'Status',searchJobs:'Cari kode jabatan, nama, atau family…',previousPage:'Sebelumnya',nextPage:'Berikutnya',salaryGovernance:'TATA KELOLA GAJI',salaryBook:'White Orchid Salary Book',
    salaryText:'Daftar grade dan status persetujuan. Nominal gaji, midpoint, dan multiplier tidak disediakan melalui portal ini.',
    gradeLevel:'Level grade',approvalStatus:'Status persetujuan',amountsHidden:'Nilai kompensasi tetap terbatas dan tidak ditampilkan.',
    benefitGovernance:'TATA KELOLA TUNJANGAN',allowanceCatalog:'Katalog Tunjangan',allowanceText:'Katalog komponen tunjangan dan status persetujuan; tarif dan nilai perhitungan tidak ditampilkan.',
    allowanceName:'Nama tunjangan',basis:'Dasar perhitungan',auditTrail:'Audit Trail',auditText:'Data audit tidak dibuka pada portal referensi ini. Akses audit memerlukan kebijakan role dan persetujuan tersendiri.',
    governancePrinciples:'Prinsip Governance',principleOne:'Identitas dan akses terkendali.',principleTwo:'Standar jabatan dan kompensasi yang konsisten.',
    principleThree:'Persetujuan yang dapat ditelusuri dan akuntabel.',signInWhiteOrchid:'Masuk ke White Orchid',
    loginDescription:'Gunakan akun yang telah diotorisasi administrator. Pendaftaran publik dinonaktifkan.',
    emailAddress:'Alamat email',password:'Kata sandi',showPassword:'Tampilkan',hidePassword:'Sembunyikan',forgotPassword:'Lupa kata sandi?',sendVerification:'Kirim kode verifikasi email',otpCode:'Kode OTP dari email',verifyCode:'Verifikasi kode',newPassword:'Kata sandi baru',confirmPassword:'Konfirmasi kata sandi baru',setPassword:'Simpan kata sandi baru',accountHelp:'Belum memiliki akun? Hubungi administrator Human Capital untuk provisioning akun. Jangan mengirimkan password melalui chat atau email.'
  },
  en: {
    workspace:'TRINITY WORKSPACE',dashboard:'Dashboard',organization:'Organization',positions:'Job & Position',salary:'Salary Structure',
    allowances:'Allowances',governance:'Governance',audit:'Audit Trail',authOnly:'Authenticated access only',
    peopleGovernance:'People Governance',signIn:'Sign in',signOut:'Sign out',heroText:'Integrated workforce architecture, compensation governance, and accountable human-capital operations.',
    secureAccess:'Access secure workspace ↗',openWorkspace:'Open secure workspace ↗',viewGovernance:'View governance framework',systemOverview:'SYSTEM OVERVIEW',commandDashboard:'Command dashboard',
    illustrative:'Design targets and reference framework — not employee or payroll totals.',positionTarget:'Master Job Position Register',
    targetOnly:'5,000 draft entries · pending validation',provinceTarget:'38-province coverage',mappingPending:'Zone mapping · pending validation',
    jobFamilyCount:'Job families',familyCoverage:'10 families · 250 disciplines',
    gradeFramework:'Salary grades G1–G20',provisional:'All grades remain provisional',experienceFramework:'Experience levels',sixLevels:'Six provisional levels',
    workforceDesign:'WORKFORCE DESIGN',architecture:'Integrated architecture',architectureText:'Unified framework for job families, position catalogue, experience levels, and location references.',
    signInForLive:'Sign in with an authorized account to read reference data from Neon.',familiesLoaded:'Job families loaded',provincesLoaded:'Province mappings loaded',
    experienceLoaded:'Experience levels loaded',jobFamilies:'Job families',provinceRegister:'Province register',zoneDisclaimer:'Z1–Z5 are provisional geographic groupings, not approved salary differentials. IKN remains a separate overlay.',secureLayer:'SECURE DATA LAYER',
    secureText:'Authenticated data access, row-level security, and restricted column-level read permissions.',authConfigured:'Neon Auth configured',
    rlsEnabled:'RLS enabled on application tables',columnRestricted:'Sensitive compensation columns restricted',adminProvision:'Authorized user provisioning required',sessionActive:'Authorized HRIS account session active',
    workforceCatalog:'WORKFORCE CATALOG',jobPositionRegister:'Job & Position Register',jobCatalogText:'5,000 draft entries across 250 disciplines × 20 career levels. Every entry is pending job evaluation and Human Capital validation.',
    jobTitle:'Job title',family:'Family',status:'Status',searchJobs:'Search job code, title, or family…',previousPage:'Previous',nextPage:'Next',salaryGovernance:'SALARY GOVERNANCE',salaryBook:'White Orchid Salary Book',
    salaryText:'Grade codes and approval status only. Salary amounts, midpoints, and multipliers are not provided through this portal.',
    gradeLevel:'Grade level',approvalStatus:'Approval status',amountsHidden:'Compensation values remain restricted and are not displayed.',
    benefitGovernance:'BENEFIT GOVERNANCE',allowanceCatalog:'Allowance catalogue',allowanceText:'Allowance components and approval status only; rates and calculation amounts are not displayed.',
    allowanceName:'Allowance name',basis:'Calculation basis',auditTrail:'Audit Trail',auditText:'Audit records are not exposed in this reference portal. Audit access requires a separate role policy and approval.',
    governancePrinciples:'Governance principles',principleOne:'Controlled identity and access.',principleTwo:'Consistent job and compensation standards.',
    principleThree:'Traceable and accountable approvals.',signInWhiteOrchid:'Sign in to White Orchid',
    loginDescription:'Use an account authorized by an administrator. Public registration is disabled.',
    emailAddress:'Email address',password:'Password',showPassword:'Show',hidePassword:'Hide',forgotPassword:'Forgot password?',sendVerification:'Send email verification code',otpCode:'Email OTP code',verifyCode:'Verify code',newPassword:'New password',confirmPassword:'Confirm new password',setPassword:'Set new password',accountHelp:'No account yet? Contact the Human Capital administrator for account provisioning. Never share your password in chat or email.'
  }
};

function updateHeroAction() {
  const button = $('heroLogin');
  if (!button) return;
  button.textContent = currentUser
    ? translations[language].openWorkspace
    : translations[language].secureAccess;
}
function applyLanguage() {
  document.documentElement.lang = language;
  document.querySelectorAll('[data-i18n]').forEach((node) => {
    const key = node.dataset.i18n;
    if (translations[language][key]) node.textContent = translations[language][key];
  });
  document.querySelectorAll('[data-i18n-placeholder]').forEach((node) => {
    const key = node.dataset.i18nPlaceholder;
    if (translations[language][key]) node.placeholder = translations[language][key];
  });
  $('lang').textContent = language === 'id' ? 'ID / EN' : 'EN / ID';
  if (cachedJobRows.length) renderJobPage();
  updateHeroAction();
  if ($('togglePassword')) {
    $('togglePassword').textContent = $('password').type === 'password'
      ? translations[language].showPassword
      : translations[language].hidePassword;
  }
}

function showLoginMode() {
  authFlowMode = null;
  $('loginTitle').textContent = translations[language].signInWhiteOrchid;
  $('loginForm').hidden = false;
  $('authSecondaryActions').hidden = false;
  $('otpForm').hidden = true;
  $('otpResetFields').hidden = true;
}
function showOtpMode(mode) {
  authFlowMode = mode;
  $('loginTitle').textContent = mode === 'reset'
    ? (language === 'id' ? 'Buat Kata Sandi Baru' : 'Create a New Password')
    : (language === 'id' ? 'Verifikasi Alamat Email' : 'Verify Email Address');
  $('loginForm').hidden = true;
  $('authSecondaryActions').hidden = true;
  $('otpForm').hidden = false;
  $('otpResetFields').hidden = mode !== 'reset';
  $('submitOtp').textContent = mode === 'reset'
    ? translations[language].setPassword
    : translations[language].verifyCode;
  $('otpCode').value = '';
  $('newPassword').value = '';
  $('confirmPassword').value = '';
}
function openModal(message) {
  // Never show a sign-in prompt over an already authenticated workspace.
  if (currentUser) {
    closeModal();
    return;
  }
  modal.hidden = false;
  document.body.style.overflow = 'hidden';
  feedback.textContent = message || '';
  feedback.className = 'auth-feedback' + (message ? ' info' : '');
  window.setTimeout(() => {
    if (!$('loginForm').hidden) $('email').focus();
    else $('otpCode').focus();
  }, 0);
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
  document.querySelectorAll('[data-private]').forEach((link) => {
    link.classList.toggle('nav-disabled', !isAuthed);
    const lock = link.querySelector('.nav-lock');
    if (lock) lock.hidden = !!isAuthed;
  });
}
function scrollToCurrentModule() {
  const id = decodeURIComponent(window.location.hash.replace(/^#/, ''));
  if (!id) return;
  const target = document.getElementById(id);
  if (target && !target.hidden) {
    window.requestAnimationFrame(() => target.scrollIntoView({ behavior: 'smooth', block: 'start' }));
  }
}
function setSession(user) {
  currentUser = user || null;
  const isAuthenticated = !!currentUser;
  $('loginBtn').hidden = isAuthenticated;
  $('sessionControls').hidden = !isAuthenticated;
  $('sessionUser').textContent = currentUser ? (currentUser.name || currentUser.email || 'Authorized user') : '';
  updateHeroAction();
  toggleProtected(isAuthenticated);
  $('liveSummary').hidden = !isAuthenticated;
  $('organizationLists').hidden = !isAuthenticated;
  $('signInNotice').hidden = isAuthenticated;
  $('adminProvisionRow').hidden = isAuthenticated;
  $('sessionReadyRow').hidden = !isAuthenticated;
  if (!isAuthenticated) {
    $('familyCount').textContent = '—';
    $('provinceCount').textContent = '—';
    $('experienceCount').textContent = '—';
    $('positionKpi').textContent = '—';
    $('provinceKpi').textContent = '—';
    $('familyKpi').textContent = '—';
    cachedJobRows = [];
    filteredJobRows = [];
    currentJobPage = 1;
    renderJobPage();
  }
}

async function queryRows(table, columns, orderColumn) {
  const pageSize = 500; // Neon Data API maximum rows per request.
  const maxRows = 10000; // Safety ceiling for one portal reference-data load.
  const rows = [];
  let offset = 0;

  while (offset < maxRows) {
    let query = neon.from(table).select(columns);
    if (orderColumn) query = query.order(orderColumn, { ascending: true });
    const result = await query.range(offset, offset + pageSize - 1);
    if (result.error) throw result.error;
    const page = Array.isArray(result.data) ? result.data : [];
    rows.push(...page);
    if (page.length < pageSize) break;
    offset += pageSize;
  }
  return rows;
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

function drawProvinceList(rows) {
  const list = $('provinceRows');
  list.replaceChildren();
  if (!rows.length) {
    const li = document.createElement('li');
    li.className = 'empty-list';
    li.textContent = language === 'id' ? 'Belum ada pemetaan provinsi.' : 'No province mappings imported.';
    list.appendChild(li);
    return;
  }
  rows.forEach((item) => {
    const li = document.createElement('li');
    const strong = document.createElement('strong');
    strong.textContent = item.province_name || item.province_code || '—';
    const small = document.createElement('small');
    small.textContent = [item.province_code, item.location_code, item.mapping_status].filter(Boolean).join(' · ');
    li.append(strong, small);
    list.appendChild(li);
  });
}

function renderJobPage() {
  const search = ($('jobSearch')?.value || '').trim().toLowerCase();
  filteredJobRows = search
    ? cachedJobRows.filter((item) =>
        [item.job_code, item.job_title, item.family_code, item.proposed_grade_code, item.grade_status]
          .some((value) => String(value || '').toLowerCase().includes(search)))
    : cachedJobRows;

  const total = filteredJobRows.length;
  const totalPages = Math.max(1, Math.ceil(total / JOB_PAGE_SIZE));
  currentJobPage = Math.min(Math.max(1, currentJobPage), totalPages);
  const startIndex = total ? (currentJobPage - 1) * JOB_PAGE_SIZE : 0;
  const pageRows = filteredJobRows.slice(startIndex, startIndex + JOB_PAGE_SIZE);
  const endIndex = Math.min(startIndex + JOB_PAGE_SIZE, total);

  drawTable('jobRows', pageRows,
    ['job_code','job_title','family_code','proposed_grade_code','grade_status'],
    language === 'id' ? 'Tidak ada jabatan yang cocok dengan pencarian.' : 'No job positions match this search.');

  $('jobPageInfo').textContent = total
    ? (language === 'id'
        ? 'Menampilkan ' + (startIndex + 1) + '–' + endIndex + ' dari ' + total.toLocaleString('id-ID') + ' hasil'
        : 'Showing ' + (startIndex + 1) + '–' + endIndex + ' of ' + total.toLocaleString('en-US') + ' results')
    : (language === 'id' ? 'Tidak ada hasil' : 'No results');

  $('jobPageLabel').textContent = language === 'id'
    ? 'Halaman ' + currentJobPage + ' dari ' + totalPages
    : 'Page ' + currentJobPage + ' of ' + totalPages;
  $('jobPrev').disabled = currentJobPage <= 1 || total === 0;
  $('jobNext').disabled = currentJobPage >= totalPages || total === 0;
}

function setDataStatus(message, kind = 'info') {
  const node = $('dataStatus');
  node.hidden = !message;
  node.textContent = message || '';
  node.className = 'data-status ' + kind;
}

async function loadReferenceData() {
  const requests = [
    ['salary grades', () => queryRows('salary_grades', 'grade_code,grade_level,approval_status', 'grade_level')],
    ['job families', () => queryRows('job_families', 'family_code,family_name,validation_status', 'family_code')],
    ['province register', () => queryRows('province_register', 'province_code,province_name,location_code,mapping_status', 'province_name')],
    ['experience levels', () => queryRows('experience_levels', 'experience_code,level_order,description,approval_status', 'level_order')],
    ['job positions', () => queryRows('job_catalog', 'job_code,job_title,family_code,proposed_grade_code,grade_status,job_description_status', 'job_code')],
    ['allowance catalogue', () => queryRows('allowance_catalog', 'allowance_code,allowance_name,calculation_basis,approval_status', 'allowance_code')]
  ];

  const settled = await Promise.all(requests.map(async ([name, run]) => {
    try { return { name, data: await run(), error: null }; }
    catch (error) { console.error('Reference query failed:', name, error); return { name, data: [], error }; }
  }));

  const byName = Object.fromEntries(settled.map((item) => [item.name, item]));
  const grades = byName['salary grades'].data;
  const families = byName['job families'].data;
  const provinces = byName['province register'].data;
  const experiences = byName['experience levels'].data;
  const jobs = byName['job positions'].data;
  const allowances = byName['allowance catalogue'].data;

  $('familyCount').textContent = String(families.length);
  $('provinceCount').textContent = String(provinces.length);
  $('experienceCount').textContent = String(experiences.length);
  $('jobCount').textContent = jobs.length.toLocaleString(language === 'id' ? 'id-ID' : 'en-US') + ' RECORDS';
  $('allowanceCount').textContent = allowances.length + ' ITEMS';

  $('positionKpi').textContent = jobs.length.toLocaleString(language === 'id' ? 'id-ID' : 'en-US');
  $('provinceKpi').textContent = String(provinces.length);
  $('familyKpi').textContent = String(families.length);

  cachedJobRows = jobs;
  currentJobPage = 1;
  drawList('familyRows', families, 'family_name', 'family_code', language === 'id' ? 'Belum ada data job family.' : 'No job family data imported.');
  drawProvinceList(provinces);
  renderJobPage();
  drawTable('gradeRows', grades, ['grade_code','grade_level','approval_status'], language === 'id' ? 'Data grade belum tersedia.' : 'No grade data available.');
  drawTable('allowanceRows', allowances, ['allowance_code','allowance_name','calculation_basis','approval_status'], language === 'id' ? 'Belum ada komponen tunjangan.' : 'No allowance components available.');

  const failures = settled.filter((item) => item.error).map((item) => item.name);
  if (failures.length) {
    setDataStatus(language === 'id'
      ? 'Login berhasil, tetapi sebagian data gagal dimuat (' + failures.join(', ') + '). Sesi Anda tetap aktif; periksa izin Data API/RLS.'
      : 'Sign-in succeeded, but some reference data could not be loaded (' + failures.join(', ') + '). Your session remains active; check Data API/RLS permissions.', 'error');
  } else {
    setDataStatus('', 'success');
  }
}

function withTimeout(promise, timeoutMs, code) {
  let timerId;
  const timeout = new Promise((_, reject) => {
    timerId = window.setTimeout(() => {
      const error = new Error(code);
      error.code = code;
      reject(error);
    }, timeoutMs);
  });
  return Promise.race([Promise.resolve(promise), timeout])
    .finally(() => window.clearTimeout(timerId));
}

function extractUserFromAuthResponse(result) {
  const data = result?.data || result || {};
  return data?.user || data?.session?.user || result?.session?.user || null;
}

async function readNeonSessionUser() {
  const result = await neon.auth.getSession();
  const user = extractUserFromAuthResponse(result);
  return user;
}

async function syncSession() {
  let user = null;
  try {
    user = await withTimeout(readNeonSessionUser(), 7000, 'NEON_SESSION_CHECK_TIMEOUT');
  } catch (error) {
    console.error('Neon Auth session check failed:', error);
    setSession(null);
    return null;
  }

  // Authentication state is independent from reference-data API availability.
  setSession(user);
  if (!user) return null;

  closeModal();
  try {
    await loadReferenceData();
  } catch (error) {
    console.error('HRIS reference data loading failed after session restore:', error);
    setDataStatus(language === 'id'
      ? 'Sesi administrator aktif. Sebagian data HRIS belum dapat dimuat; periksa izin Data API/RLS.'
      : 'Administrator session is active. Some HRIS data could not be loaded; check Data API/RLS permissions.', 'error');
  }
  scrollToCurrentModule();
  return user;
}

$('loginBtn').addEventListener('click', async () => {
  const user = currentUser || await syncSession();
  if (user) {
    closeModal();
    scrollToCurrentModule();
    return;
  }
  showLoginMode();
  openModal('');
});
$('heroLogin').addEventListener('click', async () => {
  const user = currentUser || await syncSession();
  if (user) {
    closeModal();
    if (!window.location.hash || window.location.hash === '#overview') {
      window.location.hash = '#positions';
    }
    scrollToCurrentModule();
    return;
  }
  showLoginMode();
  openModal('');
});

$('requestReset').addEventListener('click', async () => {
  const email = $('email').value.trim();
  if (!email) {
    showFeedback(language === 'id' ? 'Masukkan alamat email terlebih dahulu.' : 'Enter your email address first.', 'error');
    $('email').focus();
    return;
  }
  const button = $('requestReset');
  button.disabled = true;
  showFeedback(language === 'id' ? 'Meminta kode OTP pemulihan dari Neon Auth…' : 'Requesting a password recovery OTP from Neon Auth…', 'info');
  try {
    const result = await neon.auth.emailOtp.requestPasswordReset({ email });
    if (result && result.error) throw result.error;
    showOtpMode('reset');
    showFeedback(language === 'id'
      ? 'Kode OTP pemulihan telah diminta. Periksa Inbox dan Spam. Masukkan kode tersebut dan buat kata sandi baru.'
      : 'A password recovery OTP has been requested. Check Inbox and Spam, then enter the code and create a new password.', 'success');
  } catch (error) {
    console.error('Password recovery OTP request failed:', error);
    showFeedback(language === 'id'
      ? 'Kode pemulihan belum dapat dikirim. Periksa layanan email atau konfigurasi Email OTP Neon Auth.'
      : 'The recovery code could not be sent. Check email delivery or Neon Auth Email OTP configuration.', 'error');
  } finally {
    button.disabled = false;
  }
});

$('sendVerification').addEventListener('click', async () => {
  const email = $('email').value.trim();
  if (!email) {
    showFeedback(language === 'id' ? 'Masukkan alamat email terlebih dahulu.' : 'Enter your email address first.', 'error');
    $('email').focus();
    return;
  }
  const button = $('sendVerification');
  button.disabled = true;
  showFeedback(language === 'id' ? 'Meminta kode verifikasi email…' : 'Requesting an email verification code…', 'info');
  try {
    const result = await neon.auth.emailOtp.sendVerificationOtp({ email, type: 'email-verification' });
    if (result && result.error) throw result.error;
    showOtpMode('verify');
    showFeedback(language === 'id'
      ? 'Kode verifikasi telah diminta. Periksa Inbox dan Spam, lalu masukkan kode OTP.'
      : 'The verification code has been requested. Check Inbox and Spam, then enter the OTP.', 'success');
  } catch (error) {
    console.error('Email verification OTP request failed:', error);
    showFeedback(language === 'id'
      ? 'Kode verifikasi belum dapat dikirim. Periksa layanan email atau konfigurasi Email OTP Neon Auth.'
      : 'The verification code could not be sent. Check email delivery or Neon Auth Email OTP configuration.', 'error');
  } finally {
    button.disabled = false;
  }
});

$('otpForm').addEventListener('submit', async (event) => {
  event.preventDefault();
  const email = $('email').value.trim();
  const otp = $('otpCode').value.trim();
  if (!/^[0-9]{6,8}$/.test(otp)) {
    showFeedback(language === 'id' ? 'Masukkan kode OTP angka yang dikirim ke email.' : 'Enter the numeric OTP sent to your email.', 'error');
    return;
  }

  const button = $('submitOtp');
  button.disabled = true;
  showFeedback(language === 'id' ? 'Memverifikasi kode dengan Neon Auth…' : 'Verifying the code with Neon Auth…', 'info');

  try {
    let result;
    if (authFlowMode === 'verify') {
      result = await neon.auth.emailOtp.verifyEmail({ email, otp });
      if (result && result.error) throw result.error;
      $('otpForm').reset();
      showLoginMode();
      showFeedback(language === 'id'
        ? 'Email berhasil diverifikasi. Sekarang pilih Lupa Kata Sandi untuk menetapkan password pertama, lalu masuk.'
        : 'Email verified. Now choose Forgot Password to set your first password, then sign in.', 'success');
    } else if (authFlowMode === 'reset') {
      const newPassword = $('newPassword').value;
      const confirmation = $('confirmPassword').value;
      if (newPassword.length < 12 || newPassword.length > 128) {
        showFeedback(language === 'id' ? 'Gunakan kata sandi 12–128 karakter.' : 'Use a password between 12 and 128 characters.', 'error');
        return;
      }
      if (newPassword !== confirmation) {
        showFeedback(language === 'id' ? 'Konfirmasi kata sandi tidak sama.' : 'Password confirmation does not match.', 'error');
        return;
      }
      result = await neon.auth.emailOtp.resetPassword({ email, otp, password: newPassword });
      if (result && result.error) throw result.error;
      $('otpForm').reset();
      showLoginMode();
      showFeedback(language === 'id'
        ? 'Kata sandi baru berhasil disimpan. Jika email belum diverifikasi, gunakan Kirim Kode Verifikasi Email sebelum login.'
        : 'The new password was saved. If the email is not verified yet, use Send Email Verification Code before signing in.', 'success');
    } else {
      throw new Error('No active OTP flow');
    }
  } catch (error) {
    console.error('Email OTP action failed:', error);
    showFeedback(language === 'id'
      ? 'Kode OTP tidak berhasil diproses. Periksa kodenya, masa berlaku, atau minta kode baru.'
      : 'The OTP could not be processed. Check the code and expiry, or request a new code.', 'error');
  } finally {
    button.disabled = false;
  }
});

$('closeModal').addEventListener('click', closeModal);
modal.addEventListener('click', (event) => { if (event.target === modal) closeModal(); });
document.addEventListener('keydown', (event) => { if (event.key === 'Escape' && !modal.hidden) closeModal(); });

function getSafeAuthErrorDetails(error) {
  const code = error?.code || error?.body?.code || error?.statusCode || '';
  const status = error?.status || error?.statusCode || '';
  const message = error?.message || error?.body?.message || error?.statusText || 'Unknown authentication error';
  const safeMessage = String(message).replace(/https?:\/\/\S+/gi, '[URL]').replace(/[\r\n]+/g, ' ').slice(0, 180);
  return { code: String(code).slice(0, 60), status: String(status).slice(0, 12), message: safeMessage };
}

$('loginForm').addEventListener('submit', async (event) => {
  event.preventDefault();

  const email = $('email').value.trim().toLowerCase();
  const password = $('password').value;
  const button = $('submitLogin');

  // First resolve any valid session already restored by Neon Auth.
  // Do not submit credentials over a current authenticated session.
  try {
    const currentUserFromNeon = currentUser || await readNeonSessionUser();
    if (currentUserFromNeon) {
      setSession(currentUserFromNeon);
      closeModal();
      setDataStatus(language === 'id'
        ? 'Sesi Administrator sudah aktif. Anda telah berhasil masuk.'
        : 'The Administrator session is already active. You are signed in.', 'success');
      return;
    }
  } catch (sessionError) {
    // Continue with explicit sign-in; a cached-session lookup error
    // should not prevent Neon from validating the submitted credentials.
    console.warn('Cached Neon session lookup failed before sign-in:', sessionError);
  }

  button.disabled = true;
  button.textContent = language === 'id' ? 'Memverifikasi…' : 'Verifying…';
  showFeedback(language === 'id' ? 'Menghubungkan ke Neon Auth…' : 'Connecting to Neon Auth…', 'info');

  let user = null;
  try {
    const result = await withTimeout(
      neon.auth.signIn.email({ email, password, rememberMe: true }),
      15000,
      'NEON_AUTH_SIGNIN_TIMEOUT'
    );
    if (result?.error) throw result.error;

    user = extractUserFromAuthResponse(result);
    if (!user) user = await readNeonSessionUser();
    if (!user) throw new Error('Neon Auth accepted the request but returned no readable user session.');
  } catch (error) {
    console.error('Neon Auth sign-in failed:', error);

    // Some SDK responses may carry an error after the session was issued.
    // Re-check Neon before telling the user that credentials were rejected.
    try {
      const sessionAfterAttempt = await withTimeout(readNeonSessionUser(), 5000, 'NEON_SESSION_RECHECK_TIMEOUT');
      if (sessionAfterAttempt) {
        setSession(sessionAfterAttempt);
        closeModal();
        $('loginForm').reset();
        $('password').type = 'password';
        $('togglePassword').textContent = translations[language].showPassword;
        setDataStatus(language === 'id'
          ? 'Neon sudah membuat sesi Administrator. Login berhasil; jendela masuk ditutup.'
          : 'Neon created an Administrator session. Sign-in succeeded; the login dialog was closed.', 'success');
        return;
      }
    } catch (sessionError) {
      console.warn('Session verification after sign-in attempt failed:', sessionError);
    }

    const info = getSafeAuthErrorDetails(error);
    const detail = [info.code, info.status ? 'HTTP ' + info.status : '', info.message].filter(Boolean).join(' · ');
    const normalized = (info.code + ' ' + info.message).toLowerCase();
    let message;

    if (normalized.includes('invalid_credentials') || normalized.includes('invalid email') ||
        normalized.includes('invalid password') || normalized.includes('credential')) {
      message = language === 'id'
        ? 'Neon Auth menolak email atau kata sandi. Gunakan password terakhir yang ditetapkan melalui OTP.'
        : 'Neon Auth rejected the email or password. Use the latest password set through OTP.';
    } else if (normalized.includes('verify') || normalized.includes('unverified')) {
      message = language === 'id'
        ? 'Email belum terverifikasi. Gunakan Kirim Kode Verifikasi Email.'
        : 'Email is not verified. Use Send Email Verification Code.';
    } else if (normalized.includes('signin_timeout') || normalized.includes('timeout')) {
      message = language === 'id'
        ? 'Neon Auth tidak merespons dalam 15 detik. Portal berhenti menunggu; periksa koneksi dan izin cookie pihak ketiga untuk host Neon. Jangan klik Masuk berulang kali.'
        : 'Neon Auth did not respond within 15 seconds. The portal stopped waiting; check connectivity and third-party cookie permission for the Neon host. Do not repeatedly click Sign in.';
    } else if (normalized.includes('session_check_timeout')) {
      message = language === 'id'
        ? 'Pemeriksaan sesi Neon melewati batas waktu. Portal belum dapat memastikan status login; muat ulang sekali dan coba lagi.'
        : 'The Neon session check timed out. The portal could not confirm sign-in; reload once and retry.';
    } else if (normalized.includes('fetch') || normalized.includes('network') || normalized.includes('cors')) {
      message = language === 'id'
        ? 'Browser tidak dapat menjangkau layanan Neon Auth. Periksa koneksi jaringan dan izin origin.'
        : 'The browser could not reach Neon Auth. Check network connectivity and allowed origins.';
    } else {
      message = language === 'id'
        ? 'Neon Auth belum menyelesaikan login. Detail respons: '
        : 'Neon Auth did not complete sign-in. Response detail: ';
      message += detail || (language === 'id' ? 'Tidak ada detail tambahan.' : 'No additional detail.');
    }

    showFeedback(message, 'error');
    button.disabled = false;
    button.textContent = translations[language].signIn;
    return;
  }

  // Credentials were accepted. Establish authenticated UI immediately.
  setSession(user);
  closeModal();
  $('loginForm').reset();
  $('password').type = 'password';
  $('togglePassword').textContent = translations[language].showPassword;
  window.location.hash = '#overview';

  // Reference queries remain independent from successful authentication.
  try {
    setDataStatus(language === 'id' ? 'Login berhasil. Memuat data HRIS…' : 'Sign-in successful. Loading HRIS data…', 'info');
    await loadReferenceData();
  } catch (error) {
    console.error('HRIS data loading failed after successful sign-in:', error);
    setDataStatus(language === 'id'
      ? 'Login berhasil dan sesi Administrator aktif. Namun data HRIS gagal dimuat; periksa Data API/RLS.'
      : 'Sign-in succeeded and the Administrator session is active. HRIS data failed to load; check Data API/RLS.', 'error');
  } finally {
    button.disabled = false;
    button.textContent = translations[language].signIn;
  }
});

$('togglePassword').addEventListener('click', () => {
  const input = $('password');
  const show = input.type === 'password';
  input.type = show ? 'text' : 'password';
  $('togglePassword').textContent = show ? translations[language].hidePassword : translations[language].showPassword;
});

$('logoutBtn').addEventListener('click', async () => {
  const button = $('logoutBtn');
  button.disabled = true;
  try {
    const result = await neon.auth.signOut();
    if (result?.error) throw result.error;

    // Confirm that Neon has cleared the current browser session.
    const remainingUser = await readNeonSessionUser();
    if (remainingUser) {
      setSession(remainingUser);
      throw new Error('Neon Auth still reports an active session after sign-out.');
    }

    setSession(null);
    closeModal();
    showLoginMode();
    window.location.hash = '#overview';
    setDataStatus(language === 'id' ? 'Anda telah keluar dari White Orchid.' : 'You have signed out of White Orchid.', 'success');
  } catch (error) {
    console.error('Sign-out failed:', error);
    const message = language === 'id'
      ? 'Neon belum menghapus sesi browser. Muat ulang halaman dan coba Keluar sekali lagi.'
      : 'Neon has not cleared the browser session. Reload the page and try signing out again.';
    setDataStatus(message, 'error');
  } finally {
    button.disabled = false;
  }
});

$('jobSearch').addEventListener('input', () => {
  currentJobPage = 1;
  renderJobPage();
});
$('jobPrev').addEventListener('click', () => {
  currentJobPage = Math.max(1, currentJobPage - 1);
  renderJobPage();
});
$('jobNext').addEventListener('click', () => {
  currentJobPage += 1;
  renderJobPage();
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
showLoginMode();
syncSession();
window.addEventListener('focus', syncSession);