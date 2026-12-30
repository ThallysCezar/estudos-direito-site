/* Aplicação do site, adaptada de estudos-concursos-ti. Os textos e números ficam em dados/. O progresso fica só no navegador (localStorage). */
(function(){
"use strict";
var CH="oab-v1", HORA=3600000, PASSOS=[1,7,15,30], CAIXAS=[1,3,7,15,30];
var CE=["C","E"], AE=["A","B","C","D","E"];
var $=function(s,r){return (r||document).querySelector(s);}, $$=function(s,r){return [].slice.call((r||document).querySelectorAll(s));};
var esc=function(s){return String(s==null?"":s).replace(/[&<>"']/g,function(c){return "&#"+c.charCodeAt(0)+";";});};
var semTags=function(s){return s.replace(/<[^>]+>/g," ");};
var norm=function(s){return s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"");};
var TP={}; TOPICOS.forEach(function(t){TP[t.id]=t;});
var PV={}; PROVAS.forEach(function(p){PV[p.id]=p;});
var DS={}; DISCURSIVAS.forEach(function(d){DS[d.id]=d;});

/* ---------- endereços ----------
   No site publicado os endereços são limpos (/topico/como-identificar-a-peca/). Aberto como arquivo, o navegador só aceita "#/".
   O código usa sempre a forma interna "#/t/id"; U() traduz para a que o visitante vê. */
var WEB=location.protocol!=="file:", RAIZ=WEB?new URL(document.documentElement.dataset.raiz||"./",location.href.split(/[?#]/)[0]).pathname:"";
var NOMES={t:"topico",disc:"discursiva",simulado:"simulado-por-assunto",raiox:"o-que-mais-cai",diag:"onde-melhorar"}, ROTA="#/";
var slug=function(x){return norm(x).replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"");};
var SL={t:{},m:{}};TOPICOS.forEach(function(t){SL.t[slug(t.t)]=t.id;});Object.keys(MATERIAS).forEach(function(m){SL.m[slug(MATERIAS[m].n)]=m;});
function U(h){if(!WEB)return h;var p=h.slice(2).split("/"),a=p[0];if(!a)return RAIZ;
  if((a==="t"||a==="caderno"||a==="licao")&&TP[p[1]])p[1]=slug(TP[p[1]].t);if(a==="materias"&&MATERIAS[p[1]])p[1]=slug(MATERIAS[p[1]].n);
  p[0]=NOMES[a]||a;return RAIZ+p.join("/")+"/";}
function interna(){if(!WEB||location.hash.indexOf("#/")===0)return location.hash.indexOf("#/")===0?location.hash:"#/";
  var p=location.pathname.slice(RAIZ.length).replace(/index\.html$/,"").split("/").filter(Boolean).map(function(x){try{return decodeURIComponent(x);}catch(e){return "";}}),a=p[0]||"";
  Object.keys(NOMES).forEach(function(k){if(NOMES[k]===a)p[0]=k;});
  if((p[0]==="t"||p[0]==="caderno"||p[0]==="licao")&&SL.t[p[1]])p[1]=SL.t[p[1]];if(p[0]==="materias"&&SL.m[p[1]])p[1]=SL.m[p[1]];return "#/"+p.join("/");}
function L(h){return h.replace(/href="(#\/[^"]*)"/g,function(_,x){return 'href="'+U(x)+'"';});}
function ir(h){if(!WEB){if(location.hash===h)rota();else location.hash=h;return;}history.replaceState({y:scrollY},"");history.pushState({y:0},"",U(h));rota();}

/* ---------- datas ---------- */
function iso(d){return d.getFullYear()+"-"+("0"+(d.getMonth()+1)).slice(-2)+"-"+("0"+d.getDate()).slice(-2);}
function dt(s){var p=s.split("-");return new Date(+p[0],p[1]-1,+p[2]);}
function hoje(){return iso(new Date());}
function mais(n,base){var d=dt(base||hoje());d.setDate(d.getDate()+n);return iso(d);}
function faltam(s){return Math.round((dt(s)-dt(hoje()))/(24*HORA));}
function br(s){return s?s.slice(8,10)+"/"+s.slice(5,7)+(s.slice(0,4)!==hoje().slice(0,4)?"/"+s.slice(0,4):""):"";}
function relogio(s){s=Math.max(0,Math.round(s));var h=Math.floor(s/3600),m=Math.floor(s%3600/60);return (h?h+":"+("0"+m).slice(-2):m)+":"+("0"+s%60).slice(-2);}
function pl(n,a,b){return n+" "+(n===1?a:b);}
function num(n){return String(Math.round(n*10)/10).replace(".",",");}

/* ---------- estado ---------- */
var VAZIO={pts:0,pk:{},meta:50,hj:{},tema:"escuro",som:0,est:{},fc:{},q:{},pv:{},hist:[],dias:{},disc:{},cr:{},ct:{},si:{},sb:{},sg:{},sm:{},st:{},sr:{},te:{},horas:15,ult:"",pomo:{}};
function limpo(o){var r=JSON.parse(JSON.stringify(VAZIO));Object.keys(r).forEach(function(k){if(o&&o[k]!=null&&typeof o[k]===typeof r[k]&&Array.isArray(o[k])===Array.isArray(r[k]))r[k]=o[k];});return r;}
function tema(){document.documentElement.dataset.tema=S.tema;}
var S; try{S=limpo(JSON.parse(localStorage.getItem(CH)||"{}"));}catch(e){S=limpo({});}
function salva(){try{localStorage.setItem(CH,JSON.stringify(S));}catch(e){avisa("O navegador não deixou salvar o progresso.");}}
function avisa(t){var a=$("#aviso");a.textContent=t;a.hidden=false;clearTimeout(avisa.t);avisa.t=setTimeout(function(){a.hidden=true;},3200);}

function estuda(id,sim){if(sim){ganha("t:"+id,PT.topico);somaHoje("t");}if(sim)S.est[id]={d:hoje(),n:0,p:mais(PASSOS[0])};else delete S.est[id];salva();}
function revisa(id){ganha("r:"+id+":"+hoje(),PT.revisao);somaHoje("t");var e=S.est[id];e.n=Math.min(e.n+1,PASSOS.length-1);e.p=mais(PASSOS[e.n]);salva();}
/* ---------- jogo: pontos, nível, sequência, missões ----------
   Ponto é registrado uma vez por chave, para marcar e desmarcar não render. */
var PT={topico:20,certa:10,errada:2,prova:10,provaE:3,cartao:3,revisao:15,simulado:100,disc:50,missao:15};
var NIV=["Inscrito","Estagiário","Dedicado","Peticionante","Na média 6,0","Boa redação","Bem fundamentado","Aprovado","Com a carteira","Criminalista"];
function ganha(ch,n){if(S.pk[ch])return 0;S.pk[ch]=1;var h=hoje();S.dias[h]=(+S.dias[h]||0)+n;S.pts+=n;S.novos=(S.novos||0)+n;return n;}
function limite(n){return 60*n*(n-1);} // pontos para chegar ao nível n
function nivel(){var n=1;while(S.pts>=limite(n+1))n++;return {n:n,nome:NIV[Math.min(n,NIV.length)-1],de:limite(n),ate:limite(n+1)};}
function sequencia(){var n=0,d=S.dias[hoje()]?0:-1;while(S.dias[mais(d-n)])n++;return n;}
function somaHoje(k){var h=hoje();if(S.hj.d!==h)S.hj={d:h};S.hj[k]=(S.hj[k]||0)+1;missoes();}
function hojeN(k){return S.hj.d===hoje()?S.hj[k]||0:0;}
function listaMissoes(){return [["Ganhe "+S.meta+" pontos",S.dias[hoje()]||0,S.meta,"meta"],["Responda 10 questões",hojeN("q"),10,"q"],["Estude um tópico ou revise 5 cartões",hojeN("t")?5:hojeN("c"),5,"t"]];}
function missoes(){listaMissoes().forEach(function(m){if(m[1]>=m[2]&&ganha("m:"+hoje()+":"+m[3],PT.missao))avisa("Missão do dia cumprida: "+PT.missao+" pontos a mais.");});}
/* quem já estudava antes do jogo recebe os pontos do que fez, nos dias em que fez */
function converte(){if(S.pts||S.pk.ini)return;var p=function(ch,n,d){if(S.pk[ch])return;S.pk[ch]=1;S.pts+=n;d=d||hoje();S.dias[d]=(+S.dias[d]||0)+n;};
  Object.keys(S.est).forEach(function(k){p("t:"+k,PT.topico,S.est[k].d);});
  Object.keys(S.q).forEach(function(k){var r=S.q[k];p("q:"+k+":"+r.u,r.a?PT.certa:PT.errada,r.u);});
  Object.keys(S.ct).forEach(function(k){var r=S.ct[k];p("p:"+k,r.r==="A"?PT.prova:PT.provaE,r.u);});
  S.hist.forEach(function(h){p("s:"+h.p+":"+h.d,PT.simulado,h.d);});
  Object.keys(S.disc).forEach(function(k){if(S.disc[k].ok)p("d:"+k,PT.disc);});S.pk.ini=1;}
/* ---------- pontos de prova ----------
   S.ct["p47#1A"]={r:"A" acertou|"P" em parte|"E" errou, mot:motivo, u:dia}. Em parte vale metade. */
var VAL={A:1,P:.5,E:0}, IT={};PROVAS.forEach(function(p){p.itens.forEach(function(i){IT[p.id+"#"+i.n]={p:p,i:i};});});
var PESO={},CNT={},NPR={};TOPICOS.forEach(function(t){PESO[t.id]=0;CNT[t.id]=0;NPR[t.id]=0;});
PROVAS.forEach(function(p){var v={};p.itens.forEach(function(i){if(i.nula)return;PESO[i.t]+=i.pts;CNT[i.t]++;if(!v[i.t]){v[i.t]=1;NPR[i.t]++;}});});
function pesoM(m){return TOPICOS.reduce(function(s,t){return s+(t.m===m?PESO[t.id]:0);},0)/PROVAS.length;}
function n2(n){return (Math.round(n*100)/100).toFixed(2).replace(".",",");}
function acertoCT(m){var o={g:0,t:0,n:0};Object.keys(S.ct).forEach(function(k){var x=IT[k];if(!x||x.i.nula||(m&&TP[x.i.t].m!==m))return;o.n++;o.t+=x.i.pts;o.g+=x.i.pts*(VAL[S.ct[k].r]||0);});return o;}
/* domínio de um tópico, de 0 a 4 estrelas: estudou, lembrou os cartões, acertou inéditas, fez 60% dos pontos nos itens de prova */
function dominio(id){var t=TP[id],d=[!!S.est[id],t.f.every(function(_,i){var c=S.fc[id+"#"+i];return c&&c.b>=0;}),t.q.filter(function(_,i){var r=S.q[id+"#"+i];return r&&!r.err;}).length>=Math.ceil(t.q.length*.75),false],n=0,g=0,tt=0,l=itensDe({t:id});
  l.forEach(function(x){var c=S.ct[x.k];if(c){n++;tt+=x.i.pts;g+=x.i.pts*(VAL[c.r]||0);}});d[3]=l.length?n>=Math.min(3,l.length)&&g/tt>=.6:d[2];return {d:d,n:d.filter(Boolean).length,pf:n,g:g,tt:tt,pt:l.length};}
function estrelas(n){return '<span class="est" role="img" aria-label="domínio '+n+' de 4">'+[0,1,2,3].map(function(i){return '<i class="'+(i<n?"on":"")+'"></i>';}).join("")+'</span>';}
var CONQ=[
 ["Primeiro passo","Estude um tópico",function(){return [Object.keys(S.est).length,1];},"mat","#58c4f6"],
 ["Pegou ritmo","Estude 10 tópicos",function(){return [Object.keys(S.est).length,10];},"mat","#58c4f6"],
 ["Programa fechado","Estude todos os tópicos",function(){return [DOBC.filter(function(t){return S.est[t.id];}).length,DOBC.length];},"mat","#58c4f6"],
 ["Três dias","Estude 3 dias seguidos",function(){return [melhorSeq(),3];},"fogo","#ff9f43"],
 ["Semana cheia","Estude 7 dias seguidos",function(){return [melhorSeq(),7];},"fogo","#ff9f43"],
 ["Mês inteiro","Estude 30 dias seguidos",function(){return [melhorSeq(),30];},"fogo","#ff9f43"],
 ["Cinquenta itens","Responda 50 itens de prova",function(){return [Object.keys(S.ct).length,50];},"cad","#a78bfa"],
 ["Cem itens","Responda 100 itens de prova",function(){return [Object.keys(S.ct).length,100];},"cad","#a78bfa"],
 ["Acima da média","Faça 60% dos pontos em 50 itens de prova",function(){var a=acertoCT();return [a.n<50?Math.min(49,a.n):a.g/a.t>=.6?50:49,50];},"alvo","#ff7096"],
 ["Diagnóstico feito","Corrija a prova do 47º Exame",function(){return [fez("p47")?1:0,1];},"prv","#ffd43b"],
 ["Nota 6","Faça 6,00 ou mais em uma prova inteira",function(){return [S.hist.some(function(h){return h.n>=6;})?1:0,1];},"alvo","#ff7096"],
 ["Maratonista","Corrija 5 provas inteiras",function(){return [S.hist.length,5];},"prv","#ffd43b"],
 ["Caneta na mão","Corrija 3 casos inéditos",function(){return [Object.keys(S.disc).filter(function(k){return S.disc[k].ok;}).length,3];},"dis","#4ade80"],
 ["Domínio total","Leve 5 tópicos a 4 estrelas",function(){return [TOPICOS.filter(function(t){return S.est[t.id]&&dominio(t.id).n===4;}).length,5];},"trof","#4ade80"]];
function melhorSeq(){var m=0;Object.keys(S.dias).forEach(function(d){if(!S.dias[d]||S.dias[mais(-1,d)])return;var n=0;while(S.dias[mais(n,d)])n++;m=Math.max(m,n);});return m;}
/* coruja */
function siri(h){var f=h==="festa";
  return '<svg class="siri '+(h||"")+'" viewBox="0 0 200 164" aria-hidden="true">'+
  '<path fill="#6f4a2d" d="M58 44L52 14l30 16zM142 44l6-30-30 16z"/><path fill="#8c6139" d="M100 24c36 0 56 24 56 62 0 40-24 66-56 66s-56-26-56-66c0-38 20-62 56-62z"/>'+
  (f?'<path fill="#6f4a2d" d="M50 92C26 84 14 62 14 38c18 6 38 22 46 42zM150 92c24-8 36-30 36-54-18 6-38 22-46 42z"/>':'<path fill="#6f4a2d" d="M48 78c-16 18-14 46 6 60 6-20 6-40-6-60zM152 78c16 18 14 46-6 60-6-20-6-40 6-60z"/>')+
  '<path fill="#f1dcb8" d="M100 88c22 0 34 12 34 30 0 20-14 32-34 32s-34-12-34-32c0-18 12-30 34-30z"/><path fill="none" stroke="#c99f68" stroke-width="4" stroke-linecap="round" d="M84 112q6 7 12 0M104 112q6 7 12 0M94 127q6 7 12 0"/>'+
  '<circle cx="77" cy="66" r="24" fill="#f1dcb8"/><circle cx="123" cy="66" r="24" fill="#f1dcb8"/><circle cx="77" cy="66" r="16" fill="#fff"/><circle cx="123" cy="66" r="16" fill="#fff"/><circle cx="80" cy="67" r="8.500" fill="#23243a"/><circle cx="120" cy="67" r="8.500" fill="#23243a"/><circle cx="83" cy="63" r="3" fill="#fff"/><circle cx="123" cy="63" r="3" fill="#fff"/>'+
  (h==="triste"?'<path stroke="#4a2f1b" stroke-width="5" stroke-linecap="round" d="M60 44l22-8M140 44l-22-8"/>':"")+
  (h==="estuda"?'<g fill="none" stroke="#23243a" stroke-width="4"><circle cx="77" cy="66" r="20"/><circle cx="123" cy="66" r="20"/><path d="M97 64q3-4 6 0"/></g>':"")+
  '<path fill="#ffb020" d="M91 80h18l-9 16z"/><path stroke="#ffb020" stroke-width="6" stroke-linecap="round" d="M82 154v6M92 155v6M108 155v6M118 154v6"/>'+
  '<path fill="#c0323b" d="M88 98h24l-5 8 6 26-13 10-13-10 6-26z" opacity="'+(h?1:.95)+'"/>'+
  (f?'<path d="M100 0l46 15-46 15-46-15z" fill="#33355a"/><path d="M144 16v18" stroke="#ffd43b" stroke-width="4"/><circle cx="144" cy="37" r="5" fill="#ffd43b"/>':"")+'</svg>';}
function festa(){if(matchMedia("(prefers-reduced-motion:reduce)").matches)return;var d=document.createElement("div"),c=["#ffd43b","#ff7a59","#a78bfa","#4ade80","#58c4f6"];d.className="festa";for(var i=0;i<46;i++)d.innerHTML+='<i style="left:'+Math.random()*100+'%;background:'+c[i%5]+';animation-delay:'+Math.random()*.5+'s;animation-duration:'+(1.6+Math.random()*1.4)+'s"></i>';document.body.appendChild(d);setTimeout(function(){d.remove();},3600);}

function vencidos(){return Object.keys(S.est).filter(function(i){return TP[i]&&S.est[i].p<=hoje();}).sort(function(a,b){return S.est[a].p<S.est[b].p?-1:1;});}
function cartoes(){var o=[];TOPICOS.forEach(function(t){if(S.est[t.id])t.f.forEach(function(f,i){var k=t.id+"#"+i,c=S.fc[k];if(!c||c.d<=hoje())o.push({k:k,t:t,f:f});});});return o;}
function chavesErro(){return Object.keys(S.q).filter(function(k){var a=k.split("#");return S.q[k].err&&TP[a[0]]&&TP[a[0]].q[+a[1]];});}
function fez(p){return S.hist.some(function(h){return h.p===p;});}

/* ---------- peças ---------- */
function tom(c){document.body.style.setProperty("--a",c);}
function cor(m){return (MATERIAS[m]||{}).cor||"#8088a5";}
function mc(m){return 'style="--c:'+cor(m)+'"';}
var IC={fogo:"M12 3c1 4 5 6 5 11a5 5 0 0 1-10 0c0-2 1-3 2-4 .500 1.500 1.500 2 2 2 .500-3-1-5 1-9z",raio:"M13 3L5 14h6l-1 7 8-11h-6z",trof:"M7 4h10v5a5 5 0 0 1-10 0zM7 6H4c0 3 1 5 3.500 5M17 6h3c0 3-1 5-3.500 5M12 14v4M8 20h8",alvo:"M12 4a8 8 0 1 0 0 16 8 8 0 0 0 0-16zM12 8.500a3.500 3.500 0 1 0 0 7 3.500 3.500 0 0 0 0-7z",desc:"M5 20V11M11 20V5M17 20v-7M3 20h18",edi:"M5 4h14v16H5zM8 8l1 1 2-2M8 13l1 1 2-2M13 8h3M13 13h3M8 17h8",sol:"M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.500 1.500M17.500 17.500L19 19M19 5l-1.500 1.500M6.500 17.500L5 19",x:"M6 6l12 12M18 6L6 18",pec:"M6 3h9l4 4v14H6zM9 12h7M9 16h7M9 8h3",rec:"M4 20V9M4 9l4 4M4 9l-.1 0M10 20V4M10 4l4 4M16 20v-9M16 11l4 4",pro:"M12 4v16M7 20h10M5 8h14M5 8l-2.500 6h5zM19 8l-2.500 6h5z",ger:"M12 3l8 4v5c0 5-4 8-8 9-4-1-8-4-8-9V7zM12 8v5M12 16v.1",pen:"M5 5h14v15H5zM9 5v15M15 5v15",esp:"M8 11V8a4 4 0 0 1 8 0v3M6 11h12v9H6zM12 14v3",mira:"M12 4a8 8 0 1 0 0 16 8 8 0 0 0 0-16zM12 1v5M12 18v5M1 12h5M18 12h5",eng:"M8 8l-4 4 4 4M16 8l4 4-4 4M13.500 6l-3 12",por:"M5 19L11 5h2l6 14M7.500 14h9",inf:"M4 5h16v5H4zM4 14h16v5H4zM7 7.500h.1M7 16.500h.1",dad:"M12 4a3 3 0 1 0 0 6 3 3 0 0 0 0-6zM6 15a2.500 2.500 0 1 0 0 5 2.500 2.500 0 0 0 0-5zM18 15a2.500 2.500 0 1 0 0 5 2.500 2.500 0 0 0 0-5zM10.500 9.500L7 15M13.500 9.500L17 15",log:"M5 19h14M7 15l10-9M8 6v4M6 8h4M14 14h4",eco:"M4 18l5-6 4 3 7-9M15 6h5v5",seg:"M12 3l7 3v5c0 5-3 8-7 10-4-2-7-5-7-10V6zM9 12l2 2 4-4",adm:"M12 4v16M7 20h10M5 8h14M5 8l-2.500 6h5zM19 8l-2.500 6h5z",bd:"M5 6c0-3 14-3 14 0v12c0 3-14 3-14 0zM5 6c0 3 14 3 14 0M5 12c0 3 14 3 14 0",ges:"M9 4h6v5H9zM3 15h6v5H3zM15 15h6v5h-6zM12 9v3M6 15v-3h12v3",con:"M4 20h16M6 10v7M10 10v7M14 10v7M18 10v7M4 8l8-4 8 4z",ing:"M4 5h16v11H11l-4 4v-4H4zM8 9h8M8 12h5",ini:"M3 11l9-7 9 7M6 9.5V20h12V9.5",bc:"M4 10h16L12 4zM6 10v8M10 10v8M14 10v8M18 10v8M4 20h16",prev:"M5 6h14v14H5zM5 10h14M9 3v4M15 3v4",cro:"M5 6h6M5 12h10M5 18h14M15 6h1M19 12h1",pie:"M12 3a9 9 0 1 0 9 9h-9zM15 3.5A9 9 0 0 1 20.500 9H15z",mat:"M4 5h7v15H4zM13 5h7v15h-7zM6.500 9h2M15.500 9h2",met:"M12 3a6 6 0 0 0-3.500 10.900V16h7v-2.100A6 6 0 0 0 12 3zM9.500 20h5",cad:"M6 3h12v18H6zM9 8h6M9 12h6M9 16h3",prv:"M12 4a8 8 0 1 0 0 16 8 8 0 0 0 0-16zM12 8v4l3 2",ine:"M12 20a8 8 0 1 0-8-8M9.500 9.500a2.500 2.500 0 1 1 3.500 2.300c-.700.300-1 .800-1 1.700M12 16.500v.1",rev:"M4 12a8 8 0 0 1 14-5l2 2M20 4v5h-5M20 12a8 8 0 0 1-14 5l-2-2M4 20v-5h5",dis:"M4 20l4-1L19 8l-3-3L5 16zM14 7l3 3",menu:"M4 7h16M4 12h16M4 17h16",busca:"M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM16 16l4 4",ok:"M5 12l5 5 9-10",loc:"M12 21s7-6.500 7-11.500A7 7 0 0 0 5 9.500C5 14.500 12 21 12 21zM12 12a2.500 2.500 0 1 0 0-5 2.500 2.500 0 0 0 0 5z"};
function ic(n){return '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="'+IC[n]+'"/></svg>';}
function topo(k,t,p){return '<header class="topo"><p class="k">'+k+'</p><h1>'+t+'</h1>'+(p?'<p>'+p+'</p>':"")+'</header>';}
function link(u,t){return '<a href="'+u+'" target="_blank" rel="noopener">'+t+'</a>';}
function barra(a,b){return '<div class="barra"><i style="width:'+(b?100*a/b:0)+'%"></i></div>';}
function doAlvo(t,a){return !a||t.c.indexOf(a)>=0;}
function lista(ids,extra){return '<ul class="lista">'+ids.map(function(i){return '<li '+mc(TP[i].m)+'><a class="pt" href="#/t/'+i+'">'+TP[i].t+'</a><span class="lin">'+(extra?extra(i):"")+'</span></li>';}).join("")+'</ul>';}
function chips(nome,ops,val){return '<div class="chips" role="group" aria-label="'+nome+'">'+ops.map(function(o){return '<button class="chip" data-chip="'+o[0]+'" aria-pressed="'+(o[0]===val)+'">'+o[1]+'</button>';}).join("")+'</div>';}
function item(i){if(i.indexOf("prova:")===0){var p=PV[i.slice(6)];return {t:"Prova do "+p.nome,h:"#/prova/"+p.id};}
  if(i.indexOf("disc:")===0){var d=DS[i.slice(5)];return {t:d.nome+": "+d.t,h:"#/disc/"+d.id};}
  return {t:TP[i].t,h:"#/t/"+i,top:true};}

/* ---------- cronograma ---------- */
var BL=[["pec","Peças e recursos"],["tema","Temas"],["treino","Provas e casos"]];
var DOBC=TOPICOS.filter(function(t){return t.c!=="C";});
function itensSem(w){var s=w<PLANO.semanas.length?PLANO.semanas[w]:null;return s?s.pec.concat(s.tema,s.treino):PLANO.depois.itens;}
var PRIM={};(function(){for(var w=0;w<=PLANO.semanas.length;w++)itensSem(w).forEach(function(i){if(PRIM[i]==null)PRIM[i]=w;});})();
function feito(w,i){if(S.cr[w+"|"+i])return true;if(PRIM[i]!==w)return false;
  if(i.indexOf("prova:")===0)return fez(i.slice(6));if(i.indexOf("disc:")===0)return !!(S.disc[i.slice(5)]||{}).ok;return !!S.est[i];}
function semAtual(){var h=hoje(),n=PLANO.semanas.length;for(var w=0;w<n;w++)if(h<=PLANO.semanas[w].fim)return w;return n;}
function alterna(w,i,sim){if(PRIM[i]===w&&TP[i])estuda(i,sim);else{if(sim)S.cr[w+"|"+i]=1;else{delete S.cr[w+"|"+i];if(!sim&&i.indexOf("disc:")===0&&S.disc[i.slice(5)])S.disc[i.slice(5)].ok=false;}salva();}}
function caixa(w,i){var x=item(i),f=feito(w,i),trava=f&&!S.cr[w+"|"+i]&&i.indexOf("prova:")===0;
  return '<label class="ck'+(f?" ok":"")+'"'+(TP[i]?" "+mc(TP[i].m):"")+'><input type="checkbox" data-w="'+w+'" data-i="'+i+'"'+(f?" checked":"")+(trava?" disabled":"")+' aria-label="'+esc(x.t)+'"><span><a href="'+x.h+'">'+x.t+'</a></span></label>';}

/* ---------- lateral ---------- */
var pomo={fim:0,resta:25*60,pausa:false,id:0};
function lado(){
  var n=DOBC.length,f=DOBC.filter(function(t){return S.est[t.id];}).length,pc=Math.round(100*f/n),c=2*Math.PI*20;
  var rev=vencidos().length+cartoes().length,er=chavesErro().length,r=ROTA;
  var on=function(h){return r===h||(h==="#/materias"&&/^#\/(t|licao|materias)\//.test(r))||(h==="#/caderno"&&/^#\/caderno/.test(r))||(h==="#/provas"&&/^#\/prova\//.test(r))||(h==="#/simulados"&&/^#\/simulados\//.test(r))||(h==="#/discursivas"&&/^#\/disc\//.test(r))||(h==="#/teses"&&/^#\/teses\//.test(r));};
  var A=function(h,i,t,b){return '<a href="'+h+'"'+(on(h)?' aria-current="page"':"")+'>'+ic(i)+'<span>'+t+'</span>'+(b?'<span class="n">'+b+'</span>':"")+'</a>';};
  $("#lado").innerHTML=L('<a class="marca" href="#/">'+siri()+'<span><b>Rumo à OAB</b><span>'+f+' de '+n+' tópicos</span></span></a>'+
  '<button class="btbusca" data-a="busca">'+ic("busca")+'<span>Buscar</span><kbd>Ctrl K</kbd></button><nav aria-label="Principal">'+A("#/","raio","Trilha")+A("#/diag","mira","Onde melhorar")+A("#/materias","mat","Matérias")+A("#/edital","ok","Programa")+A("#/revisoes","rev","Revisões",rev)+
  '<p class="gr">Praticar</p>'+A("#/provas","edi","Provas da OAB")+A("#/simulados","prv","Simuladões",[S.sm,S.st].filter(function(m){return (m.ids||[]).length&&!m.f;}).length)+A("#/discursivas","dis","Casos inéditos")+A("#/teses","ger","Teses penais")+A("#/caderno","cad","Itens por assunto",errosCT().length)+A("#/questoes","ine","Questões rápidas",er)+
  '<p class="gr">Acompanhar</p>'+A("#/desempenho","desc","Desempenho")+A("#/conquistas","trof","Conquistas")+A("#/cronograma","cro","Cronograma")+A("#/raiox","pie","O que mais cai")+
  '<p class="gr">Exame</p>'+A("#/exame","prev","Regras e datas")+A("#/metodo","met","Método")+'</nav>'+
  
'<div class="pomo"><p class="gr" id="pm-k"></p><div class="lin entre"><output id="pm-t"></output><span class="lin"><button class="btn mini" data-a="pomo" id="pm-b"></button><button class="btn mini lim" data-a="pomo0">Zerar</button></span></div></div>');
  $("#pe").innerHTML=L(A("#/","raio","Trilha")+A("#/materias","mat","Matérias")+A("#/diag","mira","Melhorar")+A("#/revisoes","rev","Revisões",rev)+'<button data-a="menu" aria-controls="lado">'+ic("menu")+'<span>Menu</span></button>');
  var nv=nivel(),h=S.dias[hoje()]||0,sq=sequencia();
  $("#barra").innerHTML=L('<a href="#/desempenho" class="st fogo'+(h?" on":"")+'" data-d="'+(h?"Você já estudou hoje":"Estude hoje para manter a sequência")+'">'+ic("fogo")+'<b>'+sq+'</b><span>'+(sq===1?"dia":"dias")+'</span></a><a href="#/desempenho" class="st raio">'+ic("raio")+'<b>'+S.pts+'</b><span>pontos</span></a><a href="#/conquistas" class="st niv"><b>Nível '+nv.n+'</b><span>'+nv.nome+'</span><i class="mb"><i style="width:'+100*(S.pts-nv.de)/(nv.ate-nv.de)+'%"></i></i></a><span class="st meta" data-d="Meta de hoje"><i class="mb"><i style="width:'+Math.min(100,100*h/S.meta)+'%"></i></i><span>'+Math.min(h,S.meta)+' de '+S.meta+' hoje</span></span><button class="st tema" data-a="tema" aria-label="'+(S.tema==="claro"?"Usar tema escuro":"Usar tema claro")+'">'+ic("sol")+'</button>');
  if(S.novos){var g=document.createElement("div");g.className="mais";g.textContent="+"+S.novos;$("#barra .raio").appendChild(g);S.novos=0;}
  if(nv.n>(lado.nv||nv.n)){festa();avisa("Você chegou ao nível "+nv.n+": "+nv.nome+".");}lado.nv=nv.n;
  pintaPomo();
}
function pintaPomo(){var r=pomo.fim?(pomo.fim-Date.now())/1000:pomo.resta;if(!$("#pm-t"))return;
  $("#pm-t").textContent=relogio(r);$("#pm-b").textContent=pomo.fim?"Pausar":"Iniciar";$("#pm-k").textContent=(pomo.pausa?"Pausa":"Foco")+", "+pl(S.pomo[hoje()]||0,"bloco","blocos")+" hoje";}
setInterval(function(){if(!pomo.fim)return;if(Date.now()>=pomo.fim){if(!pomo.pausa){S.pomo[hoje()]=(S.pomo[hoje()]||0)+1;salva();}pomo.pausa=!pomo.pausa;pomo.fim=0;pomo.resta=(pomo.pausa?5:25)*60;avisa(pomo.pausa?"Bloco de 25 minutos concluído. Faça uma pausa de 5.":"Pausa encerrada.");}pintaPomo();},500);

/* ---------- páginas ---------- */
var R={}, solta=null; // solta: limpeza ao sair da página
function main(h){$("#conteudo").innerHTML=L(h);}

var DSEM=["Domingo","Segunda-feira","Terça-feira","Quarta-feira","Quinta-feira","Sexta-feira","Sábado"],MES=["janeiro","fevereiro","março","abril","maio","junho","julho","agosto","setembro","outubro","novembro","dezembro"];
/* --- trilha (início) --- */
function noTrilha(w,i,k,at){var x=item(i),t=TP[i],f=feito(w,i),pv=i.indexOf("prova:")===0,d=t?dominio(i).n:0,c=t?cor(t.m):pv?"#d9a400":"#22a35a",dx=[0,38,62,38][k%4];
  return '<div class="no'+(f?" ok":"")+(at?" at":"")+(t?"":" gr2")+'" style="--c:'+c+';--dx:'+dx+'px">'+(at?'<span class="balao">Comece aqui</span>':"")+'<button data-no="'+w+'|'+i+'" aria-expanded="false" aria-label="'+esc(x.t)+(f?", feito":"")+'">'+ic(f&&!t?"ok":t?t.m:pv?"trof":"dis")+'</button><span class="nm">'+(t?t.t:x.t.replace(/^Questão discursiva: /,""))+'</span>'+(t&&(f||d)?estrelas(d):"")+'</div>';}
/* três bolinhas por fileira: vai para a direita, desce reto na ponta e volta para a esquerda. O pontilhado é medido na tela. No celular, uma coluna. */
function ligaTrilha(){
  var tri=$(".tri"),sv=$("#cam");if(!tri||!sv)return;
  var deit=tri.clientWidth>=640,o=tri.getBoundingClientRect(),h="",N=3;tri.classList.toggle("deit",deit);
  $$(".nos",tri).forEach(function(g){
    var l=$$(".no",g);
    l.forEach(function(n,k){var r=Math.floor(k/N),c=r%2?N-1-k%N:k%N;n.style.gridArea=deit?(r+1)+"/"+(c+1):"";n.style.setProperty("--dy",c%2?"44px":"0px");});
    var B=l.map(function(n){var b=$("button",n).getBoundingClientRect(),at=n.classList.contains("at")?12:0;return {x:b.left+b.width/2-o.left,y:b.top+b.height/2-o.top+3,w:b.width/2+16+at,h:b.height/2+18+at,ok:n.classList.contains("ok"),at:at,pe:n.getBoundingClientRect().bottom-o.top};});
    B.forEach(function(b,k){if(!k)return;var a=B[k-1],d,m,s,c=a.ok&&(b.ok||b.at)?' class="f"':"",x,y;
      if(!deit){s=(b.x-a.x)*.3;d="M"+(a.x+s)+" "+(a.y+a.h-4)+"L"+(b.x-s)+" "+(b.y-b.h+4);}
      else if(k%N){s=b.x>a.x?1:-1;m=(a.x+b.x)/2;x=b.x-s*(b.w-2);d="M"+(a.x+s*a.w)+" "+a.y+"C"+m+" "+a.y+" "+m+" "+b.y+" "+(x-s*13)+" "+b.y;h+='<path class="pt'+(c?" f":"")+'" d="M'+(x-s*6)+" "+(b.y-7)+"L"+x+" "+b.y+"L"+(x-s*6)+" "+(b.y+7)+'"/>';}
      else {y=b.y-b.h+4-(b.at?40:0);d="M"+a.x+" "+(a.pe+14)+"V"+(y-13);h+='<path class="pt'+(c?" f":"")+'" d="M'+(a.x-7)+" "+(y-6)+"L"+a.x+" "+y+"L"+(a.x+7)+" "+(y-6)+'"/>';}
      h+='<path d="'+d+'"'+c+'/>';});
  });
  sv.innerHTML=h;$$("path:not(.pt)",sv).forEach(function(p){var t=p.getTotalLength();p.style.strokeDasharray="0 "+t/Math.max(1,Math.round(t/16))*.9999;});
}
R[""]=function(){
  var at=semAtual(),pr=null,v=vencidos().length+cartoes().length,ver=R.ver==null?at:R.ver,n=PLANO.semanas.length;
  var ordem=function(w){var s=PLANO.semanas[w];if(!s)return PLANO.depois.itens;var a=s.pec.slice(),b=s.tema.slice(),o=[],tr=s.treino.slice();if(w===0)o.push(tr.shift());while(a.length||b.length){if(a.length)o.push(a.shift());if(b.length)o.push(b.shift());if(b.length)o.push(b.shift());}return o.concat(tr);};
  var un=function(w){var s=PLANO.semanas[w],l=ordem(w),f=l.filter(function(i){return feito(w,i);}).length;
    return '<section class="un" id="u'+w+'" style="--c:'+["#7c5cff","#0e9fd8","#e0457b","#0f9f7a","#e0701a"][w%5]+'"><header><div><p>'+(s?"Semana "+(w+1)+", "+br(s.ini)+" a "+br(s.fim):"A partir de 01/03/2027")+(w===at?", agora":"")+'</p><h2>'+(s?s.nome:"Resultado e recurso")+'</h2>'+(s?s.nota?'<p class="av">'+s.nota+'</p>':w===at?'<p class="av">Clique em uma bolinha para começar.</p>':"":'<p class="av">'+PLANO.depois.nota+'</p>')+'</div>'+(w===at?siri(f===l.length?"festa":"estuda"):"")+'<span class="cont"><b>'+f+'/'+l.length+'</b></span></header>'+
      '<div class="nos">'+l.map(function(i,k){var e=!pr&&w>=at&&!feito(w,i);if(e)pr=i;return noTrilha(w,i,k,e);}).join("")+'</div></section>';};
  var ini=Math.min(ver,at),us="";for(var w=ini;w<=Math.min(n,Math.max(ver,at)+1);w++)us+=un(w);var fimU=Math.min(n,Math.max(ver,at)+1);
  var ms=listaMissoes(),ag=agenda().slice(0,3);
  main('<h1 class="so">Trilha de estudos para a 2ª fase</h1><div class="casa"><div class="tri"><svg id="cam" aria-hidden="true"></svg>'+(ini>0?'<p class="cen"><button class="btn lim" id="antes">Ver a semana anterior</button></p>':"")+us+(fimU<n?'<p class="cen"><button class="btn lim" id="depois">Ver mais semanas</button></p>':"")+'</div><aside class="dir">'+
  contagem()+resumoDiag()+(v?'<a class="cx chama rv" href="#/revisoes">'+siri("estuda")+'<div><h3>'+pl(v,"revisão","revisões")+' para hoje</h3><p class="m p">Revise antes de abrir assunto novo.</p></div></a>':"")+
  '<section class="cx"><h3>Missões de hoje</h3>'+ms.map(function(m){var p=Math.min(1,m[1]/m[2]);return '<div class="mis'+(p===1?" ok":"")+'">'+ic(p===1?"ok":m[3]==="meta"?"raio":m[3]==="q"?"cad":"mat")+'<div><b>'+m[0]+'</b><i class="mb"><i style="width:'+100*p+'%"></i></i></div><span>'+Math.min(m[1],m[2])+'/'+m[2]+'</span></div>';}).join("")+'<p class="m p">Cada missão vale '+PT.missao+' pontos.</p><div class="metas" role="group" aria-label="Meta diária">'+[["30","Leve"],["50","Normal"],["100","Forte"]].map(function(x){return '<button data-a="meta" data-i="'+x[0]+'" aria-pressed="'+(S.meta===+x[0])+'">'+x[1]+'<small>'+x[0]+' pontos</small></button>';}).join("")+'</div></section>'+
  '<section class="cx"><h3>Sua constância</h3>'+semana7()+'</section>'+
  '<section class="cx"><h3>Datas do Exame</h3><ul class="agenda">'+ag.map(linhaAg).join("")+'</ul><p><a href="#/exame">Ver regras e datas</a></p></section>'+
  '<section class="cx"><h3>Cópia do progresso</h3><p class="m p">Tudo fica só neste navegador. Exporte de vez em quando.</p><div class="lin"><button class="btn mini" data-a="exporta">Exportar</button><button class="btn mini lim" data-a="importa">Importar</button><input type="file" id="arq" accept="application/json,.json" hidden></div></section></aside></div><div id="pop" hidden></div>');
  if($("#antes"))$("#antes").onclick=function(){R.ver=ini-1;rota(true);};if($("#depois"))$("#depois").onclick=function(){R.ver=fimU;rota(true);};
  ligaTrilha();var ro=new ResizeObserver(ligaTrilha);ro.observe($(".tri"));solta=function(){ro.disconnect();};
  var pop=$("#pop"),ab=null,fecha=function(){if(ab){ab.setAttribute("aria-expanded","false");ab=null;}pop.hidden=true;};
  $("#conteudo").onclick=function(e){var b=e.target.closest("[data-no]");if(!b){if(!e.target.closest("#pop"))fecha();return;}if(ab===b)return fecha();fecha();ab=b;b.setAttribute("aria-expanded","true");
    var x=b.dataset.no.split("|"),w=+x[0],i=x[1],t=TP[i],pv=PV[i.slice(6)],q=item(i),d=t&&dominio(i);
    pop.style.setProperty("--c",b.parentNode.style.getPropertyValue("--c"));
    pop.innerHTML=L('<h3>'+(t?t.t:q.t)+'</h3><p>'+(t?t.d:pv?serve(pv):"Escreva com o tempo correndo e corrija pelo espelho no fim.")+'</p>'+(t?'<ul class="passos">'+["Conteúdo estudado","Cartões lembrados","Questões inéditas","Questões de prova"].map(function(z,k){return '<li class="'+(d.d[k]?"ok":"")+'">'+ic("ok")+z+'</li>';}).join("")+'</ul><div class="lin"><a class="btn br" href="#/t/'+i+'">Ler o conteúdo</a><a class="btn br" href="#/licao/'+i+'">Fazer a lição</a></div>':'<div class="lin"><a class="btn br" href="'+q.h+'">'+(pv?"Abrir a prova":"Escrever agora")+', vale '+(pv?PT.simulado:PT.disc)+' pontos</a></div>'));
    pop.hidden=false;pop.style.setProperty("--sx","0px");b.parentNode.appendChild(pop);var r=pop.getBoundingClientRect(),lim=$(".tri").getBoundingClientRect(),sx=r.left<lim.left?lim.left-r.left:r.right>lim.right?lim.right-r.right:0;pop.style.setProperty("--sx",sx+"px");if(r.bottom>innerHeight-80)scrollBy({top:r.bottom-innerHeight+100,behavior:"smooth"});$("a",pop).focus({preventScroll:true});};
  document.onkeydown=function(e){if(e.key==="Escape"&&ab){var b=ab;fecha();b.focus();}};
};
var MES=["janeiro","fevereiro","março","abril","maio","junho","julho","agosto","setembro","outubro","novembro","dezembro"];
function semana7(){var h=dt(hoje()).getDay(),o="";for(var i=0;i<7;i++){var d=mais(i-h);o+='<span class="'+(S.dias[d]?"on":"")+(i===h?" hj":"")+(i>h?" fut":"")+'" data-d="'+br(d)+": "+(S.dias[d]||0)+' pontos"><i>'+ic(S.dias[d]?"ok":"fogo")+'</i>'+"DSTQQSS"[i]+'</span>';}return '<div class="s7">'+o+'</div>';}

/* --- sessão: uma tela por vez, com retorno na hora --- */
/* itens: {q:chave} questão, {f:chave,t,x} cartão, {txt:html,tt} leitura. O que você erra volta no fim. */
function sessao(el,l,fim,sai){
  var fila=l.map(function(x){return {x:x,v:0};}),tot=fila.length,ok=0,prim=0,avali=l.filter(function(x){return !x.txt;}).length,p0=S.pts;document.body.classList.add("foco");
  solta=function(){document.body.classList.remove("foco");document.onkeydown=null;};
  el.innerHTML=L('<div class="ses"><div class="st0"><a class="sair" href="'+sai+'" aria-label="Sair">'+ic("x")+'</a><div class="pgs" role="progressbar" aria-label="Progresso"><i></i></div></div><div class="palco"></div><div class="pe" role="status"></div></div>');
  $(".sair",el).onclick=function(e){e.preventDefault();ir(sai);};
  var pal=$(".palco",el),pe=$(".pe",el),barraP=$(".pgs i",el);
  function bt(t,f,c){pe.innerHTML="";var b=document.createElement("button");b.className="btn gd "+(c||"pri");b.textContent=t;b.onclick=f;pe.appendChild(b);return b;}
  function volta(certo,msg,dep){pe.className="pe "+(certo?"bom":"ruim");pe.innerHTML='<div class="ret">'+siri(certo?"festa":"triste")+'<div><b>'+(certo?["Isso mesmo","Certo","Boa"][Math.floor(Math.random()*3)]:"Ainda não")+'</b><p>'+msg+'</p></div></div>';var b=document.createElement("button");b.className="btn gd "+(certo?"vd":"vm");b.textContent="Continuar";b.onclick=dep;pe.appendChild(b);b.focus({preventScroll:true});}
  function prox(){barraP.style.width=100*ok/tot+"%";$(".pgs",el).setAttribute("aria-valuenow",Math.round(100*ok/tot));pe.className="pe";pe.innerHTML="";document.onkeydown=null;
    if(!fila.length){var r=fim({c:prim,n:avali}),g=S.pts-p0;salva();festa();lado();pal.innerHTML=L('<div class="fimS">'+siri("festa")+'<h1>'+r.t+'</h1><p>'+r.p+'</p><div class="placas"><div><b>+'+g+'</b><span>pontos</span></div><div><b>'+(avali?Math.round(100*prim/avali):100)+'%</b><span>de primeira</span></div><div><b>'+sequencia()+'</b><span>'+(sequencia()===1?"dia seguido":"dias seguidos")+'</span></div></div></div>');
      var a=bt(r.b,function(){ir(r.h);});a.focus({preventScroll:true});if(r.h2){var z=document.createElement("button");z.className="btn gd lim";z.textContent=r.b2;z.onclick=function(){ir(r.h2);};pe.insertBefore(z,a);}return;}
    var o=fila.shift(),x=o.x;pal.innerHTML="";scrollTo(0,0);
    if(x.txt){pal.innerHTML='<div class="tela"><p class="rot">'+x.r+'</p><h2>'+x.tt+'</h2><div class="lei">'+x.txt+'</div></div>';bt("Continuar",function(){ok++;prox();}).focus({preventScroll:true});return;}
    if(x.f){pal.innerHTML='<div class="tela"><p class="rot">'+(o.v?"De novo":"Cartão")+', '+x.t.t+'</p><div class="cart"><p>'+x.x[0]+'</p><p class="ve" hidden>'+x.x[1]+'</p></div></div>';
      bt("Mostrar a resposta",function(){$(".ve",pal).hidden=false;pe.innerHTML="";var n=function(c){return function(){var s=S.fc[x.f]||{b:-1};if(!S.est[x.t.id]&&o.v===0&&!c)s.b=-1;if(c){s.b=o.v?0:Math.min((s.b<0?-1:s.b)+1,CAIXAS.length-1);s.d=mais(CAIXAS[s.b]);ganha("c:"+x.f+":"+hoje(),PT.cartao);somaHoje("c");ok++;if(!o.v)prim++;}else{s.b=-1;s.d=hoje();fila.push({x:x,v:o.v+1});}S.fc[x.f]=s;salva();prox();lado();};};
        [["Não lembrei","lim",0],["Lembrei","vd",1]].forEach(function(z){var b=document.createElement("button");b.className="btn gd "+z[1];b.textContent=z[0];b.onclick=n(z[2]);pe.appendChild(b);});pe.lastChild.focus({preventScroll:true});}).focus({preventScroll:true});return;}
    var q=pegaQ(x.q),t=TP[x.q.split("#")[0]],ce=typeof q[1]==="boolean",ord=ce?[1,0]:mistura(q[1].map(function(_,i){return i;})),cert=ce?(q[1]?1:0):q[2],esc1=null;
    pal.innerHTML='<div class="tela"><p class="rot">'+(o.v?"De novo":ce?"Certo ou errado":"Escolha a alternativa")+', '+t.t+'</p><h2 class="enu">'+q[0]+'</h2><div class="ops'+(ce?" ce":"")+'">'+ord.map(function(v,i){return '<button data-r="'+v+'" aria-pressed="false"><kbd>'+(ce?CE[i]:AE[i])+'</kbd><span>'+(ce?(v?"Certo":"Errado"):q[1][v])+'</span></button>';}).join("")+'</div></div>';
    var bs=$$(".ops button",pal),c=bt("Verificar",function(){if(esc1==null)return;var bom=esc1===cert;bs.forEach(function(b){b.disabled=true;if(+b.dataset.r===cert)b.classList.add("certa");else if(+b.dataset.r===esc1)b.classList.add("errada");});registra(x.q,bom);if(bom){ok++;if(!o.v)prim++;}else fila.push({x:x,v:o.v+1});barraP.style.width=100*ok/tot+"%";lado();volta(bom,q[ce?2:3],prox);});c.disabled=true;
    bs.forEach(function(b){b.onclick=function(){esc1=+b.dataset.r;bs.forEach(function(y){y.setAttribute("aria-pressed",y===b);});c.disabled=false;};});
    document.onkeydown=function(e){if(e.ctrlKey||e.metaKey||!$("#busca").hidden)return;var k=e.key.toUpperCase(),i=(ce?CE:AE).indexOf(k);if(i<0&&/^[1-5]$/.test(k))i=k-1;if(i>=0&&bs[i]&&!bs[i].disabled)bs[i].click();else if(e.key==="Enter"&&!c.disabled&&c.isConnected&&document.activeElement!==c){e.preventDefault();c.click();}};
  }
  prox();
}
R.licao=function(id){var t=TP[id];if(!t)return R[""]();tom(cor(t.m));main('<div id="ses"></div>');
  var pg=t.pg.map(function(x){return '<li>'+x+'</li>';}).join(""),l=[{txt:'<p class="direto">'+t.d+'</p>',tt:t.t,r:MATERIAS[t.m].n}].concat(t.f.map(function(f,i){return {f:id+"#"+i,t:t,x:f};}),[{txt:'<ul class="pgl">'+pg+'</ul>',tt:"Cuidado com estas pegadinhas",r:t.t}],t.q.map(function(_,i){return {q:id+"#"+i};}));
  sessao($("#ses"),l,function(r){var novo=!S.est[id];if(novo)estuda(id,true);else if(S.est[id].p<=hoje())revisa(id);return {t:r.c===r.n?"Lição perfeita":"Lição concluída",p:t.t+(novo?" entrou nas suas revisões. A primeira é amanhã.":" está em dia."),h:"#/",b:"Voltar à trilha",h2:"#/t/"+id+"/prova",b2:"Questões de prova"};},"#/t/"+id);};

/* --- programa, em lista --- */
R.edital=function(){var ms=porPeso(materias()),tt=0,dn=0;DOBC.forEach(function(t){dn+=dominio(t.id).n;tt+=4;});
  main(topo("","Programa em lista","Todos os assuntos do site, com o que falta em cada um. Os blocos estão na ordem do peso nas provas do 30º ao 47º.")+'<div class="cx geral"><b>'+Math.round(100*dn/tt)+'%</b><div><p>do programa dominado</p>'+barra(dn,tt)+'</div></div>'+
  ms.map(function(m,k){var l=TOPICOS.filter(function(t){return t.m===m;}).sort(function(a,b){return PESO[b.id]-PESO[a.id];}),f=l.filter(function(t){return S.est[t.id];}).length;
    return '<details class="cx edt" '+mc(m)+(k<1?" open":"")+'><summary><span class="icm">'+ic(m)+'</span><span class="tit"><b>'+MATERIAS[m].n+'</b><span class="m p">'+pesoT(m)+', '+f+' de '+l.length+' estudados</span></span>'+barra(f,l.length)+'</summary><div class="rol"><table><thead><tr><th>Assunto</th><th>Domínio</th><th class="num">Rápidas</th><th class="num">Itens feitos</th><th class="num">Pontos</th><th>Revisão</th></tr></thead><tbody>'+
      l.map(function(t){var d=dominio(t.id),q=t.q.filter(function(_,i){var r=S.q[t.id+"#"+i];return r&&!r.err;}).length,e=S.est[t.id];return '<tr><td><label class="ck"><input type="checkbox" data-t="'+t.id+'"'+(e?" checked":"")+' aria-label="Estudado: '+t.t+'"><span><a href="#/t/'+t.id+'">'+t.t+'</a></span></label></td><td>'+estrelas(d.n)+'</td><td class="num">'+q+'/'+t.q.length+'</td><td class="num">'+d.pf+'/'+d.pt+'</td><td class="num">'+(d.pf?Math.round(100*d.g/d.tt)+"%":"-")+'</td><td>'+(e?(e.p<=hoje()?'<a href="#/revisoes">hoje</a>':br(e.p)):"-")+'</td></tr>';}).join("")+'</tbody></table></div></details>';}).join("")+
  '<p class="m p">As quatro marcas de domínio são: conteúdo estudado, cartões lembrados, 75% das questões rápidas certas e 60% dos pontos em pelo menos 3 itens de prova.</p>');
  $$("[data-t]").forEach(function(c){c.onchange=function(){estuda(c.dataset.t,c.checked);var ab=$$(".edt").map(function(d){return d.open;});refaz();$$(".edt").forEach(function(d,i){d.open=ab[i];});};});};
function pesoT(m){var p=pesoM(m);return p?"cerca de "+num(p)+" pontos por prova":"vale para a prova toda";}

/* --- desempenho --- */
function calor(){var h=dt(hoje()),ini=-(h.getDay()+25*7),s="";for(var i=0;i<26*7;i++){var d=mais(ini+i);if(d>hoje())break;var v=+S.dias[d]||0;s+='<i class="q'+(v?v<S.meta/2?1:v<S.meta?2:v<S.meta*2?3:4:0)+'" data-d="'+br(d)+": "+(v?pl(v,"ponto","pontos"):"sem estudo")+'"></i>';}return '<div class="calor" role="img" aria-label="Pontos por dia nas últimas 26 semanas">'+s+'</div>';}
R.desempenho=function(){var a=acertoCT(),nv=nivel(),ds=[],mx=S.meta;for(var i=13;i>=0;i--){var d=mais(-i);ds.push([d,+S.dias[d]||0]);mx=Math.max(mx,+S.dias[d]||0);}
  var ms=porPeso(materias()).filter(pesoM).map(function(m){return {m:m,r:acertoCT(m)};}),u=S.hist[S.hist.length-1];
  main(topo("","Seu desempenho","Pontos do site medem o ritmo. O que aprova é a nota 6,00 na prova.")+
  '<div class="nums"><div><b>'+(u?n2(+u.n):"-")+'</b><span>'+(u?"nota na última prova, "+PV[u.p].nome:"nenhuma prova corrigida ainda")+'</span></div><div><b>'+(a.n?Math.round(100*a.g/a.t)+"%":"-")+'</b><span>dos pontos nos '+a.n+' itens de prova feitos</span></div><div><b>'+sequencia()+'</b><span>dias seguidos, recorde '+melhorSeq()+'</span></div><div><b>'+S.pts+'</b><span>pontos do site, nível '+nv.n+'. Faltam '+(nv.ate-S.pts)+' para o próximo</span></div></div>'+
  '<h2>Suas notas nas provas</h2>'+evolucao()+
  '<h2>Aproveitamento por bloco</h2><div class="cx">'+ms.map(function(x){var p=x.r.t?Math.round(100*x.r.g/x.r.t):0;return '<a class="hb" '+mc(x.m)+' href="#/materias/'+x.m+'"><span>'+MATERIAS[x.m].n+'</span><div><i style="width:'+p+'%"></i></div><b>'+(x.r.n?p+"%":"-")+'</b></a>';}).join("")+'<p class="m p" style="margin-top:12px">Só itens de prova. Bloco sem resposta aparece com traço.</p></div>'+
  '<p class="cen"><a class="btn pri" href="#/diag">Ver onde melhorar</a></p>'+
  '<h2>Últimos 14 dias</h2><div class="cx"><div class="dias14" style="--meta:'+100*S.meta/mx+'%">'+ds.map(function(x){return '<div data-d="'+br(x[0])+': '+x[1]+' pontos"><i style="height:'+(x[1]?Math.max(3,100*x[1]/mx):0)+'%" class="'+(x[1]>=S.meta?"on":"")+'"></i><span>'+x[0].slice(8)+'</span></div>';}).join("")+'<em>meta '+S.meta+'</em></div></div>'+
  '<h2>Constância</h2><div class="cx">'+calor()+'</div>');};
function evolucao(){if(!S.hist.length)return '<p class="m">Corrija uma prova inteira para ver a sua evolução.</p>';
  return '<div class="cx evo">'+S.hist.slice(-12).filter(function(h){return PV[h.p];}).map(function(h){return '<div data-d="'+PV[h.p].nome+", "+br(h.d)+": "+n2(+h.n)+'"><b>'+n2(+h.n)+'</b><i class="'+(h.n>=6?"on":"")+'" style="height:'+14*Math.max(.15,+h.n)+'px"></i><span>'+PV[h.p].ex+'º</span></div>';}).join("")+'<em>6,00</em></div>';}
R.conquistas=function(){var nv=nivel(),l=CONQ.map(function(c){var v=c[2]();return {c:c,v:Math.min(v[0],v[1]),n:v[1]};}),g=l.filter(function(x){return x.v>=x.n;}).length;tom("#ffd43b");
  main('<header class="cx niv0">'+siri("festa")+'<div><p class="m">Nível '+nv.n+'</p><h1>'+nv.nome+'</h1>'+barra(S.pts-nv.de,nv.ate-nv.de)+'<p>'+S.pts+' pontos. Faltam '+(nv.ate-S.pts)+' para '+(NIV[nv.n]||"o nível "+(nv.n+1))+'.</p></div></header><h2>Conquistas, '+g+' de '+l.length+'</h2><div class="conqs">'+l.map(function(x){var c=x.c,ok=x.v>=x.n;return '<div class="cq'+(ok?" ok":"")+'" style="--c:'+c[4]+'"><svg viewBox="0 0 80 88" aria-hidden="true"><path class="h0" d="M40 6L74 25V63L40 84 6 63V25z"/><path class="h1" d="M40 2L74 21V59L40 80 6 59V21z"/><g transform="translate(22 23) scale(1.500)"><path class="hi" d="'+IC[c[3]]+'"/></g></svg><h3>'+c[0]+'</h3><p class="m p">'+c[1]+'</p>'+(ok?'<b class="okt">Conquistada</b>':barra(x.v,x.n)+'<span class="m p">'+x.v+' de '+x.n+'</span>')+'</div>';}).join("")+'</div>'+
  '<h2>Como você ganha pontos</h2><div class="cx"><table><tbody>'+[["Estudar um tópico",PT.topico],["Revisar um tópico no dia certo",PT.revisao],["Acertar uma questão inédita",PT.certa],["Acertar um item de prova",PT.prova],["Lembrar um cartão",PT.cartao],["Corrigir uma prova inteira",PT.simulado],["Corrigir um caso inédito",PT.disc],["Cumprir uma missão do dia",PT.missao]].map(function(x){return '<tr><td>'+x[0]+'</td><td class="num"><b>+'+x[1]+'</b></td></tr>';}).join("")+'</tbody></table></div>');};
function porPeso(l){return l.slice().sort(function(a,b){return pesoM(b)-pesoM(a);});}

/* --- exame: regras e datas --- */
function agenda(){return AGENDA.filter(function(x){return x[0]>=hoje();}).map(function(x){return {d:x[0],t:x[2],c:{n:x[1],cor:x[3]}};}).sort(function(a,b){return a.d<b.d?-1:1;});}
function linhaAg(x){var f=faltam(x.d);return '<li style="--c:'+x.c.cor+'"><span class="dia"><b>'+x.d.slice(8)+'</b>'+MES[+x.d.slice(5,7)-1].slice(0,3)+'</span><span><b>'+x.c.n+'</b><span class="m">'+x.t+'</span></span><span class="falta">'+(f===0?"hoje":f===1?"amanhã":"em "+f+" dias")+'</span></li>';}
function contagem(){var f=faltam(EXAME.prova);return f<0?"":'<a class="cx ctg" href="#/exame"><b>'+f+'</b><span><b>'+(f===0?"É hoje":f===1?"dia para a prova":"dias para a prova")+'</b><span class="m p">'+EXAME.nome+', '+br(EXAME.prova)+', às 13h</span></span></a>';}
R.exame=function(){var E=EXAME;tom("#8be9fd");
  main(topo("Exame",E.nome+", 2ª fase",E.area+". Conferido em "+br(E.verificadoEm)+".")+'<div class="nota">'+E.situacao+'</div>'+
  '<div class="prova24">'+E.numeros.map(function(x){return '<div><b>'+x[0]+'</b><span>'+x[1]+'</span></div>';}).join("")+'</div>'+
  '<h2>Se você reprovou na 2ª fase do 47º</h2><div class="cx"><p>'+E.repescagem+'</p></div>'+
  '<h2>Agenda</h2><ul class="agenda">'+agenda().map(linhaAg).join("")+'</ul>'+
  '<h2>Regras que tiram ou dão ponto</h2><div class="rol"><table>'+E.regras.map(function(x){return '<tr><th scope="row" style="width:210px">'+x[0]+'</th><td>'+x[1]+'</td></tr>';}).join("")+'</table></div>'+
  '<h2>Calculadora de nota</h2><div class="cx"><div class="lin" style="gap:20px"><label class="f">Nota na peça, até 5<input type="number" id="c-n" min="0" max="5" step="0.05" value="3" style="width:130px"></label><label class="f">Soma das questões, até 5<input type="number" id="c-p" min="0" max="5" step="0.05" value="2.5" style="width:130px"></label></div><p id="c-r" style="margin-top:18px" role="status"></p></div>'+
  '<h2>Links oficiais</h2><ul>'+E.links.map(function(x){return '<li>'+link(x[1],x[0])+'</li>';}).join("")+'</ul>');
  var f=function(){var a=Math.min(5,Math.max(0,+$("#c-n").value||0)),b=Math.min(5,Math.max(0,+$("#c-p").value||0)),t=Math.round((a+b)*100)/100;$("#c-r").innerHTML='Total: <b>'+n2(t)+'</b>. '+(t>=6?"Aprovado.":"Faltam "+n2(6-t)+". Isso equivale a cerca de "+pl(Math.ceil((6-t)/.625-1e-9),"item","itens")+" de questão.");};
  $("#c-n").oninput=$("#c-p").oninput=f;f();};
function materias(){return Object.keys(MATERIAS).filter(function(m){return TOPICOS.some(function(t){return t.m===m;});});}
/* mapa de blocos: área proporcional ao número de itens */
function blocos(it,W,H){var tot=it.reduce(function(s,x){return s+x.v;},0),o=[],x=0,y=0,w=W,h=H,r=it.map(function(z){return {k:z.k,a:z.v*W*H/tot};}),l=[];
  var pior=function(l,d){var s=l.reduce(function(t,z){return t+z.a;},0);return Math.max.apply(0,l.map(function(z){return Math.max(d*d*z.a/(s*s),s*s/(d*d*z.a));}));};
  var poe=function(l){var s=l.reduce(function(t,z){return t+z.a;},0),dt=w>=h,g=s/(dt?h:w),q=0;l.forEach(function(z){var u=z.a/g;o.push(dt?{k:z.k,x:x,y:y+q,w:g,h:u}:{k:z.k,x:x+q,y:y,w:u,h:g});q+=u;});if(dt){x+=g;w-=g;}else{y+=g;h-=g;}};
  while(r.length){var d=Math.min(w,h);if(!l.length||pior(l.concat(r[0]),d)<=pior(l,d))l.push(r.shift());else{poe(l);l=[];}}if(l.length)poe(l);return o;}
function detalhe(tit,c,ts){var mx=Math.max.apply(0,ts.map(function(i){return PESO[i];}).concat(.01)),tot=ts.reduce(function(s,i){return s+PESO[i];},0);
  return '<div class="det" style="--c:'+c+'"><h3>'+tit+'</h3><p class="grande"><b>'+num(tot/PROVAS.length)+'</b> pontos por prova, em média</p>'+ts.map(function(i){return '<a class="tb" href="#/t/'+i+'"><span>'+TP[i].t+(S.est[i]?' <em>estudado</em>':"")+'</span><b>'+(PESO[i]?n2(PESO[i]):"-")+'</b><i style="width:'+100*PESO[i]/mx+'%"></i></a>';}).join("")+'<p class="m p" style="margin-top:10px">Soma dos pontos nas '+PROVAS.length+' provas. Traço: não caiu.</p></div>';}

/* --- o que mais cai --- */
var rxSel="pen";
R.raiox=function(){
  var ks=porPeso(materias()).filter(pesoM),tops=TOPICOS.filter(function(t){return PESO[t.id];}).sort(function(a,b){return PESO[b.id]-PESO[a.id];}),mx=PESO[tops[0].id];
  var pc={};PROVAS.forEach(function(p){(pc[p.topico]=pc[p.topico]||[]).push(p.ex);});var lp=Object.keys(pc).sort(function(a,b){return pc[b].length-pc[a].length;}),nm={"r-apel":"Apelação","c-memo":"Memoriais","c-resp":"Resposta à acusação","r-contra":"Contrarrazões de apelação","r-agr":"Agravo em execução","r-rese":"Recurso em sentido estrito"};
  main(topo("Raio-x","O que mais cai em Penal","Pontos somados item por item nos padrões de resposta da FGV, do 30º ao 47º Exame.")+
  '<h2 style="margin-top:0">A peça de cada exame</h2><div class="cx">'+lp.map(function(i){return '<a class="hb pecs" '+mc(TP[i].m)+' href="#/t/'+i+'"><span>'+(nm[i]||TP[i].t)+'<small class="m">'+pc[i].sort().map(function(x){return x+"º";}).join(", ")+'</small></span><div><i style="width:'+100*pc[i].length/pc[lp[0]].length+'%"></i></div><b>'+pc[i].length+'</b></a>';}).join("")+'<p class="m p" style="margin-top:12px">Queixa-crime, habeas corpus, revisão criminal e outras peças não caíram nesse período, mas estão no programa. A próxima peça não é previsível: treine todas.</p></div>'+
  '<h2>Peso de cada bloco</h2><p class="m p">O tamanho do bloco é o número médio de pontos por prova. Clique para ver os assuntos.</p><div class="pesos"><div class="tree" id="tree"></div><div id="det"></div></div>'+
  '<h2>Assuntos que mais valeram pontos</h2><div class="cx">'+tops.slice(0,18).map(function(t){return '<a class="hb" '+mc(t.m)+' href="#/t/'+t.id+'" data-d="'+pl(CNT[t.id],"item","itens")+" em "+pl(NPR[t.id],"prova","provas")+'"><span>'+t.t+'</span><div><i style="width:'+100*PESO[t.id]/mx+'%"></i></div><b>'+n2(PESO[t.id])+'</b></a>';}).join("")+'</div>'+
  '<details class="fc"><summary>Ver os outros '+(tops.length-18)+' assuntos</summary><table><tr><th>Assunto</th><th class="num">Pontos</th><th class="num">Provas</th></tr>'+tops.slice(18).map(function(t){return '<tr><td><a href="#/t/'+t.id+'">'+t.t+'</a></td><td class="num">'+n2(PESO[t.id])+'</td><td class="num">'+NPR[t.id]+' de '+PROVAS.length+'</td></tr>';}).join("")+'</table></details>'+
  '<h2>De onde vêm os números</h2><ul>'+PROVAS.map(function(p){return '<li>'+p.nome+': '+link(p.pdf,"prova")+' e '+link(p.fonte,"padrão de resposta")+'</li>';}).join("")+'</ul><p class="m" style="max-width:70ch">Os pontos são da tabela da FGV. A divisão por assunto é nossa. Cada item conta em um só assunto, mesmo quando toca em dois. A questão 3-A do 42º, anulada, ficou fora.</p>');
  var tr=$("#tree");
  var mostra=function(k){rxSel=k;$$("[data-m]",tr).forEach(function(b){b.setAttribute("aria-pressed",b.dataset.m===k);});$("#det").innerHTML=L(detalhe(MATERIAS[k].n,cor(k),TOPICOS.filter(function(t){return t.m===k;}).map(function(t){return t.id;}).sort(function(a,b){return PESO[b]-PESO[a];})));};
  var des=function(){var W=tr.clientWidth,H=W<560?W*1.05:Math.min(560,Math.max(360,W*.6));tr.style.height=H+"px";tr.innerHTML=blocos(ks.map(function(k){return {k:k,v:pesoM(k)};}),W,H).map(function(b){return '<button'+(b.w<115||b.h<80?' class="pq"':"")+' data-m="'+b.k+'" '+mc(b.k).replace('"--c','"left:'+b.x+'px;top:'+b.y+'px;width:'+b.w+'px;height:'+b.h+'px;--c')+'><b>'+num(pesoM(b.k))+'</b><span>'+(b.w<150||b.h<80?MATERIAS[b.k].c:MATERIAS[b.k].n)+'</span></button>';}).join("");mostra(rxSel);};
  des();tr.onclick=function(e){var b=e.target.closest("[data-m]");if(b){mostra(b.dataset.m);if(innerWidth<900)$("#det").scrollIntoView({block:"nearest"});}};
  var lg=innerWidth,rs=function(){if(innerWidth!==lg){lg=innerWidth;des();}};addEventListener("resize",rs);solta=function(){removeEventListener("resize",rs);};
};
function refaz(){var y=scrollY,f=document.activeElement&&document.activeElement.dataset.chip;rota(true);scrollTo(0,y);if(f){var b=$('[data-chip="'+f+'"]');if(b)b.focus({preventScroll:true});}}

/* --- matérias e tópico --- */
var PRI=["","Prioridade alta","Prioridade média","Prioridade baixa"];
function caiu(id){return NPR[id]?"caiu em "+NPR[id]+" de "+PROVAS.length+" provas":"não caiu do 30º ao 47º";}
R.materias=function(m){
  if(!MATERIAS[m])m="";
  if(m){tom(cor(m));var l=TOPICOS.filter(function(t){return t.m===m;}).sort(function(p,q){return p.p-q.p||PESO[q.id]-PESO[p.id];}),f=l.filter(function(t){return S.est[t.id];}).length,mx=Math.max.apply(0,l.map(function(t){return PESO[t.id];}).concat(.01)),px=l.filter(function(t){return !S.est[t.id];})[0];
    return main('<header class="topo capa" '+mc(m)+'><p class="k"><a href="#/materias">Matérias</a></p><h1>'+MATERIAS[m].n+'</h1><p>'+MATERIAS[m].s+'.</p><div class="prova24"><div><b>'+(pesoM(m)?num(pesoM(m)):"-")+'</b><span>pontos por prova, em média</span></div><div><b>'+f+'<small>/'+l.length+'</small></b><span>tópicos estudados</span></div><div><b>'+l.reduce(function(s,t){return s+CNT[t.id];},0)+'</b><span>itens de prova separados</span></div></div>'+(px?'<p class="lin"><a class="btn pri gd" href="#/t/'+px.id+'">'+(f?"Continuar":"Começar")+': '+px.t+'</a></p>':"")+'</header><div class="g g2">'+
      l.map(function(t){return '<a class="cx tp'+(S.est[t.id]?" ok":"")+'" '+mc(m)+' href="#/t/'+t.id+'"><div class="lin entre"><h3>'+t.t+'</h3>'+(S.est[t.id]?'<span class="feito" aria-label="estudado">'+ic("ok")+'</span>':"")+'</div><p>'+t.d+'</p><div class="mini"><span>'+PRI[t.p]+'</span><span>'+caiu(t.id)+'</span></div>'+barra(PESO[t.id],mx)+'</a>';}).join("")+'</div>');}
  main(topo("Estudar","Mapa das matérias","Do bloco que mais valeu pontos nas últimas provas para o que menos valeu. Clique em um assunto para estudar.")+
  '<div class="lin entre"><span></span><p class="m p legm"><span class="c1">prioridade alta</span><span class="c2">média ou baixa</span><span class="c3">estudado</span></p></div>'+
  '<div class="trilha">'+porPeso(materias()).map(function(x){var l=TOPICOS.filter(function(t){return t.m===x;}).sort(function(p,q){return p.p-q.p||PESO[q.id]-PESO[p.id];}),f=l.filter(function(t){return S.est[t.id];}).length;
    return '<section '+mc(x)+'><a class="marco" href="#/materias/'+x+'"><h2>'+MATERIAS[x].n+'</h2><span>'+pesoT(x)+'</span>'+barra(f,l.length)+'</a><div class="folhas">'+l.map(function(t){return '<a class="fl p'+t.p+(S.est[t.id]?" ok":"")+'" href="#/t/'+t.id+'"><b>'+t.t+'</b><span>'+(S.est[t.id]?"estudado":NPR[t.id]?"caiu em "+pl(NPR[t.id],"prova","provas"):"no programa")+'</span></a>';}).join("")+'</div></section>';}).join("")+'</div>');
};
var ABAS=[["","Conteúdo"],["cartoes","Cartões"],["questoes","Questões rápidas"],["prova","Itens de prova"]];
R.t=function(id,aba){
  var t=TP[id];if(!t)return R.materias();if(!ABAS.some(function(x){return x[0]===aba;}))aba="";tom(cor(t.m));
  var qp=itensDe({t:id}),e=S.est[id],on=PROVAS.filter(guardada).map(function(p){var v=p.itens.filter(function(i){return i.t===id;}).length;return v?'<li><a href="#/prova/'+p.id+'">'+p.nome+'</a><span class="m p">'+pl(v,"item","itens")+'</span></li>':"";}).join(""),cs=DISCURSIVAS.filter(function(d){return d.k.some(function(k){return k[2]===id;});});
  var mt=TOPICOS.filter(function(x){return x.m===t.m;}),j=mt.indexOf(t),min=Math.max(2,Math.round(semTags(t.h).split(/\s+/).length/170));
  var ns=["",t.f.length,t.q.length,qp.length],C="";
  if(!aba)C='<div class="leitura"><article class="lei"><p class="direto">'+t.d+'</p>'+t.h+'<section class="peg"><h4>Pegadinhas</h4><ul>'+t.pg.map(function(x){return '<li>'+x+'</li>';}).join("")+'</ul></section></article><nav class="toc" aria-label="Neste tópico"></nav></div>'+passo("cartoes","Agora teste a memória","Responda os cartões sem voltar ao texto.");
  if(aba==="cartoes")C='<p class="m">Responda em voz alta e clique para conferir. Depois de marcar o tópico como estudado, eles voltam sozinhos em Revisões.</p><div class="vira g g3">'+t.f.map(function(f){return '<button aria-expanded="false"><span class="fr">'+f[0]+'</span><span class="ve" hidden>'+f[1]+'</span><small>Ver a resposta</small></button>';}).join("")+'</div>'+passo("questoes","Pronto para as questões?","São curtas e fixam a regra antes da escrita.");
  if(aba==="questoes")C='<p class="m">Escritas para este site. Não são de prova. A 2ª fase é escrita, então use estas só para fixar.</p><div id="qs"></div>'+passo("prova","Agora, o que já caiu",qp.length?pl(qp.length,"item real","itens reais")+" deste assunto.":"Veja onde este assunto aparece.");
  if(aba==="prova")C=(qp.length?'<p class="m">Responda no papel, abra a resposta do padrão e marque como foi. O site soma os pontos.</p><div id="qp"></div>':'<p class="m">'+(on?"Este assunto só caiu em provas guardadas.":"Este assunto não caiu do 30º ao 47º, mas está no programa.")+'</p>')+(on?'<h3 style="margin:26px 0 6px">Guardadas para o simulado</h3><p class="m p">Também caiu nestas provas recentes. Faça estas inteiras. Depois da correção, os itens aparecem aqui.</p><ul class="lista">'+on+'</ul>':"")+(cs.length?'<h3 style="margin:26px 0 6px">Casos inéditos com este assunto</h3><ul class="lista">'+cs.map(function(d){return '<li><a href="#/disc/'+d.id+'">'+d.nome+": "+d.t+'</a></li>';}).join("")+'</ul>':"");
  function passo(a,tt,d){return '<a class="cx passo" href="#/t/'+id+'/'+a+'"><span><b>'+tt+'</b><span class="m">'+d+'</span></span><span class="btn pri">Continuar</span></a>';}
  main('<header class="topo capa"><p class="k"><a href="#/materias">Matérias</a> <span>/</span> <a href="#/materias/'+t.m+'">'+MATERIAS[t.m].n+'</a></p><h1>'+t.t+'</h1><p class="mini"><span>'+PRI[t.p]+'</span><span>'+min+' min de leitura</span><span>'+caiu(id)+(PESO[id]?", "+n2(PESO[id])+" pontos somados":"")+'</span>'+(e?'<span class="okt">Estudado, próxima revisão em '+br(e.p)+'</span>':"")+'</p></header>'+
  '<div class="abas"><nav aria-label="Etapas do tópico">'+ABAS.map(function(x,i){return '<a href="#/t/'+id+(x[0]?"/"+x[0]:"")+'"'+(x[0]===aba?' aria-current="page"':"")+'>'+x[1]+(ns[i]?' <span>'+ns[i]+'</span>':"")+'</a>';}).join("")+'</nav><span class="lin"><a class="btn mini am" href="#/licao/'+id+'">Fazer a lição</a>'+(e&&e.p<=hoje()?'<button class="btn mini pri" data-a="revi" data-i="'+id+'">Revisei hoje</button>':"")+'<button class="btn mini '+(e?"lim":"pri")+'" data-a="est" data-i="'+id+'">'+(e?"Desmarcar":"Marcar como estudado")+'</button></span></div>'+C+
  '<nav class="vizinhos" aria-label="Tópicos da matéria">'+(mt[j-1]?'<a href="#/t/'+mt[j-1].id+'"><small>Anterior</small>'+mt[j-1].t+'</a>':"<span></span>")+(mt[j+1]?'<a href="#/t/'+mt[j+1].id+'"><small>Próximo</small>'+mt[j+1].t+'</a>':"<span></span>")+'</nav>');
  $$(".lei table").forEach(function(x){var d=document.createElement("div");d.className="rol";x.parentNode.insertBefore(d,x);d.appendChild(x);});
  if($("#qp"))pintaItens($("#qp"),qp,false);
  if($("#qs"))t.q.forEach(function(q,n){$("#qs").appendChild(questao(id+"#"+n,n+1,true));});
  $$(".vira button").forEach(function(b){b.onclick=function(){var v=$(".ve",b),a=v.hidden;v.hidden=!a;$("small",b).textContent=a?"Esconder":"Ver a resposta";b.setAttribute("aria-expanded",a);};});
  if(!aba){var hs=$$(".lei h4"),toc=$(".toc");hs.forEach(function(h,i){h.id="s"+i;});
    if(hs.length>1){toc.innerHTML='<p>Neste tópico</p>'+hs.map(function(h,i){return '<a href="#s'+i+'" data-ir="s'+i+'">'+h.textContent+'</a>';}).join("");
      var as=$$("a",toc),mk=function(){var k=0;hs.forEach(function(h,i){if(h.getBoundingClientRect().top<160)k=i;});as.forEach(function(a,i){a.classList.toggle("on",i===k);});var ar=$(".lei").getBoundingClientRect();toc.style.setProperty("--lido",Math.max(0,Math.min(1,(innerHeight*.6-ar.top)/ar.height)));};mk();addEventListener("scroll",mk,{passive:true});solta=function(){removeEventListener("scroll",mk);};}}
};

/* --- questões --- */
function mistura(v){v=v.slice();for(var i=v.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),x=v[i];v[i]=v[j];v[j]=x;}return v;}
function pegaQ(k){var a=k.split("#");return TP[a[0]].q[+a[1]];}
function registra(k,ok){var r=S.q[k]||{a:0,e:0};if(ok){r.a++;r.err=false;}else{r.e++;r.err=true;}r.u=hoje();S.q[k]=r;ganha("q:"+k+":"+hoje(),ok?PT.certa:PT.errada);somaHoje("q");salva();}
/* treina=true corrige na hora; senão chama ao(resp) e espera a correção no fim */
function questao(k,n,treina,ao){
  var q=pegaQ(k),t=TP[k.split("#")[0]],ce=typeof q[1]==="boolean",el=document.createElement("section"),ord=ce?null:mistura([0,1,2,3,4].slice(0,q[1].length));
  el.className="q";
  el.innerHTML='<p class="k">Questão '+n+(treina&&/^#\/(t|licao)\//.test(ROTA)?"":", "+MATERIAS[t.m].n)+'</p><p>'+q[0]+'</p><div class="alts'+(ce?" ce":"")+'">'+(ce?'<button class="alt" data-r="1">Certo</button><button class="alt" data-r="0">Errado</button>':ord.map(function(o,i){return '<button class="alt" data-r="'+o+'"><b>'+AE[i]+'</b><span>'+q[1][o]+'</span></button>';}).join(""))+'</div>';
  var bs=$$(".alt",el),cert=ce?(q[1]?"1":"0"):String(q[2]);
  el.corrige=function(r){var ok=r===cert;bs.forEach(function(b){b.disabled=true;if(b.dataset.r===cert)b.classList.add("certa");else if(b.dataset.r===r)b.classList.add("errada");});
    var d=document.createElement("div");d.className="exp";d.setAttribute("role","status");d.innerHTML=L('<b>'+(r==null?"Em branco.":ok?"Você acertou.":"Você errou.")+' Gabarito: '+(ce?(q[1]?"certo":"errado"):AE[ord.indexOf(+cert)])+'.</b> '+q[3-(ce?1:0)]+(ROTA.indexOf(t.id)>0?"":' <a href="#/t/'+t.id+'">Estudar '+t.t+'</a>'));el.appendChild(d);
    if(r!=null)registra(k,ok);return r==null?null:ok;};
  bs.forEach(function(b){b.onclick=function(){if(treina){var ok=el.corrige(b.dataset.r);if(ao)ao(ok);lado();}else{var on=b.getAttribute("aria-pressed")==="true";bs.forEach(function(x){x.setAttribute("aria-pressed","false");});b.setAttribute("aria-pressed",String(!on));ao(on?null:b.dataset.r);}};});
  return el;
}
/* q guarda a quantidade escolhida para cada subtópico; sem escolha própria vale n */
var MINQ=5, qf={s:[],tipo:"f",o:"todas",n:5,q:{},v:"treino",b:"",ab:{}};
R.questoes=function(){if(viva("sr"))return telaBanco("Questões rápidas",function(){faz("sr","#/questoes","Questões rápidas");});
  if(Object.keys(S.si).length&&!window.BANCO)return telaBanco("Questões rápidas",R.questoes);
  var op=function(v,l){return l.map(function(x){return '<option value="'+x[0]+'"'+(String(x[0])===String(v)?" selected":"")+'>'+x[1]+'</option>';}).join("");};
  var tot=totBanco();
  var sub=function(s){return '<label class="ck sub" data-n="'+esc(norm(s[1]))+'"><input type="checkbox" value="'+s[0]+'"><span>'+s[1]+' <small class="m" data-q="'+s[0]+'"></small></span></label>';};
  main(topo("Praticar","Questões rápidas","Escolha o tópico e o subtópico. São "+tot[0]+" fechadas e "+tot[1]+" abertas de provas anteriores da OAB. Onde faltava questão real, há inéditas no padrão da FGV, identificadas na fonte.")+
  '<form class="cx" id="qf"><div class="g g3"><label class="f">Questões<select name="tipo">'+op(qf.tipo,[["f","Fechadas da OAB (1ª fase)"],["a","Abertas da OAB (2ª fase)"],["fa","Fechadas e abertas da OAB"],["c","Curtas, escritas para este site"]])+'</select></label><label class="f">Quais<select name="o">'+op(qf.o,[["todas","Todas"],["novas","Ainda não respondidas"],["erros","Que errei"],["fracos","Dos meus pontos fracos"],["lei","Afetadas por mudança na lei"]])+'</select></label><label class="f"><span id="qnl">Quantidade</span><select name="n">'+op(qf.n,[[5,5],[10,10],[15,15],[20,20],[40,40],[999,"Todas"]])+'</select></label><label class="f">Modo<select name="v">'+op(qf.v,[["treino","Treino, corrige na hora"],["simu","Com tempo, gabarito no final"]])+'</select></label><label class="f">Procurar subtópico<input type="search" id="qb" placeholder="Ex.: nulidades" value="'+esc(qf.b)+'"></label></div></form><section class="cx qqt" id="qqt" hidden><h2>Quantas de cada assunto</h2><p class="m p">O mínimo é 5 por assunto. Se ele tiver menos que isso, entram todas.</p><div class="rol"><table><thead><tr><th>Assunto</th><th class="num">Quantidade</th><th><span class="so">Tirar</span></th></tr></thead><tbody></tbody><tfoot><tr><td><b>Total</b></td><td class="num"><b id="qtot"></b></td><td></td></tr></tfoot></table></div></section>'+
  ASSUNTOS.map(function(g){return '<section class="qgr"><h2>'+g.n+'</h2><div class="tops">'+g.t.map(function(t){return '<details class="cx top" data-t="'+esc(t.n)+'"'+(qf.ab[t.n]?" open":"")+'><summary><span class="tit"><b>'+t.n+'</b><span class="m p" data-r></span></span></summary><label class="ck"><input type="checkbox" data-todos><b>Todo o tópico</b></label>'+t.s.map(sub).join("")+'</details>';}).join("")+'</div></section>';}).join("")+
  '<p class="m" id="snada" hidden>Nenhum subtópico com esse nome.</p><div class="simpe"><span id="qct" role="status"></span><span class="lin"><a class="btn lim" href="#qqt" data-ir="qqt" id="qaj">Quantidades</a><button class="btn lim" id="qlimpa">Limpar</button><button class="btn pri" id="qvai">Começar</button></span></div>');
  var el=$("#conteudo"),f=$("#qf"),cs=$$(".sub input",el),curtas=function(id){return (TP[AS[id].t]||{q:[]}).q.length;};
  var quant=function(id){return qf.tipo==="c"?curtas(id):(qf.tipo!=="a"?BANCO_N[id][0]:0)+(qf.tipo!=="f"?BANCO_N[id][1]:0);};
  function soma(l){if(qf.tipo!=="c")return l.reduce(function(s,i){return s+quant(i);},0);var v={};return l.reduce(function(s,i){var t=AS[i].t;if(v[t])return s;v[t]=1;return s+curtas(i);},0);}
  /* quantidade válida do subtópico: do mínimo até o que existe */
  function qtd(id,v){var d=quant(id);v=Math.round(+(v==null?qf.q[id]||qf.n:v))||MINQ;return Math.min(d,Math.max(MINQ,v));}
  function total(){return qf.s.reduce(function(s,i){return s+qtd(i);},0);}
  function rodape(){var s=qf.s.length;$("#qtot").textContent=total();$("#qct").innerHTML=s?'<b>'+pl(s,"assunto","assuntos")+'</b>, '+pl(total(),"questão","questões"):'<b>Todos os assuntos</b>, '+pl(Math.min(+qf.n,soma(Object.keys(AS))),"questão","questões");}
  function tabela(){var s=qf.s.length;$("#qqt").hidden=!s;$("#qaj").hidden=$("#qlimpa").hidden=!s;$("#qnl").textContent=s?"Quantidade por assunto":"Quantidade";
    $("#qqt tbody").innerHTML=qf.s.map(function(id){var d=quant(id);return '<tr><td>'+AS[id].n+'</td><td class="num"><input type="number" inputmode="numeric" data-qn="'+id+'" min="'+Math.min(MINQ,d)+'" max="'+d+'" value="'+qtd(id)+'" aria-label="Quantidade de '+esc(AS[id].n)+'"> <span class="m p">de '+d+'</span></td><td><button class="btn mini lim" data-qx="'+id+'" aria-label="Tirar '+esc(AS[id].n)+'">Tirar</button></td></tr>';}).join("");rodape();}
  function pinta(){qf.s=qf.s.filter(quant);cs.forEach(function(c){c.checked=qf.s.indexOf(c.value)>=0;c.disabled=!quant(c.value);});$$("[data-q]",el).forEach(function(x){x.textContent=quant(x.dataset.q)||"nenhuma deste tipo";});
    $$(".top",el).forEach(function(d){var l=$$(".sub input",d),m=l.filter(function(c){return c.checked;}).length,t=$("[data-todos]",d);t.checked=m===l.length;t.indeterminate=m>0&&m<l.length;$("[data-r]",d).textContent=pl(l.length,"subtópico","subtópicos")+", "+pl(soma(l.map(function(c){return c.value;})),"questão","questões")+(m?". "+pl(m,"marcado","marcados"):"");});
    tabela();}
  function filtra(){var q=norm(qf.b.trim()),v=0;$$(".top",el).forEach(function(d){var tt=norm(d.dataset.t).indexOf(q)>=0,a=0;$$(".sub",d).forEach(function(x){x.hidden=!tt&&x.dataset.n.indexOf(q)<0;if(!x.hidden)a++;});d.hidden=!a;v+=a;d.open=q?!!a:!!qf.ab[d.dataset.t];});$$(".qgr",el).forEach(function(g){g.hidden=!$(".top:not([hidden])",g);});$("#snada").hidden=!!v;}
  pinta();filtra();
  f.onsubmit=function(e){e.preventDefault();};
  f.onchange=function(e){if(e.target.id==="qb")return;["tipo","o","n","v"].forEach(function(k){if(k==="n"&&qf.n!==f.n.value)qf.q={};qf[k]=f[k].value;});pinta();};
  $("#qqt").oninput=function(e){var i=e.target.dataset.qn;if(!i)return;qf.q[i]=+e.target.value;rodape();};
  $("#qqt").onchange=function(e){var i=e.target.dataset.qn;if(i){e.target.value=qf.q[i]=qtd(i);rodape();}};
  $("#qqt").onclick=function(e){var b=e.target.closest("[data-qx]");if(b){qf.s=qf.s.filter(function(i){return i!==b.dataset.qx;});pinta();}};$("#qb").oninput=function(){qf.b=this.value;filtra();};
  $$(".top",el).forEach(function(d){$("summary",d).onclick=function(){if(!qf.b.trim())qf.ab[d.dataset.t]=!d.open;};
    $("[data-todos]",d).onchange=function(){var on=this.checked;$$(".sub input",d).forEach(function(c){c.checked=on;});junta();};});
  function junta(){qf.s=cs.filter(function(c){return c.checked;}).map(function(c){return c.value;});pinta();}
  cs.forEach(function(c){c.onchange=junta;});
  $("#qlimpa").onclick=function(){qf.s=[];qf.q={};pinta();};
  /* sorteia a quantidade de cada assunto, sem repetir questão entre eles */
  function sorteia(l,serve){if(!qf.s.length)return mistura(l).slice(0,+qf.n);var o=[];qf.s.forEach(function(a){o=o.concat(mistura(l.filter(function(k){return serve(k,a)&&o.indexOf(k)<0;})).slice(0,qtd(a)));});return o;}
  function menos(o){if(qf.s.length&&o.length&&o.length<total())avisa("Com esses filtros, só há "+pl(o.length,"questão","questões")+".");}
  $("#qvai").onclick=function(){var b=this,l=qf.s.length?qf.s:Object.keys(AS),fr=diag().l.slice(0,5).map(function(x){return x.t;});
    if(qf.tipo==="c"){var ts={},o=[];l.forEach(function(i){ts[AS[i].t]=1;});TOPICOS.forEach(function(t){if((qf.s.length&&!ts[t.id])||(qf.o==="fracos"&&fr.indexOf(t.id)<0))return;t.q.forEach(function(_,i){var k=t.id+"#"+i,r=S.q[k];if((qf.o==="novas"&&r)||(qf.o==="erros"&&!(r&&r.err)))return;o.push(k);});});
      if(qf.o==="lei")return avisa("As curtas já seguem a lei de hoje. Escolha as questões da OAB.");o=sorteia(o,function(k,a){return AS[a].t===k.split("#")[0];});menos(o);if(!o.length)return avisa("Nenhuma questão com esses filtros.");return qf.v==="treino"?treino(o):simulado(o);}
    b.disabled=true;var r=ROTA;comBanco(function(){if(ROTA!==r)return;b.disabled=false;var ids=Object.keys(QB).filter(function(i){var q=QB[i];if(!q.id||l.indexOf(q.a)<0||qf.tipo.indexOf(q.it?"a":"f")<0)return false;if(q.c<0&&qf.o!=="lei")return false;var s=situ(q);
        return qf.o==="lei"?!!q.av:qf.o==="novas"?!s:qf.o==="erros"?s==="at":qf.o==="fracos"?fr.indexOf(q.t)>=0||(q.it||[]).some(function(x){return fr.indexOf(x[2])>=0;}):true;});
      ids=mistura(sorteia(ids,function(k,a){return QB[k].a===a;}));menos(ids);if(!ids.length)return avisa("Nenhuma questão com esses filtros.");
      ids.sort(function(a,b){return (a.charAt(0)==="a")-(b.charAt(0)==="a");});
      abre("sr",{ids:ids,modo:qf.v==="treino"?"t":"p",lim:qf.v==="treino"?0:tempoDe(ids),tit:qf.s.length===1?AS[qf.s[0]].n:"Questões rápidas"});});};
};
function treino(l){ROTA="#/questoes";var n=0,c=0;main('<div id="ses"></div>');sessao($("#ses"),l.map(function(k){return {q:k};}),function(r){return {t:r.c===r.n?"Tudo certo de primeira":"Treino concluído",p:pl(r.c,"acerto","acertos")+" de primeira em "+pl(r.n,"questão","questões")+".",h:"#/questoes",b:"Nova rodada"};},"#/questoes");}
function simulado(l){var resp={},fim=Date.now()+l.length*120000,els=[],pronto=false;
  main(topo("Simulado",pl(l.length,"questão","questões"))+'<div class="fixa lin entre"><span class="tempo" id="tm"></span><button class="btn mini pri" id="fecha">Entregar</button></div><div id="res"></div><div id="qs"></div>');
  l.forEach(function(k,i){var el=questao(k,i+1,false,function(r){resp[k]=r;});els.push([k,el]);$("#qs").appendChild(el);});scrollTo(0,0);
  function fecha(){if(pronto)return;pronto=true;clearInterval(id);var a=0,e=0,b=0;els.forEach(function(x){var ok=x[1].corrige(resp[x[0]]==null?null:resp[x[0]]);if(ok==null)b++;else if(ok)a++;else e++;});
    $("#fecha").disabled=true;$("#res").innerHTML='<div class="cx" style="margin-bottom:20px"><p class="k">Acertos</p><p class="placar">'+a+' <span class="m" style="font-size:1.2rem">de '+l.length+'</span></p><p>'+pl(a,"acerto","acertos")+', '+pl(e,"erro","erros")+' e '+b+' em branco. A correção está em cada questão.</p><p><button class="btn" data-a="volta">Nova rodada</button></p></div>';scrollTo(0,0);lado();}
  var tic=function(){var r=(fim-Date.now())/1000;if(r<=0){fecha();avisa("O tempo acabou.");}else $("#tm").textContent=relogio(r);},id=setInterval(tic,500);tic();$("#fecha").onclick=fecha;solta=function(){clearInterval(id);};}

/* --- itens de prova --- */
var GUARDA=45, cd={m:"",o:"todas"};
/* as provas mais novas só entram no estudo por assunto depois de feitas inteiras */
function guardada(p){return p.ex>=GUARDA&&!fez(p.id);}
function serve(p){return (guardada(p)?"Uma peça e quatro questões":"Peça: "+p.peca.toLowerCase())+". São 5 horas, com correção pelo espelho da FGV.";}
function itensDe(f){var o=[];PROVAS.forEach(function(p){if(guardada(p))return;p.itens.forEach(function(i){var k=p.id+"#"+i.n,c=S.ct[k];if(i.nula||(f.t&&i.t!==f.t)||(f.m&&TP[i.t].m!==f.m)||(f.o==="novas"&&c)||(f.o==="erros"&&!(c&&c.r!=="A")))return;o.push({p:p,i:i,k:k});});});return o;}
function errosCT(){return Object.keys(S.ct).filter(function(k){return IT[k]&&!IT[k].i.nula&&S.ct[k].r!=="A";});}
function nomeItem(n){return n.charAt(0)==="P"?"Peça, item "+n.slice(1):"Questão "+n.charAt(0)+", letra "+n.charAt(1);}
var RES=[["A","Acertei"],["P","Em parte"],["E","Errei"]];
var MOT=[["mat","Não sabia a matéria"],["tese","Não percebi a tese no caso"],["art","Faltou ou errei o artigo"],["esc","Escrevi mal ou faltou tempo"]];
function marcaItem(k,r){var o=S.ct[k]||{},x={r:r,u:hoje()};if(r!=="A"&&o.mot)x.mot=o.mot;S.ct[k]=x;ganha("p:"+k,r==="A"?PT.prova:PT.provaE);somaHoje("q");salva();}
/* linha de correção. c={r,mot} ou nada */
function linhaItem(k,rot,pts,q,r,c,av,tp){c=c||{};
  return '<div class="esp'+(c.r?" e"+c.r:"")+'" data-k="'+k+'"><p class="esp-k"><b>'+rot+'</b><span class="tag">'+n2(pts)+'</span>'+(tp?'<a class="p" href="#/t/'+tp+'">'+TP[tp].t+'</a>':"")+'</p>'+(q?'<p class="esp-q">'+q+'</p>':"")+'<p class="esp-r">'+r+'</p>'+(av?'<p class="esp-a"><b>Hoje mudou.</b> '+av+'</p>':"")+
  '<div class="chips" role="group" aria-label="Como foi">'+RES.map(function(x){return '<button class="chip r'+x[0]+'" data-r="'+x[0]+'" aria-pressed="'+(c.r===x[0])+'">'+x[1]+'</button>';}).join("")+'</div>'+
  (c.r&&c.r!=="A"?'<div class="mots"><span class="m p">O que pesou aqui?</span><div class="chips" role="group" aria-label="Motivo">'+MOT.map(function(x){return '<button class="chip mini" data-m="'+x[0]+'" aria-pressed="'+(c.mot===x[0])+'">'+x[1]+'</button>';}).join("")+'</div></div>':"")+'</div>';}
/* limpo=true esconde a resposta anterior, para refazer */
function pintaItens(el,l,limpo,mostraT){
  var ab={};l.forEach(function(x){if(!limpo&&S.ct[x.k])ab[x.k]=1;});var visto={};
  function linha(x){var c=limpo&&!visto[x.k]?null:S.ct[x.k];
    if(ab[x.k])return linhaItem(x.k,nomeItem(x.i.n),x.i.pts,x.i.q,x.i.r,c,x.i.aviso,mostraT?x.i.t:"");
    return '<div class="esp" data-k="'+x.k+'"><p class="esp-k"><b>'+nomeItem(x.i.n)+'</b><span class="tag">'+n2(x.i.pts)+'</span>'+(mostraT?'<a class="p" href="#/t/'+x.i.t+'">'+TP[x.i.t].t+'</a>':"")+'</p><p class="esp-q">'+x.i.q+'</p><button class="btn mini" data-abre>Ver a resposta do padrão</button></div>';}
  function tudo(){var h="",p=null;l.forEach(function(x){if(x.p!==p){if(p)h+="</section>";p=x.p;h+='<section class="qg"><div class="lin entre"><h3>'+p.nome+'</h3><a class="btn mini lim" target="_blank" rel="noopener" href="'+p.pdf+'">Abrir a prova (PDF)</a></div>';}h+=linha(x);});el.innerHTML=L(h+(p?"</section>":""));}
  tudo();
  el.onclick=function(e){var b=e.target.closest("button");if(!b)return;var q=b.closest(".esp"),k=q&&q.dataset.k,x=l.filter(function(z){return z.k===k;})[0];if(!x)return;
    if(b.hasAttribute("data-abre"))ab[k]=1;else if(b.dataset.r){visto[k]=1;marcaItem(k,b.dataset.r);lado();}else if(b.dataset.m){S.ct[k].mot=S.ct[k].mot===b.dataset.m?"":b.dataset.m;salva();}
    var d=document.createElement("div");d.innerHTML=L(linha(x));q.replaceWith(d.firstChild);var n=$('.esp[data-k="'+k+'"] '+(b.dataset.m?'[data-m="'+b.dataset.m+'"]':b.dataset.r?'[data-r="'+b.dataset.r+'"]':"[data-r]"),el);if(n)n.focus({preventScroll:true});};
}
R.caderno=function(t){
  t=TP[t]?t:"";var l=itensDe({m:t?"":cd.m,t:t,o:cd.o}),er=errosCT().length,lista=t||cd.m||cd.o==="erros",gd=PROVAS.filter(guardada).length;
  var op=function(v,x){return x.map(function(o){return '<option value="'+o[0]+'"'+(String(o[0])===String(v)?" selected":"")+'>'+o[1]+'</option>';}).join("");};
  main(topo("Praticar",t?TP[t].t:"Itens de prova por assunto",(t?"Itens reais deste assunto.":"Os itens das provas do 30º ao 47º, separados por assunto.")+" O problema aparece em uma linha, e o caso completo está no PDF. Responda no papel, veja o padrão e marque como foi.")+
  '<form class="cx" id="cd"><div class="g g3">'+(t?"":'<label class="f">Bloco<select name="m">'+op(cd.m,[["","Todos, por assunto"]].concat(materias().filter(pesoM).map(function(m){return [m,MATERIAS[m].n];})))+'</select></label>')+'<label class="f">Quais<select name="o">'+op(cd.o,[["todas","Todos"],["novas","Ainda não respondidos"],["erros","Que errei ("+er+")"]])+'</select></label></div></form>'+
  (t?'<p class="lin" style="margin-top:18px"><a class="btn pri" href="#/t/'+t+'">Revisar o tópico antes</a><a class="btn lim" href="#/caderno">Todos os assuntos</a></p>':"")+
  '<p class="m p" style="margin:18px 0">'+pl(l.length,"item","itens")+' com esses filtros.'+(gd?" As provas mais novas ficam fora até você fazer cada uma inteira, para não estragar o simulado.":"")+'</p><div id="qp"></div>');
  if(lista)pintaItens($("#qp"),l,cd.o==="erros",!t);
  else{var c={},d={};l.forEach(function(x){c[x.i.t]=(c[x.i.t]||0)+1;if(S.ct[x.k])d[x.i.t]=(d[x.i.t]||0)+1;});
    $("#qp").innerHTML=L(porPeso(materias()).map(function(m){var ts=TOPICOS.filter(function(z){return z.m===m&&c[z.id];}).sort(function(a,b){return c[b.id]-c[a.id];});return ts.length?'<section class="blq"><h2>'+MATERIAS[m].n+'</h2><ul class="lista">'+ts.map(function(z){return '<li '+mc(z.m)+'><a class="pt" href="#/caderno/'+z.id+'">'+z.t+'</a><span class="lin"><span class="m p">'+(d[z.id]||0)+' de '+c[z.id]+' feitos</span></span></li>';}).join("")+'</ul></section>':"";}).join(""));}
  $("#cd").onchange=function(e){var k=e.target.name;cd[k]=e.target.value;refaz();var s=$('#cd [name="'+k+'"]');if(s)s.focus({preventScroll:true});};
};

/* --- provas --- */
R.provas=function(){
  main(topo("Praticar","Provas da OAB em Penal","As 18 últimas provas da 2ª fase, com o enunciado da FGV em PDF. Escreva à mão, com tempo, e corrija aqui pelo espelho, item por item. No fim, o site mostra o que mais pesou na sua nota.")+
  '<div class="g g2">'+PROVAS.map(function(p){var h=S.hist.filter(function(x){return x.p===p.id;}),u=h[h.length-1],a=S.pv[p.id];
    return '<a class="cx pv" style="--c:'+cor(TP[p.topico].m)+'" href="#/prova/'+p.id+'"><span class="ano">'+p.ex+'º</span><h3>'+(p.ex>=GUARDA&&!u?"Peça escondida":p.peca)+'</h3><p style="margin-top:8px">'+p.nome+(p.ex===47?". Use como diagnóstico.":p.ex>=GUARDA?". Guarde para o simulado.":".")+'</p><p class="lin"><span class="tag">peça e 4 questões</span>'+(u?'<span class="tag '+(u.n>=6?"ok":"at")+'">última nota '+n2(+u.n)+'</span>':a&&(a.f||a.s)?'<span class="tag at">em andamento</span>':"")+'</p></a>';}).join("")+'</div>'+
  (S.hist.length?'<h2>Histórico</h2><div class="rol"><table><tr><th>Data</th><th>Prova</th><th class="num">Peça</th><th class="num">Questões</th><th class="num">Nota</th><th class="num">Tempo</th></tr>'+S.hist.slice().reverse().map(function(h){return '<tr><td>'+esc(br(h.d))+'</td><td>'+(PV[h.p]?PV[h.p].nome:esc(h.p))+'</td><td class="num">'+n2(+h.a)+'</td><td class="num">'+n2(+h.e)+'</td><td class="num"><b>'+n2(+h.n)+'</b></td><td class="num">'+relogio(+h.s)+'</td></tr>';}).join("")+'</table></div>':""));
};
function corrigeProva(p,r){var a=0,e=0;p.itens.forEach(function(i){var v=i.nula?i.pts:i.pts*(VAL[r[i.n]]||0);if(i.n.charAt(0)==="P")a+=v;else e+=v;});a=Math.round(a*100)/100;e=Math.round(e*100)/100;return {a:a,e:e,n:Math.round((a+e)*100)/100};}
/* a: r respostas, m motivos, s segundos, f terminou de escrever, ok corrigida */
R.prova=function(id){
  var p=PV[id];if(!p)return R.provas();
  var a=S.pv[id];if(!a||typeof a.r!=="object"||Array.isArray(a.r))a=S.pv[id]={r:{},m:{},s:0,ok:false};a.m=a.m||{};
  var ini=0,HR=5*3600,tempo=function(){return a.s+(ini?(Date.now()-ini)/1000:0);},validos=p.itens.filter(function(i){return !i.nula;}),mostra=a.f||a.ok;
  main('<header class="topo"><p class="k"><a href="#/provas">Provas da OAB</a></p><h1>'+p.nome+'</h1><p>'+(mostra?"Peça: "+p.peca.toLowerCase()+". Prazo: "+p.prazo+".":"Uma peça e quatro questões, em 5 horas. O espelho fica escondido até você terminar.")+'</p></header><p class="lin"><a class="btn pri" target="_blank" rel="noopener" href="'+p.pdf+'">Abrir a prova (PDF)</a>'+(mostra?'<a class="btn lim" target="_blank" rel="noopener" href="'+p.fonte+'">Padrão completo da FGV</a>':"")+'</p>'+
  '<div id="res"></div><div class="fixa lin entre"><span class="lin"><span class="tempo" id="tm"></span><span class="m p" id="qt"></span></span><span class="lin">'+(a.ok?'<button class="btn mini" id="zera">Refazer</button>':a.f?'<button class="btn mini pri" id="corr">Ver o resultado</button>':'<button class="btn mini" id="anda">'+(a.s?"Continuar":"Iniciar tempo")+'</button><button class="btn mini pri" id="fim">Terminei, corrigir</button>')+'</span></div><div id="esp"></div>');
  var pinta=function(){var c=corrigeProva(p,a.r),n=validos.filter(function(i){return a.r[i.n];}).length;$("#tm").textContent=mostra?n2(c.n)+" de 10":relogio(tempo())+" de 5:00:00";$("#qt").textContent=mostra?n+" de "+validos.length+" itens corrigidos"+(a.s?", feita em "+relogio(a.s):""):tempo()>HR?"Passou do tempo da prova":"";};
  var E=$("#esp");
  if(!mostra){E.innerHTML='<div class="cx"><h3>Como fazer</h3><ol><li>Abra a prova, separe o vade mecum e escreva à mão.</li><li>Inicie o tempo aqui. Você pode pausar e voltar outro dia.</li><li>Ao terminar, clique em <b>Terminei, corrigir</b>. O espelho aparece.</li><li>Marque cada item: acertei, em parte ou errei. Seja rigoroso: só vale o que está escrito.</li><li>Diga o que pesou em cada erro. O site usa isso para montar o seu plano.</li></ol><p class="m p">Já fez esta prova no Exame? Pode ir direto para a correção e usar o seu espelho oficial.</p></div>';}
  else{var desenha=function(){var g="",h="";p.itens.forEach(function(i){var x=i.n.charAt(0)==="P"?"Peça, 5,00 pontos":"Questão "+i.n.charAt(0)+", 1,25 ponto";if(x!==g){if(g)h+="</section>";g=x;h+='<section class="qg"><div class="lin entre"><h3>'+x+'</h3>'+(i.n==="P1"&&!a.ok?'<button class="btn mini lim" id="zero">Errei qual era a peça</button>':"")+'</div>';}
      h+=i.nula?'<div class="esp eA"><p class="esp-k"><b>'+nomeItem(i.n)+'</b><span class="tag">'+n2(i.pts)+'</span></p><p class="esp-r">Item anulado. Os pontos vão para todos.</p></div>':linhaItem(i.n,nomeItem(i.n),i.pts,i.q,i.r,{r:a.r[i.n],mot:a.m[i.n]},i.aviso,i.t);});E.innerHTML=L(h+"</section>");if(a.ok)$$(".chip",E).forEach(function(b){b.disabled=true;});};
    desenha();
    if(!a.ok)E.onclick=function(e){var b=e.target.closest("button");if(!b)return;
      if(b.id==="zero"){dois(b,"Peça errada zera. Confirmar?",function(){p.itens.forEach(function(i){if(i.n.charAt(0)==="P"){a.r[i.n]="E";a.m[i.n]="tese";}});salva();desenha();pinta();});return;}
      var q=b.closest(".esp"),n=q&&q.dataset.k;if(!n)return;if(b.dataset.r){a.r[n]=b.dataset.r;if(b.dataset.r==="A")delete a.m[n];}else if(b.dataset.m)a.m[n]=a.m[n]===b.dataset.m?"":b.dataset.m;else return;
      salva();var i=p.itens.filter(function(z){return z.n===n;})[0],d=document.createElement("div");d.innerHTML=L(linhaItem(n,nomeItem(n),i.pts,i.q,i.r,{r:a.r[n],mot:a.m[n]},i.aviso,i.t));q.replaceWith(d.firstChild);var f=$('.esp[data-k="'+n+'"] '+(b.dataset.m?'[data-m="'+b.dataset.m+'"]':'[data-r="'+b.dataset.r+'"]'),E);if(f)f.focus({preventScroll:true});pinta();};}
  pinta();
  var iv=setInterval(function(){if(ini)pinta();},1000),guarda=function(){a.s=tempo();if(ini)ini=Date.now();salva();},para=function(){a.s=tempo();ini=0;salva();};
  solta=function(){clearInterval(iv);if(ini)para();removeEventListener("pagehide",guarda);};addEventListener("pagehide",guarda);
  if(a.ok){resultado(p,a);$("#zera").onclick=function(){dois(this,"Apagar a correção e refazer?",function(){S.pv[id]={r:{},m:{},s:0,ok:false};salva();rota(true);scrollTo(0,0);});};return;}
  if(a.f){$("#corr").onclick=function(){var f=validos.filter(function(i){return !a.r[i.n];}),go=function(){f.forEach(function(i){a.r[i.n]="E";});a.ok=true;
      validos.forEach(function(i){var x={r:a.r[i.n],u:hoje()};if(a.m[i.n])x.mot=a.m[i.n];S.ct[id+"#"+i.n]=x;});var c=corrigeProva(p,a.r);ganha("s:"+id+":"+hoje(),PT.simulado);somaHoje("q");S.hist.push({p:id,d:hoje(),a:c.a,e:c.e,n:c.n,s:Math.round(a.s)});S.ult=id;salva();rota(true);scrollTo(0,0);if(c.n>=6)festa();};
      if(f.length===validos.length)return avisa("Marque pelo menos um item antes de ver o resultado.");if(f.length)dois(this,"Contar "+pl(f.length,"item vazio","itens vazios")+" como erro?",go);else go();};return;}
  $("#anda").onclick=function(){if(ini){para();this.textContent="Continuar";}else{ini=Date.now();this.textContent="Pausar";}pinta();};
  $("#fim").onclick=function(){dois(this,"Mostrar o espelho agora?",function(){if(ini)para();a.f=true;salva();rota(true);scrollTo(0,0);});};
};
function dois(b,t,f){if(b.dataset.cf){f();return;}var o=b.textContent;b.dataset.cf=1;b.textContent=t;setTimeout(function(){if(b.isConnected){b.textContent=o;delete b.dataset.cf;}},4000);}
/* ---------- diagnóstico: o que mais pesou e o que estudar ----------
   Junta itens de prova, casos inéditos, questões rápidas e cartões esquecidos.
   perdido: pontos que ficaram na mesa. impacto: taxa de perda vezes o que o assunto vale, em média, por prova. */
var CONS={mat:["Você não sabia a matéria","Releia o conteúdo, faça os cartões e só depois volte aos itens de prova."],tese:["Você sabia, mas não viu a tese no caso","Treine leitura: em cada caso, sublinhe data, idade, local e ato do juiz, e pergunte o que ajuda o cliente. Faça mais casos e menos teoria. O <a href=\"#/teses\">treino de teses</a> é para isso."],art:["Faltou o artigo ou a súmula","Treine o índice do vade mecum. Ache cada artigo em menos de 1 minuto e escreva-o ao fim de toda resposta."],esc:["Faltou tempo ou clareza","Use a fórmula: resposta direta, fato do caso e artigo. Escreva à mão com relógio, 25 minutos por questão."]};
function minus(s){return s.charAt(0).toLowerCase()+s.slice(1);}
function fontes(so){var o=[];
  if(/^s[mtr]$/.test(so)){S[so].ids.forEach(function(id){var q=QB[id],k=(S[so].k||{})[id]||{},m=(S[so].m||{})[id]||{};if(q&&q.it)q.it.forEach(function(x){if(k[x[0]])o.push({t:x[2],pts:x[1],v:VAL[k[x[0]]]||0,mot:m[x[0]],q:x[3],o:rot(q.k)+", letra "+x[0]});});});return o;}
  if(so){var a=S.pv[so]||{r:{},m:{}};PV[so].itens.forEach(function(i){if(!i.nula&&a.r[i.n])o.push({t:i.t,pts:i.pts,v:VAL[a.r[i.n]],mot:(a.m||{})[i.n],q:i.q,o:PV[so].ex+"º, "+minus(nomeItem(i.n))});});return o;}
  Object.keys(S.sb).forEach(function(k){var a=k.split("#"),c=S.sb[k];if(a[1]&&TP[c.t])o.push({t:c.t,pts:c.p,v:VAL[c.r]||0,mot:c.mot,q:c.q,o:rot(a[0])+", letra "+a[1]});});
  Object.keys(S.ct).forEach(function(k){var x=IT[k],c=S.ct[k];if(x&&!x.i.nula)o.push({t:x.i.t,pts:x.i.pts,v:VAL[c.r]||0,mot:c.mot,q:x.i.q,o:x.p.ex+"º, "+minus(nomeItem(x.i.n))});});
  Object.keys(S.disc).forEach(function(id){var d=DS[id],s=S.disc[id];if(d&&s.ok&&s.k)d.k.forEach(function(q,i){if(s.k[i])o.push({t:q[2],pts:q[1],v:VAL[s.k[i]]||0,mot:(s.m||{})[i],q:q[0],o:"caso "+d.t});});});return o;}
function diag(so){var M={},mot={},tot=0,per=0;
  var g=function(t){return M[t]=M[t]||{t:t,tt:0,per:0,n:0,rap:0,car:0,fec:0,tes:0,it:[]};};
  fontes(so).forEach(function(x){var m=g(x.t),p=x.pts*(1-x.v);m.tt+=x.pts;m.per+=p;m.n++;tot+=x.pts;per+=p;if(p){m.it.push(x);mot[x.mot||"?"]=(mot[x.mot||"?"]||0)+p;}});
  if(!so){Object.keys(S.q).forEach(function(k){var t=k.split("#")[0],r=S.q[k];if(TP[t]&&r.err)g(t).rap++;});
    Object.keys(S.fc).forEach(function(k){var t=k.split("#")[0];if(TP[t]&&S.fc[k].b<0)g(t).car++;});}
  if(!so)Object.keys(S.te.c||{}).forEach(function(k){var c=S.te.c[k];if(c.err&&TP[c.tp])g(c.tp).tes++;});
  if(!so)Object.keys(S.sb).forEach(function(k){var c=S.sb[k];if(c.ok===false&&TP[c.t])g(c.t).fec++;});
  else if(/^s[mtr]$/.test(so))S[so].ids.forEach(function(id){var q=QB[id],r=S[so].r[id];if(q&&!q.it&&q.c>=0&&r!=null&&r!==q.c)g(q.t).fec++;});
  var l=Object.keys(M).map(function(t){var m=M[t],x=.3*m.fec+.15*(m.rap+m.tes)+.05*m.car,e=m.per+x,b=m.tt+x;m.e=e;m.taxa=b?e/(b+.3):0;m.imp=m.taxa*Math.max(PESO[t]/PROVAS.length,.1);return m;}).filter(function(m){return m.e>0;});
  return {l:l.slice().sort(function(a,b){return b.imp-a.imp;}),p:l.filter(function(m){return m.per>0;}).sort(function(a,b){return b.per-a.per;}),tot:tot,per:per,mot:mot};}
function porque(m){var a=[];if(m.per)a.push("perdeu "+n2(m.per)+" de "+n2(m.tt)+" pontos");if(m.fec)a.push(pl(m.fec,"questão fechada errada","questões fechadas erradas"));if(m.rap)a.push(pl(m.rap,"questão rápida errada","questões rápidas erradas"));if(m.tes)a.push(pl(m.tes,"questão de tese errada","questões de tese erradas"));if(m.car)a.push(pl(m.car,"cartão esquecido","cartões esquecidos"));return a.join(", ");}
function motivoDe(m){var c={},b="";m.it.forEach(function(x){if(x.mot){c[x.mot]=(c[x.mot]||0)+x.pts*(1-x.v);if(!b||c[x.mot]>c[b])b=x.mot;}});return b;}
/* três assuntos, com o que fazer em cada um */
function plano(d,n){return '<ol class="plan">'+d.l.slice(0,n).map(function(m){var t=TP[m.t],mo=motivoDe(m),cs=DISCURSIVAS.filter(function(x){return !(S.disc[x.id]||{}).ok&&x.k.some(function(k){return k[2]===m.t;});})[0],it=itensDe({t:m.t}).length;
    return '<li class="cx" '+mc(t.m)+'><h3><a href="#/t/'+m.t+'">'+t.t+'</a></h3><p class="m p">Você '+porque(m).replace(/^(\d)/,"tem $1")+'. '+(PESO[m.t]?"O assunto "+caiu(m.t)+" e vale, em média, "+n2(PESO[m.t]/PROVAS.length)+" ponto por prova.":"O assunto não caiu do 30º ao 47º, mas está no programa.")+'</p>'+
    (m.it.length?'<ul class="falhas">'+m.it.slice().sort(function(a,b){return b.pts*(1-b.v)-a.pts*(1-a.v);}).slice(0,3).map(function(x){return '<li><span>'+(x.q.length>110?x.q.slice(0,x.q.lastIndexOf(" ",110))+"...":x.q)+'<small class="m">'+x.o+'</small></span><b>-'+n2(x.pts*(1-x.v))+'</b></li>';}).join("")+'</ul>':"")+
    (mo?'<p><b>'+CONS[mo][0]+'.</b> '+CONS[mo][1]+'</p>':"")+
    '<p class="lin"><a class="btn mini pri" href="#/t/'+m.t+'">'+(S.est[m.t]?"Reler":"Estudar")+'</a><a class="btn mini" href="#/licao/'+m.t+'">Cartões e questões</a>'+(it?'<a class="btn mini" href="#/caderno/'+m.t+'">Itens de prova</a>':"")+(cs?'<a class="btn mini" href="#/disc/'+cs.id+'">Caso: '+cs.t+'</a>':"")+'</p></li>';}).join("")+'</ol>';}
function pesou(d,n){var mx=d.p.length?d.p[0].per:1;return '<div class="cx">'+d.p.slice(0,n).map(function(m){return '<a class="hb" '+mc(TP[m.t].m)+' href="#/t/'+m.t+'" data-d="'+Math.round(100*m.per/d.per)+'% dos pontos que você perdeu"><span>'+TP[m.t].t+'</span><div><i style="width:'+100*m.per/mx+'%"></i></div><b>-'+n2(m.per)+'</b></a>';}).join("")+'</div>';}
function motivos(d){var ks=Object.keys(d.mot).filter(function(k){return k!=="?";}).sort(function(a,b){return d.mot[b]-d.mot[a];});if(!ks.length)return '<p class="m">Marque o motivo de cada erro na correção. Com isso, o site diz se o problema é matéria, leitura do caso, artigo ou escrita.</p>';
  return '<div class="g g2">'+ks.map(function(k,i){return '<div class="cx"><p class="grande2"><b>-'+n2(d.mot[k])+'</b> pontos</p><h3>'+CONS[k][0]+'</h3><p style="margin-top:8px">'+CONS[k][1]+'</p></div>';}).join("")+'</div>'+(d.mot["?"]?'<p class="m p" style="margin-top:12px">Outros '+n2(d.mot["?"])+' pontos perdidos estão sem motivo marcado.</p>':"");}
function resumoDiag(){var d=diag();if(!d.l.length)return "";return '<section class="cx"><h3>Onde melhorar</h3><ul class="lista">'+d.l.slice(0,3).map(function(m){return '<li '+mc(TP[m.t].m)+'><a class="pt" href="#/t/'+m.t+'">'+TP[m.t].t+'</a>'+(m.per?'<b>-'+n2(m.per)+'</b>':"")+'</li>';}).join("")+'</ul><p style="margin-top:10px"><a href="#/diag">Ver o plano completo</a></p></section>';}
R.diag=function(){var d=diag(),u=S.hist[S.hist.length-1],fortes=TOPICOS.filter(function(t){var x=dominio(t.id);return x.pf>=2&&x.g/x.tt>=.8&&!d.l.some(function(m){return m.t===t.id;});}).sort(function(a,b){return PESO[b.id]-PESO[a.id];}).slice(0,6);tom("#ff7096");
  if(!d.l.length)return main(topo("","Onde melhorar","O site compara o que você errou com o que mais vale ponto na prova e monta o seu plano.")+'<div class="cx chama">'+siri("estuda")+'<div><h3>'+(d.tot?"Nenhum ponto perdido até aqui":"Ainda não há o que analisar")+'</h3><p class="m">'+(d.tot?"Faça mais uma prova para achar o próximo ponto a melhorar.":"Corrija uma prova ou um caso inédito. A do 47º é a melhor para começar.")+'</p><p class="lin"><a class="btn pri" href="#/prova/p47">Fazer a prova do 47º</a><a class="btn lim" href="#/discursivas">Fazer um caso curto</a></p></div></div>');
  main(topo("","Onde melhorar","A ordem junta duas coisas: quanto você perde no assunto e quanto ele costuma valer na prova.")+
  '<div class="nums"><div><b>'+(u?n2(+u.n):"-")+'</b><span>'+(u?"na última prova. "+(u.n>=6?"Acima do mínimo de 6,00":"Faltaram "+n2(6-u.n)+" para 6,00"):"corrija uma prova inteira para ter nota")+'</span></div><div><b>'+(d.tot?Math.round(100*(d.tot-d.per)/d.tot)+"%":"-")+'</b><span>dos pontos em tudo que você já corrigiu</span></div><div><b>'+n2(d.per)+'</b><span>pontos perdidos, somando provas e casos</span></div></div>'+
  '<h2>Estude nesta ordem</h2>'+plano(d,3)+
  (d.p.length?'<h2>O que mais pesou</h2><p class="m p">Pontos perdidos por assunto, no seu resultado mais recente de cada item.</p>'+pesou(d,10)+'<h2>Por que você perdeu</h2>'+motivos(d):"")+
  (d.l.length>3?'<h2>Depois destes</h2>'+lista(d.l.slice(3,10).map(function(m){return m.t;}),function(i){var m=d.l.filter(function(x){return x.t===i;})[0];return '<span class="m p">'+porque(m)+'</span>';}):"")+
  (S.hist.length>1?'<h2>Sua evolução</h2>'+evolucao():"")+
  (fortes.length?'<h2>O que já está firme</h2><p class="m p">Dois itens de prova ou mais, sem ponto perdido. Só mantenha a revisão.</p>'+lista(fortes.map(function(t){return t.id;})):"")+
  '<p class="m p" style="margin-top:22px">Refez um item e acertou? Ele sai da conta. Com poucos itens corrigidos, a ordem ainda pode mudar bastante.</p>');};
function resultado(p,a){var c=corrigeProva(p,a.r),d=diag(p.id),h=S.hist.filter(function(x){return x.p===p.id;}),ant=h.length>1?h[h.length-2]:null,f=d.p.reduce(function(o,m){if(o.s<6-c.n){o.s+=m.per;o.n++;}return o;},{s:0,n:0});
  $("#res").innerHTML=L('<section class="cx" style="margin:22px 0"><p class="k">Resultado</p><p class="placar">'+n2(c.n)+' <span class="m" style="font-size:1.2rem">de 10</span></p><p>Peça '+n2(c.a)+' e questões '+n2(c.e)+'. '+(c.n>=6?"Com esta nota, você seria aprovado.":"Faltaram "+n2(6-c.n)+" para a aprovação."+(f.n?" Recuperar "+(f.n===1?"só o primeiro assunto":"os "+f.n+" primeiros assuntos")+" da lista abaixo já bastaria.":""))+(ant?" Na vez anterior, você fez "+n2(+ant.n)+".":"")+'</p>'+
  '<div class="rol"><table><tr><th>Parte</th><th class="num">Você fez</th><th class="num">Valia</th></tr><tr><td>Peça</td><td class="num">'+n2(c.a)+'</td><td class="num">5,00</td></tr>'+[1,2,3,4].map(function(q){var s=0;p.itens.forEach(function(i){if(i.n.charAt(0)===String(q))s+=i.nula?i.pts:i.pts*(VAL[a.r[i.n]]||0);});return '<tr><td>Questão '+q+'</td><td class="num">'+n2(s)+'</td><td class="num">1,25</td></tr>';}).join("")+'</table></div></section>'+
  (d.p.length?'<h2>O que mais pesou nesta prova</h2>'+pesou(d,8)+'<h2>Por que você perdeu</h2>'+motivos(d)+'<h2>O que estudar agora</h2>'+plano(d,3)+'<p class="cen"><a class="btn pri" href="#/diag">Ver o plano com todas as provas</a></p>':'<p>Você fez todos os pontos desta prova.</p>')+'<h2>Correção item por item</h2>');}

/* --- revisões --- */
R.revisoes=function(){
  var v=vencidos(),c=cartoes(),fut=Object.keys(S.est).filter(function(i){return TP[i]&&S.est[i].p>hoje();}).sort(function(a,b){return S.est[a].p<S.est[b].p?-1:1;});
  main(topo("Treinar","Revisões","O tópico estudado volta em 1, 7, 15 e 30 dias. O cartão que você acerta volta cada vez mais tarde. O que você erra recomeça.")+
  '<h2 style="margin-top:0">Cartões de hoje</h2><div id="fc"></div><h2>Tópicos de hoje</h2>'+(v.length?'<p class="m p">Tente lembrar o conteúdo antes de abrir. Depois confira o resumo e refaça as questões.</p>'+lista(v,function(i){return '<span class="m p">desde '+br(S.est[i].p)+'</span><a class="p" href="#/caderno/'+i+'" >Questões de prova</a><button class="btn mini" data-a="revi" data-i="'+i+'">Revisei</button>';}):'<p class="m">'+(fut.length?"Nenhum tópico para hoje.":"Nenhum tópico estudado ainda. Comece pelas <a href=\"#/materias\">matérias</a>.")+'</p>')+
  (fut.length?'<h2>Próximas</h2>'+lista(fut.slice(0,12),function(i){return '<span class="m p">'+br(S.est[i].p)+'</span>';}):""));
  $("#fc").innerHTML=L(c.length?'<div class="cx chama">'+siri("estuda")+'<div><h3>'+pl(c.length,"cartão","cartões")+' para hoje</h3><p class="m">Cada um que você lembra vale '+PT.cartao+' pontos.</p><button class="btn pri" id="vai">Começar</button></div></div>':'<div class="cx chama">'+siri()+'<div><h3>Nenhum cartão para hoje</h3><p class="m">Os cartões de um tópico entram aqui quando você marca o tópico como estudado.</p></div></div>');
  if(c.length)$("#vai").onclick=function(){main('<div id="ses"></div>');sessao($("#ses"),mistura(c).slice(0,20).map(function(x){return {f:x.k,t:x.t,x:x.f};}),function(r){return {t:"Cartões revisados",p:"Você lembrou "+r.c+" de "+r.n+" de primeira.",h:"#/revisoes",b:"Voltar às revisões"};},"#/revisoes");};
};

/* --- banco de questões reais ---
   dados/banco.js é grande e só carrega aqui. Código da questão: "f41.58" fechada, "a24.3" aberta.
   S.sb guarda o último resultado: "41.58" {ok,t,u} para a fechada e "24.3#A" {r,mot,t,p,q,u} para o item da aberta.
   Itens abertos do 30º em diante vão para S.ct, os mesmos das provas inteiras, para não contar em dobro.
   Sessões abertas: S.sm (simuladão), S.st (com tudo) e S.sr (questões rápidas):
   ids, modo "p" prova|"t" treino, lim limite em segundos, s gastos, r alternativa, x texto, k e m correção, v vistas no treino, f entregue, i atual. */
var AS={}, QB={}, ESP=[];
ASSUNTOS.forEach(function(g){g.t.forEach(function(t){t.s.forEach(function(s){AS[s[0]]={id:s[0],n:s[1],t:s[2],g:g.id,tp:t.n};});});});
function indexa(){if(QB.ok)return;QB.ok=1;
  BANCO.F.forEach(function(x){QB["f"+x[0]]={id:"f"+x[0],k:x[0],a:x[1],q:x[2],alt:x[3],c:x[4],e:x[5],t:x[7]||AS[x[1]].t};
    var q=QB["f"+x[0]],m=COMENTA.F[x[0]];if(m){q.m=m;q.av=m.n||"";if(m.h!=null){q.era=q.c;q.c=m.h;var v=S.sb[x[0]];if(v&&!v.h)delete S.sb[x[0]];}}});
  BANCO.A.forEach(function(x){QB["a"+x[0]]={id:"a"+x[0],k:x[0],a:x[1],q:x[2],it:x[3],av:COMENTA.A[x[0]]||x[4],t:AS[x[1]].t};});
  /* resultados do simulado por assunto, que existiu antes */
  Object.keys(S.si).forEach(function(k){var a=k.split("#"),o=SIM_ANTIGO[a[0]],v=S.si[k];if(!o)return;
    if(!a[1]){if(!S.sb[o[0]])S.sb[o[0]]={ok:v.ok,t:QB["f"+o[0]].t,u:v.u};}
    else if(QB["a"+o[1]]&&!S.sb[o[1]+"#"+a[1]])gravaItem(QB["a"+o[1]],a[1],v.r,v.mot,v.u);});
  if(Object.keys(S.si).length){S.si={};salva();}}
function comBanco(fn){if(window.BANCO&&window.COMENTA){indexa();return fn();}
  ESP.push(fn);if(ESP.length>1)return;
  baixa(["dados/banco.js","dados/comentarios.js"],function(){indexa();var l=ESP;ESP=[];l.forEach(function(f){f();});},
    function(){ESP=[];var c=$("#carrega");if(c)c.textContent="Não deu para carregar as questões. Confira a internet e recarregue a página.";});}
/* abre a tela só se a pessoa ainda estiver no mesmo endereço quando o banco chegar */
function telaBanco(t,fn){if(!window.COMENTA)main(topo("Praticar",t)+'<p class="m" id="carrega" role="status">Carregando as questões.</p>');var r=ROTA;comBanco(function(){if(ROTA===r)fn();});}
function ined(k){return k.indexOf("inedita")===0;}
function nomeEx(k){if(ined(k))return "Questão inédita";var e=k.slice(0,k.lastIndexOf(".")),n=parseInt(e,10);return e.indexOf("2010")===0?"Exame de Ordem "+e:n+"º Exame de Ordem"+(/a$/.test(e)?", reaplicação":"");}
function rot(k){return nomeEx(k)+(ined(k)?"":", questão "+k.split(".").pop());}
function fonte(q){return ined(q.k)?"questão inédita, escrita para este site no padrão da FGV. Não caiu em prova":nomeEx(q.k)+" (OAB/"+(q.k.indexOf("2010.1.")===0?"Cespe":"FGV")+"), "+(q.it?"2ª fase":"1ª fase")+", questão "+q.k.slice(q.k.lastIndexOf(".")+1);}
function itemDe(q,l){return q.it.filter(function(x){return x[0]===l;})[0];}
function chaveItem(q,l){var k="p"+q.k.replace(".","#")+l;return IT[k]?{o:S.ct,k:k}:{o:S.sb,k:q.k+"#"+l};}
function gravaItem(q,l,r,mot,u){var c=chaveItem(q,l),x=itemDe(q,l),v={r:r,u:u||hoje()};if(!x)return;if(c.o===S.sb){v.t=x[2];v.p=x[1];v.q=x[3];}if(mot)v.mot=mot;c.o[c.k]=v;}
/* h marca que a resposta foi conferida pela lei de hoje. Questão sem resposta hoje (c -1) não conta */
function gravaFechada(q,r){if(q.c<0)return;var ok=r===q.c;S.sb[q.k]={ok:ok,t:q.t,u:hoje()};if(q.era!=null)S.sb[q.k].h=1;ganha("sb:"+q.k,ok?PT.certa:PT.errada);somaHoje("q");}
function letra(i){return i<0?"nenhuma":"ABCD"[i];}
/* correção de uma fechada: serve no treino e no fim do simuladão */
function correcao(q,r){var m=q.m,h=function(t){return '<h4>'+t+'</h4>';},L4=function(i){return "letra "+"ABCD"[i];};
  var x='<div class="exp com" role="status"><p class="com-r '+(q.c<0||r==null?"":r===q.c?"sim":"nao")+'">'+(q.c<0?"Esta questão não tem mais resposta certa.":r==null?"Em branco.":r===q.c?"Você acertou!":"Você errou.")+'</p>'+
    '<p>'+(q.c<0?"Gabarito da época: "+L4(q.era):"Gabarito"+(q.era!=null?" de hoje":"")+": <b>"+L4(q.c)+"</b>"+(q.era!=null?". Na época da prova, era a "+L4(q.era):""))+'.<br>Assunto: '+AS[q.a].n+'.</p>';
  if(!m)return x+'<p>'+q.e+'</p></div>';
  if(q.era!=null)x+='<div class="esp-a"><b>O que mudou.</b> '+m.n+'</div>';
  x+=h(q.c<0?"Por que nenhuma serve hoje":r===q.c?"Por que você acertou":"Por que a "+L4(q.c)+" está certa")+'<p>'+m.c+'</p>'+
    h(q.c<0?"Uma a uma":"Por que as outras não servem")+'<ul class="com-a">'+m.a.map(function(t,i){return t?'<li'+(i===r?' class="sua"':"")+'><b>'+"ABCD"[i]+'</b><span>'+t+(i===r?' <em>(sua resposta)</em>':"")+'</span></li>':"";}).join("")+'</ul>'+
    h("Fundamentação legal")+'<p>'+m.f.charAt(0).toUpperCase()+m.f.slice(1)+'.</p>'+(m.l||[]).map(function(k){var t=LEIS[k];return t?'<details class="lei"><summary>Ler '+t[0]+'</summary>'+t[1]+'<p class="m">Texto do site do Planalto, consultado em 30/12/2026.</p></details>':"";}).join("");
  if(q.era==null&&m.n)x+='<div class="esp-a"><b>Atenção à lei de hoje.</b> '+m.n+'</div>';
  return x+(m.d?h("Dica de prova")+'<p>'+m.d+'</p>':"")+'<p><a href="#/t/'+q.t+'">Estudar '+TP[q.t].t+'</a></p></div>';}
/* "" ainda não feita, "ok" certa, "at" com erro */
function situ(q){if(!q.it){var f=S.sb[q.k];return f?f.ok?"ok":"at":"";}
  var g=0,n=0;q.it.forEach(function(x){var c=chaveItem(q,x[0]),v=c.o[c.k];if(v){n++;g+=x[1]*(VAL[v.r]||0);}});return n?g>=.75?"ok":"at":"";}
function tempoDe(ids){return ids.reduce(function(s,i){return s+(i.charAt(0)==="a"?1500:225);},0);}
function horas(s){var h=Math.floor(s/3600),m=Math.round(s%3600/60);return h?h+" h"+(m?" "+m+" min":""):m+" min";}
function viva(n){return (S[n].ids||[]).length?S[n]:null;}
function abre(slot,o){S[slot]={ids:o.ids,modo:o.modo,lim:o.lim||0,n:o.n||"",tit:o.tit,r:{},x:{},k:{},m:{},v:{},s:0,f:0,i:0};salva();rota();}
var PROVA_H=5*3600;

/* --- simuladões --- */
function idsSim(n){var s=n==="tudo"?[[],[]]:SIMULADOES[n-1];if(n==="tudo")SIMULADOES.forEach(function(x){s[0]=s[0].concat(x[0]);s[1]=s[1].concat(x[1]);});
  return s[0].map(function(k){return "f"+k;}).concat(s[1].map(function(k){return "a"+k;}));}
R.simulado=function(){ir("#/simulados");};
R.simulados=function(n){
  var tudo=n==="tudo",ok=tudo||(/^\d+$/.test(n||"")&&SIMULADOES[n-1]);if(!ok)return listaSim();
  var slot=tudo?"st":"sm",tit=tudo?"Simuladão com tudo":"Simuladão "+n,m=viva(slot);
  if(m&&String(m.n)===n)return telaBanco(tit,function(){faz(slot,"#/simulados","Simuladões");});
  var ids=idsSim(n),f=ids.filter(function(i){return i.charAt(0)==="f";}).length,lim=tudo?tempoDe(ids):PROVA_H,g=S.sg[n];
  main(topo('<a href="#/simulados">Simuladões</a>',tit,tudo?"Todas as questões do banco em uma sessão só. Não é para fazer de uma vez: pare quando quiser e continue depois.":"Questões reais de provas anteriores, com todos os assuntos misturados e o tempo da prova.")+
  '<div class="nums"><div><b>'+f+'</b><span>fechadas, da 1ª fase</span></div><div><b>'+(ids.length-f)+'</b><span>abertas, da 2ª fase</span></div><div><b>'+horas(lim)+'</b><span>de tempo</span></div></div>'+
  '<section class="cx"><h3>Como funciona</h3><ul><li>Cada questão começa dizendo de qual prova saiu.</li><li>O tempo corre enquanto esta página está aberta. Se você sair, ele para e as respostas ficam guardadas.</li><li>Quando o tempo acaba, o simuladão é entregue sozinho.</li><li>O gabarito aparece só no final, com o que mais pesou e o que estudar.</li><li>Pode usar o vade mecum. As abertas podem ser feitas no papel.</li></ul>'+(g?'<p class="m p">Na última vez, em '+br(g.u)+": "+placarSim(g)+'.</p>':"")+
  '<p style="margin-top:18px"><button class="btn pri" id="svai">Começar</button></p></section>');
  $("#svai").onclick=function(){var b=this,vai=function(){abre(slot,{ids:ids,modo:"p",lim:lim,n:n,tit:tit});};if(m&&!m.f)dois(b,"Descartar o "+m.tit+" em andamento?",vai);else vai();};
};
function placarSim(g){return g.c+" de "+g.n+" fechadas"+(g.t?" e "+n2(g.g)+" de "+n2(g.t)+" pontos nas abertas":"");}
function totBanco(){return SIMULADOES.reduce(function(a,s){return [a[0]+s[0].length,a[1]+s[1].length];},[0,0]);}
function listaSim(){
  var tot=totBanco();
  var cartao=function(n,t,p){var a=viva(n==="tudo"?"st":"sm"),on=a&&String(a.n)===String(n)&&!a.f,g=S.sg[n];
    return '<a class="cx pv" style="--c:'+(n==="tudo"?"#ffd43b":"#58c4f6")+'" href="#/simulados/'+n+'"><span class="ano">'+(n==="tudo"?tot[0]+tot[1]:n)+'</span><h3>'+t+'</h3><p class="m p">'+p+'</p>'+(on?'<span class="tag at">Em andamento, '+Math.round(100*a.s/a.lim)+'% do tempo</span>':g?'<span class="tag ok">'+placarSim(g)+'</span>':'<span class="tag">Ainda não feito</span>')+'</a>';};
  main(topo("Praticar","Simuladões",tot[0]+" questões fechadas e "+tot[1]+" abertas, todas tiradas de provas anteriores da OAB em Penal e Processo Penal. Nenhuma se repete entre os simuladões numerados.")+
  '<div class="g g3">'+SIMULADOES.map(function(s,i){return cartao(i+1,"Simuladão "+(i+1),s[0].length+" fechadas e "+s[1].length+" abertas, 5 horas");}).join("")+'</div>'+
  '<h2>Tudo de uma vez</h2><div class="g g3">'+cartao("tudo","Simuladão com tudo",(tot[0]+tot[1])+" questões, para fazer aos poucos")+'</div>'+
  '<h2>De onde vêm as questões</h2><ul class="m" style="max-width:70ch"><li>Fechadas: 1ª fase, de 2010 ao 46º Exame. Faltam o 28º, o 42º, o 43º, o 45º e o 47º, porque não achei o texto com o gabarito.</li><li>Abertas: 2ª fase de Penal, do 7º ao 44º Exame, e uma de 2010 da banca Cespe. As do 45º ao 47º ficam só nas <a href="#/provas">provas inteiras</a>.</li><li>Não achei questão de reabilitação em nenhuma prova. Há três inéditas, no padrão da FGV, nas <a href="#/questoes">questões rápidas</a>.</li><li>O gabarito segue a lei de hoje. Quando ele difere do da prova, a correção mostra os dois e explica a mudança. O 9º e o 18º perderam uma questão cada, porque nenhuma alternativa serve mais.</li></ul>');
}

/* --- sessão de questões reais: prova ou treino --- */
function faz(slot,volta,nomeV){
  var m=S[slot],ids=m.ids.filter(function(i){return QB[i];}),n=ids.length,treinaM=m.modo==="t";
  if(!n){S[slot]={};salva();return rota();}
  ["r","x","k","m","v"].forEach(function(k){m[k]=m[k]||{};});m.ids=ids;m.i=Math.min(m.i||0,n-1);
  var ini=m.f?0:Date.now(),tm=0,temF=ids.some(function(i){return !QB[i].it;}),temA=ids.some(function(i){return QB[i].it;}),fim=false;
  function tempo(){return m.s+(ini?(Date.now()-ini)/1000:0);}
  function guarda(){m.s=tempo();if(ini)ini=Date.now();salva();}
  function falta(id){var q=QB[id];return !!q.it&&q.it.some(function(x){return !(m.k[id]||{})[x[0]];});}
  function respondeu(id){return QB[id].it?!!(m.x[id]||"").trim()||!!m.v[id]:m.r[id]!=null;}
  function visto(id){return !!(m.f||m.v[id]);}
  main(topo('<a href="'+volta+'">'+nomeV+'</a>',m.f?"Correção: "+m.tit:m.tit,m.f?(temA?"As fechadas já estão corrigidas. Nas abertas, compare o que você escreveu com o padrão e marque cada letra com rigor.":"Veja o gabarito, o que mais pesou e a correção de cada questão."):treinaM?"A correção aparece assim que você responde.":"Responda sem consultar o site. O vade mecum pode.")+
  '<div class="fixa lin entre"><span class="tempo" id="tm" role="timer"></span><span class="lin">'+(m.f?'<a class="btn mini" href="#gab" data-ir="gab">Gabarito</a>':"")+'<button class="btn mini lim" id="ssai">'+(m.f?"Fechar correção":"Descartar")+'</button>'+(m.f?"":'<button class="btn mini pri" id="sfim">'+(treinaM?"Encerrar":"Entregar")+'</button>')+'</span></div>'+
  '<div id="sres"></div><div id="gab"></div>'+(m.f?'<h2 id="corr">Correção questão por questão</h2>':"")+(n>60?'<details class="fc cx simd"><summary id="snr"></summary><nav class="simn" id="sn" aria-label="Questões"></nav></details>':'<nav class="simn" id="sn" aria-label="Questões"></nav>')+'<div id="sq"></div>');
  function nav(){var c=0;$("#sn").innerHTML=ids.map(function(id,i){var q=QB[id],s=visto(id)?q.it?falta(id)?"":"ok":m.r[id]==null||q.c<0?"":m.r[id]===q.c?"ok":"no":respondeu(id)?"fe":"";if(respondeu(id))c++;
      return '<button data-i="'+i+'" class="'+(s&&"n-"+s)+'"'+(i===m.i?' aria-current="true"':"")+' aria-label="Questão '+(i+1)+(s?{ok:visto(id)&&q.it?", corrigida":", certa",no:", errada",fe:", respondida"}[s]:"")+'">'+(i+1)+'</button>';}).join("");
    if($("#snr"))$("#snr").textContent="Todas as questões: "+c+" de "+n+" respondidas";}
  function tela(){var id=ids[m.i],q=QB[id],r=m.r[id],vi=visto(id),
    h='<section class="q"><p class="k">Questão '+(m.i+1)+' de '+n+(q.it?", aberta, vale 1,25":", fechada")+'</p><p class="fonte"><b>Fonte:</b> '+fonte(q)+'</p>'+(!vi&&(q.it?q.av:q.era!=null)?'<p class="esp-a">A lei mudou depois desta prova. '+(q.it?"O padrão é o da época, e a correção explica a mudança.":"Responda pela lei de hoje.")+'</p>':"")+'<p class="enun">'+esc(q.q)+'</p>';
    if(!q.it)h+='<div class="alts">'+q.alt.map(function(t,i){var c=vi?(i===q.c?" certa":i===r?" errada":""):"";return '<button class="alt'+c+'" data-r="'+i+'" aria-pressed="'+(r===i)+'"'+(vi?" disabled":"")+'><b>'+"ABCD"[i]+'</b><span>'+esc(t)+'</span></button>';}).join("")+'</div>'+
      (vi?correcao(q,r):"")+'</section>';
    else{h+=q.it.map(function(x){return '<p class="enun"><b>'+x[0]+')</b> '+esc(x[5])+' <span class="m">('+n2(x[1])+')</span></p>';}).join("")+
      '<label class="k" for="tx">Sua resposta</label><textarea id="tx" spellcheck="false" style="min-height:200px"'+(vi?" readonly":"")+'></textarea>'+(vi?"":'<p class="m p" style="margin-top:8px">Se escrever à mão, escreva só "no papel" aqui. O texto é salvo sozinho.</p>'+(treinaM?'<p><button class="btn" data-ver>Ver o padrão da banca</button></p>':""))+'</section>';
      if(vi)h+='<section class="qg" id="esp"><h3>Padrão da banca, resumido</h3><p class="m p">Assunto: '+AS[q.a].n+'</p>'+(q.av?'<p class="esp-a" style="margin-top:12px"><b>Atenção à lei.</b> '+q.av+'</p>':"")+q.it.map(function(x){return linhaQ(id,x);}).join("")+'</section>';}
    h+='<div class="lin entre" style="margin-top:20px"><button class="btn lim" data-v="-1"'+(m.i?"":" disabled")+'>Anterior</button>'+(m.i<n-1?'<button class="btn pri" data-v="1">Próxima questão</button>':m.f?"":'<button class="btn pri" data-fim>'+(treinaM?"Encerrar":"Entregar")+'</button>')+'</div>';
    $("#sq").innerHTML=L(h);var tx=$("#tx");if(tx){tx.value=m.x[id]||"";tx.oninput=function(){m.x[id]=tx.value;clearTimeout(tm);tm=setTimeout(guarda,400);nav();};}nav();}
  function linhaQ(id,x){return linhaItem(x[0],"Letra "+x[0],x[1],x[3],x[4],{r:(m.k[id]||{})[x[0]],mot:(m.m[id]||{})[x[0]]},"",x[2]);}
  function vai(i){m.i=i;guarda();tela();$("#sq").scrollIntoView({block:"start"});var b=$("#sq .enun");if(b){b.tabIndex=-1;b.focus({preventScroll:true});}}
  function conta(){var o={c:0,n:0,b:0,g:0,t:0,f:0,u:hoje()};ids.forEach(function(id){var q=QB[id];if(!q.it){if(q.c<0)return;o.n++;if(m.r[id]==null)o.b++;else if(m.r[id]===q.c)o.c++;}
    else q.it.forEach(function(x){var v=(m.k[id]||{})[x[0]];if(v){o.g+=x[1]*VAL[v];o.t+=x[1];}else o.f++;});});return o;}
  function res(){if(!m.f)return;var o=conta(),d=diag(slot);if(m.n){S.sg[m.n]={c:o.c,n:o.n,g:o.g,t:o.t,u:(S.sg[m.n]||{}).u||o.u};}
    $("#sres").innerHTML=L('<section class="cx" style="margin-bottom:22px"><div class="nums" style="margin:0">'+(temF?'<div><b>'+o.c+' de '+o.n+'</b><span>fechadas certas, '+Math.round(100*o.c/(o.n||1))+'%'+(o.b?". "+o.b+" em branco":"")+'</span></div>':"")+(temA?'<div><b>'+(o.t?n2(o.g)+" de "+n2(o.t):"-")+'</b><span>pontos nas abertas'+(o.f?". Faltam "+pl(o.f,"letra","letras")+" para corrigir":"")+'</span></div>':"")+'<div><b>'+relogio(m.s)+'</b><span>de tempo usado</span></div></div></section>'+
    (d.p.length?'<h2>O que mais pesou</h2><p class="m p">Pontos perdidos nas abertas, por assunto.</p>'+pesou(d,8):"")+(d.l.length?'<h2>O que estudar agora</h2>'+plano(d,3):'<p>'+(o.f?"Corrija as abertas para fechar o resultado.":o.b?"Nenhum erro entre as que você respondeu.":"Você acertou tudo.")+'</p>')+(d.p.length?'<h2>Por que você perdeu</h2>'+motivos(d):"")+'<p class="lin" style="margin:18px 0 26px"><a class="btn mini" href="#/diag">Ver o plano com tudo que você já fez</a></p>');
    $("#gab").innerHTML='<h2>Gabarito</h2><div class="rol cx gab"><table><tr><th>Nº</th><th>Fonte</th><th>Assunto</th><th>Você</th><th>Gabarito</th></tr>'+ids.map(function(id,i){var q=QB[id],r=m.r[id],g=0,t=0,ft=0;if(q.it)q.it.forEach(function(x){var v=(m.k[id]||{})[x[0]];t+=x[1];if(v)g+=x[1]*VAL[v];else ft++;});
      return '<tr class="'+(q.it?ft?"":g>=.75?"g-ok":"g-no":r==null||q.c<0?"":r===q.c?"g-ok":"g-no")+'"><td><button class="btn mini lim" data-i="'+i+'" aria-label="Ver a correção da questão '+(i+1)+'">'+(i+1)+'</button></td><td>'+fonte(q)+'</td><td>'+AS[q.a].n+'</td><td><b>'+(q.it?ft?"falta corrigir":n2(g)+" de "+n2(t):r==null?"em branco":"ABCD"[r])+'</b></td><td>'+(q.it?q.it.map(function(x){return '<p><b>'+x[0]+')</b> '+x[4]+'</p>';}).join(""):'<b>'+letra(q.c)+'</b>'+(q.era!=null?'<p class="m p">Na época: '+letra(q.era)+'</p>':""))+'</td></tr>';}).join("")+'</table></div>';}
  function fecha(){if(fim)return;fim=true;clearTimeout(tm);guarda();ini=0;if(m.lim)m.s=Math.min(m.s,m.lim);m.f=1;m.i=0;if(m.n)delete S.sg[m.n];
    ids.forEach(function(id){var q=QB[id];if(!q.it&&m.r[id]!=null&&!m.v[id])gravaFechada(q,m.r[id]);});
    if(m.n&&m.n!=="tudo"&&ids.filter(respondeu).length>=n/2)ganha("s:sim"+m.n+":"+hoje(),PT.simulado);
    salva();rota();}
  function entrega(b){var v=ids.filter(function(i){return !respondeu(i);}).length;dois(b,treinaM?"Encerrar e ver o resultado?":v?pl(v,"questão sem resposta","questões sem resposta")+". Entregar?":"Entregar e corrigir?",fecha);}
  $("#conteudo").onclick=function(e){var b=e.target.closest("button");if(!b)return;var id=ids[m.i],q=QB[id];
    if(b.id==="sfim"||b.hasAttribute("data-fim"))entrega(b);
    else if(b.id==="ssai"){var sai=function(){clearTimeout(tm);ini=0;S[slot]={};salva();ir(volta);};if(m.f)sai();else dois(b,"Apagar as respostas?",sai);}
    else if(b.dataset.i!=null&&b.closest("#sn,#gab"))vai(+b.dataset.i);
    else if(b.dataset.v)vai(m.i+ +b.dataset.v);
    else if(b.hasAttribute("data-ver")){m.v[id]=1;guarda();tela();$("#esp").scrollIntoView({block:"nearest"});}
    else if(b.classList.contains("alt")){var r=+b.dataset.r;
      if(treinaM){m.r[id]=r;m.v[id]=1;gravaFechada(q,r);guarda();tela();lado();return;}
      if(m.r[id]===r)delete m.r[id];else m.r[id]=r;$$("#sq .alt").forEach(function(x){x.setAttribute("aria-pressed",String(+x.dataset.r===m.r[id]));});guarda();nav();}
    else if(b.closest(".esp")){var l=b.closest(".esp").dataset.k,x=itemDe(q,l),K=m.k[id]=m.k[id]||{},M=m.m[id]=m.m[id]||{},v=b.dataset.r,seq=b.dataset.m;
      if(v){K[l]=v;if(v==="A")delete M[l];ganha("sa:"+q.k+"#"+l,v==="A"?PT.prova:PT.provaE);somaHoje("q");}else M[l]=M[l]===seq?"":seq;
      gravaItem(q,l,K[l],M[l]);salva();
      var d=document.createElement("div");d.innerHTML=L(linhaQ(id,x));b.closest(".esp").replaceWith(d.firstChild);
      if(m.f){var alt=function(){return $("#sres").offsetHeight+$("#gab").offsetHeight;},y=scrollY,al=alt();res();salva();scrollTo(0,y+alt()-al);}nav();lado();
      var z=$('.esp[data-k="'+l+'"] ['+(v?'data-r="'+v:'data-m="'+seq)+'"]');if(z)z.focus({preventScroll:true});}};
  function tic(){var t=tempo(),e=$("#tm");if(m.f||!m.lim){e.textContent=relogio(t);return;}var r=m.lim-t;e.textContent=relogio(r);e.classList.toggle("pouco",r<900);if(r<=0){fecha();avisa("O tempo acabou. Entregue.");}}
  var iv=setInterval(tic,1000),sair=function(){if(S[slot]===m)guarda();};addEventListener("pagehide",sair);
  solta=function(){removeEventListener("pagehide",sair);clearInterval(iv);clearTimeout(tm);if(S[slot]===m)guarda();};
  res();tela();tic();
}

/* --- casos inéditos --- */
R.discursivas=function(){main(topo("Praticar","Casos inéditos","Sete peças e oito questões escritas para este site, com espelho e pontos no formato da FGV. Não são de prova.")+
  [["peca","Peças, 5,00 pontos"],["questao","Questões, 1,25 ponto"]].map(function(c){return '<h2>'+c[1]+'</h2><div class="g g2">'+DISCURSIVAS.filter(function(d){return d.tipo===c[0];}).map(function(d){var s=S.disc[d.id];return '<a class="cx" href="#/disc/'+d.id+'"><h3>'+d.t+'</h3><p class="m p" style="margin:8px 0 12px">'+d.r.slice(0,d.r.lastIndexOf(" ",130))+'...</p><p class="lin"><span class="tag">'+(d.tipo==="peca"?"1h30":"25 min")+'</span>'+(s&&s.ok?'<span class="tag ok">'+n2(notaCaso(d,s))+' de '+(d.tipo==="peca"?"5,00":"1,25")+'</span>':s&&s.x?'<span class="tag">rascunho salvo</span>':"")+'</p></a>';}).join("")+'</div>';}).join("")+
  '<h2>Como treinar</h2><ol style="max-width:66ch"><li>Identifique a peça antes de qualquer coisa. O nome dela só aparece no espelho.</li><li>Faça um roteiro só com teses e artigos.</li><li>Escreva sem consultar o site. O vade mecum pode.</li><li>Corrija com rigor e marque o que pesou em cada erro.</li></ol>');};
function notaCaso(d,s){return d.k.reduce(function(n,k,i){return n+k[1]*(VAL[(s.k||{})[i]]||0);},0);}
R.disc=function(id){
  var d=DS[id];if(!d)return R.discursivas();var s=S.disc[id];if(!s||typeof s!=="object")s={x:"",k:{},m:{},s:0,ok:false};s.k=s.k||{};s.m=s.m||{};var ini=0,tempo=function(){return (s.s||0)+(ini?(Date.now()-ini)/1000:0);},max=d.tipo==="peca"?5:1.25;
  main('<header class="topo"><p class="k"><a href="#/discursivas">Casos inéditos</a></p><h1>'+d.t+'</h1></header><div class="cx caso0"><p>'+d.r+'</p><p><b>'+d.pede+'</b></p></div>'+
  '<div class="fixa lin entre"><span class="lin"><span class="tempo" id="tm"></span><span class="m p" id="qt"></span></span><span class="lin"><button class="btn mini" id="anda">Iniciar tempo</button>'+(s.f?"":'<button class="btn mini pri" id="fim">Terminei, corrigir</button>')+'</span></div><label class="k" for="tx">Seu texto</label><textarea id="tx" spellcheck="false" style="'+(d.tipo==="peca"?"":"min-height:240px")+'"></textarea><p class="m p" style="margin-top:8px">Se escrever à mão, deixe em branco. O número de linhas é estimado com 75 caracteres por linha. O texto é salvo sozinho.</p><div id="esp"></div>');
  var tx=$("#tx"),E=$("#esp");tx.value=s.x||"";
  var grava=function(){s.x=tx.value;s.s=tempo();if(ini)ini=Date.now();S.disc[id]=s;salva();};
  var pinta=function(){var n=tx.value.trim()?tx.value.trim().split(/\n+/).reduce(function(a,l){return a+Math.ceil(Math.max(1,l.length)/75);},0):0;$("#tm").textContent=relogio(tempo())+" de "+(d.tipo==="peca"?"1:30:00":"25:00");$("#qt").textContent=n?"cerca de "+pl(n,"linha","linhas"):"";};pinta();
  function espelho(){if(!s.f){E.innerHTML="";return;}var n=notaCaso(d,s),f=d.k.filter(function(_,i){return !s.k[i];}).length,perd=d.k.map(function(k,i){return {k:k,p:k[1]*(1-(VAL[s.k[i]]||0))};}).filter(function(x){return x.p>0;}).sort(function(a,b){return b.p-a.p;});
    E.innerHTML=L('<h2>Espelho: '+d.nome.toLowerCase()+'</h2><div class="cx geral"><b>'+n2(n)+'</b><div><p>de '+n2(max)+(f?". Faltam "+pl(f,"item","itens")+" para corrigir":"")+'</p>'+barra(n,max)+'</div></div><section class="qg">'+d.k.map(function(k,i){return linhaItem(String(i),"Item "+(i+1),k[1],"",k[0],{r:s.k[i],mot:s.m[i]},"",k[2]);}).join("")+'</section>'+
    (f?"":(perd.length?'<h2>O que mais pesou</h2>'+lista(perd.slice(0,3).map(function(x){return x.k[2];}).filter(function(t,i,l){return l.indexOf(t)===i;}),function(t){return '<b>-'+n2(perd.reduce(function(a,x){return a+(x.k[2]===t?x.p:0);},0))+'</b>';}):'<p>Você cobriu o espelho inteiro.</p>')+'<p class="lin" style="margin-top:18px"><a class="btn pri" href="#/diag">Ver onde melhorar</a><button class="btn lim" id="zera">Refazer</button></p>'));
    var z=$("#zera");if(z)z.onclick=function(){dois(this,"Apagar texto e correção?",function(){tx.value="";s={x:"",k:{},m:{},s:0,ok:false};ini=0;S.disc[id]=s;salva();rota();});};}
  espelho();
  E.onclick=function(e){var b=e.target.closest(".esp button");if(!b)return;var i=b.closest(".esp").dataset.k;if(b.dataset.r){s.k[i]=b.dataset.r;if(b.dataset.r==="A")delete s.m[i];}else s.m[i]=s.m[i]===b.dataset.m?"":b.dataset.m;
    if(!s.ok&&d.k.every(function(_,j){return s.k[j];})){s.ok=true;ganha("d:"+id,PT.disc);somaHoje("t");}grava();espelho();lado();var f=$('.esp[data-k="'+i+'"] '+(b.dataset.m?'[data-m="'+b.dataset.m+'"]':'[data-r="'+b.dataset.r+'"]'),E);if(f)f.focus({preventScroll:true});};
  var iv=setInterval(function(){if(ini)pinta();},1000);tx.oninput=function(){pinta();clearTimeout(tx.t);tx.t=setTimeout(grava,400);};
  $("#anda").onclick=function(){if(ini){grava();ini=0;this.textContent="Continuar";}else{ini=Date.now();this.textContent="Pausar";tx.focus();}};
  if($("#fim"))$("#fim").onclick=function(){dois(this,"Mostrar o espelho agora?",function(){grava();ini=0;$("#anda").textContent="Continuar";s.f=true;grava();$("#fim").remove();espelho();E.scrollIntoView({block:"start"});});};
  solta=function(){clearInterval(iv);clearTimeout(tx.t);if(tx.value!==(s.x||"")||ini)grava();};
};

/* --- cronograma --- */
var abertas={};
R.cronograma=function(){
  var h=+S.horas||15,dv=PLANO.divisao,sm=dv.pec+dv.tema+dv.treino,at=semAtual();
  main(topo("Estudar","Cronograma","Dez semanas, de 22/12/2026 até a prova de 28/02/2027. Toda semana junta peça, tema e escrita. Começou depois? Comece pela semana atual e use Onde melhorar para escolher o que recuperar.")+
  '<div class="cx"><div class="lin entre"><label class="f">Horas por semana<input type="number" id="hr" min="3" max="70" value="'+h+'" style="width:110px"></label><p style="margin:0;max-width:52ch" id="dv">'+"Por semana: "+num(h*dv.pec/sm)+" h de peças e recursos, "+num(h*dv.tema/sm)+" h de temas e "+num(h*dv.treino/sm)+' h de provas e casos.</p></div>'+(h<12?'<p class="m p" style="margin-top:12px">Com menos de 12 horas, a semana não cabe inteira. Faça primeiro os tópicos de prioridade alta e a peça da semana.</p>':"")+'</div>'+
  PLANO.semanas.concat(null).map(function(s,w){var l=itensSem(w),f=l.filter(function(i){return feito(w,i);}).length;
    return '<details class="cx sem2'+(w===at?" agora":w<at?" foi":"")+'"'+(abertas[w]==null?(w===at?" open":""):abertas[w]?" open":"")+' data-s="'+w+'"><summary><span class="num">'+(s?w+1:"fim")+'</span><span class="tit"><b>'+(s?s.nome:"Resultado e recurso")+'</b><span class="m p">'+(s?br(s.ini)+' a '+br(s.fim):"A partir de 01/03/2027")+(w===at?", semana atual":"")+'</span></span><span class="pontos">'+l.map(function(i){return '<i style="--c:'+(TP[i]?cor(TP[i].m):"#f8f8f2")+'" class="'+(feito(w,i)?"ok":"")+'"></i>';}).join("")+'</span><span class="m p">'+f+' de '+l.length+'</span></summary><div class="corpo">'+(s?BL.map(function(b){return s[b[0]].length?'<div><p class="gr">'+b[1]+'</p>'+s[b[0]].map(function(i){return caixa(w,i);}).join("")+'</div>':"";}).join(""):'<div>'+l.map(function(i){return caixa(w,i);}).join("")+'</div>')+'</div>'+((s||PLANO.depois).nota?'<p class="m p">'+(s||PLANO.depois).nota+'</p>':"")+'</details>';}).join(""));
  $$("details[data-s]").forEach(function(d){d.ontoggle=function(){abertas[d.dataset.s]=d.open;};});
  $("#hr").onchange=function(){S.horas=Math.min(70,Math.max(3,+this.value||15));salva();rota(true);};
};

/* --- método --- */
R.metodo=function(){
  main(topo("Estudar","Método","A 2ª fase se ganha escrevendo. Estude um assunto, escreva, corrija pelo espelho e volte ao que mais tirou ponto.")+
  METODO.map(function(m){return '<section class="sem"><h3>'+m[0]+'</h3><div><p>'+m[1]+' '+link(m[3],"Fonte")+'</p><p><b style="color:var(--ink)">Aqui:</b> '+m[2]+'</p></div></section>';}).join("")+
  '<h2>Uma sessão de 1h30</h2><ol style="max-width:66ch"><li>10 minutos: cartões e tópicos vencidos, em Revisões.</li><li>30 minutos: leia um tópico e escreva, sem olhar, o que lembra.</li><li>35 minutos: responda itens de prova no papel, com o vade mecum.</li><li>15 minutos: corrija, marque o motivo de cada erro e copie o artigo que faltou.</li></ol>'+
  '<h2>Como o site escolhe o que você deve estudar</h2><p style="max-width:66ch">Para cada assunto, ele calcula a parte dos pontos que você perdeu e multiplica pelo valor médio do assunto nas provas do 30º ao 47º. Itens de prova, abertas dos simuladões e casos inéditos contam pelos pontos do espelho. Questões fechadas, questões rápidas e cartões contam pouco. "Em parte" vale metade.</p>'+
  '<h2>Limites deste site</h2><ul style="max-width:66ch"><li>Os textos e os casos inéditos foram escritos com ajuda de inteligência artificial e podem ter erro. Confira o artigo no seu vade mecum.</li><li>Os espelhos das provas são resumos. O que vale é o padrão completo da FGV, com link em cada prova.</li><li>A sua correção é uma estimativa. O corretor pode dar menos ou mais.</li><li>Lei e jurisprudência mudam. A conferência é de '+br(EXAME.verificadoEm)+'.</li></ul>');
};

/* --- teses penais: código em assets/teses.js e textos em dados/teses.js, carregados só aqui --- */
var telaTeses=null;
function baixa(l,ok,no){if(!l.length)return ok();var s=document.createElement("script");s.src=(WEB?RAIZ:"")+l[0];s.onload=function(){baixa(l.slice(1),ok,no);};s.onerror=function(){s.remove();no();};document.head.appendChild(s);}
R.teses=function(a,b){if(telaTeses)return telaTeses(a,b);
  main(topo("Praticar","Teses penais")+'<p class="m" id="carrega" role="status">Carregando o treino.</p>');var r=ROTA;
  baixa([window.TESES_DADOS?"":"dados/teses.js",window.TESES_APP?"":"assets/teses.js"].filter(Boolean),function(){
    telaTeses=telaTeses||window.TESES_APP({S:function(){return S;},$:$,$$:$$,esc:esc,main:main,topo:topo,ic:ic,ir:ir,L:L,mistura:mistura,ganha:ganha,somaHoje:somaHoje,hoje:hoje,salva:salva,lado:lado,avisa:avisa,PT:PT,siri:siri,festa:festa,tom:tom,pl:pl,n2:n2,TP:TP,VAL:VAL,solta:function(f){solta=f;}});
    if(ROTA===r)telaTeses(a,b);},function(){var c=$("#carrega");if(c)c.textContent="Não deu para carregar o treino. Confira a internet e recarregue a página.";});};

/* ---------- busca ---------- */
var IDX=null,sel=0,volta=null;
function indice(){return IDX||(IDX=[["Trilha","#/","Página"],["Onde melhorar: diagnóstico e plano","#/diag","Página"],["Provas da OAB em Penal","#/provas","Página"],["Simuladões: provas anteriores com tempo","#/simulados","Página"],["Casos inéditos: peças e questões","#/discursivas","Página"],["Itens de prova por assunto","#/caderno","Página"],["O que mais cai","#/raiox","Página"],["Regras e datas do 48º Exame","#/exame","Página"],["Programa em lista","#/edital","Página"],["Desempenho","#/desempenho","Página"],["Conquistas","#/conquistas","Página"],["Cronograma","#/cronograma","Página"],["Método","#/metodo","Página"],["Revisões","#/revisoes","Página"],["Questões rápidas","#/questoes","Página"],["Teses penais: treino","#/teses","Página","inépcia justa causa insuficiência de provas ilicitude nulidade cerceamento fundamentação atipicidade dolo culpa excludentes desclassificação impronúncia absolvição sumária"],["Mapa das teses penais","#/teses/mapa","Página"],["Comparar teses parecidas","#/teses/comparar","Página"]]
  .concat(TOPICOS.map(function(t){return [t.t,"#/t/"+t.id,MATERIAS[t.m].n,semTags(t.d+" "+t.h+" "+t.pg.join(" ")+" "+t.f.join(" "))];}),PROVAS.map(function(p){return [p.nome,"#/prova/"+p.id,"Prova"];}),DISCURSIVAS.map(function(d){return [d.t,"#/disc/"+d.id,"Caso inédito",d.r];}))
  .map(function(x){return {t:x[0],h:x[1],s:x[2],a:norm(x[0]),b:norm(x[3]||"")};}));}
function abreBusca(){volta=document.activeElement;$("#busca").hidden=false;$("#busca-q").value="";acha();$("#busca-q").focus();}
function fechaBusca(){$("#busca").hidden=true;if(volta&&volta.isConnected)volta.focus();}
function acha(){var q=norm($("#busca-q").value.trim()),p=q.split(/\s+/),l=!q?indice().slice(0,7):indice().map(function(x){var n=0;for(var i=0;i<p.length;i++){if(x.a.indexOf(p[i])>=0)n+=10;else if(x.b.indexOf(p[i])>=0)n+=1;else return null;}return [n,x];}).filter(Boolean).sort(function(a,b){return b[0]-a[0];}).slice(0,12).map(function(x){return x[1];});
  sel=0;$("#busca-r").innerHTML=l.length?l.map(function(x,i){return '<a href="'+U(x.h)+'" data-h="'+x.h+'"'+(i?"":' class="on"')+'>'+x.t+'<small>'+x.s+'</small></a>';}).join(""):'<p class="m" style="padding:12px">Nada encontrado.</p>';}
$("#busca-q").oninput=acha;
$("#busca").onclick=function(e){if(e.target.id==="busca"||e.target.closest("a"))fechaBusca();};
addEventListener("keydown",function(e){
  if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==="k"){e.preventDefault();$("#busca").hidden?abreBusca():fechaBusca();return;}
  if($("#busca").hidden)return;var l=$$("#busca-r a");
  if(e.key==="Escape")fechaBusca();else if(e.key==="Tab"){e.preventDefault();}
  else if((e.key==="ArrowDown"||e.key==="ArrowUp")&&l.length){e.preventDefault();l[sel].className="";sel=(sel+(e.key==="ArrowDown"?1:-1)+l.length)%l.length;l[sel].className="on";l[sel].scrollIntoView({block:"nearest"});}
  else if(e.key==="Enter"&&l[sel]){var h=l[sel].dataset.h;fechaBusca();ir(h);}});

/* ---------- eventos gerais ---------- */
document.addEventListener("click",function(e){var vai=e.target.closest("[data-ir]");if(vai){e.preventDefault();$("#"+vai.dataset.ir).scrollIntoView({behavior:matchMedia("(prefers-reduced-motion:reduce)").matches?"auto":"smooth"});return;}var b=e.target.closest("[data-a]");if(!b)return;var a=b.dataset.a,i=b.dataset.i;
  if(a==="busca")abreBusca();
  else if(a==="menu")menu(true);
  else if(a==="tema"){S.tema=S.tema==="claro"?"escuro":"claro";salva();tema();lado();}
  else if(a==="meta"){S.meta=+i;salva();avisa("Meta diária: "+i+" pontos.");rota(true);}
  else if(a==="pomo"){if(pomo.fim){pomo.resta=(pomo.fim-Date.now())/1000;pomo.fim=0;}else pomo.fim=Date.now()+pomo.resta*1000;pintaPomo();}
  else if(a==="pomo0"){pomo={fim:0,resta:1500,pausa:false};pintaPomo();}
  else if(a==="est"){var s=!S.est[i];estuda(i,s);avisa(s?"Marcado. A primeira revisão é amanhã.":"Desmarcado.");refaz();}
  else if(a==="revi"){revisa(i);avisa("Próxima revisão em "+br(S.est[i].p)+".");refaz();}
  else if(a==="volta"){e.preventDefault();ir("#/questoes");}
  else if(a==="exporta"){var u=URL.createObjectURL(new Blob([JSON.stringify(S)],{type:"application/json"})),l=document.createElement("a");l.href=u;l.download="progresso-oab-"+hoje()+".json";l.click();setTimeout(function(){URL.revokeObjectURL(u);},1000);}
  else if(a==="importa")$("#arq").click();});
document.addEventListener("change",function(e){var c=e.target;
  if(c.dataset.w!=null){alterna(+c.dataset.w,c.dataset.i,c.checked);refaz();}
  else if(c.id==="arq"&&c.files[0]){var r=new FileReader();r.onload=function(){try{var o=JSON.parse(r.result);if(!o||typeof o!=="object"||!o.est||!Array.isArray(o.hist))throw 0;S=limpo(o);converte();salva();tema();rota();avisa("Progresso importado.");}catch(x){avisa("Este arquivo não é uma cópia do progresso.");}};r.readAsText(c.files[0]);}});
document.addEventListener("pointermove",function(e){var a=e.target.closest&&e.target.closest("[data-d]"),d=$("#dica");if(!a){d.hidden=true;return;}d.textContent=a.dataset.d;d.hidden=false;d.style.left=Math.min(e.clientX+14,innerWidth-d.offsetWidth-10)+"px";d.style.top=Math.min(e.clientY+16,innerHeight-d.offsetHeight-10)+"px";});
function menu(s){$("#lado").classList.toggle("on",s);$("#fundo").hidden=!s;if(s){var a=$("#lado a");if(a)a.focus();}}
$("#fundo").onclick=function(){menu(false);};
addEventListener("keydown",function(e){if(e.key==="Escape"&&!$("#fundo").hidden)menu(false);});
$("#lado").addEventListener("click",function(e){if(e.target.closest("a,[data-a=busca]"))menu(false);});

function rota(fica){
  if(solta){var f=solta;solta=null;f();}
  if(WEB&&location.hash.indexOf("#/")===0){ROTA=location.hash;history.replaceState(null,"",U(ROTA));} // links antigos
  else ROTA=interna();
  $("#conteudo").onclick=null;$("#dica").hidden=true;document.onkeydown=null;
  var p=ROTA.slice(2).split("/");tom("#bd93f9");
  (R.hasOwnProperty(p[0])?R[p[0]]:R[""])(p[1],p[2]);lado();
  var h=$("#conteudo h1");document.title=(p[0]&&h?h.textContent+" | ":"")+"OAB 2ª fase: Penal";
  if(!fica){scrollTo(0,0);$("#conteudo").focus({preventScroll:true});}
}
if(WEB){addEventListener("popstate",function(e){rota();if(e.state&&e.state.y)scrollTo(0,e.state.y);});
  document.addEventListener("click",function(e){var a=e.target.closest("a[href]");if(!a||e.defaultPrevented||e.button||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey||a.target||a.origin!==location.origin||a.hash||a.pathname.indexOf(RAIZ)!==0||a.dataset.a)return;
    e.preventDefault();history.replaceState({y:scrollY},"");history.pushState({y:0},"",a.href);rota();});
}else addEventListener("hashchange",function(){rota();});
if(!S.sm.modo)S.sm={};if(Object.keys(S.si).length)setTimeout(function(){comBanco(function(){});},1500);
converte();delete S.novos;tema();rota();
})();
