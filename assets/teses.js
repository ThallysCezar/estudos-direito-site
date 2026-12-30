/* Módulo de teses penais. app.js carrega este arquivo e dados/teses.js só nas páginas de teses e passa as suas funções em A.
   Progresso em S.te: c resultado por questão {a,e,err,u,tp}, t por tese {a,e,s: acertos seguidos}, x confusões "certa>marcada",
   p etapas do raciocínio, d discursivas {x: texto, v: espelho aberto, k: correção}, g filtro, n quantidade. */
window.TESES_APP=function(A){
"use strict";
var D=window.TESES_DADOS,F=D.FASES,EF=D.EFEITOS,P=D.PEDIDOS,T=D.TESES,G=D.GRUPOS,C=D.CASOS,LC=D.LACUNAS,$=A.$,$$=A.$$,esc=A.esc,pl=A.pl,FIRME=3;
var CI={},GI={};C.forEach(function(c){CI[c.id]=c;});G.forEach(function(g){GI[g.id]=g;});
var ETAPAS=["Tese","Fase","Consequência","Pedido","Fundamento"];
var MODOS=[
 ["rapido","raio","Quiz rápido","Uma frase, uma tese. Para reconhecer de primeira."],
 ["escolha","ine","Múltipla escolha","Caso curto e quatro teses. A correção explica cada alternativa."],
 ["comparar","mat","Comparar teses parecidas","Situações quase iguais, lado a lado. Dê a cada uma a sua tese."],
 ["passos","cro","Raciocínio em 5 etapas","Tese, fase, consequência, pedido e artigo do mesmo caso."],
 ["pedido","alvo","Qual é o pedido?","A tese já está dada. Escolha o que pedir ao juiz."],
 ["artigo","edi","Complete o artigo","Escreva o número que falta na fundamentação."],
 ["pegadinhas","mira","Pegadinhas no estilo FGV","O enunciado tenta levar você à tese errada."],
 ["discursiva","dis","Discursivas","Escreva a resposta e corrija pelo espelho, vale 1,25."]];
function te(){var S=A.S(),s=S.te;["c","t","x","p","d"].forEach(function(k){if(!s[k]||typeof s[k]!=="object")s[k]={};});if(s.g!=="fracas"&&!D.TG[s.g])s.g="";s.n=+s.n||5;return s;}
function nome(k,g){return T[k]?T[k][0]:P[k]?P[k][1]:g&&g.x?g.x[k]:"";}
function firme(t){return ((te().t[t]||{}).s||0)>=FIRME;}
function fraca(t){var r=te().t[t];return !!r&&r.e>0&&r.s<FIRME;}
function serve(t){var g=te().g;return !g||(g==="fracas"?fraca(t):!!T[t]&&T[t][1]===g);}
function pares(){var x=te().x,o={};Object.keys(x).forEach(function(k){var a=k.split(">");if(!(x[k]>0)||!T[a[0]]||!T[a[1]])return;var id=a.slice().sort().join("-");o[id]=(o[id]||0)+x[k];});return Object.keys(o).map(function(k){return {id:k,n:o[k],a:k.split("-")};}).sort(function(a,b){return b.n-a.n;});}
/* primeiro o que errou, depois o que ainda não viu, por fim o que já acertou */
function escolhe(l,n){var c=te().c,v=function(k){var r=c[k];return !r?1:r.err?0:2;};return A.mistura(l).sort(function(a,b){return v(a.k)-v(b.k);}).slice(0,n);}
function grava(k,t,ok,marcada,ops){var s=te(),r=s.c[k]||{a:0,e:0};r[ok?"a":"e"]++;r.err=!ok;r.u=A.hoje();if(T[t])r.tp=T[t][2];s.c[k]=r;
  if(T[t]){var z=s.t[t]||{a:0,e:0,s:0};z[ok?"a":"e"]++;z.s=ok?z.s+1:0;s.t[t]=z;
    if(!ok&&T[marcada])s.x[t+">"+marcada]=(s.x[t+">"+marcada]||0)+1;
    if(ok)(ops||[]).forEach(function(o){var y=t+">"+o;if(s.x[y]){s.x[y]--;if(!s.x[y])delete s.x[y];}});}
  A.ganha("te:"+k+":"+A.hoje(),ok?A.PT.certa:A.PT.errada);A.somaHoje("q");A.salva();}
function gravaEtapa(i,ok){var p=te().p,r=p[i]||{a:0,e:0};r[ok?"a":"e"]++;p[i]=r;A.salva();}
function lei(t){return '<details class="fc"><summary>Texto da lei</summary><p class="tz-lei">'+esc(T[t][7])+'</p></details>';}
function estuda(t){return '<a href="#/t/'+T[t][2]+'">Estudar '+A.TP[T[t][2]].t+'</a>';}
function art(c){return c.b||P[c.p][2];}
function bloco(t,h){return '<h4>'+t+'</h4>'+h;}

/* ---------- montagem das questões ---------- */
/* {k,t,rot,caso,q,ops:[[valor,texto]],c,exp(marcada),et: etapa,solo: não volta} */
function linhas(){var o=[];G.forEach(function(g){g.r.forEach(function(r,i){o.push({k:"g:"+g.id+":"+i,t:r[1],g:g,r:r});});});return o;}
function qLinha(x,so){var g=x.g,r=x.r,todas=[];g.r.forEach(function(z){if(todas.indexOf(z[1])<0)todas.push(z[1]);});Object.keys(g.x||{}).forEach(function(z){if(todas.indexOf(z)<0)todas.push(z);});
  var ops=so||[r[1]].concat(A.mistura(todas.filter(function(z){return z!==r[1];})).slice(0,3));
  return {k:x.k,t:r[1],rot:"Quiz rápido",caso:"",q:r[0],ops:A.mistura(ops).map(function(o){return [o,nome(o,g)];}),c:r[1],exp:function(m){
    return bloco("Por que é "+nome(r[1],g).charAt(0).toLowerCase()+nome(r[1],g).slice(1),'<p>'+r[2]+'</p>')+(m!==r[1]&&T[m]?bloco("Quando seria a que você marcou",'<p><b>'+T[m][0]+':</b> '+T[m][4]+'</p>'):"")+bloco("Como separar",'<p>'+g.d+'</p>')+(T[r[1]]?'<p class="tz-f"><b>Fundamentação:</b> '+T[r[1]][6]+'</p>'+lei(r[1])+'<p>'+estuda(r[1])+'</p>':P[r[1]]?'<p class="tz-f"><b>Fundamentação:</b> '+P[r[1]][2]+'</p>':"");}};}
function expTese(c,m){var ns=Object.keys(c.n).sort(function(a,b){return (b===m)-(a===m);});
  return bloco("Por que é "+T[c.t][0].charAt(0).toLowerCase()+T[c.t][0].slice(1),'<p>'+c.e+'</p>')+(c.g?'<p class="esp-a"><b>A pegadinha.</b> '+c.g+'</p>':"")+
  bloco("Por que não as outras",'<ul>'+ns.map(function(n){return '<li><b>'+T[n][0]+(n===m?" (a que você marcou)":"")+':</b> '+c.n[n]+'</li>';}).join("")+'</ul>')+
  '<p class="tz-f"><b>Fundamentação da tese:</b> '+T[c.t][6]+'<br><b>Pedido nesta fase:</b> '+P[c.p][1]+'. '+art(c)+'</p>'+lei(c.t)+bloco("Como reconhecer na prova",'<p>'+T[c.t][4]+'</p>')+'<p>'+estuda(c.t)+'</p>';}
function qTese(c,so){var o=so||[c.t].concat(Object.keys(c.n));return {k:"c:"+c.id,t:c.t,rot:"Caso inédito",caso:c.c,q:"Qual tese a defesa deve alegar como principal?",ops:A.mistura(o).map(function(z){return [z,T[z][0]];}),c:c.t,exp:function(m){return expTese(c,m);}};}
function qPedido(c){return {k:"p:"+c.id,t:c.t,neutra:true,rot:"Pedido cabível",caso:c.c,q:"A tese é "+T[c.t][0].charAt(0).toLowerCase()+T[c.t][0].slice(1)+". O que a defesa deve pedir?",ops:A.mistura([c.p].concat(c.x)).map(function(z){return [z,P[z][1]];}),c:c.p,exp:function(){return expPedido(c);}};}
function expPedido(c){return bloco("Por que este pedido",'<p>'+c.q+'</p>')+'<p class="tz-f"><b>Fase:</b> '+F[c.f][0]+'. '+F[c.f][1]+'<br><b>Fundamentação:</b> '+art(c)+'</p>'+(c.g?'<p class="esp-a"><b>A pegadinha.</b> '+c.g+'</p>':"");}
function passos(c){
  var a=qTese(c),b=qPedido(c),fs=A.mistura(Object.keys(F).filter(function(z){return z!==c.f;})).slice(0,3).concat(c.f),ef=P[c.p][0],es=[ef];
  c.x.forEach(function(z){if(es.indexOf(P[z][0])<0)es.push(P[z][0]);});A.mistura(Object.keys(EF)).forEach(function(z){if(es.length<4&&es.indexOf(z)<0)es.push(z);});
  var l=[a,
   {q:"Em que momento do processo estamos? Qual é a peça ou medida?",ops:A.mistura(fs).map(function(z){return [z,F[z][0]];}),c:c.f,exp:function(m){return '<p>'+F[c.f][1]+'</p>'+(m!==c.f?'<p><b>'+F[m][0]+':</b> '+F[m][1]+'</p>':"")+bloco("Onde alegar esta tese",'<p>'+T[c.t][5]+'</p>');}},
   {q:"Se o juiz aceitar a tese, o que acontece?",ops:A.mistura(es).map(function(z){return [z,EF[z]];}),c:ef,exp:function(){return '<p>'+c.q+'</p>';}},
   {q:"O que você pede ao juiz?",ops:b.ops,c:c.p,exp:function(){return '<p>'+c.q+'</p>';}},
   {q:"Qual artigo sustenta o pedido?",ops:A.mistura([c.p].concat(c.x)).map(function(z){return [z,z===c.p?art(c):P[z][2]];}),c:c.p,exp:function(m){return (m!==c.p?'<p><b>'+P[m][2]+'</b> é a base de outro pedido: '+P[m][1]+'.</p>':"")+'<p class="tz-f"><b>Tese:</b> '+T[c.t][6]+'<br><b>Pedido:</b> '+art(c)+'</p>'+lei(c.t);}}];
  l.forEach(function(x,i){x.k="c:"+c.id;x.t=c.t;x.caso=c.c;x.rot="Etapa "+(i+1)+" de 5: "+ETAPAS[i].toLowerCase();x.et=i;x.solo=true;});
  l.push({txt:'<p class="caso2">'+c.c+'</p><ol class="tz-r"><li><b>Tese:</b> '+T[c.t][0]+'. '+c.e+'</li><li><b>Fase:</b> '+F[c.f][0]+'.</li><li><b>Consequência:</b> '+EF[ef]+'</li><li><b>Pedido:</b> '+P[c.p][1]+'.</li><li><b>Fundamento:</b> '+T[c.t][6]+'. Para o pedido: '+art(c)+'.</li></ol>'+(c.g?'<p class="esp-a"><b>A pegadinha.</b> '+c.g+'</p>':"")+'<p>Para treinar a escrita, junte as cinco partes em um parágrafo. <a href="#/teses/discursiva/'+c.id+'">Escrever este caso</a></p>',tt:"A resposta completa",rot:"Caso resolvido"});
  return l;}

/* ---------- sessão ---------- */
function sessao(l,fim,volta){
  var fila=l.map(function(x){return {x:x,v:0};}),tot=fila.length,ok=0,prim=0,n=l.filter(function(x){return !x.txt;}).length,p0=A.S().pts,ini=0,seg=0,errou={};
  A.main('<div id="ses"><div class="ses"><div class="st0"><a class="sair" href="'+volta+'" aria-label="Sair">'+A.ic("x")+'</a><div class="pgs" role="progressbar" aria-label="Progresso" aria-valuemin="0" aria-valuemax="100"><i></i></div></div><div class="palco"></div><div class="pe"></div></div></div>');
  document.body.classList.add("foco");A.solta(function(){document.body.classList.remove("foco");document.onkeydown=null;});
  var pal=$("#ses .palco"),pe=$("#ses .pe");
  function anda(){$("#ses .pgs i").style.width=100*ok/tot+"%";$("#ses .pgs").setAttribute("aria-valuenow",Math.round(100*ok/tot));}
  function bt(t,c,f){var b=document.createElement("button");b.className="btn gd "+c;b.textContent=t;b.onclick=f;pe.appendChild(b);return b;}
  function limpa(){pe.className="pe";pe.innerHTML="";document.onkeydown=null;}
  function acabou(){A.festa();A.lado();var tr=Object.keys(errou);
    pal.innerHTML=A.L('<div class="fimS">'+A.siri("festa")+'<h1>'+(prim===n?"Tudo certo de primeira":"Treino concluído")+'</h1><p>Você acertou '+prim+' de '+n+' de primeira'+(n?', em cerca de '+pl(Math.max(1,Math.round(seg/n)),"segundo","segundos")+' por questão':"")+'.</p><div class="placas"><div><b>+'+(A.S().pts-p0)+'</b><span>pontos</span></div><div><b>'+(n?Math.round(100*prim/n):100)+'%</b><span>de primeira</span></div></div>'+(tr.length?'<div class="tz-e"><h3>Reveja estas teses</h3><ul>'+tr.map(function(t){return '<li><b>'+T[t][0]+':</b> '+T[t][4]+'</li>';}).join("")+'</ul></div>':"")+'</div>');
    bt("Voltar às teses","lim",function(){A.ir("#/teses");});bt("Nova rodada","pri",fim).focus({preventScroll:true});}
  function prox(){anda();limpa();scrollTo(0,0);if(!fila.length)return acabou();
    var o=fila.shift(),x=o.x;
    if(x.txt){pal.innerHTML=A.L('<div class="tela"><p class="rot">'+x.rot+'</p><h2 tabindex="-1">'+x.tt+'</h2><div class="tz-x">'+x.txt+'</div></div>');bt("Continuar","pri",function(){ok++;prox();}).focus({preventScroll:true});return;}
    pal.innerHTML=A.L('<div class="tela"><p class="rot">'+(o.v?"De novo. ":"")+x.rot+'</p>'+(x.caso?'<p class="caso2">'+x.caso+'</p>':"")+'<h2 class="enu'+(x.caso?" tz-q":"")+'" tabindex="-1">'+x.q+'</h2>'+(x.campo?x.campo:'<div class="ops">'+x.ops.map(function(z,i){return '<button data-i="'+i+'" aria-pressed="false"><kbd>'+"ABCDEFG"[i]+'</kbd><span>'+z[1]+'</span></button>';}).join("")+'</div>')+'<div class="tz-x" id="exp" role="status"></div></div>');
    ini=Date.now();var m=null,bs=$$(".ops button",pal),ins=$$("input",pal),c;
    function responde(){if(c.disabled)return;var certo,h;seg+=o.v?0:Math.min(180,(Date.now()-ini)/1000);
      if(x.campo){var r=x.confere(ins);certo=r;h=x.exp();}
      else{certo=m===x.c;bs.forEach(function(b){var v=x.ops[b.dataset.i][0];b.disabled=true;if(v===x.c)b.classList.add("certa");else if(v===m)b.classList.add("errada");});h=x.exp(m);}
      if(x.et!=null)gravaEtapa(x.et,certo);
      if(!x.et)grava(x.k,x.t,certo,x.neutra?null:m,x.neutra||!x.ops?[]:x.ops.map(function(z){return z[0];}));
      if(certo){if(!o.v)prim++;ok++;}else{if(T[x.t])errou[x.t]=1;if(x.solo)ok++;else fila.push({x:x,v:o.v+1});}
      var certa=x.campo?"":x.ops.filter(function(z){return z[0]===x.c;})[0][1],letra=x.campo?"":"ABCDEFG"[x.ops.map(function(z){return z[0];}).indexOf(x.c)];
      $("#exp").innerHTML=A.L('<p class="tz-g '+(certo?"bom":"ruim")+'"><b>'+(certo?"Você acertou.":"Você errou.")+'</b> '+(x.campo?"":'Gabarito: letra '+letra+", "+certa.replace(/\.$/,"")+".")+'</p>'+h);
      anda();limpa();pe.className="pe "+(certo?"bom":"ruim");bt("Continuar",certo?"vd":"vm",prox).focus({preventScroll:true});A.lado();
      var r2=$("#exp").getBoundingClientRect();if(r2.top>innerHeight-220)scrollBy({top:r2.top-innerHeight*.45,behavior:matchMedia("(prefers-reduced-motion:reduce)").matches?"auto":"smooth"});}
    c=bt("Verificar","pri",responde);c.disabled=true;
    bs.forEach(function(b){b.onclick=function(){m=x.ops[b.dataset.i][0];bs.forEach(function(y){y.setAttribute("aria-pressed",y===b);});c.disabled=false;};});
    if(ins.length){var ns=bt("Não sei","lim",function(){c.disabled=false;responde();});pe.insertBefore(ns,c);ins.forEach(function(i){i.oninput=function(){c.disabled=!ins.every(function(z){return z.value.trim();});};});ins[0].focus({preventScroll:true});}
    document.onkeydown=function(e){if(e.ctrlKey||e.metaKey||e.altKey||!$("#busca").hidden)return;
      if(e.key==="Enter"){if(!c.disabled&&c.isConnected&&document.activeElement.tagName!=="A"&&document.activeElement!==c&&!(document.activeElement.tagName==="BUTTON"&&!document.activeElement.dataset.i)){e.preventDefault();responde();}return;}
      if(ins.length)return;var i="ABCDEFG".indexOf(e.key.toUpperCase());if(i<0&&/^[1-7]$/.test(e.key))i=e.key-1;if(e.key.length===1&&bs[i]&&!bs[i].disabled)bs[i].click();};
  }
  prox();
}
/* completar o artigo */
function limpaArt(s){return s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/\b(artigos?|arts?|incisos?|inc|n|do|da|cpp|cp|cf)\b/g," ").replace(/[^a-z0-9]+/g," ").trim();}
function qArtigo(l,i){var r=[];var h=l[1].replace(/\{([^}]+)\}/g,function(_,a){r.push(a);return '<input class="tz-i" type="text" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Artigo que falta, lacuna '+r.length+'" style="width:'+(a.length+4)+'ch">';});
  return {k:"l:"+i,t:l[0],neutra:true,rot:"Complete o artigo. Se houver inciso, escreva também, como em 397, I",q:h,campo:" ",confere:function(ins){var ok=true;ins.forEach(function(z,j){var b=limpaArt(z.value)===limpaArt(r[j]);z.readOnly=true;z.classList.add(b?"certo":"falho");if(!b)ok=false;});return ok;},
    exp:function(){return '<p class="tz-f"><b>Resposta:</b> '+l[1].replace(/\{([^}]+)\}/g,"<b>$1</b>")+'</p><p>'+l[2]+'</p><p><b>Tese:</b> '+T[l[0]][0]+'. '+estuda(l[0])+'</p>'+lei(l[0]);}};}

/* ---------- páginas ---------- */
function vazio(){A.avisa("Nenhuma questão com esse filtro. Mudei para todas as teses.");te().g="";A.salva();}
function casos(f){var l=C.filter(function(c){return (!f||f(c))&&serve(c.t);});if(!l.length){vazio();l=C.filter(function(c){return !f||f(c);});}return l;}
var M={
  rapido:function(){var l=linhas().filter(function(x){return serve(x.t);});if(!l.length){vazio();l=linhas();}return escolhe(l,te().n).map(function(x){return qLinha(x);});},
  escolha:function(){return escolhe(casos().map(function(c){return {k:"c:"+c.id,c:c};}),te().n).map(function(x){return qTese(x.c);});},
  pegadinhas:function(){return escolhe(casos(function(c){return c.g;}).map(function(c){return {k:"c:"+c.id,c:c};}),te().n).map(function(x){return qTese(x.c);});},
  pedido:function(){return escolhe(casos().map(function(c){return {k:"p:"+c.id,c:c};}),te().n).map(function(x){return qPedido(x.c);});},
  passos:function(){return escolhe(casos().map(function(c){return {k:"c:"+c.id,c:c};}),Math.max(1,Math.round(te().n/5))).reduce(function(o,x){return o.concat(passos(x.c));},[]);},
  artigo:function(){var l=LC.map(function(z,i){return {k:"l:"+i,l:z,i:i};}),v=l.filter(function(x){return serve(x.l[0]);});if(!v.length){vazio();v=l;}return escolhe(v,te().n).map(function(x){return qArtigo(x.l,x.i);});}
};
function roda(f){sessao(f(),function(){roda(f);},"#/teses");}
function treinaPar(id){var a=(id||"").split("-");if(a.length!==2||!T[a[0]]||!T[a[1]])return inicio();
  var f=function(){var l=linhas().filter(function(x){return a.indexOf(x.t)>=0&&!x.g.x;}).map(function(x){return {k:x.k,q:qLinha(x,a)};}).concat(C.filter(function(c){return a.indexOf(c.t)>=0;}).map(function(c){return {k:"c:"+c.id,q:qTese(c,a)};}));
    return escolhe(l,Math.max(5,te().n)).map(function(x){x.q.rot=T[a[0]][0]+" ou "+T[a[1]][0].charAt(0).toLowerCase()+T[a[1]][0].slice(1)+"?";return x.q;});};roda(f);}
function inicio(){
  var s=te(),ps=pares().slice(0,4),ts=Object.keys(T),fi=ts.filter(firme).length,et=ETAPAS.map(function(n,i){var r=s.p[i];return {n:n,r:r,p:r?r.a/(r.a+r.e):1,t:r?r.a+r.e:0};}),pior=et.filter(function(x){return x.t>2&&x.p<1;}).sort(function(a,b){return a.p-b.p;})[0],frac=ts.some(fraca);
  if(s.g==="fracas"&&!frac)s.g="";
  A.main(A.topo("Praticar","Teses penais","Treine até reconhecer a tese pelo primeiro sinal do enunciado. Todos os casos são inéditos, escritos para este site.")+
  '<div class="nums"><div><b>'+fi+'<small>/'+ts.length+'</small></b><span>teses firmes, com 3 acertos seguidos</span></div><div><b>'+Object.keys(s.c).length+'</b><span>questões de tese já respondidas</span></div><div><b>'+(pior?pior.n:"-")+'</b><span>'+(pior?"é a sua etapa mais fraca, com "+Math.round(100*pior.p)+"% de acerto":"a etapa mais fraca aparece depois do treino em 5 etapas")+'</span></div></div>'+
  (ps.length?'<h2>O que você mais confunde</h2><div class="g g2">'+ps.map(function(p){return '<a class="cx" href="#/teses/par/'+p.id+'"><h3>'+T[p.a[0]][0]+' e '+T[p.a[1]][0].charAt(0).toLowerCase()+T[p.a[1]][0].slice(1)+'</h3><p class="m">'+pl(p.n,"troca","trocas")+' ainda sem correção. Treinar só este par.</p></a>';}).join("")+'</div>':"")+
  '<h2>Escolha o treino</h2><form class="cx tz-c" id="tf"><label class="f">Teses<select name="g"><option value="">Todas</option>'+(frac?'<option value="fracas"'+(s.g==="fracas"?" selected":"")+'>As que errei</option>':"")+Object.keys(D.TG).map(function(k){return '<option value="'+k+'"'+(s.g===k?" selected":"")+'>'+D.TG[k]+'</option>';}).join("")+'</select></label><label class="f">Questões por treino<select name="n">'+[5,10,15,20].map(function(n){return '<option'+(s.n===n?" selected":"")+'>'+n+'</option>';}).join("")+'</select></label></form>'+
  '<div class="g g2 tz-m">'+MODOS.map(function(m){return '<a class="cx" href="#/teses/'+m[0]+'">'+A.ic(m[1])+'<span><h3>'+m[2]+'</h3><p class="m">'+m[3]+'</p></span></a>';}).join("")+'</div>'+
  '<h2>Suas teses</h2><p class="m p">Comece pelo <a href="#/teses/mapa">mapa das teses</a> se ainda não conhece alguma. A tese fica firme com 3 acertos seguidos. Um erro recomeça a conta.</p>'+
  '<div class="g g2">'+Object.keys(D.TG).map(function(g){return '<section class="cx"><h3>'+D.TG[g]+'</h3><ul class="lista">'+ts.filter(function(t){return T[t][1]===g;}).map(function(t){var r=s.t[t],n=Math.min(FIRME,r?r.s:0);return '<li><a href="#/teses/mapa/'+t+'">'+T[t][0]+'</a><span class="lin">'+(n===FIRME?'<span class="tag ok">Firme</span>':'<span class="m p">'+(r?n+" de "+FIRME:"nova")+'</span>')+'</span></li>';}).join("")+'</ul></section>';}).join("")+'</div>'+
  '<p class="m p" style="margin-top:22px">Os casos e as explicações foram escritos com ajuda de inteligência artificial, conferidos em 30/12/2026, e não passaram por revisão de um advogado. Confira o artigo no seu vade mecum.</p>');
  $("#tf").onchange=function(){s.g=this.g.value;s.n=+this.n.value;A.salva();};$("#tf").onsubmit=function(e){e.preventDefault();};
}
function mapa(ab){
  A.main(A.topo('<a href="#/teses">Teses penais</a>',"Mapa das teses","O que é cada tese, o sinal no enunciado, onde alegar e o artigo.")+
  '<section class="cx"><h3>As cinco perguntas, nesta ordem</h3><ol><li><b>Tese:</b> qual é o problema jurídico do caso?</li><li><b>Fase:</b> em que momento do processo estamos?</li><li><b>Consequência:</b> o que acontece se o juiz concordar?</li><li><b>Pedido:</b> o que requerer?</li><li><b>Fundamento:</b> qual artigo sustenta a tese e qual sustenta o pedido?</li></ol></section>'+
  '<h2>O mesmo problema muda de nome com a fase</h2><div class="rol"><table><thead><tr><th>Problema</th><th>Resposta à acusação</th><th>Memoriais e apelação</th><th>Primeira fase do júri</th></tr></thead><tbody>'+
  [["Falta prova","Rejeição por falta de justa causa, art. 395, III","Absolvição, art. 386, VII","Impronúncia, art. 414"],["O fato não é crime","Absolvição sumária, art. 397, III","Absolvição, art. 386, III","Absolvição sumária, art. 415, III"],["Excludente de ilicitude","Absolvição sumária, art. 397, I","Absolvição, art. 386, VI","Absolvição sumária, art. 415, IV"],["Excludente de culpabilidade","Absolvição sumária, art. 397, II, menos inimputabilidade","Absolvição, art. 386, VI","Absolvição sumária, art. 415, IV"],["Provado que não foi o réu","Alegue e junte a prova. Peça também a rejeição por falta de justa causa","Absolvição, art. 386, IV","Absolvição sumária, art. 415, II"],["O crime é outro","Alegue já, mas a decisão costuma vir na sentença","Desclassificação, art. 383","Desclassificação, art. 419"]].map(function(r){return '<tr><th scope="row">'+r[0]+'</th><td>'+r[1]+'</td><td>'+r[2]+'</td><td>'+r[3]+'</td></tr>';}).join("")+'</tbody></table></div><p class="m p" style="margin-top:10px">Todos os artigos da tabela são do Código de Processo Penal.</p>'+
  Object.keys(D.TG).map(function(g){return '<h2>'+D.TG[g]+'</h2>'+Object.keys(T).filter(function(t){return T[t][1]===g;}).map(function(t){var z=T[t],gs=G.filter(function(q){return q.r.some(function(r){return r[1]===t;});});
    return '<details class="cx tz-d" id="m-'+t+'"'+(t===ab?" open":"")+'><summary><span><b>'+z[0]+'</b><span class="m p">'+z[4]+'</span></span></summary><p>'+z[3]+'</p><table class="ficha"><tr><th scope="row">Onde alegar</th><td>'+z[5]+'</td></tr><tr><th scope="row">Artigo</th><td>'+z[6]+'</td></tr></table><p class="tz-lei">'+esc(z[7])+'</p><p class="lin">'+(gs.length?'<a class="btn mini pri" href="#/teses/comparar/'+gs[0].id+'">Comparar com as parecidas</a>':"")+'<a class="btn mini" href="#/t/'+z[2]+'">'+A.TP[z[2]].t+'</a></p></details>';}).join("");}).join(""));
  if(T[ab])setTimeout(function(){var e=$("#m-"+ab);if(e){e.scrollIntoView({block:"start"});$("summary",e).focus({preventScroll:true});}},0);
}
function comparar(id){
  var g=GI[id];
  if(!g){var c=te().c;return A.main(A.topo('<a href="#/teses">Teses penais</a>',"Comparar teses parecidas","Cada grupo traz situações quase iguais. Um detalhe muda a resposta.")+'<div class="g g2">'+G.map(function(x){var n=0,b=0;x.r.forEach(function(_,i){var r=c["g:"+x.id+":"+i];if(r){n++;if(!r.err)b++;}});return '<a class="cx" href="#/teses/comparar/'+x.id+'"><h3>'+x.t+'</h3><p>'+(n?'<span class="tag'+(b===x.r.length?" ok":"")+'">'+b+' de '+x.r.length+' certas</span>':'<span class="tag">Ainda não feito</span>')+'</p></a>';}).join("")+'</div>');}
  /* uma situação por resposta, primeiro as que errou ou ainda não viu */
  var por={},l=[],rs=te().c;g.r.forEach(function(r,i){(por[r[1]]=por[r[1]]||[]).push(i);});
  Object.keys(por).forEach(function(k){l.push(escolhe(por[k].map(function(i){return {k:"g:"+g.id+":"+i,i:i};}),1)[0].i);});l=A.mistura(l);
  var ops=Object.keys(por).concat(Object.keys(g.x||{}).filter(function(k){return !por[k];})).sort(function(a,b){return nome(a,g)<nome(b,g)?-1:1;}),i=G.indexOf(g),px=G[(i+1)%G.length];
  A.main(A.topo('<a href="#/teses/comparar">Comparar teses</a>',g.t,"Escolha a resposta de cada situação. Confira só no final.")+
  '<details class="fc cx"><summary>Ver a dica antes</summary><p>'+g.d+'</p></details><div id="cp">'+l.map(function(n,j){return '<section class="tz-l" data-n="'+n+'"><p id="cs'+j+'"><b>'+(j+1)+'.</b> '+g.r[n][0]+'</p><select aria-labelledby="cs'+j+'"><option value="">Escolha</option>'+ops.map(function(o){return '<option value="'+o+'">'+nome(o,g)+'</option>';}).join("")+'</select><div role="status"></div></section>';}).join("")+'</div>'+
  '<div class="simpe"><span id="cr" role="status"></span><span class="lin" id="cb"><button class="btn pri" id="cv">Conferir</button></span></div>');
  $("#cv").onclick=function(){var ss=$$("#cp .tz-l"),falta=ss.filter(function(s){return !$("select",s).value;});if(falta.length){A.avisa("Falta escolher "+pl(falta.length,"situação","situações")+".");$("select",falta[0]).focus();return;}
    var b=0;ss.forEach(function(s){var r=g.r[+s.dataset.n],e=$("select",s),ok=e.value===r[1];if(ok)b++;e.disabled=true;s.classList.add(ok?"certo":"falho");grava("g:"+g.id+":"+s.dataset.n,r[1],ok,e.value,ops);
      $("[role=status]",s).innerHTML='<p><b>'+(ok?"Certo.":"Errado. A resposta é: "+nome(r[1],g)+".")+'</b> '+r[2]+'</p>'+(ok||!T[e.value]?"":'<p class="m">'+T[e.value][0]+' seria outro caso: '+T[e.value][4]+'</p>');});
    $("#cr").innerHTML='<b>'+b+' de '+ss.length+'</b> certas';$(".fc").open=true;$(".fc summary").textContent="Como separar";
    $("#cb").innerHTML=A.L('<button class="btn" id="cn">Outra rodada</button><a class="btn pri" href="#/teses/comparar/'+px.id+'">Próxima comparação</a>');$("#cn").onclick=function(){comparar(id);scrollTo(0,0);};A.lado();if(b===ss.length)A.festa();scrollTo(0,0);};
}
var RS=[["A","Acertei"],["P","Em parte"],["E","Errei"]];
function espelho(c){return [["Tese",.55,T[c.t][0]+". "+c.e],["Artigo da tese",.10,T[c.t][6]],["Pedido",.50,P[c.p][1]+". "+c.q],["Artigo do pedido",.10,art(c)]];}
function nota(c){var d=te().d[c.id];if(!d||!d.k)return null;var e=espelho(c),s=0;for(var i=0;i<4;i++){if(!d.k[i])return null;s+=e[i][1]*A.VAL[d.k[i]];}return s;}
function discursiva(id){
  var c=CI[id],s=te();
  if(!c){var l=casos(),nx=A.mistura(l.filter(function(z){return nota(z)==null;}))[0];
    return A.main(A.topo('<a href="#/teses">Teses penais</a>',"Discursivas de tese","Escreva como na prova: tese ligada ao fato, artigo, pedido e artigo do pedido. Os nomes das teses ficam escondidos.")+(nx?'<p><a class="btn pri gd" href="#/teses/discursiva/'+nx.id+'">Sortear um caso</a></p>':"")+
    '<div class="g g3">'+l.map(function(z){var n=nota(z),d=s.d[z.id];return '<a class="cx" href="#/teses/discursiva/'+z.id+'"><h3>Caso '+(C.indexOf(z)+1)+'</h3><p class="m p">'+z.c.slice(0,z.c.lastIndexOf(" ",90))+'...</p><p>'+(n!=null?'<span class="tag ok">'+A.n2(n)+' de 1,25</span>':d&&d.x?'<span class="tag at">Em andamento</span>':'<span class="tag">Ainda não feito</span>')+'</p></a>';}).join("")+'</div>');}
  var d=s.d[id]=s.d[id]||{x:"",k:{}};d.k=d.k||{};
  function pinta(){
    A.main(A.topo('<a href="#/teses/discursiva">Discursivas de tese</a>',"Caso "+(C.indexOf(c)+1),"Caso inédito. Limite da prova: 30 linhas.")+'<section class="q"><p class="enun">'+c.c+'</p><p class="enun"><b>A)</b> Qual tese a defesa deve alegar como principal? Justifique com os fatos do caso. <span class="m">(0,65)</span></p><p class="enun"><b>B)</b> O que deve ser pedido nesta fase? Fundamente. <span class="m">(0,60)</span></p><label class="k" for="tx">Sua resposta</label><textarea id="tx" style="min-height:220px"'+(d.v?" readonly":"")+'></textarea>'+(d.v?"":'<p class="m p" style="margin-top:8px">Se escrever à mão, escreva só "no papel" aqui. O texto é salvo sozinho.</p><p><button class="btn pri" id="ver">Ver o espelho</button></p>')+'</section>'+(d.v?'<section class="qg" id="es"></section>':""));
    $("#tx").value=d.x||"";$("#tx").oninput=function(){d.x=this.value;clearTimeout(pinta.t);pinta.t=setTimeout(A.salva,500);};
    A.solta(function(){clearTimeout(pinta.t);if(!d.x&&!d.v)delete te().d[id];A.salva();});
    if($("#ver"))$("#ver").onclick=function(){if(!d.x.trim()){A.avisa("Escreva a resposta antes, ou \"no papel\".");$("#tx").focus();return;}d.v=1;A.salva();pinta();$("#es").scrollIntoView({block:"start"});};
    if(d.v)corrige();}
  function corrige(foco){var n=nota(c),e=espelho(c);
    $("#es").innerHTML=A.L('<h3>Espelho</h3><p class="m p">Marque cada item com rigor. Só vale o que está escrito.</p>'+e.map(function(x,i){return '<div class="esp"><p class="esp-k"><b>'+x[0]+'</b><span class="tag">'+A.n2(x[1])+'</span></p><p class="esp-r">'+x[2]+'</p><div class="chips" role="group" aria-label="Como foi: '+x[0]+'">'+RS.map(function(r){return '<button class="chip mini r'+r[0]+'" data-i="'+i+'" data-v="'+r[0]+'" aria-pressed="'+(d.k[i]===r[0])+'">'+r[1]+'</button>';}).join("")+'</div></div>';}).join("")+
      '<div class="cx tz-x" style="margin-top:18px"><h4 style="margin-top:0">Resposta possível</h4><p>A) A defesa deve alegar '+T[c.t][0].charAt(0).toLowerCase()+T[c.t][0].slice(1)+". "+c.e+" Fundamento: "+T[c.t][6]+'.</p><p>B) Pedido: '+P[c.p][1].charAt(0).toLowerCase()+P[c.p][1].slice(1)+". Fundamento: "+art(c)+'.</p>'+(c.g?'<p class="esp-a"><b>A pegadinha.</b> '+c.g+'</p>':"")+'<h4>Teses que não cabem</h4><ul>'+Object.keys(c.n).map(function(z){return '<li><b>'+T[z][0]+':</b> '+c.n[z]+'</li>';}).join("")+'</ul>'+lei(c.t)+'</div>'+
      (n!=null?'<div class="cx" style="margin-top:18px"><p class="placar">'+A.n2(n)+' <span class="m" style="font-size:1.2rem">de 1,25</span></p><p>'+(n>=.9375?"Boa resposta.":"Releia a tese no mapa e refaça o caso em outro dia.")+' '+estuda(c.t)+'</p><p class="lin"><button class="btn mini" id="rf">Refazer</button><a class="btn mini pri" href="#/teses/discursiva">Outro caso</a></p></div>':""));
    if(foco){var f=$('[data-i="'+foco[0]+'"][data-v="'+foco[1]+'"]');if(f)f.focus({preventScroll:true});}
    $$("#es .chip").forEach(function(b){b.onclick=function(){d.k[b.dataset.i]=b.dataset.v;var z=nota(c);if(z!=null&&!d.f){d.f=1;grava("d:"+id,c.t,z>=.9375);}else if(z!=null){var r=te().c["d:"+id];if(r)r.err=z<.9375;}A.salva();corrige([b.dataset.i,b.dataset.v]);A.lado();};});
    if($("#rf"))$("#rf").onclick=function(){d=te().d[id]={x:"",k:{}};A.salva();pinta();scrollTo(0,0);};}
  pinta();
}
return function(a,b){A.tom("#ff9f43");
  if(a==="mapa")return mapa(b);if(a==="comparar")return comparar(b);if(a==="discursiva")return discursiva(b);if(a==="par")return treinaPar(b);
  if(M.hasOwnProperty(a))return roda(M[a]);inicio();};
};
