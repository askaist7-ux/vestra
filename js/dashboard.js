/* 통합 대시보드 + 6개 상세 */
'use strict';
(()=>{
const {E,esc,n,won,pct,panel,grid,kpi,table,badge,statusBadge,meta}=V;
const vis=()=>{ const ids=new Set(V.assets().map(a=>a.id)); const db=V.load(); return {assets:V.assets(),analyses:db.analyses.filter(x=>ids.has(x.assetId)),reports:db.reports.filter(x=>ids.has(x.assetId))}; };
V.vis=vis;
const link=(a,tab='')=>`<a class="link" href="#/app/asset/${a.id}${tab?'/'+tab:''}">${esc(a.name)}</a>`;
V.assetLink=link;
V.noAssets=()=>panel('',V.empty('등록한 자산이 없습니다.',`<p>주소와 면적을 입력하면 분석을 시작할 수 있습니다.</p><a class="btn btn-gold" href="#/app/properties/building">첫 건물 등록</a> <button class="btn btn-line" data-act="loadDemo">가상 시연 자산 불러오기</button>`));
V.acts.loadDemo=()=>{ V.load().assets.push(...V.demoAssets(V.user().id)); V.saved('가상 시연 자산 3건을 불러왔습니다.'); };

function totals(){ const as=vis().assets; const vals=as.map(a=>E.value(a).mid), rents=as.map(a=>E.lease(a).rent);
  const area=V.sum(as.map(a=>E.lease(a).area)), vac=V.sum(as.map(a=>E.lease(a).vac));
  return {as,value:vals.some(v=>v!==null)?V.sum(vals):null,vn:vals.filter(v=>v!==null).length,rent:rents.some(v=>v!==null)?V.sum(rents):null,rn:rents.filter(v=>v!==null).length,area,vac,rate:area>0?vac/area*100:null,risks:as.flatMap(E.risks).sort((a,b)=>['높음','주의','확인'].indexOf(a.level)-['높음','주의','확인'].indexOf(b.level))}; }
const riskList=(rs,max)=>rs.length?`<ul class="list">${rs.slice(0,max||rs.length).map(r=>`<li>${statusBadge(r.level)}<div><b>${esc(r.title)}</b><p>${esc(r.asset.name)} · ${esc(r.basis)}</p></div><a class="btn btn-line btn-sm" href="#/app/${r.link}" data-act="pick" data-id="${r.asset.id}">확인</a></li>`).join('')}</ul>`:V.empty('기준을 넘는 위험이 없습니다.');
V.riskList=riskList;
V.acts.pick=el=>{ V.setCur(el.dataset.id); if(location.hash===el.getAttribute('href')) V.render(); else location.hash=el.getAttribute('href'); };
const STAT=['초안','검토 요청','승인','반려'];
const statusCounts=()=>STAT.map(s=>[s,vis().analyses.filter(x=>x.status===s).length]);
/* 기준일별 추정가치: 사용자가 기록한 스냅샷만 사용 */
const history=a=>{ const h=[...(a.history||[])]; const v=E.value(a).mid; if(v!==null&&!h.some(x=>x.date===V.today())) h.push({date:V.today(),value:v,current:true}); return h; };
const trend=a=>{ let h=history(a); if(a.demo&&h.length<2&&E.value(a).mid!==null){ const v=E.value(a).mid; h=[{date:'2023-12',value:v*.87},{date:'2024-12',value:v*.91},{date:'2025-12',value:v*.95},{date:V.today().slice(0,7),value:v}]; return V.columns(h.map(x=>x.date),[{name:'추정가치',color:'#101E30',data:h.map(x=>Math.round(x.value))}],won,'자산가치 변화')+meta('과거 시점 값은 화면 확인용 가상 시연치입니다. 마지막 값만 현재 등록 자료로 계산했습니다.'); }
  return h.length?V.columns(h.map(x=>x.date),[{name:'추정가치',color:'#101E30',data:h.map(x=>Math.round(x.value))}],won,'자산가치 변화'):V.empty('추정가치를 계산할 자료가 부족합니다.'); };

V.views.dashboard=()=>{ const t=totals(), u=V.user(), v=vis(); if(!t.as.length) return {title:'통합 대시보드',desc:`${esc(u.name)}님의 자산 현황`,body:V.noAssets()};
  const a=V.cur(); const pending=v.analyses.filter(x=>x.status==='검토 요청'); const high=t.risks.filter(r=>r.level==='높음').length;
  const done=[['자산 등록',t.as.length>0,'properties/building'],['문서 업로드',t.as.some(x=>x.docs.length),'properties/documents'],['AI 분석 실행',v.analyses.length>0,'analysis/feasibility'],['검토·승인',v.analyses.some(x=>x.status==='승인')||v.reports.some(x=>x.status==='승인'),'dashboard/progress'],['보고서 작성',v.reports.length>0,'reports/comprehensive']];
  return {title:'통합 대시보드',desc:`${esc(u.name)}님, ${V.today()} 기준 자산 현황입니다.`,
  actions:`<a class="btn btn-line" href="#/app/properties/building">자산 등록</a><a class="btn btn-gold" href="#/app/analysis/feasibility">AI 분석 시작</a>`,
  body:`<div class="steps-bar" aria-label="업무 진행 단계">${done.map(d=>`<span class="${d[1]?'done':''}"><a href="#/app/${d[2]}">${d[0]} ${d[1]?'✓':''}</a></span>`).join('')}</div>`+
  grid(kpi('추정 자산가치 합계',won(t.value),'',`${t.vn}/${t.as.length}개 자산 · 방법별 중앙값`,{cls:'hero-k',href:'#/app/dashboard/value-trend'}),
    kpi('월 임대료 (확인분)',won(t.rent),'',`${t.rn}개 자산 · 관리비 제외`,{href:'#/app/dashboard/rent'}),
    kpi('평균 공실률',pct(t.rate),'',`${n(t.vac)} / ${n(t.area)}㎡ (면적 기준)`,{href:'#/app/dashboard/vacancy'}),
    kpi('위험 알림',t.risks.length,'건',`높음 ${high}건 · 검토 대기 ${pending.length}건`,{href:'#/app/dashboard/alerts'}))+
  grid(panel('자산가치 변화',`<div class="acts" style="margin-bottom:8px">${V.assetSelect()}</div>${trend(a)}`,{cls:'c8',side:'단위: 억원'}),
    panel('주요 위험',riskList(t.risks,4),{cls:'c4',side:`<a class="link" href="#/app/dashboard/alerts">전체 보기</a>`}))+
  grid(panel('자산별 공실률',t.as.map(x=>{const r=E.lease(x).rate;return `<a href="#/app/asset/${x.id}/lease">${V.bars([[esc(x.name.replace(' (가상)','')),r]],pct,'g').replace(/width:[\d.]+%/,`width:${r||0}%`)}</a>`;}).join('')+meta('공실 면적 ÷ 임대 가능 면적 × 100'),{cls:'c4'}),
    panel('분석 상태',v.analyses.length?V.donut(statusCounts().filter(x=>x[1]),v.analyses.length):V.empty('아직 실행한 분석이 없습니다.',`<a class="btn btn-gold btn-sm" href="#/app/analysis/feasibility">첫 분석 실행</a>`),{cls:'c4'}),
    panel('빠른 업무',`<ul class="list">${[['층별 임대현황 수정','leasing/floors'],['비교 사례 검토','valuation/comparables'],['투자수익 계산','simulation/return'],['종합보고서 작성','reports/comprehensive']].map(x=>`<li><div><b>${x[0]}</b></div><a class="btn btn-line btn-sm" href="#/app/${x[1]}">열기</a></li>`).join('')}</ul>`,{cls:'c4'}))+
  grid(panel('내 자산',table(['자산명','지역','>추정가치','>월 임대료','>공실률','>위험'],t.as.map(x=>[link(x),esc(x.region||'미확인'),won(E.value(x).mid),won(E.lease(x).rent),pct(E.lease(x).rate),E.risks(x).length+'건'])),{side:`<a class="link" href="#/app/properties">자산 목록</a>`}))}; };

const sub=(slug,fn)=>V.views['dashboard/'+slug]=fn;
sub('portfolio',()=>{ const t=totals(); const by=k=>Object.entries(t.as.reduce((m,a)=>(m[a[k]||'미확인']=(m[a[k]||'미확인']||0)+1,m),{}));
  return {body:!t.as.length?V.noAssets():grid(kpi('전체 자산',t.as.length,'개','권한 있는 자산 = 자산 목록',{cls:'hero-k',href:'#/app/properties'}),kpi('총 연면적',n(V.sum(t.as.map(a=>a.gfa))),'㎡','등록값 합계'),kpi('총 대지면적',n(V.sum(t.as.map(a=>a.landArea))),'㎡','등록값 합계'),kpi('등록 문서',V.sum(t.as.map(a=>a.docs.length)),'건','전체 버전'))+
  grid(panel('지역 구성',V.donut(by('region'),t.as.length),{cls:'c6'}),panel('용도지역 구성',V.donut(by('zoning'),t.as.length),{cls:'c6'}))+
  grid(panel('자산 구성표',table(['자산명','주소','용도','>연면적(㎡)','>준공'],t.as.map(a=>[link(a),esc(a.address),esc(a.use||'미확인'),n(a.gfa),a.built||'미확인']))))}; });
sub('progress',()=>{ const v=vis(), u=V.user(); return {body:grid(...statusCounts().map(s=>kpi(s[0],s[1],'건','분석 목록과 일치')))+
  grid(panel('분석 목록',table(['분석','자산','실행일시','상태','처리'],v.analyses.map(x=>[esc(x.title),link(V.asset(x.assetId)),x.at,statusBadge(x.status),V.flowButtons(x,'analysis')]),{empty:'실행한 분석이 없습니다.',action:`<a class="btn btn-gold" href="#/app/analysis/feasibility">분석 실행</a>`}),{side:['reviewer','admin'].includes(u.role)?'승인·반려 권한이 있습니다.':'승인은 검토 담당자가 합니다.'}))+
  grid(panel('보고서 검토 현황',table(['보고서','자산','상태',''],v.reports.map(x=>[esc(x.title),esc(V.asset(x.assetId).name),statusBadge(x.status),`<a class="btn btn-line btn-sm" href="#/app/report/${x.id}">열기</a>`]),{empty:'작성한 보고서가 없습니다.'})))}; });
sub('value-trend',()=>{ const a=V.cur(); if(!a) return {body:V.noAssets()}; const v=E.value(a);
  return {asset:true,body:grid(kpi('현재 추정 (중앙값)',won(v.mid),'',`${v.n}개 방법 적용`,{cls:'hero-k c4',col:'c4'}),kpi('추정 하한',won(v.low),'','방법별 최솟값',{col:'c4'}),kpi('추정 상한',won(v.high),'','방법별 최댓값',{col:'c4'}))+
  grid(panel('기준일별 추정가치',trend(a),{cls:'c8',side:'단위: 억원'}),panel('기록한 스냅샷',`${table(['기준일','>추정가치'],(a.history||[]).map(h=>[h.date,won(h.value)]),{empty:'아직 기록이 없습니다.'})}<div class="form-actions"><button class="btn btn-navy" data-act="snapshot">오늘 값 기록</button></div>`,{cls:'c4'}))+V.src(a)}; });
V.acts.snapshot=()=>{ const a=V.cur(), v=E.value(a).mid; if(v===null) return V.toast('계산할 자료가 부족합니다.'); a.history=(a.history||[]).filter(h=>h.date!==V.today()); a.history.push({date:V.today(),value:v}); V.log('가치 스냅샷 기록',a.name); V.saved('오늘 기준 추정가치를 기록했습니다.'); };
sub('rent',()=>{ const t=totals(); return {body:!t.as.length?V.noAssets():grid(kpi('월 임대료',won(t.rent),'','확인된 임대수익만 집계',{cls:'hero-k c4',col:'c4'}),kpi('연 임대료',won(t.rent===null?null:t.rent*12),'','월 임대료 × 12',{col:'c4'}),kpi('보증금 합계',won(V.sum(t.as.map(a=>E.lease(a).deposit))),'','임대 중 계약',{col:'c4'}))+
  grid(panel('자산별 월 임대료',V.columns(t.as.map(a=>a.name.replace(' (가상)','')),[{name:'월 임대료',color:'#101E30',data:t.as.map(a=>E.lease(a).rent)}],won,'자산별 월 임대료')))+
  grid(panel('상세',table(['자산','>월 임대료','>월 관리비','>보증금','>연 NOI','누락'],t.as.map(a=>{const l=E.lease(a);return [link(a,'lease'),won(l.rent),won(l.mgmt),won(l.deposit),won(E.noi(a)),!l.units?badge('임대자료 미확인','warn'):l.missing?badge(l.missing+'건 누락','warn'):badge('없음','ok')];}))+V.formula('NOI = (월 임대료 + 월 관리비) × 12 − 연간 운영비. 금융비용·감가상각·소득세는 제외합니다.')))}; });
sub('vacancy',()=>{ const t=totals(); return {body:!t.as.length?V.noAssets():grid(kpi('전체 공실률',pct(t.rate),'','면적 기준',{cls:'hero-k c4',col:'c4'}),kpi('공실 면적',n(t.vac),'㎡','',{col:'c4'}),kpi('임대 가능 면적',n(t.area),'㎡','',{col:'c4'}))+
  grid(panel('자산별 공실률',t.as.map(a=>{const r=E.lease(a).rate;return `<div class="hbar g"><span>${esc(a.name.replace(' (가상)',''))}</span><div class="t"><i style="width:${r||0}%"></i></div><b>${pct(r)}</b></div>`;}).join('')+V.formula('공실률 = 공실 면적 ÷ 임대 가능 면적 × 100. 임대 가능 면적이 0이면 산출하지 않습니다.'),{cls:'c6'}),
  panel('공실 층 목록',table(['자산','층','>면적(㎡)',''],t.as.flatMap(a=>a.leases.filter(l=>l.vacant).map(l=>[link(a),esc(l.floor),n(l.area),`<a class="link" href="#/app/leasing/vacancy-plan" data-act="pick" data-id="${a.id}">해소 전략</a>`])),{empty:'공실이 없습니다.'}),{cls:'c6'}))}; });
sub('alerts',()=>{ const t=totals(); return {body:grid(...['높음','주의','확인'].map(l=>kpi(l,t.risks.filter(r=>r.level===l).length,'건',l==='확인'?'자료 보완 필요':'정해진 기준 초과',{col:'c4'})))+
  grid(panel('알림 목록',riskList(t.risks),{side:`기준일 ${V.today()}`}))+grid(panel('적용 중인 위험 기준',table(['기준','>값','버전'],V.load().rules.map(r=>[esc(r.name),`${r.value}${esc(r.unit)}`,'v'+r.ver]))))}; });
})();
