// node extra.js <db>  DB 시간 재측정, 중복 노출 재현, 결과가 20건이 안 되는 상태 조회   앱(18080)이 해당 DB로 떠 있어야 함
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
 const l=JSON.parse((await call("/api/auth/login",{email:"admin@verify.test",password:"Verify123!"})).b);token=l.accessToken||l.token;
 const C=cells();const out=[];
 // 거의 없는 상태의 마지막 쪽: 커서가 20건을 못 채워 처음까지 읽는 경우
 const total=+sql("select count(*) from tb_reservation where status=\"approved\"");const pg=Math.floor(total/20);const cur=sql("select reservation_id from tb_reservation where status=\"approved\" order by reservation_id desc limit 1 offset "+(pg*20-1));
 C.push({s:"approvedLast",name:"승인 상태 마지막 쪽(20건 미만)",pos:"끝",page:pg,total,m:{offset:"/api/admin/reservations?status=approved&page="+pg,cursor:"/api/admin/reservations/cursor?size=20&status=approved&cursor="+cur}});
 for(let i=0;i<30;i++)for(const c of C)for(const k in c.m)await call(c.m[k]);
 for(const on of[0,1,0,1]){setIdx(!!on);for(const c of C)for(const k in c.m){for(let i=0;i<5;i++)await call(c.m[k]);
  sql("truncate table performance_schema.events_statements_summary_by_digest");const a=[];for(let i=0;i<30;i++)a.push((await call(c.m[k])).ms);
  const q=sql("select if(digest_text like \"SELECT COUNT%\",\"count\",\"list\"),count_star/30,round(avg_timer_wait/1e9,2),round(sum_rows_examined/count_star) from performance_schema.events_statements_summary_by_digest where schema_name=\""+DB+"\" and digest_text like \"%tb_reservation%\"").split(/\r?\n/).map(x=>x.split("\t"));
  out.push({db:DB,index:on,name:c.name,pos:c.pos,page:c.page+1,total:c.total,method:k,api:med(a),q})}}
 setIdx(false);fs.writeFileSync(path.join(OUT,DB+"-dbtime.json"),JSON.stringify(out,null,1));
 for(const o of out)if(DB==="wk100k"||o.pos==="끝")console.log(o.index?"IDX":"-",o.name,o.pos,o.method,"api",o.api.p50,o.q.map(x=>x[0]+" x"+(+x[1])+" "+x[2]+"ms rows="+x[3]).join("; "));
 // 중복 노출 재현
 const arr=b=>ids(b).split(",").map(Number);
 const p1=arr((await call("/api/admin/reservations?page=0")).b);const max=p1[0];
 sql("insert into tb_reservation(reservation_id,user_id,program_id,stay_id,room_id,office_id,reservation_no,start_date,end_date,status,total_price,people_count) select "+max+"+n,user_id,program_id,stay_id,room_id,office_id,concat(\"DUPTEST-\",n),start_date,end_date,\"waiting_payment\",total_price,people_count from tb_reservation join (select 1 n union select 2 union select 3) t where reservation_id="+max);
 const o2=arr((await call("/api/admin/reservations?page=1")).b),c2=arr((await call("/api/admin/reservations/cursor?size=20&cursor="+p1[19])).b);
 const dup=x=>x.filter(i=>p1.includes(i));const msg={db:DB,"1페이지 마지막 5건":p1.slice(-5),"새 예약":3,"Offset 2페이지 앞 5건":o2.slice(0,5),"Offset 중복":dup(o2),"커서 다음 앞 5건":c2.slice(0,5),"커서 중복":dup(c2)};
 sql("delete from tb_reservation where reservation_no like \"DUPTEST-%\"");fs.writeFileSync(path.join(OUT,DB+"-duplicate.json"),JSON.stringify(msg,null,1));console.log(JSON.stringify(msg),"남은 건수",sql("select count(*) from tb_reservation"));
})().catch(e=>{console.error(e);process.exit(1)});
