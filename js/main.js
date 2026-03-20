// JGA Dashboard — main.js
// Data extracted from: JGA_PROJEÇÕES_DE_SALARIO_-_4__PRODUÇÃO__FEV-MAR_RECEBIDO_ABRIL.xlsx

window.JGA = {};

// ── Dataset ──────────────────────────────────────────────
JGA.obras = [
  { obra:'Residencial Jardins - ATEC',      contratante:'ATEC',     disciplina:'Misto',    custo:37164.97, meta:52000,  lucro:2600,  custoFixo:3900,  custoVar:5200,  caucao:2600,  simples:0,    prev:93000,   realizado:85000, defProj:41000,  defExec:33000  },
  { obra:'Guará - Imangai',                 contratante:'Imangai',  disciplina:'Elétrica', custo:30683.26, meta:55000,  lucro:2750,  custoFixo:4125,  custoVar:5500,  caucao:2750,  simples:6600, prev:19000,   realizado:35000, defProj:-36000, defExec:-20000 },
  { obra:'Nakazone - Imangai',              contratante:'Imangai',  disciplina:'Elétrica', custo:10804.49, meta:19000,  lucro:950,   custoFixo:1425,  custoVar:1900,  caucao:950,   simples:2280, prev:15000,   realizado:15000, defProj:-4000,  defExec:-4000  },
  { obra:'Parque dos Sonhos - YRJ Elétrica',contratante:'YRJ',      disciplina:'Elétrica', custo:33306.46, meta:58000,  lucro:2900,  custoFixo:4350,  custoVar:5800,  caucao:2900,  simples:6960, prev:43516,   realizado:44000, defProj:-14484, defExec:-14000 },
  { obra:'Parque dos Sonhos - YRJ Hidráulica',contratante:'YRJ',    disciplina:'Hidráulica',custo:26767.24,meta:47500, lucro:2375,  custoFixo:3562,  custoVar:4750,  caucao:2375,  simples:5700, prev:46748,   realizado:47000, defProj:-752,   defExec:-500   },
  { obra:'G47 Cristalino - Imangai',        contratante:'Imangai',  disciplina:'Elétrica', custo:29107.07, meta:52000,  lucro:2600,  custoFixo:3900,  custoVar:5200,  caucao:2600,  simples:6240, prev:54237,   realizado:35000, defProj:2237,   defExec:-17000 },
  { obra:'Alvorada - TEAR Elétrica',        contratante:'TEAR',     disciplina:'Elétrica', custo:66315.38, meta:110000, lucro:5500,  custoFixo:8250,  custoVar:11000, caucao:5500,  simples:13200,prev:116622,  realizado:83234, defProj:6622,   defExec:-26766 },
  { obra:'Alvorada - TEAR Hidráulica',      contratante:'TEAR',     disciplina:'Hidráulica',custo:45244.66,meta:82000, lucro:4100,  custoFixo:6150,  custoVar:8200,  caucao:4100,  simples:9840, prev:84822,   realizado:68721, defProj:2822,   defExec:-13279 },
  { obra:'Alvaro Neto - Fasson',            contratante:'Fasson',   disciplina:'Misto',    custo:4175.07,  meta:8000,   lucro:400,   custoFixo:600,   custoVar:800,   caucao:400,   simples:960,  prev:5300,    realizado:4884,  defProj:-2700,  defExec:-3116  },
  { obra:'São Giusto 2 - Catel',            contratante:'Catel',    disciplina:'Elétrica', custo:31436.12, meta:60000,  lucro:3000,  custoFixo:4500,  custoVar:6000,  caucao:3000,  simples:7200, prev:36000,   realizado:0,     defProj:-24000, defExec:-60000 },
];

JGA.colaboradores = [
  { nome:'Adriano Anselmo Ferreira',   empresa:'PGA', funcao:'Meio Oficial de Hidráulica',  disciplina:'Hidráulica', obra:'Parque dos Sonhos - YRJ',  total:4720.71,  mensal:3763.46 },
  { nome:'Alberto da Silva Santos',    empresa:'PGA', funcao:'Ajudante',                    disciplina:'Geral',      obra:'Alvorada - TEAR',          total:4378.35,  mensal:3502.10 },
  { nome:'Antonio Carlos Barros',      empresa:'PGA', funcao:'Oficial A de Hidráulica',     disciplina:'Hidráulica', obra:'Parque dos Sonhos - YRJ',  total:5636.82,  mensal:4462.84 },
  { nome:'Antonio Rodrigues da Silva', empresa:'PGA', funcao:'Encarregado Elétrica D',      disciplina:'Elétrica',   obra:'São Giusto 2',             total:7345.43,  mensal:5767.22 },
  { nome:'Atanilde Bezerra Silva',     empresa:'PGA', funcao:'Oficial Líder Hidráulica',    disciplina:'Hidráulica', obra:'São Giusto 2',             total:6521.24,  mensal:5138.02 },
  { nome:'Erasmo Antonio Mendes',      empresa:'PGA', funcao:'Oficial Líder Hidráulica',    disciplina:'Hidráulica', obra:'Alvorada - TEAR',          total:6521.24,  mensal:5138.02 },
  { nome:'Erivelton Henrique Paes',    empresa:'PGA', funcao:'Ajudante',                    disciplina:'Geral',      obra:'Alvorada - TEAR',          total:4378.35,  mensal:3502.10 },
  { nome:'Gleydson Rodrigues',         empresa:'PGA', funcao:'Encarregado Elétrica C',      disciplina:'Elétrica',   obra:'G47 Cristalino',           total:8248.87,  mensal:6456.92 },
  { nome:'Jenilson Gomes Santos',      empresa:'PGA', funcao:'Meio Oficial de Elétrica',    disciplina:'Elétrica',   obra:'Parque dos Sonhos - YRJ',  total:4720.71,  mensal:3763.46 },
  { nome:'João Francisco F. Soares',   empresa:'PGA', funcao:'Oficial A de Hidráulica',     disciplina:'Hidráulica', obra:'São Giusto 2',             total:5636.82,  mensal:4462.84 },
  { nome:'Joderlanio de Oliveira',     empresa:'PGA', funcao:'Oficial Líder Hidráulica',    disciplina:'Hidráulica', obra:'Parque dos Sonhos - YRJ',  total:7021.24,  mensal:5638.02 },
];

JGA.periodos = {
  dez: { label:'Dez/2025', meta:436500, custo:289274, lucro:0,     deficit:-436500 },
  jan: { label:'Jan/2026', meta:436500, custo:289274, lucro:0,     deficit:-436500 },
  fev: { label:'Fev/2026', meta:490000, custo:310000, lucro:0,     deficit:-180000 },
  mar: { label:'Mar/2026', meta:543500, custo:344686, lucro:27175, deficit:-110661 },
};

// ── Helpers ──────────────────────────────────────────────
JGA.fmt = (n) => {
  const abs = Math.abs(n);
  const str = abs.toLocaleString('pt-BR', { minimumFractionDigits: 0, maximumFractionDigits: 0 });
  return (n < 0 ? '−R$ ' : 'R$ ') + str;
};

JGA.pct = (n, d) => d > 0 ? ((n / d) * 100).toFixed(1) + '%' : '—';

JGA.margem = (o) => o.meta > 0 ? (o.meta - o.custo) / o.meta : 0;

JGA.statusMargem = (m) => {
  if (m > 0.15) return { label:'Saudável', cls:'badge-success' };
  if (m > 0)    return { label:'Atenção',  cls:'badge-warning' };
  return              { label:'Crítico',  cls:'badge-danger'  };
};

JGA.statusDeficit = (d) => {
  if (d >= 0)       return { label:'Excedente',    cls:'badge-success' };
  if (d > -10000)   return { label:'Leve déficit', cls:'badge-warning' };
  return                   { label:'Déficit alto', cls:'badge-danger'  };
};

// ── Sidebar toggle ────────────────────────────────────────
function toggleSidebar() {
  document.getElementById('sidebar').classList.toggle('open');
}

// ── Active nav link ───────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  const path = window.location.pathname;
  document.querySelectorAll('.nav-item').forEach(a => {
    a.classList.remove('active');
    if (a.getAttribute('href') && path.endsWith(a.getAttribute('href').replace('./', ''))) {
      a.classList.add('active');
    }
  });
});
