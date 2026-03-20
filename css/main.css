/* =============================================
   JGA Dashboard · Dark Theme
   Consultor: Fellipi Pereira
============================================= */

@import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;500;600;700;800&family=DM+Mono:wght@300;400;500&display=swap');

:root {
  --bg-base:      #0a0b0e;
  --bg-surface:   #111318;
  --bg-elevated:  #181c24;
  --bg-hover:     #1e2330;

  --border:       rgba(255,255,255,.07);
  --border-mid:   rgba(255,255,255,.12);
  --border-light: rgba(255,255,255,.18);

  --text-primary:   #edeef2;
  --text-secondary: #8b91a8;
  --text-muted:     #4e556b;

  --accent-blue:   #3B8BD4;
  --accent-green:  #1D9E75;
  --accent-amber:  #EF9F27;
  --accent-red:    #E24B4A;
  --accent-purple: #7F77DD;
  --accent-teal:   #5DCAA5;
  --accent-pink:   #D4537E;

  --sidebar-w: 240px;
  --topbar-h:  64px;

  --font-display: 'Syne', sans-serif;
  --font-mono:    'DM Mono', monospace;

  --radius-sm: 6px;
  --radius-md: 10px;
  --radius-lg: 16px;
}

*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

html { font-size: 16px; }

body {
  font-family: var(--font-display);
  background: var(--bg-base);
  color: var(--text-primary);
  display: flex;
  min-height: 100vh;
  overflow-x: hidden;
}

/* ─── Scrollbar ─── */
::-webkit-scrollbar { width: 4px; height: 4px; }
::-webkit-scrollbar-track { background: transparent; }
::-webkit-scrollbar-thumb { background: var(--border-mid); border-radius: 4px; }

/* ─── Sidebar ─── */
.sidebar {
  position: fixed;
  top: 0; left: 0;
  width: var(--sidebar-w);
  height: 100vh;
  background: var(--bg-surface);
  border-right: 1px solid var(--border);
  display: flex;
  flex-direction: column;
  z-index: 100;
  transition: transform .3s cubic-bezier(.4,0,.2,1);
}

.sidebar-header {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 20px 18px 16px;
  border-bottom: 1px solid var(--border);
}

.logo-mark {
  width: 36px; height: 36px;
  background: linear-gradient(135deg, var(--accent-blue), var(--accent-purple));
  border-radius: var(--radius-sm);
  display: flex; align-items: center; justify-content: center;
  font-size: 13px; font-weight: 800;
  letter-spacing: .05em;
  color: #fff;
  flex-shrink: 0;
}

.logo-text { flex: 1; }
.logo-title { display: block; font-size: 13px; font-weight: 700; color: var(--text-primary); line-height: 1.2; }
.logo-sub   { display: block; font-size: 10px; color: var(--text-muted); margin-top: 1px; letter-spacing: .04em; text-transform: uppercase; }

.sidebar-toggle {
  background: none; border: none; cursor: pointer;
  display: flex; flex-direction: column; gap: 4px; padding: 4px;
  display: none;
}
.sidebar-toggle span {
  display: block; width: 18px; height: 1.5px;
  background: var(--text-secondary);
  border-radius: 2px;
  transition: .2s;
}

.sidebar-consultant {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 14px 18px;
  border-bottom: 1px solid var(--border);
}

.consultant-avatar {
  width: 32px; height: 32px;
  background: var(--bg-hover);
  border: 1px solid var(--border-mid);
  border-radius: 50%;
  display: flex; align-items: center; justify-content: center;
  font-size: 11px; font-weight: 700;
  color: var(--accent-teal);
  flex-shrink: 0;
  font-family: var(--font-mono);
}

.consultant-info { display: flex; flex-direction: column; }
.consultant-name { font-size: 12px; font-weight: 600; color: var(--text-primary); }
.consultant-role { font-size: 10px; color: var(--text-muted); margin-top: 1px; }

.sidebar-nav {
  flex: 1;
  padding: 12px 10px;
  overflow-y: auto;
}

.nav-section-label {
  font-size: 9px;
  font-weight: 600;
  letter-spacing: .1em;
  text-transform: uppercase;
  color: var(--text-muted);
  padding: 12px 8px 6px;
}

.nav-item {
  display: flex;
  align-items: center;
  gap: 9px;
  padding: 9px 10px;
  border-radius: var(--radius-sm);
  text-decoration: none;
  font-size: 13px;
  font-weight: 500;
  color: var(--text-secondary);
  transition: all .15s;
  margin-bottom: 1px;
}

.nav-item:hover {
  background: var(--bg-hover);
  color: var(--text-primary);
}

.nav-item.active {
  background: rgba(59,139,212,.12);
  color: var(--accent-blue);
  border: 1px solid rgba(59,139,212,.2);
}

.nav-item svg { flex-shrink: 0; opacity: .8; }

.sidebar-period {
  display: flex;
  flex-direction: column;
  padding: 14px 18px;
  border-top: 1px solid var(--border);
  gap: 2px;
}
.period-label { font-size: 9px; text-transform: uppercase; letter-spacing: .08em; color: var(--text-muted); }
.period-value { font-size: 13px; font-weight: 600; color: var(--accent-amber); font-family: var(--font-mono); }

/* ─── Main content ─── */
.main-content {
  margin-left: var(--sidebar-w);
  flex: 1;
  min-height: 100vh;
  padding: var(--topbar-h) 28px 40px;
  max-width: 1280px;
}

/* ─── Topbar ─── */
.topbar {
  position: fixed;
  top: 0;
  left: var(--sidebar-w);
  right: 0;
  height: var(--topbar-h);
  background: var(--bg-base);
  border-bottom: 1px solid var(--border);
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 28px;
  z-index: 90;
  backdrop-filter: blur(8px);
}

.topbar-left { display: flex; align-items: baseline; gap: 12px; }
.page-title  { font-size: 20px; font-weight: 700; color: var(--text-primary); }
.page-subtitle { font-size: 12px; color: var(--text-muted); font-family: var(--font-mono); }

.topbar-right { display: flex; align-items: center; gap: 8px; }
.status-dot {
  width: 7px; height: 7px;
  background: var(--accent-green);
  border-radius: 50%;
  box-shadow: 0 0 0 3px rgba(29,158,117,.2);
  animation: pulse 2.5s ease-in-out infinite;
}
@keyframes pulse {
  0%,100% { box-shadow: 0 0 0 3px rgba(29,158,117,.2); }
  50%      { box-shadow: 0 0 0 6px rgba(29,158,117,.05); }
}
.status-text { font-size: 12px; color: var(--text-muted); }

/* ─── KPI Grid ─── */
.kpi-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 14px;
  margin: 28px 0 20px;
}

.kpi-card {
  background: var(--bg-surface);
  border: 1px solid var(--border);
  border-radius: var(--radius-lg);
  padding: 20px 22px;
  position: relative;
  overflow: hidden;
  opacity: 0;
  animation: fadeUp .4s forwards;
  transition: border-color .2s, transform .2s;
}
.kpi-card:hover { border-color: var(--border-mid); transform: translateY(-2px); }

.kpi-card::before {
  content: '';
  position: absolute;
  top: 0; left: 0; right: 0;
  height: 1px;
  background: linear-gradient(90deg, transparent, var(--border-mid), transparent);
}

.kpi-primary { border-color: rgba(59,139,212,.2); }
.kpi-success { border-color: rgba(29,158,117,.2); }
.kpi-danger  { border-color: rgba(226,75,74,.2); }

.kpi-icon {
  width: 36px; height: 36px;
  background: var(--bg-hover);
  border: 1px solid var(--border-mid);
  border-radius: var(--radius-sm);
  display: flex; align-items: center; justify-content: center;
  margin-bottom: 14px;
  color: var(--text-secondary);
}
.kpi-icon-success { color: var(--accent-green); border-color: rgba(29,158,117,.25); background: rgba(29,158,117,.08); }
.kpi-icon-warn    { color: var(--accent-amber);  border-color: rgba(239,159,39,.25);  background: rgba(239,159,39,.08); }
.kpi-icon-danger  { color: var(--accent-red);    border-color: rgba(226,75,74,.25);   background: rgba(226,75,74,.08); }

.kpi-label { font-size: 11px; font-weight: 500; color: var(--text-muted); text-transform: uppercase; letter-spacing: .06em; margin-bottom: 6px; }
.kpi-value { font-size: 22px; font-weight: 700; color: var(--text-primary); font-family: var(--font-mono); line-height: 1; margin-bottom: 6px; }
.kpi-sub   { font-size: 11px; color: var(--text-muted); }

.accent-green { color: var(--accent-green) !important; }
.accent-red   { color: var(--accent-red)   !important; }
.accent-amber { color: var(--accent-amber) !important; }
.accent-blue  { color: var(--accent-blue)  !important; }

/* ─── Two-column ─── */
.two-col {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 14px;
  margin-bottom: 14px;
}

/* ─── Card ─── */
.card {
  background: var(--bg-surface);
  border: 1px solid var(--border);
  border-radius: var(--radius-lg);
  padding: 22px 24px;
  opacity: 0;
  animation: fadeUp .4s forwards;
  transition: border-color .2s;
}
.card:hover { border-color: var(--border-mid); }

.card-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 18px;
}

.card-title { font-size: 14px; font-weight: 600; color: var(--text-primary); }
.card-tag   { font-size: 10px; color: var(--text-muted); font-family: var(--font-mono); background: var(--bg-hover); padding: 3px 8px; border-radius: 4px; }
.card-link  { font-size: 11px; color: var(--accent-blue); text-decoration: none; opacity: .8; transition: opacity .2s; }
.card-link:hover { opacity: 1; }

/* ─── Cost breakdown ─── */
.cost-breakdown { display: flex; flex-direction: column; gap: 12px; }

.cost-row {
  display: grid;
  grid-template-columns: 140px 1fr 50px;
  align-items: center;
  gap: 12px;
}

.cost-label { font-size: 12px; color: var(--text-secondary); }
.cost-pct   { font-size: 12px; font-family: var(--font-mono); color: var(--text-secondary); text-align: right; }
.highlight-row .cost-label { color: var(--accent-green); font-weight: 600; }

.cost-bar-wrap { background: var(--bg-hover); border-radius: 3px; height: 5px; overflow: hidden; }
.cost-bar-fill { height: 5px; border-radius: 3px; transition: width .6s cubic-bezier(.4,0,.2,1); }

/* ─── Obra rank list ─── */
.obra-rank-list { display: flex; flex-direction: column; gap: 10px; }

.obra-rank-item {
  display: grid;
  grid-template-columns: 28px 1fr 80px;
  align-items: center;
  gap: 10px;
}

.rank-num { font-family: var(--font-mono); font-size: 11px; color: var(--text-muted); }
.rank-info { display: flex; flex-direction: column; gap: 4px; }
.rank-name { font-size: 12px; color: var(--text-secondary); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.rank-bar-wrap { background: var(--bg-hover); border-radius: 3px; height: 3px; }
.rank-bar { height: 3px; border-radius: 3px; background: linear-gradient(90deg, var(--accent-blue), var(--accent-purple)); transition: width .7s cubic-bezier(.4,0,.2,1); }
.rank-val { font-size: 12px; font-family: var(--font-mono); color: var(--text-primary); text-align: right; }

/* ─── Alert strip ─── */
.alert-strip {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 14px 18px;
  background: rgba(226,75,74,.07);
  border: 1px solid rgba(226,75,74,.2);
  border-radius: var(--radius-md);
  margin-bottom: 14px;
  opacity: 0;
  animation: fadeUp .4s forwards;
}

.alert-icon { color: var(--accent-red); flex-shrink: 0; }
.alert-text { flex: 1; font-size: 13px; color: var(--text-secondary); line-height: 1.5; }
.alert-text strong { color: var(--text-primary); }
.alert-cta { font-size: 12px; color: var(--accent-red); text-decoration: none; white-space: nowrap; font-weight: 600; opacity: .9; transition: opacity .2s; flex-shrink: 0; }
.alert-cta:hover { opacity: 1; }

/* ─── Tables ─── */
.table-wrap { overflow-x: auto; }

table { width: 100%; border-collapse: collapse; font-size: 13px; }
thead th {
  font-size: 10px;
  font-weight: 600;
  letter-spacing: .07em;
  text-transform: uppercase;
  color: var(--text-muted);
  padding: 10px 14px;
  border-bottom: 1px solid var(--border);
  text-align: left;
  white-space: nowrap;
  background: var(--bg-surface);
  position: sticky; top: 0; z-index: 2;
}
tbody td {
  padding: 11px 14px;
  border-bottom: 1px solid var(--border);
  color: var(--text-secondary);
  vertical-align: middle;
}
tbody tr:last-child td { border-bottom: none; }
tbody tr:hover td { background: var(--bg-hover); color: var(--text-primary); }

.td-mono  { font-family: var(--font-mono); font-size: 12px; }
.td-right { text-align: right; }
.td-obra  { font-weight: 600; color: var(--text-primary); }

/* ─── Badge ─── */
.badge {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  font-size: 10px;
  font-weight: 600;
  padding: 3px 8px;
  border-radius: 4px;
  font-family: var(--font-mono);
  letter-spacing: .03em;
}
.badge-success { background: rgba(29,158,117,.12); color: #5DCAA5; border: 1px solid rgba(29,158,117,.2); }
.badge-danger  { background: rgba(226,75,74,.12);  color: #E24B4A; border: 1px solid rgba(226,75,74,.2); }
.badge-warning { background: rgba(239,159,39,.12); color: #EF9F27; border: 1px solid rgba(239,159,39,.2); }
.badge-neutral { background: rgba(255,255,255,.05); color: var(--text-muted); border: 1px solid var(--border); }

/* ─── Section header ─── */
.section-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin: 28px 0 16px;
}
.section-label {
  font-size: 10px;
  font-weight: 600;
  letter-spacing: .1em;
  text-transform: uppercase;
  color: var(--text-muted);
  display: flex;
  align-items: center;
  gap: 8px;
}
.section-label::before {
  content: '';
  display: block;
  width: 3px; height: 12px;
  background: var(--accent-blue);
  border-radius: 2px;
}

/* ─── Charts ─── */
.chart-wrap { position: relative; width: 100%; }

/* ─── Page footer ─── */
.page-footer {
  font-size: 11px;
  color: var(--text-muted);
  font-family: var(--font-mono);
  padding-top: 32px;
  border-top: 1px solid var(--border);
  margin-top: 32px;
  text-align: center;
}

/* ─── Animations ─── */
@keyframes fadeUp {
  from { opacity: 0; transform: translateY(12px); }
  to   { opacity: 1; transform: translateY(0); }
}

/* ─── Responsive ─── */
@media (max-width: 900px) {
  .kpi-grid { grid-template-columns: repeat(2, 1fr); }
  .two-col  { grid-template-columns: 1fr; }
}
@media (max-width: 680px) {
  :root { --sidebar-w: 0px; }
  .sidebar { transform: translateX(-240px); }
  .sidebar.open { transform: translateX(0); --sidebar-w: 240px; }
  .sidebar-toggle { display: flex; }
  .main-content { margin-left: 0; padding: calc(var(--topbar-h) + 8px) 16px 32px; }
  .topbar { left: 0; padding: 0 16px; }
  .kpi-grid { grid-template-columns: 1fr; }
}
