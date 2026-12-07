/* Demo interativa: base + interceptação de /api/ (dados fictícios, sem servidor). */
(function () {
  var dir = location.href.replace(/[?#].*$/, '').replace(/[^/]*$/, '');
  var b = document.createElement('base'); b.href = dir; document.head.appendChild(b);
  window.__DEMO_DIR = dir;
  var nativo = window.fetch.bind(window);
  window.__demoRota = null; // (metodo, caminho, query, corpo, headers) => Promise<{status, corpo}>
  window.fetch = function (input, init) {
    init = init || {};
    var url = typeof input === 'string' ? input : (input && input.url) || String(input);
    var u = new URL(url, document.baseURI);
    var i = u.pathname.indexOf('/api/');
    if (i < 0 || !window.__demoRota) return nativo(input, init);
    var caminho = u.pathname.slice(i);
    var metodo = (init.method || (input && input.method) || 'GET').toUpperCase();
    var cab = {};
    var h = init.headers || {};
    if (typeof h.forEach === 'function') h.forEach(function (v, k) { cab[k.toLowerCase()] = v });
    else Object.keys(h).forEach(function (k) { cab[k.toLowerCase()] = h[k] });
    var corpo = null;
    try { corpo = init.body ? JSON.parse(init.body) : null } catch (e) { corpo = null }
    return new Promise(function (ok) { setTimeout(ok, 120 + Math.random() * 180) })
      .then(function () { return window.__demoRota(metodo, caminho, u.searchParams, corpo, cab) })
      .then(function (r) {
        var st = r.status || 200;
        if (st === 204 || r.corpo === undefined) return new Response(null, { status: st === 200 ? 204 : st });
        return new Response(typeof r.corpo === 'string' ? r.corpo : JSON.stringify(r.corpo),
          { status: st, headers: { 'Content-Type': 'application/json' } });
      })
      .catch(function (e) {
        return new Response(JSON.stringify({ erro: String(e && e.message || e), message: String(e && e.message || e) }),
          { status: 422, headers: { 'Content-Type': 'application/json' } });
      });
  };
  // WebSocket do mapa não existe na demo: falha silenciosa, a tela usa o recarregamento automático
  function WSFalso() {
    var s = this; s.readyState = 0; s.protocol = ''; s.binaryType = 'blob';
    s.send = function () {}; s.close = function () {}; s.addEventListener = function () {}; s.removeEventListener = function () {};
    setTimeout(function () { s.readyState = 3; if (s.onclose) s.onclose({ code: 1006, reason: 'demo', wasClean: false }) }, 400);
  }
  WSFalso.CONNECTING = 0; WSFalso.OPEN = 1; WSFalso.CLOSING = 2; WSFalso.CLOSED = 3;
  window.WebSocket = WSFalso;
})();
