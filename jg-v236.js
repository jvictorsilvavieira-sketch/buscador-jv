/* JG Concursos v236 — design v3: movimento, ícones SVG, funções integradas,
   Jota presente (tour/chat). Camada sobre a lógica existente: não apaga
   dados, não renomeia ids/classes da lógica. */
(function(){
"use strict";
var RM=window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches;
function $(s,r){return (r||document).querySelector(s)}
function $$(s,r){return [].slice.call((r||document).querySelectorAll(s))}
function esc(s){return String(s==null?"":s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
function ls(k,d){try{var v=localStorage.getItem(k);return v==null?d:JSON.parse(v)}catch(e){return d}}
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
 pin:'<path d="M12 21s-6-5.2-6-10a6 6 0 0 1 12 0c0 4.8-6 10-6 10z"/><circle cx="12" cy="11" r="2.2"/>',
 trap:'<circle cx="12" cy="12" r="8.5"/><path d="M12 8v5M12 16.5v.5"/>',
 pen:'<path d="M13.5 4.5 19.5 10.5 12 18H6v-6z"/><path d="M3.5 21.5h7"/>',
 scissors:'<circle cx="6" cy="6" r="2.6"/><circle cx="6" cy="18" r="2.6"/><path d="M8.2 7.6 20 19M8.2 16.4 20 5"/>',
 expand:'<path d="M4 9V5a1 1 0 0 1 1-1h4M15 4h4a1 1 0 0 1 1 1v4M20 15v4a1 1 0 0 1-1 1h-4M9 20H5a1 1 0 0 1-1-1v-4"/>',
 focus:'<circle cx="12" cy="12" r="3.2"/><path d="M12 3v3M12 18v3M3 12h3M18 12h3"/>',
 spark:'<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/>',
 cal:'<rect x="4" y="6" width="16" height="14" rx="2"/><path d="M4 10h16M8 3v4M16 3v4"/>',
 note:'<path d="M6 3h9l3 3v15H6z"/><path d="M9 12h6M9 16h4"/>',
 shield:'<path d="M12 3l7 2.5V11c0 4.6-3 8.4-7 10-4-1.6-7-5.4-7-10V5.5z"/><path d="m9 12 2 2 4-4"/>'
};
function ic(n,sz){return '<svg class="jg-ic" width="'+(sz||19)+'" height="'+(sz||19)+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+(P[n]||P.spark)+'</svg>'}
window.JG_ICON=ic;
/* mascote Jota animado (identidade azul real) */
function jotaSVG(sz,cls){return '<svg class="jg-jota '+(cls||"")+'" width="'+(sz||52)+'" height="'+(sz||52)+'" viewBox="0 0 120 120" aria-hidden="true">'
 +'<rect x="57" y="10" width="6" height="15" rx="3" fill="#8E9BA8"/><circle class="jg-ant" cx="60" cy="10" r="7" fill="#7DB2E8" stroke="#0F1A26" stroke-width="2.5"/>'
 +'<rect x="14" y="52" width="9" height="22" rx="4.5" fill="#8E9BA8"/><rect x="97" y="52" width="9" height="22" rx="4.5" fill="#8E9BA8"/>'
 +'<rect x="22" y="24" width="76" height="74" rx="34" fill="#E3E9EF" stroke="#8E9BA8" stroke-width="2.5"/>'
 +'<rect x="33" y="40" width="54" height="44" rx="20" fill="#10161D"/>'
 +'<ellipse class="jg-eye" cx="49" cy="59" rx="6" ry="8" fill="#7DB2E8"/><ellipse class="jg-eye" cx="71" cy="59" rx="6" ry="8" fill="#7DB2E8"/>'
 +'<circle cx="51" cy="56" r="2" fill="#fff"/><circle cx="73" cy="56" r="2" fill="#fff"/>'
 +'<path class="jg-mouth" d="M50 74q10 7 20 0" fill="none" stroke="#7DB2E8" stroke-width="3.5" stroke-linecap="round" style="transform-origin:60px 74px"/></svg>'}
window.JG_JOTA=jotaSVG;
/* toast único */
var toastEl=null,toastT=null;
function toast(msg){if(!toastEl){toastEl=document.createElement("div");toastEl.className="jg-toast";toastEl.setAttribute("role","status");document.body.appendChild(toastEl)}
 toastEl.textContent=msg;requestAnimationFrame(function(){toastEl.classList.add("on")});
 clearTimeout(toastT);toastT=setTimeout(function(){toastEl.classList.remove("on")},3200)}
window.JG_TOAST=toast;
/* emoji de interface -> ícone SVG */
var EMO={"🏠":"home","🗺":"rota","📘":"book","📖":"book","📚":"book","🪤":"trap","🎯":"target","✅":"check","✔":"check","✓":"check","⚠":"alert","⚡":"bolt","🔥":"flame","📌":"pin","📍":"pin","📝":"note","📜":"file","⚖":"scale","🏛":"gavel","⏱":"clock","⏰":"clock","🛡":"shield","🔒":"shield","💡":"spark","⭐":"spark","🏆":"spark","✂":"scissors","🤖":"robot","💻":"file","📎":"file","❌":"alert","❓":"search","⬇":"file"};
var EMO_RE=/[\u{1F000}-\u{1FAFF}\u2600-\u27BF\uFE0F]/u;
function trocaEmoji(raiz){
 $$(".si,.ic,.tab,.bu-btn,.rn-ck",raiz).forEach(function(el){
   if(el.dataset.jgIc)return;var t=(el.textContent||"").trim();
   for(var e in EMO){if(t.indexOf(e)===0){el.dataset.jgIc="1";
     var resto=t.slice(e.length).replace(/^\uFE0F/,"").trim();
     el.innerHTML=ic(EMO[e],el.classList.contains("si")?15:18)+(resto?" "+esc(resto):"");return}}
 });
 $$("button",raiz).forEach(function(b){
   if(b.dataset.jgIc||b.closest(".t-art,.q-en,.bu-bb"))return;
   var n=b.firstChild;if(!n||n.nodeType!==3)return;var t=n.nodeValue;
   for(var e in EMO){var i=t.indexOf(e);if(i>=0&&i<3){b.dataset.jgIc="1";
     var sp=document.createElement("span");sp.innerHTML=ic(EMO[e],16)+" ";
     n.nodeValue=t.replace(e,"").replace(/^\uFE0F\s*/,"");b.insertBefore(sp,n);return}}
 });
}
/* entrada escalonada */
var io=("IntersectionObserver" in window&&!RM)?new IntersectionObserver(function(es){es.forEach(function(en){if(en.isIntersecting){en.target.classList.add("jg-in");io.unobserve(en.target)}})},{threshold:.06}):null;
function stagger(raiz){
 var els=$$(".card,.h-card,.hx-card,.t-card,.jg-smart,.bu-m",raiz).filter(function(e){return !e.dataset.jgR});
 els.slice(0,24).forEach(function(e,i){e.dataset.jgR="1";if(io){e.classList.add("jg-r");e.style.setProperty("--i",Math.min(i,8));io.observe(e);setTimeout(function(){e.classList.add("jg-in")},1200)}});
}
/* barra de leitura + modo foco */
function focoInit(){
 if($("#jgReadbar"))return;
 var bar=document.createElement("div");bar.id="jgReadbar";document.body.appendChild(bar);
 addEventListener("scroll",function(){var h=document.documentElement;var max=h.scrollHeight-innerHeight;
   bar.style.width=(max>0?Math.min(100,100*scrollY/max):0)+"%"},{passive:true});
 var b=document.createElement("button");b.type="button";b.className="jg-focusbtn";b.title="Modo foco";b.setAttribute("aria-label","Modo foco");b.innerHTML=ic("focus",20);
 b.onclick=function(){var on=document.body.classList.toggle("jg-focus");toast(on?"Modo foco ligado. Toque de novo para sair.":"Modo foco desligado.")};
 document.body.appendChild(b);
}
/* Hoje inteligente: revisão do dia, ponto fraco com ação, semana+prontidão */
function dadosHoje(){
 var Q={mats:{},erradas:0,resp:0,hoje:[0,0]},E={n:0},T={total:0,feitos:0};
 try{if(window.qHoje)Q=window.qHoje()}catch(e){}
 try{if(window.EST)E=window.EST.hoje()}catch(e){}
 try{if(window.tHoje)T=window.tHoje()}catch(e){}
 var cron=ls("jv_t_cron",{}),sem=[0,0,0,0,0,0,0],now=new Date(),ini=new Date(now);ini.setDate(now.getDate()-((now.getDay()+6)%7));ini.setHours(0,0,0,0);
 Object.keys(cron).forEach(function(k){var s=cron[k];if(!s||!s.s)return;var d=Math.floor((new Date(s.s)-ini)/864e5);if(d>=0&&d<7)sem[d]+=Math.round((s.d||0)/60)});
 var mats=Object.keys(Q.mats||{}).map(function(k){var a=Q.mats[k];return{k:k,n:a.n,p:a.n?Math.round(100*a.h/a.n):0}})
   .filter(function(x){return x.n>=3}).sort(function(a,b){return a.p-b.p});
 var metaLei=0;try{var m=document.body.innerText.match(/meta[^0-9]{0,24}(\d+)\s*\/\s*30/i);if(m)metaLei=Math.max(0,30-(+m[1]))}catch(e){}
 return{Q:Q,E:E,T:T,sem:sem,mats:mats,metaLei:metaLei};
}
function nomeMat(k){try{if(window.QX&&QX.mats&&QX.mats[k])return QX.mats[k].nome||QX.mats[k].n||k}catch(e){}return k}
function irTab(id){var t=document.getElementById(id);if(t)t.click()}
function hojeInteligente(){
 var host=$("#viewH")||$("#tHome")||$(".h3b-m");if(!host||$("#jgSmart"))return;
 var d=dadosHoje(),er=d.Q.erradas||0,rev=d.E.n||0;
 var fila=[];if(rev)fila.push(rev+" revisão(ões) vencendo");if(er)fila.push(er+" errada(s) para refazer");if(d.metaLei)fila.push(d.metaLei+" artigo(s) para fechar a meta da Lei Seca");
 var min=Math.max(10,Math.min(60,rev*2+er*2+d.metaLei));
 var fraco=d.mats[0];
 var pront=d.mats.slice(0,4).map(function(m){return '<div class="jg-pr"><span>'+esc(nomeMat(m.k))+'</span><span class="bar"><i style="width:'+m.p+'%"></i></span><b>'+m.p+'%</b></div>'}).join("");
 var maxSem=Math.max.apply(null,d.sem.concat([1]));
 var semana=d.sem.map(function(v){return '<i class="'+(v===maxSem&&v>0?"hot":"")+'" style="height:'+Math.max(8,Math.round(100*v/maxSem))+'%" title="'+v+' min"></i>'}).join("");
 var el=document.createElement("section");el.id="jgSmart";el.className="jg-smart";el.setAttribute("aria-label","Revisão inteligente do dia");
 el.innerHTML='<h3>'+ic("spark",18)+' Revisão inteligente do dia</h3>'
  +'<p>'+(fila.length?esc(fila.join(" · "))+" — numa sessão só, na ordem certa. Tempo estimado: "+min+" min.":"Nada vencendo agora. Use o dia para avançar na missão e manter a sequência.")+'</p>'
  +'<div class="jg-row"><button type="button" class="primary" data-jg="revisar" style="border-radius:999px;padding:11px 19px;border:0;font-weight:650">Começar revisão</button>'
  +(fraco?'<button type="button" class="jg-chip" data-jg="fraco" data-m="'+esc(fraco.k)+'">'+ic("target",14)+' Ponto fraco: '+esc(nomeMat(fraco.k))+" "+fraco.p+'% · Treinar 10 agora</button>':"")
  +'</div>'
  +'<h3 style="margin-top:18px">'+ic("cal",18)+' Sua semana</h3><div class="jg-week" aria-label="Minutos estudados por dia nesta semana">'+semana+'</div>'
  +(pront?'<p style="margin:0">Prontidão estimada por matéria (bússola, não promessa de nota):</p><div class="jg-pront">'+pront+"</div>":"");
 host.insertBefore(el,host.firstChild);
 el.addEventListener("click",function(e){var b=e.target.closest("[data-jg]");if(!b)return;
   if(b.dataset.jg==="fraco"){try{if(window.QX&&QX.rota){QX.rota(b.dataset.m,"","",0);return}}catch(x){}irTab("tabQ")}
   else{if(er){try{if(window.qErros)window.qErros()}catch(x){}irTab("tabQ")}else if(rev)irTab("tabF");else irTab("tabL")}
 });
}
/* busca global Ctrl+K inteligente (substitui no mesmo atalho, sem aba nova) */
function palette(){
 if($("#jgPal")){$("#jgPal").remove();return}
 var d=dadosHoje(),fraco=d.mats[0];
 var itens=[
  {t:"Revisão inteligente do dia",s:"Sugerido",ic:"spark",f:function(){irTab("tabH");setTimeout(function(){var e=$("#jgSmart");if(e)e.scrollIntoView({behavior:RM?"auto":"smooth",block:"center"})},80)}},
  {t:"Continuar de onde parei",s:"Retomada",ic:"book",f:function(){irTab("tabT")}},
  {t:"Lei Seca — continuar lendo",s:"Retomada",ic:"scale",f:function(){irTab("tabL")}},
  {t:"Refazer erradas ("+(d.Q.erradas||0)+")",s:"Questões",ic:"target",f:function(){try{if(window.qErros)window.qErros()}catch(e){}irTab("tabQ")}},
  {t:"Pergunte ao Jota",s:"Jota",ic:"robot",f:function(){var b=$("#buBtn");if(b)b.click()}},
  {t:"Rever o tour do Jota (banca FGV)",s:"Tour",ic:"robot",f:function(){reverTour()}}
 ];
 if(fraco)itens.splice(1,0,{t:"Treinar ponto fraco: "+nomeMat(fraco.k),s:"Questões",ic:"target",f:function(){try{if(window.QX&&QX.rota){QX.rota(fraco.k,"","",0);return}}catch(e){}irTab("tabQ")}});
 var ov=document.createElement("div");ov.id="jgPal";ov.className="jg-palov";ov.setAttribute("role","dialog");ov.setAttribute("aria-label","Busca global");
 ov.innerHTML='<div class="jg-pal"><input type="search" placeholder="Buscar aula, lei, artigo, tese, questão…" aria-label="Buscar"><div class="jg-pal-sec">Sugerido para você agora</div><div class="jg-pal-list"></div></div>';
 document.body.appendChild(ov);
 var inp=ov.querySelector("input"),list=ov.querySelector(".jg-pal-list");
 function render(q){var f=itens.filter(function(x){return !q||x.t.toLowerCase().indexOf(q.toLowerCase())>=0});
   list.innerHTML=f.map(function(x,i){return '<button type="button" class="jg-pal-item" data-i="'+itens.indexOf(x)+'">'+ic(x.ic,18)+esc(x.t)+"<small>"+esc(x.s)+"</small></button>"}).join("")
    +(q?'<button type="button" class="jg-pal-item" data-busca="1">'+ic("search",18)+'Buscar “'+esc(q)+'” na plataforma<small>Busca</small></button>':"")}
 render("");inp.focus();
 inp.addEventListener("input",function(){render(inp.value.trim())});
 ov.addEventListener("click",function(e){if(e.target===ov){ov.remove();return}
   var b=e.target.closest(".jg-pal-item");if(!b)return;ov.remove();
   if(b.dataset.busca){var q=inp.value.trim();irTab("tabT");setTimeout(function(){var s=$("#tq")||$(".search input");if(s){s.value=q;s.dispatchEvent(new Event("input",{bubbles:true}))}},120)}
   else itens[+b.dataset.i].f()});
 inp.addEventListener("keydown",function(e){if(e.key==="Escape")ov.remove();
   if(e.key==="Enter"){var f=list.querySelector(".jg-pal-item");if(f)f.click()}
   if(e.key==="ArrowDown"){e.preventDefault();var f=list.querySelector(".jg-pal-item");if(f)f.focus()}});
}
/* Ctrl+K: a palette existente da fonte (bsK) e a oficial; sugestoes inteligentes entram nela via itens em conteudo.js, sem duplicar. */
/* marca-texto sólido + tela cheia da aula */
function mkbar(){
 $$("#tRead,#lTexto").forEach(function(host){
  if(host.dataset.jgMk||!host.offsetParent&&host.id!=="lTexto")return;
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
  host.addEventListener("mouseup",function(){
    if(btn.getAttribute("aria-pressed")==="true"&&String(getSelection()||"").trim())toast("Trecho selecionado — escolha a cor na barra de marcação.")});
 });
}
/* Jota presente: tour conversando + chat */
function animaJota(raiz){
 $$("#jtour .jt-face,#obM .ob-j,.bu-av,.rn-jmini",raiz).forEach(function(el){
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
function aplica(){
 trocaEmoji(document);stagger(document);focoInit();hojeInteligente();mkbar();animaJota(document);jotaChat();
}
var pend=null;
function agenda(){clearTimeout(pend);pend=setTimeout(aplica,180)}
document.addEventListener("jv-conteudo",agenda);
document.addEventListener("DOMContentLoaded",agenda);
if(document.readyState!=="loading")agenda();
new MutationObserver(function(muts){
 for(var i=0;i<muts.length;i++){var t=muts[i].target;
   if(t&&t.nodeType===1&&!t.closest|| (t.closest&&!t.closest(".jg-palov,.jg-toast"))) {agenda();break}}
}).observe(document.documentElement,{childList:true,subtree:true});
})();
