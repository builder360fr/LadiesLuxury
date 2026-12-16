(function(){
var WA="https://wa.me/message/WEUTDIGCOAKLM1",lm={};
var t=document.getElementById("time");
for(var h=7;h<18;h++){["00","30"].forEach(function(m){var o=document.createElement("option");o.textContent=h+" h "+m;t.appendChild(o)})}
var d=document.getElementById("date"),n=new Date();
d.min=n.getFullYear()+"-"+String(n.getMonth()+1).padStart(2,"0")+"-"+String(n.getDate()).padStart(2,"0");
var f=document.getElementById("f"),ok=document.getElementById("ok");
f.addEventListener("submit",function(e){
e.preventDefault();
var name=document.getElementById("name").value.trim(),tel=document.getElementById("tel").value.trim();
if(!name||!tel||!d.value){var er=document.getElementById("err");er.textContent="Renseignez votre nom, votre téléphone et une date.";er.style.display="block";return}
document.getElementById("err").style.display="none";
var svc=document.getElementById("svc").value,dt=new Date(d.value+"T12:00:00").toLocaleDateString("fr-FR",{weekday:"long",day:"numeric",month:"long"});
var msg="Bonjour Ladies Luxury, je souhaite un rendez-vous : "+svc+", le "+dt+" à "+t.value+". Nom : "+name+". Téléphone : "+tel+".";
document.getElementById("wa").href=WA;lm.r=msg;
document.getElementById("recap").textContent=svc+", le "+dt+" à "+t.value+".";
f.style.display="none";ok.classList.add("show");
});
document.getElementById("again").addEventListener("click",function(e){e.preventDefault();ok.classList.remove("show");f.style.display="grid"});


function opn(){var e=document.getElementById(location.hash.slice(1));if(e&&e.tagName=="DETAILS"){e.open=true}}
addEventListener("hashchange",opn);opn();
var pg=document.getElementById("pg"),P=[
{n:"Ondulée chocolat",p:65000,t:"long",d:"Perruque longue aux ondulations souples, en cheveux naturels, avec lace front pour un rendu invisible. Idéale au quotidien comme pour les grandes occasions.",c:[["Chocolat","#5b3520"],["Noir","#1d120c"],["Miel","#a8742f"]]},
{n:"Carré auburn",p:45000,t:"bob",d:"Carré court et structuré, lumineux et facile à coiffer. Une coupe moderne qui dégage le visage.",c:[["Auburn","#b4592a"],["Cuivré","#c9783a"],["Châtain","#6a3b22"]]},
{n:"Curly volume",p:55000,t:"curl",d:"Boucles généreuses et volumineuses, légères à porter, pour un style naturel et affirmé.",c:[["Noir","#241812"],["Brun","#4a2c1c"],["Caramel","#9a5f2e"]]},
{n:"Lisse bordeaux",p:70000,t:"long",d:"Longue perruque lisse et brillante, reflets bordeaux. Un look élégant et sophistiqué.",c:[["Bordeaux","#7e2638"],["Noir","#1d120c"],["Prune","#4a1f3a"]]}],
L=[['14"',0],['18"',8000],['22"',16000]],cur=0,ci=0,li=0,zm=false;
function fm(n){return n.toString().replace(/\B(?=(\d{3})+(?!\d))/g," ")+" F"}
function sv(t,col,z){var f='fill="'+col+'"',sk='fill="#f3e8d9"',b="",cap='<path '+f+' d="M62 92C56 38 144 38 138 92C128 66 112 56 100 56C88 56 72 66 62 92Z"/>';
if(t=="long")b='<path '+f+' d="M100 30C40 30 30 110 38 170C42 218 20 246 34 260L166 260C180 246 158 218 162 170C170 110 160 30 100 30Z"/>';
if(t=="bob")b='<path '+f+' d="M100 34C44 34 38 102 44 152C48 168 62 170 68 160L132 160C138 170 152 168 156 152C162 102 156 34 100 34Z"/>';
if(t=="curl")[[100,60,52],[50,92,30],[150,92,30],[62,52,30],[138,52,30],[100,34,32],[44,128,22],[156,128,22]].forEach(function(c){b+='<circle '+f+' cx="'+c[0]+'" cy="'+c[1]+'" r="'+c[2]+'"/>'});
return '<svg viewBox="'+(z?"40 20 120 150":"0 0 200 260")+'" aria-hidden="true">'+b+'<path '+sk+' d="M30 260C32 200 70 172 100 166C130 172 168 200 170 260Z"/><rect '+sk+' x="88" y="120" width="24" height="50"/><ellipse '+sk+' cx="100" cy="88" rx="33" ry="42"/>'+cap+'</svg>'}
P.forEach(function(h,i){var a=document.createElement("button");a.className="pc";a.type="button";
a.innerHTML='<div class="im">'+sv(h.t,h.c[0][1])+'</div><small>Nouveautés</small><b>'+h.n+'</b><span>dès '+fm(h.p)+'</span>';
a.addEventListener("click",function(){opm(i)});pg.appendChild(a)});
var mdl=document.getElementById("mdl"),mmain=document.getElementById("mmain"),mth=document.getElementById("mth"),mch=document.getElementById("mch");
function rend(){var h=P[cur],c=h.c[ci];mmain.innerHTML=sv(h.t,c[1],zm);mth.innerHTML="";
h.c.forEach(function(k,j){var b=document.createElement("button");b.type="button";b.className="th"+(!zm&&j==ci?" on":"");b.innerHTML=sv(h.t,k[1]);b.setAttribute("aria-label","Couleur "+k[0]);b.addEventListener("click",function(){ci=j;zm=false;rend()});mth.appendChild(b)});
var z=document.createElement("button");z.type="button";z.className="th"+(zm?" on":"");z.innerHTML=sv(h.t,c[1],true);z.setAttribute("aria-label","Vue détaillée");z.addEventListener("click",function(){zm=true;rend()});mth.appendChild(z);
document.getElementById("mcl").textContent=c[0];mch.innerHTML="";
L.forEach(function(l,j){var b=document.createElement("button");b.type="button";b.className="chip"+(j==li?" on":"");b.textContent=l[0];b.addEventListener("click",function(){li=j;rend()});mch.appendChild(b)});
var pr=h.p+L[li][1];document.getElementById("mpr").textContent=fm(pr);
lm.p="Bonjour Ladies Luxury, je souhaite commander la perruque « "+h.n+" », couleur "+c[0]+", longueur "+L[li][0]+" ("+fm(pr)+").";document.getElementById("mwa").href=WA}
function opm(i){cur=i;ci=0;li=0;zm=false;document.getElementById("mn").textContent=P[i].n;document.getElementById("md").textContent=P[i].d;rend();mdl.classList.add("on");document.body.style.overflow="hidden";document.getElementById("mx").focus()}
function cm(){mdl.classList.remove("on");document.body.style.overflow=""}
document.getElementById("mx").addEventListener("click",cm);document.getElementById("mrd").addEventListener("click",cm);
mdl.addEventListener("click",function(e){if(e.target==mdl)cm()});
addEventListener("keydown",function(e){if(e.key=="Escape")cm()});
document.getElementById("abimg").src=document.querySelector(".sphoto").src;
var hb=document.getElementById("hb"),dr=document.getElementById("drawer"),sm=document.getElementById("scrim");
function dt(o){dr.classList.toggle("open",o);sm.classList.toggle("on",o);hb.setAttribute("aria-expanded",o)}
hb.addEventListener("click",function(){dt(true)});sm.addEventListener("click",function(){dt(false)});
dr.querySelectorAll("a,button").forEach(function(a){a.addEventListener("click",function(){dt(false)})});
addEventListener("keydown",function(e){if(e.key=="Escape")dt(false)});
var nf=document.getElementById("nf"),nok=document.getElementById("nok");
nf.addEventListener("submit",function(e){e.preventDefault();
var g=function(i){return document.getElementById(i)},n=g("nn").value.trim(),t=g("nt").value.trim(),m=g("ne").value.trim(),er=g("nerr"),a=g("c1").checked,b=g("c2").checked;
if(!n||!t||!(a||b)){er.textContent=(!n||!t)?"Renseignez votre prénom et votre téléphone.":"Choisissez au moins une option.";er.style.display="block";return}
er.style.display="none";var w=[];if(a)w.push("les réassortiments");if(b)w.push("les nouveaux produits");
var msg="Bonjour Ladies Luxury, je souhaite être informée de : "+w.join(" et ")+". Prénom : "+n+". Téléphone : "+t+(m?". E-mail : "+m:"")+".";
g("nwa").href=WA;lm.n=msg;nf.style.display="none";nok.classList.add("show")});
function cpy(t){var fb=function(){var x=document.createElement("textarea");x.value=t;document.body.appendChild(x);x.select();try{document.execCommand("copy")}catch(e){}x.remove()};
try{if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(t).catch(fb)}else{fb()}}catch(e){fb()}}
[["wa","r"],["nwa","n"],["mwa","p"]].forEach(function(x){var b=document.getElementById(x[0]),h=document.createElement("small");h.className="hn";h.textContent="Votre message est copié automatiquement : collez-le dans la conversation WhatsApp.";b.parentNode.insertBefore(h,b.nextSibling);b.addEventListener("click",function(){cpy(lm[x[1]]||"")})});
})();
(function(){
var WA="https://wa.me/message/WEUTDIGCOAKLM1",lm={};
var t=document.getElementById("time");
for(var h=7;h<18;h++){["00","30"].forEach(function(m){var o=document.createElement("option");o.textContent=h+" h "+m;t.appendChild(o)})}
var d=document.getElementById("date"),n=new Date();
d.min=n.getFullYear()+"-"+String(n.getMonth()+1).padStart(2,"0")+"-"+String(n.getDate()).padStart(2,"0");
var f=document.getElementById("f"),ok=document.getElementById("ok");
f.addEventListener("submit",function(e){
e.preventDefault();
var name=document.getElementById("name").value.trim(),tel=document.getElementById("tel").value.trim();
if(!name||!tel||!d.value){var er=document.getElementById("err");er.textContent="Renseignez votre nom, votre téléphone et une date.";er.style.display="block";return}
document.getElementById("err").style.display="none";
var svc=document.getElementById("svc").value,dt=new Date(d.value+"T12:00:00").toLocaleDateString("fr-FR",{weekday:"long",day:"numeric",month:"long"});
var msg="Bonjour Ladies Luxury, je souhaite un rendez-vous : "+svc+", le "+dt+" à "+t.value+". Nom : "+name+". Téléphone : "+tel+".";
document.getElementById("wa").href=WA;lm.r=msg;
document.getElementById("recap").textContent=svc+", le "+dt+" à "+t.value+".";
f.style.display="none";ok.classList.add("show");
});
document.getElementById("again").addEventListener("click",function(e){e.preventDefault();ok.classList.remove("show");f.style.display="grid"});


function opn(){var e=document.getElementById(location.hash.slice(1));if(e&&e.tagName=="DETAILS"){e.open=true}}
addEventListener("hashchange",opn);opn();
var pg=document.getElementById("pg"),P=[
{n:"Ondulée chocolat",p:65000,t:"long",d:"Perruque longue aux ondulations souples, en cheveux naturels, avec lace front pour un rendu invisible. Idéale au quotidien comme pour les grandes occasions.",c:[["Chocolat","#5b3520"],["Noir","#1d120c"],["Miel","#a8742f"]]},
{n:"Carré auburn",p:45000,t:"bob",d:"Carré court et structuré, lumineux et facile à coiffer. Une coupe moderne qui dégage le visage.",c:[["Auburn","#b4592a"],["Cuivré","#c9783a"],["Châtain","#6a3b22"]]},
{n:"Curly volume",p:55000,t:"curl",d:"Boucles généreuses et volumineuses, légères à porter, pour un style naturel et affirmé.",c:[["Noir","#241812"],["Brun","#4a2c1c"],["Caramel","#9a5f2e"]]},
{n:"Lisse bordeaux",p:70000,t:"long",d:"Longue perruque lisse et brillante, reflets bordeaux. Un look élégant et sophistiqué.",c:[["Bordeaux","#7e2638"],["Noir","#1d120c"],["Prune","#4a1f3a"]]}],
L=[['14"',0],['18"',8000],['22"',16000]],cur=0,ci=0,li=0,zm=false;
function fm(n){return n.toString().replace(/\B(?=(\d{3})+(?!\d))/g," ")+" F"}
function sv(t,col,z){var f='fill="'+col+'"',sk='fill="#f3e8d9"',b="",cap='<path '+f+' d="M62 92C56 38 144 38 138 92C128 66 112 56 100 56C88 56 72 66 62 92Z"/>';
if(t=="long")b='<path '+f+' d="M100 30C40 30 30 110 38 170C42 218 20 246 34 260L166 260C180 246 158 218 162 170C170 110 160 30 100 30Z"/>';
if(t=="bob")b='<path '+f+' d="M100 34C44 34 38 102 44 152C48 168 62 170 68 160L132 160C138 170 152 168 156 152C162 102 156 34 100 34Z"/>';
if(t=="curl")[[100,60,52],[50,92,30],[150,92,30],[62,52,30],[138,52,30],[100,34,32],[44,128,22],[156,128,22]].forEach(function(c){b+='<circle '+f+' cx="'+c[0]+'" cy="'+c[1]+'" r="'+c[2]+'"/>'});
return '<svg viewBox="'+(z?"40 20 120 150":"0 0 200 260")+'" aria-hidden="true">'+b+'<path '+sk+' d="M30 260C32 200 70 172 100 166C130 172 168 200 170 260Z"/><rect '+sk+' x="88" y="120" width="24" height="50"/><ellipse '+sk+' cx="100" cy="88" rx="33" ry="42"/>'+cap+'</svg>'}
P.forEach(function(h,i){var a=document.createElement("button");a.className="pc";a.type="button";
a.innerHTML='<div class="im">'+sv(h.t,h.c[0][1])+'</div><small>Nouveautés</small><b>'+h.n+'</b><span>dès '+fm(h.p)+'</span>';
a.addEventListener("click",function(){opm(i)});pg.appendChild(a)});
var mdl=document.getElementById("mdl"),mmain=document.getElementById("mmain"),mth=document.getElementById("mth"),mch=document.getElementById("mch");
function rend(){var h=P[cur],c=h.c[ci];mmain.innerHTML=sv(h.t,c[1],zm);mth.innerHTML="";
h.c.forEach(function(k,j){var b=document.createElement("button");b.type="button";b.className="th"+(!zm&&j==ci?" on":"");b.innerHTML=sv(h.t,k[1]);b.setAttribute("aria-label","Couleur "+k[0]);b.addEventListener("click",function(){ci=j;zm=false;rend()});mth.appendChild(b)});
var z=document.createElement("button");z.type="button";z.className="th"+(zm?" on":"");z.innerHTML=sv(h.t,c[1],true);z.setAttribute("aria-label","Vue détaillée");z.addEventListener("click",function(){zm=true;rend()});mth.appendChild(z);
document.getElementById("mcl").textContent=c[0];mch.innerHTML="";
L.forEach(function(l,j){var b=document.createElement("button");b.type="button";b.className="chip"+(j==li?" on":"");b.textContent=l[0];b.addEventListener("click",function(){li=j;rend()});mch.appendChild(b)});
var pr=h.p+L[li][1];document.getElementById("mpr").textContent=fm(pr);
lm.p="Bonjour Ladies Luxury, je souhaite commander la perruque « "+h.n+" », couleur "+c[0]+", longueur "+L[li][0]+" ("+fm(pr)+").";document.getElementById("mwa").href=WA}
function opm(i){cur=i;ci=0;li=0;zm=false;document.getElementById("mn").textContent=P[i].n;document.getElementById("md").textContent=P[i].d;rend();mdl.classList.add("on");document.body.style.overflow="hidden";document.getElementById("mx").focus()}
function cm(){mdl.classList.remove("on");document.body.style.overflow=""}
document.getElementById("mx").addEventListener("click",cm);document.getElementById("mrd").addEventListener("click",cm);
mdl.addEventListener("click",function(e){if(e.target==mdl)cm()});
addEventListener("keydown",function(e){if(e.key=="Escape")cm()});
document.getElementById("abimg").src=document.querySelector(".sphoto").src;
var hb=document.getElementById("hb"),dr=document.getElementById("drawer"),sm=document.getElementById("scrim");
function dt(o){dr.classList.toggle("open",o);sm.classList.toggle("on",o);hb.setAttribute("aria-expanded",o)}
hb.addEventListener("click",function(){dt(true)});sm.addEventListener("click",function(){dt(false)});
dr.querySelectorAll("a,button").forEach(function(a){a.addEventListener("click",function(){dt(false)})});
addEventListener("keydown",function(e){if(e.key=="Escape")dt(false)});
var nf=document.getElementById("nf"),nok=document.getElementById("nok");
nf.addEventListener("submit",function(e){e.preventDefault();
var g=function(i){return document.getElementById(i)},n=g("nn").value.trim(),t=g("nt").value.trim(),m=g("ne").value.trim(),er=g("nerr"),a=g("c1").checked,b=g("c2").checked;
if(!n||!t||!(a||b)){er.textContent=(!n||!t)?"Renseignez votre prénom et votre téléphone.":"Choisissez au moins une option.";er.style.display="block";return}
er.style.display="none";var w=[];if(a)w.push("les réassortiments");if(b)w.push("les nouveaux produits");
var msg="Bonjour Ladies Luxury, je souhaite être informée de : "+w.join(" et ")+". Prénom : "+n+". Téléphone : "+t+(m?". E-mail : "+m:"")+".";
g("nwa").href=WA;lm.n=msg;nf.style.display="none";nok.classList.add("show")});
function cpy(t){var fb=function(){var x=document.createElement("textarea");x.value=t;document.body.appendChild(x);x.select();try{document.execCommand("copy")}catch(e){}x.remove()};
try{if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(t).catch(fb)}else{fb()}}catch(e){fb()}}
[["wa","r"],["nwa","n"],["mwa","p"]].forEach(function(x){var b=document.getElementById(x[0]),h=document.createElement("small");h.className="hn";h.textContent="Votre message est copié automatiquement : collez-le dans la conversation WhatsApp.";b.parentNode.insertBefore(h,b.nextSibling);b.addEventListener("click",function(){cpy(lm[x[1]]||"")})});
})();