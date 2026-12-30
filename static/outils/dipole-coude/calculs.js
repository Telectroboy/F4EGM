/* F4EGM — modèle à courant prescrit. Aucune dépendance. */
(function(root,factory){const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;else root.Dipole=api;})(typeof globalThis!=='undefined'?globalThis:this,()=>{
'use strict';
const C=299.792458, R=Math.PI/180, db=x=>10*Math.log10(Math.max(x,1e-12));
function geometry(f,L,W,mode='u',h=10){
 if(![f,L,W,h].every(Number.isFinite)||f<=0||L<=0||W<=0||W>L||h<0)throw Error('Dimensions invalides.');
 const t=(L-W)/2, z=mode==='down'?h-t:h;
 if(z<0)throw Error('Les extrémités se trouveraient sous le sol.');
 const y=mode==='down'||mode==='straight'?0:t, w=mode==='straight'?L:W;
 return {f,L,W:w,t:mode==='straight'?0:t,h,mode,lambda:C/f,points:[[-w/2,mode==='zigzag'?-y:y,z],[-w/2,0,h],[w/2,0,h],[w/2,y,z]],minHeight:z};
}
function segments(g,n=180){
 const p=g.points, out=[];let s=0;
 for(let a=0;a<3;a++){
  const start=p[a],end=p[a+1],d=end.map((x,i)=>x-start[i]),len=Math.hypot(...d);if(len<1e-10)continue;
  const count=Math.max(1,Math.ceil(n*len/g.L));
  for(let j=0;j<count;j++){
   const u=(j+.5)/count,arc=s+u*len-g.L/2,I=Math.cos(Math.PI*arc/g.L);
   out.push({p:start.map((x,i)=>x+u*d[i]),v:d.map(x=>x*I/count)});
  }s+=len;
 }
 return out;
}
function direction(az,el){return [Math.cos(el*R)*Math.cos(az*R),Math.cos(el*R)*Math.sin(az*R),Math.sin(el*R)];}
function intensity(segs,k,n,ground=false){
 let re=[0,0,0],im=[0,0,0];
 for(const {p,v} of segs){
  let a=k*(n[0]*p[0]+n[1]*p[1]+n[2]*p[2]),co=Math.cos(a),si=Math.sin(a);
  for(let j=0;j<3;j++){re[j]+=v[j]*co;im[j]+=v[j]*si;}
  if(ground){a=k*(n[0]*p[0]+n[1]*p[1]-n[2]*p[2]);co=Math.cos(a);si=Math.sin(a);for(let j=0;j<3;j++){const vj=v[j]*(j===2?1:-1);re[j]+=vj*co;im[j]+=vj*si;}}
 }
 let dr=0,di=0,mag=0;for(let j=0;j<3;j++){dr+=re[j]*n[j];di+=im[j]*n[j];mag+=re[j]**2+im[j]**2;}
 return Math.max(0,mag-dr*dr-di*di);
}
function solve(g,ground=false,n=180,nu=44,na=72){
 if(ground&&g.minHeight<=0)throw Error('En sol parfait, chaque fil doit être au-dessus du plan.');
 const segs=segments(g,n),k=2*Math.PI/g.lambda;
 const field=(az,el)=>intensity(segs,k,direction(az,el),ground);
 let sum=0,peak=0;for(let i=0;i<nu;i++){const u=(ground?0:-1)+(i+.5)*(ground?1:2)/nu,el=Math.asin(u)/R;for(let j=0;j<na;j++){const val=field(j*360/na,el);sum+=val;peak=Math.max(peak,val);}}
 const norm=(ground?2:1)/(sum/(nu*na)), dir=(az,el)=>db(norm*field(az,el));
 // Inclure l'horizon et le zénith; grille indicative, pas optimisation continue.
 for(let el=ground?0:-90;el<=90;el+=2)for(let az=0;az<360;az+=5)peak=Math.max(peak,field(az,el));
 return {dir,peak:db(norm*peak),norm};
}
function mismatch(r,x,z=50){if(!(r>0&&z>0&&Number.isFinite(x)))return null;const p=((r-z)**2+x*x)/((r+z)**2+x*x),a=Math.sqrt(p);return {swr:(1+a)/(1-a),reflected:p,loss:-db(1-p)};}
function analyse(o){
 const g=geometry(o.f,o.L,o.W,o.mode,o.h), ref=geometry(o.f,o.L,o.L,'straight',o.h),a=solve(g,o.ground),b=solve(ref,o.ground),p=g.W/g.L;
 return {g,p,Icorner:Math.cos(Math.PI*p/2),intI:Math.sin(Math.PI*p/2),intI2:p+Math.sin(Math.PI*p)/Math.PI,a,b,deltaPeak:a.peak-b.peak,deltaDir:a.dir(o.az,o.el)-b.dir(o.az,o.el)};
}
return {C,db,geometry,segments,direction,intensity,solve,mismatch,analyse};
});
