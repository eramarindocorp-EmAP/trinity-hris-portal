const STATUS_GROUPS = [
 {title:"Status Entitas",en:"Entity Status",prefix:"ENT",items:[
  ["ENT-00","Belum Diverifikasi","Unverified"],["ENT-01","Aktif","Active"],["ENT-02","Aktif dengan Kondisi","Active with Conditions"],["ENT-03","Terbatas","Restricted"],["ENT-04","Ditangguhkan","Suspended"],["ENT-05","Tidak Aktif","Inactive"],["ENT-06","Restrukturisasi","Under Restructuring"],["ENT-07","Dalam Pembubaran","Under Dissolution"],["ENT-08","Dibubarkan","Dissolved"],["ENT-09","Dalam Sengketa","Disputed"],["ENT-99","Status Khusus","Special Status"]
 ]},
 {title:"Status Transaksi",en:"Transaction Status",prefix:"TRX",items:[
  ["TRX-00","Peluang","Opportunity"],["TRX-01","Penyaringan","Screening"],["TRX-02","Penilaian Awal","Preliminary Assessment"],["TRX-03","Indikatif","Indicative"],["TRX-04","Uji Tuntas","Due Diligence"],["TRX-05","Penataan Transaksi","Transaction Structuring"],["TRX-06","Persiapan Keputusan","Decision Preparation"],["TRX-07","Proses Persetujuan","Approval Process"],["TRX-08","Pra-Komitmen","Pre-Commitment"],["TRX-09","Dokumentasi/Penandatanganan","Documentation/Signing"],["TRX-10","Efektivitas Hukum","Legal Effectiveness Stage"],["TRX-11","Pelaksanaan","Execution"],["TRX-12","Penyelesaian","Closing"],["TRX-13","Pasca-Penyelesaian","Post-Closing"],["TRX-14","Integrasi","Integration"],["TRX-15","Review Pasca-Transaksi","Post-Transaction Review"],["TRX-16","Realisasi Nilai","Value Realization"],["TRX-99","Dibatalkan/Dihentikan","Cancelled/Terminated"]
 ]},
 {title:"Status Persetujuan",en:"Approval Status",prefix:"APP",items:[
  ["APP-00","Belum Diajukan","Not Submitted"],["APP-01","Diajukan","Submitted"],["APP-02","Dalam Review","Under Review"],["APP-03","Dalam Challenge","Under Challenge"],["APP-04","Direkomendasikan","Recommended"],["APP-05","Disetujui","Approved"],["APP-06","Disetujui Bersyarat","Conditionally Approved"],["APP-07","Ditunda","Deferred"],["APP-08","Ditolak","Rejected"],["APP-09","Kedaluwarsa/Tidak Berlaku","Expired/Invalid"],["APP-10","Ditarik","Withdrawn"],["APP-99","Dibatalkan","Cancelled"]
 ]},
 {title:"Status Pengesahan",en:"Ratification Status",prefix:"RAT",items:[
  ["RAT-00","Belum Diajukan","Not Submitted"],["RAT-01","Dalam Review","Under Review"],["RAT-02","Direkomendasikan untuk Disahkan","Recommended for Ratification"],["RAT-03","Disahkan Bersyarat","Conditionally Ratified"],["RAT-04","Disahkan","Ratified"],["RAT-05","Diterbitkan/Dipublikasikan","Issued/Published"],["RAT-06","Berlaku","Adopted/In Force"],["RAT-07","Diganti","Superseded"],["RAT-08","Dicabut","Revoked"],["RAT-99","Dibatalkan","Cancelled"]
 ]},
 {title:"Status Efektivitas Hukum",en:"Legal Effectiveness Status",prefix:"LEG",items:[
  ["LEG-00","Belum Efektif","Not Effective"],["LEG-01","Efektif Internal","Internally Effective"],["LEG-02","Ditandatangani–Menunggu Efektivitas","Signed–Pending Effectiveness"],["LEG-03","Efektif Kontraktual","Contractually Effective"],["LEG-04","Persyaratan Regulator Menunggu","Pending Regulatory Requirement"],["LEG-05","Sepenuhnya Efektif","Fully Effective"],["LEG-06","Ditangguhkan","Suspended"],["LEG-99","Berakhir","Expired/Terminated"]
 ]},
 {title:"Status Komitmen",en:"Commitment Status",prefix:"COM",items:[
  ["COM-00","Tidak Ada Komitmen","No Commitment"],["COM-01","Potensi Komitmen","Potential Commitment"],["COM-02","Disetujui untuk Komitmen","Approved for Commitment"],["COM-03","Persiapan Komitmen","Commitment Preparation"],["COM-04","Terkomitmen","Committed"],["COM-05","Sebagian Terkomitmen","Partially Committed"],["COM-06","Sepenuhnya Terkomitmen","Fully Committed"],["COM-07","Komitmen Diubah","Commitment Amended"],["COM-08","Diselesaikan/Dilepaskan","Settled/Released"],["COM-99","Dibatalkan/Dihentikan","Cancelled/Terminated"]
 ]},
 {title:"Status Pelaksanaan",en:"Execution Status",prefix:"EXE",items:[
  ["EXE-00","Belum Berwenang","Not Authorized"],["EXE-01","Berwenang","Authorized"],["EXE-02","Persiapan","Preparation"],["EXE-03","Sedang Dilaksanakan","In Execution"],["EXE-04","Sebagian Dilaksanakan","Partially Executed"],["EXE-05","Secara Substansial Dilaksanakan","Substantially Executed"],["EXE-06","Pelaksanaan Selesai","Execution Completed"],["EXE-07","Pasca-Pelaksanaan","Post-Execution"],["EXE-99","Dihentikan","Terminated"]
 ]},
 {title:"Status Penyelesaian",en:"Closing Status",prefix:"CLS",items:[
  ["CLS-00","Belum Siap","Not Ready"],["CLS-01","Persyaratan Belum Lengkap","Conditions Incomplete"],["CLS-02","Persiapan Penyelesaian","Closing Preparation"],["CLS-03","Siap Diselesaikan","Ready to Close"],["CLS-04","Penyelesaian Berlangsung","Closing in Progress"],["CLS-05","Selesai","Closed"],["CLS-06","Pasca-Penyelesaian","Post-Closing"],["CLS-07","Pasca-Penyelesaian Selesai","Post-Closing Completed"],["CLS-99","Gagal/Dihentikan","Failed/Terminated"]
 ]},
 {title:"Status Pengecualian",en:"Exception Status",prefix:"EXC",items:[
  ["EXC-00","Draft","Draft"],["EXC-01","Diajukan","Submitted"],["EXC-02","Dalam Review","Under Review"],["EXC-03","Review Risiko","Risk Review"],["EXC-04","Review Hukum","Legal Review"],["EXC-05","Disetujui","Approved"],["EXC-06","Disetujui Bersyarat","Conditionally Approved"],["EXC-07","Aktif","Active"],["EXC-08","Kedaluwarsa","Expired"],["EXC-09","Ditutup","Closed"],["EXC-99","Ditolak/Dibatalkan","Rejected/Cancelled"]
 ]},
 {title:"Status Eskalasi",en:"Escalation Status",prefix:"ESC",items:[
  ["ESC-00","Terbuka","Open"],["ESC-01","Dalam Review","Under Review"],["ESC-02","Memerlukan Tindakan","Action Required"],["ESC-03","Dieskalasikan ke Manajemen","Escalated to Management"],["ESC-04","Dieskalasikan ke Otoritas Korporasi","Escalated to Corporate Authority"],["ESC-05","Dalam Pengendalian","Under Control"],["ESC-06","Terselesaikan","Resolved"],["ESC-07","Ditutup","Closed"],["ESC-99","Dibatalkan","Cancelled"]
 ]},
 {title:"Status Transisi",en:"Transition Status",prefix:"TSN",items:[
  ["TSN-00","Belum Dimulai","Not Started"],["TSN-01","Diinisiasi","Initiated"],["TSN-02","Dalam Validasi","Under Validation"],["TSN-03","Siap Dilakukan","Ready"],["TSN-04","Dalam Proses","In Progress"],["TSN-05","Berhasil","Successful"],["TSN-06","Ditolak","Rejected"],["TSN-07","Gagal","Failed"],["TSN-08","Dibatalkan","Cancelled"],["TSN-09","Diperbaiki/Diulang","Remediated/Rerun"]
 ]},
 {title:"Status Implementasi",en:"Implementation Status",prefix:"IMP",items:[
  ["IMP-00","Belum Dimulai","Not Started"],["IMP-01","Mobilisasi","Mobilization"],["IMP-02","Persiapan","Preparation"],["IMP-03","Implementasi","Implementation"],["IMP-04","Uji/Pilot","Testing/Pilot"],["IMP-05","Siap Diberlakukan","Ready for Enactment"],["IMP-06","Diberlakukan","Enacted"],["IMP-07","Stabilisasi","Stabilization"],["IMP-08","Selesai","Completed"],["IMP-09","Review","Review"],["IMP-99","Dibatalkan","Cancelled"]
 ]},
 {title:"Status Dokumen",en:"Document Status",prefix:"DOC",items:[
  ["DOC-D0","Draft","Draft"],["DOC-D1","Review Internal","Internal Review"],["DOC-D2","Review Fungsional","Functional Review"],["DOC-D3","Review Tata Kelola","Governance Review"],["DOC-D4","Disetujui","Approved"],["DOC-D5","Efektif","Effective"],["DOC-D6","Diganti","Superseded"],["DOC-D7","Tidak Berlaku","Obsolete/Invalid"],["DOC-D8","Diarsipkan","Archived"]
 ]},
 {title:"Status Pelaporan",en:"Reporting Status",prefix:"RPT",items:[
  ["RPT-00","Belum Dimulai","Not Started"],["RPT-01","Data Dikumpulkan","Data Collection"],["RPT-02","Dalam Validasi","Under Validation"],["RPT-03","Draft","Draft"],["RPT-04","Review","Review"],["RPT-05","Disetujui","Approved"],["RPT-06","Diterbitkan","Issued"],["RPT-07","Dikoreksi","Corrected"],["RPT-99","Dibatalkan","Cancelled"]
 ]},
 {title:"Status KPI",en:"KPI Status",prefix:"KPI",items:[
  ["KPI-G","Hijau","Green"],["KPI-A","Kuning","Yellow"],["KPI-O","Oranye","Orange"],["KPI-R","Merah","Red"],["KPI-C","Kritis","Critical"],["KPI-N","Tidak Tersedia","Not Available"]
 ]},
 {title:"Status Layanan",en:"Service Status",prefix:"SRV",items:[
  ["SRV-00","Baru","New"],["SRV-01","Diterima","Received"],["SRV-02","Dalam Review","Under Review"],["SRV-03","Dalam Pelaksanaan","In Progress"],["SRV-04","Menunggu Informasi","Pending Information"],["SRV-05","Selesai","Completed"],["SRV-06","Dikonfirmasi Pengguna","User Confirmed"],["SRV-07","Ditutup","Closed"],["SRV-08","Ditunda","Deferred"],["SRV-99","Dibatalkan","Cancelled"]
 ]},
 {title:"Status Transformasi",en:"Transformation Status",prefix:"TRF",items:[
  ["TRF-00","Belum Dimulai","Not Started"],["TRF-01","Assessment","Assessment"],["TRF-02","Mobilisasi","Mobilization"],["TRF-03","Fondasi","Foundation"],["TRF-04","Standardisasi","Standardization"],["TRF-05","Integrasi","Integration"],["TRF-06","Otomasi","Automation"],["TRF-07","Optimasi","Optimization"],["TRF-08","Intelligence","Intelligence"],["TRF-09","Realisasi Manfaat","Benefit Realization"],["TRF-99","Dihentikan","Terminated"]
 ]}
];

const GLOSSARY = [
 ["Tata Kelola","Governance","Group"],["Entitas","Entity","Corporate"],["Keputusan","Decision","Governance"],["Pemilik Keputusan","Decision Owner","Authority"],["Pemberi Persetujuan","Approver","Approval"],["Otoritas Persetujuan","Approval Authority","Authority"],["Delegasi Kewenangan","Delegation of Authority","Authority"],["Pemilik Proses","Process Owner","Process"],["Pemilik Status","Status Owner","Status"],["Pemilik Transisi","Transition Owner","Transition"],["Pemilik Pengecualian","Exception Owner","Exception"],["Pemilik Eskalasi","Escalation Owner","Escalation"],["Persetujuan","Approval","Decision"],["Pengesahan","Ratification / Formal Adoption","Governance"],["Penerbitan","Issuance","Document"],["Pemberlakuan","Enactment / Internal Application","Governance"],["Tanggal Efektif","Effective Date","Document"],["Efektivitas Internal","Internal Effectiveness","Governance"],["Efektivitas Hukum","Legal Effectiveness","Legal"],["Implementasi","Implementation","Operations"],["Transisi","Transition","Status"],["Pengecualian","Exception","Risk"],["Eskalasi","Escalation","Governance"],["Komitmen","Commitment","Finance"],["Pelaksanaan","Execution","Transaction"],["Penyelesaian","Closing","Transaction"],["Integrasi","Integration","Transaction"],["Realisasi Nilai","Value Realization","Investment"],["Bukti Tata Kelola","Governance Evidence","Control"],["Jejak Audit","Audit Trail","Assurance"],["Pengendalian","Control","Risk"],["Risiko","Risk","Risk"],["Kepatuhan","Compliance","Governance"],["Kewajiban","Obligation","Legal"],["Ambang Kewenangan","Authority Threshold","Authority"],["Ambang Eskalasi","Escalation Threshold","Escalation"],["Status Sebelumnya","Previous Status","Transition"],["Status Baru","New Status","Transition"],["Pemicu","Trigger","Transition"],["Kondisi","Condition","Transition"],["Bukti Pendukung","Supporting Evidence","Control"],["Masa Berlaku","Validity Period","Governance"],["Tanggal Kedaluwarsa","Expiry Date","Exception"],["Tanggal Peninjauan","Review Date","Governance"],["Perubahan Material","Material Change","Governance"],["Hal yang Dicadangkan","Reserved Matter","Authority"],["Otoritas Korporasi","Corporate Authority","Governance"],["Manajemen Entitas","Entity Management","Entity"],["Standar Grup","Group Standard","Group"],["Kebijakan Grup","Group Policy","Group"]
];

function fgEscape(value) {
 return String(value == null ? "" : value).replace(/[&<>"']/g, function(ch) {
  return {"&":"&amp;","<":"&lt;",">":"&gt;","\"":"&quot;","'":"&#39;"}[ch];
 });
}

function renderStatusGroups(query) {
 const container = document.getElementById("statusCatalog");
 if (!container) return;
 const q = (query || "").trim().toLowerCase();
 let visibleCount = 0;
 const html = STATUS_GROUPS.map(function(group, index) {
  const filtered = group.items.filter(function(row) {
   return !q || row.join(" ").toLowerCase().includes(q) || group.title.toLowerCase().includes(q) || group.en.toLowerCase().includes(q);
  });
  if (!filtered.length) return "";
  visibleCount += filtered.length;
  const rows = filtered.map(function(row) {
   return "<tr><td>"+fgEscape(row[0])+"</td><td>"+fgEscape(row[1])+"</td><td>"+fgEscape(row[2])+"</td></tr>";
  }).join("");
  const isOpen = q ? " open" : (index === 1 ? " open" : "");
  return "<details class='fg-status-group'"+isOpen+"><summary><b>"+fgEscape(group.title)+"</b><small>"+fgEscape(group.en)+" · "+filtered.length+" kode</small></summary><div class='fg-table-wrap'><table><thead><tr><th>Code</th><th>Indonesia</th><th>English</th></tr></thead><tbody>"+rows+"</tbody></table></div></details>";
 }).join("");
 container.innerHTML = html || "<p class='fg-public-note'>Tidak ada kode status yang sesuai dengan pencarian.</p>";
 const count = document.getElementById("statusCount");
 if (count) count.textContent = visibleCount+" kode ditampilkan · "+STATUS_GROUPS.length+" domain";
}

function renderGlossary(query) {
 const tbody = document.getElementById("glossaryRows");
 if (!tbody) return;
 const q = (query || "").trim().toLowerCase();
 const rows = GLOSSARY.filter(function(item) { return !q || item.join(" ").toLowerCase().includes(q); });
 tbody.innerHTML = rows.map(function(item, index) {
  return "<tr><td>"+(GLOSSARY.indexOf(item)+1)+"</td><td>"+fgEscape(item[0])+"</td><td>"+fgEscape(item[1])+"</td><td>"+fgEscape(item[2])+"</td></tr>";
 }).join("") || "<tr><td colspan='4' class='fg-empty-glossary'>Tidak ada istilah yang cocok.</td></tr>";
 const count = document.getElementById("glossaryCount");
 if (count) count.textContent = rows.length+" dari "+GLOSSARY.length+" istilah";
}

document.addEventListener("DOMContentLoaded", function() {
 const statusSearch = document.getElementById("statusSearch");
 const glossarySearch = document.getElementById("glossarySearch");
 renderStatusGroups("");
 renderGlossary("");
 if (statusSearch) statusSearch.addEventListener("input", function() { renderStatusGroups(statusSearch.value); });
 if (glossarySearch) glossarySearch.addEventListener("input", function() { renderGlossary(glossarySearch.value); });
 const printButton = document.getElementById("printPage");
 if (printButton) printButton.addEventListener("click", function() {
  document.querySelectorAll(".fg-status-group").forEach(function(group) { group.dataset.printWasOpen = group.open ? "1" : "0"; group.open = true; });
  window.print();
 });
 window.addEventListener("afterprint", function() {
  document.querySelectorAll(".fg-status-group").forEach(function(group) { group.open = group.dataset.printWasOpen === "1"; delete group.dataset.printWasOpen; });
 });
});
