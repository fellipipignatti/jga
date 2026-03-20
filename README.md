# JGA Construtora — Dashboard de Gestão

Dashboard de gestão operacional da JGA Construções, desenvolvido por **Fellipi Pereira** (Consultor de Negócios).

## Funcionalidades

- **Visão Geral** — KPIs consolidados, composição de custos, ranking de obras
- **Margens & Custos** — Análise de margem bruta por obra com gráficos interativos
- **Por Obra** — Cards detalhados por obra com filtros por disciplina e modal de detalhes
- **Déficit / Excedente** — Comparativo entre execução realizada e meta necessária
- **Evolução de Períodos** — Comparativo Dez/2025 → Mar/2026
- **Colaboradores** — Equipe alocada, custo por colaborador, distribuição por disciplina

## Estrutura

```
jga-dashboard/
├── index.html              # Visão geral (home)
├── css/
│   └── main.css            # Estilos globais (dark theme)
├── js/
│   └── main.js             # Dados e utilitários compartilhados
└── pages/
    ├── margens.html
    ├── obras.html
    ├── deficit.html
    ├── evolucao.html
    └── colaboradores.html
```

## Deploy no Railway

1. Faça o push para um repositório GitHub
2. No Railway, clique em **New Project → Deploy from GitHub**
3. Selecione o repositório
4. Railway detecta o projeto como **Static Site** automaticamente
5. Adicione a variável de ambiente (se necessário) ou use as configurações padrão
6. O site estará disponível na URL gerada pelo Railway

### Configuração Railway (opcional — `railway.toml`)

```toml
[deploy]
  startCommand = ""

[build]
  builder = "nixpacks"
```

Ou simplesmente use um servidor estático simples:

```toml
[deploy]
  startCommand = "npx serve . -p $PORT"
```

## Deploy no GitHub Pages

1. Push para GitHub
2. Vá em **Settings → Pages**
3. Source: `Deploy from a branch` → branch `main` → pasta `/ (root)`
4. Salve — o site estará em `https://seu-usuario.github.io/nome-do-repo/`

## Dados

Os dados estão em `js/main.js` no objeto `window.JGA`. Para atualizar:
- `JGA.obras` — dados por obra (custo, meta, lucro, déficit)
- `JGA.colaboradores` — equipe alocada
- `JGA.periodos` — comparativo entre períodos

---

Período de referência: **Fev–Mar 2026 · Produção 4**  
Fonte: `JGA_PROJEÇÕES_DE_SALARIO_-_4__PRODUÇÃO__FEV-MAR_RECEBIDO_ABRIL.xlsx`
