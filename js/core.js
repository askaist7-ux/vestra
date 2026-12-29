/* VESTRA AI — core: 메뉴 정의, 저장소, 인증, 계산 엔진, UI 도우미
   주의: 이 사이트는 서버 없이 브라우저에 저장하는 시연 버전입니다. 운영 시에는 인증·권한 검사를 서버에서 해야 합니다. */
'use strict';
const V = window.V = {views:{}, acts:{}, forms:{}, lives:{}};

/* ---------- 메뉴 (menu.md 13 / 84) ---------- */
const M = (id,name,stage,icon,desc,subs) => ({id,name,stage,icon,desc,subs:subs.map(s=>({slug:s[0],name:s[1],desc:s[2]}))});
V.menu = [
M('dashboard','통합 대시보드',1,'grid','자산·분석·가치·임대·공실·위험을 한 화면에서 확인합니다.',[
 ['portfolio','전체 자산 현황','권한이 있는 자산의 수와 구성을 봅니다.'],['progress','분석 진행 현황','분석 상태별 건수와 상세 목록입니다.'],['value-trend','자산가치 변화','기준일별 추정 가치와 미확인 값을 봅니다.'],['rent','임대수익 현황','확인된 임대수익만 집계합니다.'],['vacancy','공실 현황','면적 기준 공실률과 산식을 봅니다.'],['alerts','주요 위험 및 알림','정해진 위험 기준에 따른 알림입니다.']]),
M('properties','부동산 등록·관리',1,'building','주소, 건물, 토지, 사진, 소유자, 문서를 등록합니다.',[
 ['address','주소 및 지도 검색','주소 후보와 출처를 확인하고 등록에 반영합니다.'],['building','건물 정보 등록','필수값 검증 후 저장하고 중복을 경고합니다.'],['land','토지 정보 등록','필지·면적·용도를 기록하고 수정 이력을 남깁니다.'],['photos','건물 사진 및 도면','허용 형식과 크기를 확인해 올리고 미리 봅니다.'],['owner','소유자 정보 관리','필요한 정보만 입력하고 마스킹합니다.'],['documents','부동산 문서 등록','원문 정보, 검증 상태, 버전을 관리합니다.']]),
M('data','부동산 데이터 관리',1,'db','공부 서류와 시장 데이터를 원문과 대조해 검증합니다.',[
 ['ledger','건축물대장','주요 항목을 원문과 대조합니다.'],['registry','등기부등본','적법하게 올린 문서의 권리 항목을 관리합니다.'],['land-ledger','토지대장','필지·면적·지목의 원문 근거를 봅니다.'],['land-use','토지이용계획','용도지역·규제의 출처와 기준일을 봅니다.'],['official-price','공시가격','공시 기준일과 가격 단위를 관리합니다.'],['transactions','실거래가','유사 거래의 날짜·유형·단가·출처를 봅니다.'],['market','상권 및 인구 데이터','구역 기준 지표와 기준일을 관리합니다.'],['upload','데이터 업로드·검증','추출·검증·수정 이력을 처리합니다.']]),
M('analysis','AI 타당성 분석',1,'scan','8개 관점의 진단 초안을 근거·미확인 사항과 함께 만듭니다.',[
 ['location','입지 분석','접근성·교통·주변시설 자료를 점검합니다.'],['commercial','상권 분석','상권 지표로 수요를 살피고 부족한 자료를 표시합니다.'],['building','건축물 현황 분석','층·면적·용도·노후도를 점검합니다.'],['rights','권리관계 분석','권리 항목과 원문 위치를 표시합니다.'],['regulation','법적 규제 분석','규제 항목과 검토 필요 사항을 정리합니다.'],['competitiveness','시장 경쟁력 분석','유사 거래·건물과 조건을 비교합니다.'],['feasibility','사업 타당성 분석','가정·편익·비용·위험을 함께 제시합니다.'],['risk','종합 위험도 분석','위험 항목별 근거와 중요도를 정리합니다.']]),
M('valuation','자산가치 평가',1,'gem','비교사례·원가·수익 방식의 추정 범위를 제시합니다.',[
 ['current','현재 자산가치 추정','방법별 결과를 모아 추정 범위를 냅니다.'],['comparables','유사 부동산 비교','비교 사례를 고르고 제외 사유를 남깁니다.'],['land','토지 가치 분석','면적과 단가의 산식을 함께 봅니다.'],['building','건물 가치 분석','재조달원가와 감가 가정을 적용합니다.'],['income','임대수익 기반 가치평가','NOI를 환원율로 나눠 계산합니다.'],['scenario','미래 자산가치 시나리오','보수·기준·낙관을 같은 기준으로 비교합니다.']]),
M('sale','매각 전략 분석',2,'flag','가격, 가능성, 장애요인, 시점, 전략을 검토합니다.',[
 ['price','적정 매각가격 분석','비교거래와 수익 기반의 가격 범위입니다.'],['probability','매각 가능성 분석','근거별 충족 여부와 불확실성을 봅니다.'],['obstacles','매각 장애요인 분석','장애요인을 근거와 우선순위로 정리합니다.'],['timing','매각 시점 분석','매각 시점별 가정을 비교합니다.'],['strategy','매각 전략 추천','목표와 위험을 고려한 검토용 행동안입니다.']]),
M('leasing','임대수익 분석',2,'key','층별 임대, 적정 임대료, 공실, 임차인을 관리합니다.',[
 ['floors','층별 임대현황','계약·면적·임대료·공실을 편집합니다.'],['fair-rent','적정 임대료 분석','유사 임대 사례와 제안 범위입니다.'],['vacancy-cause','공실 원인 분석','공실 사유와 추가 확인 항목입니다.'],['tenants','임차인 구성 분석','업종·만기·집중 위험을 봅니다.'],['improve','임대수익 개선 전략','현재와 개선 후 수익을 비교합니다.'],['vacancy-plan','공실 해소 전략','과제·담당·기한·비용·위험을 관리합니다.']]),
M('value-up','밸류업 분석',2,'up','리모델링부터 개발 검토까지 개선 대안을 비교합니다.',[
 ['remodel','리모델링 타당성','비용·공사기간·기대수익을 비교합니다.'],['use-change','용도변경 가능성 검토','확인해야 할 규제와 전문 검토 대상입니다.'],['space','공간 활용 개선','대안별 면적·비용·효과입니다.'],['facade','건물 외관 개선','개선 항목과 비용 범위입니다.'],['tenant-mix','업종 구성 최적화','층별 업종 제안과 제약입니다.'],['development','개발 가능성 검토','용적률 여유와 확인 사항입니다.'],['roi','개선 비용 대비 수익성','비용·NOI·회수기간을 비교합니다.']]),
M('simulation','투자수익 시뮬레이션',2,'calc','매입부터 회수까지 가정을 바꿔 계산합니다.',[
 ['acquisition','매입비용 계산','매입가와 부대비용을 합산합니다.'],['operating','운영비용 계산','연간 운영비 항목을 합산합니다.'],['finance','대출 및 금융비용','원리금과 이자를 계산합니다.'],['return','투자수익률 계산','분모와 기간을 밝힌 수익률입니다.'],['cashflow','현금흐름 분석','연도별 수입·비용·금융비용 흐름입니다.'],['breakeven','손익분기점 분석','손익분기 임대율을 계산합니다.'],['payback','투자 회수기간 분석','누적 현금흐름으로 회수 시점을 봅니다.']]),
M('consulting','AI 종합 컨설팅',3,'chat','목표 설정, 질의응답, 전략, 우선순위, 로드맵을 연결합니다.',[
 ['goals','건물주 목표 설정','목표와 허용 조건을 저장합니다.'],['qa','AI 부동산 질의응답','등록된 자료를 근거로 답합니다.'],['plan','맞춤형 자산관리 전략','목표·자료·위험을 반영한 전략 초안입니다.'],['priority','개선 과제 우선순위','영향·비용·실행 가능성으로 정렬합니다.'],['roadmap','실행 로드맵 생성','과제·담당·기간·검토 지점을 만듭니다.']]),
M('reports','보고서 자동화',1,'doc','초안 작성, 검토, 승인 뒤 PDF·엑셀로 출력합니다.',[
 ['comprehensive','부동산 종합분석보고서','건물·토지·입지·권리·위험을 종합합니다.'],['feasibility','사업 타당성 분석보고서','근거·가정·검토 이력을 담습니다.'],['sale','매각 전략보고서','매각 비교와 추천 전략을 담습니다.'],['leasing','임대수익 분석보고서','층별 임대와 개선안을 담습니다.'],['valueup','밸류업 제안서','개선 전후와 위험을 비교합니다.'],['investment','투자수익 분석보고서','수익·현금흐름·가정을 담습니다.'],['export','PDF·엑셀 출력','승인된 보고서를 내보냅니다.']]),
M('customers','고객 및 계약 관리',3,'users','건물주, 자산, 상담, 계약, 프로젝트를 이어 관리합니다.',[
 ['owners','건물주 관리','동의 여부와 마스킹을 적용합니다.'],['holdings','고객별 보유 자산','배정 고객의 자산 목록입니다.'],['consultations','상담 이력','상담 내용과 후속 조치를 기록합니다.'],['contracts','컨설팅 계약','계약 상태와 승인 이력입니다.'],['projects','프로젝트 진행 관리','상태·일정·책임자·위험을 관리합니다.'],['reports','고객별 보고서 관리','승인 보고서 공유와 취소를 합니다.']]),
M('admin','통합 관리자',1,'shield','회원·권한, 연동, 모델, 기준, 템플릿, 보안, 통계.',[
 ['members','회원·권한 관리','역할과 상태를 관리합니다.'],['api','공공데이터 API 관리','연결 상태와 기준일을 봅니다.'],['models','AI 모델 설정','모델 설정과 변경 이력입니다.'],['rules','분석 기준 및 프롬프트 관리','규칙 버전과 승인 이력입니다.'],['templates','보고서 템플릿 관리','템플릿 구성을 수정합니다.'],['security','데이터 보안 및 접근 기록','감사 로그를 확인합니다.'],['stats','시스템 이용 통계','개인식별정보 없는 집계입니다.']])
];
V.group = id => V.menu.find(g=>g.id===id);
V.ROLES = {owner:'건물주',consultant:'담당 컨설턴트',reviewer:'검토 담당자',admin:'운영 관리자'};
V.canAccess = (gid,role) => gid==='admin' ? role==='admin' : gid==='customers' ? role!=='owner' : true;

/* ---------- 저장소 ---------- */
const KEY='vestra_db_v1', SKEY='vestra_session', TTL=60*60*1000;
V.today = () => { const d=new Date(); return new Date(d-d.getTimezoneOffset()*6e4).toISOString().slice(0,10); };
V.now = () => { const d=new Date(); return new Date(d-d.getTimezoneOffset()*6e4).toISOString().slice(0,16).replace('T',' '); };
V.uid = p => p+Date.now().toString(36)+Math.random().toString(36).slice(2,6);
const blank = () => ({users:[],assets:[],analyses:[],reports:[],inquiries:[],audit:[],consultations:[],contracts:[],projects:[],goals:{},chats:{},notes:{},
  settings:{model:'미연동 (규칙 기반 초안)',temperature:0.2,maxTokens:2000,sendRaw:false,history:[]},
  rules:[{id:'r1',name:'공실 위험 기준',value:10,unit:'% 이상',ver:1,status:'승인'},{id:'r2',name:'계약 만료 알림',value:180,unit:'일 이내',ver:1,status:'승인'},{id:'r3',name:'노후 건축물 기준',value:25,unit:'년 이상',ver:1,status:'승인'},{id:'r4',name:'DSCR 주의 기준',value:1.2,unit:'배 미만',ver:1,status:'승인'}],
  templates:{comprehensive:['자산 개요','토지·건축물','입지·상권','권리·규제','임대 현황','가치 추정','위험 및 확인 사항'],feasibility:['자산 개요','가정','사업 타당성','위험 및 확인 사항','검토 이력'],sale:['자산 개요','가치 추정','매각 장애요인','매각 전략','위험 및 확인 사항'],leasing:['자산 개요','임대 현황','임차인 구성','개선 전략'],valueup:['자산 개요','개선 대안','비용 대비 수익성','위험 및 확인 사항'],investment:['자산 개요','가정','수익·현금흐름','시나리오']}
});
let mem=null;
V.load = () => { if(mem) return mem; try{ mem=JSON.parse(localStorage.getItem(KEY)); }catch(e){} mem=Object.assign(blank(),mem||{}); return mem; };
V.save = () => { try{ localStorage.setItem(KEY,JSON.stringify(mem)); return true; }catch(e){ V.toast('저장 공간이 부족해 새로고침하면 사라질 수 있습니다.'); return false; } };
V.log = (act,target) => { const db=V.load(), u=V.user(); db.audit.unshift({at:V.now(),who:u?u.loginId:'비회원',act,target:target||''}); db.audit.length=Math.min(db.audit.length,300); V.save(); };

/* ---------- 인증 ---------- */
V.hash = async s => { if(window.crypto&&crypto.subtle){ const b=await crypto.subtle.digest('SHA-256',new TextEncoder().encode('vestra:'+s)); return [...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join(''); }
  let h=5381; for(const c of 'vestra:'+s) h=(h*33^c.charCodeAt(0))>>>0; return 'f'+h.toString(16); };
const ADMIN={id:'u-admin',loginId:'kaistweb',pw:'000000',name:'통합 관리자',role:'admin',org:'MG GROUP'};
let sess=null;
V.session = () => { if(!sess){ try{ sess=JSON.parse(sessionStorage.getItem(SKEY)||localStorage.getItem(SKEY)); }catch(e){} }
  if(sess && Date.now()-sess.at>TTL && !sess.keep){ V.logout(); return null; } return sess; };
V.user = () => { const s=V.session(); if(!s) return null; if(s.uid===ADMIN.id) return ADMIN; const u=V.load().users.find(x=>x.id===s.uid); return u&&u.status!=='정지'?u:null; };
V.startSession = (uid,keep) => { sess={uid,keep:!!keep,at:Date.now()}; try{ localStorage.removeItem(SKEY); (keep?localStorage:sessionStorage).setItem(SKEY,JSON.stringify(sess)); }catch(e){} };
V.touch = () => { if(sess){ sess.at=Date.now(); try{ (sess.keep?localStorage:sessionStorage).setItem(SKEY,JSON.stringify(sess)); }catch(e){} } };
V.logout = () => { sess=null; try{ sessionStorage.removeItem(SKEY); localStorage.removeItem(SKEY); }catch(e){} };
V.login = async (id,pw,keep) => {
  id=id.trim().toLowerCase();
  if(id===ADMIN.loginId){ if(pw!==ADMIN.pw) return '아이디 또는 비밀번호가 맞지 않습니다.'; V.startSession(ADMIN.id,keep); V.log('관리자 로그인'); return null; }
  const u=V.load().users.find(x=>x.loginId===id);
  if(!u || u.pw!==await V.hash(pw)) return '아이디 또는 비밀번호가 맞지 않습니다.';
  if(u.status==='정지') return '이용이 정지된 계정입니다. 운영 관리자에게 문의하세요.';
  V.startSession(u.id,keep); V.log('로그인'); return null;
};

/* ---------- 가상 시연 자산 ---------- */
const fl=(floor,tenant,biz,area,deposit,rent,mgmt,end)=>({floor,tenant,biz,area,deposit,rent,mgmt,end,vacant:!tenant});
V.demoAssets = ownerId => {
  const base=(o)=>Object.assign({id:V.uid('a'),ownerId,demo:true,created:V.today(),asOf:'2026-12-01',docs:[],photos:[],issues:[],tasks:[],ownerInfo:{name:'가상 소유자',phone:'010-0000-0000',consent:true},history:[]},o);
  const doc=(type,name,fields,status)=>({id:V.uid('d'),type,name,ver:1,date:'2026-12-01',status:status||'검증 완료',fields:fields.map(f=>({k:f[0],v:f[1],page:f[2]||1,conf:f[3]||96,verified:(status||'검증 완료')==='검증 완료'}))});
  return [
  base({name:'성수 브릭타워 (가상)',address:'서울특별시 성동구 가상로 12',region:'서울 성동',x:58,y:30,use:'업무시설·근린생활시설',zoning:'준공업지역',landArea:512,gfa:2480,bcr:58.4,bcrMax:60,far:352,farMax:400,floors:6,basement:1,built:1998,elevator:1,parking:14,
    officialPrice:1180,officialDate:'2026-01-01',unitCost:260,life:50,capRate:5.0,capBasis:'시연용 가정 (실제 근거 필요)',price:980000,loan:{amount:220000,rate:4.8,years:20},opex:{관리인건비:2400,수선유지:1800,보험료:420,제세공과:3100,기타:900},
    leases:[fl('B1','스튜디오 온','문화·촬영',380,5000,420,60,'2027-08-31'),fl('1F','카페 모먼트','음식점',290,10000,760,70,'2027-03-31'),fl('2F','브랜드랩','사무',380,6000,590,80,'2028-05-31'),fl('3F','','',380,0,0,0,''),fl('4F','코드웍스','IT',380,5500,560,80,'2027-11-30'),fl('5F','디자인한칸','디자인',380,5000,540,80,'2027-05-31'),fl('6F','','',290,0,0,0,'')],
    comps:[{date:'2026-09-14',use:'업무시설',land:480,gfa:2210,price:905000,dist:240,include:true,reason:''},{date:'2026-05-02',use:'근린생활',land:395,gfa:1680,price:718000,dist:410,include:true,reason:''},{date:'2026-02-21',use:'업무시설',land:620,gfa:3050,price:1190000,dist:650,include:true,reason:''},{date:'2023-11-08',use:'공장',land:900,gfa:1400,price:1060000,dist:880,include:false,reason:'용도 상이·거래시점 경과'}],
    market:{subway:'지하철역 도보 6분 (시연값)',bus:'버스정류장 2곳 (시연값)',flow:'',pop:'',stores:'',rentLow:1.4,rentHigh:1.9,asOf:'2026-10-01',source:'시연용 가정'},
    docs:[doc('건축물대장','건축물대장_시연.pdf',[['주용도','업무시설'],['연면적','2,480㎡'],['사용승인일','1998-04-17'],['위반건축물','표시 없음']]),doc('토지대장','토지대장_시연.pdf',[['지목','대'],['면적','512㎡']]),doc('등기부등본','등기부_시연.pdf',[['소유권','가상 소유자 단독','1',94],['근저당권','채권최고액 540,000만원','2',88]],'검증 대기')]}),
  base({name:'둔산 메디컬스퀘어 (가상)',address:'대전광역시 서구 가상대로 45',region:'대전 서구',x:40,y:55,use:'근린생활시설',zoning:'일반상업지역',landArea:760,gfa:4120,bcr:66,bcrMax:80,far:468,farMax:900,floors:7,basement:1,built:2012,elevator:2,parking:36,
    officialPrice:540,officialDate:'2026-01-01',unitCost:250,life:50,capRate:6.0,capBasis:'시연용 가정 (실제 근거 필요)',price:860000,loan:{amount:380000,rate:4.6,years:20},opex:{관리인건비:4200,수선유지:2400,보험료:610,제세공과:2900,기타:1300},
    leases:[fl('B1','핏스테이션','운동시설',520,5000,380,110,'2027-02-28'),fl('1F','온누리약국','소매',420,20000,1100,90,'2028-09-30'),fl('2F','바른내과','의료',530,8000,720,120,'2029-01-31'),fl('3F','하늘치과','의료',530,8000,690,120,'2028-06-30'),fl('4F','맑은소아과','의료',530,7000,650,120,'2027-04-30'),fl('5F','수학의숲','학원',530,6000,560,120,'2027-12-31'),fl('6F','','',530,0,0,0,''),fl('7F','법률사무소 결','사무',530,5000,520,110,'2027-06-30')],
    comps:[{date:'2026-08-30',use:'근린생활',land:700,gfa:3900,price:815000,dist:300,include:true,reason:''},{date:'2026-03-11',use:'근린생활',land:840,gfa:4400,price:920000,dist:520,include:true,reason:''}],
    market:{subway:'지하철역 도보 9분 (시연값)',bus:'버스정류장 3곳 (시연값)',flow:'',pop:'',stores:'',rentLow:1.1,rentHigh:1.5,asOf:'2026-10-01',source:'시연용 가정'},
    docs:[doc('건축물대장','건축물대장_시연.pdf',[['주용도','근린생활시설'],['연면적','4,120㎡']])]}),
  base({name:'해운대 코너빌딩 (가상)',address:'부산광역시 해운대구 가상해변로 7',region:'부산 해운대',x:78,y:78,use:'근린생활시설',zoning:'일반상업지역',landArea:330,gfa:1150,bcr:64,bcrMax:80,far:298,farMax:1000,floors:5,basement:0,built:1994,elevator:0,parking:5,
    officialPrice:620,officialDate:'2026-01-01',unitCost:240,life:45,capRate:5.8,capBasis:'',price:null,loan:{amount:50000,rate:5.2,years:15},opex:{관리인건비:900,수선유지:1500,보험료:210,제세공과:1100,기타:400},
    leases:[fl('1F','파도서점','소매',230,4000,390,30,'2027-01-31'),fl('2F','','',230,0,0,0,''),fl('3F','','',230,0,0,0,''),fl('4F','요가결','운동시설',230,2000,190,30,'2027-07-31'),fl('5F','루프탑 온','음식점',230,3000,260,30,'2028-02-29')],
    comps:[],market:{subway:'',bus:'버스정류장 1곳 (시연값)',flow:'',pop:'',stores:'',rentLow:null,rentHigh:null,asOf:'',source:''},docs:[]})
  ];
};
V.newAsset = o => Object.assign({id:V.uid('a'),ownerId:V.user().id,demo:false,created:V.today(),asOf:V.today(),name:'',address:'',region:'',x:20+Math.random()*60,y:20+Math.random()*60,use:'',zoning:'',landArea:null,gfa:null,bcr:null,bcrMax:null,far:null,farMax:null,floors:null,basement:0,built:null,elevator:null,parking:null,officialPrice:null,officialDate:'',unitCost:null,life:50,capRate:null,capBasis:'',price:null,loan:{amount:null,rate:null,years:null},opex:{},leases:[],comps:[],market:{subway:'',bus:'',flow:'',pop:'',stores:'',rentLow:null,rentHigh:null,asOf:'',source:''},docs:[],photos:[],issues:[],tasks:[],ownerInfo:{name:'',phone:'',consent:false},history:[]},o);

/* 조직·자산 격리: 건물주는 본인 것, 컨설턴트는 본인+배정, 검토·관리자는 전체 */
V.assets = () => { const u=V.user(), db=V.load(); if(!u) return []; if(u.role==='admin'||u.role==='reviewer') return db.assets; return db.assets.filter(a=>a.ownerId===u.id||a.consultantId===u.id); };
V.asset = id => V.assets().find(a=>a.id===id);
let curId=null;
V.cur = () => V.asset(curId)||V.assets()[0];
V.setCur = id => { curId=id; };

/* ---------- 계산 엔진 (결정론적) — 금액 단위: 만원, 면적: ㎡. 값이 없으면 null(미확인) ---------- */
const sum=a=>a.reduce((s,x)=>s+(+x||0),0);
const num=x=>x===null||x===undefined||x===''||Number.isNaN(+x)?null:+x;
V.sum=sum; V.num=num;
const E=V.E={};
E.lease = a => { const L=a.leases||[], area=sum(L.map(l=>l.area)), vac=sum(L.filter(l=>l.vacant).map(l=>l.area)), occ=L.filter(l=>!l.vacant);
  const missing=occ.filter(l=>num(l.rent)===null).length;
  return {area,vac,occupied:occ.length,units:L.length,missing,
    rate:area>0?vac/area*100:null,
    rent:L.length&&!missing?sum(occ.map(l=>l.rent)):null,
    deposit:L.length?sum(occ.map(l=>l.deposit)):null,
    mgmt:L.length?sum(occ.map(l=>l.mgmt)):null}; };
E.opex = a => Object.keys(a.opex||{}).length?sum(Object.values(a.opex)):null;
E.noi = a => { const l=E.lease(a), o=E.opex(a); if(l.rent===null||o===null) return null; return l.rent*12+l.mgmt*12-o; };
E.income = (a,cap,noi) => { const n=noi===undefined?E.noi(a):noi, c=num(cap===undefined?a.capRate:cap); return n!==null&&n>0&&c>0?n/(c/100):null; };
const median=v=>{ if(!v.length) return null; const s=[...v].sort((x,y)=>x-y), m=s.length>>1; return s.length%2?s[m]:(s[m-1]+s[m])/2; };
E.compUnit = a => median((a.comps||[]).filter(c=>c.include&&c.land>0).map(c=>c.price/c.land));
E.comp = a => { const u=E.compUnit(a); return u!==null&&a.landArea>0?u*a.landArea:null; };
E.land = a => a.officialPrice>0&&a.landArea>0?a.officialPrice*a.landArea:null;
E.age = a => a.built?new Date().getFullYear()-a.built:null;
E.building = a => { const g=num(a.gfa), c=num(a.unitCost), age=E.age(a); if(g===null||c===null||age===null||!(a.life>0)) return null; return g*c*Math.max(1-age/a.life,0.1); };
E.value = a => { const m=[['비교사례 (토지단가 중앙값)',E.comp(a)],['수익환원 (NOI ÷ 환원율)',E.income(a)],['원가 (공시지가 토지 + 감가 건물)',E.land(a)!==null&&E.building(a)!==null?E.land(a)+E.building(a):null]];
  const v=m.map(x=>x[1]).filter(x=>x!==null);
  return {methods:m,low:v.length?Math.min(...v):null,high:v.length?Math.max(...v):null,mid:v.length?median(v):null,n:v.length}; };
E.annualDebt = (amt,rate,years) => { if(!(amt>0)||!(years>0)||num(rate)===null) return null; const r=rate/100/12, n=years*12; return (r===0?amt/n:amt*r/(1-Math.pow(1+r,-n)))*12; };
E.invest = a => { const price=num(a.price), s=a.sim||{}; const taxRate=num(s.taxRate)??4.6, fee=num(s.fee)??0.9, capex=num(s.capex)??0;
  const loan=a.loan||{}, l=E.lease(a), noi=E.noi(a), debt=E.annualDebt(loan.amount,loan.rate,loan.years)??(loan.amount>0?null:0);
  const tax=price===null?null:price*taxRate/100, feeAmt=price===null?null:price*fee/100, total=price===null?null:price+tax+feeAmt+capex;
  const equity=total===null?null:total-(loan.amount||0)-(l.deposit||0);
  const cf=noi===null||debt===null?null:noi-debt;
  return {price,taxRate,fee,capex,tax,feeAmt,total,equity,noi,debt,cf,
    roi:noi!==null&&total>0?noi/total*100:null, coc:cf!==null&&equity>0?cf/equity*100:null, dscr:noi!==null&&debt>0?noi/debt:null}; };
E.cashflow = (a,years,g,eg,vac) => { const l=E.lease(a), o=E.opex(a), inv=E.invest(a); if(l.rent===null||o===null||inv.debt===null) return null;
  const occRatio=l.area>0?(l.area-l.vac)/l.area:0; const full=occRatio>0?(l.rent+l.mgmt)*12/occRatio:0; const target=vac===null?1-occRatio:vac/100;
  const out=[]; let cum=inv.equity>0?-inv.equity:null;
  for(let y=1;y<=years;y++){ const inc=full*(1-target)*Math.pow(1+g/100,y-1), op=o*Math.pow(1+eg/100,y-1), debt=y<=(a.loan.years||0)?inv.debt:0, cf=inc-op-debt; if(cum!==null) cum+=cf; out.push({y,inc,op,debt,cf,cum}); }
  return out; };
E.breakeven = a => { const l=E.lease(a), o=E.opex(a), inv=E.invest(a); if(l.rent===null||o===null||inv.debt===null||l.area<=l.vac) return null;
  const full=(l.rent+l.mgmt)*12*l.area/(l.area-l.vac); return full>0?(o+inv.debt)/full*100:null; };

/* 규칙 기반 위험: 기준값은 관리자 > 분석 기준에서 관리 */
V.rule = id => V.load().rules.find(r=>r.id===id).value;
E.risks = a => { const out=[], l=E.lease(a), add=(level,title,basis,todo,link)=>out.push({level,title,basis,todo,link,asset:a});
  if(l.rate!==null&&l.rate>=V.rule('r1')) add(l.rate>=30?'높음':'주의',`공실률 ${V.f1(l.rate)}%`,`공실 면적 ${V.n(l.vac)}㎡ ÷ 임대가능 ${V.n(l.area)}㎡ · 기준 ${V.rule('r1')}% 이상`,'공실 층의 임대 조건과 시설 상태 확인','leasing/vacancy-cause');
  const soon=(a.leases||[]).filter(x=>!x.vacant&&x.end&&(new Date(x.end)-new Date())/864e5<=V.rule('r2'));
  if(soon.length) add('주의',`계약 만료 임박 ${soon.length}건`,soon.map(x=>`${x.floor} ${x.tenant} (${x.end})`).join(', '),'갱신 의사 확인','leasing/tenants');
  if(E.age(a)!==null&&E.age(a)>=V.rule('r3')) add('주의',`준공 ${E.age(a)}년 경과`,`사용승인 ${a.built}년 · 기준 ${V.rule('r3')}년 이상`,'설비·방수·구조 점검 자료 확보','value-up/remodel');
  const inv=E.invest(a); if(inv.dscr!==null&&inv.dscr<V.rule('r4')) add('높음',`DSCR ${inv.dscr.toFixed(2)}배`,`NOI ÷ 연간 원리금 · 기준 ${V.rule('r4')}배 미만`,'대출 조건과 임대수익 재검토','simulation/finance');
  const wait=(a.docs||[]).filter(d=>d.status!=='검증 완료').length; if(wait) add('확인',`검증 대기 문서 ${wait}건`,'검증 전 값은 분석 근거로 확정하지 않음','원문과 추출값 대조','data/upload');
  if(!(a.docs||[]).some(d=>d.type==='등기부등본')) add('확인','권리관계 자료 없음','등기부등본 미등록','적법하게 발급한 등기부를 업로드','properties/documents');
  return out; };

/* ---------- 표시 형식 ---------- */
V.esc = s => String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
V.n = x => num(x)===null?'미확인':Math.round(+x).toLocaleString('ko-KR');
V.f1 = x => num(x)===null?'미확인':(+x).toFixed(1);
V.won = x => { if(num(x)===null) return '미확인'; const v=Math.round(+x), s=v<0?'-':'', a=Math.abs(v); return a>=10000?s+(a/10000).toLocaleString('ko-KR',{maximumFractionDigits:1})+'억원':s+a.toLocaleString('ko-KR')+'만원'; };
V.pct = x => num(x)===null?'미산출':(+x).toFixed(1)+'%';
V.mask = (s,type) => { if(!s) return '미등록'; if(type==='phone') return String(s).replace(/(\d{2,3})-?(\d{3,4})-?(\d{4})/,'$1-****-$3'); return s.length<2?s:s[0]+'*'.repeat(Math.max(s.length-2,1))+(s.length>2?s[s.length-1]:''); };

/* ---------- UI 도우미 ---------- */
const ic={grid:'M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z',building:'M5 21V3h10v18M15 9h4v12M3 21h18M8 7h1m3 0h0M8 11h1m3 0h0M8 15h1m3 0h0',db:'M4 6c0-4 16-4 16 0s-16 4-16 0zm0 0v12c0 4 16 4 16 0V6M4 12c0 4 16 4 16 0',scan:'M4 8V4h4M16 4h4v4M20 16v4h-4M8 20H4v-4M7 12h10',gem:'M6 4h12l3 5-9 11L3 9zM3 9h18M9 9l3 11 3-11',flag:'M6 21V4h12l-3 4 3 4H6',key:'M14 8a4 4 0 1 1-1 2.800L4 20v-3l2-1 1-2 2-1',up:'M4 18l6-6 4 4 6-9M15 7h5v5',calc:'M6 3h12v18H6zM9 7h6M9 12h0M12 12h0M15 12h0M9 16h0M12 16h0M15 16h0',chat:'M4 5h16v11H9l-5 4z',doc:'M6 3h9l4 4v14H6zM14 3v5h5M9 13h7M9 17h7',users:'M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zm-7 10c0-8 14-8 14 0M17 4c3 1 3 6 0 7M22 21c0-4-2-6-4-7',shield:'M12 3l8 3v6c0 5-4 8-8 9-4-1-8-4-8-9V6zM8 12l3 3 5-6',bell:'M6 17V11a6 6 0 0 1 12 0v6l2 2H4zM10 21h4',menu:'M4 7h16M4 12h16M4 17h16',home:'M4 11l8-7 8 7v9H4zM10 20v-5h4v5',more:'M5 12h0M12 12h0M19 12h0',out:'M10 4H5v16h5M15 8l4 4-4 4M19 12H9'};
V.icon = n => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${n==='more'?3.2:1.7}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${ic[n]}"/></svg>`;
V.badge=(t,k)=>`<span class="badge ${k||''}">${V.esc(t)}</span>`;
V.statusBadge=s=>V.badge(s,{'승인':'ok','검증 완료':'ok','완료':'ok','체결':'ok','검토 요청':'info','진행':'info','검증 대기':'warn','초안':'gold','반려':'bad','오류':'bad','높음':'bad','주의':'warn','확인':'info','낮음':'ok','미연동':'','정지':'bad','정상':'ok'}[s]);
V.panel=(title,body,o={})=>`<section class="panel ${o.cls||'c12'}">${title?`<h2>${title}${o.side?`<small>${o.side}</small>`:''}</h2>`:''}${body}</section>`;
V.grid=(...p)=>`<div class="grid">${p.join('')}</div>`;
V.kpi=(label,value,unit,note,o={})=>`<${o.href?`a href="${o.href}"`:'div'} class="kpi ${o.cls||''} ${value==='미확인'||value==='미산출'?'unk':''} ${o.col||'c3'}"><span>${label}</span><b>${value}${unit?`<small>${unit}</small>`:''}</b><em>${note||''}</em></${o.href?'a':'div'}>`;
V.table=(cols,rows,o={})=>{ if(!rows.length) return V.empty(o.empty||'표시할 항목이 없습니다.',o.action);
  const h=cols.map(c=>c.startsWith('>')?[c.slice(1),'n']:[c,'']);
  return `<div class="tw"><table class="cards"><thead><tr>${h.map(c=>`<th class="${c[1]}">${c[0]}</th>`).join('')}</tr></thead><tbody>${rows.map(r=>`<tr>${r.map((v,i)=>`<td class="${h[i][1]}" data-l="${h[i][0]}">${v}</td>`).join('')}</tr>`).join('')}</tbody>${o.foot?`<tfoot><tr>${o.foot.map((v,i)=>`<td class="${h[i][1]}" data-l="${h[i][0]}">${v}</td>`).join('')}</tr></tfoot>`:''}</table></div>`; };
V.empty=(msg,action)=>`<div class="empty"><b>${msg}</b>${action||''}</div>`;
V.meta=t=>`<p class="meta">${t}</p>`;
V.src=a=>V.meta(`출처: 등록 자료${a.demo?' (가상 시연 데이터)':''} · 기준일 ${a.asOf} · 검토 전 값이며 공식 감정평가·법률 판단을 대신하지 않습니다.`);
V.formula=t=>`<p class="formula"><b>산식</b> ${t}</p>`;
V.field=(name,label,val,o={})=>{ const id='f-'+name+(o.sfx||''), req=o.req?'<em>*</em>':'';
  let c;
  if(o.type==='select') c=`<select id="${id}" name="${name}">${o.options.map(x=>{const [v,t]=Array.isArray(x)?x:[x,x];return `<option value="${V.esc(v)}" ${String(val)===String(v)?'selected':''}>${V.esc(t)}</option>`}).join('')}</select>`;
  else if(o.type==='textarea') c=`<textarea id="${id}" name="${name}" maxlength="1000" placeholder="${V.esc(o.ph||'')}" ${o.req?'required':''}>${V.esc(val)}</textarea>`;
  else c=`<input id="${id}" name="${name}" type="${o.type||'text'}" value="${V.esc(val)}" placeholder="${V.esc(o.ph||'')}" ${o.req?'required':''} ${o.type==='number'?`step="${o.step||'any'}" min="${o.min??0}" inputmode="decimal"`:'maxlength="120"'} ${o.auto?`autocomplete="${o.auto}"`:''}>`;
  return `<div class="field ${o.wide?'wide':''}"><label for="${id}">${label}${req}</label>${c}${o.help?`<small>${o.help}</small>`:''}</div>`; };
V.form=(id,fields,btn,extra='')=>`<form data-form="${id}" ${extra}><div class="fgrid">${fields.join('')}</div><div class="form-actions"><button class="btn btn-navy" type="submit">${btn}</button></div></form>`;
V.bars=(items,fmt,cls='')=>{ const max=Math.max(1,...items.map(i=>Math.abs(i[1]||0))); return items.map(i=>`<div class="hbar ${cls}"><span>${i[0]}</span><div class="t"><i style="width:${i[1]===null?0:Math.abs(i[1])/max*100}%"></i></div><b>${fmt(i[1])}</b></div>`).join(''); };
V.columns=(labels,series,fmt,title)=>{ const W=640,H=250,pad=30, all=series.flatMap(s=>s.data.filter(x=>x!==null)); if(!all.length) return V.empty('차트로 표시할 값이 아직 없습니다.');
  const max=Math.max(0,...all)*1.15||1, min=Math.min(0,...all)*1.15, y=v=>pad+(max-v)/(max-min)*(H-pad-34), gw=(W-20)/labels.length, bw=Math.min(36,gw*.7/series.length);
  const bars=labels.map((l,i)=>series.map((s,j)=>{ const v=s.data[i], x=10+gw*i+(gw-bw*series.length)/2+bw*j; if(v===null) return `<text x="${x+bw/2}" y="${y(0)-8}" text-anchor="middle">미확인</text>`;
    return `<rect x="${x+1}" y="${Math.min(y(v),y(0))}" width="${bw-2}" height="${Math.abs(y(v)-y(0))}" rx="3" fill="${s.color}"><title>${l} ${s.name}: ${fmt(v)}</title></rect>${series.length===1&&labels.length<=8?`<text class="v" x="${x+bw/2}" y="${v>=0?y(v)-6:y(v)+15}" text-anchor="middle">${fmt(v)}</text>`:''}`; }).join('')+`<text x="${10+gw*i+gw/2}" y="${H-8}" text-anchor="middle">${l}</text>`).join('');
  return `<div class="chart"><svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${title}"><line x1="0" x2="${W}" y1="${y(0)}" y2="${y(0)}" stroke="#C4CDD9"/>${bars}</svg></div>${series.length>1?`<div class="legend">${series.map(s=>`<span><i style="background:${s.color}"></i>${s.name}</span>`).join('')}</div>`:''}`; };
V.donut=(parts,center)=>{ const tot=sum(parts.map(p=>p[1])); if(!tot) return V.empty('집계할 항목이 없습니다.'); const C=2*Math.PI*46; let off=0;
  const cols=['#101E30','#D6B578','#8A651F','#7A8AA5','#C4CDD9','#3B5478'];
  return `<div class="donut"><svg viewBox="0 0 120 120" role="img" aria-label="${parts.map(p=>p[0]+' '+p[1]).join(', ')}">${parts.map((p,i)=>{const len=p[1]/tot*C, s=`<circle cx="60" cy="60" r="46" fill="none" stroke="${cols[i%6]}" stroke-width="17" stroke-dasharray="${len} ${C-len}" stroke-dashoffset="${-off}" transform="rotate(-90 60 60)"/>`; off+=len; return s;}).join('')}<text x="60" y="66" text-anchor="middle" style="font:700 17px var(--disp)">${center||''}</text></svg><div class="legend" style="flex-direction:column;gap:6px">${parts.map((p,i)=>`<span><i style="background:${cols[i%6]}"></i>${V.esc(p[0])} <b>${V.n(p[1])}</b></span>`).join('')}</div></div>`; };
V.toast=m=>{ const t=document.getElementById('toast'); t.textContent=m; t.classList.add('on'); clearTimeout(t._h); t._h=setTimeout(()=>t.classList.remove('on'),2600); };
V.modal=(title,body)=>{ const m=document.getElementById('modal'); V._lastFocus=document.activeElement; m.innerHTML=`<div class="modal-box" role="dialog" aria-modal="true" aria-label="${V.esc(title)}"><div class="modal-head"><h2>${title}</h2><button class="btn btn-line btn-sm" data-act="closeModal">닫기</button></div>${body}</div>`; m.querySelector('input,select,textarea,button').focus(); };
V.closeModal=()=>{ document.getElementById('modal').innerHTML=''; V._lastFocus?.focus?.(); };
V.go=h=>{ if(location.hash===h) V.render(); else location.hash=h; };
V.formData=f=>Object.fromEntries(new FormData(f).entries());
V.saved=msg=>{ V.save(); V.toast(msg||'저장했습니다.'); V.render(true); };
V.download=(name,blob)=>{ const a=document.createElement('a'); a.href=URL.createObjectURL(blob); a.download=name; document.body.appendChild(a); a.click(); a.remove(); setTimeout(()=>URL.revokeObjectURL(a.href),1000); };

/* 최소 XLSX 작성기 (무압축 ZIP) */
V.xlsx=(name,sheets)=>{
  const enc=new TextEncoder(), x=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c])).replace(/[\x00-\x08\x0B\x0C\x0E-\x1F]/g,'');
  const col=i=>(i>25?String.fromCharCode(64+Math.floor(i/26)):'')+String.fromCharCode(65+i%26);
  const sheet=rows=>`<?xml version="1.0" encoding="UTF-8"?><worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><cols><col min="1" max="1" width="26" customWidth="1"/><col min="2" max="8" width="20" customWidth="1"/></cols><sheetData>${rows.map((r,i)=>`<row r="${i+1}">${r.map((v,j)=>typeof v==='number'&&Number.isFinite(v)?`<c r="${col(j)}${i+1}"><v>${v}</v></c>`:`<c r="${col(j)}${i+1}" t="inlineStr"><is><t>${x(v??'미확인')}</t></is></c>`).join('')}</row>`).join('')}</sheetData></worksheet>`;
  const R='http://schemas.openxmlformats.org/officeDocument/2006/relationships', P='http://schemas.openxmlformats.org/package/2006/';
  const files=[['[Content_Types].xml',`<?xml version="1.0" encoding="UTF-8"?><Types xmlns="${P}content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/>${sheets.map((s,i)=>`<Override PartName="/xl/worksheets/sheet${i+1}.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>`).join('')}</Types>`],
   ['_rels/.rels',`<?xml version="1.0" encoding="UTF-8"?><Relationships xmlns="${P}relationships"><Relationship Id="rId1" Type="${R}/officeDocument" Target="xl/workbook.xml"/></Relationships>`],
   ['xl/workbook.xml',`<?xml version="1.0" encoding="UTF-8"?><workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="${R}"><sheets>${sheets.map((s,i)=>`<sheet name="${x(s.name)}" sheetId="${i+1}" r:id="rId${i+1}"/>`).join('')}</sheets></workbook>`],
   ['xl/_rels/workbook.xml.rels',`<?xml version="1.0" encoding="UTF-8"?><Relationships xmlns="${P}relationships">${sheets.map((s,i)=>`<Relationship Id="rId${i+1}" Type="${R}/worksheet" Target="worksheets/sheet${i+1}.xml"/>`).join('')}</Relationships>`],
   ...sheets.map((s,i)=>[`xl/worksheets/sheet${i+1}.xml`,sheet(s.rows)])];
  const T=Array.from({length:256},(_,n)=>{for(let k=0;k<8;k++)n=n&1?0xEDB88320^(n>>>1):n>>>1;return n>>>0;});
  const crc=b=>{let c=0xFFFFFFFF;for(const v of b)c=T[(c^v)&255]^(c>>>8);return (c^0xFFFFFFFF)>>>0;};
  const parts=[],cd=[];let off=0;
  const le=(...f)=>{const out=[];for(const [v,n] of f)for(let i=0;i<n;i++)out.push((v>>>(8*i))&255);return new Uint8Array(out);};
  for(const [n,c] of files){const nb=enc.encode(n),b=enc.encode(c),k=crc(b);
    const h=le([0x04034b50,4],[20,2],[0x800,2],[0,2],[0,2],[33,2],[k,4],[b.length,4],[b.length,4],[nb.length,2],[0,2]);
    cd.push(le([0x02014b50,4],[20,2],[20,2],[0x800,2],[0,2],[0,2],[33,2],[k,4],[b.length,4],[b.length,4],[nb.length,2],[0,2],[0,2],[0,2],[0,2],[0,4],[off,4]),nb);
    parts.push(h,nb,b);off+=h.length+nb.length+b.length;}
  const size=sum(cd.map(c=>c.length));
  V.download(name,new Blob([...parts,...cd,le([0x06054b50,4],[0,2],[0,2],[files.length,2],[files.length,2],[size,4],[off,4],[0,2])],{type:'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'}));
};
