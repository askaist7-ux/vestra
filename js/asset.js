/* 부동산 등록·관리 + 데이터 관리 + 자산 상세 */
'use strict';
(()=>{
const {E,esc,n,won,pct,panel,grid,kpi,table,badge,statusBadge,meta,field,form,empty,num}=V;
const need=fn=>(...x)=>{ const a=V.cur(); return a?Object.assign({asset:true},fn(a,...x)):{body:V.noAssets()}; };
V.need=need;
const hist=(a,what)=>{ (a.history_log=a.history_log||[]).unshift({at:V.now(),who:V.user().name,what}); a.asOf=V.today(); };
V.hist=hist;
const thumb=a=>a.photos[0]?.data?`<img src="${a.photos[0].data}" alt="${esc(a.name)} 사진">`:`<svg viewBox="0 0 300 150" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><g fill="none" stroke="#D6B578">${Array.from({length:Math.min(a.floors||3,9)},(_,i)=>`<rect x="110" y="${138-(i+1)*13}" width="80" height="13"/>`).join('')}<path d="M70 138V95h40M190 80h38v58M20 138h260"/></g></svg>`;
const mapSvg=as=>`<div class="map"><svg viewBox="0 0 100 92" role="img" aria-label="자산 위치 개략도"><path d="M0 62Q30 48 52 58T100 46" fill="none" stroke="#C8D5E8" stroke-width="7"/><path d="M0 24H100M22 0V92M66 0V92M0 78H100M0 8L100 88" stroke="#fff" stroke-width="1.6" fill="none"/>${as.map(a=>`<a href="#/app/asset/${a.id}" aria-label="${esc(a.name)}"><circle cx="${a.x}" cy="${a.y}" r="2.6" fill="#101E30" stroke="#D6B578" stroke-width="1"/><text x="${a.x}" y="${a.y-4.5}" text-anchor="middle" style="font:600 2.8px sans-serif">${esc(a.name.replace(' (가상)',''))}</text></a>`).join('')}</svg></div>`+meta('지도 API 연동 전의 위치 개략도입니다. 실제 좌표나 축척이 아닙니다.');

/* ---- 자산 목록 ---- */
let flt={q:'',sort:'new',mode:'list'};
const listHtml=()=>{ let as=V.assets().filter(a=>(a.name+a.address+a.use).toLowerCase().includes(flt.q.toLowerCase()));
  if(flt.sort==='value') as=[...as].sort((x,y)=>(E.value(y).mid||0)-(E.value(x).mid||0)); else if(flt.sort==='vac') as=[...as].sort((x,y)=>(E.lease(y).rate||0)-(E.lease(x).rate||0)); else as=[...as].reverse();
  if(!as.length) return panel('',empty('조건에 맞는 자산이 없습니다.'));
  return (flt.mode==='map'?panel('',mapSvg(as))+'<br>':'')+`<div class="assets">${as.map(a=>`<a class="asset" href="#/app/asset/${a.id}"><div class="ph">${thumb(a)}${a.demo?badge('가상 시연','gold'):''}</div><div class="bd"><h3>${esc(a.name)}</h3><p>${esc(a.address)}</p><dl><dt>추정가치</dt><dd>${won(E.value(a).mid)}</dd><dt>공실률</dt><dd>${pct(E.lease(a).rate)}</dd><dt>분석일</dt><dd>${V.load().analyses.find(x=>x.assetId===a.id)?.at.slice(0,10)||'분석 전'}</dd></dl></div></a>`).join('')}</div>`; };
V.views.properties=()=>({title:'내 자산',desc:'검색, 정렬, 지도·목록 전환',actions:`<a class="btn btn-gold" href="#/app/properties/building">자산 등록</a>`,
  body:V.assets().length?`<div class="acts" style="margin-bottom:16px"><input class="inp" data-live="assetQ" value="${esc(flt.q)}" placeholder="자산명·주소 검색" aria-label="자산 검색"><select class="inp" data-live="assetSort" aria-label="정렬">${[['new','최근 등록순'],['value','추정가치순'],['vac','공실률순']].map(o=>`<option value="${o[0]}" ${flt.sort===o[0]?'selected':''}>${o[1]}</option>`).join('')}</select><button class="btn btn-line" data-act="mapMode">${flt.mode==='map'?'목록만 보기':'지도 함께 보기'}</button></div><div id="alist">${listHtml()}</div>`:V.noAssets()});
V.lives.assetQ=el=>{ flt.q=el.value; document.getElementById('alist').innerHTML=listHtml(); };
V.lives.assetSort=el=>{ flt.sort=el.value; document.getElementById('alist').innerHTML=listHtml(); };
V.acts.mapMode=()=>{ flt.mode=flt.mode==='map'?'list':'map'; V.render(true); };

/* ---- 자산 상세 ---- */
const dl=rows=>table(['항목','>값'],rows.map(r=>[r[0],r[1]]));
V.views.asset=(id,tab='basic')=>{ const a=V.asset(id); if(!a) return {title:'자산을 찾을 수 없습니다',body:panel('',empty('삭제되었거나 접근 권한이 없습니다.','<a class="btn btn-navy" href="#/app/properties">자산 목록</a>'))};
  V.setCur(a.id); const l=E.lease(a), v=E.value(a);
  const tabs=[['basic','기본정보'],['building','토지·건물'],['lease','임대'],['docs','문서'],['analysis','분석'],['value','가치'],['report','보고서'],['history','이력']];
  const body={
   basic:()=>grid(panel('개요',dl([['주소',esc(a.address)],['용도',esc(a.use||'미확인')],['용도지역',esc(a.zoning||'미확인')],['등록일',a.created],['데이터 구분',a.demo?'가상 시연':'사용자 등록']]),{cls:'c6'}),panel('위치',mapSvg([a]),{cls:'c6'})),
   building:()=>grid(panel('토지',dl([['대지면적',n(a.landArea)+'㎡'],['개별공시지가 (㎡당)',won(a.officialPrice)],['건폐율 / 상한',`${pct(a.bcr)} / ${pct(a.bcrMax)}`],['용적률 / 상한',`${pct(a.far)} / ${pct(a.farMax)}`]]),{cls:'c6'}),panel('건물',dl([['연면적',n(a.gfa)+'㎡'],['층수',`지상 ${a.floors??'미확인'} / 지하 ${a.basement??'미확인'}`],['사용승인',a.built?`${a.built}년 (${E.age(a)}년 경과)`:'미확인'],['승강기 / 주차',`${a.elevator??'미확인'}대 / ${a.parking??'미확인'}면`]]),{cls:'c6'})),
   lease:()=>grid(panel('층별 임대',table(['층','임차인','>면적(㎡)','>보증금','>월 임대료','만료일'],a.leases.map(x=>[esc(x.floor),x.vacant?badge('공실','warn'):esc(x.tenant),n(x.area),won(x.deposit),won(x.rent),x.end||'-']),{empty:'임대자료가 없습니다.'}),{side:`<a class="link" href="#/app/leasing/floors">편집</a>`})),
   docs:()=>grid(panel('문서',docTable(a,a.docs),{side:`<a class="link" href="#/app/properties/documents">문서 등록</a>`})),
   analysis:()=>grid(panel('분석 이력',table(['분석','일시','상태','처리'],V.load().analyses.filter(x=>x.assetId===a.id).map(x=>[esc(x.title),x.at,statusBadge(x.status),V.flowButtons(x,'analysis')]),{empty:'분석 이력이 없습니다.',action:`<a class="btn btn-gold" href="#/app/analysis/feasibility">분석 실행</a>`}))),
   value:()=>grid(panel('방법별 추정',table(['방법','>추정값'],v.methods.map(m=>[m[0],won(m[1])])),{side:`<a class="link" href="#/app/valuation/current">상세</a>`})),
   report:()=>grid(panel('보고서',table(['보고서','상태',''],V.load().reports.filter(x=>x.assetId===a.id).map(x=>[esc(x.title),statusBadge(x.status),`<a class="btn btn-line btn-sm" href="#/app/report/${x.id}">열기</a>`]),{empty:'작성한 보고서가 없습니다.',action:`<a class="btn btn-gold" href="#/app/reports/comprehensive">보고서 작성</a>`}))),
   history:()=>grid(panel('수정 이력',table(['일시','작업자','내용'],(a.history_log||[]).map(h=>[h.at,esc(h.who),esc(h.what)]),{empty:'수정 이력이 없습니다.'})))
  }[tab]||(()=>'');
  return {title:esc(a.name),desc:esc(a.address),path:[['내 자산','#/app/properties']],actions:`<a class="btn btn-line" href="#/app/properties/building?edit">정보 수정</a><button class="btn btn-line" data-act="delAsset" data-id="${a.id}">삭제</button><a class="btn btn-gold" href="#/app/analysis/feasibility">AI 분석</a>`,
  body:grid(kpi('추정가치',won(v.mid),'',v.n?`범위 ${won(v.low)} ~ ${won(v.high)}`:'자료 부족',{cls:'hero-k'}),kpi('연 NOI',won(E.noi(a)),'','임대·관리비 − 운영비'),kpi('공실률',pct(l.rate),'','면적 기준'),kpi('위험 알림',E.risks(a).length,'건','',{href:'#/app/dashboard/alerts'}))+`<nav class="tabs" aria-label="자산 상세 탭">${tabs.map(t=>`<a href="#/app/asset/${a.id}/${t[0]}" class="${t[0]===tab?'on':''}">${t[1]}</a>`).join('')}</nav>`+body()+V.src(a)}; };
V.acts.delAsset=el=>{ const a=V.asset(el.dataset.id); V.modal('자산 삭제',`<p><b>${esc(a.name)}</b>과 관련 분석·보고서를 삭제합니다. 되돌릴 수 없습니다.</p><div class="form-actions"><button class="btn btn-navy" data-act="delAssetOk" data-id="${a.id}">삭제</button></div>`); };
V.acts.delAssetOk=el=>{ const db=V.load(), id=el.dataset.id, a=V.asset(id); V.log('자산 삭제',a.name); db.assets=db.assets.filter(x=>x.id!==id); db.analyses=db.analyses.filter(x=>x.assetId!==id); db.reports=db.reports.filter(x=>x.assetId!==id); V.save(); V.closeModal(); V.toast('삭제했습니다.'); V.go('#/app/properties'); };

/* ---- 02 등록·관리 ---- */
const P=(s,fn)=>V.views['properties/'+s]=fn;
const addrBook=[['서울특별시 성동구 가상로 12','서울 성동',58,30],['서울특별시 강남구 가상대로 301','서울 강남',55,36],['서울특별시 마포구 가상길 8','서울 마포',48,28],['대전광역시 서구 가상대로 45','대전 서구',40,55],['대전광역시 유성구 가상로 99','대전 유성',36,52],['부산광역시 해운대구 가상해변로 7','부산 해운대',78,78],['인천광역시 연수구 가상센터로 21','인천 연수',30,30],['대구광역시 수성구 가상천로 63','대구 수성',68,62]];
let pickAddr=null;
const addrRes=q=>{ const r=addrBook.filter(x=>x[0].includes(q.trim())); return table(['주소 후보','출처','정확도',''],(q.trim()?r:addrBook.slice(0,4)).map(x=>[x[0],'시연용 목록',badge('예시','gold'),`<button class="btn btn-line btn-sm" data-act="useAddr" data-i="${addrBook.indexOf(x)}">등록에 반영</button>`]),{empty:'목록에 없는 주소입니다. 건물 정보 등록에서 직접 입력하세요.',action:'<a class="btn btn-navy" href="#/app/properties/building">직접 입력</a>'}); };
P('address',()=>({body:grid(panel('주소 검색',`<input class="inp" data-live="addr" placeholder="예: 성동, 해운대" aria-label="주소 검색어"><div id="addrRes">${addrRes('')}</div>`+meta('실제 주소 API(공공데이터포털·지도 제공사)는 이용 권한 확인 후 연결합니다.'),{cls:'c7'}),panel('내 자산 위치',mapSvg(V.assets()),{cls:'c5'}))}));
V.lives.addr=el=>document.getElementById('addrRes').innerHTML=addrRes(el.value);
V.acts.useAddr=el=>{ pickAddr=addrBook[+el.dataset.i]; V.go('#/app/properties/building'); };

P('building',(q)=>{ const a=q==='edit'?V.cur():null, x=a||{};
  return {title:a?'건물 정보 수정':undefined,body:grid(panel(a?`${esc(a.name)} 수정`:'새 건물 등록',form('building',[
   `<input type="hidden" name="id" value="${a?a.id:''}">`,
   field('name','건물명',x.name,{req:1}),field('address','주소',x.address||pickAddr?.[0]||'',{req:1,wide:1}),
   field('use','주용도',x.use||'근린생활시설',{type:'select',options:['근린생활시설','업무시설','업무시설·근린생활시설','숙박시설','공동주택','판매시설','기타']}),
   field('gfa','연면적 (㎡)',x.gfa,{type:'number',req:1}),field('floors','지상 층수',x.floors,{type:'number',req:1,step:1}),field('basement','지하 층수',x.basement,{type:'number',step:1}),
   field('built','사용승인 연도',x.built,{type:'number',min:1900,step:1}),field('elevator','승강기 (대)',x.elevator,{type:'number',step:1}),field('parking','주차 (면)',x.parking,{type:'number',step:1}),
   field('price','매입가·희망 매각가 (만원)',x.price,{type:'number'}),field('capRate','환원율 (%)',x.capRate,{type:'number',help:'0보다 커야 수익가치를 계산합니다.'}),field('capBasis','환원율 근거',x.capBasis)
  ],a?'수정 저장':'건물 등록')+meta('* 필수. 비워 둔 값은 ‘미확인’으로 처리하며 0으로 바꾸지 않습니다.')))}; });
V.forms.building=d=>{ const db=V.load(); const nums=['gfa','floors','basement','built','elevator','parking','price','capRate']; nums.forEach(k=>d[k]=num(d[k]));
  if(!d.name.trim()||!d.address.trim()||!(d.gfa>0)||!(d.floors>0)) return V.toast('건물명, 주소, 연면적, 지상 층수를 확인하세요.');
  if(d.built&&d.built>new Date().getFullYear()) return V.toast('사용승인 연도가 올해보다 뒤입니다.');
  if(d.id){ const a=V.asset(d.id); delete d.id; Object.assign(a,d); hist(a,'건물 정보 수정'); V.log('자산 수정',a.name); V.save(); V.toast('수정했습니다.'); return V.go('#/app/asset/'+a.id); }
  const dup=V.assets().find(a=>a.address.replace(/\s/g,'')===d.address.replace(/\s/g,''));
  const create=()=>{ delete d.id; const p=addrBook.find(x=>x[0]===d.address); const a=V.newAsset({...d,region:p?p[1]:d.address.split(' ').slice(0,2).join(' ')}); if(p){a.x=p[2];a.y=p[3];} hist(a,'자산 등록'); db.assets.push(a); V.setCur(a.id); pickAddr=null; V.log('자산 등록',a.name); V.save(); V.closeModal(); V.toast('등록했습니다. 이어서 토지 정보를 입력하세요.'); V.go('#/app/properties/land'); };
  if(dup){ V.pending=create; return V.modal('중복 후보가 있습니다',`<p>같은 주소의 자산 <b>${esc(dup.name)}</b>이 이미 있습니다.</p><div class="form-actions"><a class="btn btn-line" href="#/app/asset/${dup.id}">기존 자산 보기</a><button class="btn btn-navy" data-act="runPending">별도 자산으로 등록</button></div>`); }
  create(); };
V.acts.runPending=()=>V.pending&&V.pending();

P('land',need(a=>({body:grid(panel('토지 정보',form('land',[field('pnu','필지 ID (PNU)',a.pnu),field('jimok','지목',a.jimok||'대',{type:'select',options:['대','공장용지','잡종지','전','답','임야','기타']}),field('landArea','대지면적 (㎡)',a.landArea,{type:'number',req:1}),field('zoning','용도지역',a.zoning||'',{ph:'예: 일반상업지역'}),field('officialPrice','개별공시지가 (㎡당 만원)',a.officialPrice,{type:'number'}),field('officialDate','공시 기준일',a.officialDate,{type:'date'}),field('bcr','현재 건폐율 (%)',a.bcr,{type:'number'}),field('bcrMax','건폐율 상한 (%)',a.bcrMax,{type:'number'}),field('far','현재 용적률 (%)',a.far,{type:'number'}),field('farMax','용적률 상한 (%)',a.farMax,{type:'number'})],'토지 정보 저장'),{cls:'c8'}),
  panel('수정 이력',`<ul class="list">${(a.history_log||[]).slice(0,8).map(h=>`<li><div><b>${esc(h.what)}</b><p>${h.at} · ${esc(h.who)}</p></div></li>`).join('')||'<li>이력이 없습니다.</li>'}</ul>`,{cls:'c4'}))})));
V.forms.land=d=>{ const a=V.cur(); ['landArea','officialPrice','bcr','bcrMax','far','farMax'].forEach(k=>d[k]=num(d[k])); if(!(d.landArea>0)) return V.toast('대지면적을 0보다 크게 입력하세요.'); Object.assign(a,d); hist(a,'토지 정보 수정'); V.log('토지 정보 수정',a.name); V.saved(); };

const OK={'image/jpeg':1,'image/png':1,'application/pdf':1};
function checkFile(f){ if(!OK[f.type]) return 'PDF, JPG, PNG 파일만 올릴 수 있습니다.'; if(f.size>10*1024*1024) return '10MB 이하 파일만 올릴 수 있습니다.'; return null; }
const shrink=file=>new Promise(res=>{ if(!file.type.startsWith('image/')) return res(null); const img=new Image(), url=URL.createObjectURL(file); img.onload=()=>{ const s=Math.min(1,520/Math.max(img.width,img.height)), c=document.createElement('canvas'); c.width=img.width*s; c.height=img.height*s; c.getContext('2d').drawImage(img,0,0,c.width,c.height); URL.revokeObjectURL(url); res(c.toDataURL('image/jpeg',.72)); }; img.onerror=()=>res(null); img.src=url; });
P('photos',need(a=>({body:grid(panel('사진 및 도면',`<label class="drop"><b>파일을 선택하거나 끌어다 놓으세요</b><br><small>PDF, JPG, PNG · 파일당 10MB 이하</small><input type="file" multiple accept=".pdf,.jpg,.jpeg,.png" data-file="photo"></label>`+(a.photos.length?`<div class="thumbs">${a.photos.map((p,i)=>`<figure>${p.data?`<img src="${p.data}" alt="${esc(p.name)}">`:`<div class="empty">PDF</div>`}<figcaption><span>${esc(p.name)}</span><button class="link" data-act="delPhoto" data-i="${i}">삭제</button></figcaption></figure>`).join('')}</div>`:empty('등록한 사진·도면이 없습니다.'))+meta('이미지는 미리보기 크기로 줄여 이 브라우저에만 저장합니다. 원본 저장소와 악성 파일 검사는 서버 연동 시 필요합니다.')))})));
V.acts.delPhoto=el=>{ const a=V.cur(); a.photos.splice(+el.dataset.i,1); hist(a,'사진 삭제'); V.saved('삭제했습니다.'); };

P('owner',need(a=>{ const o=a.ownerInfo||{}; const canSee=V.user().role!=='reviewer';
  return {body:grid(panel('저장된 정보',canSee?`<ul class="list"><li><div><b>소유자</b><p>${esc(V.mask(o.name))}</p></div></li><li><div><b>연락처</b><p>${esc(V.mask(o.phone,'phone'))}</p></div></li><li><div><b>개인정보 동의</b><p>${o.consent?'동의 확인':'미확인'}</p></div></li></ul><p class="meta">원문 보기는 감사 기록에 남습니다.</p><button class="btn btn-line" data-act="reveal">원문 보기</button>`:empty('검토 담당자는 소유자 개인정보를 볼 수 없습니다.'),{cls:'c5'}),
  canSee?panel('정보 변경',form('owner',[field('name','소유자 이름','',{req:1}),field('phone','연락처','',{type:'tel'}),`<label class="check wide"><input type="checkbox" name="consent" ${o.consent?'checked':''}><span>소유자의 개인정보 수집·이용 동의를 확인했습니다.</span></label>`],'저장')+meta('주민등록번호는 수집하지 않습니다.'),{cls:'c7'}):'')}; }));
V.acts.reveal=()=>{ const a=V.cur(), o=a.ownerInfo; V.log('소유자 정보 원문 조회',a.name); V.modal('소유자 정보 원문',`<p>이름: <b>${esc(o.name||'미등록')}</b></p><p>연락처: <b>${esc(o.phone||'미등록')}</b></p>`); };
V.forms.owner=d=>{ if(/\d{6}[- ]?[1-4]\d{6}/.test(d.name+d.phone)) return V.toast('주민등록번호는 입력할 수 없습니다.'); if(!d.consent) return V.toast('동의를 확인한 뒤 저장하세요.'); const a=V.cur(); a.ownerInfo={name:d.name,phone:d.phone,consent:true}; hist(a,'소유자 정보 변경'); V.log('소유자 정보 변경',a.name); V.saved(); };

const TYPES=['건축물대장','등기부등본','토지대장','토지이용계획','공시가격','임대차 자료','감정·컨설팅 자료','기타'];
const FIELDS={'건축물대장':['주용도','연면적','사용승인일','층수','위반건축물'],'등기부등본':['소유권','근저당권','전세권·임차권','압류·가압류'],'토지대장':['지번','지목','면적'],'토지이용계획':['용도지역','지구·구역','행위제한'],'공시가격':['공시 기준일','㎡당 가격'],'임대차 자료':['임차인','보증금','월 임대료','계약기간']};
function docTable(a,docs){ return table(['유형','파일','버전','등록일','상태',''],docs.map(d=>[esc(d.type),esc(d.name),'v'+d.ver,d.date,statusBadge(d.status),`<button class="btn btn-line btn-sm" data-act="openDoc" data-id="${d.id}" data-a="${a.id}">검증·원문값</button> <button class="btn btn-line btn-sm" data-act="delDoc" data-id="${d.id}" data-a="${a.id}">삭제</button>`]),{empty:'등록한 문서가 없습니다.'}); }
const uploader=type=>`<div class="fgrid">${type?`<input type="hidden" id="dtype" value="${type}">`:field('dtype','문서 유형','건축물대장',{type:'select',options:TYPES}).replace('id="f-dtype"','id="dtype"')}<label class="drop wide"><b>${type||'문서'} 파일 올리기</b><br><small>PDF, JPG, PNG · 10MB 이하. 적법하게 발급·확보한 문서만 올리세요.</small><input type="file" accept=".pdf,.jpg,.jpeg,.png" data-file="doc"></label></div>`;
P('documents',need(a=>({body:grid(panel('문서 업로드',uploader()),panel('등록 문서',docTable(a,a.docs),{side:'같은 유형을 다시 올리면 버전이 올라갑니다.'}))})));
V.files={photo:async(files,a)=>{ for(const f of files){ const e=checkFile(f); if(e){ V.toast(`${f.name}: ${e}`); continue; } a.photos.push({name:f.name,size:f.size,date:V.today(),data:await shrink(f)}); hist(a,'사진·도면 등록: '+f.name); } V.log('사진 업로드',a.name); V.saved('업로드를 마쳤습니다.'); },
 doc:async(files,a)=>{ const f=files[0]; if(!f) return; const e=checkFile(f); if(e) return V.toast(e); const type=document.getElementById('dtype').value;
   const d={id:V.uid('d'),type,name:f.name,size:f.size,date:V.today(),ver:a.docs.filter(x=>x.type===type).length+1,status:'검증 대기',fields:(FIELDS[type]||['핵심 내용']).map(k=>({k,v:'',page:1,conf:null,verified:false}))};
   a.docs.push(d); hist(a,`${type} 문서 등록 v${d.ver}`); V.log('문서 업로드',a.name+' · '+type); V.saved('등록했습니다. 원문을 보며 항목을 확인하세요.'); }};
const findDoc=el=>{ const a=V.asset(el.dataset.a); return [a,a.docs.find(d=>d.id===el.dataset.id)]; };
V.acts.openDoc=el=>{ const [a,d]=findDoc(el); V.modal(`${esc(d.type)} 검증`,`<p class="meta">${esc(d.name)} · v${d.ver}. 자동 추출(OCR) 연동 전이므로 원문을 보고 값을 입력·확인합니다.</p><form data-form="verify"><input type="hidden" name="a" value="${a.id}"><input type="hidden" name="d" value="${d.id}">${table(['항목','원문 값','>페이지','신뢰도'],d.fields.map((f,i)=>[esc(f.k),`<input class="inp" name="v${i}" value="${esc(f.v)}" aria-label="${esc(f.k)}">`,`<input class="inp" style="width:72px" type="number" min="1" name="p${i}" value="${f.page}" aria-label="페이지">`,f.conf?badge((a.demo?'시연 ':'')+f.conf+'%',f.conf<90?'warn':'ok'):badge('직접 입력')]))}<div class="form-actions"><button class="btn btn-navy" name="act" value="ok">검증 완료</button><button class="btn btn-line" name="act" value="save">임시 저장</button><button class="btn btn-line" name="act" value="err">오류 표시</button></div></form>`); };
V.forms.verify=(d,f,sub)=>{ const a=V.asset(d.a), doc=a.docs.find(x=>x.id===d.d), act=sub?.value||'save';
  doc.fields.forEach((x,i)=>{ const v=d['v'+i].trim(); if(v!==x.v) hist(a,`${doc.type} ${x.k}: '${x.v||'없음'}' → '${v||'없음'}'`); x.v=v; x.page=+d['p'+i]||1; x.verified=act==='ok'&&!!v; });
  if(act==='ok'&&doc.fields.some(x=>!x.v)) doc.fields.forEach(x=>{ if(!x.v) x.verified=false; });
  if(act==='ok'&&!doc.fields.some(x=>x.v)) return V.toast('확인한 값이 하나도 없습니다.');
  doc.status=act==='ok'?'검증 완료':act==='err'?'오류':'검증 대기'; hist(a,`${doc.type} 상태: ${doc.status}`); V.log('문서 검증',a.name+' · '+doc.status); V.closeModal(); V.saved(); };
V.acts.delDoc=el=>{ const [a,d]=findDoc(el); V.modal('문서 삭제',`<p>${esc(d.name)} (v${d.ver})을 삭제합니다. 되돌릴 수 없습니다.</p><div class="form-actions"><button class="btn btn-navy" data-act="delDocOk" data-a="${a.id}" data-id="${d.id}">삭제</button></div>`); };
V.acts.delDocOk=el=>{ const [a,d]=findDoc(el); a.docs=a.docs.filter(x=>x!==d); hist(a,'문서 삭제: '+d.name); V.log('문서 삭제',d.name); V.closeModal(); V.saved('삭제했습니다.'); };

/* ---- 03 데이터 관리 ---- */
const D=(s,fn)=>V.views['data/'+s]=need(fn);
const docPage=(type,link,note,summary)=>a=>{ const docs=a.docs.filter(d=>d.type===type), latest=docs[docs.length-1];
  return {body:(note?`<div class="alert"><span>${note}</span>${link?`<a class="link" href="${link[1]}" target="_blank" rel="noopener">${link[0]} 새 창 열기</a>`:''}</div>`:'')+grid(
  panel('원문 대조',latest?table(['항목','원문 값','>페이지','상태'],latest.fields.map(f=>[esc(f.k),f.v?esc(f.v):badge('미확인','warn'),f.page+'쪽',f.verified?badge('검증','ok'):badge('미검증','warn')])):empty(`${type} 문서가 없어 모든 항목이 미확인입니다.`),{cls:'c7',side:latest?`v${latest.ver} · ${latest.date}`:''}),
  panel('등록값과 비교',table(['항목','>등록값'],summary(a)),{cls:'c5'}))+grid(panel('문서 올리기',uploader(type)),panel('문서 버전',docTable(a,docs)))+V.src(a)}; };
D('ledger',docPage('건축물대장',['세움터','https://www.eais.go.kr'],'공식 API 제공 범위를 확인하기 전에는 직접 발급한 문서를 올려 대조합니다.',a=>[['주용도',esc(a.use||'미확인')],['연면적',n(a.gfa)+'㎡'],['사용승인',a.built||'미확인'],['지상 / 지하',`${a.floors??'미확인'} / ${a.basement??'미확인'}`]]));
D('registry',docPage('등기부등본',['인터넷등기소','https://www.iros.go.kr'],'등기부는 자동 수집하지 않습니다. 직접 발급한 문서만 올리며, 법률 판단은 전문가 검토가 필요합니다.',a=>[['소유자(마스킹)',esc(V.mask(a.ownerInfo.name))],['대출금 가정',won(a.loan.amount)]]));
D('land-ledger',docPage('토지대장',['정부24','https://www.gov.kr'],'필지·면적·지목을 원문과 대조합니다.',a=>[['필지 ID',esc(a.pnu||'미확인')],['지목',esc(a.jimok||'미확인')],['대지면적',n(a.landArea)+'㎡']]));
D('land-use',docPage('토지이용계획',['토지이음','https://www.eum.go.kr'],'용도지역·규제는 기준일과 함께 확인하고 전문가 검토를 거칩니다.',a=>[['용도지역',esc(a.zoning||'미확인')],['건폐율 / 상한',`${pct(a.bcr)} / ${pct(a.bcrMax)}`],['용적률 / 상한',`${pct(a.far)} / ${pct(a.farMax)}`],['자료 기준일',a.asOf]]));
D('official-price',a=>({body:grid(kpi('개별공시지가',won(a.officialPrice),'/㎡',`기준일 ${a.officialDate||'미확인'}`,{cls:'hero-k',col:'c4'}),kpi('토지 공시총액',won(E.land(a)),'','㎡당 가격 × 대지면적',{col:'c4'}),kpi('대지면적',n(a.landArea),'㎡','',{col:'c4'}))+grid(panel('공시가격 입력',form('official',[field('officialPrice','㎡당 가격 (만원)',a.officialPrice,{type:'number',req:1}),field('officialDate','공시 기준일',a.officialDate,{type:'date',req:1})],'저장'),{cls:'c6'}),panel('근거 문서',uploader('공시가격')+docTable(a,a.docs.filter(d=>d.type==='공시가격')),{cls:'c6'}))+V.src(a)}));
V.forms.official=d=>{ const a=V.cur(); a.officialPrice=num(d.officialPrice); a.officialDate=d.officialDate; hist(a,'공시가격 수정'); V.saved(); };
D('transactions',a=>({body:`<div class="alert"><span>실거래가는 공식 공개 서비스에서 확인한 값을 입력합니다. 자동 연동은 이용조건 확인 후 지원합니다.</span><a class="link" href="https://rt.molit.go.kr" target="_blank" rel="noopener">실거래가 공개시스템 새 창 열기</a></div>`+grid(panel('거래 사례',table(['거래일','유형','>대지(㎡)','>연면적(㎡)','>거래가','>대지 ㎡당','>거리(m)','비교 사용',''],a.comps.map((c,i)=>[c.date,esc(c.use),n(c.land),n(c.gfa),won(c.price),won(c.land>0?c.price/c.land:null),n(c.dist),c.include?badge('사용','ok'):badge('제외'),`<button class="btn btn-line btn-sm" data-act="delComp" data-i="${i}">삭제</button>`]),{empty:'등록한 거래 사례가 없습니다. 아래에서 추가하세요.'}),{side:a.demo?'가상 시연 거래':''}),
  panel('거래 사례 추가',form('comp',[field('date','거래일','',{type:'date',req:1}),field('use','유형','근린생활',{type:'select',options:['근린생활','업무시설','상업용','공장','기타']}),field('land','대지면적 (㎡)','',{type:'number',req:1}),field('gfa','연면적 (㎡)','',{type:'number'}),field('price','거래가 (만원)','',{type:'number',req:1}),field('dist','거리 (m)','',{type:'number'})],'사례 추가')))+V.src(a)}));
V.forms.comp=d=>{ const a=V.cur(); if(!(+d.land>0)||!(+d.price>0)||!d.date) return V.toast('거래일, 대지면적, 거래가를 확인하세요.'); a.comps.push({date:d.date,use:d.use,land:+d.land,gfa:num(d.gfa),price:+d.price,dist:num(d.dist),include:true,reason:''}); hist(a,'거래 사례 추가'); V.saved('추가했습니다.'); };
V.acts.delComp=el=>{ const a=V.cur(); a.comps.splice(+el.dataset.i,1); hist(a,'거래 사례 삭제'); V.saved('삭제했습니다.'); };
D('market',a=>{ const m=a.market; return {body:grid(...[['교통',m.subway],['버스',m.bus],['유동인구',m.flow],['배후인구',m.pop]].map(x=>kpi(x[0],x[1]?esc(x[1]):'미확인','',m.asOf?`기준일 ${m.asOf}`:'기준일 미확인')))+grid(panel('상권·인구 지표 입력',form('market',[field('subway','지하철 접근성',m.subway),field('bus','버스 접근성',m.bus),field('flow','일평균 유동인구',m.flow),field('pop','배후 세대·인구',m.pop),field('stores','주변 업종 현황',m.stores),field('rentLow','주변 임대료 하한 (㎡당 월 만원)',m.rentLow,{type:'number'}),field('rentHigh','주변 임대료 상한 (㎡당 월 만원)',m.rentHigh,{type:'number'}),field('asOf','기준일',m.asOf,{type:'date'}),field('source','출처',m.source,{ph:'기관·보고서명'})],'지표 저장')+meta('구역 단위와 라이선스를 확인한 자료만 입력하세요. 비워 두면 분석에서 ‘데이터 부족’으로 표시됩니다.')))+V.src(a)}; });
V.forms.market=d=>{ const a=V.cur(); d.rentLow=num(d.rentLow); d.rentHigh=num(d.rentHigh); if(d.rentLow!==null&&d.rentHigh!==null&&d.rentLow>d.rentHigh) return V.toast('임대료 하한이 상한보다 큽니다.'); if((d.flow||d.pop||d.rentLow!==null)&&(!d.asOf||!d.source)) return V.toast('지표를 저장하려면 기준일과 출처를 입력하세요.'); a.market=d; hist(a,'상권 지표 수정'); V.saved(); };
D('upload',a=>{ const all=a.docs; const c=s=>all.filter(d=>d.status===s).length; return {body:`<div class="steps-bar">${['업로드','추출·입력','검증 대기','검증 완료','보관'].map((s,i)=>`<span class="${all.length&&i<(c('검증 완료')===all.length?5:3)?(i<2?'done':'on'):''}">${s}</span>`).join('')}</div>`+grid(kpi('검증 완료',c('검증 완료'),'건','',{col:'c4'}),kpi('검증 대기',c('검증 대기'),'건','분석 근거로 확정 전',{col:'c4'}),kpi('오류',c('오류'),'건','다시 확인',{col:'c4'}))+grid(panel('업로드',uploader()),panel('검증 대상',docTable(a,all)),panel('수정 이력',table(['일시','작업자','내용'],(a.history_log||[]).slice(0,30).map(h=>[h.at,esc(h.who),esc(h.what)]),{empty:'이력이 없습니다.'})))}; });
})();
