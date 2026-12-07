/* Rotas fictícias do Plano Terapêutico (formato de frontend/src/api). Avaliações ficam só nesta aba. */
(function () {
  var D = window.__DEMO_DADOS;
  var SESSAO = { token: 'demo', login: 'DEMO', nome: 'Usuário demo', admin: true, papel: 'tecnico' };
  var ok = function (c) { return { status: 200, corpo: c } };
  var agora = function () { return new Date().toISOString() };
  var copia = function (x) { return JSON.parse(JSON.stringify(x)) };
  var perfis = {};
  function perfil(cd) {
    if (!perfis[cd]) {
      var pf = copia(D.perfil);
      pf.cabecalho.cdAtendimento = cd;
      var pac = D.painel.pacientes[String(cd)];
      if (pac) { pf.cabecalho.nmPaciente = pac.nome; pf.cabecalho.setor = pac.setorAtual; pf.cabecalho.leito = pac.leito; pf.cabecalho.cdCid = pac.cdCid; pf.cabecalho.dsCid = pac.dsCid }
      perfis[cd] = pf;
    }
    return perfis[cd];
  }
  window.__demoRota = function (m, p, q, b) {
    if (/^\/api\/auth\/(link|pep|login)$/.test(p)) return ok(SESSAO);
    if (p === '/api/auth/painel') return ok(SESSAO);
    if (p === '/api/auth/opcoes') return ok({ loginSenha: false });
    var g = /^\/api\/(?:painel\/)?atendimentos\/(\d+)(?:\/planos)?$/.exec(p);
    if (g) return ok(perfil(Number(g[1])));
    g = /^\/api\/documentos\/(\d+)\/metas\/([^/]+)\/avaliacao$/.exec(p);
    if (g && m === 'PUT') {
      var doc = Number(g[1]), id = decodeURIComponent(g[2]);
      Object.keys(perfis).concat(['900001']).forEach(function (k) {
        perfil(Number(k)).planos.forEach(function (pl) {
          if (pl.cdDocumentoClinico !== doc) return;
          pl.metas.forEach(function (mt) {
            if (mt.identificador !== id || mt.status) return;
            mt.status = b.status; mt.motivo = b.motivo || null; mt.observacao = b.observacao || null;
            mt.usuarioAvaliacao = 'DEMO'; mt.dhAvaliacao = agora();
          });
        });
      });
      return { status: 204 };
    }
    if (p === '/api/painel') return ok(D.painel);
    if (p === '/api/planos') return ok(D.planos);
    if (p === '/api/painel/acessos') return ok({ papel: 'tecnico', avaliadores: [], historico: [], correcoes: [] });
    return ok(m === 'GET' ? [] : {});
  };
})();
