/* 라우터 · 앱 셸 · 이벤트 */
'use strict';
(()=>{
const {esc,icon}=V;
const root=document.getElementById('root');
V.assetSelect=()=>{ const as=V.assets(), c=V.cur(); return as.length?`<select class="inp" data-live="asset" aria-label="자산 선택">${as.map(a=>`<option value="${a.id}" ${c&&a.id===c.id?'selected':''}>${esc(a.name)}</option>`).join('')}</select>`:''; };
V.lives.asset=el=>{ V.setCur(el.value); V.render(true); };

function side(gid,path){ const u=V.user();
  return `<aside class="side" aria-label="업무 메뉴">${V.brand('#/')}${V.menu.filter(g=>V.canAccess(g.id,u.role)).map(g=>`<details class="${g.id===gid?'cur':''}" ${g.id===gid?'open':''}><summary>${icon(g.icon)}<span>${g.name}</span>${g.stage>1?`<span class="stg">${g.stage}단계</span>`:''}</summary><ul>${g.id==='dashboard'?`<li><a href="#/app/dashboard" class="${path==='dashboard'?'on':''}">대시보드 홈</a></li>`:''}${g.id==='properties'?`<li><a href="#/app/properties" class="${path==='properties'?'on':''}">내 자산 목록</a></li>`:''}${g.subs.map(s=>`<li><a href="#/app/${g.id}/${s.slug}" class="${path===g.id+'/'+s.slug?'on':''}">${s.name}</a></li>`).join('')}</ul></details>`).join('')}</aside>`; }

function shell(parts){
  const u=V.user(); let [gid,a2,a3]=parts, q='';
  if(a2&&a2.includes('?')) [a2,q]=a2.split('?');
  gid=gid||'dashboard';
  let view,path=gid,args=[];
  if(gid==='asset'||gid==='report'){ view=V.views[gid]; args=[a2,a3]; path=gid; }
  else if(a2){ path=gid+'/'+a2; view=V.views[path]; args=[q]; }
  else view=V.views[gid];
  const navG=gid==='asset'?'properties':gid==='report'?'reports':gid;
  const g=V.group(navG), s=g&&g.subs.find(x=>x.slug===a2);
  let r;
  if(g&&!V.canAccess(navG,u.role)) r={title:'접근 권한이 없습니다',body:V.panel('',V.empty(`${V.ROLES[u.role]} 계정은 이 화면을 볼 수 없습니다.`,navG==='admin'?'<button class="btn btn-navy" data-act="toAdmin">관리자 계정으로 로그인</button>':'<a class="btn btn-navy" href="#/app/dashboard">대시보드로</a>'))};
  else if(!view&&g&&!a2) r={title:g.name,desc:g.desc,body:`<div class="assets">${g.subs.map(x=>`<a class="panel" href="#/app/${g.id}/${x.slug}"><h2>${x.name}</h2><p style="color:var(--muted)">${x.desc}</p></a>`).join('')}</div>`};
  else if(!view) r={title:'페이지를 찾을 수 없습니다',body:V.panel('',V.empty('주소를 확인하세요.','<a class="btn btn-navy" href="#/app/dashboard">대시보드로</a>'))};
  else r=view(...args);
  const title=r.title||s?.name||g?.name||'', desc=r.desc??s?.desc??'';
  const path_=r.path||(g?[[g.name,'#/app/'+g.id]]:[]);
  const risks=V.assets().flatMap(V.E.risks).filter(x=>x.level!=='확인').length;
  const demo=V.assets().some(a=>a.demo);
  const bn=[['dashboard','홈','home','#/app/dashboard'],['properties','자산','building','#/app/properties'],['analysis','AI 분석','scan','#/app/analysis'],['reports','보고서','doc','#/app/reports']];
  document.title=title.replace(/&[a-z#0-9]+;/g,'')+' · VESTRA AI';
  return `<div class="shell">${side(navG,path)}<div class="scrim" data-act="drawer"></div><div class="main">
  <header class="top"><button class="iconbtn menu-btn" data-act="drawer" aria-label="메뉴 열기">${icon('menu')}</button>
  <div class="search"><input data-live="gsearch" placeholder="메뉴·자산 검색" aria-label="전역 검색" autocomplete="off"><div class="res"></div></div>
  <div class="top-r"><a class="iconbtn" href="#/app/dashboard/alerts" aria-label="알림 ${risks}건">${icon('bell')}${risks?`<span class="dot">${risks}</span>`:''}</a><span class="avatar hide-s" aria-hidden="true">${esc(u.name[0])}</span><span class="who"><b>${esc(u.name)}</b><span>${V.ROLES[u.role]}</span></span><button class="iconbtn" data-act="logout" aria-label="로그아웃" title="로그아웃">${icon('out')}</button></div></header>
  <main class="content" id="main">
  <div class="phd"><div><nav class="path" aria-label="현재 위치">${path_.map(p=>`<a href="${p[1]}">${p[0]}</a><span>/</span>`).join('')}</nav><h1>${title}</h1><p>${desc}</p></div><div class="acts">${r.asset?V.assetSelect():''}${r.actions||''}</div></div>
  ${demo?`<div class="demo-flag">${V.badge('가상 시연','gold')}<span>‘(가상)’ 자산의 주소·금액·거래는 모두 예시이며 실제 부동산과 무관합니다.</span></div>`:''}
  ${r.body}</main></div>
  <nav class="bnav" aria-label="하단 메뉴">${bn.map(b=>`<a href="${b[3]}" class="${navG===b[0]?'on':''}">${icon(b[2])}${b[1]}</a>`).join('')}<a href="${location.hash||'#'}" data-act="drawer">${icon('more')}더보기</a></nav></div>`;
}

let lastHash=null;
V.render=(keep)=>{
  const hash=location.hash||'#/', parts=hash.replace(/^#\//,'').split('/').filter(Boolean);
  const same=lastHash===hash; lastHash=hash;
  const y=window.scrollY, sideY=document.querySelector('.side')?.scrollTop||0;
  V.closeModal();
  if(parts[0]==='app'){
    if(!V.user()){ V.returnTo=hash; const to=parts[1]==='admin'?'#/admin':'#/login'; history.replaceState(null,'',to); return V.render(); }
    V.touch(); root.innerHTML=shell(parts.slice(1));
    const sd=document.querySelector('.side'); sd.scrollTop=sideY;
    const on=sd.querySelector('a.on'); if(on&&!same&&(on.offsetTop>sideY+sd.clientHeight-60||on.offsetTop<sideY)) sd.scrollTop=on.offsetTop-sd.clientHeight/2;
  }else{
    const base='/'+(parts[0]||''); const view=V.views[base]||V.views['/'];
    if(base==='/admin'&&V.user()?.role==='admin'){ history.replaceState(null,'','#/app/admin/members'); return V.render(); }
    root.innerHTML=view(parts[1]); document.title='VESTRA AI · 부동산 타당성 분석 · 자산관리'; onScroll();
  }
  window.scrollTo(0,same&&keep!==false?y:0);
};
function onScroll(){ const f=document.querySelector('.floating'), home=location.hash===''||location.hash==='#/'; if(f) f.classList.toggle('away',home&&window.scrollY<innerHeight*.6); const h=document.querySelector('.hd'); if(h&&(location.hash===''||location.hash==='#/')) h.classList.toggle('solid',window.scrollY>40); }
window.addEventListener('scroll',onScroll,{passive:true});
window.addEventListener('hashchange',()=>V.render());

Object.assign(V.acts,{
  skip:()=>{ const m=document.getElementById('main'); m.setAttribute('tabindex','-1'); m.focus(); },
  closeModal:()=>V.closeModal(),
  drawer:()=>document.querySelector('.shell').classList.toggle('open'),
  mnav:()=>document.querySelector('.mnav').classList.toggle('open'),
  top:()=>window.scrollTo({top:0,behavior:'smooth'}),
  logout:()=>{ V.log('로그아웃'); V.logout(); V.toast('로그아웃했습니다.'); V.go('#/'); },
  toAdmin:()=>{ V.logout(); V.go('#/admin'); }
});
V.lives.gsearch=el=>{ const q=el.value.trim().toLowerCase(), box=el.nextElementSibling, u=V.user(); if(!q){ box.innerHTML=''; return; }
  const m=V.menu.filter(g=>V.canAccess(g.id,u.role)).flatMap(g=>g.subs.filter(s=>(s.name+g.name).toLowerCase().includes(q)).map(s=>[s.name,g.name,`#/app/${g.id}/${s.slug}`]));
  const a=V.assets().filter(x=>(x.name+x.address).toLowerCase().includes(q)).map(x=>[x.name,'자산',`#/app/asset/${x.id}`]);
  box.innerHTML=[...a,...m].slice(0,10).map(r=>`<a href="${r[2]}">${esc(r[0])}<small>${r[1]}</small></a>`).join('')||'<a>검색 결과가 없습니다.</a>'; };

document.addEventListener('click',e=>{
  if(e.target.id==='modal') return V.closeModal();
  const el=e.target.closest('[data-act]');
  if(el){ const fn=V.acts[el.dataset.act]; if(fn){ if(el.tagName==='A') e.preventDefault(); fn(el,e); } return; }
  const a=e.target.closest('a[href^="#/"]'); if(a&&a.getAttribute('href')===location.hash){ e.preventDefault(); V.render(false); }
  if(!e.target.closest('.search')){ const r=document.querySelector('.search .res'); if(r) r.innerHTML=''; }
});
const live=e=>{ const el=e.target.closest('[data-live]'); if(!el) return; const isSel=el.tagName==='SELECT'; if((e.type==='change')===isSel) V.lives[el.dataset.live]?.(el); };
document.addEventListener('input',live); document.addEventListener('change',live);
document.addEventListener('submit',e=>{ const f=e.target.closest('[data-form]'); if(!f) return; e.preventDefault(); const fn=V.forms[f.dataset.form]; if(fn) fn(V.formData(f),f,e.submitter); });
document.addEventListener('change',e=>{ const i=e.target.closest('[data-file]'); if(i&&i.files.length) V.files[i.dataset.file]([...i.files],V.cur()); });
['dragover','dragleave','drop'].forEach(t=>document.addEventListener(t,e=>{ const d=e.target.closest?.('.drop'); if(!d){ if(t!=='dragleave'&&e.dataTransfer?.types.includes('Files')) e.preventDefault(); return; } e.preventDefault(); d.classList.toggle('over',t==='dragover'); if(t==='drop'){ const i=d.querySelector('[data-file]'); V.files[i.dataset.file]([...e.dataTransfer.files],V.cur()); } }));
document.addEventListener('keydown',e=>{ if(e.key==='Escape'){ V.closeModal(); document.querySelector('.shell.open')?.classList.remove('open'); document.querySelector('.mnav.open')?.classList.remove('open'); }
  if(e.key==='Enter'&&e.target.dataset?.live==='gsearch'){ e.target.nextElementSibling.querySelector('a[href]')?.click(); } });
window.addEventListener('storage',()=>{});
V.render();
})();
