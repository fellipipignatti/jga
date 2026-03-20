<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>JGA — Déficit / Excedente</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=Syne:wght@400;500;600;700;800&family=DM+Mono:wght@300;400;500&display=swap" rel="stylesheet">
<link rel="stylesheet" href="../css/main.css">
<script src="https://cdnjs.cloudflare.com/ajax/libs/Chart.js/4.4.1/chart.umd.js"></script>
</head>
<body>

<aside class="sidebar" id="sidebar">
  <div class="sidebar-header">
    <div class="logo-mark">JGA</div>
    <div class="logo-text"><span class="logo-title">Construções</span><span class="logo-sub">Gestão Operacional</span></div>
  </div>
  <div class="sidebar-consultant">
    <div class="consultant-avatar">FP</div>
    <div class="consultant-info"><span class="consultant-name">Fellipi</span><span class="consultant-role">Consultor de Negócios</span></div>
  </div>
  <nav class="sidebar-nav">
    <div class="nav-section-label">Principal</div>
    <a href="../index.html" class="nav-item"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/></svg>Visão Geral</a>
    <div class="nav-section-label">Análise Financeira</div>
    <a href="margens.html" class="nav-item"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="22 7 13.5 15.5 8.5 10.5 2 17"/></svg>Margens & Custos</a>
    <a href="obras.html" class="nav-item"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z"/></svg>Por Obra</a>
    <a href="deficit.html" class="nav-item active"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>Déficit / Excedente</a>
    <a href="evolucao.html" class="nav-item"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/></svg>Evolução Períodos</a>
    <div class="nav-section-label">Equipe</div>
    <a href="colaboradores.html" class="nav-item"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/><circle cx="9" cy="7" r="4"/></svg>Colaboradores</a>
      <div class="nav-section-label">Dados</div>
    <a href="importar.html" class="nav-item">
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg>
      Importar Planilha
    </a>
  </nav>
  <div class="sidebar-period"><span class="period-label">Período ativo</span><span class="period-value" id="active-period-label">Fev–Mar 2026</span></div>
</aside>

<main class="main-content">
  <header class="topbar">
    <div class="topbar-left">
      <h1 class="page-title">Déficit / Excedente</h1>
      <span class="page-subtitle">Execução Jan/Fev vs meta de março · 2026</span>
    </div>
  </header>

  <section class="kpi-grid" style="margin-top:28px">
    <div class="kpi-card kpi-danger" style="animation-delay:.05s">
      <div class="kpi-label">Déficit executado total</div>
      <div class="kpi-value accent-red">−R$ 110.661</div>
      <div class="kpi-sub">Execução acumulada abaixo da meta</div>
    </div>
    <div class="kpi-card" style="animation-delay:.10s">
      <div class="kpi-label">Desvio previsão vs meta</div>
      <div class="kpi-value accent-amber">−R$ 14.255</div>
      <div class="kpi-sub">Previsão de recebimento em março</div>
    </div>
    <div class="kpi-card kpi-success" style="animation-delay:.15s">
      <div class="kpi-label">Obras com excedente</div>
      <div class="kpi-value accent-green">3</div>
      <div class="kpi-sub">Res. Jardins, G47, Alvorada Elét./Hid.</div>
    </div>
  </section>

  <!-- Chart waterfall-style -->
  <div class="card" style="margin-top:14px;animation-delay:.20s">
    <div class="card-header">
      <h2 class="card-title">Déficit executado por obra</h2>
      <span class="card-tag">Serviço realizado − meta necessária</span>
    </div>
    <div class="chart-wrap" style="height:320px">
      <canvas id="chartDeficit"></canvas>
    </div>
  </div>

  <div class="two-col" style="margin-top:14px">
    <div class="card" style="animation-delay:.25s">
      <div class="card-header"><h2 class="card-title">Previsão de recebimento vs meta</h2></div>
      <div class="chart-wrap" style="height:260px"><canvas id="chartPrevMeta"></canvas></div>
    </div>
    <div class="card" style="animation-delay:.30s">
      <div class="card-header"><h2 class="card-title">Serviço realizado Jan/Fev vs meta</h2></div>
      <div class="chart-wrap" style="height:260px"><canvas id="chartRealMeta"></canvas></div>
    </div>
  </div>

  <!-- Tabela -->
  <div class="card" style="margin-top:14px;animation-delay:.35s;padding:0;overflow:hidden">
    <div class="card-header" style="padding:18px 24px 0"><h2 class="card-title">Detalhamento completo</h2></div>
    <div class="table-wrap">
      <table>
        <thead>
          <tr>
            <th>Obra</th>
            <th class="td-right">Prev. receb. Março</th>
            <th class="td-right">Realizado Jan/Fev</th>
            <th class="td-right">Déficit projetado</th>
            <th class="td-right">Déficit executado</th>
            <th>Situação</th>
          </tr>
        </thead>
        <tbody id="deficit-tbody"></tbody>
        <tfoot>
          <tr>
            <td style="font-weight:700;color:var(--text-primary)">TOTAL</td>
            <td class="td-right td-mono" style="color:var(--accent-blue)">R$ 529.245</td>
            <td class="td-right td-mono" style="color:var(--accent-blue)">R$ 432.839</td>
            <td class="td-right td-mono" style="color:var(--accent-amber)">−R$ 14.255</td>
            <td class="td-right td-mono" style="color:var(--accent-red);font-weight:700">−R$ 110.661</td>
            <td></td>
          </tr>
        </tfoot>
      </table>
    </div>
  </div>

  <div class="alert-strip" style="animation-delay:.40s;margin-top:14px">
    <div class="alert-icon"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg></div>
    <div class="alert-text"><strong>São Giusto 2 — Catel:</strong> maior déficit executado (−R$ 60.000), com serviço realizado zerado em Jan/Fev. Requer ação imediata para regularização da execução e medição.</div>
  </div>

  <footer class="page-footer">Dashboard JGA · Consultor Fellipi Pereira · Produção 4 · Fev–Mar 2026</footer>
</main>

<script src="../js/data.js"></script>
<script src="../js/main.js"></script>
<script>
document.addEventListener('DOMContentLoaded', () => {
  const O = JGA.getObras();
  const labels = O.map(o => o.obra.split(' - ')[0]);

  // Tabela
  const tb = document.getElementById('deficit-tbody');
  O.forEach(o => {
    const s = JGA.statusDeficit(o.defExec);
    const tr = document.createElement('tr');
    const colorP = o.defProj >= 0 ? 'var(--accent-green)' : 'var(--accent-amber)';
    const colorE = o.defExec >= 0 ? 'var(--accent-green)' : 'var(--accent-red)';
    tr.innerHTML = `
      <td class="td-obra">${o.obra}</td>
      <td class="td-right td-mono">${JGA.fmt(o.prev)}</td>
      <td class="td-right td-mono">${JGA.fmt(o.realizado)}</td>
      <td class="td-right td-mono" style="color:${colorP}">${JGA.fmt(o.defProj)}</td>
      <td class="td-right td-mono" style="color:${colorE};font-weight:600">${JGA.fmt(o.defExec)}</td>
      <td><span class="badge ${s.cls}">${s.label}</span></td>
    `;
    tb.appendChild(tr);
  });

  // Chart deficit
  new Chart(document.getElementById('chartDeficit'), {
    type: 'bar',
    data: {
      labels,
      datasets: [{
        label: 'Déficit executado',
        data: O.map(o => o.defExec),
        backgroundColor: O.map(o => o.defExec >= 0 ? 'rgba(29,158,117,.55)' : 'rgba(226,75,74,.55)'),
        borderColor:     O.map(o => o.defExec >= 0 ? '#1D9E75' : '#E24B4A'),
        borderWidth: 1, borderRadius: 4
      }]
    },
    options: {
      responsive:true, maintainAspectRatio:false,
      plugins:{ legend:{display:false}, tooltip:{ callbacks:{ label: c => JGA.fmt(c.parsed.y) } } },
      scales:{
        x:{ticks:{color:'#8b91a8',font:{size:10},maxRotation:30},grid:{color:'rgba(255,255,255,.04)'}},
        y:{ticks:{color:'#8b91a8',font:{size:10},callback:v=>(v<0?'−':'')+'R$'+Math.abs(Math.round(v/1000))+'k'},grid:{color:'rgba(255,255,255,.04)'}}
      }
    }
  });

  // Chart prev vs meta
  new Chart(document.getElementById('chartPrevMeta'), {
    type:'bar',
    data:{
      labels,
      datasets:[
        { label:'Meta',            data:O.map(o=>o.meta),  backgroundColor:'rgba(59,139,212,.3)', borderColor:'#3B8BD4', borderWidth:1, borderRadius:3 },
        { label:'Prev. receb.',    data:O.map(o=>o.prev),  backgroundColor:'rgba(239,159,39,.5)', borderColor:'#EF9F27', borderWidth:1, borderRadius:3 },
      ]
    },
    options:{responsive:true,maintainAspectRatio:false,
      plugins:{legend:{display:true,labels:{color:'#8b91a8',font:{size:11},boxWidth:10}}},
      scales:{x:{ticks:{color:'#8b91a8',font:{size:9},maxRotation:30},grid:{color:'rgba(255,255,255,.04)'}},
              y:{ticks:{color:'#8b91a8',font:{size:10},callback:v=>'R$'+Math.round(v/1000)+'k'},grid:{color:'rgba(255,255,255,.04)'}}}
    }
  });

  // Chart real vs meta
  new Chart(document.getElementById('chartRealMeta'), {
    type:'bar',
    data:{
      labels,
      datasets:[
        { label:'Meta',        data:O.map(o=>o.meta),      backgroundColor:'rgba(59,139,212,.3)', borderColor:'#3B8BD4', borderWidth:1, borderRadius:3 },
        { label:'Realizado',   data:O.map(o=>o.realizado), backgroundColor:'rgba(29,158,117,.5)', borderColor:'#1D9E75', borderWidth:1, borderRadius:3 },
      ]
    },
    options:{responsive:true,maintainAspectRatio:false,
      plugins:{legend:{display:true,labels:{color:'#8b91a8',font:{size:11},boxWidth:10}}},
      scales:{x:{ticks:{color:'#8b91a8',font:{size:9},maxRotation:30},grid:{color:'rgba(255,255,255,.04)'}},
              y:{ticks:{color:'#8b91a8',font:{size:10},callback:v=>'R$'+Math.round(v/1000)+'k'},grid:{color:'rgba(255,255,255,.04)'}}}
    }
  });
});
</script>
</body>
</html>
