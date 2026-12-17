/* JG Concursos v237 — shell do protótipo aprovado: sidebar, topbar, bottom nav,
   marca-texto sólido, tela cheia, Jota presente. O Hoje é reconstruído na fonte;
   aqui nada é injetado sobre ele. Não apaga dados nem renomeia ids da lógica. */
(function(){
"use strict";
var RM=window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches;
function $(s,r){return (r||document).querySelector(s)}
function $$(s,r){return [].slice.call((r||document).querySelectorAll(s))}
function esc(s){return String(s==null?"":s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
var P={
 home:'<path d="M4 11.5 12 4l8 7.5"/><path d="M6 10v10h12V10"/><path d="M10 20v-5h4v5"/>',
 rota:'<circle cx="6" cy="19" r="2.5"/><circle cx="18" cy="5" r="2.5"/><path d="M6 16.5V12a3 3 0 0 1 3-3h6a3 3 0 0 0 3-3"/>',
 book:'<path d="M5 4h13a1 1 0 0 1 1 1v15H6a1 1 0 0 1-1-1z"/><path d="M5 16a1 1 0 0 1 1-1h13"/><path d="M9 8h6"/>',
 file:'<path d="M7 3h7l4 4v14H7z"/><path d="M14 3v4h4"/><path d="M10 12h5M10 16h5"/>',
 target:'<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="4.5"/><circle cx="12" cy="12" r="1" fill="currentColor"/>',
 cards:'<rect x="4" y="6" width="13" height="14" rx="2"/><path d="M8 6V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2h-1"/>',
 scale:'<path d="M12 4v16M8 20h8M5 6h14"/><path d="m5 6-2.5 6a3.5 3.5 0 0 0 5 0z"/><path d="m19 6-2.5 6a3.5 3.5 0 0 0 5 0z"/>',
 gavel:'<path d="m13 11 7 7M11 5l6 6M8.5 3.5l7 7M5 7l7 7M3 21h8"/>',
 robot:'<rect x="5" y="8" width="14" height="11" rx="3"/><path d="M12 8V4M9 4h6"/><circle cx="9.5" cy="13" r="1" fill="currentColor"/><circle cx="14.5" cy="13" r="1" fill="currentColor"/><path d="M9.5 16.5h5"/>',
 search:'<circle cx="11" cy="11" r="6.5"/><path d="m16 16 5 5"/>',
 check:'<path d="m5 12.5 4.5 4.5L19 7.5"/>',
 alert:'<path d="M12 4 2.5 20h19z"/><path d="M12 10v4M12 17.5v.5"/>',
 clock:'<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
 flame:'<path d="M12 3c1 3-1.2 4.4-1.2 6.6a2.3 2.3 0 0 0 4.5.6c2 1.5 3 3.4 3 5.6A6.3 6.3 0 0 1 12 21a6.3 6.3 0 0 1-6.3-5.2c0-2.3 1.3-4.1 2.7-5.7C9.8 8.6 11.2 6.2 12 3z"/>',
 bolt:'<path d="M13 2 5 13h5l-1 9 8-11h-5z"/>',
 trap:'<circle cx="12" cy="12" r="8.5"/><path d="M12 8v5M12 16.5v.5"/>',
 pen:'<path d="M13.5 4.5 19.5 10.5 12 18H6v-6z"/><path d="M3.5 21.5h7"/>',
 scissors:'<circle cx="6" cy="6" r="2.6"/><circle cx="6" cy="18" r="2.6"/><path d="M8.2 7.6 20 19M8.2 16.4 20 5"/>',
 expand:'<path d="M4 9V5a1 1 0 0 1 1-1h4M15 4h4a1 1 0 0 1 1 1v4M20 15v4a1 1 0 0 1-1 1h-4M9 20H5a1 1 0 0 1-1-1v-4"/>',
 focus:'<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="4.5"/><circle cx="12" cy="12" r="1" fill="currentColor"/>',
 spark:'<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/>',
 cal:'<rect x="4" y="6" width="16" height="14" rx="2"/><path d="M4 10h16M8 3v4M16 3v4"/>',
 sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
 moon:'<path d="M20 13.5A8.5 8.5 0 1 1 10.5 4a7 7 0 0 0 9.5 9.5z"/>',
 chart:'<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
 shield:'<path d="M12 3l7 2.5V11c0 4.6-3 8.4-7 10-4-1.6-7-5.4-7-10V5.5z"/><path d="m9 12 2 2 4-4"/>'
};
function ic(n,sz){return '<svg class="jg-ic" width="'+(sz||19)+'" height="'+(sz||19)+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+(P[n]||P.spark)+'</svg>'}
window.JG_ICON=ic;
function jotaSVG(sz,cls){return '<svg class="jg-jota '+(cls||"")+'" width="'+(sz||52)+'" height="'+(sz||52)+'" viewBox="0 0 120 120" aria-hidden="true">'
 +'<rect x="57" y="10" width="6" height="15" rx="3" fill="#8E9BA8"/><circle class="jg-ant" cx="60" cy="10" r="7" fill="#7DB2E8" stroke="#0F1A26" stroke-width="2.5"/>'
 +'<rect x="14" y="52" width="9" height="22" rx="4.5" fill="#8E9BA8"/><rect x="97" y="52" width="9" height="22" rx="4.5" fill="#8E9BA8"/>'
 +'<rect x="22" y="24" width="76" height="74" rx="34" fill="#E3E9EF" stroke="#8E9BA8" stroke-width="2.5"/>'
 +'<rect x="33" y="40" width="54" height="44" rx="20" fill="#10161D"/>'
 +'<ellipse class="jg-eye" cx="49" cy="59" rx="6" ry="8" fill="#7DB2E8"/><ellipse class="jg-eye" cx="71" cy="59" rx="6" ry="8" fill="#7DB2E8"/>'
 +'<circle cx="51" cy="56" r="2" fill="#fff"/><circle cx="73" cy="56" r="2" fill="#fff"/>'
 +'<path class="jg-mouth" d="M50 74q10 7 20 0" fill="none" stroke="#7DB2E8" stroke-width="3.5" stroke-linecap="round" style="transform-origin:60px 74px"/></svg>'}
window.JG_JOTA=jotaSVG;
var toastEl=null,toastT=null;
function toast(msg){if(!toastEl){toastEl=document.createElement("div");toastEl.className="jg-toast";toastEl.setAttribute("role","status");document.body.appendChild(toastEl)}
 toastEl.textContent=msg;requestAnimationFrame(function(){toastEl.classList.add("on")});
 clearTimeout(toastT);toastT=setTimeout(function(){toastEl.classList.remove("on")},3200)}
window.JG_TOAST=toast;
/* nome de matéria por extenso, nunca código cru */
var NM={port:"Língua Portuguesa",lp:"Língua Portuguesa",const:"Direito Constitucional",adm:"Direito Administrativo",penal:"Direito Penal",dpp:"Processo Penal",extra:"Legislação Extravagante",dh:"Direitos Humanos",lopcmg:"Lei Orgânica da PCMG",civil:"Direito Civil e Processo Civil",cpc:"Processo Civil",info:"Informática",trab:"Direito Processual do Trabalho",medleg:"Medicina Legal",crim:"Criminologia",rlm:"Raciocínio Lógico-Matemático",ctb:"Legislação de Trânsito (CTB)",fis:"Física"};
window.JG_NOME_MAT=function(k){return NM[k]||(window.QX&&QX.mats&&typeof QX.mats[k]==="string"?QX.mats[k]:null)||k};
/* ===== shell: sidebar na ordem do protótipo, topbar, bottom nav ===== */
var NAV=[["tabH","Hoje","home"],["tabR","Rota","rota"],["tabA","Aulas","book"],["tabT","Resumos","file"],["tabQ","Questões","target"],["tabF","Flashcards","cards"],["tabL","Lei Seca","scale"],["tabJ","Jurisprudência","gavel"],["buBtn","Pergunte ao Jota","robot"],["tabP","Painel","chart"],["tabC","Cronômetro","clock"],["tabM","Pergunte ao Mentor","spark"]];
var TITULOS={tabH:["Hoje",""],tabR:["Rota","Seu caminho até a prova"],tabA:["Aulas","Aula completa, direto ao assunto"],tabT:["Resumos","Revisão rápida por assunto"],tabQ:["Questões","Treino no seu nível, com comentário por alternativa"],tabF:["Flashcards","Revisão espaçada"],tabL:["Lei Seca","Texto atualizado, direto da fonte oficial"],tabJ:["Jurisprudência","Súmulas e informativos por ramo"],tabP:["Painel","Seu desempenho"],tabC:["Cronômetro","Tempo de estudo"],tabM:["Pergunte ao Mentor",""]};
function shell(){
 var side=$(".side"),tabs=$(".side .tabs");if(!side||!tabs)return;
 if(!$(".jg-navlabel",side)){var lb=document.createElement("div");lb.className="jg-navlabel";lb.textContent="Estudar";tabs.parentNode.insertBefore(lb,tabs)}
 NAV.forEach(function(n){var b=document.getElementById(n[0]);if(!b)return;
  tabs.appendChild(b);if(b.style&&b.style.display==="none")b.style.removeProperty("display");
  if(!b.dataset.jgNav){b.dataset.jgNav="1";
   var badge=n[0]==="tabQ"?'<span class="jg-bdg" id="jgBdgQ" hidden></span>':"";
   b.innerHTML=ic(n[2],19)+esc(n[1])+badge;
  }});
 /* ferramentas: cronômetro fica na sidebar; busca/tema vão para a topbar */
 var tools=$("#tTools");
 if(tools&&tools.parentNode!==side)side.appendChild(tools);
 ["bsBtn","tToolTh"].forEach(function(id){var e=document.getElementById(id);if(e)e.style.display="none"});
 /* card do aluno no rodapé da sidebar */
 var foot=$(".jg-sidefoot",side);
 if(!foot){foot=document.createElement("div");foot.className="jg-sidefoot";side.appendChild(foot)}
 side.appendChild(foot);
 try{var sub=foot.querySelector(".jg-aluno-sub");if(!sub){sub=document.createElement("div");sub.className="jg-aluno-sub";foot.appendChild(sub)}
 var sel=document.getElementById("hxEd"),ed=sel&&sel.options[sel.selectedIndex]?sel.options[sel.selectedIndex].text:"Investigador PCMG";
 var nm="";try{nm=(JSON.parse(localStorage.getItem("sb_session")||"null")||{}).nome||""}catch(e2){}
 var rot=ed.replace(" de Polícia","")+" · FGV";sub.textContent=rot;
 var mail=document.getElementById("acctMail");
 if(mail){var atual=(mail.textContent||"").trim();
   mail.textContent=nm?nm.split(" ").slice(0,2).join(" "):(atual&&atual.indexOf("@")<0?atual:"Aluno");
   var small=mail.parentNode&&mail.parentNode.querySelector("small");if(small)small.textContent=rot}
 sub.style.display="none"}catch(e){}
 var acct=$("#acct");
 if(acct&&acct.parentNode!==foot)foot.insertBefore(acct,foot.firstChild);
 var xp=$(".jg-xp",foot);
 if(!xp){xp=document.createElement("div");xp.className="jg-xp";xp.innerHTML='<div class="row"><span id="jgNv">Nível —</span><span id="jgXpTx"></span></div><div class="jg-bar"><i id="jgXpBar" style="width:0%"></i></div>';foot.appendChild(xp)}
 try{if(window.JG){var L=JG.nivel(),g=JG.estado();
  $("#jgNv").textContent="Nível "+L.n;
  $("#jgXpTx").textContent=(g.xp||0).toLocaleString("pt-BR")+" XP";
  $("#jgXpBar").style.width=Math.max(0,Math.min(100,L.p||0))+"%"}}catch(e){}
 try{var Q=window.qHoje?window.qHoje():null,bdg=$("#jgBdgQ");
  if(bdg){if(Q&&Q.erradas){bdg.hidden=false;bdg.textContent=Q.erradas;bdg.title=Q.erradas+" erradas para refazer"}else bdg.hidden=true}}catch(e){}
 topbar();bottomnav();syncTop();
}
function topbar(){
 if($("#jgTop"))return;
 var wrap=$(".wrap");if(!wrap)return;
 var top=document.createElement("header");top.id="jgTop";
 top.innerHTML='<div class="jg-mbrand"><span class="mark"><svg viewBox="0 0 64 64" aria-hidden="true"><path d="M49 17 A22 22 0 1 0 54 34 L36 34" fill="none" stroke="#7DB2E8" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/><path d="M24 33 L30 39 L42 25" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></svg></span><span><em>JG</em><u>CONCURSOS</u></span></div>'
  +'<div class="jg-title"><h1 id="jgTopT">Hoje</h1><div class="sub" id="jgTopS"></div></div>'
  +'<div id="jgActions" style="display:flex;gap:10px;align-items:center;margin-left:auto">'
  +'<button type="button" class="jg-search" id="jgSearch">'+ic("search",17)+'Buscar aula, lei, questão…<kbd>Ctrl K</kbd></button>'
  +'<button type="button" class="jg-iconbtn" id="jgFocus" aria-label="Modo foco" title="Modo foco">'+ic("focus",19)+'</button>'
  +'<button type="button" class="jg-iconbtn" id="jgTheme" aria-label="Alternar tema" title="Alternar tema">'+ic("moon",19)+'</button></div>';
 var side=$(".side");wrap.insertBefore(top,side?side.nextSibling:wrap.firstChild);
 $("#jgSearch").onclick=function(){var b=document.getElementById("bsBtn");
  if(b)b.click();else document.dispatchEvent(new KeyboardEvent("keydown",{key:"k",ctrlKey:true,bubbles:true}))};
 $("#jgFocus").onclick=function(){var on=document.body.classList.toggle("jg-focus");toast(on?"Modo foco ligado. Toque de novo para sair.":"Modo foco desligado.")};
 $("#jgTheme").onclick=function(){var b=document.getElementById("tToolTh");if(b)b.click();setTimeout(syncTheme,60)};
 syncTheme();
}
function syncTheme(){var b=$("#jgTheme");if(!b)return;
 var dark=document.documentElement.dataset.theme==="dark";
 b.innerHTML=ic(dark?"sun":"moon",19)}
function bottomnav(){
 if($(".jg-bottomnav"))return;
 var nav=document.createElement("nav");nav.className="jg-bottomnav";nav.setAttribute("aria-label","Navegação");
 [["tabH","Hoje","home"],["tabA","Aulas","book"],["tabQ","Questões","target"],["tabL","Lei Seca","scale"],["buBtn","Jota","robot"]].forEach(function(n){
  var b=document.createElement("button");b.type="button";b.dataset.jgTab=n[0];
  b.innerHTML=ic(n[2],21)+esc(n[1]);
  b.onclick=function(){var t=document.getElementById(n[0]);if(t)t.click()};
  nav.appendChild(b)});
 document.body.appendChild(nav);
}
function syncTop(){
 var ativa=NAV.map(function(n){return n[0]}).filter(function(id){var b=document.getElementById(id);return b&&b.classList.contains("on")})[0]||"tabH";
 var t=TITULOS[ativa]||["JG Concursos",""];
 var tt=$("#jgTopT"),ts=$("#jgTopS"),title=$("#jgTop .jg-title");
 if(tt)tt.textContent=t[0];if(ts)ts.textContent=t[1];
 /* no Hoje a saudação é o título: ações sobem para a mesma linha dela */
 var acoes=$("#jgActions")||window.__jgActions,top=$("#jgTop"),hojeTop=$("#viewH .jg-top"),viewH=$("#viewH");if(acoes)window.__jgActions=acoes;
 if(acoes&&top){
  if(ativa==="tabH"&&hojeTop&&viewH&&!viewH.hidden){
   if(acoes.parentNode!==hojeTop)hojeTop.appendChild(acoes);
   if(title)title.style.display="none";top.style.marginBottom="0";top.style.minHeight="0";
  }else{
   if(acoes.parentNode!==top)top.appendChild(acoes);
   if(title)title.style.display="";top.style.marginBottom="";top.style.minHeight="";
  }
 }
 $$(".jg-bottomnav button").forEach(function(b){b.classList.toggle("on",b.dataset.jgTab===ativa)});
 syncTheme();
}
/* entrada escalonada */
var io=("IntersectionObserver" in window&&!RM)?new IntersectionObserver(function(es){es.forEach(function(en){if(en.isIntersecting){en.target.classList.add("jg-in");io.unobserve(en.target)}})},{threshold:.06}):null;
function stagger(raiz){
 var els=$$(".jg-hero,.jg-stat,.jg-smart2,.jg-card,.card,.t-card",raiz).filter(function(e){return !e.dataset.jgR});
 els.slice(0,24).forEach(function(e,i){e.dataset.jgR="1";if(io){e.classList.add("jg-r");e.style.setProperty("--i",Math.min(i,8));io.observe(e);setTimeout(function(){e.classList.add("jg-in")},1200)}});
}
/* barra de leitura */
function readbar(){
 if($("#jgReadbar"))return;
 var bar=document.createElement("div");bar.id="jgReadbar";document.body.appendChild(bar);
 addEventListener("scroll",function(){var h=document.documentElement;var max=h.scrollHeight-innerHeight;
   bar.style.width=(max>0?Math.min(100,100*scrollY/max):0)+"%"},{passive:true});
}
/* marca-texto sólido + tela cheia da aula */
function mkbar(){
 $$("#tRead,#lTexto").forEach(function(host){
  if(host.dataset.jgMk)return;
  if(host.querySelector(".jg-mkbar"))return;host.dataset.jgMk="1";
  var bar=document.createElement("div");bar.className="jg-mkbar";bar.setAttribute("aria-label","Marcar texto");
  bar.innerHTML='<button type="button" class="jg-mkbtn" aria-pressed="false">'+ic("pen",18)+'Marcar texto</button>'
   +'<span class="jg-mksw" role="radiogroup" aria-label="Cor do marcador">'
   +[["#2E7CF6","Azul — regra"],["#F5B81E","Âmbar — prazo"],["#F0564A","Vermelho — exceção"],["#9B7BFA","Roxo — pegadinha"]].map(function(c,i){
      return '<button type="button" role="radio" aria-checked="'+(i===0)+'" aria-label="'+c[1]+'" title="'+c[1]+'" style="background:'+c[0]+'"></button>'}).join("")
   +'</span><span class="jg-mkhint">Ative e selecione o trecho para marcar.</span>'
   +'<button type="button" class="jg-fsbtn" data-jg-fs="1" style="margin-left:auto">'+ic("expand",18)+'Tela cheia</button>';
  host.parentNode.insertBefore(bar,host);
  var btn=bar.querySelector(".jg-mkbtn");
  function ativa(on){btn.setAttribute("aria-pressed",on?"true":"false");
    bar.querySelector(".jg-mkhint").textContent=on?"Selecione o trecho no texto para marcar.":"Ative e selecione o trecho para marcar."}
  btn.onclick=function(){ativa(btn.getAttribute("aria-pressed")!=="true")};
  bar.querySelectorAll(".jg-mksw button").forEach(function(sw){sw.onclick=function(){
    bar.querySelectorAll(".jg-mksw button").forEach(function(x){x.setAttribute("aria-checked","false")});
    sw.setAttribute("aria-checked","true");ativa(true)}});
  bar.querySelector("[data-jg-fs]").onclick=function(){
    document.body.classList.add("au-leitura");
    try{if(document.documentElement.requestFullscreen&&!document.fullscreenElement)document.documentElement.requestFullscreen().catch(function(){})}catch(e){}
    toast("Tela cheia. Esc para sair.")};
 });
}
/* Jota presente: tour conversando + chat */
function animaJota(raiz){
 $$("#jtour .jt-face,#obM .ob-j,.bu-av,.rn-jmini,.jg-jota-mini",raiz).forEach(function(el){
  if(el.dataset.jgJota)return;el.dataset.jgJota="1";
  var grande=!!el.closest("#jtour,#obM");
  el.innerHTML=jotaSVG(grande?76:38,"talking");
 });
 var tour=$("#jtour,#obM");
 if(tour&&!tour.dataset.jgTour){tour.dataset.jgTour="1";
  var card=tour.querySelector(".jt-card,.ob-card");
  if(card&&!card.querySelector(".jg-dots")){
    var txt=card.textContent.match(/(\d+)\s+de\s+(\d+)/),dots=document.createElement("div");dots.className="jg-dots";
    var tot=txt?+txt[2]:4,at=txt?+txt[1]:1;
    for(var i=0;i<tot;i++){var d=document.createElement("i");if(i<at)d.className="on";dots.appendChild(d)}
    card.appendChild(dots);
  }
  var face=tour.querySelector(".jg-jota");if(face){face.classList.add("pointing","talking");
    setTimeout(function(){face.classList.remove("pointing")},2400)}
 }
}
function reverTour(){
 try{if(window.__v85&&__v85.bancaRever){__v85.bancaRever();if(__v85.tour)__v85.tour();return}}catch(e){}
 try{if(window.JOTA_ONB&&JOTA_ONB.tour){JOTA_ONB.tour();return}}catch(e){}
 toast("Tour do Jota indisponível nesta tela.");
}
window.JG_REVER_TOUR=reverTour;
function jotaChat(){
 var msgs=$("#buMsgs");if(!msgs||$("#jgRever"))return;
 var b=document.createElement("button");b.type="button";b.id="jgRever";b.className="jg-rever";
 b.innerHTML=ic("robot",16)+"Rever o tour do Jota (banca FGV)";
 b.onclick=reverTour;msgs.parentNode.insertBefore(b,msgs);
}
function balaoJota(){var o=document.getElementById("jg");if(!o||o.dataset.jgAuto)return;o.dataset.jgAuto="1";
 setTimeout(function(){if(o.isConnected){o.classList.add("out");setTimeout(function(){o.remove()},220)}},6500)}
function aplica(){shell();stagger(document);readbar();mkbar();animaJota(document);jotaChat();balaoJota()}
var pend=null;
function agenda(){clearTimeout(pend);pend=setTimeout(aplica,180)}
document.addEventListener("jv-conteudo",agenda);
document.addEventListener("DOMContentLoaded",agenda);
if(document.readyState!=="loading")agenda();
new MutationObserver(function(muts){
 for(var i=0;i<muts.length;i++){var t=muts[i].target;
   if(t&&t.nodeType===1&&(!t.closest||!t.closest(".jg-toast,.jg-bottomnav"))) {agenda();break}}
}).observe(document.documentElement,{childList:true,subtree:true,attributes:true,attributeFilter:["class","hidden","data-theme"]});
})();
