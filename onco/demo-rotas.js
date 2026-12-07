/* Rotas fictícias do Sistema da Farmácia (formato de frontend/src/api). Tudo em memória, some ao recarregar. */
(function () {
  var p2 = function (n) { return String(n).padStart(2, '0') };
  var hoje = new Date();
  var iso = function (d) { return d.getFullYear() + '-' + p2(d.getMonth() + 1) + '-' + p2(d.getDate()) + 'T' + p2(d.getHours()) + ':' + p2(d.getMinutes()) + ':00' };
  var h = function (hh, mm) { var d = new Date(hoje); d.setHours(hh, mm, 0, 0); return iso(d) };
  var agora = function () { return iso(new Date()) };
  var dataHoje = hoje.getFullYear() + '-' + p2(hoje.getMonth() + 1) + '-' + p2(hoje.getDate());

  var MEDS = [['PACLITAXEL', 'PACLITAXEL 6MG/ML'], ['CARBOPLATINA', 'CARBOPLATINA 10MG/ML'], ['ONDANSETRONA', 'ONDANSETRONA 2MG/ML'],
    ['DEXAMETASONA', 'DEXAMETASONA 4MG/ML'], ['TRASTUZUMABE', 'TRASTUZUMABE 440MG'], ['DOCETAXEL', 'DOCETAXEL 20MG/ML'],
    ['OXALIPLATINA', 'OXALIPLATINA 5MG/ML'], ['GENCITABINA', 'GENCITABINA 38MG/ML']]
    .map(function (m) { return { principioAtivo: m[0], nomeComercial: m[1], viaAdministracao: 'ENDOVENOSA' } });

  // regra de cada item: diluente, volume do fármaco, volume total, tempo, vazão, equipo e alertas
  var REGRAS = {
    901: { med: 'PACLITAXEL 6MG/ML', dose: '297,5 mg', dil: 'SF 0,9% 500 ML', volMed: 49.6, volTot: 549.6, tempo: '3h', vazao: '183,2 mL/h', equipo: 'EQUIPO FOTOSSENSÍVEL COM FILTRO 0,22µm', metodo: 'BOMBA DE INFUSÃO', bomba: true, luz: true, filtro: true, mpp: true, estab: '27 horas em temperatura ambiente', carac: 'Solução incolor a levemente amarelada', alertas: ['Medicamento de alta vigilância'], tempos: [180], vols: [250, 500] },
    902: { med: 'CARBOPLATINA 10MG/ML', dose: '450 mg', dil: 'SG 5% 250 ML', volMed: 45, volTot: 295, tempo: '1h', vazao: '295,0 mL/h', equipo: 'EQUIPO PARA BOMBA DE INFUSÃO', metodo: 'BOMBA DE INFUSÃO', bomba: true, luz: false, filtro: false, mpp: true, estab: '8 horas em temperatura ambiente', carac: 'Solução límpida e incolor', alertas: ['Medicamento de alta vigilância'], tempos: [60], vols: [250, 500] },
    903: { med: 'ONDANSETRONA 2MG/ML', dose: '8 mg', dil: 'SF 0,9% 100 ML', volMed: 4, volTot: 104, tempo: '15min', vazao: '416,0 mL/h', equipo: 'EQUIPO MACROGOTAS', metodo: 'GRAVITACIONAL', bomba: false, luz: false, filtro: false, mpp: false, estab: '24 horas em temperatura ambiente', carac: 'Solução límpida e incolor', alertas: [], tempos: [15], vols: [100] },
    904: { med: 'DEXAMETASONA 4MG/ML', dose: '20 mg', dil: 'SF 0,9% 100 ML', volMed: 5, volTot: 105, tempo: '15min', vazao: '420,0 mL/h', equipo: 'EQUIPO MACROGOTAS', metodo: 'GRAVITACIONAL', bomba: false, luz: false, filtro: false, mpp: false, estab: '24 horas em temperatura ambiente', carac: 'Solução límpida e incolor', alertas: [], tempos: [15], vols: [100] }
  };
  function item(n, desc, pa, dose, dur, classe) {
    return { codigoPrescricao: 4410021, codigoItemPrescricao: 900 + n, descricaoItem: desc, principioAtivo: pa, viaAdministracao: 'ENDOVENOSA',
      doseMg: dose, dataPrescricao: h(7, 40), duracaoMinutos: dur, codigoTipPrescricao: 1, codigoClasse: 1, descricaoClasse: classe || 'ANTINEOPLASICO', semRegra: false };
  }
  var ATEND = { codigoAtendimento: 1234567, prontuario: 765432, nomePaciente: 'PACIENTE EXEMPLO', nascimentoPaciente: '1968-05-14', medicoPrescritor: 'DR. EXEMPLO',
    itensPendentes: [item(1, 'PACLITAXEL 6MG/ML FR 50ML', 'PACLITAXEL', 297.5, 180), item(2, 'CARBOPLATINA 10MG/ML FR 45ML', 'CARBOPLATINA', 450, 60),
      item(3, 'ONDANSETRONA 2MG/ML AMP 4ML', 'ONDANSETRONA', 8, 15, 'ANTIEMETICO'), item(4, 'DEXAMETASONA 4MG/ML AMP 2,5ML', 'DEXAMETASONA', 20, 15, 'CORTICOIDE')] };

  var seq = 417;
  function rotulo(b) {
    var r = REGRAS[(b && b.codigoItemPrescricao) || 901] || REGRAS[901];
    var nome = (b && b.nomePaciente) || ATEND.nomePaciente;
    return { codigoPrescricao: 4410021, prontuario: ATEND.prontuario, nomePaciente: nome, nascimentoPaciente: ATEND.nascimentoPaciente,
      medicoPrescritor: ATEND.medicoPrescritor, dataPrescricao: h(7, 40), medicamento: r.med, doseMg: parseFloat(r.dose), diluente: r.dil,
      volumeMedicamentoMl: r.volMed, volumeTotalMl: r.volTot, viaAdministracao: 'ENDOVENOSA', tempoInfusao: (b && b.tempoInfusao) || r.tempo,
      estabilidade: r.estab, caracteristica: r.carac, metodoAdministracao: r.metodo, metodoSobrescritoManualmente: false, equipo: r.equipo,
      vazao: r.vazao, requerBomba: r.bomba, requerFotoprotecao: r.luz, requerFiltro: r.filtro, medicamentoAlerta: r.mpp, observacoes: null,
      responsavel: 'Farmacêutico demo', codigoBarras: 'ONC' + dataHoje.replace(/-/g, '') + p2(0) + String(seq).padStart(3, '0'),
      alertas: r.alertas, temposDisponiveisMinutos: r.tempos, doseTexto: r.dose, volumeMedicamentoTexto: String(r.volMed).replace('.', ',') + ' mL',
      volumesTotaisDisponiveisMl: r.vols, protocolosDisponiveis: ['1'], protocoloAtual: '1' };
  }

  var idSeq = 10;
  function ordem(i, nome, med, dil, dose, st, ini, lib, criado) {
    return { id: i, codigoBarras: 'ONC' + dataHoje.replace(/-/g, '') + String(i).padStart(5, '0'), nomePaciente: nome, numeroProntuario: String(700000 + i * 37),
      medicamento: med, diluente: dil, dose: dose, ordemProtocolo: 1, nomeManipulador: ini ? 'MANIPULADOR DEMO' : null, geradoPor: 'FARMACEUTICO DEMO',
      status: st, horaInicioManipulacao: ini ? h(ini[0], ini[1]) : null, horaLiberacao: lib ? h(lib[0], lib[1]) : null, motivoCancelamento: null,
      dataCriacao: h(criado[0], criado[1]), voltas: 0, ultimaVoltaPor: null, ultimaVoltaEm: null };
  }
  var ORDENS = [
    ordem(1, 'PACIENTE EXEMPLO A', 'CARBOPLATINA 10MG/ML', 'SG 5% 250 ML', '450 mg', 'RECEBIDO', null, null, [9, 40]),
    ordem(2, 'PACIENTE EXEMPLO B', 'OXALIPLATINA 5MG/ML', 'SG 5% 500 ML', '150 mg', 'RECEBIDO', null, null, [10, 5]),
    ordem(3, 'PACIENTE EXEMPLO C', 'BEVACIZUMABE 25MG/ML', 'SF 0,9% 100 ML', '400 mg', 'RECEBIDO', null, null, [10, 20]),
    ordem(4, 'PACIENTE EXEMPLO', 'PACLITAXEL 6MG/ML', 'SF 0,9% 500 ML', '297,5 mg', 'MANIPULANDO', [9, 20], null, [9, 5]),
    ordem(5, 'PACIENTE EXEMPLO D', 'GENCITABINA 38MG/ML', 'SF 0,9% 250 ML', '1.700 mg', 'MANIPULANDO', [9, 35], null, [9, 10]),
    ordem(6, 'PACIENTE EXEMPLO E', 'DOCETAXEL 20MG/ML', 'SF 0,9% 250 ML', '127 mg', 'LIBERADO', [8, 20], [8, 50], [8, 0]),
    ordem(7, 'PACIENTE EXEMPLO F', 'TRASTUZUMABE 440MG', 'SF 0,9% 250 ML', '420 mg', 'LIBERADO', [8, 10], [8, 40], [7, 50]),
    ordem(8, 'PACIENTE EXEMPLO G', 'CISPLATINA 1MG/ML', 'SF 0,9% 1000 ML', '120 mg', 'LIBERADO', [7, 40], [8, 10], [7, 20]),
    ordem(9, 'PACIENTE EXEMPLO H', 'FLUORURACILA 50MG/ML', 'SF 0,9% 100 ML', '2.400 mg', 'LIBERADO', [7, 30], [8, 5], [7, 10])
  ];
  function ag(i, ini, st, desc, nome, prot, ciclo, atd) {
    return { codigo: i, inicio: h(ini[0], ini[1]), fim: h(ini[0] + 2, ini[1]), status: st, statusDescricao: desc, codigoRecurso: i, recurso: 'POLTRONA ' + p2(i),
      prontuario: 700000 + i, nomePaciente: nome, codigoAtendimento: atd || null, codigoProtocolo: 10 + i, protocolo: prot, ciclo: ciclo, sessao: 1, dia: 1, observacao: null };
  }
  var AGENDA = [ag(1, [7, 30], 'A', 'Atendido', 'PACIENTE EXEMPLO', 'PACLITAXEL + CARBOPLATINA', 3, 1234567), ag(2, [8, 0], 'A', 'Atendido', 'PACIENTE EXEMPLO D', 'GENCITABINA', 2, 1234570),
    ag(3, [8, 30], 'G', 'Agendado', 'PACIENTE EXEMPLO B', 'FOLFOX', 4), ag(4, [9, 0], 'G', 'Agendado', 'PACIENTE EXEMPLO C', 'BEVACIZUMABE', 6),
    ag(5, [10, 0], 'F', 'Falta', 'PACIENTE EXEMPLO I', 'AC-T', 1), ag(6, [10, 30], 'G', 'Agendado', 'PACIENTE EXEMPLO J', 'TRASTUZUMABE', 8)];

  var LOGIN = { usuario: 'DEMO', nome: 'FARMACEUTICO DEMO', papelUsuario: 'ADMIN', token: 'demo', modulos: ['AGENDA', 'ROTULOS', 'MAPA', 'REGRAS', 'GERENCIAL', 'ACESSO'] };
  var ok = function (c) { return { status: 200, corpo: c } };
  var erro = function (s, m) { return { status: s, corpo: { erro: m, message: m } } };
  var acharOrdem = function (cod) { return ORDENS.filter(function (o) { return o.codigoBarras === cod })[0] };

  window.__demoRota = function (m, p, q, b) {
    if (p.indexOf('/api/auth/') === 0) return ok(LOGIN);
    if (p === '/api/medicamentos-sem-regra/resumo') return ok({ pendentes: 0, ultimaVarredura: null });
    if (p.indexOf('/api/medicamentos-sem-regra') === 0) return ok({ pendentes: [], outros: [] });
    if (p === '/api/medicamentos/marcas') return ok([MEDS[0]]);
    if (p === '/api/medicamentos') return ok(MEDS);
    if (p.indexOf('/api/soulmv/atendimentos') === 0) return ok(ATEND);
    if (p.indexOf('/api/rotulos/') === 0) {
      var r = rotulo(b);
      if (p.indexOf('/gerar') >= 0) {
        var n = ++idSeq; seq++;
        var o = ordem(n, r.nomePaciente, r.medicamento, r.diluente, r.doseTexto, 'RECEBIDO', null, null, [new Date().getHours(), new Date().getMinutes()]);
        o.dataCriacao = agora(); r.codigoBarras = o.codigoBarras; ORDENS.unshift(o);
      }
      return ok(r);
    }
    if (p === '/api/ordens' && m === 'GET') return ok(ORDENS);
    if (p === '/api/ordens/bipagem') {
      var o1 = acharOrdem(b && String(b.codigoBarras || '').trim());
      if (!o1) return erro(404, 'Código de barras não encontrado no mapa de hoje.');
      if (o1.status === 'RECEBIDO') { o1.status = 'MANIPULANDO'; o1.horaInicioManipulacao = agora(); o1.nomeManipulador = (b.responsavel || 'MANIPULADOR DEMO').toUpperCase() }
      else if (o1.status === 'MANIPULANDO') { o1.status = 'LIBERADO'; o1.horaLiberacao = agora() }
      else return erro(422, 'Esta ordem já foi liberada.');
      return ok(o1);
    }
    var g = /^\/api\/ordens\/([^/]+)\/(voltar|cancelar)$/.exec(p);
    if (g) {
      var o2 = acharOrdem(decodeURIComponent(g[1])); if (!o2) return erro(404, 'Ordem não encontrada.');
      if (g[2] === 'cancelar') { o2.status = 'CANCELADO'; o2.motivoCancelamento = (b && b.motivo) || 'Cancelado na demo' }
      else { o2.status = o2.status === 'LIBERADO' ? 'MANIPULANDO' : 'RECEBIDO'; o2.voltas++; o2.ultimaVoltaPor = 'DEMO'; o2.ultimaVoltaEm = agora() }
      return ok(o2);
    }
    if (p === '/api/ordens' && m === 'POST') {
      var o3 = ordem(++idSeq, b.nomePaciente, b.medicamento, b.diluente, '', 'RECEBIDO', null, null, [new Date().getHours(), new Date().getMinutes()]);
      ORDENS.unshift(o3); return ok(o3);
    }
    if (p.indexOf('/api/ordens/exportar') === 0) return erro(422, 'Exportação desativada na demonstração.');
    if (p === '/api/agenda') return ok(AGENDA);
    return ok(m === 'GET' ? [] : {});
  };
  try {
    if (!sessionStorage.getItem('sistema-farmacia-auth'))
      sessionStorage.setItem('sistema-farmacia-auth', JSON.stringify({ token: 'demo', nome: LOGIN.nome, papel: 'ADMIN', usuario: 'DEMO', origem: 'SENHA', modulos: LOGIN.modulos }));
  } catch (e) {}
})();
