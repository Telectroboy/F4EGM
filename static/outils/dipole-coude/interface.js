'use strict';
const $=id=>document.getElementById(id), num=id=>Number($(id).value), fmt=(x,n=2)=>Number(x).toLocaleString('fr-FR',{minimumFractionDigits:n,maximumFractionDigits:n}), signed=x=>(x>=0?'+':'')+fmt(x);
let last;
function path(points){return points.map((p,i)=>(i?'L':'M')+p[0].toFixed(2)+','+p[1].toFixed(2)).join(' ');}
function drawGeometry(g){
 const down=g.mode==='down',pts=g.points.map(p=>[p[0],down?p[2]:p[1]]),xs=pts.map(p=>p[0]),ys=pts.map(p=>p[1]),minX=Math.min(...xs),maxX=Math.max(...xs),minY=Math.min(...ys),maxY=Math.max(...ys);
 const scale=Math.min(500/(maxX-minX||1),140/(maxY-minY||1)), map=p=>[300+(p[0]-(minX+maxX)/2)*scale,105-(p[1]-(minY+maxY)/2)*scale],pp=pts.map(map),feed=map([0,down?g.h:0]);
 let grid='';for(let i=40;i<=560;i+=40)grid+='<line x1="'+i+'" y1="10" x2="'+i+'" y2="200" stroke="#edf2f4"/>';
 $('geometry').innerHTML='<svg viewBox="0 0 600 235" role="img" aria-label="Schéma coté du dipôle"><rect width="600" height="235" rx="8" fill="#f8fbfc"/>'+grid+'<path d="'+path(pp)+'" fill="none" stroke="#00695c" stroke-width="5" stroke-linecap="round"/><circle cx="'+feed[0]+'" cy="'+feed[1]+'" r="7" fill="#fff" stroke="#065a79" stroke-width="3"/><g fill="#234457" font-size="15" text-anchor="middle"><text x="300" y="221">'+fmt(g.W)+' m horizontal · '+fmt(g.t)+' m par extrémité · '+(down?'vue de côté':'vue du dessus')+'</text></g></svg>';
}
function polar(id,funA,funB,peak){
 const c=145,r=104,min=peak-30,point=(angle,v)=>{const a=angle*Math.PI/180,rad=r*Math.max(0,Math.min(1,(v-min)/30));return[c+rad*Math.sin(a),c-rad*Math.cos(a)];}, rings=[0,-10,-20,-30].map(d=>'<circle cx="145" cy="145" r="'+(r*(1+d/30))+'" fill="none" stroke="#d4e0e5"/><text x="150" y="'+(145-r*(1+d/30)+12)+'" font-size="10" fill="#607482">'+fmt(peak+d,0)+'</text>').join('');
 const a=[],b=[];for(let i=0;i<=360;i+=2){a.push(point(i,funA(i)));b.push(point(i,funB(i)));}
 $(id).innerHTML='<svg viewBox="0 0 290 290" role="img" aria-label="Diagramme comparatif de directivité en dBi">'+rings+'<path d="M145 41V249M41 145H249" stroke="#c3d1d8" fill="none"/><g font-size="12" text-anchor="middle" fill="#455b6a"><text x="145" y="25">0°</text><text x="269" y="149">90°</text><text x="145" y="274">180°</text><text x="20" y="149">270°</text></g><path d="'+path(b)+'" stroke="#65798c" stroke-dasharray="6 4" stroke-width="2.1" fill="none"/><path d="'+path(a)+'" stroke="#00695c" stroke-width="2.7" fill="none"/></svg>';
}
function tuning(){
 if(!last)return;const m=num('measured'),x=Dipole.mismatch(num('res'),num('react')),g=last.g;
 if(!(m>0)||!x){$('tuning').textContent='Saisir une fréquence et une résistance positives.';return;}
 const next=g.L*m/g.f,change=(next-g.L)/2;
 $('tuning').textContent='Longueur corrigée ≈ '+fmt(next,3)+' m · '+(change>=0?'ajouter':'retirer')+' environ '+fmt(Math.abs(change)*100,1)+' cm par bras · ROS 50 Ω : '+fmt(x.swr)+' · puissance réfléchie : '+fmt(100*x.reflected,1)+' % · perte de désadaptation : '+fmt(x.loss)+' dB.';
}
function refresh(){
 try{const o={f:num('f'),L:num('L'),W:$('mode').value==='straight'?num('L'):num('W'),mode:$('mode').value,h:num('h'),ground:$('ground').value==='true',az:num('az'),el:num('el')};if(o.f<1.8||o.f>30||o.el<0||o.el>90||o.az<0||o.az>360)throw Error('Fréquence 1,8–30 MHz, azimut 0–360°, élévation 0–90°.');last=Dipole.analyse(o);const {g,a,b}=last,peak=Math.max(a.peak,b.peak);
 const vals=[['Extrémité, chacune',fmt(g.t)+' m'],['Longueur d’onde',fmt(g.lambda)+' m'],['Directivité maximale',fmt(a.peak)+' dBi'],['Écart du maximum',signed(last.deltaPeak)+' dB'],['Écart dans la direction',signed(last.deltaDir)+' dB'],['Courant au coude / centre',fmt(last.Icorner*100,1)+' %']];
 $('metrics').innerHTML=vals.map(([label,value])=>'<div class="metric"><strong>'+value+'</strong><span>'+label+'</span></div>').join('');
 drawGeometry(g);$('aztitle').textContent='Azimut à '+o.el+'° d’élévation';$('eltitle').textContent='Élévation à l’azimut '+o.az+'°';
 polar('azplot',x=>a.dir(x,o.el),x=>b.dir(x,o.el),peak);
 // Convention polaire : 0° zénith, 90° horizon vers azimut choisi; sous-sol masqué en PEC.
 const elfun=(solver,x)=>{const e=90-x;const el=Math.asin(Math.sin(e*Math.PI/180))*180/Math.PI;const az=(x<=180?o.az:o.az+180);return o.ground&&el<-.001?peak-30:solver.dir(az,el);};
 polar('elplot',x=>elfun(a,x),x=>elfun(b,x),peak);
 $('warning').textContent='Hauteur minimale : '+fmt(g.minHeight)+' m. '+(Math.abs(g.L/g.lambda-.5)>.06?'Longueur éloignée de λ/2 : modèle de courant particulièrement incertain. ':'')+'Le modèle ne calcule ni rendement réel ni résonance. Garder les extrémités et les conducteurs hors de portée ; vérifier séparément l’exposition RF.';$('error').textContent='';tuning();
 }catch(e){last=null;$('error').textContent=e.message;$('metrics').innerHTML='';$('geometry').innerHTML='';$('azplot').innerHTML='';$('elplot').innerHTML='';$('warning').textContent='';$('tuning').textContent='';}
}
$('form').addEventListener('submit',e=>{e.preventDefault();refresh();});
$('estimate').addEventListener('click',()=>{$('L').value=(143/num('f')).toFixed(4);if(num('W')>num('L'))$('W').value=$('L').value;refresh();});
$('reset').addEventListener('click',()=>{for(const [id,value] of Object.entries({f:7.1,L:20.1168,W:12.192,mode:'u',h:10,ground:'false',az:90,el:45}))$(id).value=value;refresh();});
for(const id of ['measured','res','react'])$(id).addEventListener('input',tuning);
refresh();

if (window.parent !== window && typeof ResizeObserver !== 'undefined') {
  new ResizeObserver(() => {
    window.parent.postMessage({type:'dipole-size',height:Math.ceil(document.body.getBoundingClientRect().height)+8},location.origin);
  }).observe(document.body);
}
