const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;700;800&family=DM+Mono:wght@400;500&display=swap');

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  :root {
    --bg: #0d0f14;
    --surface: #161a22;
    --surface2: #1e2330;
    --border: #2a3040;
    --accent: #e8ff5a;
    --accent2: #5af0e8;
    --danger: #ff5a7a;
    --text: #e8eaf0;
    --muted: #7a8099;
    --radius: 10px;
  }

  body { background: var(--bg); color: var(--text); font-family: 'DM Mono', monospace; min-height: 100vh; }

  #root { max-width: 1100px; margin: 0 auto; padding: 2rem 1.5rem; }

  h1.app-title {
    font-family: 'Syne', sans-serif;
    font-weight: 800;
    font-size: 2.4rem;
    letter-spacing: -1px;
    color: var(--accent);
    margin-bottom: 0.3rem;
  }
  .app-subtitle { color: var(--muted); font-size: 0.85rem; margin-bottom: 2.5rem; }

  .tabs { display: flex; gap: 0.5rem; margin-bottom: 2rem; flex-wrap: wrap; }
  .tab-btn {
    font-family: 'Syne', sans-serif; font-weight: 700;
    padding: 0.5rem 1.4rem; border-radius: 6px;
    border: 2px solid var(--border); background: transparent;
    color: var(--muted); cursor: pointer; transition: all 0.15s;
    font-size: 0.9rem;
  }
  .tab-btn:hover { border-color: var(--accent); color: var(--accent); }
  .tab-btn.active { background: var(--accent); border-color: var(--accent); color: #0d0f14; }

  .section-title {
    font-family: 'Syne', sans-serif; font-weight: 700;
    font-size: 1.3rem; margin-bottom: 1.2rem;
    display: flex; align-items: center; gap: 0.7rem;
  }
  .section-title span.badge {
    font-size: 0.7rem; background: var(--surface2);
    border: 1px solid var(--border); color: var(--muted);
    padding: 2px 8px; border-radius: 99px;
  }

  .table-wrap { overflow-x: auto; border: 1px solid var(--border); border-radius: var(--radius); margin-bottom: 1.5rem; }
  table { width: 100%; border-collapse: collapse; font-size: 0.82rem; }
  thead tr { background: var(--surface2); }
  th { text-align: left; padding: 0.7rem 1rem; color: var(--muted); font-weight: 500; border-bottom: 1px solid var(--border); white-space: nowrap; }
  td { padding: 0.65rem 1rem; border-bottom: 1px solid var(--border); vertical-align: middle; }
  tr:last-child td { border-bottom: none; }
  tr:hover td { background: var(--surface2); }

  .pill {
    display: inline-block; padding: 2px 8px; border-radius: 99px;
    font-size: 0.75rem; background: var(--surface2); border: 1px solid var(--border); color: var(--accent2);
  }

  .btn { font-family: 'DM Mono', monospace; font-size: 0.8rem; padding: 0.4rem 0.9rem; border-radius: 6px; border: none; cursor: pointer; transition: all 0.15s; font-weight: 500; }
  .btn-primary { background: var(--accent); color: #0d0f14; }
  .btn-primary:hover { filter: brightness(1.1); }
  .btn-edit { background: var(--surface2); color: var(--accent2); border: 1px solid var(--border); }
  .btn-edit:hover { border-color: var(--accent2); }
  .btn-delete { background: transparent; color: var(--danger); border: 1px solid transparent; }
  .btn-delete:hover { border-color: var(--danger); background: #ff5a7a18; }
  .btn-cancel { background: var(--surface2); color: var(--muted); border: 1px solid var(--border); }
  .actions { display: flex; gap: 0.4rem; }

  .form-card {
    background: var(--surface); border: 1px solid var(--border);
    border-radius: var(--radius); padding: 1.4rem; margin-bottom: 1.5rem;
  }
  .form-card h3 { font-family: 'Syne', sans-serif; font-size: 1rem; margin-bottom: 1rem; color: var(--accent); }
  .form-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(200px, 1fr)); gap: 0.8rem; }
  .form-field { display: flex; flex-direction: column; gap: 0.3rem; }
  .form-field label { font-size: 0.72rem; color: var(--muted); }
  .form-field input, .form-field select {
    background: var(--surface2); border: 1px solid var(--border);
    color: var(--text); padding: 0.45rem 0.7rem; border-radius: 6px;
    font-family: 'DM Mono', monospace; font-size: 0.82rem;
    outline: none; transition: border 0.15s;
  }
  .form-field input:focus, .form-field select:focus { border-color: var(--accent); }
  .form-actions { display: flex; gap: 0.5rem; margin-top: 1rem; }

  .error-msg { color: var(--danger); font-size: 0.8rem; margin-bottom: 0.8rem; }
  .empty-msg { color: var(--muted); font-size: 0.82rem; padding: 1.5rem; text-align: center; }

  .form-field select[multiple] { min-height: 90px; }
`;

export default styles;