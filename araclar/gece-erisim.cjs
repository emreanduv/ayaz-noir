// Gece Yolu erişilebilirlik denetimi: 1923 bölümün hepsi kurulur, başlangıçtan çıkışa (Operasyon: hedefe, Gölge: sandığa) karo düzeyinde erişilir. Çalıştır: node araclar/gece-erisim.cjs
// 1923 bölümün hepsi: başlangıçtan çıkışa erişilebilir mi? (karo düzeyinde, tutucu kurallar)
const fs=require('fs'),vm=require('vm');const W=require('path').join(__dirname,'..','www','js')+'/';
const ctx={console,Math,JSON,Object,Array,LANG:'tr',SC:3,document:{createElement:()=>({getContext:()=>({})})}};vm.createContext(ctx);
const cz=fs.readFileSync(W+'cizim.js','utf8');const m1=cz.match(/function srand[\s\S]*?\n/)[0],m2=cz.match(/function hsh[\s\S]*?\n/)[0];
vm.runInContext(m1+m2+'var T=16;',ctx);
let bl=fs.readFileSync(W+'bolumler.js','utf8').replace("'use strict';",'').replace(/^const T=16;/m,'');vm.runInContext(bl.replace(/^const (\w+)=/gm,'var $1='),ctx);
let gc=fs.readFileSync(W+'gece.js','utf8').replace("'use strict';",'');vm.runInContext(gc.replace(/^const (\w+)=/gm,'var $1='),ctx);
const tile=(L,x,y)=>x<0||x>=L.w?'#':y<0?'.':y>=L.h?'X':L.g[y][x];
const solid=c=>c==='#';
const durulur=(L,x,y)=>{const c=tile(L,x,y);if(!(c==='#'||c==='='||(c==='H'&&tile(L,x,y-1)!=='H')))return false;return !solid(tile(L,x,y-1))&&!solid(tile(L,x,y-2));};
function dus(L,x,y){for(let yy=y;yy<L.h;yy++){if(durulur(L,x,yy))return yy;if(solid(tile(L,x,yy-1)))return -1;}return -1;}
function ara(L,sx,sy,hedef,jumpMax=3){const key=(x,y)=>x+','+y;const seen=new Set();const q=[[sx,sy]];seen.add(key(sx,sy));
 const ekle=(x,y)=>{if(x<0||x>=L.w||y<0||y>=L.h)return;const k=key(x,y);if(!seen.has(k)&&durulur(L,x,y)){seen.add(k);q.push([x,y]);}};
 while(q.length){const [x,y]=q.shift();if(hedef(x,y))return true;
  for(const d of[-1,1]){ // yürü / düş
   if(!solid(tile(L,x+d,y-1))&&!solid(tile(L,x+d,y-2))){if(durulur(L,x+d,y))ekle(x+d,y);else{const yy=dus(L,x+d,y);if(yy>0){ekle(x+d,yy);for(let k=2;k<=Math.min(4,1+(yy-y));k++){const xx=x+d*k;const y2=dus(L,xx,y-1);if(y2>0&&y2>=y)ekle(xx,y2);}}}}
   // zıpla
   for(let dx=1;dx<=4;dx++)for(let dy=-jumpMax-1;dy<=6;dy++){const xx=x+d*dx,yy=y+dy;if(!durulur(L,xx,yy))continue;const c=tile(L,xx,yy);
    if(dy<-jumpMax&&!(c==='='||(solid(c)&&dx<=2)))continue; if(dx===4&&dy<-1)continue;
    const top=Math.min(y,yy)-3;let ok=true;for(let k=0;k<=dx&&ok;k++){const cx=x+d*k;const bot=(k===dx?yy:Math.min(y,yy))-1;for(let r=Math.max(0,top);r<=bot;r++)if(solid(tile(L,cx,r))){ok=false;break;}}
    if(ok)ekle(xx,yy);}}
  // merdiven
  if(tile(L,x,y-1)==='H'||tile(L,x,y)==='H'){let yy=y;while(yy>0&&(tile(L,x,yy-1)==='H'))yy--;ekle(x,yy);let y2=y;while(tile(L,x,y2+1)==='H'&&y2<L.h)y2++;ekle(x,y2+1);}
  // ince zeminden in
  if(tile(L,x,y)==='='||tile(L,x,y)==='H'){const yy=dus(L,x,y+1);if(yy>0)ekle(x,yy);}
  // kanca: 5-6 sıra yukarıda kanca → boyunca git, istediğin yerde bırak
  for(const hy of[y-4,y-5,y-6]){for(const hx of[x-1,x,x+1]){if(tile(L,hx,hy)==='o'){let a=hx,b=hx;while(tile(L,a-1,hy)==='o')a--;while(tile(L,b+1,hy)==='o')b++;
     for(let k=a;k<=b;k++){const yy=dus(L,k,hy+2);if(yy>0)ekle(k,yy);}}}}}
 return false;}


/* ---- denetim ---- */
let hata=[],say={};
const N=process.argv[2]?process.argv.slice(2).map(Number):Array.from({length:1923},(_,i)=>i+1);
for(const n of N){ctx.geceNo=n;let L;try{L=ctx.geceKur(n);}catch(e){hata.push([n,'kur:'+e.message]);continue;}
 say[L.tur]=(say[L.tur]||0)+1;
 if(L.golge){for(const D of L.kapilar)for(let ty=D.ty0;ty<=D.ty1;ty++)L.g[ty][D.tx]='.';}
 const [sx,sy]=L.baslangic;if(!durulur(L,sx,sy)){hata.push([n,L.tur,'başlangıç']);continue;}
 const jm=L.golge?1:3;
 let hedef;
 if(L.cikis){const cx=Math.floor(L.cikis.x/16),cy=Math.round(L.cikis.y/16);hedef=(x,y)=>Math.abs(x-cx)<=1&&y===cy;}
 else if(L.kacisX){const kx=Math.floor(L.kacisX/16);hedef=(x,y)=>x>=kx-1;}
 else{hata.push([n,L.tur,'hedef yok']);continue;}
 if(!ara(L,sx,sy,hedef,jm))hata.push([n,L.tur,'çıkışa erişilemiyor']);
 // operasyon: hedef kişiye erişim
 const H=L.ents.find(e=>e.t==='hedef');if(H&&!ara(L,sx,sy,(x,y)=>Math.abs(x-H.x)<=1&&y===H.y))hata.push([n,L.tur,'hedef kişiye erişilemiyor']);
 if(L.golge){const sx2=Math.floor(L.sandik.x/16),sy2=Math.round(L.sandik.y/16);if(!ara(L,sx,sy,(x,y)=>Math.abs(x-sx2)<=1&&y===sy2,1))hata.push([n,'golge','sandık']);}
 for(const e of L.ents){if(solid(tile(L,e.x,e.y-1))||solid(tile(L,e.x,e.y-2)))hata.push([n,L.tur,'duvarda kişi '+e.t+' '+e.x+','+e.y]);}
}
console.log('türler',JSON.stringify(say));console.log('hata',hata.length);console.log(hata.slice(0,40).map(h=>h.join(' ')).join('\n'));
process.exitCode=hata.length?1:0;
