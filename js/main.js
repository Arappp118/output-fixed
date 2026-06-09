// =============================================
//  SISTEM PENGGAJIAN KARYAWAN - MAIN JS
// =============================================

document.addEventListener('DOMContentLoaded', () => {
  initSidebar();
  initNotifications();
  updateDate();
  drawDashboardChart();
  initSearchFilters();
  initModals();
});

// =============================================
//  SIDEBAR TOGGLE (Mobile)
// =============================================
function initSidebar() {
  const toggle = document.querySelector('.header-toggle');
  const sidebar = document.querySelector('.sidebar');
  const overlay = document.getElementById('sidebar-overlay');

  if (toggle) {
    toggle.addEventListener('click', () => {
      sidebar.classList.toggle('open');
      if (overlay) overlay.classList.toggle('show');
    });
  }
  if (overlay) {
    overlay.addEventListener('click', () => {
      sidebar.classList.remove('open');
      overlay.classList.remove('show');
    });
  }

  // Highlight active nav
  const path = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-item').forEach(item => {
    item.classList.remove('active');
    if (item.dataset.page === path) item.classList.add('active');
  });
}

// =============================================
//  DATE DISPLAY
// =============================================
function updateDate() {
  const el = document.querySelector('.header-date');
  if (!el) return;
  const now = new Date();
  const opts = { day: 'numeric', month: 'long', year: 'numeric' };
  el.textContent = '📅 ' + now.toLocaleDateString('id-ID', opts);
}

// =============================================
//  NOTIFICATIONS DUMMY
// =============================================
function initNotifications() {
  const btn = document.querySelector('.notif-btn');
  if (!btn) return;
  btn.addEventListener('click', () => {
    alert('📢 Tidak ada notifikasi baru');
  });
}

// =============================================
//  DASHBOARD CHART — Pure SVG Line Chart
// =============================================
function drawDashboardChart() {
  const container = document.getElementById('dashboard-chart');
  if (!container) return;

  const data = [
    { label: 'Des', val: 320 },
    { label: 'Jan', val: 380 },
    { label: 'Feb', val: 350 },
    { label: 'Mar', val: 420 },
    { label: 'Apr', val: 400 },
    { label: 'Mei', val: 485 },
  ];

  const W = container.clientWidth || 600;
  const H = 180;
  const padL = 40, padR = 20, padT = 20, padB = 40;
  const chartW = W - padL - padR;
  const chartH = H - padT - padB;
  const maxVal = Math.max(...data.map(d => d.val)) * 1.1;

  const xStep = chartW / (data.length - 1);
  const pts = data.map((d, i) => ({
    x: padL + i * xStep,
    y: padT + chartH - (d.val / maxVal) * chartH,
    label: d.label,
    val: d.val,
  }));

  const polyline = pts.map(p => `${p.x},${p.y}`).join(' ');
  const areaPath = `M${pts[0].x},${padT + chartH} ` +
    pts.map(p => `L${p.x},${p.y}`).join(' ') +
    ` L${pts[pts.length-1].x},${padT + chartH} Z`;

  // Y axis labels
  const yLabels = [0, 150, 300, 450, 600].map(v => {
    const y = padT + chartH - (v / maxVal) * chartH;
    return `<text x="${padL - 6}" y="${y + 4}" text-anchor="end" font-size="10" fill="#9CA3AF">${v}jt</text>
            <line x1="${padL}" y1="${y}" x2="${W - padR}" y2="${y}" stroke="#F3F4F6" stroke-width="1"/>`;
  }).join('');

  // X axis labels
  const xLabels = pts.map(p =>
    `<text x="${p.x}" y="${padT + chartH + 18}" text-anchor="middle" font-size="10" fill="#9CA3AF">${p.label} 2025</text>`
  ).join('');

  // Dots & tooltips
  const dots = pts.map(p =>
    `<circle cx="${p.x}" cy="${p.y}" r="5" fill="white" stroke="#4F46E5" stroke-width="2.5">
       <title>Rp ${p.val}.000.000</title>
     </circle>`
  ).join('');

  container.innerHTML = `
    <svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="areaGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%"   stop-color="#4F46E5" stop-opacity="0.18"/>
          <stop offset="100%" stop-color="#4F46E5" stop-opacity="0"/>
        </linearGradient>
      </defs>
      ${yLabels}
      ${xLabels}
      <path d="${areaPath}" fill="url(#areaGrad)"/>
      <polyline points="${polyline}" fill="none" stroke="#4F46E5" stroke-width="2.5" stroke-linejoin="round"/>
      ${dots}
    </svg>`;
}

// Redraw on resize
window.addEventListener('resize', drawDashboardChart);

// =============================================
//  SEARCH + FILTER TABLE
// =============================================
function initSearchFilters() {
  const searchInput = document.getElementById('table-search');
  if (!searchInput) return;

  searchInput.addEventListener('input', () => {
    const term = searchInput.value.toLowerCase();
    const rows = document.querySelectorAll('tbody .searchable-row');
    let visible = 0;
    rows.forEach(row => {
      const text = row.textContent.toLowerCase();
      const show = text.includes(term);
      row.style.display = show ? '' : 'none';
      if (show) visible++;
    });
    const countEl = document.getElementById('row-count');
    if (countEl) countEl.textContent = `Menampilkan ${visible} data`;
  });
}

// =============================================
//  MODALS
// =============================================
function initModals() {
  // Open
  document.querySelectorAll('[data-modal]').forEach(btn => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.modal;
      const modal = document.getElementById(id);
      if (modal) modal.classList.add('show');
    });
  });
  // Close
  document.querySelectorAll('.modal-close, .modal-backdrop').forEach(el => {
    el.addEventListener('click', () => {
      document.querySelectorAll('.modal').forEach(m => m.classList.remove('show'));
    });
  });
}

function openModal(id) {
  const m = document.getElementById(id);
  if (m) m.classList.add('show');
}
function closeModal(id) {
  const m = document.getElementById(id);
  if (m) m.classList.remove('show');
}

// =============================================
//  PRINT SLIP
// =============================================
function printSlip() {
  const slip = document.getElementById('slip-print-area');
  if (!slip) return;
  const win = window.open('', '_blank');
  win.document.write(`<html><head><title>Slip Gaji</title>
    <style>body{font-family:Inter,sans-serif;padding:32px}table{width:100%;border-collapse:collapse}td{padding:8px 4px;border-bottom:1px solid #eee}h2{color:#4F46E5}.total-row td{font-weight:700;font-size:16px;border-top:2px solid #4F46E5;color:#4F46E5}</style>
    </head><body>${slip.innerHTML}</body></html>`);
  win.document.close();
  win.print();
}

// =============================================
//  FORMAT RUPIAH
// =============================================
function formatRupiah(val) {
  return 'Rp ' + Number(val).toLocaleString('id-ID');
}

// =============================================
//  CONFIRM DELETE
// =============================================
function confirmDelete(name) {
  return confirm(`Apakah Anda yakin ingin menghapus data "${name}"?`);
}

// =============================================
//  PAGINATION DUMMY
// =============================================
function goToPage(n) {
  document.querySelectorAll('.page-btn').forEach(b => b.classList.remove('active'));
  const target = document.querySelector(`.page-btn[data-page="${n}"]`);
  if (target) target.classList.add('active');
}
