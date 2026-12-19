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
var pg=document.getElementById("pg"),cats=document.getElementById("cats"),subs=document.getElementById("subs"),emp=document.getElementById("emp"),
gid=function(i){return document.getElementById(i)},q=function(t){return t.replace(/"/g,"&quot;")},
P=[
{n:"Ombré marron 12\"",c:"lace",s:"closure",p:120000,nv:1,img:["images/ombre-marron-12-1.jpg","images/ombre-marron-12-2.jpg","images/ombre-marron-12-3.jpg"],
sp:[["Longueur","12 pouces (≈ 30 cm)"],["Poids","300 g, double drawn (DD)"],["Cheveux","Virgin hair chinois"],["Couleur","Ombré marron"],["Lace","6x6 HD, closure"]],
d:"Perruque lace closure en cheveux vierges chinois, ombré marron. Le double drawn et les 300 g donnent un volume plein jusqu’aux pointes, et la dentelle HD 6x6 se fond discrètement avec la peau."},
{n:"Ombré rouge 10\"",c:"lace",s:"closure",p:95000,nv:1,img:["images/ombre-rouge-10-1.jpg","images/ombre-rouge-10-2.jpg","images/ombre-rouge-10-3.jpg"],
sp:[["Longueur","10 pouces (≈ 25 cm)"],["Poids","300 g, double drawn (DD)"],["Cheveux","Virgin hair chinois"],["Couleur","Ombré rouge"],["Lace","6x6 HD, closure"]],
d:"Carré court lace closure en cheveux vierges chinois, ombré rouge. Le double drawn et les 300 g donnent un volume généreux, et la dentelle HD 6x6 reste discrète sur la peau."},
{n:"Noir naturel 10\"",c:"lace",s:"closure",p:88000,nv:1,img:["images/noir-naturel-10-1.jpg","images/noir-naturel-10-2.jpg","images/noir-naturel-10-3.jpg"],
sp:[["Longueur","10 pouces (≈ 25 cm)"],["Poids","200 g, double drawn (DD)"],["Cheveux","Virgin hair chinois"],["Couleur","Noir naturel (1B)"],["Lace","6x6 HD, closure"]],
d:"Carré court lace closure en cheveux vierges chinois, noir naturel 1B. Des ondulations souples, des cheveux double drawn et une dentelle HD 6x6 discrète."}
],
CT={lace:"Lace",perruque:"Perruque",tissage:"Tissage"},ST={closure:"Closure",frontale:"Frontale"},fc="tout",fs="tout",cur=0,gi=0;
function fm(n){return n==null?"À venir":n.toString().replace(/\B(?=(\d{3})+(?!\d))/g," ")+" F"}
function lab(h){return CT[h.c]+(h.s?" · "+ST[h.s]:"")}
function draw(){pg.innerHTML="";var n=0;P.forEach(function(h,i){
if(fc!="tout"&&h.c!=fc)return;if(fc=="lace"&&fs!="tout"&&h.s!=fs)return;n++;
var a=document.createElement("button");a.className="pc";a.type="button";
a.innerHTML='<div class="im"><img src="'+h.img[0]+'" alt="'+q(h.n)+'" loading="lazy">'+(h.nv?'<span class="bdg">Nouveau</span>':'')+'</div><small>'+lab(h)+'</small><b>'+h.n+'</b><span>'+fm(h.p)+'</span>';
a.addEventListener("click",function(){opm(i)});pg.appendChild(a)});emp.hidden=n>0}
function on(box,btn){[].forEach.call(box.children,function(x){x.classList.toggle("on",x==btn)})}
cats.addEventListener("click",function(e){var b=e.target.closest(".cat");if(!b)return;fc=b.dataset.c;fs="tout";on(cats,b);subs.hidden=fc!="lace";on(subs,subs.children[0]);draw()});
subs.addEventListener("click",function(e){var b=e.target.closest(".sb");if(!b)return;fs=b.dataset.s;on(subs,b);draw()});
draw();
var mdl=gid("mdl"),mmain=gid("mmain"),mth=gid("mth");
function rend(){var h=P[cur];mmain.innerHTML='<img src="'+h.img[gi]+'" alt="'+q(h.n)+'">';mth.innerHTML="";
h.img.forEach(function(s,j){var b=document.createElement("button");b.type="button";b.className="th"+(j==gi?" on":"");b.innerHTML='<img src="'+s+'" alt="">';b.setAttribute("aria-label","Photo "+(j+1));b.addEventListener("click",function(){gi=j;rend()});mth.appendChild(b)})}
function opm(i){cur=i;gi=0;var h=P[i],w=gid("mwa");
gid("mn").textContent=h.n;gid("mk").textContent=lab(h);gid("mpr").textContent=fm(h.p);gid("md").textContent=h.d;
gid("msp").innerHTML=h.sp.map(function(r){return "<li><span>"+r[0]+"</span><span>"+r[1]+"</span></li>"}).join("");
if(h.p==null){w.textContent="Me prévenir sur WhatsApp";lm.p="Bonjour Ladies Luxury, je souhaite être prévenue de la disponibilité de la perruque « "+h.n+" »."}
else{w.textContent="Commander sur WhatsApp";lm.p="Bonjour Ladies Luxury, je souhaite commander la perruque « "+h.n+" » ("+fm(h.p)+")."}
w.href=WA;rend();mdl.classList.add("on");document.body.style.overflow="hidden";gid("mx").focus()}
function cm(){mdl.classList.remove("on");document.body.style.overflow=""}
gid("mx").addEventListener("click",cm);gid("mrd").addEventListener("click",cm);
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
