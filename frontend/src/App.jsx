import { useState, useEffect, Fragment } from "react";
import LabMap, { PC_NAMES } from './LabMap.jsx';
import ChemistryMap from './ChemistryMap.jsx';
import PhysicsMap from './PhysicsMap.jsx';


const CSS = `
  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  :root {
    --bg:        #fafafa;
    --surface:   #ffffff;
    --surface2:  #f4f4f5;
    --border:    #e4e4e7;
    --border2:   #d1d1d6;
    --text:      #09090b;
    --text2:     #3f3f46;
    --muted:     #71717a;
    --accent:    #7c3aed;
    --accent2:   #6d28d9;
    --accent-bg: #f5f3ff;
    --green:     #16a34a;
    --green-bg:  #f0fdf4;
    --red:       #dc2626;
    --red-bg:    #fef2f2;
    --yellow:    #d97706;
    --yellow-bg: #fffbeb;
    --blue:      #2563eb;
    --blue-bg:   #eff6ff;
    --font: -apple-system, BlinkMacSystemFont, 'Segoe UI', system-ui, sans-serif;
    --mono: 'SF Mono', 'Cascadia Code', 'Fira Code', Consolas, monospace;
    --shadow: 0 1px 3px rgba(0,0,0,.06), 0 1px 2px rgba(0,0,0,.04);
    --shadow-md: 0 4px 6px -1px rgba(0,0,0,.07), 0 2px 4px -1px rgba(0,0,0,.04);
    --shadow-lg: 0 10px 15px -3px rgba(0,0,0,.08), 0 4px 6px -2px rgba(0,0,0,.04);
  }

  body { background: var(--bg); color: var(--text); font-family: var(--font); font-size: 14px; line-height: 1.5; -webkit-font-smoothing: antialiased; }

  ::-webkit-scrollbar { width: 5px; height: 5px; }
  ::-webkit-scrollbar-track { background: transparent; }
  ::-webkit-scrollbar-thumb { background: var(--border2); border-radius: 99px; }

  /* â”€â”€ LOGIN â”€â”€ */
  .login-wrap {
    min-height: 100vh;
    display: grid;
    grid-template-columns: 1fr 1fr;
    background: var(--bg);
  }
  .login-left {
    background: linear-gradient(160deg, #0D1B5E 0%, #1a3a8f 50%, #0D1B5E 100%);
    display: flex; flex-direction: column;
    justify-content: space-between;
    padding: 48px;
    position: relative;
    overflow: hidden;
  }
  .login-left::before {
    content: '';
    position: absolute; inset: 0;
    background: url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.05'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E");
  }
  .login-left-brand { position: relative; z-index: 1; }
  .login-left-logo { font-size: 22px; font-weight: 800; color: #fff; letter-spacing: -.5px; }
  .login-left-logo span { opacity: .7; }
  .login-left-content { position: relative; z-index: 1; }
  .login-left-title { font-size: 36px; font-weight: 700; color: #fff; line-height: 1.15; letter-spacing: -.5px; margin-bottom: 16px; }
  .login-left-sub { font-size: 15px; color: rgba(255,255,255,.7); line-height: 1.6; }
  .login-left-features { display: flex; flex-direction: column; gap: 12px; margin-top: 32px; }
  .login-feature { display: flex; align-items: center; gap: 10px; color: rgba(255,255,255,.9); font-size: 13px; }
  .login-feature-dot { width: 6px; height: 6px; background: rgba(255,255,255,.6); border-radius: 50%; flex-shrink: 0; }

  .login-right {
    display: flex; align-items: center; justify-content: center;
    padding: 48px;
  }
  .login-card {
    width: 100%; max-width: 380px;
    animation: fadeUp .4s ease;
  }
  .login-badge {
    display: inline-flex; align-items: center; gap: 6px;
    background: var(--accent-bg); color: var(--accent);
    padding: 4px 10px; border-radius: 99px;
    font-size: 11px; font-weight: 600; letter-spacing: .04em;
    text-transform: uppercase; margin-bottom: 24px;
  }
  .login-badge-dot { width: 5px; height: 5px; background: var(--accent); border-radius: 50%; }
  .login-heading { font-size: 26px; font-weight: 700; letter-spacing: -.4px; color: var(--text); margin-bottom: 6px; }
  .login-sub { font-size: 14px; color: var(--muted); margin-bottom: 28px; }

  .role-toggle { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; margin-bottom: 20px; }
  .role-btn {
    padding: 9px; background: var(--surface2); color: var(--muted);
    font-size: 13px; font-weight: 500; border: 1.5px solid transparent;
    border-radius: 8px; cursor: pointer; transition: all .15s;
  }
  .role-btn:hover { background: var(--border); color: var(--text2); }
  .role-btn.active { background: var(--accent-bg); color: var(--accent); border-color: var(--accent); font-weight: 600; }

  .field { display: flex; flex-direction: column; gap: 5px; margin-bottom: 14px; }
  .field label { font-size: 12px; font-weight: 500; color: var(--text2); letter-spacing: .01em; }
  .field input, .field select, .field textarea {
    background: var(--surface);
    border: 1.5px solid var(--border);
    color: var(--text);
    font-family: var(--font);
    font-size: 13px;
    padding: 9px 12px;
    border-radius: 8px;
    outline: none;
    transition: border-color .15s, box-shadow .15s;
    width: 100%;
  }
  .field input:focus, .field select:focus, .field textarea:focus {
    border-color: var(--accent);
    box-shadow: 0 0 0 3px rgba(124,58,237,.1);
  }
  .field textarea { resize: vertical; min-height: 88px; }

  .btn {
    display: inline-flex; align-items: center; justify-content: center; gap: 7px;
    padding: 9px 16px; font-family: var(--font);
    font-size: 13px; font-weight: 600;
    border-radius: 8px; cursor: pointer; border: none;
    transition: all .15s; letter-spacing: .01em;
  }
  .btn-primary { background: var(--accent); color: #fff; box-shadow: 0 1px 2px rgba(124,58,237,.3); }
  .btn-primary:hover { background: var(--accent2); box-shadow: 0 4px 12px rgba(124,58,237,.35); transform: translateY(-1px); }
  .btn-primary:disabled { opacity: .6; cursor: not-allowed; transform: none; }
  .btn-ghost { background: transparent; border: 1.5px solid var(--border); color: var(--text2); }
  .btn-ghost:hover { border-color: var(--border2); background: var(--surface2); }
  .btn-danger { background: transparent; border: 1.5px solid var(--red); color: var(--red); }
  .btn-danger:hover { background: var(--red-bg); }
  .btn-sm { padding: 6px 12px; font-size: 12px; border-radius: 6px; }
  .btn-full { width: 100%; }

  .divider { display: flex; align-items: center; gap: 12px; margin: 20px 0; color: var(--muted); font-size: 12px; }
  .divider::before, .divider::after { content: ''; flex: 1; height: 1px; background: var(--border); }

  .switch-link { text-align: center; font-size: 13px; color: var(--muted); margin-top: 16px; }
  .switch-link span { color: var(--accent); cursor: pointer; font-weight: 500; }
  .switch-link span:hover { text-decoration: underline; }

  /* â”€â”€ SHELL â”€â”€ */
  .shell { display: flex; min-height: 100vh; background: var(--bg); }

  .sidebar {
    width: 232px; flex-shrink: 0;
    background: var(--surface);
    border-right: 1px solid var(--border);
    display: flex; flex-direction: column;
    position: fixed; top: 0; left: 0; bottom: 0;
    z-index: 50;
  }
  .sidebar-logo {
    padding: 20px 16px 16px;
    border-bottom: 1px solid var(--border);
    display: flex; align-items: center; gap: 10px;
  }
  .logo-icon {
    width: 30px; height: 30px;
    background: linear-gradient(135deg, var(--accent), #4f46e5);
    border-radius: 8px;
    display: grid; place-items: center;
    font-size: 14px; font-weight: 800; color: #fff;
    flex-shrink: 0;
  }
  .logo-text { font-size: 15px; font-weight: 700; color: var(--text); letter-spacing: -.3px; }
  .logo-version { font-size: 10px; font-family: var(--mono); color: var(--muted); background: var(--surface2); padding: 1px 5px; border-radius: 4px; }

  .sidebar-section { padding: 8px 8px 0; }
  .sidebar-section-label { font-size: 10px; font-weight: 600; letter-spacing: .08em; text-transform: uppercase; color: var(--muted); padding: 4px 8px 6px; }
  .nav-item {
    display: flex; align-items: center; gap: 9px;
    padding: 7px 10px; border-radius: 7px; cursor: pointer;
    font-size: 13px; font-weight: 500; color: var(--muted);
    transition: all .12s; margin-bottom: 1px;
  }
  .nav-item:hover { background: var(--surface2); color: var(--text); }
  .nav-item.active { background: var(--accent-bg); color: var(--accent); font-weight: 600; }
  .nav-icon { font-size: 14px; width: 16px; text-align: center; flex-shrink: 0; }
  .nav-badge { margin-left: auto; background: var(--red-bg); color: var(--red); font-size: 10px; font-weight: 700; padding: 1px 6px; border-radius: 99px; font-family: var(--mono); }

  .sidebar-footer {
    margin-top: auto;
    padding: 12px 8px;
    border-top: 1px solid var(--border);
  }
  .user-chip {
    display: flex; align-items: center; gap: 10px;
    padding: 8px 10px; border-radius: 8px;
    cursor: pointer; transition: background .12s;
  }
  .user-chip:hover { background: var(--surface2); }
  .user-avatar {
    width: 30px; height: 30px;
    background: linear-gradient(135deg, var(--accent), #4f46e5);
    color: #fff; font-size: 11px; font-weight: 700;
    display: grid; place-items: center;
    border-radius: 8px; flex-shrink: 0;
  }
  .user-name { font-size: 13px; font-weight: 600; color: var(--text); line-height: 1.3; }
  .user-role { font-size: 11px; color: var(--muted); }
  .user-meta { font-size: 10px; color: var(--muted); font-family: var(--mono); margin-top: 1px; }

  /* â”€â”€ MAIN â”€â”€ */
  .main { flex: 1; margin-left: 232px; min-height: 100vh; display: flex; flex-direction: column; overflow-x: hidden; max-width: calc(100% - 232px); }

  .topbar {
    display: flex; align-items: center; justify-content: space-between;
    padding: 0 28px; height: 56px;
    background: rgba(250,250,250,.85);
    border-bottom: 1px solid var(--border);
    backdrop-filter: blur(12px);
    position: sticky; top: 0; z-index: 40;
  }
  .topbar-left { display: flex; align-items: center; gap: 8px; }
  .topbar-crumb { font-size: 13px; color: var(--muted); }
  .topbar-crumb-sep { color: var(--border2); }
  .topbar-title { font-size: 13px; font-weight: 600; color: var(--text); }
  .topbar-right { display: flex; align-items: center; gap: 8px; }

  .content { padding: 28px; flex: 1; box-sizing: border-box; overflow-x: hidden; max-width: 100%; }

  /* â”€â”€ PAGE HEADER â”€â”€ */
  .page-header { margin-bottom: 24px; }
  .page-title { font-size: 20px; font-weight: 700; color: var(--text); letter-spacing: -.3px; }
  .page-sub { font-size: 13px; color: var(--muted); margin-top: 3px; }

  /* â”€â”€ STATS â”€â”€ */
  .stats-row { display: grid; grid-template-columns: repeat(4, 1fr); gap: 14px; margin-bottom: 28px; }
  .stat-card {
    background: var(--surface); border: 1px solid var(--border);
    border-radius: 10px; padding: 18px 20px;
    box-shadow: var(--shadow);
    animation: fadeUp .3s ease both;
    position: relative; overflow: hidden;
  }
  .stat-card::before { content: ''; position: absolute; top: 0; left: 0; right: 0; height: 2px; }
  .stat-card.c-blue::before { background: var(--blue); }
  .stat-card.c-red::before { background: var(--red); }
  .stat-card.c-yellow::before { background: var(--yellow); }
  .stat-card.c-green::before { background: var(--green); }
  .stat-card:nth-child(2) { animation-delay: .05s; }
  .stat-card:nth-child(3) { animation-delay: .1s; }
  .stat-card:nth-child(4) { animation-delay: .15s; }
  .stat-label { font-size: 11px; font-weight: 600; letter-spacing: .06em; text-transform: uppercase; color: var(--muted); margin-bottom: 10px; }
  .stat-value { font-size: 30px; font-weight: 800; color: var(--text); letter-spacing: -.5px; line-height: 1; }
  .stat-value.c-blue { color: var(--blue); }
  .stat-value.c-red { color: var(--red); }
  .stat-value.c-yellow { color: var(--yellow); }
  .stat-value.c-green { color: var(--green); }
  .stat-trend { font-size: 11px; color: var(--muted); margin-top: 6px; font-family: var(--mono); }

  /* â”€â”€ SECTION â”€â”€ */
  .section-header { display: flex; align-items: center; justify-content: space-between; margin-bottom: 14px; }
  .section-title { font-size: 14px; font-weight: 600; color: var(--text); }
  .section-count { font-size: 12px; color: var(--muted); font-family: var(--mono); background: var(--surface2); padding: 1px 7px; border-radius: 99px; margin-left: 7px; }

  /* â”€â”€ TABLE â”€â”€ */
  .table-wrap {
    background: var(--surface); border: 1px solid var(--border);
    border-radius: 10px; overflow-x: auto; overflow-y: visible;
    box-shadow: var(--shadow); max-width: 100%; width: 100%;
  }
  .table-wrap table {
    min-width: 100%;
  }
  table { width: 100%; border-collapse: collapse; }
  thead tr { border-bottom: 1px solid var(--border); background: var(--surface2); }
  th { font-size: 11px; font-weight: 600; letter-spacing: .05em; text-transform: uppercase; color: var(--muted); padding: 10px 16px; text-align: left; }
  td { padding: 12px 16px; font-size: 13px; border-bottom: 1px solid var(--border); color: var(--text2); }
  tr:last-child td { border-bottom: none; }
  tbody tr:hover td { background: var(--surface2); }
  .td-title { font-weight: 500; color: var(--text); }

  /* â”€â”€ BADGES â”€â”€ */
  .badge {
    display: inline-flex; align-items: center; gap: 5px;
    padding: 2px 8px; border-radius: 99px;
    font-size: 11px; font-weight: 600; letter-spacing: .02em;
  }
  .badge-dot { width: 5px; height: 5px; border-radius: 50%; flex-shrink: 0; }
  .badge.open    { background: var(--blue-bg);   color: var(--blue); }
  .badge.in_progress { background: var(--yellow-bg); color: var(--yellow); }
  .badge.resolved { background: var(--green-bg);  color: var(--green); }
  .badge.good    { background: var(--green-bg);  color: var(--green); }
  .badge.damaged { background: var(--red-bg);    color: var(--red); }
  .badge.needs_repair { background: var(--yellow-bg); color: var(--yellow); }
  .badge.high    { background: var(--red-bg);    color: var(--red); }
  .badge.medium  { background: var(--yellow-bg); color: var(--yellow); }
  .badge.low     { background: var(--surface2);  color: var(--muted); }
  .dot-open        { background: var(--blue); }
  .dot-in_progress { background: var(--yellow); }
  .dot-resolved    { background: var(--green); }

  /* â”€â”€ FILTER â”€â”€ */
  .filter-row { display: flex; gap: 6px; margin-bottom: 16px; flex-wrap: wrap; }
  .filter-chip {
    padding: 5px 12px; font-size: 12px; font-weight: 500;
    border: 1.5px solid var(--border); background: var(--surface);
    color: var(--muted); cursor: pointer; transition: all .12s;
    border-radius: 99px;
  }
  .filter-chip:hover { border-color: var(--border2); color: var(--text); }
  .filter-chip.active { background: var(--accent-bg); border-color: var(--accent); color: var(--accent); font-weight: 600; }

  /* â”€â”€ FORM â”€â”€ */
  .form-card {
    background: var(--surface); border: 1px solid var(--border);
    border-radius: 12px; padding: 24px;
    box-shadow: var(--shadow); margin-bottom: 24px;
    animation: fadeUp .3s ease;
  }
  .form-card-title { font-size: 15px; font-weight: 600; color: var(--text); margin-bottom: 4px; }
  .form-card-sub { font-size: 12px; color: var(--muted); margin-bottom: 20px; }
  .form-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; }
  .form-grid .span2 { grid-column: span 2; }

  /* â”€â”€ MODAL â”€â”€ */
  .overlay { position: fixed; inset: 0; background: rgba(0,0,0,.3); display: grid; place-items: center; z-index: 100; backdrop-filter: blur(4px); animation: fadeIn .15s ease; }
  .modal {
    width: 500px; background: var(--surface);
    border: 1px solid var(--border); border-radius: 14px;
    padding: 28px; box-shadow: var(--shadow-lg);
    animation: fadeUp .2s ease;
  }
  .modal-title { font-size: 16px; font-weight: 700; color: var(--text); margin-bottom: 4px; }
  .modal-sub { font-size: 13px; color: var(--muted); margin-bottom: 24px; }
  .modal-actions { display: flex; gap: 8px; margin-top: 20px; justify-content: flex-end; }

  /* â”€â”€ EMPTY â”€â”€ */
  .empty { padding: 56px; text-align: center; }
  .empty-icon { font-size: 28px; margin-bottom: 10px; opacity: .35; }
  .empty-text { font-size: 13px; color: var(--muted); }

  /* â”€â”€ TIMELINE (overview) â”€â”€ */
  .issue-list { display: flex; flex-direction: column; }
  .issue-row {
    display: flex; align-items: center; gap: 14px;
    padding: 12px 16px; border-bottom: 1px solid var(--border);
    transition: background .12s;
  }
  .issue-row:last-child { border-bottom: none; }
  .issue-row:hover { background: var(--surface2); }
  .issue-num { font-size: 11px; font-family: var(--mono); color: var(--muted); width: 22px; flex-shrink: 0; }
  .issue-info { flex: 1; min-width: 0; }
  .issue-title { font-size: 13px; font-weight: 500; color: var(--text); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  .issue-meta { font-size: 11px; color: var(--muted); margin-top: 2px; }

  /* â”€â”€ SELECT â”€â”€ */
  select.inline-select {
    background: var(--surface); border: 1.5px solid var(--border);
    color: var(--text); font-family: var(--font); font-size: 12px;
    padding: 4px 8px; border-radius: 6px; outline: none; cursor: pointer;
    transition: border-color .12s;
  }
  select.inline-select:focus { border-color: var(--accent); }

  /* â”€â”€ TWO COL â”€â”€ */
  .two-col { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; }

  /* â”€â”€ ANIMATIONS â”€â”€ */
  @keyframes fadeUp { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }
  @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }

  .issues-table {
    width: 100%;
    overflow-x: auto;
    display: block;
  }

  .issues-table table {
    min-width: 900px;
    width: 100%;
  }

  @media (max-width: 1024px) {
    .stats-row { grid-template-columns: 1fr 1fr; }
    .two-col { grid-template-columns: 1fr; }
    .login-wrap { grid-template-columns: 1fr; }
    .login-left { display: none; }
  }
  @media (max-width: 768px) {
    .sidebar {
      position: fixed;
      left: -240px;
      transition: left 0.3s ease;
      z-index: 100;
    }
    .sidebar.open {
      left: 0;
    }
    .main {
      margin-left: 0 !important;
      padding: 16px !important;
    }
    .login-wrap {
      flex-direction: column !important;
    }
    .login-left {
      display: none !important;
    }
    .stats-row {
      flex-wrap: wrap !important;
      gap: 12px !important;
    }
    .stat-card {
      flex: 1 1 calc(50% - 12px) !important;
      min-width: 120px !important;
    }
    .menu-toggle { display: block !important; }
  }

  input, textarea, select { caret-color: transparent; }
  input:focus, textarea:focus { caret-color: auto; }
`;

const API = import.meta.env.VITE_API_URL || "http://localhost:3000";

const authFetch = (url, options = {}) => {
  const token = localStorage.getItem('token');
  return fetch(url, {
    ...options,
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}`, ...options.headers },
  });
};

const INITIAL_ISSUES = [
  { id: 1, title: 'Oscilloscope display flickering', equipment: 'instrument', student: { name: 'Riya Mehta' }, status: 'open', priority: 'high', date: 'Apr 08', labRoom: 'Room 101', desc: 'The oscilloscope on Bench 4 (Model: DS1054Z, Serial: OSC-004) has had a flickering display since Apr 06 - 2 days now. Readings are unreliable. Tried restarting, problem persists. Affects all 3 students sharing the bench.' },
  { id: 2, title: 'PC-12 keyboard not responding', equipment: 'computer', student: { name: 'Aarav Singh' }, status: 'in_progress', priority: 'medium', date: 'Apr 07', labRoom: 'Room 203', desc: 'PC-12 keyboard completely unresponsive after restart on Apr 07 - 1 day ago. Mouse works fine. Tried different USB ports, same issue. Asset tag: PC-203-12. Blocking lab work for 2 students.' },
  { id: 3, title: 'Hydrochloric acid bottle cracked', equipment: 'chemical', student: { name: 'Priya Nair' }, status: 'resolved', priority: 'high', date: 'Apr 06', labRoom: 'Room 105', desc: 'Bottle #HCl-07 (1L, 37% concentration) had a hairline crack near the base noticed on Apr 06. Bottle was isolated and replaced with stock #HCl-09. No spillage occurred. Resolved same day.' },
  { id: 4, title: 'Multimeter #7 wrong readings', equipment: 'instrument', student: { name: 'Dev Patel' }, status: 'open', priority: 'medium', date: 'Apr 05', labRoom: 'Room 101', desc: 'Multimeter #7 (Model: Fluke 107, Asset: MM-101-07) giving inconsistent voltage readings since Apr 05 - 3 days now. Shows fluctuating values even on stable DC source. Needs calibration or replacement.' },
  { id: 5, title: 'PC-03 very slow to boot', equipment: 'computer', student: { name: 'Ananya Bose' }, status: 'open', priority: 'low', date: 'Apr 04', labRoom: 'Room 203', desc: 'PC-03 (Asset: PC-203-03, Windows 10) takes 8 to 10 minutes to boot since Apr 04 - 4 days now. Suspected HDD failure. Affects productivity during timed lab sessions.' },
];

const INITIAL_INVENTORY = [
  { id: 1, name: "Desktop PC (Lab A)", category: "computer", qty: 24, condition: "good", location: "Room 203" },
  { id: 2, name: "Oscilloscopes", category: "instrument", qty: 10, condition: "needs_repair", location: "Room 101" },
  { id: 3, name: "Multimeters", category: "instrument", qty: 18, condition: "good", location: "Room 101" },
  { id: 4, name: "Hydrochloric Acid (1L)", category: "chemical", qty: 5, condition: "good", location: "Room 105" },
  { id: 5, name: "Sodium Hydroxide (500g)", category: "chemical", qty: 8, condition: "good", location: "Room 105" },
  { id: 6, name: "Function Generator", category: "instrument", qty: 6, condition: "damaged", location: "Room 102" },
];

const SkeletonRow = () => (
  <div style={{ display: 'flex', gap: '16px', padding: '16px', borderBottom: '1px solid #f0f0f0', alignItems: 'center' }}>
    {[200, 100, 120, 80, 60, 80].map((w, i) => (
      <div key={i} style={{ height: '14px', width: `${w}px`, background: 'linear-gradient(90deg, #f0f0f0 25%, #e0e0e0 50%, #f0f0f0 75%)', backgroundSize: '200% 100%', borderRadius: '4px', animation: 'shimmer 1.5s infinite' }} />
    ))}
  </div>
);

const Badge = ({ value }) => {
  const cls = value.replace(" ", "_");
  const labels = { in_progress: "In Progress", needs_repair: "Needs Repair" };
  return (
    <span className={`badge ${cls}`}>
      {["open", "in_progress", "resolved"].includes(cls) && <span className={`badge-dot dot-${cls}`} />}
      {labels[cls] || value.replace("_", " ")}
    </span>
  );
};
// â”€â”€â”€ LOGIN â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
function Login({ onLogin, showToast }) {
  const [role, setRole] = useState("student");
  const [isRegister, setIsRegister] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [pass, setPass] = useState("");
  const [rollNo, setRollNo] = useState("");
  const [branch, setBranch] = useState("");
  const [division, setDivision] = useState("");
  const [loading, setLoading] = useState(false);

  const handle = async () => {
    if (!email || !pass) return showToast("Email and password are required.", "error");
    if (isRegister && !name) return showToast("Name is required.", "error");
    setLoading(true);
    try {
      const url = isRegister ? `${API}/api/auth/register` : `${API}/api/auth/login`;
      const body = isRegister
        ? { name, email, password: pass, role, rollNo, branch, division }
        : { email, password: pass };
      const res = await fetch(url, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
      const data = await res.json();
      if (!res.ok) return showToast(data.message, "error");
      if (isRegister) {
        showToast("Registered! Please sign in.", "success");
        setIsRegister(false);
        setName(""); setPass(""); setRollNo(""); setBranch(""); setDivision("");
        return;
      }
      localStorage.setItem("token", data.token);
      onLogin(data.user);
    } catch { showToast("Cannot connect to server. Make sure backend is running on port 3000.", "error"); }
    finally { setLoading(false); }
  };

  return (
    <div className="login-wrap">
      <div className="login-left">
        <div className="login-left-brand">
          <div className="login-left-logo">Lab<span>OS</span></div>
        </div>
        <div className="login-left-content">
          <div className="login-left-title">Manage your lab smarter, faster.</div>
          <div className="login-left-sub">A unified platform for issue tracking, inventory management, and lab operations.</div>
          <div className="login-left-features">
            {["Report equipment issues instantly", "Track status in real time", "Manage lab inventory", "Role-based access control"].map(f => (
              <div className="login-feature" key={f}><div className="login-feature-dot" />{f}</div>
            ))}
          </div>
        </div>
        <div style={{ color: "rgba(255,255,255,.4)", fontSize: 12 }}>AISSMS Institute of Information Technology, Pune — 2026</div>
      </div>

      <div className="login-right">
        <div className="login-card">
          <div className="login-badge"><div className="login-badge-dot" />LabOS</div>
          <div className="login-heading">{isRegister ? "Create an account" : "Welcome back"}</div>
          <div className="login-sub">{isRegister ? "Fill in your details to get started" : "Sign in to your LabOS account"}</div>

          <div className="role-toggle">
            <button className={`role-btn ${role === "student" ? "active" : ""}`} onClick={() => setRole("student")}>Student</button>
            <button className={`role-btn ${role === "authority" ? "active" : ""}`} onClick={() => setRole("authority")}>Authority</button>
          </div>

          {isRegister && <div className="field"><label>Full Name</label><input value={name} onChange={e => setName(e.target.value)} placeholder="Your full name" /></div>}
          {isRegister && role === "student" && (
            <div className="form-grid">
              <div className="field"><label>Roll No</label><input value={rollNo} onChange={e => setRollNo(e.target.value)} placeholder="2023IT101" /></div>
              <div className="field"><label>Branch</label><input value={branch} onChange={e => setBranch(e.target.value)} placeholder="IT, CS, EC..." /></div>
              <div className="field span2"><label>Division</label><input value={division} onChange={e => setDivision(e.target.value)} placeholder="A, B, C..." /></div>
            </div>
          )}

          <div className="field"><label>Email address</label><input value={email} onChange={e => setEmail(e.target.value)} placeholder="you@college.edu" /></div>
          <div className="field" style={{ marginBottom: 20 }}>
            <label>Password</label>
            <input type="password" value={pass} onChange={e => setPass(e.target.value)} placeholder="Enter your password" onKeyDown={e => e.key === "Enter" && handle()} />
          </div>

          <button className="btn btn-primary btn-full" onClick={handle} disabled={loading}>
            {loading ? "Please wait..." : isRegister ? "Create Account" : "Sign in"}
          </button>

          <div className="switch-link">
            {isRegister ? "Already have an account? " : "Don't have an account? "}
            <span onClick={() => setIsRegister(!isRegister)}>{isRegister ? "Sign in" : "Register"}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

// â”€â”€â”€ SHELL â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
function Shell({ user, onLogout, children, page, setPage, issueCount, onEditProfile }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const isAuth = user.role === "authority";
  const nav = isAuth
    ? [
      { id: "overview", icon: "□", label: "Overview" },
      { id: "issues", icon: "○", label: "Issues", badge: issueCount > 0 ? issueCount : null },
      { id: "inventory", icon: "○", label: "Inventory" },
    ]
    : [
      { id: "report", icon: "→", label: "Report Issue" },
      { id: "myissues", icon: "○", label: "View Reported Issues" },
    ];

  const initials = user.name ? user.name.split(" ").map(n => n[0]).join("").toUpperCase().slice(0, 2) : "?";
  const pageTitles = { overview: "Overview", issues: "Issues", inventory: "Inventory", report: "Report Issue", myissues: "My Issues" };

  return (
    <div className="shell">
      <aside className={sidebarOpen ? 'sidebar open' : 'sidebar'}>
        <div className="sidebar-logo">
          <div className="logo-icon">L</div>
          <div>
            <div className="logo-text">LabOS</div>
          </div>
        </div>

        <div className="sidebar-section">
          <div className="sidebar-section-label">Menu</div>
          {nav.map(n => (
            <div key={n.id} className={`nav-item ${page === n.id ? "active" : ""}`} onClick={() => setPage(n.id)}>
              <span className="nav-icon">{n.icon}</span>
              {n.label}
              {n.badge && <span className="nav-badge">{n.badge}</span>}
            </div>
          ))}
        </div>

        <div className="sidebar-footer">
          <div className="user-chip">
            <div className="user-avatar">{initials}</div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div className="user-name" style={{ whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{user.name}</div>
              <div className="user-role">{user.role}</div>
              {user.rollNo && <div className="user-meta">{user.rollNo} / {user.branch} / {user.division}</div>}
            </div>
          </div>
          {onEditProfile && (
            <button onClick={onEditProfile} style={{ color: '#7C3AED', background: 'none', border: '1px solid #7C3AED', borderRadius: '4px', padding: '6px 14px', cursor: 'pointer', marginTop: '8px', width: '100%' }}>
              Edit Profile
            </button>
          )}
          <button className="btn btn-ghost btn-sm btn-full" style={{ marginTop: 6 }} onClick={onLogout}>Sign out</button>
        </div>
      </aside>

      <div className="main">
        <button
          className="menu-toggle"
          onClick={() => setSidebarOpen(prev => !prev)}
          style={{ display: 'none', position: 'fixed', top: '16px', left: '16px', zIndex: 200, background: '#7C3AED', color: 'white', border: 'none', borderRadius: '4px', padding: '8px 12px', cursor: 'pointer', fontSize: '18px' }}
        >
          ☰
        </button>
        <div className="topbar">
          <div className="topbar-left">
            <span className="topbar-crumb">LabOS</span>
            <span className="topbar-crumb-sep"> / </span>
            <span className="topbar-title">{pageTitles[page]}</span>
          </div>
          <div className="topbar-right">
            <div style={{ fontSize: 12, color: "var(--muted)", fontFamily: "var(--mono)" }}>
              {new Date().toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}
            </div>
          </div>
        </div>
        {children}
      </div>
    </div>
  );
}

// â”€â”€â”€ STUDENT â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
function StudentDashboard({ user, setUser, issues, onSubmit, showToast }) {
  const [page, setPage] = useState("report");
  const [selectedPC, setSelectedPC] = useState(null);
  const [selectedLab, setSelectedLab] = useState('');
  const [selectedInstrument, setSelectedInstrument] = useState('');
  const [selectedLabItem, setSelectedLabItem] = useState('');
  const [form, setForm] = useState({ title: '', equipment: 'computer', priority: 'medium', desc: '', labRoom: '', image: null, component: '' });
  const [preview, setPreview] = useState(null);
  const [submitted, setSubmitted] = useState(false);
  const [myIssues, setMyIssues] = useState([]);
  const [loadingIssues, setLoadingIssues] = useState(false);
  const [editingIssue, setEditingIssue] = useState(null);
  const [showEditProfile, setShowEditProfile] = useState(false);
  const [editName, setEditName] = useState(user?.name || '');
  const [editBranch, setEditBranch] = useState(user?.branch || '');
  const [editDivision, setEditDivision] = useState(user?.division || '');
  const [editImage, setEditImage] = useState(null);

  const handleEditProfile = async () => {
    const res = await authFetch(`${API}/api/auth/profile`, {
      method: 'PUT',
      body: JSON.stringify({ name: editName, branch: editBranch, division: editDivision })
    });
    const data = await res.json();
    if (data.user) {
      setUser(data.user);
      localStorage.setItem('user', JSON.stringify(data.user));
      setShowEditProfile(false);
    }
  };

  const fetchMyIssues = async () => {
    setLoadingIssues(true);
    try {
      const token = localStorage.getItem('token');
      const res = await fetch(`${API}/api/issues/mine`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      if (res.ok) {
        const data = await res.json();
        setMyIssues(data.map(i => ({
          id: i.id,
          title: i.title,
          desc: i.description,
          equipment: i.equipment,
          priority: i.priority,
          status: i.status,
          labRoom: i.labRoom || '',
          component: i.component || '',
          imageUrl: i.imageUrl || null,
          date: new Date(i.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' }),
          student: { name: user.name },
        })));
      }
    } catch { console.log('Could not fetch issues'); }
    finally { setLoadingIssues(false); }
  };

  useEffect(() => {
    fetchMyIssues();
  }, []);

  const handleImage = (e) => {
    const file = e.target.files[0];
    if (file) {
      setForm({ ...form, image: file });
      setPreview(URL.createObjectURL(file));
    }
  };

  const handleSelectPC = (pc) => {
    setSelectedPC(pc);
    if (pc) {
      setForm(prev => ({ ...prev, title: pc, equipment: 'computer' }));
    } else {
      setForm(prev => ({ ...prev, title: '', equipment: 'computer', component: '' }));
    }
  };

  const handleSubmit = async () => {
    if (!form.title || !form.desc) return showToast('Title and description are required.', 'error');
    try {
      const token = localStorage.getItem('token');
      const formData = new FormData();
      formData.append('title', form.title);
      formData.append('description', form.desc);
      formData.append('equipment', form.equipment);
      formData.append('priority', form.priority);
      formData.append('labRoom', form.labRoom);
      if (form.component) formData.append('component', form.component);
      if (form.image) formData.append('image', form.image);

      const res = await fetch(`${API}/api/issues`, {
        method: 'POST',
        headers: { Authorization: `Bearer ${token}` },
        body: formData,
      });
      const data = await res.json();
      if (!res.ok) return showToast(data.message, 'error');
      onSubmit({ ...form, student: { name: user.name }, status: 'open', date: 'Today', id: data.id, component: form.component });
      setForm({ title: '', equipment: 'computer', priority: 'medium', desc: '', labRoom: '', image: null, component: '' });
      setPreview(null);
      setSelectedPC(null);
      setSubmitted(true);
      fetchMyIssues();
      setTimeout(() => { setSubmitted(false); setPage('myissues'); }, 1200);
    } catch { showToast('Cannot connect to server.', 'error'); }
  };

  const handleDeleteIssue = async (id) => {
    if (!confirm('Delete this issue?')) return;
    const res = await authFetch(`${API}/api/issues/${id}`, { method: 'DELETE' });
    if (res.ok) {
      setMyIssues(prev => prev.filter(i => i.id !== id));
      showToast('Issue deleted!');
    } else {
      showToast('Failed to delete issue.', 'error');
    }
  };

  const handleEditSave = async () => {
    let imageUrl = editingIssue.imageUrl;

    if (editImage) {
      const formData = new FormData();
      formData.append('image', editImage);
      const imgRes = await fetch(`${API}/api/issues/${editingIssue.id}/image`, {
        method: 'POST',
        headers: { Authorization: `Bearer ${localStorage.getItem('token')}` },
        body: formData
      });
      if (imgRes.ok) {
        const imgData = await imgRes.json();
        imageUrl = imgData.imageUrl;
      }
    }

    const res = await authFetch(`${API}/api/issues/${editingIssue.id}`, {
      method: 'PUT',
      body: JSON.stringify({
        title: editingIssue.title,
        description: editingIssue.desc,
        priority: editingIssue.priority,
        equipment: editingIssue.equipment,
        component: editingIssue.component,
        labRoom: editingIssue.labRoom
      })
    });
    if (res.ok) {
      await fetchMyIssues();
      setEditingIssue(null);
      setEditImage(null);
      showToast('Issue updated successfully!');
    } else {
      showToast('Failed to update issue.', 'error');
    }
  };

  return (
    <Shell user={user} page={page} setPage={setPage} issueCount={myIssues.filter(i => i.status === "open").length}
      onLogout={() => { localStorage.removeItem("token"); window.location.reload(); }}
      onEditProfile={() => setShowEditProfile(true)}>
      <div className="content">
        {page === "report" && (
          <div className="form-card">
            <div className="form-card-title">Report an Issue</div>
            <div className="form-card-sub">Describe the problem with the lab equipment</div>
            <div className="form-grid">
              <div className="field span2">
                <label>Lab Room</label>
                <select
                  value={selectedLab}
                  onChange={e => {
                    setSelectedLab(e.target.value);
                    setForm({ ...form, labRoom: e.target.value });
                    setSelectedPC(null);
                    setSelectedInstrument('');
                    setSelectedLabItem('');
                  }}
                >
                  <option value="">Select lab...</option>
                  <option value="Computer Lab - Room 112">Computer Lab - Room 112</option>
                  <option value="Chemistry Lab - Room 011">Chemistry Lab - Room 011</option>
                  <option value="Physics Lab - Room 010">Physics Lab - Room 010</option>
                </select>
              </div>

              {selectedLab === 'Computer Lab - Room 112' && (
                <div className="field span2" id="lab-map-section">
                  <label>Select PC from Map</label>
                  <LabMap
                    issues={myIssues}
                    onSelect={(pcName) => {
                      setSelectedPC(pcName);
                      setForm({ ...form, title: pcName });
                    }}
                    selectedPC={selectedPC}
                  />
                </div>
              )}

              {selectedLab === 'Chemistry Lab - Room 011' && (
                <div className="field span2" id="lab-map-section">
                  <label>Select from Chemistry Lab Map</label>
                  <ChemistryMap
                    issues={myIssues}
                    onSelect={(id, name) => {
                      setSelectedLabItem(id);
                      setSelectedInstrument('');
                    }}
                    selectedId={selectedLabItem}
                    selectedItem={selectedInstrument}
                    onItemSelect={(item) => {
                      setSelectedInstrument(item);
                      setForm({ ...form, component: item });
                    }}
                  />
                </div>
              )}

              {selectedLab === 'Physics Lab - Room 010' && (
                <div className="field span2" id="lab-map-section">
                  <label>Select from Physics Lab Map</label>
                  <PhysicsMap
                    issues={myIssues}
                    onSelect={(id, name) => {
                      setSelectedLabItem(id);
                      setSelectedInstrument('');
                    }}
                    selectedId={selectedLabItem}
                    selectedInstrument={selectedInstrument}
                    onInstrumentSelect={(inst) => {
                      setSelectedInstrument(inst);
                      setForm({ ...form, component: inst });
                    }}
                  />
                </div>
              )}

              <div className="field">
                <label>Issue Title</label>
                <input
                  value={form.title}
                  onChange={e => setForm({ ...form, title: e.target.value })}
                  placeholder={
                    selectedLab === 'Computer Lab - Room 112' ? 'e.g. PC-12 keyboard not working' :
                      selectedLab === 'Chemistry Lab - Room 011' ? 'e.g. Bench 3 pH meter not working' :
                        selectedLab === 'Physics Lab - Room 010' ? 'e.g. Diffraction Grating spectrometer broken' :
                          'e.g. Equipment not working'
                  }
                />
              </div>
              <div className="field"><label>Equipment Type</label>
                <select value={form.equipment} onChange={e => setForm({ ...form, equipment: e.target.value })}>
                  <option value="computer">Computer</option>
                  <option value="instrument">Instrument</option>
                  <option value="chemical">Chemical</option>
                  <option value="other">Other</option>
                </select>
              </div>
              {(form.equipment === 'computer' || form.equipment === 'instrument') && (
                <div className="field">
                  <label>Component / Instrument</label>
                  <input
                    value={form.component}
                    onChange={e => setForm({ ...form, component: e.target.value })}
                    placeholder={form.equipment === 'instrument' ? 'Auto-filled from map' : 'e.g. Mouse, Keyboard'}
                    readOnly={form.equipment === 'instrument' && !!selectedInstrument}
                  />
                </div>
              )}
              <div className="field"><label>Priority</label>
                <select value={form.priority} onChange={e => setForm({ ...form, priority: e.target.value })}>
                  <option value="high">High</option>
                  <option value="medium">Medium</option>
                  <option value="low">Low</option>
                </select>
              </div>
              <div className="field span2"><label>Description</label><textarea value={form.desc} onChange={e => setForm({ ...form, desc: e.target.value })} placeholder="Describe the issue in detail. What happened, when, and what you tried." /></div>
              <div className='field span2'>
                <label>Attach Photo (optional)</label>
                <input
                  type='file'
                  accept='image/*'
                  capture='environment'
                  onChange={handleImage}
                  style={{ padding: '8px 12px' }}
                />
                {preview && (
                  <img
                    src={preview}
                    alt='preview'
                    style={{ marginTop: 8, maxHeight: 160, borderRadius: 8, border: '1px solid var(--border)', objectFit: 'cover', width: '100%' }}
                  />
                )}
              </div>
            </div>
            <div style={{ marginTop: 16, display: "flex", gap: 8 }}>
              <button className="btn btn-primary" onClick={handleSubmit} disabled={submitted}>{submitted ? "✓ Submitted!" : "Submit Report"}</button>
              <button className="btn btn-ghost" onClick={() => setForm({ title: "", equipment: "computer", priority: "medium", desc: "", labRoom: "", component: "" })}>Clear</button>
            </div>
          </div>
        )}

        {page === "myissues" && (
          <>
            <div className="page-header">
              <div className="page-title">My Issues</div>
              <div className="page-sub">{myIssues.length} issue{myIssues.length !== 1 ? "s" : ""} reported by you</div>
            </div>
            {loadingIssues ? (
              <div style={{ textAlign: 'center', padding: 40, color: 'var(--muted)', fontSize: 13 }}>Loading your issues...</div>
            ) : myIssues.length === 0 ? (
              <div style={{ textAlign: 'center', padding: '40px 20px', color: '#888' }}>
                <div style={{ fontSize: '40px', marginBottom: '12px' }}>✅</div>
                <h3 style={{ margin: '0 0 8px', color: '#444' }}>No issues reported</h3>
                <p style={{ margin: 0 }}>You haven't reported any issues yet.</p>
              </div>
            ) : (
              <div className="table-wrap">
                <table>
                  <thead><tr><th>#</th><th>Title</th><th>Equipment</th><th>Component</th><th>Lab Room</th><th>Priority</th><th>Status</th><th>Date</th></tr></thead>
                  <tbody>
                    {myIssues.map((issue, i) => (
                      <tr key={issue.id}>
                        <td style={{ fontFamily: "var(--mono)", fontSize: 11 }}>{String(i + 1).padStart(2, "0")}</td>
                        <td className="td-title">
                          {issue.title}
                          {issue.status === 'open' && (
                            <div style={{ marginTop: '8px' }}>
                              <button onClick={() => handleDeleteIssue(issue.id)} style={{ color: 'red', background: 'none', border: '1px solid red', borderRadius: '4px', padding: '4px 10px', cursor: 'pointer', marginRight: '8px' }}>Delete</button>
                              <button onClick={() => setEditingIssue(issue)} style={{ color: '#7C3AED', background: 'none', border: '1px solid #7C3AED', borderRadius: '4px', padding: '4px 10px', cursor: 'pointer' }}>Edit</button>
                            </div>
                          )}
                        </td>
                        <td>{issue.equipment}</td>
                        <td style={{ fontFamily: 'var(--mono)', fontSize: 12 }}>{issue.component || '—'}</td>
                        <td style={{ fontFamily: "var(--mono)", fontSize: 12 }}>{issue.labRoom || "N/A"}</td>
                        <td><Badge value={issue.priority} /></td>
                        <td><Badge value={issue.status} /></td>
                        <td style={{ fontFamily: "var(--mono)", fontSize: 12 }}>{issue.date}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )
            }
          </>
        )}
      </div>
      {showEditProfile && (
        <div onClick={() => setShowEditProfile(false)} style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.6)', zIndex: 1000, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <div onClick={e => e.stopPropagation()} style={{ background: 'white', padding: '32px', borderRadius: '8px', minWidth: '320px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <h3 style={{ margin: 0 }}>Edit Profile</h3>
            <input value={editName} onChange={e => setEditName(e.target.value)} placeholder="Full Name" style={{ padding: '8px', border: '1px solid #ddd', borderRadius: '4px' }} />
            <input value={editBranch} onChange={e => setEditBranch(e.target.value)} placeholder="Branch" style={{ padding: '8px', border: '1px solid #ddd', borderRadius: '4px' }} />
            <input value={editDivision} onChange={e => setEditDivision(e.target.value)} placeholder="Division" style={{ padding: '8px', border: '1px solid #ddd', borderRadius: '4px' }} />
            <button onClick={handleEditProfile} style={{ padding: '10px', background: '#7C3AED', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>Save Changes</button>
            <button onClick={() => setShowEditProfile(false)} style={{ padding: '10px', background: 'none', border: '1px solid #ddd', borderRadius: '4px', cursor: 'pointer' }}>Cancel</button>
          </div>
        </div>
      )}
      {editingIssue && (
        <div onClick={() => setEditingIssue(null)} style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.6)', zIndex: 1000, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <div onClick={e => e.stopPropagation()} style={{ background: 'white', padding: '32px', borderRadius: '8px', width: '480px', maxWidth: '95vw', maxHeight: '90vh', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '14px' }}>
            <h3 style={{ margin: 0 }}>Edit Issue</h3>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
              <label style={{ fontSize: '12px', fontWeight: 500, color: '#555' }}>Issue Title</label>
              <input value={editingIssue.title} onChange={e => setEditingIssue({ ...editingIssue, title: e.target.value })} placeholder="Issue Title" style={{ padding: '8px', border: '1px solid #ddd', borderRadius: '4px' }} />
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                <label style={{ fontSize: '12px', fontWeight: 500, color: '#555' }}>Equipment Type</label>
                <select value={editingIssue.equipment} onChange={e => setEditingIssue({ ...editingIssue, equipment: e.target.value, component: '' })} style={{ padding: '8px', border: '1px solid #ddd', borderRadius: '4px' }}>
                  <option value="computer">Computer</option>
                  <option value="instrument">Instrument</option>
                  <option value="chemical">Chemical</option>
                  <option value="other">Other</option>
                </select>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                <label style={{ fontSize: '12px', fontWeight: 500, color: '#555' }}>Priority</label>
                <select value={editingIssue.priority} onChange={e => setEditingIssue({ ...editingIssue, priority: e.target.value })} style={{ padding: '8px', border: '1px solid #ddd', borderRadius: '4px' }}>
                  <option value="low">Low</option>
                  <option value="medium">Medium</option>
                  <option value="high">High</option>
                </select>
              </div>
            </div>

            {editingIssue.equipment === 'computer' && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                <label style={{ fontSize: '12px', fontWeight: 500, color: '#555' }}>Component Affected</label>
                <select value={editingIssue.component || ''} onChange={e => setEditingIssue({ ...editingIssue, component: e.target.value })} style={{ padding: '8px', border: '1px solid #ddd', borderRadius: '4px' }}>
                  <option value="">Select component...</option>
                  <option value="monitor">Monitor</option>
                  <option value="keyboard">Keyboard</option>
                  <option value="mouse">Mouse</option>
                  <option value="cpu">CPU</option>
                  <option value="ups">UPS</option>
                  <option value="other">Other</option>
                </select>
              </div>
            )}

            <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
              <label style={{ fontSize: '12px', fontWeight: 500, color: '#555' }}>Lab Room No</label>
              <input value={editingIssue.labRoom || ''} onChange={e => setEditingIssue({ ...editingIssue, labRoom: e.target.value })} placeholder="e.g. Room 112" style={{ padding: '8px', border: '1px solid #ddd', borderRadius: '4px' }} />
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
              <label style={{ fontSize: '12px', fontWeight: 500, color: '#555' }}>Description</label>
              <textarea value={editingIssue.desc || ''} onChange={e => setEditingIssue({ ...editingIssue, desc: e.target.value })} placeholder="Description" style={{ padding: '8px', border: '1px solid #ddd', borderRadius: '4px', minHeight: '80px', resize: 'vertical' }} />
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
              <label style={{ fontSize: '12px', fontWeight: 500, color: '#555' }}>Attach Photo (optional)</label>
              {editingIssue.imageUrl && (
                <img src={editingIssue.imageUrl?.startsWith('http') ? editingIssue.imageUrl : `${API}${editingIssue.imageUrl}`} alt="current" style={{ maxHeight: 120, borderRadius: 6, border: '1px solid #ddd', objectFit: 'cover', marginBottom: 6 }} />
              )}
              <input
                type="file"
                accept="image/*"
                onChange={e => setEditImage(e.target.files[0])}
                style={{ padding: '6px' }}
              />
              {editImage && <span style={{ fontSize: 11, color: '#7C3AED' }}>New photo selected: {editImage.name}</span>}
            </div>

            <button onClick={handleEditSave} style={{ padding: '10px', background: '#7C3AED', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer', fontWeight: 600 }}>Save Changes</button>
            <button onClick={() => setEditingIssue(null)} style={{ padding: '10px', background: 'none', border: '1px solid #ddd', borderRadius: '4px', cursor: 'pointer' }}>Cancel</button>
          </div>
        </div>
      )}
    </Shell>
  );
}

// â”€â”€â”€ AUTHORITY â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
function AuthorityDashboard({ user, issues, inventory, onStatusChange, onAddInventory, setMapRoom, showToast, loading, expandedId, setExpandedId }) {
  const [page, setPage] = useState("overview");
  const [filter, setFilter] = useState("all");
  const [search, setSearch] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [invForm, setInvForm] = useState({ name: "", category: "computer", qty: "", condition: "good", location: "" });
  const [viewStudent, setViewStudent] = useState(null);
  const [invTab, setInvTab] = useState('good');
  const [showConditionModal, setShowConditionModal] = useState(false);
  const [conditionItem, setConditionItem] = useState(null);
  const [conditionQty, setConditionQty] = useState(1);
  const [conditionTarget, setConditionTarget] = useState('needs_repair');

  const filtered = (filter === "all" ? issues : issues.filter(i => i.status === filter)).filter(i => search === '' || i.title.toLowerCase().includes(search.toLowerCase()) || (i.student?.name && i.student.name.toLowerCase().includes(search.toLowerCase())) || (i.labRoom && i.labRoom.toLowerCase().includes(search.toLowerCase())));
  const open = issues.filter(i => i.status === "open").length;
  const inProg = issues.filter(i => i.status === "in_progress").length;
  const resolved = issues.filter(i => i.status === "resolved").length;

  const handleAdd = () => {
    if (!invForm.name || !invForm.qty || !invForm.location) return showToast("All fields required.", "error");
    onAddInventory({ ...invForm, qty: parseInt(invForm.qty), condition: 'good' });
    setInvForm({ name: "", category: "computer", qty: "", condition: "good", location: "" });
    setShowModal(false);
    showToast('Item added to Good Stock!');
  };

  const handleConditionChange = async () => {
    if (!conditionQty || conditionQty < 1) return showToast('Enter valid quantity', 'error');
    if (conditionQty > (conditionItem.quantity || conditionItem.qty)) return showToast('Quantity exceeds stock', 'error');
    
    const res = await authFetch(`${API}/api/inventory/${conditionItem.id}/condition`, {
      method: 'PATCH',
      body: JSON.stringify({ quantity: parseInt(conditionQty), newCondition: conditionTarget })
    });
    if (res.ok) {
      const updated = await res.json();
      onAddInventory(updated, true);
      setShowConditionModal(false);
      setConditionItem(null);
      setConditionQty(1);
      showToast('Condition updated!');
    } else {
      showToast('Failed to update condition', 'error');
    }
  };

  const handleDeleteInventory = async (id) => {
    if (!confirm('Delete this item?')) return;
    const res = await authFetch(`${API}/api/inventory/${id}`, { method: 'DELETE' });
    if (res.ok) {
      onAddInventory(inventory.filter(i => i.id !== id), true);
      showToast('Item deleted!');
    } else {
      showToast('Failed to delete', 'error');
    }
  };

  const exportToCSV = () => {
    const headers = ['ID', 'Title', 'Equipment', 'Component', 'Lab Room', 'Priority', 'Status', 'Student', 'Date'];
    const rows = issues.map(i => [
      i.id, i.title, i.equipment, i.component || '—', i.labRoom || '—',
      i.priority, i.status, i.student?.name || '—',
      new Date(i.createdAt).toLocaleDateString()
    ]);
    const csv = [headers, ...rows].map(r => r.join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'labos-issues.csv';
    a.click();
    showToast('CSV exported successfully!', 'success');
  };

  return (
    <Shell user={user} page={page} setPage={setPage} issueCount={open}
      onLogout={() => { localStorage.removeItem("token"); window.location.reload(); }}>
      <div className="content" style={{ overflowX: 'hidden', width: '100%' }}>

        {page === "overview" && (
          <>
            <div className="page-header">
              <div className="page-title">Overview</div>
              <div className="page-sub">Lab health and activity at a glance</div>
            </div>
            <div className="stats-row">
              <div className="stat-card c-blue"><div className="stat-label">Total Issues</div><div className="stat-value c-blue">{issues.length}</div><div className="stat-trend">All time</div></div>
              <div className="stat-card c-red"><div className="stat-label">Open</div><div className="stat-value c-red">{open}</div><div className="stat-trend">Needs attention</div></div>
              <div className="stat-card c-yellow"><div className="stat-label">In Progress</div><div className="stat-value c-yellow">{inProg}</div><div className="stat-trend">Being worked on</div></div>
              <div className="stat-card c-green"><div className="stat-label">Resolved</div><div className="stat-value c-green">{resolved}</div><div className="stat-trend">Completed</div></div>
            </div>
            <div className="two-col">
              <div>
                <div className="section-header"><div><span className="section-title">Recent Issues</span><span className="section-count">{issues.slice(0, 5).length}</span></div></div>
                <div className="table-wrap">
                  <div className="issue-list">
                    {issues.slice(0, 5).map((issue, i) => (
                      <div className="issue-row" key={issue.id}>
                        <div className="issue-num">{String(i + 1).padStart(2, "0")}</div>
                        <div className="issue-info">
                          <div className="issue-title">{issue.title}</div>
                          <div className="issue-meta">{issue.student?.name} - {issue.labRoom || "N/A"} - {issue.date}</div>
                        </div>
                        <Badge value={issue.status} />
                      </div>
                    ))}
                  </div>
                </div>
              </div>
              <div>
                <div className="section-header"><div><span className="section-title">Inventory Alerts</span></div></div>
                <div className="table-wrap">
                  <div className="issue-list">
                    {inventory.filter(i => i.condition !== "good").map((item, idx) => (
                      <div className="issue-row" key={item.id}>
                        <div className="issue-num">{String(idx + 1).padStart(2, "0")}</div>
                        <div className="issue-info">
                          <div className="issue-title">{item.name}</div>
                          <div className="issue-meta">{item.location} - qty {item.qty}</div>
                        </div>
                        <Badge value={item.condition} />
                      </div>
                    ))}
                    {inventory.filter(i => i.condition !== "good").length === 0 && (
                      <div className="empty" style={{ padding: 28 }}><div className="empty-text">All items in good condition âœ“</div></div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </>
        )}

        {page === "issues" && (
          <>
            <div className="page-header" style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between" }}>
              <div><div className="page-title">Issue Tracker</div><div className="page-sub">{issues.length} total reports</div></div>
            </div>
            <div style={{ marginBottom: 14, display: 'flex', gap: '8px' }}>
              <input
                value={search}
                onChange={e => setSearch(e.target.value)}
                placeholder='Search by title, student name, or room number...'
                style={{
                  flex: 1,
                  padding: '9px 14px',
                  border: '1.5px solid var(--border)',
                  borderRadius: 8,
                  fontSize: 13,
                  fontFamily: 'var(--font)',
                  color: 'var(--text)',
                  background: 'var(--surface)',
                  outline: 'none',
                }}
              />
              <button onClick={exportToCSV} style={{ padding: '8px 16px', background: '#7C3AED', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer', fontWeight: 500 }}>
                Export CSV
              </button>
            </div>
            <div className="filter-row">
              {["all", "open", "in_progress", "resolved"].map(f => (
                <button key={f} className={`filter-chip ${filter === f ? "active" : ""}`} onClick={() => setFilter(f)}>
                  {f === "all" ? "All" : f === "in_progress" ? "In Progress" : f.charAt(0).toUpperCase() + f.slice(1)}
                  {f !== "all" && <span style={{ marginLeft: 4, fontFamily: "var(--mono)", fontSize: 10 }}>
                    {issues.filter(i => i.status === f).length}
                  </span>}
                </button>
              ))}
            </div>
            <div className="table-wrap issues-table" style={{ width: '100%', boxSizing: 'border-box' }}>
              {loading ? (
                <>
                  <SkeletonRow />
                  <SkeletonRow />
                  <SkeletonRow />
                  <SkeletonRow />
                  <SkeletonRow />
                </>
              ) : issues.length === 0 ? (
                <div style={{ textAlign: 'center', padding: '60px 20px', color: '#888' }}>
                  <div style={{ fontSize: '48px', marginBottom: '16px' }}>📋</div>
                  <h3 style={{ margin: '0 0 8px', color: '#444' }}>No issues found</h3>
                  <p style={{ margin: 0 }}>All clear! No lab issues have been reported yet.</p>
                </div>
              ) : filtered.length === 0
                ? <div className="empty"><div className="empty-icon">â—ˆ</div><div className="empty-text">No issues match this filter.</div></div>
                : (
                  <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                    <thead><tr><th>#</th><th>Title</th><th>Student</th><th>Equipment</th><th>Component</th><th>Lab Room</th><th>Priority</th><th>Status</th><th>Date</th><th>Update</th></tr></thead>
                    <tbody>
                      {filtered.map((issue, i) => (
                        <Fragment key={issue.id}>
                          <tr>
                            <td style={{ fontFamily: "var(--mono)", fontSize: 11 }}>{String(i + 1).padStart(2, "0")}</td>
                            <td className='td-title' style={{ maxWidth: 180, cursor: 'pointer' }} onClick={() => setExpandedId(expandedId === issue.id ? null : issue.id)}>{issue.title} <span style={{ fontSize: 10, color: 'var(--muted)', marginLeft: 4 }}>{expandedId === issue.id ? '▲' : '▼'}</span></td>
                            <td>
                              <span
                                onClick={() => setViewStudent(issue.student)}
                                style={{ color: '#7C3AED', cursor: 'pointer', textDecoration: 'underline' }}
                              >
                                {issue.student?.name}
                              </span>
                            </td>
                            <td>{issue.equipment}</td>
                            <td style={{ fontFamily: 'var(--mono)', fontSize: 12, color: 'var(--muted)' }}>{issue.component || '—'}</td>
                            <td style={{ fontFamily: "var(--mono)", fontSize: 12 }}>{issue.labRoom || "N/A"}</td>
                            <td><Badge value={issue.priority} /></td>
                            <td><Badge value={issue.status} /></td>
                            <td style={{ fontFamily: "var(--mono)", fontSize: 12 }}>{issue.date}</td>
                            <td>
                              <select className="inline-select" value={issue.status} onChange={e => onStatusChange(issue.id, e.target.value)}>
                                <option value="open">Open</option>
                                <option value="in_progress">In Progress</option>
                                <option value="resolved">Resolved</option>
                              </select>
                            </td>
                          </tr>
                          {expandedId === issue.id && (
                            <tr key={issue.id + '-desc'}>
                              <td colSpan='10' style={{ background: 'var(--surface2)', padding: '16px 20px', borderBottom: '1px solid var(--border)' }}>
                                <div style={{ display: 'flex', gap: 24, alignItems: 'flex-start' }}>
                                  <div style={{ flex: 1 }}>
                                    <div style={{ fontSize: 11, fontWeight: 600, color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: '.08em', marginBottom: 6 }}>Description</div>
                                    <div style={{ fontSize: 13, color: 'var(--text2)', lineHeight: 1.6 }}>
                                      {issue.desc || 'No description provided.'}
                                    </div>
                                    {issue.labRoom && (
                                      <div style={{ marginTop: '12px' }}>
                                        {issue.labRoom.includes('112') ? (
                                          <span
                                            onClick={() => setMapRoom(issue.labRoom)}
                                            style={{ color: '#7C3AED', cursor: 'pointer', fontSize: '13px', textDecoration: 'underline', display: 'block', marginTop: '8px' }}
                                          >
                                            View Computer Lab Map (Room 112)
                                          </span>
                                        ) : issue.labRoom.includes('011') ? (
                                          <div style={{ marginTop: 8 }}>
                                            <div style={{ fontSize: 11, fontWeight: 600, color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: '.08em', marginBottom: 10 }}>
                                              Chemistry Lab — Room 011
                                            </div>
                                            <ChemistryMap issues={[issue]} />
                                          </div>
                                        ) : issue.labRoom.includes('010') ? (
                                          <div style={{ marginTop: 8 }}>
                                            <div style={{ fontSize: 11, fontWeight: 600, color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: '.08em', marginBottom: 10 }}>
                                              Physics Lab — Room 010
                                            </div>
                                            <PhysicsMap issues={[issue]} />
                                          </div>
                                        ) : null}
                                      </div>
                                    )}
                                    {issue.component && (
                                      <div style={{ marginTop: 10 }}>
                                        <div style={{ fontSize: 11, fontWeight: 600, color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: '.08em', marginBottom: 4 }}>Component Affected</div>
                                        <div style={{ fontSize: 13, color: 'var(--text2)', fontWeight: 600 }}>{issue.component}</div>
                                      </div>
                                    )}
                                  </div>
                                  {issue.imageUrl && (
                                    <div style={{ flexShrink: 0 }}>
                                      <div style={{ fontSize: 11, fontWeight: 600, color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: '.08em', marginBottom: 6 }}>Attached Photo</div>
                                      <img
                                        src={issue.imageUrl?.startsWith('http') ? issue.imageUrl : `${API}${issue.imageUrl}`}
                                        alt='Issue photo'
                                        style={{ maxHeight: 180, maxWidth: 260, borderRadius: 8, border: '1px solid var(--border)', objectFit: 'cover', cursor: 'pointer' }}
                                        onClick={() => window.open(issue.imageUrl?.startsWith('http') ? issue.imageUrl : `${API}${issue.imageUrl}`, '_blank')}
                                      />
                                      <div style={{ fontSize: 10, color: 'var(--muted)', marginTop: 4 }}>Click to open full size</div>
                                    </div>
                                  )}
                                </div>
                              </td>
                            </tr>
                          )}
                        </Fragment>
                      ))}
                    </tbody>
                  </table>
                )
              }
            </div>
          </>
        )}

        {page === "inventory" && (
          <>
            <div className="page-header" style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between" }}>
              <div>
                <div className="page-title">Inventory</div>
                <div className="page-sub">{inventory.length} items tracked</div>
              </div>
              {invTab === 'good' && (
                <button className="btn btn-primary btn-sm" onClick={() => setShowModal(true)}>+ Add Item</button>
              )}
            </div>

            {/* Tabs */}
            <div style={{ display: 'flex', gap: 8, marginBottom: 24, borderBottom: '1px solid var(--border)', paddingBottom: 0 }}>
              {[
                { key: 'good', label: 'Good Stock', color: '#16a34a' },
                { key: 'needs_repair', label: 'Needs Repair', color: '#d97706' },
                { key: 'damaged', label: 'Damaged', color: '#dc2626' },
              ].map(tab => (
                <button
                  key={tab.key}
                  onClick={() => setInvTab(tab.key)}
                  style={{
                    padding: '8px 18px',
                    fontSize: 13,
                    fontWeight: 600,
                    cursor: 'pointer',
                    border: 'none',
                    borderBottom: invTab === tab.key ? `2.5px solid ${tab.color}` : '2.5px solid transparent',
                    background: 'none',
                    color: invTab === tab.key ? tab.color : 'var(--muted)',
                    transition: 'all .15s',
                  }}
                >
                  {tab.label}
                  <span style={{ marginLeft: 6, fontSize: 11, fontFamily: 'var(--mono)', background: 'var(--surface2)', padding: '1px 6px', borderRadius: 99 }}>
                    {inventory.filter(i => {
                      if (i.category === 'chemical') return tab.key === 'good';
                      return i.condition === tab.key;
                    }).length}
                  </span>
                </button>
              ))}
            </div>

            {/* Table */}
            <div className="table-wrap">
              {inventory.filter(i => {
                if (i.category === 'chemical') return invTab === 'good';
                return i.condition === invTab;
              }).length === 0 ? (
                <div style={{ textAlign: 'center', padding: '50px 20px', color: '#888' }}>
                  <div style={{ fontSize: '36px', marginBottom: '12px' }}>📦</div>
                  <h3 style={{ margin: '0 0 8px', color: '#444' }}>No items here</h3>
                  <p style={{ margin: 0 }}>
                    {invTab === 'good' ? 'Add new items using the button above.' : 'No items in this condition yet.'}
                  </p>
                </div>
              ) : (
                <table>
                  <thead>
                    <tr>
                      <th>#</th>
                      <th>Name</th>
                      <th>Category</th>
                      <th>Qty</th>
                      <th>Location</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {inventory
                      .filter(i => {
                        if (i.category === 'chemical') return invTab === 'good';
                        return i.condition === invTab;
                      })
                      .map((item, i) => (
                        <tr key={item.id}>
                          <td style={{ fontFamily: 'var(--mono)', fontSize: 11 }}>{String(i + 1).padStart(2, '0')}</td>
                          <td className="td-title">{item.name}</td>
                          <td>{item.category}</td>
                          <td style={{ fontFamily: 'var(--mono)', fontWeight: 700 }}>
                            {item.quantity === 0 || item.qty === 0
                              ? <span style={{ background: '#fef2f2', color: '#dc2626', padding: '2px 8px', borderRadius: 99, fontSize: 11, fontWeight: 700 }}>Out of Stock</span>
                              : (item.quantity !== undefined ? item.quantity : item.qty)
                            }
                          </td>
                          <td style={{ fontFamily: 'var(--mono)', fontSize: 12 }}>{item.location}</td>
                          <td>
                            <div style={{ display: 'flex', gap: 6 }}>
                              {item.category === 'chemical' ? (
                                <button
                                  onClick={() => {
                                    setConditionItem(item);
                                    setShowConditionModal(true);
                                  }}
                                  style={{ fontSize: 11, padding: '3px 8px', borderRadius: 4, cursor: 'pointer', border: '1px solid #7c3aed', background: '#f5f3ff', color: '#7c3aed', fontWeight: 600 }}
                                >
                                  Update Stock
                                </button>
                              ) : (
                                <>
                                  {invTab === 'good' && (
                                    <button
                                      onClick={() => { setConditionItem(item); setConditionTarget('needs_repair'); setConditionQty(1); setShowConditionModal(true); }}
                                      style={{ fontSize: 11, padding: '3px 8px', borderRadius: 4, cursor: 'pointer', border: '1px solid #d97706', background: '#fffbeb', color: '#d97706', fontWeight: 600 }}
                                    >
                                      Change Condition
                                    </button>
                                  )}
                                  {invTab === 'needs_repair' && (
                                    <>
                                      <button
                                        onClick={() => { setConditionItem(item); setConditionTarget('good'); setConditionQty(1); setShowConditionModal(true); }}
                                        style={{ fontSize: 11, padding: '3px 8px', borderRadius: 4, cursor: 'pointer', border: '1px solid #16a34a', background: '#f0fdf4', color: '#16a34a', fontWeight: 600 }}
                                      >
                                        Mark Fixed
                                      </button>
                                      <button
                                        onClick={() => { setConditionItem(item); setConditionTarget('damaged'); setConditionQty(1); setShowConditionModal(true); }}
                                        style={{ fontSize: 11, padding: '3px 8px', borderRadius: 4, cursor: 'pointer', border: '1px solid #dc2626', background: '#fef2f2', color: '#dc2626', fontWeight: 600 }}
                                      >
                                        Mark Damaged
                                      </button>
                                    </>
                                  )}
                                  {invTab === 'damaged' && (
                                    <button
                                      onClick={() => { setConditionItem(item); setConditionTarget('good'); setConditionQty(1); setShowConditionModal(true); }}
                                      style={{ fontSize: 11, padding: '3px 8px', borderRadius: 4, cursor: 'pointer', border: '1px solid #16a34a', background: '#f0fdf4', color: '#16a34a', fontWeight: 600 }}
                                    >
                                      Mark Repaired
                                    </button>
                                  )}
                                </>
                              )}
                              <button
                                onClick={() => handleDeleteInventory(item.id)}
                                style={{ fontSize: 11, padding: '3px 8px', borderRadius: 4, cursor: 'pointer', border: '1px solid #dc2626', background: '#fef2f2', color: '#dc2626', fontWeight: 600 }}
                              >
                                Delete
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                  </tbody>
                </table>
              )}
            </div>

            {/* Change Condition Modal */}
            {showConditionModal && conditionItem && (
              <div onClick={() => setShowConditionModal(false)} style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.6)', zIndex: 1000, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <div onClick={e => e.stopPropagation()} style={{ background: 'white', padding: '32px', borderRadius: '10px', minWidth: '340px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
                  
                  {conditionItem.category === 'chemical' ? (
                    <>
                      <h3 style={{ margin: 0 }}>Update Stock</h3>
                      <p style={{ margin: 0, fontSize: 13, color: '#555' }}>
                        Chemical: <strong>{conditionItem.name}</strong> — Current Stock: <strong>{conditionItem.quantity !== undefined ? conditionItem.quantity : conditionItem.qty}</strong>
                      </p>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                        <label style={{ fontSize: 12, fontWeight: 500, color: '#555' }}>New Quantity</label>
                        <input
                          type="number"
                          min={0}
                          value={conditionQty}
                          onChange={e => setConditionQty(e.target.value)}
                          style={{ padding: '8px', border: '1px solid #ddd', borderRadius: '4px', fontSize: 14 }}
                        />
                      </div>
                      <button
                        onClick={async () => {
                          const res = await authFetch(`${API}/api/inventory/${conditionItem.id}`, {
                            method: 'PUT',
                            body: JSON.stringify({ quantity: parseInt(conditionQty) })
                          });
                          if (res.ok) {
                            const updated = await res.json();
                            onAddInventory(inventory.map(i => i.id === conditionItem.id ? updated : i), true);
                            setShowConditionModal(false);
                            showToast('Stock updated!');
                          } else {
                            showToast('Failed to update stock', 'error');
                          }
                        }}
                        style={{ padding: '10px', background: '#7C3AED', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer', fontWeight: 600 }}
                      >
                        Save
                      </button>
                    </>
                  ) : (
                    <>
                      <h3 style={{ margin: 0 }}>Change Condition</h3>
                      <p style={{ margin: 0, fontSize: 13, color: '#555' }}>
                        Item: <strong>{conditionItem.name}</strong> — Available: <strong>{conditionItem.quantity !== undefined ? conditionItem.quantity : conditionItem.qty}</strong>
                      </p>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                        <label style={{ fontSize: 12, fontWeight: 500, color: '#555' }}>How many?</label>
                        <input
                          type="number"
                          min={1}
                          max={conditionItem.quantity !== undefined ? conditionItem.quantity : conditionItem.qty}
                          value={conditionQty}
                          onChange={e => setConditionQty(e.target.value)}
                          style={{ padding: '8px', border: '1px solid #ddd', borderRadius: '4px', fontSize: 14 }}
                        />
                      </div>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                        <label style={{ fontSize: 12, fontWeight: 500, color: '#555' }}>New Condition</label>
                        <select
                          value={conditionTarget}
                          onChange={e => setConditionTarget(e.target.value)}
                          style={{ padding: '8px', border: '1px solid #ddd', borderRadius: '4px', fontSize: 14 }}
                        >
                          {invTab === 'good' && <option value="needs_repair">Needs Repair</option>}
                          {invTab === 'good' && <option value="damaged">Damaged</option>}
                          {invTab === 'needs_repair' && <option value="good">Good (Fixed)</option>}
                          {invTab === 'needs_repair' && <option value="damaged">Damaged</option>}
                          {invTab === 'damaged' && <option value="good">Good (Repaired)</option>}
                        </select>
                      </div>
                      <button onClick={handleConditionChange} style={{ padding: '10px', background: '#7C3AED', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer', fontWeight: 600 }}>
                        Confirm
                      </button>
                    </>
                  )}

                  <button onClick={() => setShowConditionModal(false)} style={{ padding: '10px', background: 'none', border: '1px solid #ddd', borderRadius: '4px', cursor: 'pointer' }}>
                    Cancel
                  </button>
                </div>
              </div>
            )}
          </>
        )}

      </div>

      {showModal && (
        <div className="overlay" onClick={() => setShowModal(false)}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <div className="modal-title">Add Inventory Item</div>
            <div className="modal-sub">Enter details for the new item</div>
            <div className="field"><label>Item Name</label><input value={invForm.name} onChange={e => setInvForm({ ...invForm, name: e.target.value })} placeholder="e.g. Desktop PC" /></div>
            <div className="form-grid">
              <div className="field"><label>Category</label>
                <select value={invForm.category} onChange={e => setInvForm({ ...invForm, category: e.target.value })}>
                  <option value="computer">Computer</option>
                  <option value="instrument">Instrument</option>
                  <option value="chemical">Chemical</option>
                </select>
              </div>
              <div className="field"><label>Quantity</label><input type="number" value={invForm.qty} onChange={e => setInvForm({ ...invForm, qty: e.target.value })} placeholder="0" /></div>
              <div className="field">
                <label>Location / Room</label>
                <select
                  value={invForm.location}
                  onChange={e => setInvForm({ ...invForm, location: e.target.value })}
                >
                  <option value="">Select room...</option>
                  <option value="Computer Lab - Room 112">Computer Lab - Room 112</option>
                  <option value="Chemistry Lab - Room 011">Chemistry Lab - Room 011</option>
                  <option value="Physics Lab - Room 010">Physics Lab - Room 010</option>
                </select>
              </div>
            </div>
            <div className="modal-actions">
              <button className="btn btn-ghost btn-sm" onClick={() => setShowModal(false)}>Cancel</button>
              <button className="btn btn-primary btn-sm" onClick={handleAdd}>Add Item</button>
            </div>
          </div>
        </div>
      )}

      {viewStudent && (
        <div onClick={() => setViewStudent(null)} style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.6)', zIndex: 1000, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <div onClick={e => e.stopPropagation()} style={{ background: 'white', padding: '32px', borderRadius: '8px', minWidth: '300px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <h3 style={{ margin: 0 }}>Student Details</h3>
            <p><strong>Name:</strong> {viewStudent.name}</p>
            <p><strong>Email:</strong> {viewStudent.email || '—'}</p>
            <p><strong>Roll No:</strong> {viewStudent.rollNo || '—'}</p>
            <p><strong>Branch:</strong> {viewStudent.branch || '—'}</p>
            <p><strong>Division:</strong> {viewStudent.division || '—'}</p>
            <button onClick={() => setViewStudent(null)} style={{ marginTop: '8px', padding: '10px', background: '#7C3AED', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>Close</button>
          </div>
        </div>
      )}
    </Shell>
  );
}

// â”€â”€â”€ APP â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
export default function App() {
  const [user, setUser] = useState(null);
  const [issues, setIssues] = useState(INITIAL_ISSUES);
  const [inventory, setInventory] = useState([]);
  const [mapRoom, setMapRoom] = useState(null);
  const [toast, setToast] = useState(null);
  const [loading, setLoading] = useState(true);
  const [expandedId, setExpandedId] = useState(null);

  const showToast = (message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  };

  const loadIssues = async () => {
    try {
      const res = await authFetch(`${API}/api/issues`);
      if (res.ok) {
        const data = await res.json();
        setIssues(data.map(i => ({
          id: i.id,
          title: i.title,
          desc: i.description,
          equipment: i.equipment,
          priority: i.priority,
          status: i.status,
          student: i.student || { name: 'Unknown' },
          date: new Date(i.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' }),
          labRoom: i.labRoom || '',
          imageUrl: i.imageUrl || null,
          component: i.component || '',
        })));
      }
    } catch { }
    setLoading(false);
  };

  const loadInventory = async () => {
    try {
      const res = await authFetch(`${API}/api/inventory`);
      if (res.ok) {
        const data = await res.json();
        setInventory(data);
      }
    } catch { }
  };

  const handleLogin = (userData) => {
    setUser(userData);
    if (userData.role === 'authority') {
      setTimeout(loadIssues, 300);
      setTimeout(loadInventory, 300);
    }
  };

  const handleSubmitIssue = (data) => setIssues(prev => [{ ...data, id: Date.now() }, ...prev]);

  const handleStatusChange = async (id, status) => {
    try {
      await authFetch(`${API}/api/issues/${id}/status`, {
        method: 'PATCH',
        body: JSON.stringify({ status }),
      });
      setIssues(prev => prev.map(i => i.id === id ? { ...i, status } : i));
    } catch { }
  };

  const handleAddInventory = (items, replace = false) => {
    if (replace) {
      setInventory(Array.isArray(items) ? items : []);
    } else {
      loadInventory();
    }
  };

  return (
    <>
      {toast && (
        <div style={{ position: 'fixed', top: '24px', right: '24px', zIndex: 9999, padding: '12px 20px', borderRadius: '6px', background: toast.type === 'success' ? '#22c55e' : '#ef4444', color: 'white', fontWeight: 500, boxShadow: '0 4px 12px rgba(0,0,0,0.15)' }}>
          {toast.message}
        </div>
      )}
      <style>{CSS}</style>
      {!user && <Login onLogin={handleLogin} showToast={showToast} />}
      {user?.role === 'student' && <StudentDashboard user={user} setUser={setUser} issues={issues} onSubmit={handleSubmitIssue} showToast={showToast} />}
      {user?.role === 'authority' && <AuthorityDashboard user={user} issues={issues} inventory={inventory} onStatusChange={handleStatusChange} onAddInventory={handleAddInventory} setMapRoom={setMapRoom} showToast={showToast} loading={loading} expandedId={expandedId} setExpandedId={setExpandedId} />}

      {mapRoom && (
        <div onClick={() => setMapRoom(null)} style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.6)', zIndex: 1000, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <div onClick={e => e.stopPropagation()} style={{ background: 'white', padding: '24px', borderRadius: '8px', maxWidth: '90vw', overflow: 'auto' }}>
            <h3 style={{ marginBottom: '16px' }}>Room {mapRoom}</h3>
            <LabMap issues={issues.filter(i => i.id === expandedId)} />
            <button onClick={() => setMapRoom(null)} style={{ marginTop: '16px', padding: '8px 16px', background: '#7C3AED', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>Close</button>
          </div>
        </div>
      )}
    </>
  );
}
