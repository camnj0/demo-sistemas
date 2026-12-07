/* Gerado de painel-indicadores/frontend/demo/servidor-demo.mjs para rodar no navegador (demo). */
(function(){
const process={env:{}};
const fileURLToPath=(u)=>"", extname=(p)=>"", join=(...a)=>a.join("/"), normalize=(p)=>p, readFile=async()=>{throw new Error("x")};
// Servidor de dados fictícios para desenvolver o front sem Java nem Oracle. Imita a API do backend no modo demo
// (mesmos painéis e portlets do db/demo) e guarda as edições em memória.
// Uso: npm run build && npm run demo-api  →  http://localhost:8099/?usuario=DEMO
// (ou: npm run demo-api em um terminal e API=http://localhost:8099 npm run dev em outro)





const PORTA = Number(process.env.PORTA || 8099)
const GRUPOS = [{ id: 1, nome: 'Paineis (MV)', origemMv: 7, membros: ['DEMO'] }]
const REGRAS = {}
const DIC = {
  ATENDIME: ['CD_ATENDIMENTO', 'CD_PACIENTE', 'DT_ATENDIMENTO', 'HR_ATENDIMENTO', 'TP_ATENDIMENTO', 'CD_MULTI_EMPRESA', 'CD_ORI_ATE', 'DT_ALTA'],
  PACIENTE: ['CD_PACIENTE', 'NM_PACIENTE', 'DT_NASCIMENTO', 'TP_SEXO'],
  ORI_ATE: ['CD_ORI_ATE', 'DS_ORI_ATE'],
}
const DIST = ""

// ------------------------------------------------------------------ cadastro (igual ao db/demo)

const col = (posicao, nome, rotulo, alinhamento = null, largura = null, tamanhoFonte = null, oculta = false) => ({
  posicao, nome, rotulo, alinhamento, largura, tamanhoFonte, corFundo: null, corFonte: null, mascara: null, oculta, soma: false,
})
const vis = (tipo, categoria, valores) => ({ tipo, categoria, valores, serie: null, horizontal: false, empilhado: false, sufixo: null, casas: 0 })
const par = (posicao, nome, pergunta, tipo, multiplo = false, padrao = null, listaId = null) => ({ posicao, nome, pergunta, tipo, multiplo, padrao, listaId })
const datas = [par(0, 'inicio', 'Início', 'DATA'), par(1, 'fim', 'Fim', 'DATA')]
const origem = (p) => par(p, 'origem', 'Origem', 'LISTA', true, '128,129', 1)

const listas = [
  { id: 1, nome: 'Origens', sql: "select o.cd_ori_ate, o.ds_ori_ate from dbamv.ori_ate o where sn_ativo = 'S' order by 2", colunaValor: 0, colunaRotulo: 1, origemMv: 229 },
  { id: 2, nome: 'Fila Senha', sql: 'select f.cd_fila_senha, f.ds_fila from dbamv.fila_senha f order by 2', colunaValor: 0, colunaRotulo: 1, origemMv: 230 },
]
const opcoesLista = {
  1: [['128', 'EMP: 1 - PS ADULTO'], ['129', 'EMP: 1 - PS PEDIÁTRICO'], ['126', 'EMP: 5 - PA ARACRUZ'], ['138', 'EMP: 3 - CARDIOLOGIA']],
  2: [['229', 'EMP: 1 - ACOLHIMENTO'], ['214', 'EMP: 1 - CLASSIFICAÇÃO'], ['215', 'EMP: 1 - CONSULTÓRIO'], ['217', 'EMP: 1 - MEDICAÇÃO']],
}

const base = { descricao: null, grupo: 'PS', exibirCabecalho: true, htmlCompativel: false, origemMv: null, desvinculadoMv: false, detalhe: null, formatacoes: [] }
const portlets = [
  { ...base, id: 1, titulo: 'Painel Assistencial PS', grupo: 'Paineis Assistenciais', htmlCompativel: true, origemMv: 2492,
    sql: 'select cd_cor_referencia, cor, cd_atendimento, nome_paciente, tempo, det, che, lab, img, par, swab, ecg, sala, internacao from (...) where a.cd_ori_ate in #origem# and fs.cd_fila_senha in #filasenha#',
    visualizacao: null, detalhe: { portletId: 7, titulo: 'Prescrições do atendimento', parametros: { atendimento: 'CD_ATENDIMENTO' } },
    colunas: [col(0, 'CD_COR_REFERENCIA', 'CD_COR_REFERENCIA', null, null, null, true), col(1, 'COR', 'CLASS', 'center', 70), col(2, 'CD_ATENDIMENTO', 'CD_ATENDIMENTO', null, null, null, true),
      col(3, 'NOME_PACIENTE', 'Paciente', null, 400), col(4, 'TEMPO', 'TEMPO', 'center', 70, 15), col(5, 'DET', 'DET', 'center', 70, null, true), col(6, 'CHE', 'MED', 'center', 70),
      col(7, 'LAB', 'LAB', 'center', 70), col(8, 'IMG', 'IMG', 'center', 70), col(9, 'PAR', 'PAR', 'center', 70), col(10, 'SWAB', 'SWAB', 'center', 70), col(11, 'ECG', 'ECG', 'center', 70),
      col(12, 'SALA', 'SALA', 'center', 70), col(13, 'INTERNACAO', 'INT', 'center', 70)],
    parametros: [par(0, 'origem', 'Informe a Origem:', 'LISTA', true, null, 1), par(1, 'filasenha', 'Informe a Fila:', 'LISTA', true, null, 2)] },
  { ...base, id: 60, titulo: 'Taxa de Ocupação Hospital', grupo: 'Atendimento', origemMv: 2457, descricao: 'Taxa de Ocupação Hospital para uso no dash board de velocimetro.',
    sql: "select sum(leitosocupados) totalocupa, sum(totalleitoshospitalar) totalleitos, round(...) || '%' totaltaxaocup /*demo:ocupacao*/ from (...)",
    visualizacao: vis('LINHA', 'TOTALOCUPA', ['TOTALLEITOS']), colunas: [], parametros: [] },
  { ...base, id: 61, titulo: 'Taxa Ocupação Maternidade', sql: 'select unidade, leitos, manut, acomp, ocupados, ocupacao /*demo:ocupmu*/ from dual', visualizacao: null,
    colunas: [col(0, 'UNIDADE', 'Unidade'), col(1, 'LEITOS', 'Leitos', 'center'), col(2, 'MANUT', 'Manutenção', 'center'), col(3, 'ACOMP', 'Acompanhante', 'center'), col(4, 'OCUPADOS', 'Ocupados', 'center'), col(5, 'OCUPACAO', 'Ocupação', 'center')], parametros: [] },
  { ...base, id: 62, titulo: 'Internações - Pacientes com maior estadia Maternidade', sql: 'select setor, leito, atend, paciente, idade, cid, prestador, leito_atual, dias, previsao /*demo:estadia*/ from dual', visualizacao: null,
    colunas: [col(0, 'SETOR', 'Setor'), col(1, 'LEITO', 'Leito'), col(2, 'ATEND', 'Atend'), col(3, 'PACIENTE', 'Paciente'), col(4, 'IDADE', 'Idade', 'center'), col(5, 'CID', 'Cid'), col(6, 'PRESTADOR', 'Prestador'), col(7, 'LEITO_ATUAL', 'Leito atual'), col(8, 'DIAS', 'Dias', 'center'), col(9, 'PREVISAO', 'Previsão de alta')], parametros: [] },
  { ...base, id: 2, titulo: 'Quantidade de Checagem - PS', grupo: 'Paineis Assistenciais', exibirCabecalho: false, htmlCompativel: true, origemMv: 2871,
    sql: "select '<div class=\"card\">' || lab || '</div>' PAINEL_PS from dual", visualizacao: null, colunas: [col(0, 'PAINEL_PS', 'PAINEL_PS')], parametros: [] },
  { ...base, id: 3, titulo: 'Indicadores do período', sql: 'select indicador, valor /*demo:indicadores*/ from dual where dt between to_date(#inicio#) and to_date(#fim#) and cd_origem in #origem#',
    visualizacao: vis('INDICADOR', 'INDICADOR', ['VALOR']), colunas: [], parametros: [...datas, origem(2)] },
  { ...base, id: 4, titulo: 'Atendimentos por classificação', sql: 'select classificacao, qtd, tempo_medio /*demo:classificacao*/ from dual where dt between to_date(#inicio#) and to_date(#fim#) and cd_origem in #origem#',
    visualizacao: vis('BARRAS', 'CLASSIFICACAO', ['QTD']), colunas: [col(0, 'CLASSIFICACAO', 'Classificação'), col(1, 'QTD', 'Atendimentos', 'right'), col(2, 'TEMPO_MEDIO', 'Tempo médio (min)', 'right')],
    parametros: [...datas, origem(2)] },
  { ...base, id: 5, titulo: 'Chegadas por hora', sql: 'select hora, hoje, media_30_dias /*demo:hora*/ from dual where cd_origem in #origem#',
    visualizacao: vis('LINHA', 'HORA', ['HOJE', 'MEDIA_30_DIAS']), colunas: [col(0, 'HORA', 'Hora'), col(1, 'HOJE', 'Hoje', 'right'), col(2, 'MEDIA_30_DIAS', 'Média 30 dias', 'right')], parametros: [origem(0)] },
  { ...base, id: 6, titulo: 'Desfecho dos atendimentos', sql: 'select desfecho, qtd /*demo:desfecho*/ from dual where dt between to_date(#inicio#) and to_date(#fim#) and cd_origem in #origem#',
    visualizacao: vis('ROSCA', 'DESFECHO', ['QTD']), colunas: [], parametros: [...datas, origem(2)] },
  { ...base, id: 7, titulo: 'Prescrições do atendimento', htmlCompativel: true, sql: 'select cd_atendimento, cd_pre_med, hora, item, situacao /*demo:prescricoes*/ from dual where cd_atendimento = #atendimento#',
    visualizacao: null, colunas: [col(0, 'CD_ATENDIMENTO', 'Atendimento', null, 110, null, true), col(1, 'CD_PRE_MED', 'Prescrição', 'center', 110), col(2, 'HORA', 'Hora', 'center', 70), col(3, 'ITEM', 'Item'), col(4, 'SITUACAO', 'Situação', 'center', 110)],
    parametros: [par(0, 'atendimento', 'Atendimento', 'TEXTO')],
    formatacoes: [{ posicaoColuna: null, corFundo: '#fff8e1', corFonte: null, criterios: [{ campo: 'SITUACAO', operador: 'contem', valor: 'Pendente', logico: null }] }] },
]

const item = (id, abaId, portletId, coluna, posicao, extra = {}) => ({
  id, abaId, portletId, titulo: null, coluna, posicao, atualizacaoSeg: null, paginacaoAuto: false, linhasPagina: null, tempoPaginacaoSeg: null, parametros: {}, origemMv: null, ...extra,
})
const paineis = [
  { id: 1, titulo: 'TV Assistencial PS', alternarAbas: true, tempoAlternarSeg: 120, origemMv: 454, desvinculadoMv: false, filtros: [], abas: [
    { id: 1, painelId: 1, titulo: 'Painel Assistencial PS', posicao: 0, atualizacaoSeg: 301, colunas: [74.814, 25.186], origemMv: 23855, itens: [
      item(1, 1, 1, 0, 0, { titulo: 'Painel Assistencial PS', paginacaoAuto: true, linhasPagina: 10, tempoPaginacaoSeg: 60, parametros: { origem: ['128', '129'], filasenha: ['229', '214'] }, origemMv: 62540 }),
      item(2, 1, 2, 1, 1, { titulo: 'Quantidade de Checagem - PS', origemMv: 62561 }),
    ] },
    { id: 2, painelId: 1, titulo: 'Somente pacientes', posicao: 1, atualizacaoSeg: 301, colunas: [100], origemMv: null, itens: [
      item(3, 2, 1, 0, 0, { titulo: 'Pacientes do PS', paginacaoAuto: true, linhasPagina: 12, tempoPaginacaoSeg: 30 }),
    ] },
    { id: 9, painelId: 1, titulo: 'Internações Maternidade', posicao: 2, atualizacaoSeg: 600, colunas: [63.238, 36.762], origemMv: null, itens: [
      item(20, 9, 61, 0, 0, { titulo: 'Taxa Ocupação Maternidade' }),
      item(21, 9, 62, 1, 0, { titulo: 'Internações - Pacientes com maior estadia Maternidade' }),
    ] },
  ] },
  { id: 2, titulo: 'Indicadores do PS', alternarAbas: false, tempoAlternarSeg: null, origemMv: null, desvinculadoMv: false,
    filtros: [
      { posicao: 0, nome: 'inicio', rotulo: 'De', tipo: 'DATA', multiplo: false, padrao: 'inicio_mes', listaId: null },
      { posicao: 1, nome: 'fim', rotulo: 'Até', tipo: 'DATA', multiplo: false, padrao: 'hoje', listaId: null },
      { posicao: 2, nome: 'origem', rotulo: 'Origem', tipo: 'LISTA', multiplo: true, padrao: '128,129', listaId: 1 },
    ],
    abas: [
      { id: 3, painelId: 2, titulo: 'Visão geral', posicao: 0, atualizacaoSeg: 300, colunas: [24, 46, 30], origemMv: null, itens: [
        item(4, 3, 3, 0, 0), item(5, 3, 4, 1, 0), item(6, 3, 5, 1, 1), item(7, 3, 6, 2, 0)] },
      { id: 4, painelId: 2, titulo: 'Pacientes', posicao: 1, atualizacaoSeg: 120, colunas: [100], origemMv: null, itens: [
        item(8, 4, 1, 0, 0, { titulo: 'Pacientes no PS (clique para ver as prescrições)', parametros: { filasenha: ['229', '214'] } })] },
    ] },
]
let proximoId = 100
paineis[0].sincronizadoEm = new Date().toISOString()
const paginasMv = [
  { cdPagina: 454, titulo: 'TV Assistencial PS', alternarAbas: true },
  { cdPagina: 460, titulo: 'TV Assistencial PS Pediátrico', alternarAbas: true },
  { cdPagina: 471, titulo: 'TV Farmácia PS', alternarAbas: false },
]

// ------------------------------------------------------------------ dados fictícios

let semente = 7
const rnd = (n) => { semente = (semente * 16807) % 2147483647; return semente % n }
const p2 = (n) => String(n).padStart(2, '0')
const NOMES = ['PACIENTE DEMO 01', 'PACIENTE DEMO 02', 'PACIENTE DEMO 03', 'PACIENTE DEMO 04', 'PACIENTE DEMO 05', 'PACIENTE DEMO 06', 'PACIENTE DEMO 07', 'PACIENTE DEMO 08', 'PACIENTE DEMO 09', 'PACIENTE DEMO 10', 'PACIENTE DEMO 11', 'PACIENTE DEMO 12', 'PACIENTE DEMO 13', 'PACIENTE DEMO 14', 'PACIENTE DEMO 15', 'PACIENTE DEMO 16', 'PACIENTE DEMO 17', 'PACIENTE DEMO 18']
const MEDICOS = ['MEDICO DEMO A', 'MEDICO DEMO B', 'MEDICO DEMO C']
const CORES = ['VERMELHO', 'LARANJA', 'AMARELO', 'AMARELO', 'AMARELO', 'VERDE', 'VERDE', 'AZUL']
const CIDS = ['J00', 'R51', 'S923', 'N300', 'R104', 'B349', 'K297', 'M545', 'R50']
const esp = '&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;'
const botao = {
  VERMELHO: `<button type="button" class="btn btn-danger btn-sm ">${esp}</button>`, VERDE: `<button type="button" class="btn btn-success btn-sm ">${esp}</button>`,
  AMARELO: `<button type="button" class="btn btn-warning btn-sm ">${esp}</button>`, AZUL: `<button type="button" class="btn btn-primary btn-sm ">${esp}</button>`,
  LARANJA: `<button type="button" class="btn btn-warning btn-sm" style="background-color: orange">${esp}</button>`,
}
const ordemCor = { VERMELHO: 1, LARANJA: 2, AMARELO: 3, VERDE: 4, AZUL: 5 }
const pend = (c, ic) => rnd(c) ? '<br>' : `<span style="font-size:24px;color:red;"><i class="${ic}"></i></span><br>${p2(rnd(2))}:${p2(rnd(60))}:${p2(rnd(60))}`

// Mesmo sorteio para indicadores, classificação e desfecho (só origem + tamanho do período): os totais batem.
function periodo(binds) {
  const datas = binds.filter((b) => /^\d{2}\/\d{2}\/\d{4}$/.test(b))
  const outros = binds.filter((b) => !/^\d{2}\/\d{2}\/\d{4}$/.test(b)).sort()
  const data = (t) => { const [d, m, a] = t.split('/').map(Number); return new Date(a, m - 1, d) }
  const dias = datas.length >= 2 ? Math.max(1, Math.round((data(datas[1]) - data(datas[0])) / 86400000) + 1) : 1
  let sem = (Math.floor(Date.now() / 300000) * 31 + dias + outros.join(',').split('').reduce((h, c) => (h * 31 + c.charCodeAt(0)) % 2147483647, 7)) % 2147483647 || 1
  const aleat = () => { sem = (sem * 16807) % 2147483647; return (sem % 10000) / 10000 }
  const escala = dias * Math.max(1, outros.length) * 0.5
  const classificacao = [1, 6, 24, 20, 4].map((b) => Math.round(b * escala * (0.8 + aleat() * 0.4)))
  const total = classificacao.reduce((a, b) => a + b, 0)
  const internacao = Math.round(total * (0.07 + aleat() * 0.04))
  const transferencia = Math.round(total * (0.01 + aleat() * 0.02))
  const evasao = Math.round(total * (0.01 + aleat() * 0.015))
  return { classificacao, total, desfecho: [total - internacao - transferencia - evasao, internacao, transferencia, evasao] }
}

function gerar(sql, binds) {
  const s = sql.toLowerCase()
  semente = 7 + Math.floor(Date.now() / 300000) + binds.reduce((n, b, i) => n + String(b).split('').reduce((h, c) => (h * 31 + c.charCodeAt(0)) % 9973, 7) * (i + 7), 0)
  for (let k = 0; k < 5; k++) rnd(2)
  const r = (colunas, linhas) => ({ colunas, linhas })
  if (binds.indexOf('__vazio__') >= 0) return r(['VAZIO'], [])
  if (s.includes('painel_pauv')) {
    const card = (t, ic, n, h) => `<div class="col-md-6 text-center"><div class="card mb-4 shadow-sm"><div class="card-header"><h4 class="my-0 font-weight-normal">${t}</h4></div><div class="card-body"><h1> <i class="fas ${ic} text-primary"></i>&nbsp;&nbsp;&nbsp;${n}</h1><button type="button" class="btn btn-lg btn-block btn-outline-primary">${h}</button></div></div></div>`
    return r(['PAINEL_PS'], [[`<div class="mt-5 container-fluid"></div><div class="row " style="font-size:32px; font-weight: bold;">${card('Laboratorio', 'fa-flask', 9, '04:08:06')}${card('Imagem', 'fa-radiation', 3, '00:54:06')}</div>`]])
  }
  if (s.includes('nome_paciente')) {
    const linhas = NOMES.map((nome, i) => {
      const cor = CORES[rnd(CORES.length)]
      const atd = 13665690 + i * 137 + rnd(50)
      const presc = Array.from({ length: 1 + rnd(4) }, () => 12722375 + rnd(900)).join(', ')
      const n = `<span class=" font-weight-bold text-success " style="font-size:16px;">${atd} - ${nome}  -  Presc: ${presc}</span>&nbsp;&nbsp;&nbsp;&nbsp;` +
        (rnd(6) === 0 ? '<span class="badge badge-danger">SEPSE</span>' : '') +
        `<br><br><i class="fas fa-notes-medical" style="font-size:14px;color:green">&nbsp;</i>${CIDS[rnd(CIDS.length)]}&nbsp;&nbsp;<i class="fas fa-user-md" style="font-size:14px;color:green">&nbsp;</i> Dr.(a) ${MEDICOS[rnd(3)]}&nbsp;&nbsp;<i class="fas fa-receipt" style="font-size:14px;color:green">&nbsp;</i>CG00${40 + i}`
      return [String(ordemCor[cor]), botao[cor], String(atd), n, `${p2(rnd(5))}:${p2(rnd(60))}`, null, pend(3, 'fas fa-pills'), pend(2, 'fas fa-flask'), pend(4, 'fas fa-radiation'),
        pend(7, 'fas fa-comments'), pend(9, 'fas fa-vial'), pend(6, 'fas fa-heartbeat'),
        rnd(5) === 0 ? '<span style="font-size:24px;color:red;"><i class="fas fa-user-nurse"></i></span>' : null,
        rnd(6) === 0 ? '<span style="font-size:24px;color:red;"><i class="fas fa-bed"></i></span>' : null]
    }).sort((a, b) => a[0] - b[0])
    return r(['CD_COR_REFERENCIA', 'COR', 'CD_ATENDIMENTO', 'NOME_PACIENTE', 'TEMPO', 'DET', 'CHE', 'LAB', 'IMG', 'PAR', 'SWAB', 'ECG', 'SALA', 'INTERNACAO'], linhas)
  }
  if (s.includes('demo:ocupacao')) { const oc = 150 + rnd(70); return r(['TOTALOCUPA', 'TOTALLEITOS', 'TOTALTAXAOCUP'], [[oc, 230, (Math.round((oc / 230) * 10000) / 100).toFixed(2).replace('.', ',') + '%']]) }
  if (s.includes('demo:ocupmu')) return r(['UNIDADE', 'LEITOS', 'MANUT', 'ACOMP', 'OCUPADOS', 'OCUPACAO'], [['MATERNIDADE 6º ANDAR', 13, 1, 0, 7, '53,85%'], ['MATERNIDADE 5º ANDAR', 21, 0, 0, 14, '66,67%'], ['UTI NEONATAL', 18, 0, 0, 11, '61,11%'], ['MATERNIDADE 2º ANDAR', 2, 0, 0, 1, '50%']])
  if (s.includes('demo:estadia')) return r(['SETOR', 'LEITO', 'ATEND', 'PACIENTE', 'IDADE', 'CID', 'PRESTADOR', 'LEITO_ATUAL', 'DIAS', 'PREVISAO'], NOMES.slice(0, 9).map((n, i) => ['UTI NEONATAL', 'UTINMR' + (10 + i), String(13268730 + i * 91731), 'RN ' + n, 0, i % 2 ? 'P073' : 'P229', NOMES[(i + 4) % NOMES.length], 'UTI NEONATAL - UTINMR' + (10 + i), 30 - i * 2, '2026-12-0' + (1 + (i % 8)) + ' 14:00']))
  if (s.includes('demo:indicadores')) { const q = periodo(binds); return r(['INDICADOR', 'VALOR'], [['Atendimentos no período', q.total], ['Aguardando médico agora', 5 + rnd(15)], ['Tempo médio porta-médico (min)', 25 + rnd(30)], ['Internações', q.desfecho[1]]]) }
  if (s.includes('demo:classificacao')) { const q = periodo(binds).classificacao; return r(['CLASSIFICACAO', 'QTD', 'TEMPO_MEDIO'], [['VERMELHO', q[0], 5 + rnd(5)], ['LARANJA', q[1], 12 + rnd(8)], ['AMARELO', q[2], 38 + rnd(20)], ['VERDE', q[3], 70 + rnd(40)], ['AZUL', q[4], 95 + rnd(40)]]) }
  if (s.includes('demo:hora')) return r(['HORA', 'HOJE', 'MEDIA_30_DIAS'], Array.from({ length: 24 }, (_, h) => { const b = h < 7 ? 3 : h < 11 ? 12 : h < 18 ? 16 : h < 22 ? 11 : 6; return [p2(h) + 'h', b + rnd(6), b - 2 + rnd(5)] }))
  if (s.includes('demo:desfecho')) { const d = periodo(binds).desfecho; return r(['DESFECHO', 'QTD'], [['Alta', d[0]], ['Internação', d[1]], ['Transferência', d[2]], ['Evasão', d[3]]]) }
  if (s.includes('demo:prescricoes')) {
    const itens = ['DIPIRONA 1G EV', 'SORO FISIOLÓGICO 0,9% 500ML', 'ONDANSETRONA 8MG EV', 'CEFTRIAXONA 1G EV', 'HEMOGRAMA COMPLETO', 'RX TÓRAX PA']
    return r(['CD_ATENDIMENTO', 'CD_PRE_MED', 'HORA', 'ITEM', 'SITUACAO'], Array.from({ length: 3 + rnd(4) }, () => [binds[0] || '?', String(12722375 + rnd(900)), `${p2(8 + rnd(10))}:${p2(rnd(60))}`, itens[rnd(6)], rnd(2) ? 'Checado' : '<b style="color:#c92a2a">Pendente</b>']))
  }
  if (!/^\s*(select|with)/i.test(sql.replace(/--.*$/gm, '').replace(/\/\*[\s\S]*?\*\//g, ''))) throw new Error('Só são aceitas consultas SELECT ou WITH.')
  return r(['MENSAGEM'], [['Modo demo: sem Oracle. Este SQL não tem dados fictícios.']])
}

// ------------------------------------------------------------------ regras (espelham o backend)

const hoje = () => new Date()
const fmt = (d) => p2(d.getDate()) + '/' + p2(d.getMonth() + 1) + '/' + d.getFullYear()
function resolverPadrao(p) {
  const d = hoje(); const t = (p || '').trim().toLowerCase()
  if (t === 'hoje') return fmt(d)
  if (t === 'inicio_mes') return fmt(new Date(d.getFullYear(), d.getMonth(), 1))
  if (t === 'fim_mes') return fmt(new Date(d.getFullYear(), d.getMonth() + 1, 0))
  const m = /^hoje\s*([+-])\s*(\d+)$/.exec(t)
  if (m) { d.setDate(d.getDate() + (m[1] === '-' ? -1 : 1) * Number(m[2])); return fmt(d) }
  return (p || '').trim()
}
function padroes(filtros) {
  const r = {}
  for (const f of filtros) if (f.padrao) r[f.nome.toLowerCase()] = f.multiplo ? f.padrao.split(',').map((x) => x.trim()).filter(Boolean) : [f.tipo === 'DATA' ? resolverPadrao(f.padrao) : f.padrao]
  return r
}
function valores(itemParams, filtros, tela) {
  const r = {}; Object.entries(itemParams || {}).forEach(([k, v]) => { r[k.toLowerCase()] = v })
  const p = padroes(filtros)
  for (const f of filtros) { const n = f.nome.toLowerCase(); const v = tela && tela[n]; if (v && (v.length || f.multiplo)) r[n] = v; else if (p[n]) r[n] = p[n] }
  return r
}
function binds(sql, vals) {
  const b = []
  sql.replace(/--.*$/gm, '').replace(/#([A-Za-z_]\w*)#/g, (_, n) => { const v = vals[n.toLowerCase()]; if (!v) throw new Error('Parâmetro sem valor: #' + n + '#'); b.push(...(v.length ? v : ['__vazio__'])); return '' })
  return b
}
function executar(portlet, vals) {
  const d = gerar(portlet.sql, binds(portlet.sql, vals))
  return { ...d, truncado: false, duracaoMs: 80 + rnd(200), deCache: false, geradoEm: new Date().toISOString() }
}
const portlet = (id) => portlets.find((p) => p.id === Number(id))
const visao = (p) => ({ id: p.id, titulo: p.titulo, exibirCabecalho: p.exibirCabecalho, htmlCompativel: p.htmlCompativel,
  visualizacao: p.visualizacao || vis('TABELA', null, []), detalhe: p.detalhe && p.detalhe.portletId ? { titulo: p.detalhe.titulo, parametros: p.detalhe.parametros || {} } : null,
  colunas: p.colunas, formatacoes: p.formatacoes, parametros: p.parametros.map((x) => x.nome) })
function painelVisao(p) {
  return { id: p.id, titulo: p.titulo, alternarAbas: p.alternarAbas, tempoAlternarSeg: p.tempoAlternarSeg, filtros: p.filtros, valoresFiltros: padroes(p.filtros), origemMv: p.origemMv, desvinculadoMv: p.desvinculadoMv, sincronizadoEm: p.sincronizadoEm || null,
    abas: p.abas.map((a) => ({ id: a.id, titulo: a.titulo, atualizacaoSeg: a.atualizacaoSeg || 300, colunas: a.colunas,
      itens: a.itens.map((i) => ({ ...i, titulo: i.titulo || portlet(i.portletId).titulo, atualizacaoSeg: i.atualizacaoSeg || a.atualizacaoSeg || 300, portlet: visao(portlet(i.portletId)) })) })) }
}
function itemCtx(id) {
  for (const p of paineis) for (const a of p.abas) for (const i of a.itens) if (i.id === Number(id)) return { p, i }
  return null
}
const textoPuro = (v) => String(v == null ? '' : v).replace(/<[^>]*>/g, ' ').replace(/&nbsp;?/g, ' ').replace(/\s+/g, ' ').trim()

// ------------------------------------------------------------------ http

const tvs = []
const json = (res, status, corpo) => { res.writeHead(status, { 'Content-Type': 'application/json' }); res.end(JSON.stringify(corpo)) }
const corpo = (req) => new Promise((ok) => { let s = ''; req.on('data', (c) => { s += c }); req.on('end', () => { try { ok(s ? JSON.parse(s) : {}) } catch { ok({}) } }) })

window.__painelHandler = async (req, res) => {
  const url = new URL(req.url, 'http://x')
  const p = url.pathname
  const m = req.method
  if (p.startsWith('/api/')) {
    try {
      const tv = tvs.find((t) => t.token === req.headers['x-tv-token'] && !t.revogadoEm)
      if (p === '/api/auth/entrar') return json(res, 200, { token: 'demo', usuario: 'DEMO', nome: 'Usuário demo', admin: false, podeSerAdmin: true })
      if (p === '/api/auth/admin') {
        const b = await corpo(req)
        if (b.senha !== 'demo') return json(res, 401, { erro: 'Senha de administrador incorreta.' })
        return json(res, 200, { token: 'demo-admin', usuario: 'DEMO', nome: 'DEMO', admin: true, podeSerAdmin: true })
      }
      if (!req.headers.authorization && !tv) return json(res, 401, { erro: 'Sessão ausente ou expirada.' })
      { const iv = /^\/api\/admin\/itens\/(\d+)\/visualizacao$/.exec(p); if (iv && m === 'PUT') {
        const b = await corpo(req); const id = Number(iv[1])
        for (const pn of paineis) for (const ab of pn.abas) for (const it of ab.itens) if (it.id === id) it.visualizacao = b || null
        return json(res, 200, { id }) } }
      let g
      if (p === '/api/paineis') return json(res, 200, paineis.map((x) => ({ id: x.id, titulo: x.titulo, abas: x.abas.length, origemMv: x.origemMv, desvinculadoMv: x.desvinculadoMv, sincronizadoEm: x.sincronizadoEm || null })))
      if (p === '/api/mv/paginas') {
        const b = (url.searchParams.get('busca') || '').toUpperCase()
        return json(res, 200, paginasMv.filter((x) => x.titulo.toUpperCase().includes(b)).map((x) => { const pn = paineis.find((y) => y.origemMv === x.cdPagina); return { ...x, painelId: pn ? pn.id : null, editadoAqui: !!(pn && pn.desvinculadoMv) } }))
      }
      if ((g = /^\/api\/mv\/paginas\/(\d+)\/abrir$/.exec(p))) {
        const pn = paineis.find((y) => y.origemMv === Number(g[1]))
        if (pn) { pn.sincronizadoEm = new Date().toISOString(); return json(res, 200, { painelId: pn.id }) }
        return json(res, 422, { erro: 'No servidor demo só a página 454 está disponível.' })
      }
      if ((g = /^\/api\/paineis\/(\d+)\/sincronizar$/.exec(p))) { const pn = paineis.find((y) => y.id === Number(g[1])); pn.sincronizadoEm = new Date().toISOString(); return json(res, 200, { painelId: pn.id, avisos: [] }) }
      if ((g = /^\/api\/paineis\/(\d+)$/.exec(p))) { const x = paineis.find((y) => y.id === Number(g[1])); return x ? json(res, 200, painelVisao(x)) : json(res, 404, { erro: 'Painel não existe.' }) }
      if ((g = /^\/api\/itens\/(\d+)\/dados$/.exec(p))) {
        const b = m === 'POST' ? await corpo(req) : {}; const c = itemCtx(g[1])
        return json(res, 200, executar(portlet(c.i.portletId), valores(c.i.parametros, c.p.filtros, b.filtros)))
      }
      if ((g = /^\/api\/itens\/(\d+)\/detalhe$/.exec(p))) {
        const b = await corpo(req); const c = itemCtx(g[1]); const origem = portlet(c.i.portletId); const d = origem.detalhe
        if (!d) return json(res, 404, { erro: 'Este portlet não tem detalhe configurado.' })
        const linha = {}; Object.entries(b.linha || {}).forEach(([k, v]) => { linha[k.toUpperCase()] = v })
        const clique = {}; Object.entries(d.parametros || {}).forEach(([par, coluna]) => { const t = textoPuro(linha[coluna.toUpperCase()]); clique[par.toLowerCase()] = t ? [t] : [] })
        const destino = portlet(d.portletId)
        return json(res, 200, { titulo: d.titulo || destino.titulo, portlet: visao(destino), dados: executar(destino, { ...valores({}, c.p.filtros, b.filtros), ...clique }) })
      }
      if ((g = /^\/api\/listas\/(\d+)\/valores$/.exec(p))) return json(res, 200, (opcoesLista[g[1]] || []).map(([valor, rotulo]) => ({ valor, rotulo })))

      // editor
      if (p === '/api/admin/portlets' && m === 'GET') return json(res, 200, portlets.map((x) => ({ id: x.id, titulo: x.titulo, grupo: x.grupo, tipo: (x.visualizacao || {}).tipo || 'TABELA', origemMv: x.origemMv, desvinculadoMv: x.desvinculadoMv, usos: paineis.reduce((n, y) => n + y.abas.reduce((k, a) => k + a.itens.filter((i) => i.portletId === x.id).length, 0), 0) })))
      if (p === '/api/admin/portlets' && m === 'POST') { const b = await corpo(req); if (!b.titulo) return json(res, 422, { erro: 'Informe o título do portlet.' }); gerar(b.sql || '', []); const novo = { ...base, ...b, id: proximoId++, origemMv: null }; portlets.push(novo); return json(res, 200, { id: novo.id }) }
      if ((g = /^\/api\/admin\/portlets\/(\d+)$/.exec(p))) {
        const x = portlet(g[1]); if (!x) return json(res, 404, { erro: 'Portlet não existe.' })
        if (m === 'GET') return json(res, 200, x)
        if (m === 'PUT') { const b = await corpo(req); if (!b.titulo) return json(res, 422, { erro: 'Informe o título do portlet.' }); gerar(b.sql || '', []); Object.assign(x, b, { id: x.id, origemMv: x.origemMv, desvinculadoMv: x.origemMv != null }); return json(res, 200, { id: x.id }) }
        if (m === 'DELETE') { portlets.splice(portlets.indexOf(x), 1); res.writeHead(200); return res.end() }
      }
      if (p === '/api/admin/grupos' && req.method === 'GET') return json(res, 200, GRUPOS)
      if (p === '/api/admin/grupos' && req.method === 'POST') { const b = await corpo(req); const g = { ...b, id: GRUPOS.length + 1, origemMv: null }; GRUPOS.push(g); return json(res, 200, { id: g.id }) }
      if (/^\/api\/admin\/grupos\/\d+$/.test(p) && req.method === 'PUT') { const b = await corpo(req); const id = Number(p.split('/').pop()); const i = GRUPOS.findIndex((g) => g.id === id); GRUPOS[i] = { ...b, id }; return json(res, 200, { id }) }
      if (p === '/api/admin/saude') return json(res, 200, [{ portletId: 3, execucoes: 12, erros: 0, mediaMs: 840, ultimaMs: 700, maxMs: 1500, ultimaExecucao: new Date().toISOString(), ultimoErro: null, ultimoErroEm: null, comErroAgora: false }, { portletId: 5, execucoes: 9, erros: 2, mediaMs: 2300, ultimaMs: 0, maxMs: 4100, ultimaExecucao: new Date().toISOString(), ultimoErro: 'ORA-01843: not a valid month', ultimoErroEm: new Date().toISOString(), comErroAgora: true }])
      if (/^\/api\/admin\/portlets\/\d+\/usos$/.test(p)) return json(res, 200, [{ painelId: 2, painel: 'Indicadores do PS', aba: 'Visão geral', vezes: 1, itemId: 2 }])
      if (p === '/api/admin/acesso/resumo') return json(res, 200, { paineis: Object.keys(REGRAS).filter((k) => k.startsWith('PAINEL/') && ((REGRAS[k].grupos || []).length || (REGRAS[k].usuarios || []).length)).map((k) => Number(k.split('/')[1])), portlets: [] })
      if (/^\/api\/admin\/acesso\//.test(p)) {
        const k = p.split('/').slice(4).join('/')
        if (req.method === 'PUT') REGRAS[k] = await corpo(req)
        return json(res, 200, REGRAS[k] || { grupos: [], usuarios: [] })
      }
      if (p === '/api/admin/dicionario/tabelas') {
        const busca = (url.searchParams.get('busca') || '').toUpperCase(); const nome = busca.includes('.') ? busca.split('.')[1] : busca
        return json(res, 200, Object.keys(DIC).filter((t) => t.startsWith(nome)).map((t) => ({ dono: 'DBAMV', nome: t, tipo: 'TABLE' })))
      }
      if (p === '/api/admin/dicionario/colunas') {
        const t = (url.searchParams.get('tabela') || '').toUpperCase().split('.').pop()
        return json(res, 200, (DIC[t] || []).map((c) => ({ nome: c, tipo: c.startsWith('DT_') ? 'DATE' : c.startsWith('CD_') ? 'NUMBER' : 'VARCHAR2' })))
      }
      if (p === '/api/admin/analisar') {
        const b = await corpo(req); const sql = (b.sql || '').trim()
        if (!/^(select|with)\b/i.test(sql)) return json(res, 200, { ok: false, colunas: [], parametros: [], erro: 'A consulta deve começar com SELECT ou WITH.' })
        const m = /\b([a-z]+)\.(xyz\w*)/i.exec(sql)
        if (m) return json(res, 200, { ok: false, colunas: [], parametros: [], erro: 'ORA-00904: "' + m[1].toUpperCase() + '"."' + m[2].toUpperCase() + '": invalid identifier' })
        return json(res, 200, { ok: true, colunas: [], parametros: [], erro: null })
      }
      if (p === '/api/admin/testar') {
        const b = await corpo(req); const vals = {}
        Object.entries(b.valores || {}).forEach(([k, v]) => { vals[k.toLowerCase()] = v })
        for (const x of b.parametros || []) if (!vals[x.nome.toLowerCase()] && x.padrao) vals[x.nome.toLowerCase()] = x.padrao.split(',')
        return json(res, 200, executar({ sql: b.sql }, vals))
      }
      if (p === '/api/admin/listas') return json(res, 200, listas)
      if ((g = /^\/api\/admin\/paineis\/(\d+)$/.exec(p))) {
        const x = paineis.find((y) => y.id === Number(g[1])); if (!x) return json(res, 404, { erro: 'Painel não existe.' })
        if (m === 'GET') return json(res, 200, x)
        if (m === 'PUT') { const b = await corpo(req); b.abas.forEach((a) => { a.id = a.id || proximoId++; a.itens.forEach((i) => { i.id = i.id || proximoId++ }) }); Object.assign(x, b, { id: x.id, desvinculadoMv: x.origemMv != null }); return json(res, 200, { id: x.id }) }
        if (m === 'DELETE') { paineis.splice(paineis.indexOf(x), 1); res.writeHead(200); return res.end() }
      }
      if (p === '/api/admin/paineis' && m === 'POST') { const b = await corpo(req); b.id = proximoId++; b.abas.forEach((a) => { a.id = a.id || proximoId++; a.itens.forEach((i) => { i.id = i.id || proximoId++ }) }); paineis.push(b); return json(res, 200, { id: b.id }) }

      // TVs
      if (p === '/api/tvs' && m === 'POST') { const b = await corpo(req); const t = { id: tvs.length + 1, token: 'tv' + Date.now(), nome: b.nome || 'TV', painelId: b.painelId, criadoPor: 'DEMO', criadoEm: new Date().toISOString(), ultimoAcesso: null, revogadoEm: null }; tvs.push(t); return json(res, 200, { id: t.id, token: t.token }) }
      if (p === '/api/tvs') return json(res, 200, tvs)
      if (p === '/api/tv') return json(res, 200, { id: tv.id, nome: tv.nome, painelId: tv.painelId })
      if ((g = /^\/api\/tvs\/(\d+)$/.exec(p)) && m === 'DELETE') { const t = tvs.find((x) => x.id === Number(g[1])); if (t) t.revogadoEm = new Date().toISOString(); res.writeHead(200); return res.end() }
      return json(res, 404, { erro: 'Indisponível no servidor demo.' })
    } catch (e) {
      return json(res, 422, { erro: e.message })
    }
  }
  const arquivo = normalize(join(DIST, extname(p) ? p : 'index.html'))
  if (!arquivo.startsWith(DIST)) { res.writeHead(403); return res.end() }
  try {
    const tipos = { '.html': 'text/html', '.js': 'application/javascript', '.css': 'text/css', '.woff2': 'font/woff2', '.woff': 'font/woff', '.ttf': 'font/ttf', '.svg': 'image/svg+xml' }
    res.writeHead(200, { 'Content-Type': tipos[extname(arquivo)] || 'application/octet-stream' })
    res.end(await readFile(arquivo))
  } catch {
    res.writeHead(404); res.end()
  }
};

window.__demoRota=function(m,p,q,b,h){return new Promise(function(ok){
  const corpoTxt=b==null?"":JSON.stringify(b);
  const req={url:p+(q&&q.toString()?"?"+q.toString():""),method:m,headers:{authorization:h.authorization||"Bearer demo","x-tv-token":h["x-tv-token"]},
    on:function(ev,cb){ if(ev==="data"&&corpoTxt) setTimeout(function(){cb(corpoTxt)},0); if(ev==="end") setTimeout(cb,1); }};
  let st=200;
  const res={writeHead:function(s){st=s},end:function(x){ok(x?{status:st,corpo:String(x)}:{status:st===200?204:st})}};
  window.__painelHandler(req,res);
});};
})();
