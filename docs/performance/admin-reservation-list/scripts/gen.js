// 테스트 데이터 생성 (난수 시드 고정). node gen.js <건수> <년수> <출력폴더> <rooms.tsv>
const fs=require('fs');const[,,Ns,Ys,out,roomsF]=process.argv;const N=+Ns,Y=+Ys;
let s=20261214;const rnd=()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const pick=w=>{let x=rnd()*w.reduce((a,b)=>a+b[1],0);for(const[v,p]of w){if((x-=p)<0)return v}return w[w.length-1][0]};
const rooms={};for(const l of fs.readFileSync(roomsF,'utf8').trim().split(/\r?\n/)){const[p,st,r,o,price]=l.split('\t');(rooms[p]??=[]).push({st,r,o,price:+price})}
const progW=[[8,20],[1,15],[3,12],[2,7],[9,7],[10,6],[4,5],[11,5],[5,4],[6,4],[7,4],[12,4],[13,3],[14,2],[15,2]].filter(x=>rooms[x[0]]);
const L=[...'김이박최정강조윤장임한오서신권황안송전홍'],F=[...'민서지현수영은준하윤우진성재예도승유채원'];
const U=Math.round(N/3.3);const hash=process.env.HASH;const u=[`1\tadmin@verify.test\t${hash}\t관리자\t010-0000-0000\t1990-01-01\t워키지\tadmin`,`2\trare@verify.test\t${hash}\t남궁보람\t010-0000-0001\t1990-01-01\t테스트\tuser`];
for(let i=3;i<=U+2;i++)u.push(`${i}\tu${i}@verify.test\tx\t${L[rnd()*L.length|0]}${F[rnd()*F.length|0]}${F[rnd()*F.length|0]}\t010-${1000+(rnd()*9000|0)}-${1000+(rnd()*9000|0)}\t${1970+(rnd()*33|0)}-0${1+(rnd()*9|0)}-1${rnd()*9|0}\t회사${1+(rnd()*(U/6)|0)}\tuser`);
const rare=new Set([.2,.5,.8].map(x=>Math.round(N*x)));
const end=Date.UTC(2026,11,14,18,0,0),span=Y*365*864e5;const iso=t=>new Date(t).toISOString().slice(0,19).replace('T',' ');
const R=[];let day='',seq=0;
for(let i=1;i<=N;i++){const t=end-span+span*i/N;const age=(end-t)/864e5;const d=iso(t).slice(0,10).replace(/-/g,'');if(d!==day){day=d;seq=0}seq++;
 const st=age<=14?pick([['waiting_payment',60],['approved',15],['confirmed',15],['rejected',5],['cancelled',5]]):pick([['confirmed',80],['cancelled',12],['rejected',5],['waiting_payment',2],['cancel_requested',1]]);
 const p=pick(progW),rm=rooms[p][rnd()*rooms[p].length|0];const s0=t+(14+rnd()*46)*864e5;const a=iso(s0).slice(0,10),b=iso(s0+(1+(rnd()*4|0))*864e5).slice(0,10);const n=pick([[1,40],[2,35],[3,15],[4,10]]);
 R.push([i,rare.has(i)?2:3+(rnd()*U|0),p,rm.st,rm.r,rm.o,`${day}-${String(seq).padStart(9,'0')}`,a+' 15:00:00',b+' 11:00:00',st,iso(t),iso(t),rm.price*n,n].join('\t'))}
fs.writeFileSync(out+'/users.tsv',u.join('\n')+'\n');fs.writeFileSync(out+'/res.tsv',R.join('\n')+'\n');console.log(N,'예약',u.length,'사용자');
