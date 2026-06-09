// =============================================
//  SHARED LAYOUT — sidebar & header injection
// =============================================

const NAV_ITEMS_ADMIN = [
  { icon: '🏠', label: 'Dashboard',        page: 'index.html',               section: '' },
  { icon: '👥', label: 'Data Pegawai',     page: 'pages/data-pegawai.html',  section: '' },
  { icon: '📋', label: 'Absensi',          page: 'pages/absensi.html',       section: '' },
  { icon: '⚙️', label: 'Penggajian',       page: 'pages/penggajian.html',    section: '' },
  { icon: '📄', label: 'Slip Gaji',        page: 'pages/slip-gaji.html',     section: '' },
  { icon: '📊', label: 'Laporan',          page: 'pages/laporan.html',       section: '' },
  { icon: '⚙️', label: 'Pengaturan',       page: 'pages/pengaturan.html',    section: '' },
];

const NAV_ITEMS_DIREKTUR = [
  { icon: '🏠', label: 'Dashboard',             page: 'pages/dashboard-direktur.html',         section: '' },
  { icon: '📋', label: 'Laporan Karyawan',       page: 'pages/laporan-karyawan-direktur.html',  section: '' },
  { icon: '💰', label: 'Data Penggajian',        page: 'pages/penggajian-direktur.html',        section: '' },
  { icon: '⚙️', label: 'Pengaturan Akun',        page: 'pages/pengaturan-akun.html',            section: '' },
];

function renderSidebar(activePageKey = '', basePath = '', role = 'admin') {
  const navItems = role === 'direktur' ? NAV_ITEMS_DIREKTUR : NAV_ITEMS_ADMIN;
  const brandLabel = role === 'direktur' ? 'Direktur' : 'Administrator';
  const items = navItems.map(item => {
    const href = basePath + item.page;
    const active = item.page.includes(activePageKey) ? ' active' : '';
    return `<a href="${href}" class="nav-item${active}" data-page="${item.page}">
              <span class="nav-icon">${item.icon}</span> ${item.label}
            </a>`;
  }).join('');

  return `
    <aside class="sidebar" id="sidebar">
      <div class="sidebar-brand">
        <div class="brand-icon">${role === 'direktur' ? '🏢' : '💼'}</div>
        <div class="brand-text">
          <h2>Sistem Penggajian</h2>
          <span>${brandLabel}</span>
        </div>
      </div>
      <nav class="sidebar-nav">
        ${items}
      </nav>
      <div class="sidebar-footer">
        <a href="${basePath}login.html" class="nav-item" style="color:rgba(255,255,255,.6)">
          <span class="nav-icon">🚪</span> Logout
        </a>
      </div>
    </aside>`;
}

function renderHeader(breadcrumb = 'Dashboard', userName = 'Admin HRD', userRole = 'Administrator') {
  const initials = userName.split(' ').map(w => w[0]).join('').slice(0,2).toUpperCase();
  const now = new Date();
  const dateStr = now.toLocaleDateString('id-ID', { day:'numeric', month:'long', year:'numeric' });
  return `
    <header class="app-header">
      <button class="header-toggle" onclick="document.getElementById('sidebar').classList.toggle('open');document.getElementById('sidebar-overlay').classList.toggle('show')">☰</button>
      <div class="header-breadcrumb">
        <span>Dashboard</span>
        ${breadcrumb !== 'Dashboard' ? ` <span>›</span> <span class="current">${breadcrumb}</span>` : '<span class="current"> Dashboard</span>'}
      </div>
      <div class="header-actions">
        <span class="header-date">📅 ${dateStr}</span>
        <button class="notif-btn" onclick="alert('Tidak ada notifikasi baru')">
          🔔
          <span class="badge" style="position:absolute;top:-2px;right:-2px;width:16px;height:16px;background:#EF4444;border-radius:50%;font-size:9px;color:#fff;display:flex;align-items:center;justify-content:center">3</span>
        </button>
        <div class="user-info">
          <div class="user-avatar">${initials}</div>
          <div class="user-details">
            <div class="user-name">${userName}</div>
            <div class="user-role">${userRole}</div>
          </div>
          <span style="color:#9CA3AF;font-size:10px">▼</span>
        </div>
      </div>
    </header>
    <div id="sidebar-overlay"></div>`;
}
