/* AI 타당성 분석 8 + 자산가치 평가 6 + 검토·승인 흐름 */
'use strict';
(()=>{
const {E,esc,n,won,pct,panel,grid,kpi,table,badge,statusBadge,meta,field,form,empty,num,need}=V;

/* 검토 승인 흐름: 초안 → 검토 요청 → 승인/반려. AI는 승인할 수 없음 */
V.flowButtons=(x,kind)=>{ const role=V.user().role, boss=role==='admin'||role==='reviewer', b=(s,t,c)=>`<button class="btn btn-sm ${c||'btn-line'}" data-act="flow" data-k="${kind}" data-id="${x.id}" data-s="${s}">${t}</button>`;
  const view=kind==='analysis'?`<button class="btn btn-line btn-sm" data-act="viewAnalysis" data-id="${x.id}">근거</button> `:'';
  if(x.status==='초안'||x.status==='반려') return view+b('검토 요청','검토 요청');
  if(x.status==='검토 요청') return view+(boss?b('승인','승인','btn-navy')+' '+b('반려','반려'):badge('검토 대기','info'));
  return view; };
V.acts.flow=el=>{ const db=V.load(), x=db[el.dataset.k==='analysis'?'analyses':'reports'].find(r=>r.id===el.dataset.id), s=el.dataset.s;
  if((s==='승인'||s==='반려')&&!['admin','reviewer'].includes(V.user().role)) return V.toast('승인 권한이 없습니다.');
  const apply=c=>{ x.status=s; (x.trail=x.trail||[]).push({at:V.now(),who:V.user().name,s,comment:c||''}); V.log(`${el.dataset.k==='analysis'?'분석':'보고서'} ${s}`,x.title); V.closeModal(); V.saved(`${s} 처리했습니다.`); };
  if(s==='반려'){ V.pendingFlow=apply; return V.modal('반려 사유',form('reject',[field('c','보완이 필요한 내용','',{type:'textarea',wide:1,req:1})],'반려하기')); }
  apply(); };
V.forms.reject=d=>V.pendingFlow(d.c);
V.acts.viewAnalysis=el=>{ const x=V.load().analyses.find(r=>r.id===el.dataset.id); V.modal(esc(x.title),findings(x.items)+meta(`실행 ${x.at} · 규칙 버전 ${x.ruleVer} · 상태 ${x.status}`)+(x.trail?.length?`<h3 style="margin-top:16px">처리 이력</h3>`+table(['일시','담당','처리','의견'],x.trail.map(t=>[t.at,esc(t.who),t.s,esc(t.comment)])):'')); };

/* 분석 항목: [상태, 제목, 근거, 추가 확인] — 상태는 양호/주의/높음/확인 */
const item=(s,t,b,d)=>({s,t,b,d});
const has=(v,t,basis,todo)=>v!==null&&v!==undefined&&v!==''?item('양호',t,basis(v),todo||'원문 대조'):item('확인',t+' 미확인','자료가 등록되지 않았습니다.',todo||'자료 등록');
const docOk=(a,t)=>a.docs.some(d=>d.type===t&&d.status==='검증 완료');
const findings=items=>table(['판정','항목','근거','추가 확인'],items.map(i=>[badge(i.s,{양호:'ok',주의:'warn',높음:'bad',확인:'info'}[i.s]),`<b>${esc(i.t)}</b>`,esc(i.b),esc(i.d)]));
V.findings=findings;
const spec={
 location:{need:['교통 자료','기준일·출처'],data:'data/market',run:a=>{const m=a.market;return [has(m.subway,'지하철 접근성',v=>`${v} · ${m.source} ${m.asOf}`,'실측 도보 동선 확인'),has(m.bus,'버스 접근성',v=>`${v} · ${m.source} ${m.asOf}`,'노선 수 확인'),has(m.stores,'주변시설·업종',v=>v,'현장 조사'),has(a.parking,'주차 여건',v=>`주차 ${v}면, 연면적 ${n(a.gfa)}㎡`,'법정 주차대수 확인')];}},
 commercial:{need:['유동인구','배후인구','주변 임대료'],data:'data/market',run:a=>{const m=a.market;return [has(m.flow,'유동인구',v=>`${v} · ${m.source}`,'시간대별 분포'),has(m.pop,'배후 수요',v=>`${v} · ${m.source}`,'가구 구성'),has(m.rentLow,'주변 임대료 수준',v=>`㎡당 월 ${v}~${m.rentHigh}만원 · ${m.source} ${m.asOf}`,'층·면적 조건 비교'),item(E.lease(a).rate===null?'확인':E.lease(a).rate>=V.rule('r1')?'주의':'양호','자체 임대 수요',`공실률 ${pct(E.lease(a).rate)}`,'문의·중개 이력 확인')];}},
 building:{need:['건축물대장','연면적·층수','사용승인'],data:'data/ledger',run:a=>[item(docOk(a,'건축물대장')?'양호':'확인','건축물대장 대조',docOk(a,'건축물대장')?'검증 완료 문서 있음':'검증 완료 문서 없음','원문 업로드·검증'),item(E.age(a)===null?'확인':E.age(a)>=V.rule('r3')?'주의':'양호','노후도',E.age(a)===null?'사용승인 연도 미확인':`${E.age(a)}년 경과 (기준 ${V.rule('r3')}년)`,'안전·설비 점검 결과'),has(a.gfa,'면적',v=>`연면적 ${n(v)}㎡, 지상 ${a.floors}층`,'대장 면적과 임대면적 비교'),item(a.elevator===0&&a.floors>=4?'주의':a.elevator===null?'확인':'양호','승강기',a.elevator===null?'미확인':`${a.elevator}대 / 지상 ${a.floors}층`,'접근성 개선 검토')]},
 rights:{need:['등기부등본'],data:'data/registry',run:a=>{const d=a.docs.filter(x=>x.type==='등기부등본').pop(); if(!d) return [item('확인','권리관계 전체 미확인','등기부등본이 없습니다.','직접 발급한 등기부 업로드')]; return d.fields.map(f=>item(!f.v?'확인':f.verified&&!/근저당|압류/.test(f.k)?'양호':'주의',f.k,f.v?`${f.v} (${d.name} ${f.page}쪽, ${f.verified?'검증':'미검증'})`:'값 없음','법률 전문가 확인 (확정 판단 아님)'));}},
 regulation:{need:['토지이용계획','용도지역','건폐율·용적률'],data:'data/land-use',run:a=>{const r=(cur,max,t)=>cur===null||max===null?item('확인',t+' 미확인','현재값 또는 상한 없음','토지이용계획·조례 확인'):item(cur>max?'높음':'양호',t,`현재 ${cur}% / 상한 ${max}% (여유 ${V.f1(max-cur)}%p)`,'조례 상한과 지구단위계획 확인'); return [has(a.zoning,'용도지역',v=>v,'행위제한 확인'),r(a.bcr,a.bcrMax,'건폐율'),r(a.far,a.farMax,'용적률'),item(docOk(a,'토지이용계획')?'양호':'확인','토지이용계획확인서',docOk(a,'토지이용계획')?'검증 완료':'검증 문서 없음','인허가 가능 여부는 전문가 검토')];}},
 competitiveness:{need:['비교 거래','주변 임대료'],data:'data/transactions',run:a=>{const c=a.comps.filter(x=>x.include), l=E.lease(a), per=l.rent!==null&&l.area>l.vac?l.rent/(l.area-l.vac):null, m=a.market; return [item(c.length>=3?'양호':'확인','비교 거래 수',`${c.length}건 사용`,'3건 이상 확보 권장'),item(E.compUnit(a)===null?'확인':'양호','대지 ㎡당 거래 단가',E.compUnit(a)===null?'비교 사례 없음':`중앙값 ${won(E.compUnit(a))}`,'거래 조건 차이 보정'),item(per===null||m.rentLow===null?'확인':per<m.rentLow?'주의':'양호','임대료 경쟁력',per===null?'임대료 미확인':`현재 ㎡당 ${per.toFixed(2)}만원 / 주변 ${m.rentLow??'미확인'}~${m.rentHigh??'미확인'}만원`,'층별 조건 비교'),item(a.parking===null?'확인':a.parking<10?'주의':'양호','주차 경쟁력',`${a.parking??'미확인'}면`,'인근 주차장 확인')];}},
 feasibility:{need:['임대현황','운영비','가치 자료','목표'],data:'leasing/floors',run:a=>{const inv=E.invest(a), v=E.value(a), g=V.load().goals[a.id]; return [item(E.noi(a)===null?'확인':E.noi(a)>0?'양호':'높음','순영업소득',`연 NOI ${won(E.noi(a))}`,'운영비 증빙 확인'),item(inv.dscr===null?'확인':inv.dscr<V.rule('r4')?'높음':'양호','원리금 상환 여력',inv.dscr===null?'대출 조건 또는 NOI 미확인':`DSCR ${inv.dscr.toFixed(2)}배`,'금리 변동 검토'),item(v.mid===null||a.price===null?'확인':a.price>v.high?'주의':'양호','가격 타당성',v.mid===null?'추정 자료 부족':`등록가 ${won(a.price)} / 추정 ${won(v.low)}~${won(v.high)}`,'거래 조건 확인'),item(g?'양호':'확인','건물주 목표',g?`${g.goal} · 예산 ${won(g.budget)}`:'목표 미설정','컨설팅 > 목표 설정'),...E.risks(a).filter(r=>r.level!=='확인').map(r=>item(r.level,r.title,r.basis,r.todo))];}},
 risk:{need:['임대현황','문서','대출 조건'],data:'data/upload',run:a=>{const r=E.risks(a).map(x=>item(x.level,x.title,x.basis,x.todo)); return r.length?r:[item('양호','기준 초과 위험 없음','현재 등록 자료 기준','자료 갱신 시 다시 실행')];}}
};
V.spec=spec;
V.group('analysis').subs.forEach(s=>{ V.views['analysis/'+s.slug]=need(a=>{ const sp=spec[s.slug], items=sp.run(a), db=V.load(), runs=db.analyses.filter(x=>x.assetId===a.id&&x.type===s.slug);
  const c=k=>items.filter(i=>i.s===k).length;
  return {actions:`<button class="btn btn-gold" data-act="runAnalysis" data-type="${s.slug}">분석 실행·초안 저장</button>`,
  body:grid(kpi('양호',c('양호'),'항목','근거 확인됨'),kpi('주의',c('주의'),'항목','검토 필요'),kpi('높음',c('높음'),'항목','우선 대응'),kpi('확인 필요',c('확인'),'항목','자료 부족'))+
  grid(panel(`${s.name} 결과`,findings(items)+meta('판정은 등록 자료와 관리자가 승인한 기준으로 계산한 규칙 결과입니다. 점수는 산정 기준이 확정되기 전에는 표시하지 않습니다.'),{cls:'c8'}),
   panel('필요 자료',`<ul class="list">${sp.need.map(x=>`<li><div>${x}</div></li>`).join('')}</ul><div class="form-actions"><a class="btn btn-line" href="#/app/${sp.data}">자료 보완</a></div>`,{cls:'c4'}))+
  grid(panel('저장한 분석',table(['분석','실행일시','상태','처리'],runs.map(x=>[esc(x.title),x.at,statusBadge(x.status),V.flowButtons(x,'analysis')]),{empty:'저장한 초안이 없습니다. 위의 실행 버튼을 누르세요.'})))+V.src(a)}; }); });
V.acts.runAnalysis=el=>{ const a=V.cur(), type=el.dataset.type, name=V.group('analysis').subs.find(s=>s.slug===type).name; el.disabled=true; el.textContent='분석 중…';
  setTimeout(()=>{ V.load().analyses.unshift({id:V.uid('n'),assetId:a.id,type,title:name,at:V.now(),status:'초안',items:spec[type].run(a),ruleVer:V.load().rules.map(r=>'v'+r.ver).join('/'),snapshot:{noi:E.noi(a),vacancy:E.lease(a).rate,asOf:a.asOf},trail:[{at:V.now(),who:V.user().name,s:'초안',comment:''}]}); V.log('분석 실행',a.name+' · '+name); V.saved('분석 초안을 저장했습니다.'); },600); };

/* ---------- 05 가치평가 ---------- */
const P=(s,fn)=>V.views['valuation/'+s]=need(fn);
const notOfficial='<div class="alert"><span>아래 값은 등록 자료로 계산한 추정이며 공식 감정평가가 아닙니다.</span></div>';
P('current',a=>{ const v=E.value(a); return {body:notOfficial+grid(kpi('추정 중앙값',won(v.mid),'',`기준일 ${a.asOf}`,{cls:'hero-k',col:'c4'}),kpi('하한',won(v.low),'',`${v.n}개 방법 중 최솟값`,{col:'c4'}),kpi('상한',won(v.high),'','최댓값',{col:'c4'}))+
  grid(panel('방법별 결과',V.columns(['비교사례','수익환원','원가'],[{name:'추정값',color:'#101E30',data:v.methods.map(m=>m[1]===null?null:Math.round(m[1]))}],won,'방법별 추정가치')+table(['방법','>추정값'],v.methods.map(m=>[m[0],won(m[1])])),{cls:'c8'}),
  panel('적용 가정',table(['가정','>값'],[['환원율',pct(a.capRate)],['환원율 근거',esc(a.capBasis||'미확인')],['건물 신축단가(㎡)',won(a.unitCost)],['내용연수',a.life+'년'],['비교 사례',a.comps.filter(c=>c.include).length+'건']])+`<div class="form-actions"><button class="btn btn-navy" data-act="snapshot">오늘 값 기록</button><a class="btn btn-line" href="#/app/reports/comprehensive">보고서 작성</a></div>`,{cls:'c4'}))+V.src(a)}; });
P('comparables',a=>({body:grid(kpi('사용 사례',a.comps.filter(c=>c.include).length,'건','',{col:'c4'}),kpi('대지 ㎡당 중앙값',won(E.compUnit(a)),'','',{col:'c4'}),kpi('비교 추정가치',won(E.comp(a)),'','중앙값 × 대지면적',{cls:'hero-k',col:'c4'}))+
  grid(panel('사례 선택',a.comps.length?`<form data-form="comps">${table(['사용','거래일','유형','>대지 ㎡당','>거리(m)','>면적 차이','제외 사유'],a.comps.map((c,i)=>[`<input type="checkbox" name="i${i}" ${c.include?'checked':''} aria-label="${c.date} 사례 사용">`,c.date,esc(c.use),won(c.price/c.land),n(c.dist),a.landArea?pct((c.land-a.landArea)/a.landArea*100):'미산출',`<input class="inp" name="r${i}" value="${esc(c.reason)}" aria-label="제외 사유">`]))}<div class="form-actions"><button class="btn btn-navy">선택 적용</button><a class="btn btn-line" href="#/app/data/transactions">사례 추가</a></div></form>`:empty('비교할 거래 사례가 없습니다.','<a class="btn btn-gold" href="#/app/data/transactions">거래 사례 입력</a>')))+V.src(a)}));
V.forms.comps=d=>{ const a=V.cur(); const bad=a.comps.some((c,i)=>!d['i'+i]&&!d['r'+i].trim()); if(bad) return V.toast('제외한 사례에는 사유를 적어 주세요.'); a.comps.forEach((c,i)=>{ c.include=!!d['i'+i]; c.reason=c.include?'':d['r'+i]; }); V.hist(a,'비교 사례 선택 변경'); V.saved('적용했습니다.'); };
P('land',a=>{ const u=E.compUnit(a); return {body:notOfficial+grid(kpi('공시지가 기준',won(E.land(a)),'','',{col:'c4'}),kpi('거래단가 기준',won(E.comp(a)),'','거래가에는 건물분이 포함됨',{col:'c4'}),kpi('공시 대비 거래단가',u!==null&&a.officialPrice>0?(u/a.officialPrice).toFixed(2):'미산출','배','',{col:'c4'}))+
  grid(panel('산정표',table(['구분','>대지면적(㎡)','>㎡당 단가','>토지가치'],[['개별공시지가',n(a.landArea),won(a.officialPrice),won(E.land(a))],['비교거래 중앙값',n(a.landArea),won(u),won(E.comp(a))]])+V.formula('토지가치 = 대지면적 × ㎡당 단가'),{cls:'c7'}),panel('보정률 적용',form('adjust',[field('adj','공시지가 보정률 (배)',a.adj??1,{type:'number',step:0.05,help:'시세 반영 가정. 근거를 보고서에 적어야 합니다.'})],'적용')+`<p class="big-num">${won(E.land(a)===null?null:E.land(a)*(a.adj??1))}</p><p class="meta">보정 후 토지가치</p>`,{cls:'c5'}))+V.src(a)}; });
V.forms.adjust=d=>{ if(!(+d.adj>0)) return V.toast('0보다 큰 값을 입력하세요.'); V.cur().adj=+d.adj; V.saved('적용했습니다.'); };
P('building',a=>{ const age=E.age(a), left=age===null?null:Math.max(1-age/a.life,0.1); return {body:notOfficial+grid(kpi('건물 추정가치',won(E.building(a)),'','원가법',{cls:'hero-k',col:'c4'}),kpi('잔존가치율',left===null?'미산출':pct(left*100),'','최저 10%',{col:'c4'}),kpi('경과연수',age??'미확인','년',`내용연수 ${a.life}년`,{col:'c4'}))+
  grid(panel('산정 가정',form('bldVal',[field('unitCost','신축 단가 (㎡당 만원)',a.unitCost,{type:'number',req:1,help:'공신력 있는 기준으로 확인 필요'}),field('life','내용연수 (년)',a.life,{type:'number',req:1,step:1})],'다시 계산')+V.formula('건물가치 = 연면적 × 신축 단가 × max(1 − 경과연수 ÷ 내용연수, 0.1)')))+V.src(a)}; });
V.forms.bldVal=d=>{ if(!(+d.unitCost>0)||!(+d.life>0)) return V.toast('0보다 큰 값을 입력하세요.'); const a=V.cur(); a.unitCost=+d.unitCost; a.life=+d.life; V.saved('다시 계산했습니다.'); };
const incomeOut=(noi,cap)=>{ const v=E.income(null,cap,noi); return `<p class="big-num">${v===null?'미산출':won(v)}</p><p class="meta">${!(cap>0)?'환원율은 0보다 커야 합니다.':noi===null?'NOI를 계산할 임대·운영 자료가 필요합니다.':'NOI '+won(noi)+' ÷ 환원율 '+cap+'%'}</p>`+(noi!==null&&cap>0?table(['환원율','>추정가치'],[-1,-0.5,0,0.5,1].map(d=>cap+d).filter(c=>c>0).map(c=>[c.toFixed(1)+'%',won(noi/(c/100))])):''); };
P('income',a=>({body:notOfficial+grid(panel('가정 바꾸기',`<div class="fgrid">${field('cap','환원율 (%)',a.capRate,{type:'number',step:0.1}).replace('id="f-cap"','id="f-cap" data-live="cap"')}</div><div class="form-actions"><button class="btn btn-navy" data-act="saveCap">이 환원율 저장</button></div>`+V.formula('수익가치 = 안정화 NOI ÷ 환원율. NOI = 유효 임대수입(임대료+관리비) − 운영비')+table(['항목','>연간'],[['임대료',won(E.lease(a).rent===null?null:E.lease(a).rent*12)],['관리비',won(E.lease(a).mgmt===null?null:E.lease(a).mgmt*12)],['운영비',won(E.opex(a))],['NOI',won(E.noi(a))]]),{cls:'c6'}),
  panel('수익환원 추정',`<div id="incomeOut" aria-live="polite">${incomeOut(E.noi(a),a.capRate)}</div>`,{cls:'c6'}))+V.src(a)}));
V.lives.cap=el=>document.getElementById('incomeOut').innerHTML=incomeOut(E.noi(V.cur()),num(el.value));
V.acts.saveCap=()=>{ const c=num(document.getElementById('f-cap').value); if(!(c>0)) return V.toast('환원율은 0보다 커야 합니다.'); const a=V.cur(); a.capRate=c; V.hist(a,'환원율 변경 '+c+'%'); V.saved(); };
const SC={보수:{g:0,cap:0.6},기준:{g:2,cap:0},낙관:{g:4,cap:-0.4}};
P('scenario',a=>{ const s=a.scen||JSON.parse(JSON.stringify(SC)), noi=E.noi(a), yrs=[0,1,2,3,4,5];
  const calc=k=>yrs.map(y=>{ const cap=a.capRate>0?a.capRate+s[k].cap:null; return noi!==null&&cap>0?Math.round(noi*Math.pow(1+s[k].g/100,y)/(cap/100)):null; });
  return {body:notOfficial+grid(panel('5년 가치 시나리오',V.columns(yrs.map(y=>y?`${y}년 후`:'현재'),[{name:'보수',color:'#9AA8BD',data:calc('보수')},{name:'기준',color:'#101E30',data:calc('기준')},{name:'낙관',color:'#D6B578',data:calc('낙관')}],won,'시나리오별 가치'),{cls:'c8',side:'수익환원 방식'}),
  panel('가정',`<form data-form="scen">${table(['시나리오','>NOI 연 증가율 %','>환원율 가감 %p'],Object.keys(s).map(k=>[k,`<input class="inp" type="number" step="0.1" name="g${k}" value="${s[k].g}" aria-label="${k} 증가율">`,`<input class="inp" type="number" step="0.1" name="c${k}" value="${s[k].cap}" aria-label="${k} 환원율 가감">`]))}<div class="form-actions"><button class="btn btn-navy">다시 계산</button></div></form>`+meta('미래 가치는 보장되지 않습니다.'),{cls:'c4'}))+grid(panel('연도별 값',table(['시점','>보수','>기준','>낙관'],yrs.map(y=>[y?y+'년 후':'현재',won(calc('보수')[y]),won(calc('기준')[y]),won(calc('낙관')[y])]))))+V.src(a)}; });
V.forms.scen=d=>{ const a=V.cur(); a.scen={}; Object.keys(SC).forEach(k=>a.scen[k]={g:+d['g'+k]||0,cap:+d['c'+k]||0}); V.saved('다시 계산했습니다.'); };
})();
