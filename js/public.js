/* 공개 페이지 · 로그인 · 회원가입 */
'use strict';
(()=>{
const {esc}=V;
const brand=(href='#/')=>`<a class="brand" href="${href}" aria-label="VESTRA AI 홈"><img class="m" src="assets/mark.png" alt=""><img class="w" src="assets/wordmark.png" alt="VESTRA AI"></a>`;
V.brand=brand;
const nav=[['#/service','Service'],['#/process','Process'],['#/platform','Platform'],['#/contact','Request'],['#/about','About']];
const header=cur=>{ const u=V.user(); const cta=u?`<a class="btn btn-gold" href="#/app/dashboard">대시보드</a>`:`<a class="btn btn-ghost" href="#/login">로그인</a><a class="btn btn-gold" href="#/signup">회원가입</a>`;
  return `<header class="hd ${cur==='/'?'':'solid'}"><div class="hd-in">${brand()}<nav class="gnb" aria-label="주 메뉴">${nav.map(n=>`<a href="${n[0]}" class="${n[0]==='#/'+cur.split('/')[1]?'on':''}">${n[1]}</a>`).join('')}</nav><div class="hd-cta">${cta}</div><button class="burger" data-act="mnav" aria-label="메뉴 열기">${V.icon('menu')}</button></div></header>
  <nav class="mnav" aria-label="모바일 메뉴"><button class="x" data-act="mnav" aria-label="메뉴 닫기">×</button>${nav.map(n=>`<a href="${n[0]}">${n[1]}</a>`).join('')}${u?`<a href="#/app/dashboard">대시보드</a>`:`<a href="#/login">로그인</a><a href="#/signup">회원가입</a>`}</nav>`; };
const footer=()=>`<footer class="ft"><div class="wrap"><div class="ft-top"><button data-act="top">↑ 맨 위로</button><nav><a href="#/contact">상담 문의</a><a href="#/privacy">개인정보처리방침</a><a href="#/terms">이용약관</a><a href="#/admin">관리자</a></nav></div>
<div class="ft-mid"><div><p class="label">Let’s connect with MG GROUP</p><ul><li><a href="#/service">서비스 소개</a></li><li><a href="#/process">분석 절차</a></li><li><a href="#/platform">플랫폼 전체 메뉴</a></li><li><a href="#/about">브랜드</a></li></ul></div>
<div class="ft-info"><img src="assets/logo-full.png" alt="VESTRA AI by MG GROUP"><p>행복한 건물, 행복한 건물주를 만드는<br>AI 부동산 종합 솔루션</p><p>ⓒ 2026 MG GROUP. All rights reserved.</p></div></div></div>
<p class="ft-giant" aria-hidden="true">BEYOND THE BUILDING</p></footer>`;
const pub=(cur,body,o={})=>header(cur)+`<main id="main">${body}</main>`+footer()+(o.float===false?'':`<a class="floating" href="${V.user()?'#/app/dashboard':'#/signup'}"><img src="assets/icon-192.png" alt="">${V.user()?'내 대시보드 열기':'분석 시작하기'} <span aria-hidden="true">↗</span></a>`);
const phead=(crumbs,title,desc)=>`<div class="phead"><div class="wrap"><nav class="crumbs" aria-label="현재 위치">${crumbs.map(c=>c[1]?`<a href="${c[1]}">${c[0]}</a><span>/</span>`:`<span>${c[0]}</span>`).join('')}</nav><h1>${title}</h1>${desc?`<p>${desc}</p>`:''}</div></div>`;

/* 서비스 6개 */
const art=i=>{ const g='#D6B578', s=`fill="none" stroke="${g}" stroke-width="1.4"`;
  const a=[
   `<g ${s}><path d="M60 250V120l70-30v160M130 250V60l90 36v154M220 250V140l60 24v86M20 250h360"/>${Array.from({length:8},(_,k)=>`<path d="M145 ${92+k*19}h60"/>`).join('')}</g>`,
   `<g ${s}>${Array.from({length:7},(_,k)=>`<circle cx="200" cy="125" r="${20+k*22}" opacity="${1-k*.12}"/>`).join('')}<path d="M200 125L310 40"/></g><circle cx="200" cy="125" r="9" fill="${g}"/>`,
   `<g fill="${g}">${[60,95,85,130,150,185].map((h,k)=>`<rect x="${58+k*50}" y="${230-h}" width="28" height="${h}" opacity="${.35+k*.13}"/>`).join('')}</g><path d="M40 230h320" ${s}/>`,
   `<g ${s}>${Array.from({length:6},(_,k)=>`<rect x="110" y="${40+k*31}" width="180" height="31"/>`).join('')}</g><g fill="${g}">${[0,1,3,4,5].map(k=>`<rect x="116" y="${45+k*31}" width="${[168,168,0,120,168,168][k]}" height="21"/>`).join('')}</g>`,
   `<path d="M40 210C110 200 130 150 190 140S280 90 350 40" ${s}/><path d="M305 40h45v45" ${s}/><g ${s} opacity=".45"><path d="M40 210h320M40 160h320M40 110h320M40 60h320"/></g>`,
   `<g ${s}><path d="M120 30h120l40 40v150H120zM240 30v40h40"/>${[100,124,148,172].map(y=>`<path d="M145 ${y}h110"/>`).join('')}</g><circle cx="270" cy="200" r="32" fill="${g}"/><path d="M256 200l10 10 18-20" fill="none" stroke="#07162A" stroke-width="5"/>`];
  return `<svg viewBox="0 0 400 250" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${a[i]}</svg>`; };
const services=[
 {id:'feasibility',n:'AI 타당성 분석',en:'Feasibility',d:'입지부터 위험까지 8개 관점의 진단 초안',g:'analysis',in:['건축물대장·토지대장','토지이용계획','층별 임대현황','상권·입지 자료'],out:['관점별 진단과 근거','미확인 자료 목록','위험 항목과 중요도','검토 요청용 초안']},
 {id:'valuation',n:'자산가치 평가',en:'Valuation',d:'비교사례·수익·원가 세 방식의 추정 범위',g:'valuation',in:['비교 거래 사례','공시지가와 면적','임대료와 운영비','환원율 근거'],out:['추정 범위와 중앙값','방법별 산식','제외 사례와 사유','보수·기준·낙관 시나리오']},
 {id:'investment',n:'투자수익 시뮬레이션',en:'Investment',d:'매입비용부터 회수기간까지 가정 비교',g:'simulation',in:['매입가와 부대비용','대출금·금리·기간','운영비 항목','임대료 상승 가정'],out:['ROI·자기자본수익률·DSCR','연도별 현금흐름','손익분기 임대율','투자 회수 시점']},
 {id:'leasing',n:'임대·공실 관리',en:'Leasing',d:'층별 계약과 공실을 한눈에, 개선안까지',g:'leasing',in:['층별 임차인·면적','보증금·임대료·관리비','계약 만료일','유사 임대 사례'],out:['면적 기준 공실률','만기·집중 위험','제안 임대료 범위','공실 해소 과제']},
 {id:'valueup',n:'밸류업·매각 전략',en:'Value up',d:'리모델링, 용도, 매각 시점을 비교',g:'value-up',in:['준공연도·설비 상태','용적률·건폐율','개선 공사비 가정','건물주 목표'],out:['대안별 비용과 효과','회수기간 비교','매각 장애요인','실행 로드맵']},
 {id:'report',n:'보고서 자동화',en:'Report',d:'초안 작성, 검토, 승인, PDF·엑셀 출력',g:'reports',in:['검증된 자산 데이터','분석·평가 결과','보고서 템플릿','검토자 의견'],out:['6종 분석보고서','작성·검토·승인 이력','PDF 인쇄','엑셀 파일']}];
const serviceCards=()=>`<div class="works">${services.map((s,i)=>`<a class="work" href="#/service/${s.id}"><div class="vis">${art(i)}<em>${s.en}</em></div><h3>${s.n}</h3><p>${s.d}</p></a>`).join('')}</div>`;

const steps=[
 ['자산 등록','주소와 건물·토지 기본 정보를 입력합니다.','properties/building',['주소, 지번, 용도','층수, 면적, 준공연도','중복 후보 경고']],
 ['목적 설정','매각, 임대, 밸류업 중 건물주의 목표를 정합니다.','consulting/goals',['목표와 우선순위','투자 한도와 기간','허용할 수 없는 조건']],
 ['문서 업로드','공부 서류와 임대 자료를 올립니다.','properties/documents',['PDF·JPG·PNG, 10MB 이하','원문 버전 관리','등기부는 직접 발급분만 사용']],
 ['필드 검증','추출값을 원문과 대조해 확정합니다.','data/upload',['항목별 페이지와 신뢰도','수정 이력 보존','미검증 값 구분 표시']],
 ['진단·가치 분석','정해진 산식으로 계산하고 근거를 정리합니다.','analysis/feasibility',['8개 분석 관점','세 가지 가치평가 방식','누락값은 미확인 처리']],
 ['전문가 검토·승인','초안을 검토해 반려하거나 승인합니다.','dashboard/progress',['초안, 검토 요청, 승인·반려','AI는 스스로 승인할 수 없음','승인본만 고객 공유']],
 ['보고서 출력','승인본을 PDF와 엑셀로 내보냅니다.','reports/export',['표지와 근거·가정 표기','권한 확인 후 다운로드','상담 이력에 연결']]];
const stepList=()=>`<div class="steps">${steps.map((s,i)=>`<a class="step" href="#/process/${i+1}"><b>${i+1}</b><h3>${s[0]}</h3><p>${s[1]}</p><i aria-hidden="true">↗</i></a>`).join('')}</div>`;

/* 층별 단면 시연 */
const demoF=[['6F','사무',290,420],['5F','디자인 스튜디오',380,540],['4F','IT 기업',380,560],['3F','사무',380,550],['2F','브랜드 사무',380,590],['1F','카페',290,760],['B1','촬영 스튜디오',380,420]];
let vac=new Set([0,3]);
function readout(){ const area=V.sum(demoF.map(f=>f[2])), va=V.sum(demoF.filter((f,i)=>vac.has(i)).map(f=>f[2])), rent=V.sum(demoF.filter((f,i)=>!vac.has(i)).map(f=>f[3])), noi=rent*12-8600, val=noi>0?noi/0.05:null;
  return `<div><span>공실률 (면적 기준)</span><b>${V.f1(va/area*100)}<small>%</small></b></div><div><span>월 임대료</span><b>${V.n(rent)}<small>만원</small></b></div><div><span>연 순영업소득 NOI</span><b>${V.won(noi)}</b></div><div><span>수익환원 추정가치</span><b>${val===null?'미산출':V.won(val)}</b></div>`; }
const stack=()=>`<div class="stack"><div class="bldg" role="group" aria-label="층별 임대 상태. 층을 누르면 공실과 임대 중이 바뀝니다">${demoF.map((f,i)=>`<button class="floor" data-act="floor" data-i="${i}" aria-pressed="${vac.has(i)}"><b>${f[0]}</b><span>${f[1]}</span><i>${vac.has(i)?'공실':'임대 중'}</i></button>`).join('')}</div>
<div><div class="readout" aria-live="polite">${readout()}</div><p class="note">가상 시연입니다. 연 운영비 8,600만원, 환원율 5%를 가정했습니다. 실제 가치평가 결과가 아닙니다.</p></div></div>`;
V.acts.floor=el=>{ const i=+el.dataset.i; vac.has(i)?vac.delete(i):vac.add(i); el.setAttribute('aria-pressed',vac.has(i)); el.querySelector('i').textContent=vac.has(i)?'공실':'임대 중'; document.querySelector('.readout').innerHTML=readout(); };

V.views['/']=()=>pub('/',`
<section class="hero">
<img class="hero-mark" src="assets/mark.png" alt="">
<h1>Intelligent Property.<br>Extraordinary Value.</h1>
<div class="hero-row"><p><strong>건물의 가치를 넘어, 자산의 미래를 설계하다.</strong>흩어진 서류와 임대 자료를 모아 타당성, 가치, 수익을 근거와 함께 진단합니다.</p><a class="orb" href="${V.user()?'#/app/dashboard':'#/signup'}">${V.user()?'대시보드<br>열기':'분석<br>시작하기'}</a></div>
</section>
<section class="sec dark"><div class="wrap"><div class="sec-head"><div><p class="label">Live section</p><h2 class="title">한 층이 비면, 건물의 가치가 달라집니다</h2><p class="lead">층을 눌러 공실로 바꿔 보세요. 공실률과 순영업소득, 추정가치가 같은 산식으로 다시 계산됩니다.</p></div></div>${stack()}</div></section>
<section class="sec"><div class="wrap"><div class="sec-head"><div><p class="label">What we analyze</p><h2 class="title">Great assets start with honest numbers.</h2></div><a class="btn btn-line btn-lg" href="#/service">서비스 전체 보기</a></div>${serviceCards()}</div></section>
<section class="sec tint"><div class="wrap"><div class="sec-head"><div><p class="label">Process</p><h2 class="title">등록에서 승인 보고서까지 일곱 단계</h2></div></div>${stepList()}</div></section>
<section class="sec dark"><div class="wrap"><div class="sec-head"><div><p class="label">Roadmap</p><h2 class="title">진단에서 자산관리 파트너까지</h2></div></div>${phases()}</div></section>
<a class="marquee" href="#/contact" aria-label="상담 문의하기"><span aria-hidden="true">${'<b>Request a diagnosis ●</b><b>내 건물 진단 문의 ●</b>'.repeat(6)}</span></a>`);
const phases=()=>`<div class="phases">${[[1,'진단과 보고',['dashboard','properties','data','analysis','valuation','reports','admin']],[2,'전략과 수익',['sale','leasing','value-up','simulation']],[3,'컨설팅과 관리',['consulting','customers']]].map(p=>`<div class="phase"><b>${p[0]}</b><h3>${p[1]}</h3><ul>${p[2].map(id=>`<li><a href="#/platform/${id}">${V.group(id).name}</a></li>`).join('')}</ul></div>`).join('')}</div>`;

V.views['/service']=id=>{ const s=services.find(x=>x.id===id);
  if(!s) return pub('/service',phead([['홈','#/'],['서비스']],'Our Service','건물주의 결정에 필요한 여섯 가지 일을 하나의 데이터로 연결합니다.')+`<section class="sec"><div class="wrap">${serviceCards()}</div></section>`);
  const g=V.group(s.g), i=services.indexOf(s), nx=services[(i+1)%services.length];
  return pub('/service',phead([['홈','#/'],['서비스','#/service'],[s.n]],s.en,`${s.n} — ${s.d}`)+
  `<section class="sec"><div class="wrap"><div class="split"><div><h2>필요한 자료</h2><ul>${s.in.map(x=>`<li>${x}</li>`).join('')}</ul></div><div><h2>받아보는 결과</h2><ul>${s.out.map(x=>`<li>${x}</li>`).join('')}</ul></div></div></div></section>
  <section class="sec tint"><div class="wrap"><p class="label">${g.name}</p><div class="rows">${g.subs.map(x=>`<a class="rowlink" href="#/app/${g.id}/${x.slug}"><h3>${x.name}</h3><p>${x.desc}</p><span class="link">화면 열기</span></a>`).join('')}</div>
  <div class="form-actions"><a class="btn btn-gold btn-lg" href="#/app/${g.id}/${g.subs[0].slug}">지금 이용하기</a><a class="btn btn-line btn-lg" href="#/contact">상담 문의</a><a class="btn btn-line btn-lg" href="#/service/${nx.id}">다음: ${nx.n}</a></div></div></section>`); };

V.views['/process']=n=>{ const s=steps[+n-1];
  if(!s) return pub('/process',phead([['홈','#/'],['분석 절차']],'How we work','사람이 손으로 하던 타당성 분석을 일곱 단계의 기록 가능한 절차로 바꿉니다.')+`<section class="sec"><div class="wrap">${stepList()}</div></section>`);
  return pub('/process',phead([['홈','#/'],['분석 절차','#/process'],[s[0]]],`${n}. ${s[0]}`,s[1])+`<section class="sec"><div class="wrap"><div class="split"><div><h2>이 단계에서 확인하는 것</h2><ul>${s[3].map(x=>`<li>${x}</li>`).join('')}</ul></div><div><h2>바로 해 보기</h2><p class="lead">회원 로그인 후 해당 화면에서 직접 입력하고 결과를 확인할 수 있습니다.</p><div class="form-actions"><a class="btn btn-gold btn-lg" href="#/app/${s[2]}">화면 열기</a>${+n>1?`<a class="btn btn-line btn-lg" href="#/process/${+n-1}">이전 단계</a>`:''}${+n<7?`<a class="btn btn-line btn-lg" href="#/process/${+n+1}">다음 단계</a>`:''}</div></div></div></div></section>`); };

V.views['/platform']=id=>{ const g=V.group(id);
  if(!g) return pub('/platform',phead([['홈','#/'],['플랫폼']],'Platform','13개 영역, 84개 업무 화면. 원하는 메뉴를 골라 상세 설명을 확인하세요.')+`<section class="sec"><div class="wrap"><div class="rows">${V.menu.map(g=>`<a class="rowlink" href="#/platform/${g.id}"><h3>${g.name}</h3><p>${g.desc}</p><span class="link">${g.subs.length}개 화면</span></a>`).join('')}</div></div></section>`);
  return pub('/platform',phead([['홈','#/'],['플랫폼','#/platform'],[g.name]],g.name,g.desc+` 개발 ${g.stage}단계 범위입니다.`)+`<section class="sec"><div class="wrap"><div class="rows">${g.subs.map(x=>`<a class="rowlink" href="#/app/${g.id}/${x.slug}"><h3>${x.name}</h3><p>${x.desc}</p><span class="link">화면 열기</span></a>`).join('')}</div>${g.id==='admin'?'<p class="note">관리자 화면은 관리자 로그인이 필요합니다.</p>':''}</div></section>`); };

V.views['/about']=()=>pub('/about',phead([['홈','#/'],['브랜드']],'VESTRA AI','행복한 건물, 행복한 건물주를 만드는 AI 부동산 종합 솔루션')+
`<section class="sec"><div class="wrap split"><div><img src="assets/VESTRA_AI_Final_Logo.png" alt="VESTRA AI by MG GROUP 로고" style="border-radius:20px"></div><div><p class="label">Brand</p><h2 class="title">가치(Value)를 쌓아 올리는 V</h2><ul style="margin-top:24px"><li>V 모노그램은 자산의 가치를 뜻합니다.</li><li>올라가는 건축물 실루엣은 자산가치의 향상을 뜻합니다.</li><li>네이비 #101E30 은 신뢰, 샴페인 골드 #D6B578 은 품격을 담당합니다.</li><li>고급스러움, 신뢰, 분석의 정확성, 미래 지향, 단순함을 지향합니다.</li></ul></div></div></section>
<section class="sec dark"><div class="wrap"><p class="label">Principles</p><h2 class="title">확인하지 못한 값은 만들지 않습니다</h2><p class="lead">누락된 값은 0이 아니라 ‘미확인’으로 표시합니다. 계산은 정해진 산식으로 하고, AI 초안은 전문가가 승인해야 보고서가 됩니다.</p></div></section>`);

V.views['/contact']=()=>pub('/contact',phead([['홈','#/'],['상담 문의']],'Request','건물 진단, 매각, 임대, 밸류업 상담을 남겨 주세요.')+`<section class="sec"><div class="wrap doc">${V.form('contact',[
 V.field('name','이름','',{req:1,auto:'name'}),V.field('phone','연락처','',{req:1,type:'tel',auto:'tel',ph:'010-0000-0000'}),V.field('email','이메일','',{type:'email',auto:'email'}),V.field('topic','상담 분야','타당성 분석',{type:'select',options:['타당성 분석','자산가치 평가','매각','임대·공실','밸류업','기타']}),V.field('msg','문의 내용','',{type:'textarea',wide:1,req:1,ph:'건물 위치, 규모, 궁금한 점을 적어 주세요. 주민등록번호 등 민감정보는 적지 마세요.'}),
 `<label class="check wide"><input type="checkbox" name="agree" required><span>상담을 위한 개인정보 수집·이용에 동의합니다. <a class="link" href="#/privacy">내용 보기</a></span></label>`],'문의 보내기')}<p class="note">이 시연 버전은 문의를 이 브라우저에만 저장하며 외부로 전송하지 않습니다. 관리자 화면에서 확인할 수 있습니다.</p></div></section>`,{float:false});
V.forms.contact=(d)=>{ V.load().inquiries.unshift({id:V.uid('q'),at:V.now(),...d,status:'접수'}); V.log('상담 문의 접수',d.topic); V.toast('문의를 접수했습니다.'); V.go('#/'); };

const legal=(cur,title,items)=>pub(cur,phead([['홈','#/'],[title]],title,'서비스 정식 운영 전 법률 검토가 필요한 초안입니다.')+`<section class="sec"><div class="wrap doc">${items.map(x=>`<h2>${x[0]}</h2><p>${x[1]}</p>`).join('')}</div></section>`,{float:false});
V.views['/terms']=()=>legal('/terms','이용약관',[['서비스의 성격','VESTRA AI의 분석·추정 결과는 의사결정 참고자료이며 공식 감정평가, 법률·세무·금융 자문을 대신하지 않습니다.'],['이용자 의무','이용자는 적법하게 확보한 문서만 업로드해야 하며 타인의 자료를 권한 없이 등록할 수 없습니다.'],['승인과 공유','보고서는 검토 담당자가 승인한 뒤에만 출력·공유할 수 있습니다.'],['계정','비밀번호 관리 책임은 이용자에게 있으며 운영자는 부정 이용이 의심되는 계정을 정지할 수 있습니다.'],['요금','구독·결제 정책은 아직 정해지지 않았습니다.']]);
V.views['/privacy']=()=>legal('/privacy','개인정보처리방침',[['수집 항목','회원: 이름, 이메일, 연락처(선택), 소속(선택). 상담: 이름, 연락처, 문의 내용.'],['수집하지 않는 정보','주민등록번호 등 서비스에 불필요한 민감정보는 입력받지 않습니다.'],['이용 목적','회원 식별, 분석 서비스 제공, 상담 응대.'],['보관과 삭제','시연 버전은 모든 정보를 이용 중인 브라우저에만 저장합니다. 브라우저의 사이트 데이터를 지우면 삭제됩니다. 운영 시 보관기간은 별도로 확정합니다.'],['외부 전송','시연 버전은 입력한 정보를 외부 서버나 AI 모델로 보내지 않습니다.']]);

/* ---------- 인증 화면 ---------- */
const auth=(body,head,copy)=>`<div class="auth"><aside class="auth-art">${brand()}<img class="big" src="assets/logo-full.png" alt="VESTRA AI by MG GROUP"><div class="copy"><h2>${head}</h2><p>${copy}</p></div></aside><main class="auth-main" id="main"><div class="auth-box">${body}</div></main></div>`;
const pw=(name,label,auto,help='')=>`<div class="field"><label for="f-${name}">${label}<em>*</em></label><div class="pw"><input id="f-${name}" name="${name}" type="password" required autocomplete="${auto}" maxlength="64" ${name==='pw'&&auto==='new-password'?'data-live="meter"':''}><button type="button" data-act="eye" aria-label="비밀번호 표시 전환">보기</button></div>${help}</div>`;
V.acts.eye=el=>{ const i=el.previousElementSibling; i.type=i.type==='password'?'text':'password'; el.textContent=i.type==='password'?'보기':'숨김'; };
const err=m=>{ const e=document.querySelector('.formerr'); if(e) e.textContent=m; };
V.views['/login']=()=>auth(`<h1>로그인</h1><p>등록한 자산과 분석 결과를 이어서 확인하세요.</p>
<form data-form="login" novalidate><div class="formerr" role="alert"></div>${V.field('id','이메일 또는 아이디','',{req:1,auto:'username'})}${pw('pw','비밀번호','current-password')}
<label class="check"><input type="checkbox" name="keep"><span>이 기기에서 로그인 유지 <br><small style="color:var(--muted)">선택하지 않으면 60분 동안 사용이 없을 때 로그아웃됩니다.</small></span></label>
<button class="btn btn-navy btn-block">로그인</button></form>
<div class="auth-links"><a class="link" href="#/reset">비밀번호 재설정</a><span>처음이신가요? <a class="link" href="#/signup">회원가입</a></span></div>
<div class="or">또는</div><button class="btn btn-line btn-block" data-act="demo">가상 데이터로 먼저 둘러보기</button>`,'Welcome back to your assets.','조직·자산별 접근 권한에 맞는 화면만 표시합니다.');
V.forms.login=async d=>{ if(!d.id||!d.pw) return err('아이디와 비밀번호를 모두 입력하세요.'); const e=await V.login(d.id,d.pw,d.keep); if(e) return err(e); V.toast(V.user().name+'님, 환영합니다.'); const to=V.returnTo; V.returnTo=null; V.go(to||'#/app/dashboard'); };
V.acts.demo=async()=>{ const db=V.load(); let u=db.users.find(x=>x.loginId==='demo@vestra.local'); if(!u){ u={id:V.uid('u'),loginId:'demo@vestra.local',pw:await V.hash(V.uid('x')),name:'체험 건물주',role:'owner',org:'시연',phone:'',status:'정상',created:V.today(),demo:true}; db.users.push(u); db.assets.push(...V.demoAssets(u.id)); V.save(); }
  V.startSession(u.id); V.log('체험 시작'); const to=V.returnTo; V.returnTo=null; V.go(to||'#/app/dashboard'); };

V.views['/signup']=()=>auth(`<h1>회원가입</h1><p>1분이면 내 건물 진단을 시작할 수 있습니다.</p>
<form data-form="signup" novalidate><div class="formerr" role="alert"></div>
<fieldset style="border:0"><legend style="font-weight:600;font-size:13.5px;margin-bottom:6px">가입 유형</legend><div class="roles"><label><input type="radio" name="role" value="owner" checked><span><b>건물주</b><small>내 자산 등록·분석 요청</small></span></label><label><input type="radio" name="role" value="consultant"><span><b>컨설턴트</b><small>고객 자산·분석 관리</small></span></label></div></fieldset>
${V.field('name','이름','',{req:1,auto:'name'})}${V.field('email','이메일 (로그인 아이디)','',{req:1,type:'email',auto:'email',ph:'name@example.com'})}
<div class="fgrid">${V.field('phone','연락처','',{type:'tel',auto:'tel',ph:'010-0000-0000'})}${V.field('org','소속','',{auto:'organization'})}</div>
${pw('pw','비밀번호','new-password','<div class="meter" aria-hidden="true"><i></i><i></i><i></i><i></i></div><small>8자 이상, 영문과 숫자를 함께 사용하세요.</small>')}${pw('pw2','비밀번호 확인','new-password')}
<label class="check"><input type="checkbox" data-act="agreeAll"><span><b>전체 동의</b></span></label>
<label class="check"><input type="checkbox" name="t1" class="ag"><span>(필수) <a class="link" href="#/terms" target="_blank">이용약관</a>에 동의합니다.</span></label>
<label class="check"><input type="checkbox" name="t2" class="ag"><span>(필수) <a class="link" href="#/privacy" target="_blank">개인정보 수집·이용</a>에 동의합니다.</span></label>
<label class="check"><input type="checkbox" name="sample" checked><span>가상 시연 자산 3건을 함께 받아 화면을 바로 확인합니다.</span></label>
<button class="btn btn-gold btn-block">가입하고 시작하기</button></form>
<div class="auth-links"><span>이미 계정이 있나요? <a class="link" href="#/login">로그인</a></span></div>`,'Start with one building.','주소와 면적, 층별 임대료만 입력해도 첫 진단이 시작됩니다.');
V.acts.agreeAll=el=>document.querySelectorAll('.ag').forEach(c=>c.checked=el.checked);
V.lives.meter=el=>{ const s=el.value; const n=[s.length>=8,/[a-z]/i.test(s),/\d/.test(s),s.length>=12||/[^a-z0-9]/i.test(s)].filter(Boolean).length; el.closest('.field').querySelector('.meter').dataset.s=s?n:0; };
V.forms.signup=async d=>{ const db=V.load(), id=(d.email||'').trim().toLowerCase();
  if(!d.name.trim()) return err('이름을 입력하세요.');
  if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(id)) return err('이메일 형식을 확인하세요. 예: name@example.com');
  if(db.users.some(u=>u.loginId===id)) return err('이미 가입한 이메일입니다. 로그인하거나 비밀번호를 재설정하세요.');
  if(!(d.pw.length>=8&&/[a-z]/i.test(d.pw)&&/\d/.test(d.pw))) return err('비밀번호는 8자 이상이며 영문과 숫자를 모두 포함해야 합니다.');
  if(d.pw!==d.pw2) return err('비밀번호 확인이 일치하지 않습니다.');
  if(!d.t1||!d.t2) return err('필수 약관에 동의해야 가입할 수 있습니다.');
  const u={id:V.uid('u'),loginId:id,pw:await V.hash(d.pw),name:d.name.trim(),role:d.role==='consultant'?'consultant':'owner',org:d.org,phone:d.phone,status:'정상',created:V.today()};
  db.users.push(u); if(d.sample) db.assets.push(...V.demoAssets(u.id)); V.save(); V.startSession(u.id); V.log('회원가입',V.ROLES[u.role]); V.toast('가입이 완료되었습니다.'); V.go('#/app/dashboard'); };

V.views['/reset']=()=>auth(`<h1>비밀번호 재설정</h1><p>가입할 때 입력한 이메일과 이름을 확인합니다.</p>
<form data-form="reset" novalidate><div class="formerr" role="alert"></div>${V.field('email','이메일','',{req:1,type:'email'})}${V.field('name','이름','',{req:1})}${pw('pw','새 비밀번호','new-password','<div class="meter" aria-hidden="true"><i></i><i></i><i></i><i></i></div>')}<button class="btn btn-navy btn-block">비밀번호 바꾸기</button></form>
<div class="auth-links"><a class="link" href="#/login">로그인으로 돌아가기</a></div><p class="note">시연 버전의 간이 확인 방식입니다. 운영 시에는 이메일 인증 링크가 필요합니다.</p>`,'Secure access.','계정 관련 작업은 감사 기록에 남습니다.');
V.forms.reset=async d=>{ const u=V.load().users.find(x=>x.loginId===d.email.trim().toLowerCase()&&x.name===d.name.trim());
  if(!u) return err('일치하는 계정을 찾지 못했습니다.'); if(!(d.pw.length>=8&&/[a-z]/i.test(d.pw)&&/\d/.test(d.pw))) return err('새 비밀번호는 8자 이상, 영문과 숫자를 포함해야 합니다.');
  u.pw=await V.hash(d.pw); V.save(); V.log('비밀번호 재설정',u.loginId); V.toast('비밀번호를 바꿨습니다.'); V.go('#/login'); };

V.views['/admin']=()=>auth(`<h1>관리자 로그인</h1><p>운영 관리자 전용 화면입니다.</p>
<form data-form="adminLogin" novalidate><div class="formerr" role="alert"></div>${V.field('id','관리자 아이디','',{req:1,auto:'username'})}${pw('pw','비밀번호','current-password')}<button class="btn btn-navy btn-block">관리자로 로그인</button></form>
<div class="auth-links"><a class="link" href="#/">홈으로</a><a class="link" href="#/login">일반 로그인</a></div>`,'Admin console.','회원, 권한, 연동, 분석 기준, 감사 기록을 관리합니다.');
V.forms.adminLogin=async d=>{ if(d.id.trim().toLowerCase()!=='kaistweb') return err('관리자 아이디 또는 비밀번호가 맞지 않습니다.'); const e=await V.login(d.id,d.pw); if(e) return err('관리자 아이디 또는 비밀번호가 맞지 않습니다.'); V.returnTo=null; V.go('#/app/admin/members'); };
})();
