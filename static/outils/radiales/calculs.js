/* F4EGM — calculs géométriques et données expérimentales. Aucun modèle RF. */
(function(root,factory){const api=factory();if(typeof module==="object"&&module.exports)module.exports=api;else root.Radiales=api;})(typeof globalThis!=="undefined"?globalThis:this,function(){
"use strict";
const MESURES_40 = [{n:4,long:0,short:3.08},{n:8,long:2.26,short:3.68},{n:16,long:3.76,short:3.95},{n:32,long:4.16,short:4.04}];
const MULTI = [
 {id:"C7",label:"4 × 10,06 m",d:[-3.2,-1.8,-2.6,-3.8]},
 {id:"C6",label:"8 × 10,06 m",d:[0.1,-0.6,-1.1,-1.3]},
 {id:"C2",label:"16 multibandes (réf.)",d:[0,0,0,0]},
 {id:"C3",label:"32 multibandes",d:[0.2,0.3,0.3,0]},
 {id:"C5",label:"16 × 10,06 m",d:[0.4,0.5,0.2,-0.5]},
 {id:"C4",label:"32 × 10,06 m",d:[0.9,1,0.8,0.4]}];
const BANDS=[["80 m",3.65],["40 m",7.1],["30 m",10.125],["20 m",14.2],["17 m",18.1],["15 m",21.2],["12 m",24.95],["10 m",28.5]];
function validGroup(g){return Number.isInteger(g.n)&&g.n>=0&&g.n<=128&&Number.isFinite(g.l)&&g.l>=0.5&&g.l<=40;}
function plan(groups,budget=200,reserve=0,arc=360){
 if(!Array.isArray(groups)||!groups.length||!groups.every(validGroup))throw new Error("Groupes invalides");
 if(!Number.isFinite(budget)||budget<0||!Number.isFinite(reserve)||reserve<0||reserve>100||!Number.isFinite(arc)||arc<30||arc>360)throw new Error("Paramètres invalides");
 const active=groups.map((g,index)=>({...g,index})).filter(g=>g.n>0);const n=active.reduce((a,g)=>a+g.n,0);if(n<1||n>128)throw new Error("Choisir 1 à 128 radiales");
 const total=active.reduce((a,g)=>a+g.n*g.l,0), max=Math.max(...active.map(g=>g.l)), min=Math.min(...active.map(g=>g.l));
 // Interleave groups as evenly as possible using largest cumulative deficit.
 let used=active.map(()=>0);const wires=[];
 for(let i=0;i<n;i++){let k=-1,best=-Infinity;for(let j=0;j<active.length;j++){if(used[j]>=active[j].n)continue;const score=(i+1)*active[j].n/n-used[j];if(score>best){best=score;k=j;}}used[k]++;const angle=(arc===360?i*360/n:n===1?arc/2:i*arc/(n-1))-arc/2;wires.push({group:active[k].index,l:active[k].l,angle});}
 const angle=n===1?null:arc===360?360/n:arc/(n-1);
 return {n,total,max,min,envelope:2*max,cosse:Math.ceil(n/4),angle,budget,needed:total*(1+reserve/100),remaining:budget-total*(1+reserve/100),wires};
}
function wireLengthForBudget(budget,n,reserve=0){if(!Number.isFinite(budget)||budget<0||!Number.isInteger(n)||n<1||!Number.isFinite(reserve)||reserve<0)throw new Error("Budget invalide");return budget/(1+reserve/100)/n;}
function powerEquivalent(p,db){if(!Number.isFinite(p)||p<0||!Number.isFinite(db))throw new Error("Puissance invalide");return p*10**(db/10);}
function quarterWave(f){if(!Number.isFinite(f)||f<=0)throw new Error("Fréquence invalide");return 299.792458/(4*f);}
return {MESURES_40,MULTI,BANDS,plan,wireLengthForBudget,powerEquivalent,quarterWave};
});
