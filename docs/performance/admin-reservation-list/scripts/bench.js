// node bench.js <db> <check|run>   앱(18080)이 해당 DB로 떠 있어야 함
const http=require('http'),fs=require('fs'),path=require('path'),{execFileSync}=require('child_process');
const[,,DB,MODE='run']=process.argv;const OUT=path.join(__dirname,'..','results');
const sql=q=>execFileSync('docker',['exec','-i','wk-measure-mysql','mysql','--default-character-set=utf8mb4','-uroot','-pverify','-N','--raw',DB],{input:q,stdio:['pipe','pipe','ignore'],maxBuffer:1e8}).toString().trim();
const agent=new http.Agent({keepAlive:true,maxSockets:1});let token='';
const call=(p,body)=>new Promise((ok,no)=>{const t=process.hrtime.bigint();const r=http.request({host:'127.0.0.1',port:18080,path:p,agent,method:body?'POST':'GET',headers:{...(token&&{Authorization:'Bearer '+token,Cookie:'accessToken='+token}),...(body&&{'Content-Type':'application/json'})}},s=>{let b='';s.setEncoding('utf8');s.on('data',d=>b+=d);s.on('end',()=>{const ms=Number(process.hrtime.bigint()-t)/1e6;s.statusCode===200?ok({ms,b}):no(Error(p+' '+s.statusCode+' '+b.slice(0,200)))})});r.on('error',no);r.end(body&&JSON.stringify(body))});
const SC={all:{n:'전체 목록',w:'1=1'},wait:{n:'결제 대기',st:'waiting_payment',w:"r.status='waiting_payment'"},common:{n:'흔한 키워드',k:'제주',w:"p.program_title like '%제주%'"},rare:{n:'희귀 키워드',k:'남궁보람',w:"u.user_name like '%남궁보람%'"}};
function cells(){const c=[];for(const[s,v]of Object.entries(SC)){const J='from tb_reservation r join tb_users u using(user_id) join tb_program p using(program_id) where '+v.w;const total=+sql('select count(*) '+J);
 const full=Math.max(1,Math.floor(total/20));const pos=s==='rare'?[['첫',0]]:[['첫',0],['중간',Math.floor(full/2)],['마지막',full-1]];
 for(const[pn,page]of pos){const cur=page?sql(`select r.reservation_id ${J} order by r.reservation_id desc limit 1 offset ${page*20-1}`):'';const f=(v.st?'&status='+v.st:'')+(v.k?'&keyword='+encodeURIComponent(v.k):'');
  const m={offset:`/api/admin/reservations?page=${page}${f}`,cursor:`/api/admin/reservations/cursor?size=20${f}${cur?'&cursor='+cur:''}`};if(!v.k)m.countNoJoin=`/api/admin/measure/count-no-join?page=${page}${f}`;
  c.push({s,name:v.n,pos:pn,page,total,m})}}return c}
const ids=b=>{const j=JSON.parse(b);return(j.content||j.items||j.data||Object.values(j).find(Array.isArray)).map(x=>x.id).join()};
const med=a=>{a=[...a].sort((x,y)=>x-y);const q=p=>{const i=(a.length-1)*p,l=Math.floor(i);return a[l]+(a[Math.ceil(i)]-a[l])*(i-l)};return{p50:+q(.5).toFixed(1),p95:+q(.95).toFixed(1)}};
const IDX='idx_reservation_status_id';const has=()=>+sql(`select count(*) from information_schema.statistics where table_schema='${DB}' and index_name='${IDX}'`)>0;
const setIdx=on=>{if(on&&!has())sql(`create index ${IDX} on tb_reservation(status,reservation_id)`);if(!on&&has())sql(`drop index ${IDX} on tb_reservation`);sql('analyze table tb_reservation')};
(async()=>{
 const l=JSON.parse((await call('/api/auth/login',{email:'admin@verify.test',password:'Verify123!'})).b);token=l.accessToken||l.token;
 const C=cells();
 for(const c of C){const a=ids((await call(c.m.offset)).b);for(const k in c.m){const b=ids((await call(c.m[k])).b);if(a!==b)throw Error(`결과 다름 ${c.s} ${c.pos} ${k}\n${a}\n${b}`)}c.rows=a.split(',').length}
 console.log(DB,'결과 일치',C.map(c=>`${c.name}/${c.pos} p${c.page+1} ${c.rows}건(총 ${c.total})`).join(' | '));
 if(MODE==='check')return;
 for(let i=0;i<40;i++)for(const c of C)for(const k in c.m)await call(c.m[k]); // 예열
 const raw=[],phases=[[0,1],[1,0],[0,1]];
 for(let r=0;r<3;r++)for(const on of phases[r]){setIdx(!!on);for(const c of C)for(const k in c.m)for(let i=0;i<3;i++)await call(c.m[k]);
  const order=r%2?[...C].reverse():C;for(const c of order){const ks=Object.keys(c.m);for(let i=0;i<40;i++)for(const k of(i%2?[...ks].reverse():ks))raw.push([DB,on,r+1,c.s,c.pos,c.page+1,k,(await call(c.m[k])).ms.toFixed(3)])}}
 fs.writeFileSync(path.join(OUT,DB+'-raw.csv'),'db,index,round,scenario,position,page,method,ms\n'+raw.map(x=>x.join()).join('\n'));
 const res=[];
 for(const on of[0,1]){setIdx(!!on);for(const c of C)for(const k in c.m){const x=raw.filter(a=>a[1]===on&&a[3]===c.s&&a[4]===c.pos&&a[6]===k);const all=med(x.map(a=>+a[7]));const rounds=[1,2,3].map(r=>med(x.filter(a=>a[2]===r).map(a=>+a[7])).p50);
  sql('truncate table performance_schema.events_statements_summary_by_digest');for(let i=0;i<20;i++)await call(c.m[k]);
  const dg=sql(`select count_star/20,round(avg_timer_wait/1e9,2),round(sum_rows_examined/count_star),if(digest_text like 'SELECT COUNT%','count','list') from performance_schema.events_statements_summary_by_digest where schema_name='${DB}' and digest_text like '%tb_reservation%'`).split(/\r?\n/).map(l=>l.split('\t')).map(([n,ms,rows,t])=>({n:+n,ms:+ms,rows:+rows,t}));
  res.push({db:DB,index:on,scenario:c.s,name:c.name,pos:c.pos,page:c.page+1,total:c.total,method:k,...all,rounds,queries:dg})}}
 fs.writeFileSync(path.join(OUT,DB+'-summary.json'),JSON.stringify(res,null,1));
 // 실행 계획: 앱이 실제로 보낸 SQL을 general log에서 가져와 EXPLAIN ANALYZE
 let md=`# ${DB} 실행 계획 (EXPLAIN ANALYZE)\n\n앱이 실제로 보낸 SQL을 general log에서 가져와 그대로 실행한 결과다.\n`;
 for(const on of[0,1]){setIdx(!!on);for(const c of C)for(const k in c.m){sql("set global log_output='TABLE'; truncate table mysql.general_log; set global general_log=1");await call(c.m[k]);sql('set global general_log=0');
  const qs=JSON.parse(sql("select json_arrayagg(convert(argument using utf8mb4)) from mysql.general_log where command_type='Query' and argument like '%from tb_reservation%' and argument not like '%general_log%'").replace(/\n/g,' ')||'[]')||[];
  md+=`\n## ${c.name} / ${c.pos}(${c.page+1}쪽) / ${k} / status 인덱스 ${on?'있음':'없음'}\n`;for(const s of qs)md+='\n```sql\n'+s.trim()+'\n```\n```\n'+sql('explain analyze '+s)+'\n```\n'}}
 setIdx(false);fs.writeFileSync(path.join(OUT,DB+'-explain.md'),md);console.log(DB,'완료',raw.length)
})().catch(e=>{console.error(e);process.exit(1)});
