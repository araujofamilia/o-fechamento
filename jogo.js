/* O Fechamento: lógica do jogo. Sem dependências. */
(function () {
  "use strict";

  var VERSAO = "2026-12-02a";
  var PREF = "fechamento-teorias:v1:";
  var ULTIMO = "fechamento-teorias:ultimo";
  var MIN_DISS = 40, MIN_PARECER = 120;
  var MIN_CURTA = 25, N_CURTAS = 3, N_LONGAS = 1;
  var LIMITE_DEVOLUTIVA = "2026-12-04T04:00:00-03:00"; /* o jogo não fecha; devolutiva só até a madrugada da prova */

  var app = document.getElementById("app");
  var barra = document.getElementById("barra");
  var toastEl = document.getElementById("toast");
  var S = null;
  var porId = {};
  TEORIAS.forEach(function (t) { porId[t.id] = t; });
  var BANCO = montaBanco();

  /* ---------------- banco: tudo dissertativo ---------------- */
  function montaBanco() {
    var curtas = {}, longas = {}, itens = {};
    TEORIAS.forEach(function (t) { curtas[t.id] = []; longas[t.id] = []; });
    function poe(lista, x) { lista.push(x); itens[x.id] = x; }
    Object.keys(OBJETIVAS).forEach(function (tid) {
      if (!curtas[tid]) return;
      OBJETIVAS[tid].forEach(function (o, k) {
        var q = REESCRITAS[tid + k] || (o.q.trim() + " Explique com suas palavras.");
        poe(curtas[tid], { id: "o:" + tid + ":" + k, q: q, g: ["Ideia central: " + o.ops[o.c], "Justificativa: " + o.exp] });
      });
    });
    CASOS.forEach(function (c, ci) {
      if (!curtas[c.t]) return;
      var alt = porId[c.alt];
      poe(curtas[c.t], { id: "c:" + ci, caso: c, q: (c.pergunta || "Qual teoria explica melhor este caso?") + " Justifique com um elemento do caso.",
        g: ["Aponta a teoria: " + porId[c.t].nome + ".", "Usa um elemento concreto do caso como evidência.", "Diz por que " + (alt ? alt.nome : "a teoria rival") + " não basta.", "Ideia central: " + c.exp] });
    });
    Object.keys(CURTAS_NOVAS).forEach(function (tid) { if (curtas[tid]) CURTAS_NOVAS[tid].forEach(function (x, k) { poe(curtas[tid], { id: "n:" + tid + ":" + k, q: x.q, g: x.g }); }); });
    Object.keys(DISSERTATIVAS).forEach(function (tid) { if (longas[tid]) DISSERTATIVAS[tid].forEach(function (x, k) { poe(longas[tid], { id: "d:" + tid + ":" + k, q: x.q, g: x.g }); }); });
    Object.keys(LONGAS_NOVAS).forEach(function (tid) { if (longas[tid]) LONGAS_NOVAS[tid].forEach(function (x, k) { poe(longas[tid], { id: "l:" + tid + ":" + k, q: x.q, g: x.g }); }); });
    return { curtas: curtas, longas: longas, itens: itens };
  }

  /* ---------------- utilidades ---------------- */
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function embaralha(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var x = a[i]; a[i] = a[j]; a[j] = x; } return a; }
  function sorteia(a, n) { return embaralha(a).slice(0, n); }
  function idx(n) { var a = []; for (var i = 0; i < n; i++) a.push(i); return a; }
  function palavras(t) { return (t.trim().match(/\S+/g) || []).length; }
  function agora() { return new Date().toISOString(); }
  function dataBR(iso) { try { var d = new Date(iso); return d.toLocaleDateString("pt-BR") + " " + d.toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" }); } catch (e) { return iso; } }
  function emailValido(e) { return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(e); }
  function toast(msg) { toastEl.textContent = msg; toastEl.classList.add("on"); clearTimeout(toast.t); toast.t = setTimeout(function () { toastEl.classList.remove("on"); }, 3200); }
  function flutua(txt, el) {
    try {
      var r = el ? el.getBoundingClientRect() : { left: window.innerWidth / 2, top: window.innerHeight / 2, width: 0 };
      var d = document.createElement("div"); d.className = "xpfloat"; d.textContent = txt;
      d.style.left = (r.left + r.width / 2 - 20) + "px"; d.style.top = (r.top - 10) + "px";
      document.body.appendChild(d); setTimeout(function () { d.remove(); }, 1200);
    } catch (e) {}
  }
  function confirma(msg, sim) {
    var fundo = document.createElement("div");
    fundo.style.cssText = "position:fixed;inset:0;background:rgba(29,27,24,.55);z-index:70;display:flex;align-items:center;justify-content:center;padding:18px";
    fundo.innerHTML = '<div class="box" style="max-width:460px"><p style="margin-top:0">' + esc(msg) + '</p><div class="acoes"><button class="btn verm" data-r="1">Sim</button><button class="btn sec" data-r="0">Não</button></div></div>';
    document.body.appendChild(fundo);
    fundo.addEventListener("click", function (e) { var b = e.target.closest("[data-r]"); if (!b && e.target !== fundo) return; fundo.remove(); if (b && b.dataset.r === "1") sim(); });
  }
  function topo() { window.scrollTo(0, 0); }
  function fraseCorrecao() { return CONFIG.correcao || "Na correção, o professor usa IA em parte e supervisiona cada devolutiva."; }

  /* ---------------- estado ---------------- */
  function novo(email) {
    return { v: 1, email: email, inicio: agora(), xp: 0, acertos: 0, erros: 0, seq: 0, melhorSeq: 0,
      salas: {}, plantao: { rodadas: 0, melhor: 0 }, pareceres: 0, respostas: [], rodada: null };
  }
  function salvar() { try { localStorage.setItem(PREF + S.email, JSON.stringify(S)); localStorage.setItem(ULTIMO, S.email); } catch (e) {} }
  function carregar(email) { try { var t = localStorage.getItem(PREF + email); return t ? JSON.parse(t) : null; } catch (e) { return null; } }
  function sala(id) { if (!S.salas[id]) S.salas[id] = { rodadas: 0, melhor: 0, concluida: false }; return S.salas[id]; }
  function concluidas() { return TEORIAS.filter(function (t) { return S.salas[t.id] && S.salas[t.id].concluida; }).length; }
  function nivel() { var n = NIVEIS[0], prox = null; for (var i = 0; i < NIVEIS.length; i++) { if (S.xp >= NIVEIS[i].xp) { n = NIVEIS[i]; prox = NIVEIS[i + 1] || null; } } return { n: n, prox: prox }; }
  function ganha(x, el) { S.xp += x; if (x > 0) flutua("+" + x, el); }


  /* ---------------- aviso: o jogo não fecha; devolutiva até 4h de 4/12 ---------------- */
  function avisoFim() {
    var antes = Date.now() < new Date(LIMITE_DEVOLUTIVA).getTime();
    var txt = antes
      ? "O jogo não fecha mais. A devolutiva do professor vale para as respostas enviadas até as 4h de 4 de dezembro, dia da prova."
      : "O jogo segue aberto para estudo. Respostas enviadas depois das 4h de 4 de dezembro não recebem devolutiva do professor.";
    return '<div class="aviso" style="border-color:var(--verm,#b3261e);background:#fff3f1;margin:14px 0;font-size:17px"><b style="color:var(--verm,#b3261e)">Atenção:</b> ' + txt + '</div>';
  }
  function rotuloTipo(t) { return t === "parecer" ? "Parecer" : (t === "curta" ? "Dissertativa curta" : (t === "entrada" ? "Pergunta de entrada" : "Dissertativa")); }

  /* ---------------- barra ---------------- */
  function desenhaBarra() {
    if (!S) { barra.hidden = true; return; }
    barra.hidden = false;
    var nv = nivel();
    var pct = nv.prox ? Math.round((S.xp - nv.n.xp) / (nv.prox.xp - nv.n.xp) * 100) : 100;
    var pend = S.respostas.filter(function (r) { return !r.enviada; }).length;
    barra.innerHTML = '<div class="in"><span class="marca" data-ir="redacao">O Fechamento</span>' +
      '<span class="chip" title="Seu cargo na redação">' + esc(nv.n.nome) + ' · ' + S.xp + ' XP<span class="xpbar"><i style="width:' + pct + '%"></i></span></span>' +
      '<span class="chip" title="Mesas fechadas">Mesas ' + concluidas() + '/8</span>' +
      '<span class="chip" title="Respostas entregues">Respostas ' + S.respostas.length + '</span>' +
      '<span class="esp"></span>' +
      '<button data-ir="respostas">Minhas respostas' + (pend ? ' (' + pend + ')' : '') + '</button>' +
      '<button data-ir="redacao">Redação</button></div>';
  }
  barra.addEventListener("click", function (e) {
    var b = e.target.closest("[data-ir]"); if (!b) return;
    if (b.dataset.ir === "redacao") telaRedacao(); else telaRespostas();
  });

  /* ---------------- capa ---------------- */
  function telaCapa() {
    S = null; desenhaBarra();
    var ult = ""; try { ult = localStorage.getItem(ULTIMO) || ""; } catch (e) {}
    app.innerHTML =
      '<header class="masthead"><div class="kicker">Teoria do Jornalismo · PUC-Campinas · Turma 0101</div>' +
      '<h1>O Fechamento</h1><div class="sub">o jogo das oito teorias do jornalismo</div></header>' +
      '<div class="dateline"><span>Edição de revisão · 2026/2</span><span>Prova individual em ' + esc(CONFIG.dataProva) + '</span><span>Devolutiva até 4h de 4/12</span></div>' + avisoFim() +
      '<div class="cols"><div class="c-intro">' +
      '<div class="selo">Edição extra</div>' +
      '<div class="manchete">Oito teorias, uma redação: você fecha a edição?</div>' +
      '<p class="linhafina">Você entra na redação como foca. Cada rodada sorteia as teorias, e você não sabe qual vem: três respostas curtas e uma longa, todas escritas, como na prova. Quando fechar as oito mesas, encara o Fechamento: um parecer no formato da prova.</p>' +
      '</div><div class="c-resto">' +
      '<p class="linhafina" style="font-size:18px"><b>Sem eleição nem política:</b> os casos são da cidade, da saúde, da educação, do trânsito, da polícia, da tecnologia e da cultura.</p>' +
      '<div class="aviso"><b>Não vale nota.</b> Treina para a prova de ' + esc(CONFIG.dataProva) + ': diante de um caso, escolher duas teorias concorrentes, explicar cada uma com evidência e dizer qual explica melhor. O banco de teorias vem impresso na prova.</div>' +
      '<h2 class="secao">Como funciona</h2><ul class="lista">' +
      '<li><b>Jogue quantas vezes quiser:</b> cada rodada sorteia as teorias e as questões, com mais chance para as teorias que você ainda não fechou. Há casos reais (jornais de novembro) e situações criadas para o treino.</li>' +
      '<li><b>Seu progresso</b> fica salvo neste navegador.</li>' +
      '<li><b>Ao entregar</b> uma resposta ou um parecer, ' + (CONFIG.envio.acao ? 'o texto vai direto para o professor, com seu e-mail, a mesa e seus pontos. Nada disso vale nota.' : 'mande o texto ao professor pela tela "Minhas respostas".') + ' ' + esc(fraseCorrecao()) + '</li></ul>' +
      '</div><div class="c-entrada"><div class="box"><div class="tipo" style="--c:var(--vermelho)">Crachá de entrada</div>' +
      '<label class="l" for="email">Seu e-mail (obrigatório)</label>' +
      '<input class="campo" id="email" type="email" autocomplete="email" placeholder="seu.nome@puccampinas.edu.br" value="' + esc(ult) + '">' +
      '<div class="erro" id="erro"></div>' +
      '<div class="acoes"><button class="btn verm" id="entrar">Entrar na redação</button></div>' +
      '<p class="mini">Use sempre o mesmo e-mail: ele identifica suas respostas e guarda seu progresso.</p>' +
      '<div id="retorno"></div></div></div></div>' +
      '<div class="rodape">Casos reais citados com veículo, data e página. Situações marcadas como hipotéticas foram criadas para o treino. Citações do Traquina pela edição portuguesa (Vega, 1999). Jogo feito com apoio de IA, sob supervisão do professor. Versão ' + VERSAO + '.</div>';
    var inp = document.getElementById("email");
    function mostraRetorno() {
      var e = inp.value.trim().toLowerCase(); var s = emailValido(e) ? carregar(e) : null;
      document.getElementById("retorno").innerHTML = s ? '<p class="mini" style="color:var(--verde)">Bem-vindo de volta: ' + s.xp + ' XP, ' + TEORIAS.filter(function (t) { return s.salas[t.id] && s.salas[t.id].concluida; }).length + ' de 8 mesas fechadas.</p>' : "";
    }
    inp.addEventListener("input", mostraRetorno); mostraRetorno();
    function entrar() {
      var e = inp.value.trim().toLowerCase();
      if (!emailValido(e)) { document.getElementById("erro").textContent = "Digite um e-mail válido para entrar."; inp.focus(); return; }
      S = carregar(e) || novo(e); salvar(); telaEntrada();
    }
    document.getElementById("entrar").onclick = entrar;
    inp.addEventListener("keydown", function (ev) { if (ev.key === "Enter") entrar(); });
  }


  /* ---------------- pergunta de entrada (sorteada no login, dissertativa curta) ---------------- */
  function telaEntrada() {
    if (typeof ENTRADA === "undefined" || !ENTRADA.length) { telaRedacao(); return; }
    S.entrada = S.entrada || { total: 0 };
    var pool = ENTRADA.filter(function (e) { return e.id !== S.entrada.ultima; });
    if (!pool.length) pool = ENTRADA.slice();
    var item = sorteia(pool, 1)[0];
    var vi = Math.floor(Math.random() * item.v.length), v = item.v[vi];
    var q = REESCRITAS["e:" + item.id + vi] || (v.q.trim() + " Explique com suas palavras.");
    var guia = ["Ideia central: " + v.ops[v.c], "Justificativa: " + v.exp];
    S.entrada.ultima = item.id; salvar();
    desenhaBarra(); topo();
    app.innerHTML = '<div class="dateline" style="margin-top:18px"><span>' + esc(S.email) + '</span><span>Pergunta de entrada</span><span>Sorteada a cada login</span></div>' + avisoFim() +
      '<div class="cartao" style="--c:var(--ouro)"><div class="tipo">Pergunta de entrada · dissertativa curta · vale 10 XP</div><div class="enun">' + esc(q) + '</div>' +
      '<textarea id="txt" placeholder="Escreva aqui. Pelo menos ' + MIN_CURTA + ' palavras."></textarea><div class="contador" id="cont"></div>' +
      '<div class="acoes"><button class="btn verm" id="entregar" disabled>Entregar resposta</button></div></div>' +
      '<div class="acoes"><button class="btn sec" id="pular">Ir direto para a redação</button></div>';
    document.getElementById("pular").onclick = telaRedacao;
    var ta = document.getElementById("txt"), cont = document.getElementById("cont"), bt = document.getElementById("entregar");
    function atualiza() { var n = palavras(ta.value); cont.textContent = n + " palavra(s)" + (n < MIN_CURTA ? " · faltam " + (MIN_CURTA - n) + " para entregar" : " · pronto para entregar"); cont.className = "contador" + (n >= MIN_CURTA ? " ok" : ""); bt.disabled = n < MIN_CURTA; }
    ta.addEventListener("input", atualiza); atualiza();
    bt.onclick = function () {
      var reg = { id: Date.now().toString(36), tipo: "entrada", sala: item.tema && porId[item.tema] ? item.tema : "espelho", pergunta: q, texto: ta.value.trim(), data: agora(), enviada: false };
      S.respostas.push(reg); S.entrada.total++;
      ganha(10, bt); enviaForm(reg); salvar(); desenhaBarra();
      autoavaliacao(guia, reg, telaRedacao, false, porId[reg.sala]);
    };
  }

  /* ---------------- redação ---------------- */
  function telaRedacao() {
    if (S.rodada && S.rodada.modo !== "mista") { S.rodada = null; salvar(); }
    desenhaBarra(); topo();
    var c = concluidas();
    var html = '<div class="dateline" style="margin-top:18px"><span>' + esc(S.email) + '</span><span>' + c + ' de 8 mesas fechadas</span><span>' + S.respostas.length + ' resposta(s) entregue(s)</span></div>';
    html += avisoFim();
    if (S.rodada) {
      var r = S.rodada;
      html += '<div class="aviso" style="border-color:var(--ouro);background:#fff9ec;margin-bottom:16px"><b style="color:var(--tinta)">Rodada em andamento:</b> questão ' + (r.i + 1) + ' de ' + r.itens.length + '. <button class="btn" style="margin-left:8px;padding:6px 14px;font-size:14px" id="continuar">Continuar de onde parei</button></div>';
    }
    html += '<div class="manchete" style="font-size:clamp(28px,4vw,40px)">A redação</div><div class="progresso"><i style="width:' + (c / 8 * 100) + '%"></i></div>' +
      '<p class="linhafina" style="font-size:18px">Cada rodada sorteia as teorias: três respostas curtas (pelo menos ' + MIN_CURTA + ' palavras) e uma longa (pelo menos ' + MIN_DISS + '). Você só descobre a teoria da questão depois de entregar. Uma mesa fecha quando você entrega duas respostas daquela teoria; feche as oito para abrir o Fechamento.</p>' +
      '<div class="acoes"><button class="btn verm" id="nova" style="font-size:18px;padding:12px 22px">Nova rodada: teorias sorteadas</button></div>' +
      '<h2 class="secao">As oito mesas</h2><p class="mini">Clique numa mesa para estudar a pauta da teoria.</p><div class="grade">';
    TEORIAS.forEach(function (t) {
      var s = S.salas[t.id], ent = s && s.entregues ? s.entregues : 0;
      var st = s && s.concluida ? "Fechada" : (ent ? ent + " de 2 respostas" : "Nova pauta");
      html += '<button class="mesa" style="--c:' + t.cor + '" data-sala="' + t.id + '"><span class="simb">' + t.simbolo + '</span><div class="num">Mesa ' + t.n + '</div><div class="nome">' + esc(t.nome) + '</div><div class="st">' + st + '</div>' + (s && s.concluida ? '<span class="carimbo">FECHADA</span>' : '') + '</button>';
    });
    var aberto = c >= 8;
    html += '<button class="mesa especial' + (aberto ? '' : ' trancada') + '" data-especial="fechamento"><span class="simb">' + (aberto ? '✎' : '🔒') + '</span><div class="num">Fechamento</div><div class="nome">O parecer da prova</div><div class="st">' + (aberto ? 'Aberto · pareceres entregues: ' + S.pareceres : 'Abre com as oito mesas fechadas') + '</div></button>';
    html += '</div><h2 class="secao">Crachás</h2><div>';
    TEORIAS.forEach(function (t) { var ok = S.salas[t.id] && S.salas[t.id].concluida; html += '<span class="cracha' + (ok ? '' : ' off') + '" style="--c:' + t.cor + '">' + t.simbolo + ' ' + esc(t.curto) + '</span>'; });
    html += '<span class="cracha' + (S.respostas.length >= 20 ? '' : ' off') + '" style="--c:var(--ouro)">✍ 20 respostas</span>';
    html += '<span class="cracha' + (S.pareceres ? '' : ' off') + '" style="--c:var(--vermelho)">✎ Edição fechada</span></div>';
    html += '<div class="acoes"><button class="btn sec" id="trocar">Trocar de e-mail</button><button class="btn sec" id="resp">Minhas respostas e envio</button></div>';
    html += '<div class="rodape">Prepara para a prova de ' + esc(CONFIG.dataProva) + '. Progresso salvo neste navegador.</div>';
    app.innerHTML = html;
    app.querySelectorAll("[data-sala]").forEach(function (b) { b.onclick = function () { telaPauta(b.dataset.sala); }; });
    document.getElementById("nova").onclick = function () { confirmaTroca(novaMista); };
    app.querySelector('[data-especial="fechamento"]').onclick = function () { if (aberto) telaFechamentoEscolha(); else toast("Feche as oito mesas para abrir o Fechamento."); };
    document.getElementById("trocar").onclick = function () { telaCapa(); };
    document.getElementById("resp").onclick = telaRespostas;
    var cont = document.getElementById("continuar"); if (cont) cont.onclick = mostraItem;
  }

  function confirmaTroca(fn) {
    if (S.rodada) confirma("Você tem uma rodada em andamento. Começar outra apaga essa rodada (seus pontos e as respostas já entregues ficam). Continuar?", fn);
    else fn();
  }

  /* ---------------- pauta da teoria (para estudar) ---------------- */
  function telaPauta(id) {
    var t = porId[id]; desenhaBarra(); topo();
    var s = S.salas[id], ent = s && s.entregues ? s.entregues : 0;
    app.innerHTML = '<div class="dateline" style="margin-top:18px"><span>Mesa ' + t.n + '</span><span>Pauta para estudar</span><span>' + (s && s.concluida ? "Mesa fechada" : ent + " de 2 respostas") + '</span></div>' +
      '<div class="pauta" style="--c:' + t.cor + '"><div class="tipo" style="--c:' + t.cor + '">' + t.simbolo + ' ' + esc(t.nome) + '</div>' +
      '<div class="frase">' + esc(t.frase) + '</div><dl class="ficha">' +
      '<dt>Pergunta-chave</dt><dd>' + esc(t.pergunta) + '</dd>' +
      '<dt>Autores</dt><dd>' + esc(t.autores) + '</dd>' +
      '<dt>Conceitos</dt><dd>' + t.conceitos.map(esc).join(" · ") + '</dd>' +
      '<dt>Força</dt><dd>' + esc(t.forca) + '</dd>' +
      '<dt>Limite</dt><dd>' + esc(t.limite) + '</dd>' +
      '<dt>Rival principal</dt><dd>' + esc(t.rival) + '</dd>' +
      '<dt>Armadilha da prova</dt><dd><b>' + esc(t.armadilha) + '</b></dd></dl>' +
      '<div class="arquivo"><div class="tipo" style="--c:var(--cinza)">Do arquivo (Traquina, org., 1999)</div><q>' + esc(t.arquivo.txt) + '</q><div class="ref">' + esc(t.arquivo.ref) + '. ' + esc(t.arquivo.nota) + '</div></div></div>' +
      '<div class="acoes"><button class="btn verm" id="nova">Nova rodada: teorias sorteadas</button><button class="btn sec" id="volta">Voltar à redação</button></div>' +
      '<p class="mini">As teorias entram por sorteio nas rodadas; esta pauta é para estudar. A mesa fecha quando você entrega duas respostas desta teoria.</p>';
    document.getElementById("nova").onclick = function () { confirmaTroca(novaMista); };
    document.getElementById("volta").onclick = telaRedacao;
  }

  /* ---------------- montagem da rodada mista ---------------- */
  function sorteiaTeorias(n) {
    var pool = TEORIAS.map(function (t) { var s = S.salas[t.id]; return { id: t.id, w: (s && s.concluida) ? 1 : 3 }; });
    var out = [];
    while (out.length < n && pool.length) {
      var tot = pool.reduce(function (a, x) { return a + x.w; }, 0), r = Math.random() * tot, i = 0;
      while (i < pool.length - 1 && r >= pool[i].w) { r -= pool[i].w; i++; }
      out.push(pool[i].id); pool.splice(i, 1);
    }
    return out;
  }
  function escolheItem(lista) {
    S.vistas = S.vistas || {};
    var novos = lista.filter(function (x) { return !S.vistas[x.id]; });
    var x = sorteia(novos.length ? novos : lista, 1)[0];
    S.vistas[x.id] = 1; return x;
  }
  function novaMista() {
    var ts = sorteiaTeorias(N_CURTAS + N_LONGAS);
    var itens = ts.map(function (tid, i) {
      var longa = i >= N_CURTAS;
      var x = escolheItem(longa ? BANCO.longas[tid] : BANCO.curtas[tid]);
      return { tipo: longa ? "longa" : "curta", sala: tid, id: x.id };
    });
    S.rodada = { modo: "mista", itens: itens, i: 0, res: [], fechou: [], inicio: agora() };
    salvar(); mostraItem();
  }

  /* ---------------- exibição de um item ---------------- */
  function pontinhos(r) {
    return '<div class="pontos">' + r.itens.map(function (it, i) {
      var cl = i < r.res.length ? (r.res[i] ? "ok" : "no") : (i === r.i ? "at" : "");
      return '<span class="' + cl + '"></span>';
    }).join("") + '</div>';
  }
  function cabecalhoItem(r) {
    return '<div class="topo-rodada"><div><div class="tipo" style="--c:var(--vermelho)">Rodada mista · teoria sorteada</div><div class="mini">Questão ' + (r.i + 1) + ' de ' + r.itens.length + '</div></div>' + pontinhos(r) + '</div>';
  }
  function recorte(c) {
    return '<div class="recorte"><span class="fonte' + (c.fonte ? ' real' : '') + '">' + (c.fonte ? 'Caso real · ' + esc(c.fonte) : 'Situação hipotética, criada para o treino') + '</span>' + esc(c.txt) + '</div>';
  }

  function mostraItem() {
    var r = S.rodada; if (!r) { telaRedacao(); return; }
    if (r.modo !== "mista") { S.rodada = null; salvar(); telaRedacao(); return; }
    if (r.i >= r.itens.length) { fimRodada(); return; }
    var it = r.itens[r.i], x = BANCO.itens[it.id];
    if (!x) { r.res.push(false); r.i++; salvar(); mostraItem(); return; }
    desenhaBarra(); topo();
    var min = it.tipo === "longa" ? MIN_DISS : MIN_CURTA;
    app.innerHTML = cabecalhoItem(r) + '<div class="cartao" style="--c:var(--vermelho)"><div class="tipo">' + (it.tipo === "longa" ? 'Dissertativa longa' : 'Dissertativa curta') + ' · correção do professor, com apoio de IA</div>' +
      (x.caso ? recorte(x.caso) : '') + '<div class="enun">' + esc(x.q) + '</div>' +
      '<textarea id="txt" placeholder="Escreva aqui. Pelo menos ' + min + ' palavras."></textarea><div class="contador" id="cont"></div>' +
      '<div class="acoes"><button class="btn verm" id="entregar" disabled>Entregar resposta</button><button class="btn sec" id="pular">Pular esta (sem pontos)</button></div>' +
      '<p class="mini">O texto fica salvo enquanto você escreve, mesmo se fechar o navegador.</p></div>' +
      '<div class="acoes"><button class="btn sec" id="sair">Sair e continuar depois</button></div>';
    document.getElementById("sair").onclick = function () { salvar(); telaRedacao(); };
    ligaDissertativa(it, x, min);
  }

  function rascunhoKey() { var r = S.rodada; return "rasc:" + r.inicio + ":" + r.i; }
  function ligaDissertativa(it, x, min) {
    var ta = document.getElementById("txt"), cont = document.getElementById("cont"), bt = document.getElementById("entregar");
    S.rascunhos = S.rascunhos || {};
    ta.value = S.rascunhos[rascunhoKey()] || "";
    function atualiza() {
      var n = palavras(ta.value);
      cont.textContent = n + " palavra(s)" + (n < min ? " · faltam " + (min - n) + " para entregar" : " · pronto para entregar");
      cont.className = "contador" + (n >= min ? " ok" : "");
      bt.disabled = n < min;
    }
    var tmr;
    ta.addEventListener("input", function () { atualiza(); clearTimeout(tmr); tmr = setTimeout(function () { S.rascunhos[rascunhoKey()] = ta.value; salvar(); }, 500); });
    atualiza();
    bt.onclick = function () {
      var r = S.rodada;
      var perg = (x.caso ? "Caso: " + x.caso.txt + (x.caso.fonte ? " (" + x.caso.fonte + ")" : " (situação hipotética)") + " Pergunta: " : "") + x.q;
      var reg = { id: Date.now().toString(36), tipo: it.tipo === "longa" ? "dissertativa" : "curta", sala: it.sala, pergunta: perg, texto: ta.value.trim(), data: agora(), enviada: false };
      S.respostas.push(reg); delete S.rascunhos[rascunhoKey()];
      ganha(it.tipo === "longa" ? 30 : 15, bt);
      var s = sala(it.sala); s.entregues = (s.entregues || 0) + 1; s.ultima = agora();
      if (!s.concluida && s.entregues >= 2) { s.concluida = true; ganha(50); r.fechou = r.fechou || []; r.fechou.push(it.sala); }
      enviaForm(reg);
      r.res.push(true); r.i++; salvar(); desenhaBarra();
      autoavaliacao(x.g, reg, function () { mostraItem(); }, false, porId[it.sala]);
    };
    document.getElementById("pular").onclick = function () {
      confirma("Pular esta questão? Ela não conta para fechar a mesa da teoria.", function () {
        delete S.rascunhos[rascunhoKey()];
        S.rodada.res.push(false); S.rodada.i++; salvar(); mostraItem();
      });
    };
  }

  function autoavaliacao(guia, reg, depois, regua, teoria) {
    topo();
    app.innerHTML = '<div class="cartao"><div class="carimbao">ENTREGUE</div><div class="tipo">Confira sua resposta</div>' +
      (teoria ? '<p><b>Esta questão era da mesa ' + teoria.n + ': <span style="color:' + teoria.cor + '">' + esc(teoria.nome) + '</span>.</b></p>' : '') +
      '<p>' + (CONFIG.envio.acao ? 'Sua resposta foi enviada ao professor.' : 'Sua resposta foi guardada. Mande para o professor pela tela "Minhas respostas".') + ' Agora compare com o que uma boa resposta costuma ter e marque o que você fez:</p>' +
      (regua ? '<div class="regua"><div><b>Precisão conceitual</b>Usou cada teoria com seus conceitos certos?</div><div><b>Evidência do caso</b>Citou elementos concretos do caso?</div><div><b>Juízo comparativo</b>Disse qual explica melhor, e por quê?</div></div>' : '') +
      '<div class="checklist">' + guia.map(function (g, i) { return '<label><input type="checkbox" data-i="' + i + '"><span>' + esc(g) + '</span></label>'; }).join("") + '</div>' +
      '<details style="margin-top:12px"><summary class="mini" style="cursor:pointer">Ver o que eu escrevi</summary><div class="resp"><div class="t">' + esc(reg.texto) + '</div></div></details>' +
      '<div class="acoes"><button class="btn" id="seg">Seguir</button></div></div>';
    document.getElementById("seg").onclick = function () {
      var marc = []; app.querySelectorAll(".checklist input").forEach(function (c) { if (c.checked) marc.push(+c.dataset.i); });
      reg.auto = marc.length + "/" + guia.length; salvar(); depois();
    };
  }

  /* ---------------- fim de rodada ---------------- */
  function fimRodada() {
    var r = S.rodada; desenhaBarra(); topo();
    var entregues = r.res.filter(function (x) { return x === true; }).length;
    S.mistas = (S.mistas || 0) + 1;
    var html = '<div class="placar"><div class="tipo" style="--c:var(--vermelho)">Rodada mista</div><div class="grande">' + entregues + '/' + r.itens.length + '</div><div class="mini">respostas entregues</div>' +
      '<ul class="lista" style="text-align:left;max-width:640px;margin:14px auto">';
    r.itens.forEach(function (it, i) { var t = porId[it.sala]; html += '<li><b style="color:' + t.cor + '">' + esc(t.nome) + '</b> · ' + (it.tipo === "longa" ? "longa" : "curta") + ' · ' + (r.res[i] ? "entregue" : "pulada") + '</li>'; });
    html += '</ul>';
    (r.fechou || []).forEach(function (tid) { var t = porId[tid]; html += '<div class="carimbao">MESA FECHADA</div><p>Crachá <span class="cracha" style="--c:' + t.cor + '">' + t.simbolo + ' ' + esc(t.curto) + '</span> conquistado. +50 XP</p>'; });
    var c = concluidas();
    html += '<p class="mini" style="max-width:640px;margin:10px auto">Uma mesa fecha quando você entrega duas respostas daquela teoria. ' + (c >= 8 ? 'As oito estão fechadas: o Fechamento está aberto.' : 'Faltam ' + (8 - c) + ' mesa(s) para abrir o Fechamento.') + '</p>';
    html += '</div><div class="acoes" style="justify-content:center"><button class="btn verm" id="denovo">Nova rodada (novas questões)</button><button class="btn sec" id="red">Voltar à redação</button></div>';
    S.rodada = null; salvar(); desenhaBarra();
    app.innerHTML = html;
    document.getElementById("denovo").onclick = novaMista;
    document.getElementById("red").onclick = telaRedacao;
    if (c === 8 && !S.avisoFech) { S.avisoFech = true; salvar(); setTimeout(function () { toast("As oito mesas estão fechadas: o Fechamento abriu!"); }, 600); }
  }

  /* ---------------- fechamento (parecer) ---------------- */
  function telaFechamentoEscolha() {
    desenhaBarra(); topo();
    var html = '<div class="dateline" style="margin-top:18px"><span>Fechamento</span><span>Parecer no formato da prova</span><span>Pareceres entregues: ' + S.pareceres + '</span></div>' +
      '<div class="manchete">Feche a edição</div><p class="linhafina">Escolha um caso. Escreva um parecer com duas teorias concorrentes, evidência do caso e um juízo sobre qual explica melhor. É o treino mais próximo da prova de ' + esc(CONFIG.dataProva) + '.</p>' +
      '<div class="regua"><div><b>Precisão conceitual</b>Cada teoria com seus conceitos e autores certos.</div><div><b>Evidência do caso</b>Elementos concretos: palavras, fontes, posição na página.</div><div><b>Juízo comparativo</b>Qual explica melhor, e por quê.</div></div><div class="grade">';
    PARECERES.forEach(function (p, i) {
      var feito = S.respostas.some(function (r) { return r.tipo === "parecer" && r.pi === i; });
      html += '<button class="mesa" style="--c:' + (p.fonte ? 'var(--vermelho)' : 'var(--cinza)') + '" data-p="' + i + '"><div class="num">' + (p.fonte ? 'Caso real' : 'Situação hipotética') + '</div><div class="nome">' + esc(p.titulo) + '</div><div class="st">' + esc(p.fonte || 'Criada para o treino') + '</div>' + (feito ? '<span class="carimbo">ENTREGUE</span>' : '') + '</button>';
    });
    html += '</div><div class="acoes"><button class="btn sec" id="volta">Voltar à redação</button></div>';
    app.innerHTML = html;
    app.querySelectorAll("[data-p]").forEach(function (b) { b.onclick = function () { telaParecer(+b.dataset.p); }; });
    document.getElementById("volta").onclick = telaRedacao;
  }
  function telaParecer(i) {
    var p = PARECERES[i]; desenhaBarra(); topo();
    S.rascunhos = S.rascunhos || {}; var key = "parecer:" + i;
    app.innerHTML = '<div class="topo-rodada"><div class="tipo">Fechamento · parecer</div><div class="mini">Mínimo de ' + MIN_PARECER + ' palavras</div></div>' +
      '<div class="cartao"><div class="enun" style="font-family:var(--titulo);font-weight:900;font-size:28px;margin-top:0">' + esc(p.titulo) + '</div>' +
      '<div class="recorte"><span class="fonte' + (p.fonte ? ' real' : '') + '">' + (p.fonte ? 'Caso real · ' + esc(p.fonte) : 'Situação hipotética, criada para o treino') + '</span>' + esc(p.caso.replace(/^(Caso real|Situação hipotética)\.\s*/, "")) + '</div>' +
      '<div class="enun" style="font-size:19px"><b>Pedido:</b> ' + esc(p.pede) + '</div>' +
      '<details><summary class="mini" style="cursor:pointer">Abrir o banco de teorias (como virá na prova)</summary><ul class="lista">' + TEORIAS.map(function (t) { return '<li><b>' + esc(t.nome) + ':</b> ' + esc(t.frase) + '</li>'; }).join("") + '</ul></details>' +
      '<textarea id="txt" style="min-height:320px" placeholder="Teoria 1: ...&#10;Teoria 2: ...&#10;Juízo comparativo: ..."></textarea><div class="contador" id="cont"></div>' +
      '<div class="acoes"><button class="btn verm" id="entregar" disabled>Entregar parecer</button><button class="btn sec" id="volta">Voltar (o texto fica salvo)</button></div></div>';
    var ta = document.getElementById("txt"), cont = document.getElementById("cont"), bt = document.getElementById("entregar");
    ta.value = S.rascunhos[key] || "";
    function atualiza() { var n = palavras(ta.value); cont.textContent = n + " palavra(s)" + (n < MIN_PARECER ? " · faltam " + (MIN_PARECER - n) : " · pronto para entregar"); cont.className = "contador" + (n >= MIN_PARECER ? " ok" : ""); bt.disabled = n < MIN_PARECER; }
    var tmr; ta.addEventListener("input", function () { atualiza(); clearTimeout(tmr); tmr = setTimeout(function () { S.rascunhos[key] = ta.value; salvar(); }, 500); });
    atualiza();
    document.getElementById("volta").onclick = function () { S.rascunhos[key] = ta.value; salvar(); telaFechamentoEscolha(); };
    bt.onclick = function () {
      var reg = { id: Date.now().toString(36), tipo: "parecer", pi: i, sala: "fechamento", pergunta: p.titulo + (p.fonte ? " (" + p.fonte + ")" : " (situação hipotética)") + ". " + p.pede, texto: ta.value.trim(), data: agora(), enviada: false };
      S.respostas.push(reg); S.pareceres++; delete S.rascunhos[key];
      ganha(80, bt); enviaForm(reg); salvar(); desenhaBarra();
      autoavaliacao(["Escolhi duas teorias que de fato disputam o caso.", "Expliquei cada teoria com seus conceitos (não só com o nome).", "Citei elementos concretos do caso: palavras, fontes, títulos, posição na página.", "Separei o que a evidência prova do que ela não prova.", "Terminei dizendo qual teoria explica melhor, e por quê."], reg, telaFechamentoEscolha, true);
    };
  }

  /* ---------------- envio ---------------- */
  function enviaForm(reg) {
    var E = CONFIG.envio; if (!E || !E.acao) return;
    try {
      var c = E.campos, f = new URLSearchParams();
      f.append(c.email, S.email); f.append(c.tipo, reg.tipo); f.append(c.sala, reg.sala === "fechamento" ? "Fechamento" : porId[reg.sala].nome);
      f.append(c.pergunta, reg.pergunta); f.append(c.resposta, reg.texto);
      f.append(c.dados, JSON.stringify({ v: VERSAO, xp: S.xp, mesas: concluidas(), respostas: S.respostas.length, auto: reg.auto || "", data: reg.data }));
      fetch(E.acao, { method: "POST", mode: "no-cors", body: f }).then(function () { reg.enviada = true; salvar(); desenhaBarra(); }).catch(function () {});
    } catch (e) {}
  }
  function textoCompleto(soPend) {
    var lista = S.respostas.filter(function (r) { return !soPend || !r.enviada; });
    var l = ["O FECHAMENTO · respostas para correção", "Teoria do Jornalismo · PUC-Campinas · 2026/2", "E-mail: " + S.email, "Gerado em: " + dataBR(agora()),
      "Mesas fechadas: " + concluidas() + "/8 · XP: " + S.xp + " · respostas: " + S.respostas.length, ""];
    lista.forEach(function (r, i) {
      l.push("==== " + (i + 1) + ". " + rotuloTipo(r.tipo).toUpperCase() + " · " + (r.sala === "fechamento" ? "Fechamento" : porId[r.sala].nome) + " · " + dataBR(r.data));
      l.push("Pergunta: " + r.pergunta); l.push(""); l.push(r.texto); l.push(""); if (r.auto) l.push("(Autoavaliação: " + r.auto + " itens marcados)"); l.push("");
    });
    return l.join("\n");
  }
  function telaRespostas() {
    desenhaBarra(); topo();
    var n = S.respostas.length;
    var html = '<div class="dateline" style="margin-top:18px"><span>Minhas respostas</span><span>' + n + ' entregue(s)</span><span>' + esc(S.email) + '</span></div>' +
      '<div class="manchete" style="font-size:clamp(28px,4vw,40px)">' + (CONFIG.envio.acao ? 'Suas respostas' : 'Mande para o professor') + '</div>' +
      '<p class="linhafina">' + esc(fraseCorrecao()) + ' A correção não vale nota: serve para você chegar à prova sabendo onde acerta e onde erra.</p>';
    if (CONFIG.envio.acao) html += '<div class="aviso" style="border-color:var(--verde);background:#f1faf4"><b style="color:var(--verde)">Envio automático ligado.</b> Cada resposta vai para o professor no momento em que você entrega. Os botões abaixo servem de cópia de segurança.</div>';
    else html += '<div class="aviso"><b>Como enviar:</b> clique em "Baixar arquivo" e mande o arquivo por e-mail para <b>' + esc(CONFIG.emailProfessor) + '</b>. O botão "Abrir e-mail" já prepara a mensagem; se o texto for longo, anexe o arquivo baixado.</div>';
    html += '<div class="acoes"><button class="btn verm" id="baixar"' + (n ? '' : ' disabled') + '>Baixar arquivo</button><button class="btn" id="mail"' + (n ? '' : ' disabled') + '>Abrir e-mail</button><button class="btn sec" id="copiar"' + (n ? '' : ' disabled') + '>Copiar tudo</button></div>';
    html += '<h2 class="secao">Entregues</h2>';
    if (!n) html += '<p>Nenhuma resposta ainda. Cada rodada pede três respostas curtas e uma longa, e o Fechamento pede um parecer.</p>';
    S.respostas.slice().reverse().forEach(function (r) {
      html += '<div class="resp"><div class="meta">' + rotuloTipo(r.tipo) + ' · ' + esc(r.sala === "fechamento" ? "Fechamento" : porId[r.sala].nome) + ' · ' + dataBR(r.data) + (r.enviada ? '<span class="tag ok">ENVIADA</span>' : '') + '</div><div class="q">' + esc(r.pergunta) + '</div><div class="t">' + esc(r.texto) + '</div></div>';
    });
    html += '<div class="acoes"><button class="btn sec" id="volta">Voltar à redação</button></div>';
    app.innerHTML = html;
    document.getElementById("volta").onclick = telaRedacao;
    if (!n) return;
    document.getElementById("baixar").onclick = function () {
      var blob = new Blob([textoCompleto(false)], { type: "text/plain;charset=utf-8" });
      var a = document.createElement("a"); a.href = URL.createObjectURL(blob);
      a.download = "fechamento-respostas-" + S.email.split("@")[0].replace(/[^\w.-]/g, "") + ".txt";
      document.body.appendChild(a); a.click(); setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 500);
      toast("Arquivo baixado. Agora anexe no e-mail para o professor.");
    };
    document.getElementById("mail").onclick = function () {
      var corpo = textoCompleto(false);
      if (corpo.length > 1700) corpo = "Professor, seguem minhas respostas do jogo O Fechamento em arquivo anexo (baixado na tela Minhas respostas).\n\nE-mail: " + S.email + "\nRespostas: " + n;
      location.href = "mailto:" + CONFIG.emailProfessor + "?subject=" + encodeURIComponent("O Fechamento · respostas · " + S.email) + "&body=" + encodeURIComponent(corpo);
    };
    document.getElementById("copiar").onclick = function () {
      var t = textoCompleto(false);
      (navigator.clipboard ? navigator.clipboard.writeText(t) : Promise.reject()).then(function () { toast("Copiado. Cole no corpo do e-mail."); }, function () {
        var ta = document.createElement("textarea"); ta.value = t; document.body.appendChild(ta); ta.select(); try { document.execCommand("copy"); toast("Copiado."); } catch (e) { toast("Não deu para copiar; use Baixar arquivo."); } ta.remove();
      });
    };
  }

  /* ---------------- início ---------------- */
  telaCapa();
})();
