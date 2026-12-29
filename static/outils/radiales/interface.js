"use strict";
const $=id=>document.getElementById(id);
const fmt=(v,k=2)=>Number(v).toLocaleString("fr-FR",{maximumFractionDigits:k});
const db=v=>(v>0?"+":"")+fmt(v)+" dB";
const R=window.Radiales;let current=null;
const el=(tag,attrs,text)=>{const a=document.createElementNS("http://www.w3.org/2000/svg",tag);Object.entries(attrs).forEach(([k,v])=>a.setAttribute(k,v));if(text!==undefined)a.textContent=text;return a;};
const append=(svg,tag,attrs,text)=>svg.append(el(tag,attrs,text));
const row=(target,vals)=>{const tr=document.createElement("tr");for(const v of vals){const td=document.createElement("td");td.textContent=v;tr.append(td)}target.append(tr)};
const input=()=>{
 const ids=["n1","l1","n2","l2","budget","reserve","arc"];
 if(ids.some(id=>$(id).value===""))throw Error("Complétez tous les champs.");
 return {groups:[{n:+$("n1").value,l:+$("l1").value},{n:+$("n2").value,l:+$("l2").value}],budget:+$("budget").value,reserve:+$("reserve").value,arc:+$("arc").value};
};
function drawPlan(p){
 const svg=$("map");svg.replaceChildren();let c=180,scale=145/p.max;
 const step=p.max<=3?.5:p.max<=8?1:p.max<=18?2:5;
 for(let r=step;r<=p.max+.001;r+=step)append(svg,"circle",{cx:c,cy:c,r:r*scale,fill:"none",stroke:"var(--border)","stroke-dasharray":"3 3"});
 p.wires.forEach(w=>{const a=w.angle*Math.PI/180;append(svg,"line",{x1:c,y1:c,x2:c+Math.cos(a)*w.l*scale,y2:c+Math.sin(a)*w.l*scale,stroke:w.group===0?"var(--teal)":"var(--orange)","stroke-width":p.n>64?1:1.6,"stroke-linecap":"round"})});
 append(svg,"circle",{cx:c,cy:c,r:7,fill:"currentColor"});append(svg,"circle",{cx:c,cy:c,r:2.4,fill:"var(--panel)"});
 append(svg,"text",{x:180,y:345,"text-anchor":"middle","font-size":"13",fill:"currentColor"},fmt(p.max)+" m (rayon maximal)");
}
function render(){
 try{
 const i=input(),p=R.plan(i.groups,i.budget,i.reserve,i.arc);current={...p,...i};$("error").hidden=true;$("export").disabled=false;
 $("arcLabel").textContent=i.arc+"°";$("total").textContent=fmt(p.total)+" m";$("needed").textContent=fmt(p.needed)+" m";
 $("remaining").textContent=fmt(p.remaining)+" m";$("remaining").classList.toggle("negative",p.remaining<0);
 $("count").textContent=p.n;$("lugs").textContent=p.cosse;$("diameter").textContent=fmt(p.envelope)+" m";$("angle").textContent=p.angle===null?"—":fmt(p.angle)+"°";
 drawPlan(p);$("comparison").replaceChildren();for(const n of [8,16,24,32,48,64]){const l=R.wireLengthForBudget(i.budget,n,i.reserve);row($("comparison"),[n,fmt(l)+" m",Math.ceil(n/4),fmt(l*2)+" m"])}
 $("bands").replaceChildren();for(const [band,f] of R.BANDS){const q=R.quarterWave(f);row($("bands"),[band,fmt(f,3)+" MHz",fmt(q)+" m",fmt(i.groups[0].l/(q*4),3)+" λ",i.groups[1].n?fmt(i.groups[1].l/(q*4),3)+" λ":"—"])}
 }catch(e){current=null;$("export").disabled=true;$("error").hidden=false;$("error").textContent=e.message;for(const id of ["total","needed","remaining","count","lugs","diameter","angle"])$(id).textContent="—";$("map").replaceChildren();$("comparison").replaceChildren();$("bands").replaceChildren();}
}
function preset(){const v=$("preset").value;if(v==="custom")return;const [n,l,n2,l2]=v.split(",");$("n1").value=n;$("l1").value=l;$("n2").value=n2;$("l2").value=l2;render()}
function drawChart(){
 const svg=$("chart");svg.replaceChildren();const X=i=>70+i*145,Y=v=>245-v*45;
 for(let y=0;y<=5;y++){append(svg,"line",{x1:55,x2:520,y1:Y(y),y2:Y(y),stroke:"var(--border)"});append(svg,"text",{x:43,y:Y(y)+4,"text-anchor":"end","font-size":"13",fill:"currentColor"},y+" dB")}
 for(const [k,col] of [["long","var(--navy)"],["short","var(--teal)"]]){append(svg,"polyline",{points:R.MESURES_40.map((v,i)=>X(i)+","+Y(v[k])).join(" "),stroke:col,fill:"none","stroke-width":"3"});R.MESURES_40.forEach((v,i)=>append(svg,"circle",{cx:X(i),cy:Y(v[k]),r:5,fill:col}));}
 R.MESURES_40.forEach((v,i)=>append(svg,"text",{x:X(i),y:270,"text-anchor":"middle","font-size":"14",fill:"currentColor"},v.n));append(svg,"text",{x:285,y:295,"text-anchor":"middle","font-size":"13",fill:"currentColor"},"Nombre de radiales");
}
function measure(){const a=R.MESURES_40.find(v=>v.n===+$("refN").value),b=R.MESURES_40.find(v=>v.n===+$("targetN").value),s=$("series").value,p=+$("power").value;const d=b[s]-a[s];if(!Number.isFinite(p)||p<1||p>10000){$("delta").textContent=$("eq").textContent=$("ratio").textContent="—";return}$("delta").textContent=db(d);$("eq").textContent=fmt(R.powerEquivalent(p,d))+" W";$("ratio").textContent=fmt(R.powerEquivalent(1,d))+" ×"}
document.querySelectorAll(".tab").forEach(b=>b.addEventListener("click",()=>{document.querySelectorAll(".tab").forEach(a=>{const active=a===b;a.classList.toggle("active",active);a.setAttribute("aria-pressed",active)});for(const id of ["geometry","measure"])$(id).hidden=b.dataset.tab!==id}));
$("preset").addEventListener("change",preset);
for(const id of ["n1","l1","n2","l2","budget","reserve","arc"])$(id).addEventListener("input",()=>{if(["n1","l1","n2","l2"].includes(id))$("preset").value="custom";render()});
$("reset").addEventListener("click",()=>{$("preset").value="32,6,0,5";$("budget").value=200;$("reserve").value=4;$("arc").value=360;preset()});
$("export").addEventListener("click",()=>{if(!current)return;const csv=["n;groupe;longueur_m;angle_deg",...current.wires.map((w,i)=>[i+1,w.group===0?"A":"B",w.l.toFixed(2),w.angle.toFixed(3)].join(";"))].join("\r\n");const url=URL.createObjectURL(new Blob(["\uFEFF"+csv],{type:"text/csv;charset=utf-8"}));const a=document.createElement("a");a.href=url;a.download="plan-radiales-f4egm.csv";a.click();setTimeout(()=>URL.revokeObjectURL(url),2000)});
for(const id of ["power","series","refN","targetN"])$(id).addEventListener("input",measure);
for(const v of R.MESURES_40)row($("data40"),[v.n,db(v.long),db(v.short)]);
for(const v of R.MULTI)row($("multi"),[v.id+" : "+v.label,...v.d.map(db)]);
render();measure();drawChart();
// Ajuste la hauteur de l'iframe Hugo lorsque celle-ci est sur la même origine.
if(window.parent!==window&&typeof ResizeObserver!=="undefined"){
 const resize=()=>window.parent.postMessage({type:"f4egm-radiales-size",height:Math.ceil(document.querySelector("main").getBoundingClientRect().height+8)},window.location.origin);
 new ResizeObserver(resize).observe(document.querySelector("main"));resize();
}
