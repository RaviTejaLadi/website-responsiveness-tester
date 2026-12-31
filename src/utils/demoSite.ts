export const buildDemoSiteHtml = (theme: 'light' | 'dark'): string => {
  const isDark = theme === 'dark';
  const bg = isDark ? '#141320' : '#fcfbff';
  const surface = isDark ? '#1d1b2e' : '#ffffff';
  const border = isDark ? 'rgba(196,181,253,0.14)' : 'rgba(124,108,178,0.13)';
  const text = isDark ? '#f4f1fc' : '#221e38';
  const muted = isDark ? '#a9a2c4' : '#645e7e';

  const lavBg = isDark ? 'rgba(167,139,250,0.16)' : '#f3eeff';
  const lavInk = isDark ? '#d8ccff' : '#6d28d9';
  const skyBg = isDark ? 'rgba(56,189,248,0.15)' : '#eaf6ff';
  const skyInk = isDark ? '#bae6fd' : '#0369a1';
  const mintBg = isDark ? 'rgba(52,211,153,0.15)' : '#e9fbf3';
  const mintInk = isDark ? '#a7f3d0' : '#047857';
  const peachBg = isDark ? 'rgba(251,146,60,0.16)' : '#fff2e8';
  const peachInk = isDark ? '#fed7aa' : '#c2410c';
  const roseBg = isDark ? 'rgba(251,113,133,0.15)' : '#fff0f4';
  const roseInk = isDark ? '#fecdd3' : '#be123c';
  const track = isDark ? 'rgba(255,255,255,0.08)' : 'rgba(124,108,178,0.1)';

  return `<!doctype html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<meta name="color-scheme" content="${isDark ? 'dark' : 'light'}" />
<title>Bloom Studio — Pastel Responsive Demo</title>
<style>
  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
  :root {
    color-scheme: ${isDark ? 'dark' : 'light'};
    scrollbar-width: thin;
    scrollbar-color: ${isDark ? 'rgba(196,181,253,0.3) transparent' : 'rgba(139,124,180,0.34) transparent'};
  }
  ::-webkit-scrollbar { width: 8px; height: 8px; }
  ::-webkit-scrollbar-track { background: transparent; }
  ::-webkit-scrollbar-thumb {
    background: ${isDark ? 'rgba(196,181,253,0.3)' : 'rgba(139,124,180,0.34)'};
    border-radius: 999px;
    border: 2px solid transparent;
    background-clip: content-box;
  }
  html, body {
    font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Inter, sans-serif;
    background: ${bg};
    background-image:
      radial-gradient(ellipse 60% 45% at 10% 0%, ${isDark ? 'rgba(139,92,246,0.18)' : 'rgba(196,181,253,0.35)'}, transparent 70%),
      radial-gradient(ellipse 55% 42% at 92% 8%, ${isDark ? 'rgba(56,189,248,0.14)' : 'rgba(165,222,255,0.35)'}, transparent 68%),
      radial-gradient(ellipse 50% 40% at 80% 90%, ${isDark ? 'rgba(251,146,60,0.12)' : 'rgba(254,215,170,0.3)'}, transparent 70%);
    color: ${text};
    line-height: 1.5;
    -webkit-font-smoothing: antialiased;
    min-height: 100vh;
  }
  .wrap { max-width: 1200px; margin: 0 auto; padding: 0 16px; }
  header {
    position: sticky; top: 0; z-index: 20;
    background: ${isDark ? 'rgba(20,19,32,0.82)' : 'rgba(255,255,255,0.84)'};
    backdrop-filter: blur(14px);
    border-bottom: 1px solid ${border};
  }
  .rainbow { height: 3px; background: linear-gradient(90deg, #c4b5fd, #93c5fd, #6ee7b7, #fde68a, #fdba74, #fda4af); }
  .nav { height: 58px; display: flex; align-items: center; justify-content: space-between; gap: 12px; }
  .brand { display: flex; align-items: center; gap: 10px; font-weight: 800; letter-spacing: -0.02em; font-size: 16px; }
  .logo-dot {
    width: 30px; height: 30px; border-radius: 10px;
    background: linear-gradient(135deg, #a78bfa, #60a5fa, #fb7185);
    display: grid; place-items: center; color: #fff; font-size: 14px; font-weight: 800;
    box-shadow: 0 6px 14px -4px rgba(139,92,246,0.35);
  }
  .links { display: none; gap: 20px; font-size: 13.5px; font-weight: 600; color: ${muted}; }
  .links a { color: inherit; text-decoration: none; }
  .links a:hover { color: ${text}; }
  .nav-right { display: flex; align-items: center; gap: 8px; }
  .vp-badge {
    font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
    font-size: 11px; font-weight: 700;
    padding: 4px 10px; border-radius: 999px;
    background: ${lavBg}; color: ${lavInk};
    white-space: nowrap;
  }
  .btn-cta {
    display: none;
    background: linear-gradient(125deg, #8b5cf6, #38bdf8, #fb7185);
    color: #fff; border: 0; border-radius: 999px;
    padding: 8px 16px; font-size: 12.5px; font-weight: 700; cursor: pointer;
  }
  .menu-btn {
    border: 1px solid ${border}; background: ${surface}; color: ${text};
    border-radius: 999px; width: 34px; height: 34px; cursor: pointer;
    display: grid; place-items: center; font-size: 15px;
  }
  .drawer {
    display: none; border-top: 1px solid ${border}; background: ${surface}; padding: 12px 16px;
    flex-direction: column; gap: 8px; font-size: 14px; font-weight: 600;
  }
  .drawer.open { display: flex; }
  .drawer a { color: ${muted}; text-decoration: none; padding: 6px 0; }
  main { padding: 22px 0 40px; }
  .hero {
    display: grid; gap: 16px; margin-bottom: 18px;
    background: ${surface}; border: 1px solid ${border}; border-radius: 24px; padding: 22px;
    position: relative; overflow: hidden;
    box-shadow: ${isDark ? '0 14px 34px -18px rgba(0,0,0,0.5)' : '0 14px 34px -18px rgba(108,92,168,0.18)'};
  }
  .hero::after {
    content: ""; position: absolute; right: -40px; top: -40px; width: 220px; height: 220px;
    background: radial-gradient(circle, ${isDark ? 'rgba(244,114,182,0.16)' : 'rgba(254,205,211,0.55)'}, transparent 68%);
    pointer-events: none;
  }
  .eyebrow {
    display: inline-flex; align-items: center; gap: 6px; width: fit-content;
    font-size: 11px; font-weight: 700;
    color: ${lavInk}; background: ${lavBg}; padding: 5px 12px; border-radius: 999px;
  }
  h1 { font-size: clamp(22px, 3.8vw, 34px); letter-spacing: -0.03em; line-height: 1.15; font-weight: 800; }
  .lead { font-size: 14px; color: ${muted}; max-width: 56ch; }
  .hero-actions { display: flex; flex-wrap: wrap; gap: 8px; position: relative; z-index: 1; }
  .btn-primary {
    background: linear-gradient(125deg, #8b5cf6, #38bdf8);
    color: #fff; border: 0; border-radius: 999px;
    padding: 9px 18px; font-size: 13px; font-weight: 700; cursor: pointer;
  }
  .btn-ghost {
    background: ${roseBg}; color: ${roseInk}; border: 0; border-radius: 999px;
    padding: 9px 18px; font-size: 13px; font-weight: 700; cursor: pointer;
  }
  .kpis { display: grid; grid-template-columns: 1fr; gap: 12px; margin-bottom: 18px; }
  .kpi {
    border-radius: 20px; padding: 16px; border: 1px solid ${border};
  }
  .kpi-lav { background: ${lavBg}; }
  .kpi-sky { background: ${skyBg}; }
  .kpi-mint { background: ${mintBg}; }
  .kpi-peach { background: ${peachBg}; }
  .kpi-top { display: flex; align-items: center; justify-content: space-between; font-size: 12px; font-weight: 600; color: ${muted}; margin-bottom: 8px; }
  .delta {
    font-size: 11px; font-weight: 800;
    padding: 2px 8px; border-radius: 999px;
    background: ${isDark ? 'rgba(255,255,255,0.12)' : 'rgba(255,255,255,0.85)'};
  }
  .kpi-val { font-size: 26px; font-weight: 800; letter-spacing: -0.03em; font-variant-numeric: tabular-nums; }
  .kpi-sub { font-size: 12px; color: ${muted}; margin-top: 2px; }
  .card {
    background: ${surface}; border: 1px solid ${border}; border-radius: 22px; padding: 18px;
    box-shadow: ${isDark ? 'none' : '0 10px 28px -18px rgba(108,92,168,0.16)'};
  }
  .mid-grid { display: grid; grid-template-columns: 1fr; gap: 14px; margin-bottom: 18px; }
  .card-title { font-size: 14px; font-weight: 800; margin-bottom: 2px; }
  .card-sub { font-size: 12px; color: ${muted}; margin-bottom: 16px; }
  .bars { display: flex; align-items: flex-end; gap: 8px; height: 152px; padding-top: 8px; }
  .bar-col { flex: 1; display: flex; flex-direction: column; align-items: center; gap: 6px; height: 100%; justify-content: flex-end; }
  .bar { width: 100%; border-radius: 10px 10px 4px 4px; }
  .bar-lbl { font-size: 10px; color: ${muted}; font-weight: 600; }
  .plan-list { display: grid; gap: 12px; }
  .plan-row { display: grid; gap: 6px; font-size: 12.5px; }
  .plan-head { display: flex; justify-content: space-between; font-weight: 700; }
  .track { height: 9px; border-radius: 999px; background: ${track}; overflow: hidden; }
  .fill { height: 100%; border-radius: 999px; }
  .table-wrap { overflow-x: auto; }
  table { width: 100%; border-collapse: collapse; font-size: 13px; min-width: 460px; }
  th { text-align: left; font-size: 11px; text-transform: uppercase; letter-spacing: 0.05em; color: ${muted}; padding: 10px 12px; border-bottom: 1px solid ${border}; }
  td { padding: 11px 12px; border-bottom: 1px solid ${border}; }
  tr:last-child td { border-bottom: 0; }
  .pill { font-size: 11px; font-weight: 700; padding: 3px 9px; border-radius: 999px; }
  footer { border-top: 1px solid ${border}; padding: 18px 0; font-size: 12px; color: ${muted}; display: flex; flex-wrap: wrap; gap: 8px; justify-content: space-between; }

  @media (min-width: 640px) {
    .wrap { padding: 0 24px; }
    .kpis { grid-template-columns: repeat(2, 1fr); }
    .hero { padding: 28px; }
  }
  @media (min-width: 768px) {
    .links { display: flex; }
    .btn-cta { display: inline-flex; }
    .menu-btn { display: none; }
    .drawer { display: none !important; }
    .hero { grid-template-columns: 1.4fr 0.6fr; align-items: center; }
    .hero-side { display: flex; justify-content: flex-end; }
  }
  @media (min-width: 1024px) {
    .kpis { grid-template-columns: repeat(4, 1fr); }
    .mid-grid { grid-template-columns: 1.5fr 1fr; }
    main { padding: 26px 0 44px; }
  }
</style>
</head>
<body>
  <header>
    <div class="rainbow"></div>
    <div class="wrap nav">
      <div class="brand">
        <span class="logo-dot">B</span>
        <span>Bloom Studio</span>
      </div>
      <nav class="links" aria-label="Demo navigation">
        <a href="#overview">Overview</a>
        <a href="#insights">Insights</a>
        <a href="#devices">Devices</a>
        <a href="#checks">Checks</a>
      </nav>
      <div class="nav-right">
        <span class="vp-badge" id="vp-readout">390px · base</span>
        <button class="btn-cta" type="button">Create</button>
        <button class="menu-btn" id="menu-toggle" type="button" aria-label="Toggle menu">☰</button>
      </div>
    </div>
    <div class="drawer" id="mobile-drawer">
      <a href="#overview">Overview</a>
      <a href="#insights">Insights</a>
      <a href="#devices">Devices</a>
      <a href="#checks">Checks</a>
    </div>
  </header>

  <main class="wrap" id="overview">
    <section class="hero">
      <div style="display:grid;gap:10px;position:relative;z-index:1;">
        <span class="eyebrow">✨ Soft Pastel Interactive Demo</span>
        <h1>Watch every card & menu adapt as you resize!</h1>
        <p class="lead">
          Drag the studio handles or switch between Phone, Tablet, and Laptop to experience smooth responsive layouts
          with zero CORS setup required.
        </p>
      </div>
      <div class="hero-side">
        <div class="hero-actions">
          <button class="btn-primary" type="button" onclick="window.scrollTo({top: 380, behavior: 'smooth'})">See Charts</button>
          <button class="btn-ghost" type="button" onclick="alert('Yay! Buttons work live inside the preview frame.')">Say Hi 👋</button>
        </div>
      </div>
    </section>

    <section class="kpis" id="insights">
      <article class="kpi kpi-lav">
        <div class="kpi-top"><span>Happy Visitors</span><span class="delta" style="color:${lavInk}">+24%</span></div>
        <div class="kpi-val" style="color:${lavInk}">48.2k</div>
        <div class="kpi-sub">Up from 38.9k last week</div>
      </article>
      <article class="kpi kpi-sky">
        <div class="kpi-top"><span>Active Projects</span><span class="delta" style="color:${skyInk}">+14%</span></div>
        <div class="kpi-val" style="color:${skyInk}">1,284</div>
        <div class="kpi-sub">94 launched today</div>
      </article>
      <article class="kpi kpi-mint">
        <div class="kpi-top"><span>Design Score</span><span class="delta" style="color:${mintInk}">A+</span></div>
        <div class="kpi-val" style="color:${mintInk}">98.4%</div>
        <div class="kpi-sub">Passed mobile & desktop</div>
      </article>
      <article class="kpi kpi-peach">
        <div class="kpi-top"><span>Load Speed</span><span class="delta" style="color:${peachInk}">Fast</span></div>
        <div class="kpi-val" style="color:${peachInk}">0.72s</div>
        <div class="kpi-sub">Smooth on every screen</div>
      </article>
    </section>

    <section class="mid-grid" id="devices">
      <article class="card">
        <div class="card-title">Weekly Screen Visits</div>
        <div class="card-sub">Every day stays bright, balanced, and readable</div>
        <div class="bars">
          <div class="bar-col"><div class="bar" style="height:44%;background:#c4b5fd"></div><span class="bar-lbl">Mon</span></div>
          <div class="bar-col"><div class="bar" style="height:64%;background:#93c5fd"></div><span class="bar-lbl">Tue</span></div>
          <div class="bar-col"><div class="bar" style="height:82%;background:#6ee7b7"></div><span class="bar-lbl">Wed</span></div>
          <div class="bar-col"><div class="bar" style="height:58%;background:#fde68a"></div><span class="bar-lbl">Thu</span></div>
          <div class="bar-col"><div class="bar" style="height:94%;background:#fdba74"></div><span class="bar-lbl">Fri</span></div>
          <div class="bar-col"><div class="bar" style="height:68%;background:#fda4af"></div><span class="bar-lbl">Sat</span></div>
          <div class="bar-col"><div class="bar" style="height:84%;background:linear-gradient(180deg,#a78bfa,#60a5fa)"></div><span class="bar-lbl">Sun</span></div>
        </div>
      </article>

      <article class="card">
        <div class="card-title">Audience by Device</div>
        <div class="card-sub">Color-coded screen share breakdown</div>
        <div class="plan-list">
          <div class="plan-row">
            <div class="plan-head"><span>Phones</span><span style="color:${lavInk}">52%</span></div>
            <div class="track"><div class="fill" style="width:52%;background:linear-gradient(90deg,#c4b5fd,#a78bfa)"></div></div>
          </div>
          <div class="plan-row">
            <div class="plan-head"><span>Tablets</span><span style="color:${skyInk}">18%</span></div>
            <div class="track"><div class="fill" style="width:18%;background:linear-gradient(90deg,#7dd3fc,#38bdf8)"></div></div>
          </div>
          <div class="plan-row">
            <div class="plan-head"><span>Laptops</span><span style="color:${mintInk}">20%</span></div>
            <div class="track"><div class="fill" style="width:20%;background:linear-gradient(90deg,#6ee7b7,#34d399)"></div></div>
          </div>
          <div class="plan-row">
            <div class="plan-head"><span>Desktops</span><span style="color:${peachInk}">10%</span></div>
            <div class="track"><div class="fill" style="width:10%;background:linear-gradient(90deg,#fdba74,#fb923c)"></div></div>
          </div>
        </div>
      </article>
    </section>

    <section class="card" id="checks">
      <div class="card-title">Friendly QA Checklist</div>
      <div class="card-sub">Tables scroll gently sideways on small screens</div>
      <div class="table-wrap">
        <table>
          <thead>
            <tr><th>Page Section</th><th>Size</th><th>Screen Type</th><th>Result</th></tr>
          </thead>
          <tbody>
            <tr><td>Hero & Menu</td><td>402 × 874</td><td><span class="pill" style="background:${lavBg};color:${lavInk}">Phone</span></td><td><span class="pill" style="background:${mintBg};color:${mintInk}">Looks great</span></td></tr>
            <tr><td>Card Grid</td><td>820 × 1180</td><td><span class="pill" style="background:${skyBg};color:${skyInk}">Tablet</span></td><td><span class="pill" style="background:${mintBg};color:${mintInk}">Looks great</span></td></tr>
            <tr><td>Charts & Nav</td><td>1512 × 982</td><td><span class="pill" style="background:${mintBg};color:${mintInk}">Laptop</span></td><td><span class="pill" style="background:${mintBg};color:${mintInk}">Looks great</span></td></tr>
            <tr><td>Wide Table</td><td>1920 × 1080</td><td><span class="pill" style="background:${peachBg};color:${peachInk}">Desktop</span></td><td><span class="pill" style="background:${mintBg};color:${mintInk}">Looks great</span></td></tr>
          </tbody>
        </table>
      </div>
    </section>

    <footer>
      <span>Bloom Studio · Built-in Pastel Demo</span>
      <span id="foot-bp">Live viewport active</span>
    </footer>
  </main>

  <script>
    (function () {
      var badge = document.getElementById('vp-readout');
      var foot = document.getElementById('foot-bp');
      var toggle = document.getElementById('menu-toggle');
      var drawer = document.getElementById('mobile-drawer');
      function update() {
        var w = window.innerWidth;
        var h = window.innerHeight;
        var bp = w >= 1536 ? '2xl' : w >= 1280 ? 'xl' : w >= 1024 ? 'lg' : w >= 768 ? 'md' : w >= 640 ? 'sm' : 'base';
        if (badge) badge.textContent = w + 'px · ' + bp;
        if (foot) foot.textContent = 'Inner size: ' + w + ' × ' + h + 'px (' + bp + ')';
      }
      if (toggle && drawer) {
        toggle.addEventListener('click', function () { drawer.classList.toggle('open'); });
      }
      window.addEventListener('resize', update);
      update();
    })();
  </script>
</body>
</html>`;
};
