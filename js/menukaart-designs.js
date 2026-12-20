// Studio Convivio: ontwerpen van de gedrukte menukaarten (voorkant, menukant
// en naamkaartje). Eén bron voor de keuzemodule op extras.html en voor de
// drukpagina menukaart-druk.html, zodat wat de klant ziet precies is wat er
// gedrukt wordt. De patronen zijn rechtenvrij aangeleverd door Studio Convivio.
window.ScMenukaart = (function () {
var cur = { font: 'sierlijk', b: 0, w: 220, h: 462, base: 'images/menukaart/' };
const PAPER="#FFFDF8";
const FONTS={sierlijk:{n:"Sierlijk",f:"'Pinyon Script'",s:"normal",z:1},klassiek:{n:"Klassiek",f:"'Cormorant Garamond'",s:"italic",z:.92},hand:{n:"Handgeschreven",f:"Caveat",s:"normal",z:.95}};
const FZ=()=>FONTS[cur.font].z;
const esc=s=>String(s).replace(/[&<>"']/g,m=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[m]));
// Afbeelding die aan de rand van de kaart ligt, loopt bij drukwerk door in de afloop.
const img=(src,x,y,w,h,align="xMidYMid")=>{const B=cur.b;let X=x,Y=y,W=w,H=h;if(B){if(x<=0){X-=B;W+=B}if(x+w>=cur.w)W+=B;if(y<=0){Y-=B;H+=B}if(y+h>=cur.h)H+=B}
  return `<image href="${cur.base}${src}.jpg" x="${X}" y="${Y}" width="${W}" height="${H}" preserveAspectRatio="${align} slice"/>`};
const card=(cls,svg,inner,innStyle,bg)=>{const B=cur.b;return `<div class="mk-pc mk-${cls}" style="background:${bg||PAPER};width:${220+2*B}px;height:${462+2*B}px"><svg viewBox="${-B} ${-B} ${220+2*B} ${462+2*B}" aria-hidden="true">${svg}</svg><div class="mk-inn" style="top:${B}px;left:${B}px;right:${B}px;bottom:${B}px;${innStyle||""}">${inner}</div></div>`};
const nameCard=(svg,n,color,extra="")=>{const B=cur.b;return `<div class="mk-pc mk-nm" style="background:${PAPER};width:${190+2*B}px;height:${123+2*B}px"><svg viewBox="${-B} ${-B} ${190+2*B} ${123+2*B}" aria-hidden="true">${svg}</svg><div class="mk-nmw" style="top:${B}px;left:${B}px;right:${B}px;bottom:${B}px${extra}"><div class="mk-nmT" style="color:${color}">${esc(n||"Naam")}</div></div></div>`};
const DOTS=c=>`<div style="color:${c};letter-spacing:6px;font:12px/1 Inter">•••</div>`;
const dotted=(x,y,w,h,c,rx=0,sw=2.2)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="none" stroke="${c}" stroke-width="${sw}" stroke-linecap="round" stroke-dasharray="0 ${sw*2.6}"/>`;
const rowsOf=d=>d.cs.map(x=>`<div><div class="mk-cl">${esc(x.l)}</div><div class="mk-dn">${esc(x.n)}</div>${x.d?`<div class="mk-ds">${esc(x.d)}</div>`:""}</div>`).join("");
const T=d=>esc(d.ttl||"Welkom aan tafel"),D=d=>esc(d.date);
const title=(d,ink,fs=34,dc,box=150)=>(fs=Math.round(fs*FZ()),`<div class="mk-tbox" data-fs="${fs}" style="width:100%;max-height:${box}px"><div class="mk-scr" style="font-size:${fs}px;color:${ink}">${T(d)}</div>${d.date?`<div class="mk-dt" style="margin-top:10px;color:${dc||ink}">${D(d)}</div>`:""}</div>`);
const menuHd=ink=>`<div class="mk-scr" style="font-size:${Math.round(40*FZ())}px;color:${ink}">Menu</div>`;

/* soorten: patroon (vol patroon met een vlak erop), open (bloemen rond een leeg midden), kader (met een getekend kader) */
const backStrips=(src,ink,d,top=58,bot=22)=>card("bk",`${img(src,0,0,220,top,"xMidYMin")}${img(src,0,462-bot,220,bot,"xMidYMax")}`,`${menuHd(ink)}<div class="mk-crs">${rowsOf(d)}</div>${DOTS(ink)}`,`padding:${top+22}px 0 ${bot+26}px`);
const PANEL={
  rect:ink=>`<rect x="26" y="150" width="168" height="162" fill="${PAPER}"/><rect x="32" y="156" width="156" height="150" fill="none" stroke="${ink}" stroke-width=".8"/><rect x="35" y="159" width="150" height="144" fill="none" stroke="${ink}" stroke-width=".8"/>`,
  pill:ink=>`<rect x="28" y="126" width="164" height="210" rx="82" fill="${PAPER}"/><rect x="36" y="134" width="148" height="194" rx="74" fill="none" stroke="${ink}" stroke-width=".9"/>`,
  circle:ink=>`<circle cx="110" cy="231" r="94" fill="${PAPER}"/><circle cx="110" cy="231" r="86" fill="none" stroke="${ink}" stroke-width="2.2" stroke-linecap="round" stroke-dasharray="0 6"/>`,
  gold:()=>`<rect x="34" y="150" width="152" height="162" fill="none" stroke="#C9A35B" stroke-width=".9"/>`,
  arch:ink=>`<path d="M30 340V206A80 80 0 0 1 190 206V340Z" fill="${PAPER}"/><path d="M38 332V208A72 72 0 0 1 182 208V332Z" fill="none" stroke="${ink}" stroke-width=".9"/>`
};
function pat(src,n,ds,ink,panel,o={}){return{n,d:ds,
  f:d=>card("fr",`${img(src,0,0,220,462)}${PANEL[panel](ink)}`,title(d,o.ft||ink,o.fs||32,null,{rect:124,gold:130,pill:122,circle:112,arch:128}[panel]),`justify-content:center;padding:${panel==="arch"?"40px":"0"} ${panel==="pill"||panel==="circle"?54:50}px 0`),
  b:d=>backStrips(src,ink,d),
  m:nm=>o.nameOnPattern?nameCard(img(src,0,0,190,123),nm,o.ft||ink):nameCard(`${img(src,0,0,190,123)}<rect x="10" y="10" width="170" height="103" rx="${panel==="pill"?51:2}" fill="${PAPER}"/>`,nm,ink)}}
function open(src,n,ds,ink){return{n,d:ds,
  f:d=>card("fr",img(src,0,0,220,462),title(d,ink,36,null,200),"justify-content:center;padding:0 46px"),
  b:d=>backStrips(src,ink,d,64,44),
  m:nm=>nameCard(img(src,0,0,190,123),nm,ink)}}
function frame(src,n,ds,ink,pad){return{n,d:ds,
  f:d=>card("fr",img(src,0,0,220,462),title(d,ink,32,null,250),`justify-content:center;padding:0 ${pad+4}px`),
  b:d=>card("bk",img(src,0,0,220,462),`${menuHd(ink)}<div class="mk-crs mk-tight" style="padding:0;flex:none;margin-top:16px">${rowsOf(d)}</div>`,`justify-content:center;padding:40px ${pad}px 40px`),
  m:nm=>nameCard(`${img(src,0,0,190,123)}<rect x="12" y="12" width="166" height="99" fill="${PAPER}"/><rect x="17" y="17" width="156" height="89" fill="none" stroke="${ink}" stroke-width=".8"/>`,nm,ink)}}

const DES={
  "sterren":pat("sterren","Sterrenhemel","rode ribstof, gouden sterren","#6E1A1E","gold",{ft:"#EED9A8",nameOnPattern:1}),
  "boogjes":pat("boogjes","Paleisraam","boogjes met bloemtakjes","#5A0F0F","rect"),
  "toile":open("toile","Wijnrode krans","rode bloemen rond de tekst","#7A1E22"),
  "retro-kerst":pat("retro","Kerstretro","cirkels en sterren","#6B0F0F","pill"),
  "sterren-mocha":pat("sterren-mocha","Chocoladester","bruine ribstof, gouden sterren","#4A2A1C","gold",{ft:"#EED9A8",nameOnPattern:1}),
  "feest":pat("feest","Feestje","sterren, spiralen en ringen","#7A4026","circle",{fs:28}),
  "retro":pat("retro","Sixties","cirkels en sterren","#6B0F0F","pill"),
  "toile-mocha":open("toile-mocha","Herfstkrans","bruine bloemen rond de tekst","#4A3226"),
  "kader-blauw":frame("kader-blauw","Blauwe bloem","blauwe bloemen, sierkader","#1F3A68",44),
  "tegels":frame("tegels","Tegeltjes","groene tegels met een geschilderd kader","#4E6A3A",50),
  "toile-mos":open("toile-mos","Lentekrans","groene bloemen rond de tekst","#3F4A2E"),
  "boogjes-mos":pat("boogjes-mos","Tuinpoort","groene boogjes met takjes","#2F3A24","rect"),
  "kader-mos":frame("kader-mos","Botanisch kader","groene bloemen, sierkader","#3F4A2E",44),
};
/* naamkaartje Tegeltjes: rondom een rand van hele tegels */
DES["tegels"].m=nm=>nameCard(`${img("tegels-tegel",0,0,190,123)}<rect x="21" y="21" width="148" height="81" fill="${PAPER}"/><rect x="25" y="25" width="140" height="73" fill="none" stroke="#4E6A3A" stroke-width=".8"/>`,nm,"#4E6A3A");
/* naamkaartjes Blauwe bloem en Botanisch kader: rondom een rand van bloemen */
const randNaam=(src,ink)=>nm=>nameCard(`${img(src,0,0,190,123)}<rect x="22" y="22" width="146" height="79" fill="${PAPER}"/><rect x="26" y="26" width="138" height="71" fill="none" stroke="${ink}" stroke-width=".8"/>`,nm,ink);
DES["kader-blauw"].m=randNaam("kader-blauw-rand","#1F3A68");
DES["kader-mos"].m=randNaam("kader-mos-rand","#3F4A2E");

const ALL=["sterren-mocha","retro","toile-mocha","kader-blauw","sterren","boogjes","toile","tegels","toile-mos","boogjes-mos","kader-mos"];
const TONE={"sterren-mocha":"warm","retro":"rood","toile-mocha":"warm","kader-blauw":"blauw","sterren":"rood","boogjes":"rood","toile":"rood","tegels":"groen","toile-mos":"groen","boogjes-mos":"groen","kader-mos":"groen"};
const FILTERS=[["alle","Alles"],["groen","Groen"],["warm","Bruin"],["rood","Rood"],["blauw","Blauw"]];
// data: {ttl, date, cs:[{l,n,d}], names:[...]}. Geeft de drie kaarten als HTML.
function vars(){const F=FONTS[cur.font];return `--sf:${F.f};--sfs:${F.s};--sfz:${F.z}`}
function front(key,data){cur.w=220;cur.h=462;return DES[key].f(data)}
function back(key,data){cur.w=220;cur.h=462;return DES[key].b(data)}
function name(key,n){cur.w=190;cur.h=123;return DES[key].m(n)}
// Tekst die niet past wordt kleiner tot hij binnen het vlak blijft.
function autofit(root){
  root.querySelectorAll(".mk-tbox").forEach(b=>{const t=b.querySelector(".mk-scr"),mh=parseFloat(b.style.maxHeight);let fs=+b.dataset.fs;t.style.fontSize=fs+"px";
    while(fs>14&&(b.scrollHeight>mh+1||t.scrollWidth>t.clientWidth+1||t.offsetHeight>fs*1.12*3+4)){fs-=1;t.style.fontSize=fs+"px"}});
  const tooTall=inn=>{const cs=getComputedStyle(inn),avail=inn.clientHeight-parseFloat(cs.paddingTop)-parseFloat(cs.paddingBottom);
    const kids=[...inn.children].filter(e=>e.offsetHeight);if(!kids.length)return false;const top=Math.min(...kids.map(e=>e.offsetTop)),bot=Math.max(...kids.map(e=>e.offsetTop+e.offsetHeight));return bot-top>avail+1};
  root.querySelectorAll(".mk-bk .mk-inn").forEach(inn=>{const c=inn.querySelector(".mk-crs");let k=1;inn.style.setProperty("--k",k);
    while(k>.44&&(tooTall(inn)||(c&&c.scrollWidth>c.clientWidth+1))){k=+(k-.04).toFixed(2);inn.style.setProperty("--k",k)}});
  root.querySelectorAll(".mk-nmT").forEach(t=>{const p=t.parentElement,z=parseFloat(getComputedStyle(t).getPropertyValue("--sfz"))||1;let fs=Math.round(32*z);t.style.fontSize=fs+"px";t.style.overflowWrap="normal";
    while(fs>16&&(t.scrollWidth>t.clientWidth+1||t.offsetHeight>p.clientHeight*.7)){fs-=1;t.style.fontSize=fs+"px"}
    if(t.scrollWidth>t.clientWidth+1)t.style.overflowWrap="anywhere"});
}
function setup(o){Object.assign(cur,o||{})}
return {DES:DES,ALL:ALL,TONE:TONE,FILTERS:FILTERS,FONTS:FONTS,front:front,back:back,name:name,vars:vars,autofit:autofit,setup:setup,esc:esc};
})();
