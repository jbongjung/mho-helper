// 각자 브라우저 localStorage 저장 (서버 전송 없음)
const KEY="mho-helper-v1";
let state=JSON.parse(localStorage.getItem(KEY)||"{}");
state.checks=state.checks||{};state.custom=state.custom||[];state.spend=state.spend||[];
state.chars=state.chars||{};state.hero=state.hero||{};state.favMons=state.favMons||[];state.endemicGot=state.endemicGot||[];state.usedCoupons=state.usedCoupons||[];state.calc=state.calc||{};state.budget=state.budget||"monthly";
const save=()=>localStorage.setItem(KEY,JSON.stringify(state));
const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const won=n=>"₩"+Number(n||0).toLocaleString("ko-KR");

// KST 기준 주기 키 (매일 05:00 / 월요일 05:00 초기화)
function kstNow(){return new Date(Date.now()+9*3600*1000)}
function dailyKey(){const d=kstNow();if(d.getUTCHours()<5)d.setUTCDate(d.getUTCDate()-1);return d.toISOString().slice(0,10)}
function weeklyKey(){const d=kstNow();if(d.getUTCHours()<5)d.setUTCDate(d.getUTCDate()-1);const dow=(d.getUTCDay()+6)%7;d.setUTCDate(d.getUTCDate()-dow);return d.toISOString().slice(0,10)}
function resetLeftText(){const d=kstNow();const next=new Date(Date.UTC(d.getUTCFullYear(),d.getUTCMonth(),d.getUTCDate(),5,0,0));if(d>=next)next.setUTCDate(next.getUTCDate()+1);const ms=next-d;const h=Math.floor(ms/3600000),m=Math.floor(ms%3600000/60000);return h+"시간 "+m+"분"}

// 탭 (탭마다 보던 스크롤 위치 기억·복원, 빠른 메뉴 위치 이동이 우선)
const tabScroll={};let curTab=(document.querySelector("nav button.on")||{}).dataset?.tab||"today";
document.querySelectorAll("nav button").forEach(b=>b.onclick=()=>{
 tabScroll[curTab]=window.scrollY;curTab=b.dataset.tab;
 document.querySelectorAll("nav button").forEach(x=>x.classList.toggle("on",x===b));
 document.querySelectorAll(".tab").forEach(t=>t.classList.toggle("on",t.id==="tab-"+b.dataset.tab));
 window.scrollTo({top:tabScroll[curTab]||0,behavior:"instant"})});
function showSettings(which){
 const fold=document.getElementById("fold-"+which);
 if(fold){fold.open=true;fold.scrollIntoView({behavior:"smooth",block:"start"});}
}
function goTab(name){
 if(name==="hero"||name==="chars"||name==="visage"){document.querySelector('nav button[data-tab="settings"]').click();showSettings(name);return}
 document.querySelector('nav button[data-tab="'+name+'"]').click()}
function goEvent(i){
 goTab("events");
 const segBtn=document.querySelector('.seg[data-seg="events"] button[data-sub="live"]');
 if(segBtn)segBtn.click();
 setTimeout(()=>{
  const el=document.getElementById("event-"+i);
  if(!el)return;
  el.scrollIntoView({behavior:"smooth",block:"center"});
  el.classList.add("flash");
  setTimeout(()=>el.classList.remove("flash"),1800);
 },60);
}


// 하위 탭 (세그먼트)
document.querySelectorAll(".seg[data-seg]").forEach(seg=>{
 seg.querySelectorAll("button").forEach(b=>b.onclick=()=>{
  seg.querySelectorAll("button").forEach(x=>x.classList.toggle("on",x===b));
  document.querySelectorAll('[id^="sub-'+seg.dataset.seg+'-"]').forEach(p=>p.classList.toggle("on",p.id==="sub-"+seg.dataset.seg+"-"+b.dataset.sub));
  if(seg.dataset.seg==="dc"&&typeof dcPage!=="undefined"){dcPage[b.dataset.sub]=0;if(typeof renderDcPosts==="function")renderDcPosts()}
 })});

// 숙제
function taskHTML(t,period){
 const key=period+":"+t.id,checked=!!state.checks[key];
 const bg=(typeof TASK_BG!=="undefined"&&TASK_BG[t.id])||(typeof TASK_BG_POOL!=="undefined"?TASK_BG_POOL[Math.abs([...String(t.id)].reduce((a,c)=>a+c.charCodeAt(0),0))%TASK_BG_POOL.length]:null);
 return '<div class="row-item task-card'+(checked?" done":"")+'"'+(bg?' style="background-image:linear-gradient(90deg,rgba(10,6,4,.86) 34%,rgba(10,6,4,.45) 68%,rgba(10,6,4,.12)),url('+bg+')"':"")+'><input type="checkbox" data-check="'+key+'" '+(checked?"checked":"")+'>'
 +'<div style="flex:1"><span class="chip '+(t.p===1?"hot":"")+'">'+(t.p===1?"필수":t.p===2?"중요":"여유")+'</span><span class="t">'+esc(t.t)+'</span>'
 +(t.d?'<div class="d">'+esc(t.d)+'</div>':"")+(t.r?'<div class="d">보상: '+esc(t.r)+'</div>':"")+'</div>'
 +(t.custom?'<button class="del" data-delcustom="'+t.id+'" title="삭제">×</button>':"")+'</div>'}
function renderTasks(){
 const dk=dailyKey(),wk=weeklyKey();
 // 05:00(KST) 주기가 바뀌면 지난 체크를 바로 정리 (앱을 켜둔 채 날짜가 넘어가도 초기화)
 let pruned=false;Object.keys(state.checks).forEach(k=>{const pp=k.split(":")[0];if(pp!==dk&&pp!==wk){delete state.checks[k];pruned=true}});
 if(pruned)save();
 const byPriority=(a,b)=>(a.p||2)-(b.p||2);
 const daily=[...DAILY_TASKS,...state.custom.filter(c=>c.period==="daily")].sort(byPriority);
 const weekly=[...WEEKLY_TASKS,...state.custom.filter(c=>c.period==="weekly")].sort(byPriority);
 $("dailyList").innerHTML=daily.filter(t=>t.p<3).map(t=>taskHTML(t,dk)).join("");
 $("dailyExtra").innerHTML=daily.filter(t=>t.p>=3).map(t=>taskHTML(t,dk)).join("");
 $("weeklyList").innerHTML=weekly.map(t=>taskHTML(t,wk)).join("");
 const done=daily.filter(t=>state.checks[dk+":"+t.id]).length;
 $("dailyCount").textContent=done+"/"+daily.length;
 const pct=daily.length?Math.round(done/daily.length*100):0;
 $("dailyPct").textContent=pct+"%";$("dailyBar").style.width=pct+"%";
 const wdone=weekly.filter(t=>state.checks[wk+":"+t.id]).length;
 $("weeklyCount").textContent="("+wdone+"/"+weekly.length+" 완료)";
 const d=kstNow();$("todayLabel").textContent="· "+(d.getUTCMonth()+1)+"월 "+d.getUTCDate()+"일 기준";
 $("resetLeft").textContent=resetLeftText();
 document.querySelectorAll("[data-check]").forEach(c=>c.onchange=()=>{
   if(c.checked)state.checks[c.dataset.check]=1;else delete state.checks[c.dataset.check];
   // 지난 주기 체크 정리
   Object.keys(state.checks).forEach(k=>{const p=k.split(":")[0];if(p!==dk&&p!==wk)delete state.checks[k]});
   save();renderTasks()});
 document.querySelectorAll("[data-delcustom]").forEach(b=>b.onclick=()=>{
   state.custom=state.custom.filter(c=>c.id!==b.dataset.delcustom);save();renderTasks()});
}
$("customAdd").onclick=()=>{const name=$("customName").value.trim();if(!name)return;
 state.custom.push({id:"c"+Date.now(),t:name,p:2,period:$("customPeriod").value,custom:true});
 $("customName").value="";save();renderTasks()};

// 이벤트
function ddayText(ends){if(!ends)return "예정";const ms=new Date(ends)-Date.now();
 if(ms<0)return "종료";const d=Math.floor(ms/86400000),h=Math.floor(ms%86400000/3600000);
 return d>0?"D-"+d:(h>0?h+"시간 남음":"곧 종료")}
function fmtDate(iso){if(!iso)return "";const d=new Date(new Date(iso).getTime()+9*3600000);return (d.getUTCMonth()+1)+"/"+d.getUTCDate()+" "+String(d.getUTCHours()).padStart(2,"0")+":"+String(d.getUTCMinutes()).padStart(2,"0")+" 종료"}
let NEWS_EVENTS=null;
// 출처 언어 판정: 한국어가 아닌 출처는 카드 안에 한국어 번역 정리를 먼저 보여준다
function srcLangOf(e){if(e.srcLang)return e.srcLang;const u=e.src||"";
 if(u.includes("/ko/")||u.includes("dcinside")||u.includes("grasscat"))return "한국어";
 if(u.includes("prtimes")||u.includes("gamenavi")||u.includes("game8.jp"))return "일본어";
 if(u.includes("/en/")||u.includes("game8.co")||u.includes("monsterhunteroutlanders.com"))return "영어";
 return "한국어"}
function koSummaryHTML(e){const lang=srcLangOf(e);if(lang==="한국어"&&!e.koSummary)return "";
 const lines=(e.koSummary&&e.koSummary.length)?e.koSummary:[e.detail];
 return '<details class="ko-summary"><summary><span class="chip good">한국어 번역 정리</span><span class="small"> '+lang+' 원문 핵심만 옮겼어요</span><span class="chev">›</span></summary><div class="detail"><ul class="ko-list">'
  +lines.map(x=>'<li>'+esc(x)+'</li>').join("")+'</ul></div></details>'}
function koFullHTML(e){if(!e.koFull||!e.koFull.length)return "";
 const imgs=e.koImages||[];
 const imgHTML=i=>imgs.filter(x=>x[0]===i).map(x=>'<figure class="ko-fig"><img class="ko-img" src="'+x[1]+'" alt="'+esc(x[2])+'" loading="lazy" referrerpolicy="no-referrer" onerror="this.parentElement.style.display=\'none\'"><figcaption class="ko-cap">'+esc(x[2])+'</figcaption></figure>').join("");
 return '<details class="ko-summary ko-full"><summary><span class="chip good">시즌공지 전문 번역</span><span class="small"> 공식 공지 전체를 한국어로 옮겼어요'+(imgs.length?' · 사진 '+imgs.length+'장':'')+'</span><span class="chev">›</span></summary><div class="detail">'
  +e.koFull.map((sec,i)=>'<p class="ko-full-h">'+esc(sec[0])+'</p>'+imgHTML(i)+'<ul class="ko-list">'+sec[1].map(x=>'<li>'+esc(x)+'</li>').join("")+'</ul>').join("")
  +(imgs.length?'<p class="ko-cap">사진: 공식 발표 이미지 (4Gamer 경유 연결) · © CAPCOM / Proxima Beta</p>':"")
  +'</div></details>'}

function introHTML(e){if(!e.intro||!e.intro.length)return "";
 return '<details class="ko-summary"><summary><span class="chip good">시즌1 전반 콘텐츠 정리 '+e.intro.length+'줄</span><span class="small"> 눌러서 펼치기</span><span class="chev">›</span></summary><div class="detail"><ul class="ko-list intro-list">'+e.intro.map(x=>'<li>'+esc(x)+'</li>').join("")+"</ul></div></details>"}
function timelineHTML(e){if(!e.timeline||!e.timeline.length)return "";
 const D0=Date.UTC(2026,10,27),D1=Date.UTC(2027,1,19),SPAN=D1-D0;
 const pct=t=>Math.max(0,Math.min(100,(t-D0)/SPAN*100));
 const dayOf=(m,d)=>Date.UTC(m>=11?2026:2027,m-1,d);
 const nowK=new Date(Date.now()+9*3600000),today=Date.UTC(nowK.getUTCFullYear(),nowK.getUTCMonth(),nowK.getUTCDate());
 const gal=e.gallery||[];
 const photoFor=s=>{const map=[["용암 호수",21],["메인 스토리",19],["유미아",23],["루가 에알다",20],["진오우거",24],["베로다",25],["비트라나",26],["테오",27]];
  for(const [k,i] of map){if(s.includes(k)&&gal[i]&&String(gal[i][0]).startsWith("http"))return gal[i][0]}return ""};
 const colors=["#e8b93e","#e4572e","#d7263d","#2fa8a0","#7c6bd9","#4a90d9"];
 let rowIdx=0;
 const rowHTML=(sec,item,ci)=>{
  const ranges=[...item.matchAll(/(\d{2})\/(\d{2})(?:~(\d{2})\/(\d{2}))?/g)].map(m=>{
   const s=dayOf(+m[1],+m[2]);const en=m[3]?dayOf(+m[3],+m[4]):(item.includes("순차")||item.includes("추가")?D1:s+6*86400000);return[s,en]});
  const rr=ranges.length?ranges:[[D0,D1]];
  const quoted=item.match(/‘([^’]+)’/);
  const pre=item.split("‘")[0].replace(/^\d{2}\/\d{2}(~\d{2}\/\d{2})?\s*/,"").trim();
  let name=quoted?(pre?pre+" ‘"+quoted[1]+"’":quoted[1]):item.split(" — ")[0].replace(/^\d{2}\/\d{2}(~\d{2}\/\d{2})?\s*/,"").trim();
  if(item.includes("신규 지역"))name="신규 지역 ‘용암 호수’";
  if(item.includes("메인 스토리"))name="메인 스토리 7·8장";
  const desc=item.includes(" — ")?item.split(" — ").slice(1).join(" — "):"";
  const s0=rr[0][0],e0=rr[rr.length-1][1];
  const dateTxt=ranges.length?rr.map(r=>{const f=t=>{const d=new Date(t);return (d.getUTCMonth()+1)+"/"+d.getUTCDate()};return f(r[0])+"~"+f(r[1])}).join(" · "):"상시 · 매주 월요일 갱신";
  const status=today<s0?"D-"+Math.round((s0-today)/86400000)+" 시작":(today>e0?"종료":"진행 중");
  const stCls=status==="진행 중"?"live":(status==="종료"?"done":"soon");
  const photo=photoFor(item);
  const thumb=photo?'<img class="g-thumb" src="'+photo+'" alt="" loading="lazy" referrerpolicy="no-referrer" onerror="this.outerHTML=\'<span class=g-tile style=background:'+colors[ci]+'>'+esc(name.slice(0,1))+'</span>\'">'
   :'<span class="g-tile" style="background:'+colors[ci]+'">'+esc(name.slice(0,1))+'</span>';
  const bars=rr.map(r=>'<span class="g-bar" style="left:'+pct(r[0]).toFixed(1)+'%;width:'+Math.max(1.2,pct(r[1]+86400000)-pct(r[0])).toFixed(1)+'%;background:'+colors[ci]+';animation-delay:'+(rowIdx*45)+'ms"></span>').join("");
  rowIdx++;
  return '<div class="g-row"><div class="g-head">'+thumb+'<div class="g-meta"><b>'+esc(name)+'</b><span>'+esc(dateTxt)+(desc?' · '+esc(desc):"")+'</span></div><span class="g-status '+stCls+'">'+status+'</span></div>'
   +'<div class="g-track">'+bars+'</div></div>'};
 const axis=[["11/27",dayOf(11,27)],["12/25 개막",dayOf(12,25)],["1/22",dayOf(1,22)],["2/19",dayOf(2,19)]]
  .map(a=>'<span style="left:'+pct(a[1]).toFixed(1)+'%">'+a[0]+'</span>').join("");
 return '<details class="ko-summary season-timeline" open><summary><span class="chip good">S1 이벤트 간트차트</span><span class="small"> 사진·기간·상태를 한눈에 · 티저 타임라인 기준</span><span class="chev">›</span></summary><div class="detail">'
  +'<div class="gantt" style="--today:'+pct(today).toFixed(1)+'%;--open:'+pct(dayOf(12,25)).toFixed(1)+'%">'
  +'<div class="g-axis">'+axis+'</div>'
  +e.timeline.map((sec,ci)=>'<p class="g-cat"><span class="g-dot" style="background:'+colors[ci%colors.length]+'"></span>'+esc(sec[0])+'</p>'
    +sec[1].map(item=>rowHTML(sec,item,ci%colors.length)).join("")).join("")
  +'</div>'
  +'<p class="ko-cap">세로선 오늘 · 굵은 선 12/25 개막 · 티저 캘린더 기준 (12/25~01/22)</p></div></details>'}
function videoHTML(e){if(!e.video)return "";
 const id=String(e.video).replace(/[^A-Za-z0-9_-]/g,"");
 return '<div class="video-box"><iframe src="https://www.youtube-nocookie.com/embed/'+id+'?rel=0" title="'+esc(e.videoTitle||"시즌1 한국 티저 영상")+'" loading="lazy" allow="accelerometer; autoplay; encrypted-media; picture-in-picture" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe></div><p class="ko-cap">'+esc(e.videoTitle||"영상")+'</p>'}
function applyS1Frames(){if(!window.S1_FRAMES)return;document.querySelectorAll("img[data-s1frame]").forEach(img=>{const src=window.S1_FRAMES[+img.dataset.s1frame];if(src)img.src=src})}
function loadS1Frames(){if(window.S1_FRAMES){setTimeout(applyS1Frames,0);return}if(window.__s1FramesLoading)return;window.__s1FramesLoading=true;const sc=document.createElement("script");sc.src="season1-frames.js?v=2026.12.20.6";sc.onload=applyS1Frames;document.head.appendChild(sc)}
function galleryHTML(e){if(!e.gallery||!e.gallery.length)return "";
 const frameCount=e.gallery.filter(x=>String(x[0]).startsWith("frame:")).length;
 return '<details class="ko-summary season-gallery" ontoggle="if(this.open)loadS1Frames()"><summary><span class="chip good">시즌1 사진 '+e.gallery.length+'장</span><span class="small"> 티저 영상 추출 장면 '+frameCount+'장과 공식 발표 사진</span><span class="chev">›</span></summary><div class="detail gallery-grid">'
  +e.gallery.map(x=>{const isFrame=String(x[0]).startsWith("frame:");const src=isFrame?"data:image/gif;base64,R0lGODlhAQABAAAAACw=":x[0];const attr=isFrame?' data-s1frame="'+x[0].slice(6)+'"':"";
   return '<figure class="ko-fig"><img class="ko-img" src="'+src+'"'+attr+' alt="'+esc(x[1])+'" loading="lazy" referrerpolicy="no-referrer" onerror="this.parentElement.style.display=\'none\'"><figcaption class="ko-cap">'+esc(x[1])+'</figcaption></figure>'}).join("")
  +'<p class="ko-cap gallery-note">사진: 한국 티저 영상에서 추출한 장면과 공식 발표 이미지 · © CAPCOM / Proxima Beta</p></div></details>'}
function eventBg(e){const hit=(typeof EVENT_BG!=="undefined"?EVENT_BG:[]).find(x=>e.title.includes(x[0]));return hit?[hit[1],hit[2],hit[3]]:(typeof EVENT_BG_DEFAULT!=="undefined"?EVENT_BG_DEFAULT:null)}

// 전체 이벤트 간트 + 팝업 상세 (중복 카드 제거)
let EVENT_ROWS=[];
const START_HINTS=[["프레야","2026-11-27T05:00:00+09:00"],["검을 든 자","2026-11-27T05:00:00+09:00"],["잔불","2026-11-27T05:00:00+09:00"],["유미아","2026-12-25T05:00:00+09:00"],["진오우거","2026-12-25T12:00:00+09:00"],["족쇄","2026-12-25T05:00:00+09:00"],["베로다","2026-12-25T05:00:00+09:00"],["사냥으로의 초대","2026-12-25T05:00:00+09:00"],["아케니아","2026-12-25T05:00:00+09:00"],["연말연시","2026-12-25T05:00:00+09:00"],["루가 에알다","2027-01-01T05:00:00+09:00"],["비트라나","2027-01-22T12:00:00+09:00"],["테오","2027-01-29T05:00:00+09:00"],["푸른 번개","2027-02-19T05:00:00+09:00"]];
function eventStart(e){if(e.starts)return e.starts;const h=START_HINTS.find(x=>e.title.includes(x[0]));return h?h[1]:null}
function dedupeEvents(live){
 const rows=[];
 for(const e of live){
  if(e.pin)continue;
  if(e.title.includes("시즌 0 종료"))continue; // 다른 카드들을 요약한 중복 공지
  const q=(e.title.match(/‘([^’]+)’/)||[])[1];
  const isTrial=e.title.includes("체험");
  const base=q?rows.find(r=>r.title.includes("‘"+q+"’")&&!r.title.includes("체험")):null;
  if(isTrial&&base){base.merged=base.merged||[];base.merged.push(e);continue}
  const row={...e,merged:[]};
  if(!isTrial&&q){const t=rows.findIndex(r=>r.title.includes("‘"+q+"’")&&r.title.includes("체험"));
   if(t>=0){row.merged.push(rows[t]);rows.splice(t,1)}}
  rows.push(row);
 }
 return rows;
}
function openEventSheet(i){
 const e=EVENT_ROWS[i];if(!e)return;
 closeEventSheet();
 const bg=eventBg(e);
 const start=eventStart(e);
 const dates=(start?fmtDate(start).replace(" 종료"," 시작")+" · ":"")+(e.ends?fmtDate(e.ends):"종료일 미정");
 const ko=(e.koSummary&&e.koSummary.length)?'<p class="ev-sheet-h">한국어 번역 정리</p><ul class="ko-list">'+e.koSummary.map(x=>'<li>'+esc(x)+'</li>').join("")+'</ul>':"";
 const merged=(e.merged||[]).map(m=>'<p class="ev-sheet-h">'+esc(m.title)+'</p><div class="d">'+esc(m.detail)+'</div>'+(m.reward&&m.reward!=="-"?'<div class="d">보상: '+esc(m.reward)+'</div>':"")).join("");
 const wrap=document.createElement("div");wrap.id="eventSheetWrap";
 wrap.innerHTML='<div class="ev-sheet-backdrop" onclick="closeEventSheet()"></div>'
  +'<div class="ev-sheet" role="dialog" aria-modal="true" aria-label="'+esc(e.title)+'">'
  +(bg?'<div class="ev-sheet-img" style="background-image:url('+bg[0]+');background-position:'+bg[1]+';background-size:'+(bg[2]||'cover')+'"></div>':"")
  +'<button class="ev-sheet-close" onclick="closeEventSheet()" aria-label="닫기">×</button>'
  +'<div class="ev-sheet-body"><span class="chip hot">'+esc(ddayText(e.ends))+'</span><span class="chip">'+esc(e.kind)+'</span>'
  +'<h3>'+esc(e.title)+'</h3><div class="d">'+esc(dates)+'</div>'
  +'<div class="d" style="margin-top:8px">'+esc(e.detail)+'</div>'
  +(e.reward&&e.reward!=="-"?'<div class="d">보상: '+esc(e.reward)+'</div>':"")
  +merged+ko
  +'<div class="d" style="margin-top:12px"><a href="'+e.src+'" target="_blank" rel="noopener">'+(srcLangOf(e)==="한국어"?"출처 보기":srcLangOf(e)+" 원문 출처 보기")+' ›</a></div>'
  +'</div></div>';
 document.body.appendChild(wrap);
 document.body.style.overflow="hidden";
}
function closeEventSheet(){const w=document.getElementById("eventSheetWrap");if(w)w.remove();document.body.style.overflow=""}
document.addEventListener("keydown",ev=>{if(ev.key==="Escape")closeEventSheet()});
function allEventsGanttHTML(live,intro){
 const rows=dedupeEvents(live);
 const D0=Date.UTC(2026,10,27),D1=Date.UTC(2027,1,26),SPAN=D1-D0;
 const pct=t=>Math.max(0,Math.min(100,(t-D0)/SPAN*100));
 const nowK=new Date(Date.now()+9*3600000),today=Date.UTC(nowK.getUTCFullYear(),nowK.getUTCMonth(),nowK.getUTCDate());
 const open=Date.UTC(2026,11,25);
 const gal=(intro&&intro.gallery)||[];
 const photoFor=e=>{const map=[["용암 호수",21],["유미아",23],["루가 에알다",20],["진오우거",24],["베로다",25],["비트라나",26],["테오",27],["프레야",22]];
  for(const [k,i] of map){if(e.title.includes(k)&&gal[i]&&String(gal[i][0]).startsWith("http"))return gal[i][0]}
  const bg=eventBg(e);return bg?bg[0]:""};
 const kindColor={"모집":"#e4572e","이벤트":"#d7263d","공지":"#e8b93e","업데이트":"#7c6bd9"};
 const phaseOf=e=>{const st=eventStart(e);const en=e.ends?new Date(e.ends).getTime():Infinity;
  if(en<=new Date("2026-12-25T05:00:00+09:00").getTime())return 0;
  if(st&&new Date(st).getTime()>=new Date("2027-01-22T00:00:00+09:00").getTime())return 2;
  return 1};
 const phases=["진행 중 · 시즌0 마감 전","시즌1 전반","시즌1 후반 · 예정"];
 rows.sort((a,b)=>phaseOf(a)-phaseOf(b)||((a.ends?new Date(a.ends):Infinity)-(b.ends?new Date(b.ends):Infinity)));
 EVENT_ROWS=rows;
 let idx=0,html="";
 phases.forEach((ph,pi)=>{
  const list=rows.filter(e=>phaseOf(e)===pi);if(!list.length)return;
  html+='<p class="g-cat"><span class="g-dot" style="background:'+["#d7263d","#e8b93e","#7c6bd9"][pi]+'"></span>'+ph+'</p>';
  for(const e of list){
   const i=idx++;const st=eventStart(e);
   const sT=st?new Date(st).getTime():D0;
   const eT=e.ends?new Date(e.ends).getTime():D1;
   const f=iso=>fmtDate(iso).replace(" 종료","");
   const dateTxt=(st?f(st)+" ~ ":"~ ")+(e.ends?f(e.ends):"미정");
   const status=st&&new Date(st)>Date.now()?ddayText(st).replace("D-","D-")+" 시작":"진행 중 · "+ddayText(e.ends);
   const stCls=status.startsWith("진행")?"live":"soon";
   const photo=photoFor(e);const col=kindColor[e.kind]||"#2fa8a0";
   const thumb=photo?'<img class="g-thumb" src="'+photo+'" alt="" loading="lazy" referrerpolicy="no-referrer" onerror="this.outerHTML=\'<span class=g-tile style=background:'+col+'>'+esc(e.title.slice(0,1))+'</span>\'">'
    :'<span class="g-tile" style="background:'+col+'">'+esc(e.title.slice(0,1))+'</span>';
   html+='<button type="button" class="g-row g-btn" onclick="openEventSheet('+i+')" aria-label="'+esc(e.title)+' 상세 보기">'
    +'<span class="g-head">'+thumb+'<span class="g-meta"><b>'+esc(e.title)+((e.merged&&e.merged.length)?' <span class="g-plus">+체험</span>':"")+'</b><span>'+esc(e.kind)+' · '+esc(dateTxt)+'</span></span><span class="g-status '+stCls+'">'+esc(status)+'</span></span>'
    +'<span class="g-track"><span class="g-bar" style="left:'+pct(sT).toFixed(1)+'%;width:'+Math.max(1.5,pct(eT)-pct(sT)).toFixed(1)+'%;background:'+col+';animation-delay:'+(i*40)+'ms"></span></span></button>';
  }
 });
 const axis=[["11/27",D0],["12/25 개막",open],["1/22",Date.UTC(2027,0,22)],["2/19",Date.UTC(2027,1,19)]]
  .map(a=>'<span style="left:'+pct(a[1]).toFixed(1)+'%">'+a[0]+'</span>').join("");
 return '<div class="gantt-wrap"><p class="gantt-title">전체 이벤트 간트차트</p><p class="small">중복 없이 한 줄씩 · 줄을 누르면 사진과 상세가 팝업으로 떠요</p>'
  +'<div class="gantt" style="--today:'+pct(today).toFixed(1)+'%;--open:'+pct(open).toFixed(1)+'%">'
  +'<div class="g-axis">'+axis+'</div>'+html+'</div>'
  +'<p class="ko-cap">세로선 오늘 · 금색 선 12/25 개막</p></div>';
}
function renderEvents(){
 const sorted=[...(NEWS_EVENTS||EVENTS)].sort((a,b)=>((b.pin?1:0)-(a.pin?1:0))||((a.ends?new Date(a.ends):Infinity)-(b.ends?new Date(b.ends):Infinity)));
 const live=sorted.filter(e=>!e.ends||new Date(e.ends)>Date.now());
 const ended=sorted.filter(e=>e.ends&&new Date(e.ends)<=Date.now());
 $("eventEnded").innerHTML=ended.length?ended.map(e=>'<div class="row-item"><div style="flex:1"><span class="chip">종료</span><span class="t">'+esc(e.title)+'</span><div class="d">'+fmtDate(e.ends)+'</div></div></div>').join(""):'<p class="small">종료된 이벤트가 없어요.</p>';
 const intro=live.find(e=>e.pin);
 const introCard=intro?(()=>{const bg=eventBg(intro);return '<div class="row-item" id="event-0"><div style="flex:1;min-width:0">'
  +(bg?'<div class="event-card-bg" style="background-image:url('+bg[0]+');background-position:'+bg[1]+';background-size:'+(bg[2]||'cover')+'" aria-hidden="true"></div>':"")
  +'<span class="chip hot">'+esc(intro.starts&&new Date(intro.starts)<=Date.now()?"진행 중":ddayText(intro.starts))+'</span><span class="chip">'+esc(intro.kind)+'</span>'
  +'<span class="t">'+esc(intro.title)+'</span><div class="d">'+esc(intro.detail)+'</div>'
  +introHTML(intro)+videoHTML(intro)+galleryHTML(intro)+koFullHTML(intro)
  +'<div class="d">'+fmtDate(intro.starts).replace(" 종료"," 개막")+' · <a href="'+intro.src+'" target="_blank" rel="noopener">출처 ›</a></div></div></div>'})():"";
 $("eventList").innerHTML=introCard+allEventsGanttHTML(live,intro);
 let urgentIdx=live.some(e=>e.pin&&e.kind==="시즌 소개")?0:-1;
 if(urgentIdx<0)urgentIdx=live.findIndex(e=>!e.pin&&e.ends&&new Date(e.ends)>Date.now());
 const urgent=urgentIdx>=0?live.find(e=>e.pin):null;
 if(urgent){const bg=eventBg(urgent);const mainSeason=urgent.pin&&urgent.kind==="시즌 소개";
  const sub=mainSeason&&urgent.starts?esc(new Date(urgent.starts)<=Date.now()?"진행 중":ddayText(urgent.starts))+' ('+fmtDate(urgent.starts).replace(" 종료"," 개막")+') — 눌러서 시즌1 소개 보기':esc(ddayText(urgent.ends))+' ('+fmtDate(urgent.ends)+') — 눌러서 이벤트 보기';
  $("urgent").innerHTML='<div class="banner event-hero" role="button" tabindex="0" onclick="goEvent('+urgentIdx+')" onkeydown="if(event.key===\'Enter\')goEvent('+urgentIdx+')"'+(bg?' style="background-image:linear-gradient(90deg,rgba(12,6,4,.88) 30%,rgba(12,6,4,.35) 65%,rgba(12,6,4,.05)),url('+bg[0]+');background-position:0 0,'+bg[1]+';background-size:100% 100%,'+(bg[2]||'cover')+'"':"")+'><div><b>'+esc(urgent.title)+'</b><div class="banner-sub">'+sub+'</div></div></div>';}
 const pin=$("seasonPin");
 if(pin){
  const meta=(typeof APP_META!=="undefined")?APP_META:{seasonEnds:"2027-02-19T04:59:00+09:00",seasonName:"시즌1"};
  const ends=new Date(meta.seasonEnds);
  if(ends>Date.now()&&ends-Date.now()<14*864e5){
   const soon=live.filter(e=>e.ends&&new Date(e.ends)<=ends);
   pin.innerHTML='<p class="sec-title">'+esc(meta.seasonName)+' 종료 전 챙길 것 · '+esc(ddayText(meta.seasonEnds))+'</p>'
    +'<div class="group season-pin">'
    +soon.map(e=>'<div class="row-item"><div style="flex:1"><span class="chip hot">'+esc(ddayText(e.ends))+'</span><span class="t">'+esc(e.title)+'</span><div class="d">'+esc(e.detail)+'</div></div></div>').join("")
    +'<div class="row-item"><div style="flex:1"><span class="chip warn">놓치면 사라짐</span><span class="t">시즌 재화 교환·우편함 보상 수령</span><div class="d">종료 전에 이벤트 상점 교환과 만료 임박 보상을 먼저 털어두세요.</div></div></div>'
    +'</div>';
  }else pin.innerHTML="";
 }
 $("roadmap").innerHTML=ROADMAP.map(r=>'<div class="row-item"><div><span class="t">'+esc(r[0])+'</span> <span class="chip">'+esc(r[1])+'</span><div class="d">'+esc(r[2])+'</div></div></div>').join("");
 const couponState=c=>{
  if(c[2]==="invalid")return "invalid";
  if(c[2]&&new Date(c[2])<new Date())return "expired";
  return state.usedCoupons.includes(c[0])?"used":"live"};
 const rank={live:0,used:1,expired:2,invalid:2};
 const sortedCoupons=[...COUPONS].sort((a,b)=>rank[couponState(a)]-rank[couponState(b)]);
 const couponHTML=c=>{const st=couponState(c);
  return '<div class="coupon"'+(st==="used"?' style="opacity:.55"':"")+'><div style="flex:1;min-width:0"><code>'+esc(c[0])+'</code>'
  +(st==="used"?' <span class="chip good">사용함</span>':st==="expired"?' <span class="chip warn">만료</span>':st==="invalid"?' <span class="chip warn">한국 서버 불가</span>':"")
  +'<div class="small">'+esc(c[1])+(c[2]&&c[2]!=="invalid"?" · "+esc(c[2])+"까지":"")+'</div>'
  +'<label class="small" style="display:flex;gap:6px;align-items:center;margin:6px 0 0"><input type="checkbox" data-usedcoupon="'+esc(c[0])+'" '+(st==="used"?"checked":"")+' style="width:20px;height:20px;accent-color:var(--accent)"> 사용했어요</label></div>'
  +'<button class="btn ghost small-btn" data-copy="'+esc(c[0])+'">복사</button></div>'};
 const liveCoupons=sortedCoupons.filter(c=>["live","used"].includes(couponState(c)));
 const deadCoupons=sortedCoupons.filter(c=>!["live","used"].includes(couponState(c)));
 $("coupons").innerHTML=liveCoupons.map(couponHTML).join("")
  +(deadCoupons.length?'<details><summary><span class="small">만료·사용 불가 쿠폰 '+deadCoupons.length+'개 보기</span><span class="chev">›</span></summary><div class="detail">'+deadCoupons.map(couponHTML).join("")+'</div></details>':"");
 document.querySelectorAll("[data-usedcoupon]").forEach(el=>el.onchange=()=>{
   const code=el.dataset.usedcoupon;
   state.usedCoupons=el.checked?[...new Set([...state.usedCoupons,code])]:state.usedCoupons.filter(x=>x!==code);
   save();renderEvents()});
 document.querySelectorAll("[data-copy]").forEach(b=>b.onclick=async()=>{
   const code=b.dataset.copy;let ok=false;
   try{await navigator.clipboard.writeText(code);ok=true}catch(e){
    const ta=document.createElement("textarea");ta.value=code;ta.style.position="fixed";ta.style.opacity="0";
    document.body.appendChild(ta);ta.select();
    try{ok=document.execCommand("copy")}catch(e2){}
    ta.remove();}
   b.textContent=ok?"복사됨":"복사 실패";setTimeout(()=>b.textContent="복사",1200)});
}


// 뽑기 시뮬레이터 배너는 진행 중 모집 이벤트에서 자동으로 가져온다 (고정 목록이면 모집 교체 때 낡는다)
function syncSimBanners(){
 const sel=$("simBanner");if(!sel||!NEWS_EVENTS)return;
 const now=Date.now(),seen=new Set(),opts=[];
 NEWS_EVENTS.filter(e=>e&&e.kind==="모집"&&e.reward&&!e.ended&&(!e.ends||new Date(e.ends)>now)&&(()=>{const st=eventStart(e);return !st||new Date(st)<=now})())
  .sort((x,y)=>new Date(x.ends||0)-new Date(y.ends||0))
  .forEach(e=>{if(seen.has(e.reward))return;seen.add(e.reward);opts.push([e.reward,e.title])});
 if(!opts.length)return;
 const cur=sel.value;
 sel.innerHTML=opts.map(o=>'<option value="'+esc(o[0])+'">'+esc(o[1])+'</option>').join("")+'<option value="">상시 모집</option>';
 sel.value=opts.some(o=>o[0]===cur)?cur:opts[0][0];
}

// 과금
function renderCalc(){
 const ruta=+$("calcRuta").value||0,ticket=+$("calcTicket").value||0,pity=Math.min(119,+$("calcPity").value||0);
 const pulls=Math.floor(ruta/150)+ticket;
 $("calcPulls").textContent=pulls+"회";
 $("calcTo90").textContent=Math.max(0,90-pity)+"회";
 $("calcTo120").textContent=Math.max(0,120-pity)+"회";
 const need90=Math.max(0,(90-pity-pulls)*150),need120=Math.max(0,(120-pity-pulls)*150);
 $("calcNeed").textContent="SSR 확정까지 루타코인 "+need90.toLocaleString()+"개, 첫 픽업 확정(120회)까지 "+need120.toLocaleString()+"개 더 필요해요. (모집권 보유분 반영)";
 state.calc={ruta,ticket,pity};save();
}
["calcRuta","calcTicket","calcPity"].forEach(id=>$(id).addEventListener("input",renderCalc));
function renderBudget(){$("budgetSel").value=state.budget;$("budgetText").textContent=BUDGETS[state.budget]}
$("budgetSel").onchange=e=>{state.budget=e.target.value;save();renderBudget()};
let packExpanded=false;
function renderPacks(){
 const num=s=>{const m=String(s).replace(/,/g,"").match(/\d+(\.\d+)?/);return m?+m[0]:0};
 const max=Math.max(...PACKS.map(p=>num(p[4])),1);
 const shown=packExpanded?PACKS:PACKS.slice(0,12);
 $("packList").innerHTML=shown.map(p=>{
  const cls=p[5]==="최우선"||p[5]==="추천"?"good":(p[5]==="비추천"?"bad":"");
  const v=num(p[4]);
  const bar=v?'<div class="pack-bar"><div class="'+cls+'" style="width:'+Math.max(4,Math.round(v/max*100))+'%"></div></div>':"";
  return '<div class="pack-card'+(p[0]>=1&&p[0]<=3?" top":"")+'">'
   +'<div class="pack-rank'+(p[0]>=1&&p[0]<=3?" r"+p[0]:"")+'">'+(p[0]||"·")+'</div>'
   +'<div class="pack-main"><div class="pack-name">'+esc(p[1])+' <span class="chip '+cls+'">'+esc(p[5])+'</span></div>'
   +'<div class="pack-sub">가격 '+esc(p[2])+' · 환산 '+esc(p[3])+'</div>'+bar+'</div>'
   +'<div class="pack-price"><b>'+esc(p[4])+'</b><span>1회당</span></div></div>'}).join("")
  +'<button class="btn ghost" id="packToggle" style="width:100%;margin:4px 0 14px">'+(packExpanded?"효율 상위만 보기":"전체 "+PACKS.length+"종 보기")+'</button>';
 $("packToggle").onclick=()=>{packExpanded=!packExpanded;renderPacks()};
}
function renderSpend(){
 const now=new Date(),ym=now.getFullYear()+"-"+String(now.getMonth()+1).padStart(2,"0");
 $("spendMonth").textContent=won(state.spend.filter(s=>s.date.startsWith(ym)).reduce((a,s)=>a+s.amt,0));
 $("spendTotal").textContent=won(state.spend.reduce((a,s)=>a+s.amt,0));
 $("spendList").innerHTML=state.spend.length?[...state.spend].reverse().map(s=>
  '<div class="row-item"><div style="flex:1"><span class="t">'+esc(s.name)+'</span> '+won(s.amt)+'<div class="d">'+esc(s.date)+'</div></div>'
  +'<button class="del" data-delspend="'+s.id+'">×</button></div>').join("")
  :'<div class="row-item"><span class="small">기록 없음</span></div>';
 document.querySelectorAll("[data-delspend]").forEach(b=>b.onclick=()=>{
  state.spend=state.spend.filter(s=>s.id!==b.dataset.delspend);save();renderSpend()});
}
$("spendAdd").onclick=()=>{const name=$("spendName").value.trim(),amt=+$("spendAmt").value||0;
 const date=$("spendDate").value||new Date().toISOString().slice(0,10);
 if(!name||amt<=0)return;
 state.spend.push({id:"s"+Date.now(),name,amt,date});
 $("spendName").value="";$("spendAmt").value="";save();renderSpend()};

// 모험가
let charFilter="전체";
const FILTERS=["전체","보유 중","SS·S","불","얼음","번개","물","용"];
function renderCharFilters(){
 $("charFilters").innerHTML=FILTERS.map(f=>'<button data-f="'+f+'" class="'+(f===charFilter?"on":"")+'">'+f+"</button>").join("");
 document.querySelectorAll("#charFilters button").forEach(b=>b.onclick=()=>{charFilter=b.dataset.f;renderChars()});
}
const STATUS_WP={"활":"합금궁Ⅵ (마비)","헤비보우건":"발킨캐논Ⅵ (수면)","쌍검":"다크리퍼Ⅵ (마비)","태도":"다크시미터Ⅵ (마비)","대검":"괴검라도바르크Ⅵ (수면)"};
const EL_SET={"불":"삽화의 작염 4세트","물":"삽화의 수어 4세트","번개":"삽화의 용뢰 4세트","얼음":"삽화의 빙상 4세트","용":"삽화의 파룡 4세트"};
function gearTable(g){
 const parts=["머리","몸통","팔","허리","다리"];
 return "<table><tr><td>추천 무기</td><td>"+esc(g.weapon)+"</td></tr>"
  +"<tr><td>지배자 무기</td><td>"+esc(g.apex)+" (시즌 한정 목표)</td></tr>"
  +g.armor.map((x,i)=>"<tr><td>"+parts[i]+"</td><td>"+esc(x)+"</td></tr>").join("")
  +"<tr><td>핵심 스킬</td><td>"+esc(g.skills)+"</td></tr>"
  +"<tr><td>삽화 코어</td><td>"+esc(g.core)+" — "+esc(g.coreEffect)+"</td></tr>"
  +"<tr><td>삽화 세트</td><td>"+esc(g.set)+"</td></tr>"
  +"<tr><td>옵션 우선순위</td><td>"+esc(g.options)+"</td></tr></table>"
  +(g.note?'<p class="small" style="margin-top:6px">'+esc(g.note)+"</p>":"");
}
function dealerGear(c){
 if(c.name==="스티리아")return {weapon:"광익 히포그리프 (지배자) / 융광종 스노우플레처Ⅵ (얼음)",apex:"광익 히포그리프",armor:["융광종 기에나헬름Ⅵ","융광종 기에나메일Ⅵ","융광종 우르무암Ⅵ","체인벨트Ⅵ","하이메탈그리브Ⅵ"],skills:"얼음속성 대미지 UP Lv7 · 모으기 강사 Lv5 · 탄도 강화 Lv1",core:"삽화-크샬다오라",coreEffect:"속성 대미지 +10%, 파괴 부위에는 18% (S0 한정)",set:"강룡의 폭풍 위엄 2세트 + 삽화의 빙상 4세트",options:"얼음속성 대미지 · 회심률",note:"DC 교복 기준. 마비활은 서폿용. 대안: 모으기 강사 Lv7·회심격【속성】 Lv3 (Game8)"};
 if(!c.gear.note.includes("서포트 특화"))return c.gear;
 const g=Object.assign({},c.gear);
 g.weapon="속성 무기 ("+c.element+") — 지배자 무기 "+c.gear.apex+" 목표";
 g.armor=["융광종 리오하트헬름Ⅵ","융광종 리오하트메일Ⅵ",c.gear.armor[2],c.gear.armor[3],c.gear.armor[4]];
 g.core="삽화-크샬다오라";g.coreEffect="속성 대미지 +10%, 파괴 부위에는 18% (S0 한정)";
 g.set="강룡의 폭풍 위엄 2세트 + "+(EL_SET[c.element]||"속성 4세트");
 g.options=c.element+"속성 대미지 · 회심률";
 g.note="전용 딜러 세팅이 확인되지 않아 공통 딜러 패턴으로 표시해요.";
 return g;
}
function supportGear(c){
 if(c.gear.note.includes("서포트 특화")||c.role==="지원")return c.gear;
 const g=Object.assign({},c.gear);
 g.weapon=STATUS_WP[c.weapon]||"상태이상 무기 (확인된 전용 무기 없음)";
 g.core="삽화-안쟈나프";g.coreEffect="멤버에게 버프 부여 시 전원 대미지 +3.5% (60초)";
 g.set="삽화의 은혜 4세트 + 인도/수호 2세트";
 g.options="오의 충전 효율 > 속성 대미지";
 g.note="전용 서폿 세팅이 확인되지 않아 공통 서폿 패턴으로 표시해요.";
 return g;
}
function charHTML(c){
 const st=state.chars[c.name]||{};
 return '<details><summary><div class="card-head">'+avatarHTML(c)+'<div class="meta"><span class="chip hot">'+c.tier+'</span><b>'+esc(c.name)+'</b> '
  +'<span class="small">'+c.rarity+" · "+esc(c.weapon)+" · "+esc(c.element)+" · "+esc(c.role)+"</span>"
  +(st.owned?' <span class="chip good">보유</span>':"")
    +'<div class="small" style="margin-top:3px">'+esc(c.summary)+'</div></div><span class="chev">›</span></div></summary>'
  +'<div class="detail"><h3>딜러 세팅 (직접 조작) '+(dealerGear(c).note.includes("공통")?'<span class="chip warn">미검증 · 공통 패턴</span>':'')+'</h3>'+gearTable(dealerGear(c))
  +(c.builds?c.builds.map(b=>'<h3>추천 세팅 · '+esc(b.name)+'</h3>'+gearTable(b)).join(""):"")
  +'<h3>서폿 세팅 (파티 보조) '+(supportGear(c).note.includes("공통")?'<span class="chip warn">미검증 · 공통 패턴</span>':'')+'</h3>'+gearTable(supportGear(c))
  +'<h3>내 기록</h3><label><input type="checkbox" data-char-owned="'+esc(c.name)+'" '+(st.owned?"checked":"")+' style="width:auto"> 보유 중</label>'
  +'<div class="row"><div><label>레벨</label><input type="number" min="1" max="70" data-char-level="'+esc(c.name)+'" value="'+(st.level||"")+'"></div>'
  +'<div><label>돌파/깨달음 메모</label><input type="text" data-char-memo="'+esc(c.name)+'" value="'+esc(st.memo||"")+'" placeholder="예: 1돌파"></div></div>'
  +"</div></details>";
}
function renderChars(){
 renderCharFilters();
 const q=$("charSearch").value.trim();
 const list=CHARACTERS.filter(c=>{
  if(charFilter==="보유 중"&&!(state.chars[c.name]||{}).owned)return false;
  if(charFilter==="SS·S"&&!["SS","S"].includes(c.tier))return false;
  if(["불","얼음","번개","물","용"].includes(charFilter)&&!c.element.includes(charFilter))return false;
  if(q&&!(c.name+c.weapon+c.element+c.role).includes(q))return false;
  return true});
 $("charList").innerHTML=list.length?list.map(charHTML).join(""):'<p class="small">조건에 맞는 모험가가 없어요.</p>';
 const bind=(attr,fn)=>document.querySelectorAll("["+attr+"]").forEach(el=>el.onchange=()=>{
   const name=el.getAttribute(attr);state.chars[name]=state.chars[name]||{};fn(state.chars[name],el);save();
   if(attr==="data-char-owned")renderChars()});
 bind("data-char-owned",(s,el)=>s.owned=el.checked);
 bind("data-char-level",(s,el)=>s.level=el.value);
 bind("data-char-memo",(s,el)=>s.memo=el.value);
}
$("charSearch").addEventListener("input",renderChars);

function renderHero(){
 $("heroBreak").innerHTML=HERO_BREAK.map(b=>'<details><summary><b>'+esc(b[0])+'</b><span class="chev">›</span></summary><div class="detail"><p class="small" style="font-size:14px;color:var(--text)">'+esc(b[1])+'</p></div></details>').join("");
 const parts=["머리","몸통","팔","허리","다리"];
 let bw=state.hero.weapon&&HERO_BUILDS[state.hero.weapon]?state.hero.weapon:"헤비보우건", be="범용";
 const els=["범용","불","물","번개","얼음","용"];
 function drawBuild(){
  $("heroBuildWeapons").innerHTML=HERO_WEAPONS.map(w=>'<button data-bw="'+esc(w.name)+'" class="'+(w.name===bw?"on":"")+'">'+esc(w.name)+"</button>").join("");
  $("heroBuildElements").innerHTML=els.map(e=>'<button data-be="'+e+'" class="'+(e===be?"on":"")+'">'+e+"</button>").join("");
  document.querySelectorAll("[data-bw]").forEach(b=>b.onclick=()=>{bw=b.getAttribute("data-bw");drawBuild()});
  document.querySelectorAll("[data-be]").forEach(b=>b.onclick=()=>{be=b.getAttribute("data-be");drawBuild()});
  const w=HERO_WEAPONS.find(x=>x.name===bw);
  let rows;
  if(be==="범용"){
   rows="<tr><td>최종 무기</td><td>"+esc(w.final)+"</td></tr>"
    +"<tr><td>지배자 무기</td><td>"+esc(w.apex)+" (시즌 한정, 속성 선택 가능)</td></tr>"
    +w.armor.map((x,i)=>"<tr><td>"+parts[i]+"</td><td>"+esc(x)+"</td></tr>").join("")
    +"<tr><td>핵심 스킬</td><td>"+esc(w.skills)+"</td></tr>"
    +"<tr><td>삽화</td><td>코어 크샬다오라 + 강룡 2세트 + 맹력 4세트</td></tr>"
    +"<tr><td>출처 확인</td><td>"+(bw==="헤비보우건"?"디시 개념글 확인 (헤보 세팅 정리 · 융광+속성7)":"디시 교복 글 미확인 · 기존 출처 유지")+"</td></tr>";
  }else{
   const b=HERO_BUILDS[bw][be];
   rows="<tr><td>최종 무기</td><td>"+esc(b.weapon)+" ("+be+")</td></tr>"
    +"<tr><td>지배자 무기</td><td>"+esc(b.apexNote||(w.apex+" ("+be+" 속성 선택 시 대체 가능)"))+"</td></tr>";
   if(b.stages){
    rows+=b.stages.map(s=>'<tr><td colspan="2"><b>'+esc(s[0])+"</b></td></tr>"
     +s[1].map((x,i)=>"<tr><td>"+parts[i]+"</td><td>"+esc(x)+"</td></tr>").join("")
     +"<tr><td>핵심 스킬</td><td>"+esc(s[2])+"</td></tr>").join("");
   }else{
    rows+=b.armor.map((x,i)=>"<tr><td>"+parts[i]+"</td><td>"+esc(x)+"</td></tr>").join("")
     +"<tr><td>핵심 스킬</td><td>"+esc(b.skills)+"</td></tr>";
   }
   if(b.note)rows+="<tr><td>메모</td><td>"+esc(b.note)+"</td></tr>";
   rows+="<tr><td>삽화</td><td>"+esc(b.visage)+"</td></tr>"
    +"<tr><td>출처 확인</td><td>"+esc(b.src||"디시 교복 글 미확인 · 기존 출처 유지")+"</td></tr>";
  }
  rows+="<tr><td>돌파·딜러</td><td>"+esc(w.dealer)+"</td></tr>"
   +"<tr><td>돌파·서폿</td><td>"+esc(w.support)+"</td></tr>";
  const verified=bw==="헤비보우건";
  $("heroBuildDetail").innerHTML='<p style="margin-bottom:8px"><span class="chip hot">'+w.tier+'</span><b>'+esc(bw)+" · "+be+"</b> "
   +(verified?'<span class="chip verify">디시 교복 검증</span>':'<span class="chip warn">미검증 · 재화 쓰기 전 확인</span>')
   +(state.hero.weapon===bw?'<span class="chip good">내 주력</span>':'<button class="btn ghost small-btn" id="heroFavBtn">내 주력으로 고정</button>')
   +"</p>"
   +'<p class="small" style="margin-bottom:8px">'+esc(w.note)+'</p><table>'+rows+"</table>";
  const favBtn=$("heroFavBtn");if(favBtn)favBtn.onclick=()=>{state.hero.weapon=bw;save();const sel=$("heroWeapon");if(sel)sel.value=bw;drawBuild()};
 }
 drawBuild();
 document.querySelector("#heroElements tbody").innerHTML=HERO_ELEMENTS.map(e=>
  "<tr><td><b>"+esc(e[0])+"</b></td><td>"+esc(e[1])+"</td><td>"+esc(e[2])+"</td><td>"+esc(e[3])+"</td></tr>").join("");
 const sel=$("heroWeapon");
 sel.innerHTML=HERO_WEAPONS.map(w=>'<option>'+esc(w.name)+"</option>").join("");
 if(state.hero.weapon)sel.value=state.hero.weapon;
 if(state.hero.role)$("heroRole").value=state.hero.role;
 if(state.hero.brk)$("heroBreakSel").value=state.hero.brk;
 sel.onchange=()=>{state.hero.weapon=sel.value;save()};
 $("heroRole").onchange=e=>{state.hero.role=e.target.value;save()};
 $("heroBreakSel").onchange=e=>{state.hero.brk=e.target.value;save()};
}
const VG_SET_FULL={"작염":"삽화의 작염","빙상":"삽화의 빙상","용뢰":"삽화의 용뢰","수어":"삽화의 수어","파룡":"삽화의 파룡","맹력":"삽화의 맹력","무예":"삽화의 무예","공명":"삽화의 공명","은혜":"삽화의 은혜","인도":"삽화의 인도","수호":"삽화의 수호","강룡":"강룡의 폭풍 위엄"};
let vgDexCostF="전체";
function vgState(){
 if(!state.vtest||!Array.isArray(state.vtest.slots))state.vtest={pat:"33311",bonus:true,slots:[{n:"크샬다오라",s:"강룡"},{n:"",s:""},{n:"",s:""},{n:"",s:""},{n:"",s:""}]};
 return state.vtest;
}
const VG_PATTERNS={"33311":{costs:[3,3,3,1,1],note:"딜러·서폿 기본형 — 고룡 코어 3 + 3·3·1·1 (합계 11)"},
 "43311":{costs:[4,3,3,1,1],note:"회심 각인·서폿 4비용형 — 4비용 기본 옵션 + 3·3·1·1 (합계 12)"},
 "44111":{costs:[4,4,1,1,1],note:"회심 몰빵 — 4비용 두 장에 회심 기본 옵션 (합계 11). 코어가 4비용이라 크샬 코어는 못 넣어요"},
 "3333":{costs:[3,3,3,3],note:"3비용 네 장 (합계 12) — 다섯 번째 칸이 비고, 코어와 같은 세트에 백련의 증표가 없으면 4세트가 안 돼요"}};
function vgCosts(){const p=VG_PATTERNS[vgState().pat];return p?p.costs:[3,3,3,1,1]}
function vgMon(name){return VISAGES.find(v=>v[0]===name)}
let vgPickSlot=-1;
function vgImg(name){return (typeof VISAGE_IMG!=="undefined")?VISAGE_IMG[name]:null}
/* 모든 삽화는 희귀·영웅·전설이 다 있으니, 카드 뒷배경은 전설(금색)으로만 통일한다.
   원본(img.gamewith.jp)은 CORS 헤더가 없어 캔버스 픽셀 변환이 막힌다.
   그래서 CORS를 주는 이미지 프록시(images.weserv.nl)를 거쳐 불러오고,
   밝은 보라·파랑 양피지 픽셀만 금색으로 바꿔 표시한다.
   프록시가 죽으면 원본으로 되돌리고, CSS 금색 오버레이가 가장자리를 금색으로 보인다. */
const VG_GOLD_CACHE={};
function vgProxy(src){return "https://images.weserv.nl/?url=ssl:"+src.replace(/^https?:\/\//,"")+"&w=192&output=jpg&q=88"}
function vgImgErr(img){
 if(img.dataset.fb){if(img.parentNode)img.parentNode.outerHTML='<span class="empty">🎨</span>';return}
 img.dataset.fb="1";img.removeAttribute("crossorigin");
 img.src=img.getAttribute("data-vgsrc");
}
function vgGoldify(img){
 const src=img.getAttribute("data-vgsrc");if(!src||img.dataset.gold)return;img.dataset.gold="1";
 if(VG_GOLD_CACHE[src]){img.removeAttribute("crossorigin");img.src=VG_GOLD_CACHE[src];return}
 const probe=new Image();probe.crossOrigin="anonymous";probe.referrerPolicy="no-referrer";
 probe.onload=function(){
  try{
   const w=probe.naturalWidth,h=probe.naturalHeight;if(!w||!h)return;
   const cv=document.createElement("canvas");cv.width=w;cv.height=h;
   const cx=cv.getContext("2d");cx.drawImage(probe,0,0);
   const im=cx.getImageData(0,0,w,h),d=im.data;let changed=0;
   for(let p=0;p<w*h;p++){
    const i=p*4,x=p%w,y=(p/w)|0;
    const edge=Math.min(x,y,w-1-x,h-1-y)<Math.min(w,h)*0.20;
    const r=d[i]/255,g=d[i+1]/255,b=d[i+2]/255;
    const mx=Math.max(r,g,b),mn=Math.min(r,g,b),l=(mx+mn)/2;
    if(mx===mn)continue;
    const s=l>0.5?(mx-mn)/(2-mx-mn):(mx-mn)/(mx+mn);
    let hue;
    if(mx===r)hue=((g-b)/(mx-mn))%6;else if(mx===g)hue=(b-r)/(mx-mn)+2;else hue=(r-g)/(mx-mn)+4;
    hue*=60;if(hue<0)hue+=360;
    /* 밝은 보라·파랑 배경(양피지)만 금색으로: 어두운 몬스터 색은 건드리지 않음 */
    if(hue>=190&&hue<=335&&s>=0.08&&(l>=0.46||edge)){
     const nh=43/360,ns=Math.min(0.76,Math.max(0.46,s+0.12)),nl=l;
     const c=(1-Math.abs(2*nl-1))*ns,x=c*(1-Math.abs((nh*6)%2-1)),m=nl-c/2;
     d[i]=Math.round((c+m)*255);d[i+1]=Math.round((x+m)*255);d[i+2]=Math.round(m*255);changed++;
    }
   }
   if(!changed){VG_GOLD_CACHE[src]=vgProxy(src);return}
   cx.putImageData(im,0,0);
   const out=cv.toDataURL("image/jpeg",0.88);VG_GOLD_CACHE[src]=out;
   img.removeAttribute("crossorigin");img.src=out;
  }catch(e){/* 변환 실패 시 프록시 원본+CSS 오버레이 유지 */}
 };
 probe.onerror=function(){/* 프록시 실패 시 img onerror가 원본으로 되돌림 */};
 probe.src=vgProxy(src);
}
function vgImgTag(name){const src=vgImg(name);
 return src?'<span class="vg-imgwrap" title="전설(금색) 기준"><img src="'+vgProxy(src)+'" data-vgsrc="'+src+'" crossorigin="anonymous" alt="'+esc(name)+' 전설 삽화" loading="lazy" referrerpolicy="no-referrer" onload="vgGoldify(this)" onerror="vgImgErr(this)"></span>':'<span class="empty">🎨</span>'}
const VG_ELDER=["크샬다오라","네르기간테","루가 에알다"];
/* 기본 옵션 Lv.1 [상옵, 최상옵] — 영상 표 캡처 수치 */
const VG_BASE={4:{"회심":[2.80,3.51],"오의":[2.89,3.62]},
 3:{"속성":[3.91,4.88],"오의":[2.67,3.34]},
 1:{"회심":[1.47,1.84],"속성":[2.49,3.11],"오의":[1.45,1.81]},
 elder:{"속성":[4.27,4.27],"오의":[2.92,2.92]}};
function vgTotals(filled,counts){
 /* 각 삽화 기본 옵션 2줄을 한 스탯으로 몰빵했을 때의 최대 합계(스탯별 따로 계산) */
 const stats=["속성","회심","오의"],base={};
 stats.forEach(st=>{base[st]=[0,0];
  filled.forEach(x=>{
   const table=VG_ELDER.includes(x.slot.n)?VG_BASE.elder:VG_BASE[x.cost];
   const v=table&&table[st];if(!v)return;
   base[st][0]+=2*v[0];base[st][1]+=2*v[1];
  })});
 const setBonus={"속성":0,"회심":0,"오의":0};
 Object.keys(counts).forEach(name=>{
  const n=counts[name];
  if(name==="강룡"){setBonus["속성"]+=n>=2?3:2;return}
  if(n<2)return;
  if(["작염","빙상","용뢰","수어","파룡"].includes(name))setBonus["속성"]+=5;
  if(["무예","공명"].includes(name))setBonus["회심"]+=5;
  if(["은혜","인도","수호"].includes(name))setBonus["오의"]+=5;
 });
 return stats.map(st=>({st,base:base[st],bonus:setBonus[st],
  hi:base[st][1]+setBonus[st],lo:base[st][0]+setBonus[st]}));
}
function renderVgTest(){
 if(!$("vgSlots"))return;
 const vt=vgState(),costs=vgCosts();
 document.querySelectorAll("#vgPattern button").forEach(b=>b.classList.toggle("on",b.dataset.vgpat===vt.pat));
 const vgNote=$("vgPatternNote");if(vgNote)vgNote.textContent=(VG_PATTERNS[vt.pat]||{}).note||"";
 $("vgCoreBonus").checked=!!vt.bonus;
 $("vgSlots").innerHTML=costs.map((c,i)=>{
  const slot=vt.slots[i]||{n:"",s:""},mon=vgMon(slot.n);
  let html='<button type="button" class="vg-slotcard'+(vgPickSlot===i?" on":"")+'" data-vgslot="'+i+'" aria-label="'+(i===0?"코어":(i+1)+"번")+' 슬롯 삽화 고르기">'
   +(mon?vgImgTag(slot.n):'<span class="empty">＋</span>')
   +'<span><b>'+(mon?esc(slot.n):"삽화 고르기")+'</b><span class="meta">'+(i===0?"코어":"슬롯 "+(i+1))+' · 비용 '+c+(mon?" · "+esc(VG_SET_FULL[slot.s]||slot.s):" · 눌러서 카드에서 골라요")+'</span></span>'
   +'<span class="chev2">'+(vgPickSlot===i?"▴":"▾")+'</span></button>';
  if(mon){
   html+='<div class="vg-slot-actions">'
    +'<button type="button" class="vg-detail-btn" data-vgdetail="'+esc(slot.n)+'" aria-label="'+esc(slot.n)+' 삽화 상세 효과 보기">상세 효과</button>'
    +(mon[2].length>1?mon[2].map(x=>'<button type="button" data-vgsetbtn="'+i+'" data-vgsetval="'+esc(x)+'" class="'+(x===slot.s?"on":"")+'">'+esc(VG_SET_FULL[x]||x)+'</button>').join(""):"")
    +'</div>';
  }
  if(vgPickSlot===i){
   const mons=VISAGES.filter(v=>v[1]===c);
   html+='<div class="vg-picker">'
    +mons.map(v=>'<span class="vg-pick-wrap"><button type="button" class="vg-pick'+(v[0]===slot.n?" on":"")+'" data-vgpick="'+esc(v[0])+'" data-vgsloti="'+i+'">'
      +vgImgTag(v[0])+esc(v[0])
      +'<span class="sets">'+v[2].map(x=>esc(x)).join(" / ")+'</span></button>'
      +'<button type="button" class="vg-pick-detail" data-vgdetail="'+esc(v[0])+'" aria-label="'+esc(v[0])+' 삽화 상세 효과 보기">상세</button></span>').join("")
    +'<button type="button" class="vg-pick" data-vgpick="" data-vgsloti="'+i+'"><span class="empty" style="width:52px;height:52px;margin:0 auto 5px;border-radius:12px;display:grid;place-items:center;background:color-mix(in srgb,var(--text) 7%,transparent)">✕</span>비우기</button>'
    +'</div>';
  }
  return html;
 }).join("");
 document.querySelectorAll("[data-vgslot]").forEach(b=>b.onclick=()=>{
  const i=+b.dataset.vgslot;vgPickSlot=(vgPickSlot===i?-1:i);renderVgTest();
 });
 document.querySelectorAll("[data-vgpick]").forEach(b=>b.onclick=()=>{
  const i=+b.dataset.vgsloti,mon=vgMon(b.dataset.vgpick);
  vt.slots[i]={n:b.dataset.vgpick,s:mon?mon[2][0]:""};
  vgPickSlot=-1;save();renderVgTest();
 });
 document.querySelectorAll("[data-vgsetbtn]").forEach(b=>b.onclick=()=>{
  vt.slots[+b.dataset.vgsetbtn].s=b.dataset.vgsetval;save();renderVgTest();
 });
 document.querySelectorAll("[data-vgdetail]").forEach(b=>b.onclick=()=>openVgDetail(b.dataset.vgdetail));
 // 결과 계산
 const filled=vt.slots.slice(0,costs.length).map((slot,i)=>({slot,cost:costs[i],mon:vgMon(slot.n)})).filter(x=>x.mon&&x.slot.s);
 const total=filled.reduce((a,x)=>a+x.cost,0);
 const counts={};
 filled.forEach(x=>{counts[x.slot.s]=(counts[x.slot.s]||0)+1});
 const core=filled.find(x=>vt.slots.indexOf(x.slot)===0);
 if(vt.bonus&&core)counts[core.slot.s]=(counts[core.slot.s]||0)+1;
 const setInfo={};VISAGE_SETS.forEach(x=>{setInfo[x[0]]=x});
 let html="<b>비용 "+total+" / 12</b>"+(filled.length<costs.length?' <span style="color:var(--muted)">· 빈 슬롯 '+(costs.length-filled.length)+'개</span>':"")
  +(total>12?' <b class="hot">비용 초과!</b>':"");
 if(filled.length){
  const label={"속성":"속성 대미지","회심":"회심률","오의":"오의 충전"};
  html+='<div class="vg-totals">'+vgTotals(filled,counts).map(t=>
   '<div><span>'+label[t.st]+' 몰빵 최대</span><b>'+t.hi.toFixed(2)+'%</b>'
   +'<span>상옵이면 '+t.lo.toFixed(2)+'%</span>'
   +'<span>기본 '+t.base[1].toFixed(2)+'% + 세트 '+t.bonus+'%</span></div>').join("")+'</div>'
   +'<span style="color:var(--muted)">기본 옵션 2줄을 전부 그 스탯으로 뽑았을 때 Lv.1 기준이에요. 세 스탯을 동시에 다 챙기진 못하고, 4세트 조건부 효과는 안 넣었어요.</span>';
 }
 const names=Object.keys(counts).sort((a,b)=>counts[b]-counts[a]);
 if(!names.length)html+="<br>삽화를 고르면 세트 발동과 합계 수치가 여기 떠요.";
 names.forEach(name=>{
  const n=counts[name],info=setInfo[VG_SET_FULL[name]]||[];
  html+="<br><b>"+esc(VG_SET_FULL[name]||name)+" "+n+"개</b>"
   +(vt.bonus&&core&&core.slot.s===name?' <span style="color:var(--muted)">(코어 +1 포함)</span>':"");
  if(name==="강룡"){
   html+=n>=2?' — <b class="hot">2세트 발동</b>: '+esc(info[1]||"")+" · "+esc(info[2]||"")
        :' — <b class="hot">1세트 발동</b>: 속성 대미지 +2% (S0)';
  }else if(n>=4){
   html+=' — <b class="hot">4세트 발동</b>: '+esc(info[1]||"")+" / "+esc(info[2]||"");
  }else if(n>=2){
   html+=' — <b class="hot">2세트 발동</b>: '+esc(info[1]||"")+' <span style="color:var(--muted)">· 4세트까지 '+(4-n)+'개 더</span>';
  }else{
   html+=' <span style="color:var(--muted)">· 2세트까지 1개 더</span>';
  }
 });
 if(core)html+='<br><span style="color:var(--muted)">코어: '+esc(core.slot.n)+' — 주요 효과는 코어 칸에서만 발동해요.</span>';
 $("vgResult").innerHTML=html;
}
function vgShowTab(name){
 document.querySelectorAll("#vgTabs button").forEach(b=>b.classList.toggle("on",b.dataset.vgtab===name));
 ["test","guide","dex"].forEach(k=>{const p=$("vg-panel-"+k);if(p)p.classList.toggle("on",k===name)});
}
function vgAddToTest(mon){
 const vt=vgState(),costs=vgCosts();
 let idx=vt.slots.findIndex((slot,i)=>i<costs.length&&!slot.n&&costs[i]===mon[1]);
 if(idx<0)idx=costs.findIndex(c=>c===mon[1]);
 closeMonster();vgShowTab("guide");if(!$("vgSlots"))return;
 if(idx<0){renderVgTest();$("vgResult").innerHTML="<b>"+esc(mon[0])+"</b>은(는) 비용 "+mon[1]+"이라 지금 패턴("+costs.join("·")+")에 넣을 칸이 없어요. 패턴을 바꿔보세요.";return}
 vt.slots[idx]={n:mon[0],s:mon[2][0]};save();renderVgTest();
 $("vgSlots").scrollIntoView({behavior:"smooth",block:"center"});
}
/* 삽화 상세 팝업: 세트 2·4효과, 기본 옵션, 채색 전설 수치 */
function openVgDetail(name){
 const mon=vgMon(name);if(!mon)return;
 const elder=VG_ELDER.includes(mon[0]);
 const setInfo={};VISAGE_SETS.forEach(x=>{setInfo[x[0]]=x});
 const label={"속성":"속성 대미지","회심":"회심률","오의":"오의 충전 효율"};
 const base=elder?VG_BASE.elder:VG_BASE[mon[1]];
 let html='<div class="vg-detail-head">'+vgImgTag(mon[0])
  +'<div><h2>'+esc(mon[0])+'</h2>'
  +'<span class="chip">비용 '+mon[1]+'</span><span class="chip">전설(금색) 기준</span>'
  +(elder?'<span class="chip">고룡 · 고정 수치</span>':"")
  +'</div></div>';
 html+='<p class="vg-detail-sec">붙을 수 있는 세트</p>'
  +'<p class="vg-detail-note" style="margin:0 2px 8px">개체마다 아래 중 <b>하나</b>가 붙어요. 같은 몬스터라도 세트가 다를 수 있어요.</p>'
  +'<table class="vg-table"><thead><tr><th>세트</th><th>2세트</th><th>4세트</th></tr></thead><tbody>'
  +mon[2].map(k=>{const info=setInfo[VG_SET_FULL[k]]||[];
    return '<tr><td><b>'+esc(VG_SET_FULL[k]||k)+'</b></td><td>'+esc(info[1]||"")+'</td><td>'+esc(info[2]||"")+'</td></tr>'}).join("")
  +'</tbody></table>';
 if(mon[2].includes("강룡"))html+='<p class="vg-detail-note">강룡은 코어 칸에 넣고 백련의 증표가 있으면 1개로도 2세트가 발동해요. 코어 주요 효과(속성 +10%)는 코어 칸에서만 발동해요.</p>';
 html+='<p class="vg-detail-sec">기본 옵션 <span class="vg-kind base">획득 때 고정 · 2줄</span></p>'
  +'<table class="vg-table vg-num"><thead><tr><th>옵션</th><th>상옵</th><th>최상옵</th></tr></thead><tbody>'
  +Object.keys(base).map(k=>'<tr><td><b>'+label[k]+'</b></td><td>'
    +(elder?"—":base[k][0].toFixed(2)+"%")+'</td><td><b>'+base[k][1].toFixed(2)+'%</b></td></tr>').join("")
  +'</tbody></table>'
  +'<p class="vg-detail-note">Lv.1 기준 한 줄 수치예요. 2줄이 붙고 채색으로 못 바꿔요.'
  +(elder?' 고룡은 등급 굴림 없이 고정 수치만 나오고, 조합은 속성+속성 · 속성+오의 · 오의+오의예요.'
        :' 안 붙는 옵션: '+(mon[1]===4?"4비용은 속성 대미지":mon[1]===3?"3비용은 회심률":"1비용은 전부 붙어요")+'예요.')
  +'</p>';
 html+='<p class="vg-detail-sec">채색 옵션 <span class="vg-kind paint">5칸 · 재설정 가능 · 전설</span></p>'
  +'<table class="vg-table vg-num"><thead><tr><th>공격력<br>최상 / 상</th><th>대미지<br>최상 / 상</th><th>속성 회심 피해<br>최상 / 상</th></tr></thead><tbody>'
  +'<tr><td><b>51~60</b> / 36~48</td><td><b>2.87~3.38%</b> / 2.03~2.70%</td><td><b>4.30~5.06%</b> / 3.04~4.05%</td></tr>'
  +'</tbody></table>'
  +'<p class="vg-detail-note">채색에는 물리·속성 공격력, 대미지%, 속성 회심 피해, 방어만 붙어요. 회심률·오의 충전은 채색에 없어요.</p>';
 html+='<button type="button" class="btn vg-detail-add" id="vgDetailAdd">세팅 테스트에 넣기</button>';
 $("monDetail").innerHTML=html;
 $("vgDetailAdd").onclick=()=>vgAddToTest(mon);
 $("monSheet").classList.add("on");
 document.body.style.overflow="hidden";
}
function renderVgDex(){
 const q=($("vgDexSearch").value||"").trim();
 const setF=$("vgDexSet").value||"전체";
 const list=VISAGES.filter(v=>(vgDexCostF==="전체"||v[1]===+vgDexCostF)
  &&(setF==="전체"||v[2].includes(setF))&&(!q||v[0].includes(q)));
 $("vgDexCount").textContent=list.length+"종 표시 중 · 전체 "+VISAGES.length+"종";
 $("vgDexList").innerHTML=list.length?list.map(v=>
  '<button type="button" class="vg-dex-card" data-vgdex="'+esc(v[0])+'" aria-label="'+esc(v[0])+' 삽화 상세 효과 보기">'
  +vgImgTag(v[0])+esc(v[0])+'<span class="cost">비용 '+v[1]+'</span>'
  +'<span class="sets">'+v[2].map(x=>esc(VG_SET_FULL[x]||x)).join(" / ")+'</span></button>').join("")
  :'<p class="small">조건에 맞는 삽화가 없어요.</p>';
 document.querySelectorAll("[data-vgdex]").forEach(b=>b.onclick=()=>openVgDetail(b.dataset.vgdex));
}
function renderVisage(){
 document.querySelector("#visageTable tbody").innerHTML=VISAGE_SETS.map(s=>
  "<tr><td>"+esc(s[0])+"</td><td>"+esc(s[1])+"</td><td>"+esc(s[2])+"</td></tr>").join("");
 document.querySelectorAll("#vgTabs button").forEach(b=>b.onclick=()=>vgShowTab(b.dataset.vgtab));
 document.querySelectorAll("#vgPattern button").forEach(b=>b.onclick=()=>{
  const vt=vgState();vt.pat=b.dataset.vgpat;vgPickSlot=-1;
  const costs=vgCosts();
  vt.slots.forEach((slot,i)=>{const mon=vgMon(slot.n);
   if(i<costs.length&&mon&&mon[1]!==costs[i])vt.slots[i]={n:"",s:""}});
  save();renderVgTest();
 });
 if($("vgCoreBonus"))$("vgCoreBonus").onchange=e=>{vgState().bonus=e.target.checked;save();renderVgTest()};
 if($("vgClear"))$("vgClear").onclick=()=>{vgState().slots=[{n:"",s:""},{n:"",s:""},{n:"",s:""},{n:"",s:""},{n:"",s:""}];save();renderVgTest()};
 /* 속성별·서포터 종류별 세팅 (3·3·3·1·1, 코어+백련의 증표로 4세트) */
 const VG_PRESETS={
  fire:[["크샬다오라","강룡"],["리오레이아","작염"],["융광종 리오레우스","작염"],["케스토돈","작염"],["바르노스","작염"]],
  water:[["크샬다오라","강룡"],["융광종 볼보로스","수어"],["치치야크","수어"],["아프케로스","수어"],["가쟈우","수어"]],
  thunder:[["크샬다오라","강룡"],["융광종 토비카가치","용뢰"],["융광종 치치야크","용뢰"],["랑고스타","용뢰"],["기르오스","용뢰"]],
  ice:[["크샬다오라","강룡"],["융광종 레이기에나","빙상"],["융광종 라도발킨","빙상"],["켈비","빙상"],["라피노스","빙상"]],
  dragon:[["크샬다오라","강룡"],["오도가론","파룡"],["도스쟈그라스","파룡"],["칸타로스","파룡"],["바르노스","파룡"]],
  physical:[["크샬다오라","강룡"],["융광종 안쟈나프","맹력"],["쿠루루야크","맹력"],["케스토돈","맹력"],["가스토돈","맹력"]],
  buff:[["푸케푸케","은혜"],["융광종 푸케푸케","은혜"],["융광종 도스기르오스","은혜"],["랑고스타","인도"],["노이오스","인도"]],
  suppress:[["리오레우스","인도"],["융광종 리오레우스","인도"],["융광종 파오우르무","인도"],["라피노스","은혜"],["샤무오스","은혜"]],
  heal:[["푸케푸케","수호"],["융광종 디아블로스","수호"],["융광종 쥬라토도스","수호"],["랑고스타","인도"],["노이오스","인도"]],
  debuff:[["안쟈나프","무예"],["리오레우스","무예"],["오도가론","무예"],["랑고스타","인도"],["노이오스","인도"]],
  sub:[["라도발킨","공명"],["도스쟈그라스","공명"],["융광종 디아블로스 아종","공명"],["랑고스타","인도"],["노이오스","인도"]]};
 document.querySelectorAll("[data-vgpreset]").forEach(b=>b.onclick=()=>{
  const preset=VG_PRESETS[b.dataset.vgpreset];if(!preset)return;
  const vt=vgState();vt.pat="33311";vt.bonus=true;vgPickSlot=-1;
  vt.slots=preset.map(x=>({n:x[0],s:x[1]}));
  save();renderVgTest();
  $("vgSlots").scrollIntoView({behavior:"smooth",block:"center"});
 });
 $("vgDexCost").innerHTML=["전체","4","3","1"].map(c=>
  '<button type="button" data-vgcost="'+c+'" class="'+(c===vgDexCostF?"on":"")+'">'+(c==="전체"?"전체":"비용 "+c)+'</button>').join("");
 document.querySelectorAll("[data-vgcost]").forEach(b=>b.onclick=()=>{
  vgDexCostF=b.dataset.vgcost;
  document.querySelectorAll("[data-vgcost]").forEach(x=>x.classList.toggle("on",x===b));
  renderVgDex();
 });
 const setSel=$("vgDexSet");
 setSel.innerHTML='<option value="전체">세트 전체</option>'+Object.keys(VG_SET_FULL).map(k=>'<option value="'+esc(k)+'">'+esc(VG_SET_FULL[k])+'</option>').join("");
 setSel.onchange=renderVgDex;
 $("vgDexSearch").oninput=renderVgDex;
 renderVgTest();renderVgDex();
}
$("sources").innerHTML="<p>세팅·티어 2026-12-17 · 과금표 2026-11-30 · 일부 가격 추정</p><ul>"
 +SOURCES.map(s=>'<li><a href="'+s[1]+'" target="_blank" rel="noopener">'+esc(s[0])+"</a>"+(s[2]?' <span class="chip">'+esc(s[2])+' 원문</span>':"")+(s[3]?'<div class="small">'+esc(s[3])+"</div>":"")+"</li>").join("")+"</ul>"+ "<p style=\"margin-top:10px\">무대 배경은 그림판·실제 사진·유화풍 3종이에요. 실제 사진은 아웃랜더스 지역(거목의 벌판·열사 평원·부패의 심연·찬란한 군도·용암 호수) 스크린샷이고, 유화풍은 그 사진을 붓터치·캔버스 질감으로 강하게 가공했어요. 원본 권리는 각 권리자에게 있어요.</p><ul>"
 + [["필드 배경 · 진오우거 — 거목의 벌판 구름안개의 숲 (뇌우)", "https://wiki.eso-ui.com/index.php/Category:Monster_Hunter_Outlanders_-_Regions"], ["필드 배경 · 루가 에알다 — 찬란한 군도 포자섬", "https://wiki.eso-ui.com/index.php/Category:Monster_Hunter_Outlanders_-_Regions"], ["필드 배경 · 변모한 루가 에알다 — 용암 호수 (시즌1)", "https://www.instagram.com/p/DgueeEHD0N3/"], ["필드 배경 · 테오 테스카토르 — 열사 평원 모래바다", "https://wiki.eso-ui.com/index.php/Category:Monster_Hunter_Outlanders_-_Regions"], ["필드 배경 · 볼가노스 — 용암 호수 (시즌1)", "https://www.instagram.com/p/DgueeEHD0N3/"], ["필드 배경 · 리오레우스 아종 — 용암 호수 (시즌1)", "https://www.instagram.com/p/DgueeEHD0N3/"], ["필드 배경 · 도도가마루 — 용암 호수 (시즌1)", "https://www.instagram.com/p/DgueeEHD0N3/"], ["필드 배경 · 우라간킨 — 용암 호수 (시즌1)", "https://www.instagram.com/p/DgueeEHD0N3/"], ["필드 배경 · 네르기간테 — 부패의 심연 어둠의 협곡", "https://wiki.eso-ui.com/index.php/Category:Monster_Hunter_Outlanders_-_Regions"], ["필드 배경 · 크샬다오라 — 찬란한 군도 소금가시 사구", "https://wiki.eso-ui.com/index.php/Category:Monster_Hunter_Outlanders_-_Regions"], ["필드 배경 · 리오레우스 — 거목의 벌판 변방", "https://wiki.eso-ui.com/index.php/Category:Monster_Hunter_Outlanders_-_Regions"], ["필드 배경 · 마을(푸케푸케) — 거목의 벌판 마을 캠프", "https://wiki.eso-ui.com/index.php/Category:Monster_Hunter_Outlanders_-_Regions"], ["필드 배경 · 이블조 — 부패의 심연 휘광의 호숫가", "https://wiki.eso-ui.com/index.php/Category:Monster_Hunter_Outlanders_-_Regions"], ["필드 배경 · 밝은 테마(안쟈나프) — 거목의 벌판 진흙 늪지", "https://wiki.eso-ui.com/index.php/Category:Monster_Hunter_Outlanders_-_Regions"], ["실제 사진 · 거목의 벌판", "https://www.gametrader.sg/blog/tag/monster-hunter-outlanders/"], ["실제 사진 · 열사 평원", "https://minority-mindset.com/monster-hunter-outlanders-closed-beta-test-2-is-now-live-new-adventurers-and-radiant-monsters-revealed/"], ["실제 사진 · 부패의 심연", "https://monsterhunterwiki.org/wiki/Rotfall_Abyss"], ["실제 사진 · 찬란한 군도", "https://monsterhunteroutlanders.com/en/m/index.html?nav=2"], ["실제 사진 · 용암 호수", "https://www.quest-board.jp/quests/12-25-000000163-000120153/"]].map(s=>'<li><a href="'+s[1]+'" target="_blank" rel="noopener">'+esc(s[0])+"</a></li>").join("")+"</ul>";

// 모험가 아바타 (오리지널 아이콘: 속성 색 + 무기 그림 + 이름 첫 글자)
const EL_COLOR={"불":"#e2483d","물":"#2f7fd0","번개":"#c9930a","얼음":"#3aa6b9","용":"#7a4fd0"};
const WP_SVG={
"대검":'<path d="M6 18 16 8l3-3-1 5L9 19l-3-1Z" fill="currentColor"/>',
"태도":'<path d="M5 19C10 14 15 9 19 4c.5 5-3 11-9 14l-5 1Z" fill="currentColor"/>',
"쌍검":'<path d="M7 17 15 7l2-2-1 4-7 9-2-1ZM17 17 9 7 7 5l1 4 7 9 2-1Z" fill="currentColor"/>',
"해머":'<rect x="5" y="4" width="11" height="7" rx="2" fill="currentColor"/><path d="m13 10 6 9-2.5 1.5L11 12Z" fill="currentColor"/>',
"랜스":'<path d="M12 3l2.5 9L12 21l-2.5-9Z" fill="currentColor"/><path d="M5 15h14v2.5H5Z" fill="currentColor"/>',
"활":'<path d="M7 3c6 4 6 14 0 18" stroke="currentColor" stroke-width="2.4" fill="none" stroke-linecap="round"/><path d="M7 3v18M7 12h11m0 0-3-3m3 3-3 3" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round"/>',
"헤비보우건":'<path d="M3 10h13l5-3v4l-4 2H9l-2 6H4l2-6H3Z" fill="currentColor"/>',
"차지액스":'<path d="M6 4h8l-2 8H6Z" fill="currentColor"/><path d="m11 11 7 8-2.5 2L9 14Z" fill="currentColor"/>'};
function avatarHTML(c){
 const col=EL_COLOR[c.element]||"#e86a2c";
 const src=(typeof CHAR_IMG!=="undefined")?CHAR_IMG[c.name]:null;
 if(src)return '<div class="avatar img" style="background:'+col+'22" aria-hidden="true"><img src="'+src+'" alt="'+esc(c.name)+'" loading="lazy" referrerpolicy="no-referrer" onerror="this.remove()">'
  +'<span class="wp" style="color:'+col+'"><svg width="14" height="14" viewBox="0 0 24 24">'+(WP_SVG[c.weapon]||WP_SVG["대검"])+'</svg></span></div>';
 return '<div class="avatar" style="background:'+col+'" aria-hidden="true">'+esc(c.name[0])
  +'<span class="wp" style="color:'+col+'"><svg width="14" height="14" viewBox="0 0 24 24">'+(WP_SVG[c.weapon]||WP_SVG["대검"])+'</svg></span></div>';
}

// 몬스터 도감 (오리지널 실루엣 아이콘)
const MON_SVG={
flying:'<path d="M12 8c-3-4-8-6-11-5 1 4 3 7 6 8-2 1-3 3-3 5l4-2c1 2 2 3 4 3s3-1 4-3l4 2c0-2-1-4-3-5 3-1 5-4 6-8-3-1-8 1-11 5Z"/>',
bird:'<path d="M14 3c2 0 4 1.5 4 3.5L21 8l-3.5.5C17 12 15 14 12 15l1 6h-3l-1-5c-3 0-6-2-7-5l3 1C5.5 8 8 4.5 11 4l1-1h2Z"/>',
brute:'<path d="M3 14c0-4 3-7 8-7l4-3 2 3c2.5.5 4 2.5 4 5l-3 1v7h-3.5v-5h-5v5H6v-5H3Z"/>',
fanged:'<path d="M4 10c2-3 6-4 9-3l5-3-1 4c2.5 1 4 3 4 6l-4-1-1 7h-3l-1-5H8l-1 5H4l1-6c-1.5-1-2-2.5-1-4Z"/>',
piscine:'<path d="M2 13c4-5 10-7 15-5l4-3-1 6c1 2 1 4 0 6l-4-3c-5 2-11 1-14-1Z"/><circle cx="7" cy="11" r="1.4" fill="#fff"/>',
elder:'<path d="M12 4c-2-2-5-3-8-2 1 3 2 5 4 6-3 2-4 6-3 9l4-3c1 2 2 3 3 3s2-1 3-3l4 3c1-3 0-7-3-9 2-1 3-3 4-6-3-1-6 0-8 2Z"/>'};
function monImg(m,cls){
 const src=(typeof MON_IMG!=="undefined")?MON_IMG[m.name]:null;
 if(!src)return monIcon(m,cls==="big"?120:64);
 return '<div class="mon-img '+cls+'"><img src="'+src+'" alt="'+esc(m.name)+'" loading="lazy" referrerpolicy="no-referrer" onerror="this.remove()"></div>';
}
function monIcon(m,size){
 const first=m.weak.split(/[\s·(]/)[0];
 const col=EL_COLOR[first]||"#8e8e93";
 return '<div class="icon" style="background:'+col+'22;color:'+col+';width:'+size+'px;height:'+size+'px">'
  +'<svg width="'+Math.round(size*.72)+'" height="'+Math.round(size*.72)+'" viewBox="0 0 24 24" fill="currentColor">'+(MON_SVG[m.shape]||MON_SVG.flying)+'</svg></div>';
}
let monFilter="전체";
let monSize="대형";
function toggleFavMon(name){
 state.favMons=state.favMons.includes(name)?state.favMons.filter(x=>x!==name):[...state.favMons,name];
 save();renderMonsters();
}
const MON_FILTERS=["전체","즐겨찾기","일반","융광종","고룡종","불 약점","물 약점","번개 약점","얼음 약점","용 약점"];
function renderMonsters(){
 document.querySelectorAll("#monSizeSeg button").forEach(b=>{
  b.classList.toggle("on",b.dataset.monsize===monSize);
  b.onclick=()=>{if(monSize!==b.dataset.monsize){endemicCond="전체";endemicRegion="전체"}monSize=b.dataset.monsize;renderMonsters()}});
 $("monFilters").innerHTML=MON_FILTERS.map(f=>'<button data-mf="'+f+'" class="'+(f===monFilter?"on":"")+'">'+f+"</button>").join("");
 document.querySelectorAll("#monFilters button").forEach(b=>b.onclick=()=>{monFilter=b.dataset.mf;renderMonsters()});
 const q=$("monSearch").value.trim();
 const isEndemic=monSize==="환경생물"||monSize==="물고기";
 $("endemicBox").style.display=isEndemic?"":"none";
 $("monFilters").style.display=isEndemic?"none":"";
 $("monGrid").style.display=isEndemic?"none":"";
 $("monCount").style.display=isEndemic?"none":"";
 $("monSearch").placeholder=isEndemic?(monSize==="물고기"?"물고기 이름 검색":"환경생물 이름 검색"):"몬스터 이름 검색";
 if(isEndemic){renderEndemic(q,monSize);return}
 const list=MONSTERS.filter(m=>{
  if(monSize==="대형"&&m.kind==="소형")return false;
  if(monSize==="소형"&&m.kind!=="소형")return false;
  if(monFilter==="즐겨찾기"&&!state.favMons.includes(m.name))return false;
  if(monFilter==="일반"&&!["일반","아종"].includes(m.kind))return false;
  if(monFilter==="융광종"&&m.kind!=="융광종"&&!m.name.startsWith("융광종"))return false;
  if(monFilter==="소형"&&m.kind!=="소형")return false;
  if(monFilter==="고룡종"&&m.kind!=="고룡종")return false;
  if(monFilter.endsWith("약점")){
   const el=monFilter.replace(" 약점","");
   const raw=(typeof MON_WEAK!=="undefined")?MON_WEAK[m.name]:null;
   const rep=(typeof MON_REP!=="undefined")?MON_REP[m.name]:null;
   const hit=(rep&&rep.split("·").includes(el))||(raw?raw.split("|")[0].split(" ").some(t=>t===el+"3")
                :(m.weak===el||m.weak.startsWith(el+"·")||m.weak.startsWith(el+" (")||m.weak.includes("·"+el)));
   if(!hit)return false;}
  if(q&&!m.name.includes(q))return false;
  return true});
 const mc=$("monCount");if(mc)mc.textContent=monSize+" 몬스터 "+list.length+"종"+(monFilter!=="전체"?" · "+monFilter+" 필터":"")+(q?" · “"+q+"” 검색":"");
 const sortedList=[...list].sort((a,b)=>(state.favMons.includes(b.name)?1:0)-(state.favMons.includes(a.name)?1:0));
 $("monGrid").innerHTML=sortedList.length?sortedList.map(m=>{
  const i=MONSTERS.indexOf(m);
  const fav=state.favMons.includes(m.name);
  return '<div class="mon" role="button" tabindex="0" data-mon="'+i+'"><button class="fav-btn'+(fav?" on":"")+'" data-fav="'+esc(m.name)+'" aria-label="'+esc(m.name)+' 즐겨찾기 '+(fav?"해제":"추가")+'">'+(fav?"★":"☆")+'</button>'+monImg(m,'card')
   +'<b>'+esc(m.name)+'</b><span class="chip">'+esc(m.kind)+'</span>'
   +weakStars(m)
   +hitzLine(m)
   +'<div class="parts">파괴: '+esc(m.parts)+'</div></div>'}).join("")
  :'<p class="small">조건에 맞는 몬스터가 없어요.</p>';
 document.querySelectorAll("[data-mon]").forEach(b=>{b.onclick=()=>openMonster(+b.dataset.mon);b.onkeydown=e=>{if(e.key==="Enter")openMonster(+b.dataset.mon)}});
 document.querySelectorAll("[data-fav]").forEach(b=>b.onclick=e=>{e.stopPropagation();toggleFavMon(b.dataset.fav)});
}

const WEAK_ICON={"불":"attr1","물":"attr2","번개":"attr3","얼음":"attr4","용":"attr5","독":"attr6","마비":"attr7","수면":"attr8","폭파":"attr9"};
function weakStars(m){
const raw=(typeof MON_WEAK!=="undefined")?MON_WEAK[m.name]:null;
if(!raw)return "";
const seg=raw.split("|");
const chip=t=>{const mm=t.match(/^(.+?)([23])$/);if(!mm)return esc(t);const name=mm[1],stars="★".repeat(+mm[2]);
const icon=WEAK_ICON[name]?'<img src="https://img.gamewith.jp/article_tools/mhoutlanders/gacha/'+WEAK_ICON[name]+'.png" alt="" loading="lazy">':'<span class="weak-name">'+esc(name)+'</span>';
return '<span class="weak-chip" title="'+esc(name)+' '+stars+'" aria-label="'+esc(name)+' 약점 '+stars+'">'+icon+'<span aria-hidden="true">'+stars+'</span></span>'};
const rep=(typeof MON_REP!=="undefined")?MON_REP[m.name]:null;
const repHtml=rep?'<div class="weak-rep">대표 약점 <b>'+esc(rep)+'</b>'+(m.name==="토비카가치"?' <span class="small">(★3 없음 · 불·얼음도 ★2)</span>':m.name==="볼보로스"?' <span class="small">(진흙 부위는 물)</span>':m.name==="쥬라토도스"?' <span class="small">(진흙 시 물)</span>':"")+'</div>':"";
return repHtml+'<div class="weak-stars">'+seg[0].split(" ").map(chip).join("")+'</div>'
+'<div class="weak-stars status">'+seg[1].split(" ").map(chip).join("")+'</div>'
+'<div class="parts">약점 부위: '+esc(seg[2])+'</div>';
}
function hitzOf(m){return (typeof MON_HITZ!=="undefined")?MON_HITZ[m.name]:null}
function hitzLine(m){
 const h=hitzOf(m);
 if(!h)return '<div class="parts">'+(m.kind==="소형"?"소형 몬스터 · 약점 별점 자료 없음":"육질: 확인된 자료 없음")+'</div>';
 return '<div class="parts">칼 '+esc(h.slash)+' · 둔기 '+esc(h.blunt)+' · 탄 '+esc(h.shot)+'</div>';
}
function openMonster(i){
 const m=MONSTERS[i];
 $("monDetail").innerHTML=monImg(m,'big')+'<div class="card-head" style="margin-top:12px">'
  +'<div class="meta"><h2 style="margin:0">'+esc(m.name)+'</h2><span class="chip">'+esc(m.kind)+'</span>'
  +'<button class="btn ghost small-btn" id="monFavBtn">'+(state.favMons.includes(m.name)?"★ 즐겨찾기 해제":"☆ 즐겨찾기 추가")+'</button></div></div>'
  +'<table style="margin-top:14px">'
  +'<tr><td style="color:var(--muted);width:92px">약점 별점</td><td>'+weakStars(m)+'</td></tr>'
  +(hitzOf(m)
   ?'<tr><td style="color:var(--muted)">칼(절단) 약점</td><td>'+esc(hitzOf(m).slash)+'</td></tr>'
   +'<tr><td style="color:var(--muted)">둔기(타격) 약점</td><td>'+esc(hitzOf(m).blunt)+'</td></tr>'
   +'<tr><td style="color:var(--muted)">탄(사격) 약점</td><td>'+esc(hitzOf(m).shot)+'</td></tr>'
   +(hitzOf(m).note?'<tr><td style="color:var(--muted)">육질 메모</td><td>'+esc(hitzOf(m).note)+'</td></tr>':"")
   :'<tr><td style="color:var(--muted)">부위별 육질</td><td>자료 없음</td></tr>')
  +'<tr><td style="color:var(--muted)">파괴 부위</td><td>'+esc(m.parts)+'</td></tr>'
  +'<tr><td style="color:var(--muted)">부위 파괴 소재</td><td>'+esc(m.mats)+'</td></tr></table>'
  +'<p style="margin-top:12px;font-size:14.5px">'+esc(m.note)+'</p>'
  +'<p class="small" style="margin-top:10px">융광종: 약점 부위 파괴 시 융광 폭주 해제</p>';
 const mf=$("monFavBtn");if(mf)mf.onclick=()=>{toggleFavMon(m.name);openMonster(i)};
 $("monSheet").classList.add("on");
 document.body.style.overflow="hidden";
}
function closeMonster(){$("monSheet").classList.remove("on");document.body.style.overflow=""}
$("monClose").onclick=closeMonster;
$("monDim").onclick=closeMonster;
document.addEventListener("keydown",e=>{if(e.key==="Escape")closeMonster()});

const ENDEMIC_MAP8={"별이슬 꿀벌레": 636261, "권갑게": 636271, "작은진주휘파람새": 636276, "햇살머금새": 636277, "잿빛나루새": 636278, "철갑 투구게": 636281, "모래갑옷 뿔도마뱀": 636282, "푸른잎 도마뱀붙이": 636283, "폭신폭신 뜸부기": 636284, "뻣뻣 뜸부기": 636285, "도스헤라클레스": 636286, "황제 메뚜기": 636287, "장사개미": 636288, "오렌지모그이": 636289, "형광 호박 나비": 636292, "구리 비늘 나비": 636293, "수면가스 두꺼비": 636294, "마비가스 두꺼비": 636295, "니트로가스 두꺼비": 636296, "섬광 날개벌레": 636297, "대회복 꿀벌레": 636298, "회복 꿀벌레": 636299, "큰귀 도깨비 박쥐": 636300, "네잎클로버모그이": 636301, "환영거미": 636275, "붉은 수염 청룡새우": 636270, "예언자 왕잠자리": 636291, "고요한 산호새": 636290, "질주 토끼": 636280, "숲 시조새": 636279, "떠돌이구피": 636274, "질긴쇠줄거미": 636273};
let endemicRegion="전체",endemicCond="전체";
const FISH_MAP_URL="https://gamewith.ai/monster-hunter-outlanders/ko/articles/fishing-guide";
function endemicWeatherLimited(x){return /뇌우|먼지바람|모래 폭풍|광무|자광무|강풍|악천후|맑지 않은|맑은 날 외|비 오는/.test(x.time)}
function renderEndemic(q,kind){
 const isFish=kind==="물고기";
 const base=ENDEMIC.filter(x=>isFish?x.kind==="수중 생물":x.kind!=="수중 생물");
 const regions=["전체",...ENDEMIC_REGIONS.map(r=>r.name)];
 $("endemicMap").innerHTML=ENDEMIC_REGIONS.map(r=>{
  const cnt=base.filter(x=>x.habitat.includes(r.name)).length;
  const got=base.filter(x=>x.habitat.includes(r.name)&&state.endemicGot.includes(x.name)).length;
  return '<button class="region-card'+(endemicRegion===r.name?" on":"")+'" data-region="'+esc(r.name)+'"><b>'+esc(r.name)+'</b><span class="chip">'+esc(r.chapter)+'</span><span class="chip hot">'+esc(r.weather)+'</span><span class="small">'+esc(r.areas)+'</span><span class="small">'+esc(r.note)+'</span><span class="small"><b>'+got+' / '+cnt+'종 수집</b></span></button>'}).join("");
 document.querySelectorAll("[data-region]").forEach(b=>b.onclick=()=>{endemicRegion=endemicRegion===b.dataset.region?"전체":b.dataset.region;renderMonsters()});
 const conds=isFish?["전체","인조 미끼","금붕어 경단","황금 경단","아로와나 경단","넣자마자풍뎅이","미수집"]:["전체","날씨 한정","밤","낮·저녁","효과 있음","미수집"];
 $("endemicFilters").innerHTML=regions.map(r=>'<button data-er="'+r+'" class="'+(r===endemicRegion?"on":"")+'">'+r+'</button>').join("")+conds.map(c=>'<button data-ec="'+c+'" class="'+(c===endemicCond?"on":"")+'">'+c+'</button>').join("");
 document.querySelectorAll("[data-er]").forEach(b=>b.onclick=()=>{endemicRegion=b.dataset.er;renderMonsters()});
 document.querySelectorAll("[data-ec]").forEach(b=>b.onclick=()=>{endemicCond=b.dataset.ec;renderMonsters()});
 const list=base.filter(x=>{
  if(endemicRegion!=="전체"&&!x.habitat.includes(endemicRegion))return false;
  if(endemicCond==="날씨 한정"&&!endemicWeatherLimited(x))return false;
  if(endemicCond==="밤"&&!x.time.includes("밤"))return false;
  if(endemicCond==="낮·저녁"&&!(x.time.includes("낮")||x.time.includes("저녁")))return false;
  if(endemicCond==="효과 있음"&&!x.effect)return false;
  if(isFish&&endemicCond!=="전체"&&endemicCond!=="미수집"&&x.bait!==endemicCond)return false;
  if(endemicCond==="미수집"&&state.endemicGot.includes(x.name))return false;
  if(q&&!x.name.includes(q))return false;
  return true});
 $("endemicCount").textContent=(isFish?"물고기":"환경생물")+" "+list.length+"종 · 수집 "+state.endemicGot.filter(n=>base.some(x=>x.name===n)).length+" / "+base.length+"종"+(endemicRegion!=="전체"?" · "+endemicRegion:"")+(endemicCond!=="전체"?" · "+endemicCond:"");
 $("endemicList").innerHTML=list.length?list.map(x=>{
  const got=state.endemicGot.includes(x.name);
  return '<div class="endemic-row'+(got?" got":"")+'">'+(x.img?'<img src="'+x.img+'" alt="" loading="lazy">':'<div class="noimg" aria-hidden="true">🐟</div>')
  +'<div class="endemic-main"><b>'+esc(x.name)+'</b> <span class="chip">'+esc(x.kind)+'</span>'+(endemicWeatherLimited(x)?'<span class="chip hot">날씨 한정</span>':"")
  +'<div class="parts">서식지: '+esc(x.habitat)+'</div><div class="parts">출현 시간·날씨: '+esc(x.time)+(x.kind==="수중 생물"?" (시간·날씨 조건 출처에 없음)":"")+'</div>'
  +(x.effect?'<div class="parts">효과: '+esc(x.effect)+'</div>':"")+(x.bait?'<div class="parts">미끼: '+esc(x.bait)+' · 연금 조사 포인트 '+x.points+'</div>':"")+'</div>'
  +'<div class="endemic-actions">'+(ENDEMIC_MAP8[x.name]?'<button class="map-btn" data-map="'+esc(x.name)+'">종별 핀 지도 보기</button>':(x.kind==="수중 생물"?'<button class="map-btn" data-map="'+esc(x.name)+'">출현 위치·정보</button>':""))
  +'<button class="got-btn'+(got?" on":"")+'" data-got="'+esc(x.name)+'">'+(got?"수집 완료":"수집 체크")+'</button></div></div>'}).join("")
  :'<p class="small">조건에 맞는 '+(isFish?"물고기":"환경생물")+'가 없어요.</p>';
 document.querySelectorAll("[data-map]").forEach(b=>b.onclick=()=>openEndemicMap(b.dataset.map));
 document.querySelectorAll("[data-got]").forEach(b=>b.onclick=()=>{
  const n=b.dataset.got;
  state.endemicGot=state.endemicGot.includes(n)?state.endemicGot.filter(x=>x!==n):[...state.endemicGot,n];
  save();renderMonsters()});
}
function openEndemicMap(name){
 const x=ENDEMIC.find(e=>e.name===name)||{};
 const isFish=x.kind==="수중 생물";
 const pinUrl=isFish?FISH_MAP_URL:(ENDEMIC_MAP8[name]?"https://game8.co/games/Monster-Hunter-Outlanders/archives/"+ENDEMIC_MAP8[name]:null);
 if(!pinUrl)return;
 const mapLabel="종별 핀 지도";
 if(isFish){
  const regs=ENDEMIC_REGIONS.filter(r=>(x.habitat||"").includes(r.name));
  const spotCount={"거목의 벌판":9,"열사 평원":6,"부패의 심연":4};
  $("dcDetail").innerHTML='<div class="dc-head"><p class="sec-title" style="margin:0">'+esc(name)+' 출현 위치·정보</p>'
  +'<p class="small" style="margin:6px 0 0">낚시로 포획'+(x.bait?' · 미끼: '+esc(x.bait):"")+(x.points?' · 연금 조사 포인트 '+x.points:"")+'</p></div>'
  +'<div class="dc-body"><div class="dc-summary">'
  +'<p class="sec-note" style="font-size:15px;color:var(--text)">출현 지역은 아래와 같아요. 낚시터마다 잡히는 물고기가 다르지만, 출처에는 낚시터별 종 구분표가 없어 지역 기준으로 적었어요.</p>'
  +regs.map(r=>'<div class="row-item" style="display:block"><b>'+esc(r.name)+'</b> <span class="chip">'+esc(r.chapter)+'</span>'
    +'<div class="d">세부 지역: '+esc(r.areas)+'</div>'
    +'<div class="d">'+(spotCount[r.name]?'낚시터 '+spotCount[r.name]+'곳 (지역 전체 기준)':'낚시터 수 출처에 없음')+' · 악천후: '+esc(r.weather)+'</div></div>').join("")
  +'<p class="sec-note">시간·날씨 조건 출처 없음</p>'
  +'</div></div>'
  +'<p class="small dc-foot" style="margin:0">출처: GameWith 낚시 가이드 · <a href="'+FISH_MAP_URL+'" target="_blank" rel="noopener">낚시 가이드 원문 열기 ›</a></p>';
  document.querySelectorAll("#dcDetail .dc-imgs img[data-dc-img]").forEach(img=>{const swap=()=>{if(dcIsLogoImg(img))img.outerHTML='<div class="dc-gif-note">움짤은 원문 탭에서 재생돼요</div>'};if(img.complete&&img.naturalWidth)swap();else img.addEventListener("load",swap)});
 $("dcSheet").classList.add("on");document.body.style.overflow="hidden";return;
 }
 // 안드로이드 앱 1.16+: 지도 전용 화면으로 열어 닫으면 보던 목록으로 돌아간다.
 let vc2=0;try{if(window.MhoNative&&typeof MhoNative.getVersionCode==="function")vc2=MhoNative.getVersionCode()|0}catch(e){}
 if(vc2>=17&&typeof MhoNative.openMapOnlyRegions==="function"){MhoNative.openMapOnlyRegions(pinUrl,name,x.habitat||"");return}
 if(window.MhoNative){
  // 구버전 앱: 업데이트 안내 + 외부 링크 폴백
  $("dcDetail").innerHTML='<div class="dc-head"><p class="sec-title" style="margin:0">'+esc(name)+' '+mapLabel+'</p>'
  +'<p class="small" style="margin:6px 0 0">서식지: '+esc(x.habitat||"")+' · 출현 시간·날씨: '+esc(x.time||"")+'</p></div>'
  +'<div class="dc-body"><div class="dc-summary"><p class="sec-note" style="font-size:15px;color:var(--text)">앱을 1.17로 업데이트하면 지도가 지도 화면만 앱 안에서 바로 열리고, 닫으면 보던 목록으로 돌아와요. 여러 지역에 나오는 종은 지도 위 지역 버튼으로 바꿔 볼 수 있어요. 지금은 아래 링크로 열어 주세요.</p></div></div>'
  +'<p class="small dc-foot" style="margin:0"><a href="'+esc(pinUrl)+'" target="_blank" rel="noopener"">'+"Game8 종별 핀 지도 열기"+' ›</a></p>';
  $("dcSheet").classList.add("on");document.body.style.overflow="hidden";return;
 }
 // 웹·아이폰: 끼워넣기가 막혀 있어 새 창으로 연다
 window.open(pinUrl,"_blank","noopener");
}
$("monSearch").addEventListener("input",renderMonsters);
renderMonsters();


let DC_POSTS=[],DC_LEAKS=[];
const DC_PAGE_SIZE=5,dcPage={season:0,guide:0};
const dcSearch={season:"",guide:""};
/* 정보글 검색: 보관 전체(시즌정보·정보공략)에서 제목·요약·카테고리를 찾는다.
   공백으로 나눈 단어는 전부 들어 있어야 한다(AND). 현재 페이지만 찾지 않는다. */
function dcSearchTerms(q){return String(q||"").toLowerCase().split(/\s+/).filter(Boolean)}
function dcMatchesSearch(x,q){
 const terms=dcSearchTerms(q);if(!terms.length)return true;
 const hay=[x.title,x.summary,x.category].join(" ").toLowerCase();
 return terms.every(t=>hay.includes(t));
}
function dcFilterSearch(list,key){return list.filter(x=>dcMatchesSearch(x,dcSearch[key]))}
function dcPending(x){return !x.summary||x.summary.includes("요약은 다음")}
/* 시즌정보: 데이터 마이닝·유출·신캐·미래시 + 시즌 패치노트/신캐 예상처럼 시즌 소식 성격인 글 */
function dcIsSeason(x){return !!(x.unofficial||x.spoiler||/패치노트|데이터 ?마이닝|유출|신캐|미래시|시즌 ?\d.*(안내|소개|pv)/i.test(x.title||""))}
function dcLists(){
 const season=[...DC_LEAKS],guide=[];
 DC_POSTS.forEach(x=>{(dcIsSeason(x)?season:guide).push(x)});
 const byNew=(a,b)=>String(b.date).localeCompare(String(a.date))||((+b.no||0)-(+a.no||0));
 season.sort(byNew);guide.sort(byNew);
 return {season,guide};
}

function dcLinkBtns(x){
 if(!x||!x.url)return "";
 return '<div class="dc-link-btns"><button type="button" class="dc-link-btn" data-dccopy="'+esc(x.url)+'" aria-label="디시 원문 링크 복사">링크 복사</button>'
  +'<a class="dc-link-btn dc-open-btn" href="'+esc(x.url)+'" target="_blank" rel="noopener" aria-label="디시에서 원문 열기">디시에서 열기 ›</a></div>';
}
function dcCopyFallback(url){
 const ta=document.createElement("textarea");ta.value=url;ta.setAttribute("readonly","");
 ta.style.position="fixed";ta.style.top="0";ta.style.opacity="0";document.body.appendChild(ta);
 ta.focus();ta.select();try{ta.setSelectionRange(0,url.length)}catch(e){}
 let ok=false;try{ok=document.execCommand("copy")}catch(e){}
 ta.remove();return ok;
}
document.addEventListener("click",e=>{
 const b=e.target.closest?e.target.closest("[data-dccopy]"):null;if(!b)return;
 e.preventDefault();e.stopPropagation();
 const url=b.getAttribute("data-dccopy"),orig=b.textContent;
 const done=ok=>{b.textContent=ok?"복사됨 ✓":"복사 실패 — 길게 눌러 복사";b.classList.add("copied");
  setTimeout(()=>{b.textContent=orig;b.classList.remove("copied")},1800)};
 if(navigator.clipboard&&navigator.clipboard.writeText){
  navigator.clipboard.writeText(url).then(()=>done(true)).catch(()=>done(dcCopyFallback(url)));
 }else done(dcCopyFallback(url));
});
document.addEventListener("click",e=>{
 const a=e.target.closest?e.target.closest(".dc-open-btn"):null;
 if(a)e.stopPropagation();
},true);
function renderDcList(elId,list,attr,emptyText){
 const el=$(elId);if(!el)return;
 el.innerHTML=list.length?list.map((x,i)=>'<div class="row-item" role="button" tabindex="0" data-kind="'+(x.unofficial?"unofficial":"official")+'" '+attr+'="'+i+'" style="cursor:pointer"><div style="flex:1"><span class="chip hot">추천 '+esc(x.recommend)+'</span><span class="chip">'+esc(x.category)+'</span><span class="chip">'+esc(x.date)+'</span>'+(x.unofficial?'<span class="chip">비공식</span>':'')+(x.spoiler?'<span class="chip hot">스포일러 주의</span>':'')+'<b>'+esc(x.title)+'</b><div class="d">'+esc(dcPending(x)?"요약 준비 중 — 눌러서 확인":x.summary)+'</div>'+dcLinkBtns(x)+'</div><div aria-hidden="true" style="align-self:center;color:var(--muted)">›</div></div>').join(""):'<div class="row-item"><div class="d">'+esc(emptyText||"아직 수집된 글이 없어요.")+'</div></div>';
 el.querySelectorAll("["+attr+"]").forEach(node=>{const open=()=>openDc(list,+node.getAttribute(attr));node.addEventListener("click",e=>{if(e.target.closest(".dc-link-btns"))return;open()});node.addEventListener("keydown",e=>{if(e.key==="Enter"&&!e.target.closest(".dc-link-btns"))open()})});
}
function renderDcPager(pagerId,key,total){
 const el=$(pagerId);if(!el)return;
 const pages=Math.max(1,Math.ceil(total/DC_PAGE_SIZE));
 dcPage[key]=Math.min(Math.max(0,dcPage[key]),pages-1);
 /* 글이 쌓여 페이지가 많아져도 버튼이 넘치지 않게 현재 페이지 주변만 보여준다 */
 const cur=dcPage[key],show=new Set([0,pages-1,cur-2,cur-1,cur,cur+1,cur+2].filter(p=>p>=0&&p<pages));
 let nums="",prevP=-2;
 [...show].sort((a,b)=>a-b).forEach(p=>{
  if(p-prevP>1)nums+='<span class="dc-page-gap" aria-hidden="true">…</span>';
  nums+='<button type="button" class="dc-page-num'+(p===cur?" on":"")+'" data-dcpage="'+p+'"'+(p===cur?' aria-current="page"':"")+'>'+(p+1)+'</button>';
  prevP=p;
 });
 el.innerHTML='<button type="button" data-dcpage="prev"'+(dcPage[key]<=0?" disabled":"")+'>‹ 이전</button>'
  +nums
  +'<button type="button" data-dcpage="next"'+(dcPage[key]>=pages-1?" disabled":"")+'>다음 ›</button>';
 el.querySelectorAll("[data-dcpage]").forEach(btn=>btn.onclick=()=>{
  dcPage[key]=btn.dataset.dcpage==="next"?dcPage[key]+1:btn.dataset.dcpage==="prev"?dcPage[key]-1:+btn.dataset.dcpage;
  renderDcListsOnly();
  const seg=document.querySelector('.seg[data-seg="dc"]');
  if(seg)seg.scrollIntoView({behavior:"smooth",block:"start"});
 });
}

/* 신규 정보 카드뉴스: 원문을 하나씩 읽지 않아도 핵심 요약만 휙휙 넘겨 본다 */
const CARD_SEEN_KEY="mho-cardnews-seen-v1",CARD_ALERT_KEY="mho-cardnews-alert-at";
let cardNewsItems=[],cardNewsIndex=0;
function cardText(v,max){const t=String(v||"").replace(/\s+/g," ").trim();return t.length>max?t.slice(0,max-1).trim()+"…":t}
function cardBodyText(x){
 const blocks=Array.isArray(x.body)?x.body:[];
 const lines=[];
 blocks.forEach(b=>{
  if(!b||typeof b.t!=="string")return;
  b.t.split(/\n+/).forEach(line=>{
   const t=line.replace(/\s+/g," ").trim();
   if(t.length<4)return;
   if(/style=|data-tracking|<script|function\(|dcinside|https?:\/\//.test(t))return;
   lines.push(t);
  });
 });
 return lines.join(" ").trim();
}
function cardCore(x){
 const raw=String(x.summary||x.detail||"").replace(/\s+/g," ").trim();
 const placeholder=/제목만 확인|본문 차단|원문 확인이 필요|요약은 다음/.test(raw);
 /* 카드뉴스는 원문 안 보고 읽는 화면이다. 본문이 수집됐으면 본문 핵심을
    바로 보여주고, "본문 차단·원문 확인 필요" 같은 안내 문구는 카드에
    남기지 않는다. 본문이 아직 없으면 제목에서 읽히는 주장만 짧게 쓴다. */
 if(placeholder){
  const body=cardBodyText(x);
  if(body.length>=20&&!raw.startsWith(body.slice(0,20)))
   return {text:cardText(body,190),titleOnly:false};
 }
 let t=raw.replace(/\s*\([^)]*(제목만 확인|본문 확인|미확인)[^)]*\)\s*$/,"");
 let sents=t.split(/(?<=[.。])\s+/).map(v=>v.trim()).filter(Boolean)
  .filter(v=>!/본문.*(차단|확인하지 못|이미지 위주|텍스트가 추출)|제목만 확인|원문.*확인|참고만 하세요|공식 확인 전 제보로/.test(v))
  .map(v=>v.replace(/\s*미확인이라\.?$/,".").replace(/\s*미확인으로 둬요\.?$/,"."));
 if(!sents.length)sents=[t.split(/(?<=[.。])\s+/)[0]||t];
 return {text:cardText(sents.slice(0,2).join(" "),190),titleOnly:false};
}
/* 디시 그림 주소 토큰은 시간이 지나면 낡아 로고(550x350 logo.gif)로만 뜬다.
   2026-12-31 직접 확인: 저장된 로드 서브 주소는 로고, 원문 페이지에서
   새로 뽑은 주소는 출처 없이도 움짤 파일이 바로 받아와졌다. 볼가노스·
   시즌 수련 그림은 움짤이 아니라 jpg였고 낡은 토큰 때문에 움짤로 오인됐다.
   그래서 로고가 뜨면 앱 1.38이 원문 페이지를 몰래 열어 새 그림 주소를
   뽑아 주고, 웹은 그 주소로 바꿔 카드 안에서 움짤만 재생한다.
   2026-12-31 03:00 폰 확인: 움짤 자리에 사진(jpg)만 떴다. 추출 목록의
   순서·개수가 저장 목록과 어긋나면 인덱스만으로는 jpg가 움짤 자리에
   들어간다. 그래서 앱 1.39는 후보 파일 앞부분을 직접 확인해 실제
   형식(gif/jpg/mp4)을 같이 넘기고, 웹은 움짤 자리에는 gif/mp4로
   확인된 파일만 넣는다. jpg가 움짤 자리에 들어가는 일은 없다. */
function dcIsLogoImg(img){return !!img&&img.naturalWidth===550&&img.naturalHeight===350}
function dcNativeCode(){try{return window.MhoNative&&typeof MhoNative.getVersionCode==="function"?MhoNative.getVersionCode()|0:0}catch(e){return 0}}
function dcNativeGifOk(){try{return !!(dcNativeCode()>=40&&typeof MhoNative.resolveDcImages==="function")}catch(e){return false}}
/* 동영상·댓글 추출은 앱 1.48부터 본문(write_div)+플레이어 래퍼 안에서만
   빠르게 뽑고, 디시 자체 동영상(movie_view 플레이어 링크)은 플레이어
   페이지를 열어 실제 viewmovie 주소를 뽑는다. 1.45 이하는 본문에 mp4
   주소가 직접 없는 자체 동영상을 통째로 놓쳐 44915 카드에 댓글만 붙고
   동영상이 안 붙었다. 사진 없는 카드 추출은 1.48부터만 요청하고 옛 앱이
   보낸 결과는 버린다. 움짤 주소 새로고침(사진 있는 글)은 기존 경로 그대로. */
function dcNativeMediaOk(){try{return !!(dcNativeCode()>=49&&typeof MhoNative.resolveDcImages==="function")}catch(e){return false}}
const dcFreshCache={},dcFreshPending={},dcFreshFailed={},dcCommentsCache={},dcFreshExpected={},dcFreshDiag={},dcFreshAbsent={};
/* 뽑은 결과·실패 시각을 localStorage에 남긴다. 예전엔 메모리뿐이라 앱을
   껐다 켜면 카드마다 원문을 다시 열어 오래 걸렸고, 실패한 카드는 캐시도
   안 돼 전체 코스를 반복했다. 성공은 6시간, 실패는 3분 기억한다
   (다시 가져오기 버튼은 강제 재시도라 실패 기억을 무시한다). */
const DC_FRESH_STORE="mho-dc-fresh-v5";
function dcFreshSave(){
 try{
  const now=Date.now(),out={m:{},c:{},f:{},a:{}};
  Object.keys(dcFreshCache).slice(-40).forEach(k=>{if(dcFreshCache[k].length)out.m[k]={t:now,v:dcFreshCache[k]}});
  Object.keys(dcCommentsCache).slice(-40).forEach(k=>{out.c[k]={t:now,v:dcCommentsCache[k]}});
  Object.keys(dcFreshFailed).slice(-40).forEach(k=>{out.f[k]=dcFreshFailed[k]});
  Object.keys(dcFreshAbsent).slice(-40).forEach(k=>{out.a[k]=dcFreshAbsent[k]});
  localStorage.setItem(DC_FRESH_STORE,JSON.stringify(out));
 }catch(e){}
}
(function dcFreshLoad(){
 try{
  const raw=JSON.parse(localStorage.getItem(DC_FRESH_STORE)||"null");if(!raw)return;
  const now=Date.now();
  Object.entries(raw.m||{}).forEach(([k,e])=>{if(e&&now-e.t<6*3600*1000&&Array.isArray(e.v)&&e.v.length)dcFreshCache[k]=e.v});
  Object.entries(raw.c||{}).forEach(([k,e])=>{if(e&&now-e.t<6*3600*1000&&Array.isArray(e.v)&&e.v.length)dcCommentsCache[k]=e.v});
  Object.entries(raw.f||{}).forEach(([k,t])=>{if(now-t<3*60*1000)dcFreshFailed[k]=t});
  Object.entries(raw.a||{}).forEach(([k,t])=>{if(now-t<6*3600*1000)dcFreshAbsent[k]=t});
 }catch(e){}
})();
function dcPostNo(x){return String((x&&x.raw&&x.raw.no)||(x&&x.no)||"")}
/* 없음과 못 가져옴을 가른다. 본문영역을 실제로 읽었고(>=1) 플레이어링크와
   실제주소가 둘 다 0이며 뽑힌 미디어도 없으면 그 글엔 동영상·사진이 없는
   것이다. 이때는 빈 박스·확인 단계 문구 없이 요약+댓글만 남긴다.
   플레이어링크가 있는데 실제주소가 0이면 있는 동영상을 못 뽑은 것이라
   다시 가져오기 자리를 남긴다. 광고·추천 영역은 추출 범위 밖이라 세지 않는다. */
function dcDiagAbsent(diag){
 const s=String(diag||"");
 const roots=[...s.matchAll(/본문영역\s*(\d+)/g)].map(m=>+m[1]);
 const links=[...s.matchAll(/플레이어링크\s*(\d+)/g)].map(m=>+m[1]);
 const addrs=[...s.matchAll(/실제주소\s*(\d+)/g)].map(m=>+m[1]);
 return roots.some(n=>n>=1)&&links.length>0&&links.every(n=>n===0)&&addrs.every(n=>n===0);
}
function dcRequestFresh(x,force,needMedia,priority){
 const no=dcPostNo(x);if(!no||!dcNativeGifOk())return;
 if(needMedia&&!dcNativeMediaOk())return;
 if(dcFreshCache[no]&&dcFreshCache[no].length){
  /* 재렌더 뒤에도 추출 결과를 다시 붙인다. 예전엔 캐시가 있으면 요청을
     건너뛰어, news.json 도착 뒤 다시 그린 카드에서 동영상·댓글이 사라졌다. */
  dcApplyFresh(no,dcFreshCache[no]);
  if(dcCommentsCache[no])window.__mhoDcComments(no,dcCommentsCache[no]);
  return;
 }
 if(dcFreshPending[no])return;
 if(!force&&dcFreshFailed[no]&&Date.now()-dcFreshFailed[no]<3*60*1000)return;
 delete dcFreshFailed[no];
 dcFreshPending[no]=Date.now();
 const expected=(x.images||[]).length;dcFreshExpected[no]=expected;
 try{
  /* need 값: 0=움짤만, 1=동영상·댓글(다음 카드), 2=동영상·댓글(지금 카드).
     앱 큐가 지금 카드를 먼저 처리하게 우선순위를 같이 넘긴다. */
  const need=needMedia?(priority?2:1):0;
  if(MhoNative.resolveDcImages.length>=3||dcNativeCode()>=42)MhoNative.resolveDcImages(no,expected,need);
  else MhoNative.resolveDcImages(no,expected);
 }catch(e){delete dcFreshPending[no];dcFreshFailed[no]=Date.now();dcFreshSave();dcApplyFresh(no,[])}
 setTimeout(()=>{if(dcFreshPending[no]&&!(dcFreshCache[no]&&dcFreshCache[no].length)){delete dcFreshPending[no];dcFreshFailed[no]=Date.now();dcFreshSave();dcApplyFresh(no,[])}},22000);
}
function dcFreshEntry(x,idx,ord){
 const list=dcFreshCache[dcPostNo(x)];
 if(!list||!list.length)return null;
 const gifs=list.filter(e=>e.t==="gif"||e.t==="mp4"||e.t==="youtube");
 const at=list[idx]||null;
 /* 움짤 자리(ord>=0)에는 gif/mp4로 확인된 파일만. 인덱스 자리가
    jpg면 추출 순서가 어긋난 것이므로 gif 목록에서 ord번째를 쓴다. */
 if(ord!=null&&ord>=0){
  if(at&&(at.t==="gif"||at.t==="mp4"||at.t==="youtube"))return at;
  if(gifs[ord])return gifs[ord];
  if(at&&!at.t&&list.length>idx)return at;
  return null;
 }
 return at||(list.length===1?list[0]:null);
}
/* 사진 없는 카드의 대표 미디어: 본문 동영상이 있으면 동영상 먼저,
   없으면 본문 첫 미디어. 예전엔 자리표시자가 움짤 순번(ord=0)으로
   강제돼 본문 사진보다 뒤에 있던 엉뚱한 영상을 먼저 집었다. */
function dcCardFreshEntry(x){
 const list=dcFreshCache[dcPostNo(x)];
 if(!list||!list.length)return null;
 return list.find(e=>e.t==="mp4"||e.t==="youtube")||list[0];
}
function dcGifOrd(x,idx){
 const g=(x.gifImages||x.gif_images||[]);
 const u=(x.images||[])[idx];
 const n=g.indexOf(u);
 return n>=0?n:-1;
}
function dcFreshMediaHtml(entry,cls,extra,lazy){
 const srcAttr=lazy?'data-src="':'src="';
 if(entry.t==="youtube")return '<iframe class="nc-video" '+srcAttr+esc(entry.u)+'" title="원문 동영상" loading="lazy" allow="accelerometer; autoplay; encrypted-media; picture-in-picture" allowfullscreen referrerpolicy="strict-origin-when-cross-origin" '+extra+'></iframe>';
 if(entry.t==="mp4")return '<video class="'+cls+'" '+srcAttr+esc(entry.u)+'" autoplay muted loop playsinline controls preload="auto" referrerpolicy="no-referrer" '+extra+'></video>';
 return '<img class="'+cls+'" '+srcAttr+esc(entry.u)+'" alt="원문 움짤" loading="eager" referrerpolicy="no-referrer" '+extra+'>';
}
function dcApplyFresh(no,list){
 document.querySelectorAll('[data-dc-gif-post="'+no+'"]').forEach(el=>{
  const idx=+el.dataset.dcGifIdx||0;
  const ord=el.dataset.dcGifOrd!=null?+el.dataset.dcGifOrd:-1;
  const entry=el.dataset.dcOptional!=null?dcCardFreshEntry({no}):dcFreshEntry({no},idx,ord>=0?ord:null);
  if(entry){
   const cls=el.className.replace("nc-gif-note","nc-main-img").replace("dc-gif-note","").trim()||"nc-main-img";
   const holder=document.createElement("div");
   holder.innerHTML=dcFreshMediaHtml(entry,cls,'data-dc-gif-post="'+esc(no)+'" data-dc-gif-idx="'+idx+'" data-dc-fresh="1"'
     +(el.dataset.cardImage!=null?' data-card-image="'+el.dataset.cardImage+'"':"")
     +(el.dataset.cardImgIdx!=null?' data-card-img-idx="'+el.dataset.cardImgIdx+'"':""));
   const media=holder.firstChild;
   if(media.tagName==="IMG")media.addEventListener("load",()=>{if(dcIsLogoImg(media))media.outerHTML=dcGifNoteHtml()});
   if(media.tagName==="VIDEO")media.addEventListener("error",()=>{dcFreshDiag[no]="확인 단계: 실제 주소는 뽑았는데 재생 실패";delete dcFreshCache[no];dcFreshFailed[no]=Date.now();dcFreshSave();dcApplyFresh(no,[])},{once:true});
   el.replaceWith(media);
  }else if(el.dataset.dcOptional!=null){
   if(dcFreshAbsent[no]){
    /* 본문에 동영상·사진이 없는 글은 미디어 박스 자체를 뺀다. */
    const wrap=el.closest(".nc-images");(wrap||el).remove();return;
   }
   /* 있는 동영상을 못 뽑은 경우만 다시 가져오기 자리를 남긴다. */
   el.style.display="";
   el.innerHTML='동영상·댓글을 아직 못 가져왔어요<span>눌러서 다시 가져오기</span>'+(dcFreshDiag[no]?'<span>'+esc(dcFreshDiag[no])+'</span>':'');
   el.dataset.dcRetry="1";
   el.onclick=e=>{e.stopPropagation();delete dcFreshFailed[no];delete dcFreshAbsent[no];el.style.display="none";el.innerHTML='동영상·사진 확인 중<span>원문에서 바로 가져오고 있어요</span>';delete el.dataset.dcRetry;dcRequestFresh({raw:{no},images:[]},true,true,true)};
  }else if(el.tagName!=="IMG"&&el.tagName!=="VIDEO"){
   el.outerHTML=dcGifNoteHtml();
  }
 });
}
window.__mhoDcComments=function(no,list){
 no=String(no||"");
 const items=(Array.isArray(list)?list:[]).map(t=>typeof t==="string"?{t}:t).filter(c=>c&&String(c.t||"").trim().length>=2).slice(0,3);
 if(!items.length)return;
 dcCommentsCache[no]=items;dcFreshSave();
 document.querySelectorAll('[data-dc-comments-post="'+no+'"]').forEach(el=>{
  el.innerHTML=cardCommentsHtml(items);el.hidden=false;
 });
};
function cardCommentsHtml(comments){
 const items=(Array.isArray(comments)?comments:[]).filter(c=>c&&String(c.t||"").trim().length>=2).slice(0,3);
 if(!items.length)return "";
 return '<p class="nc-comments-title">댓글 답변</p><ul class="nc-comments">'
  +items.map(c=>'<li>'+esc(cardText(c.t,160))+(+c.rec>0?' <span class="nc-comment-rec">추천 '+esc(c.rec)+'</span>':'')+'</li>').join("")+'</ul>';
}
window.__mhoDcImages=function(no,urls,diag){if(diag)dcFreshDiag[String(no||"")]=String(diag);
 no=String(no||"");
 let list=(Array.isArray(urls)?urls:[]).map(e=>typeof e==="string"?{u:e,t:""}:{u:String((e&&e.u)||""),t:String((e&&e.t)||"")}).filter(e=>(dcImgOk(e.u)||/^https:\/\/[a-z0-9.-]*dcinside\.(co\.kr|com)\/[^"]*\.(mp4|webm)(\?|$)/i.test(e.u)||/^https:\/\/www\.youtube-nocookie\.com\/embed\//.test(e.u)||/^https:\/\/www\.youtube\.com\/embed\//.test(e.u))&&e.t!=="logo"&&!(e.u.includes("viewmovie.php")&&e.u.includes("type=jpg")));
 /* 옛 앱(1.46 이하)이 사진 없는 글에서 뽑은 결과는 자체 동영상을
    놓쳤거나 본문 밖 미디어가 섞였을 수 있어 통째로 버린다. */
 if(dcNativeCode()<49&&dcFreshExpected[no]===0)list=[];
 /* 앱 1.43은 동영상을 찾으면 댓글을 기다리지 않고 먼저 보내고, 끝나면
    전체 결과를 다시 보낸다. 먼저 온 결과를 바로 붙이고, 뒤에 빈 결과가
    와도 이미 붙은 동영상을 지우지 않는다. */
 if(list.length){dcFreshCache[no]=list;delete dcFreshFailed[no];delete dcFreshAbsent[no];dcFreshSave()}
 else if(dcFreshCache[no]&&dcFreshCache[no].length){list=dcFreshCache[no]}
 else if(dcFreshExpected[no]===0&&dcDiagAbsent(diag)){delete dcFreshPending[no];delete dcFreshFailed[no];dcFreshAbsent[no]=Date.now();dcFreshSave()}
 else{delete dcFreshPending[no];dcFreshFailed[no]=Date.now();dcFreshSave()}
 dcApplyFresh(no,list);
 if(dcCommentsCache[no])window.__mhoDcComments(no,dcCommentsCache[no]);
};
function dcGifNoteHtml(){let cur="";try{if(window.MhoNative&&typeof MhoNative.getVersion==="function")cur=MhoNative.getVersion()}catch(e){}if(dcNativeGifOk())return '<div class="nc-gif-note">움짤을 못 받아왔어요<span>앱 '+(cur||"1.39")+' 최신인데도 새 그림 주소를 못 뽑았어요. 원문·사진에서 봐주세요</span></div>';return '<div class="nc-gif-note">움짤만 바로 재생돼요<span>앱 1.39로 업데이트하면 카드 안에서 움짤만 재생돼요'+(cur?' (지금 앱 '+cur+')':'')+'</span></div>'}
function dcGifPlaceholderHtml(x,idx,cls){
 const no=dcPostNo(x);
 return '<div class="'+(cls||"nc-gif-note")+'" data-dc-gif-post="'+esc(no)+'" data-dc-gif-idx="'+idx+'" data-dc-gif-ord="'+dcGifOrd(x,idx)+'">움짤 불러오는 중<span>새 그림 주소를 뽑고 있어요</span></div>';
}
function cardMainHtml(x,i,idx){
 const u=x.images[idx];
 const ord=dcGifOrd(x,idx);
 const fresh=dcFreshEntry(x,idx,ord>=0?ord:null);
 if(fresh&&(ord<0||fresh.t==="gif"||fresh.t==="mp4"||!fresh.t))return dcFreshMediaHtml(fresh,"nc-main-img",'data-card-image="'+i+'" data-card-img-idx="'+idx+'" data-dc-gif-post="'+esc(dcPostNo(x))+'" data-dc-gif-idx="'+idx+'" data-dc-fresh="1"');
 if((x.gifImages||[]).includes(u)&&dcNativeGifOk()){if(dcFreshCache[dcPostNo(x)])return dcGifNoteHtml();dcRequestFresh(x);return dcGifPlaceholderHtml(x,idx,"nc-gif-note")}
 return '<img class="nc-main-img" '+(i<1?'src="':'data-src="')+esc(u)+'" alt="원문 스크린샷" loading="lazy" decoding="async" referrerpolicy="no-referrer" data-card-image="'+i+'" data-card-img-idx="'+idx+'" onerror="this.closest(\'.nc-images\').style.display=\'none\'">';
}
function bindCardMain(card,x,i){
 const wrap=card.querySelector(".nc-main-wrap");if(!wrap)return;
 const retry=wrap.querySelector("[data-dc-retry]");
 if(retry)retry.onclick=e=>{e.stopPropagation();delete dcFreshFailed[dcPostNo(x)];delete dcFreshAbsent[dcPostNo(x)];retry.style.display="none";retry.innerHTML='동영상·사진 확인 중<span>원문에서 바로 가져오고 있어요</span>';delete retry.dataset.dcRetry;dcRequestFresh(x,true,true,true)};
 if(wrap.querySelector("video,iframe"))return; /* 동영상 조작이 원문 열기로 새지 않게 */
 wrap.onclick=()=>{markCardSeen(x.id,false);openDc([x.raw],0)};
 const img=wrap.querySelector("img.nc-main-img");
 if(img){
  img.onclick=()=>{markCardSeen(x.id,false);openDc([x.raw],0)};
  const swap=()=>{if(dcIsLogoImg(img)&&!img.dataset.dcFresh){if(!x.gifImages)x.gifImages=[];const gi=+img.dataset.cardImgIdx||0;const u=x.images[gi];if(!x.gifImages.includes(u))x.gifImages.push(u);if(dcNativeGifOk()){wrap.innerHTML=dcGifPlaceholderHtml(x,gi,"nc-gif-note");dcRequestFresh(x)}else wrap.innerHTML=dcGifNoteHtml();markGifThumbs(card,x,i)}};
  if(img.complete&&img.naturalWidth)swap();else img.addEventListener("load",swap);
 }
}
function markGifThumbs(card,x,i){
 card.querySelectorAll("[data-card-thumb]").forEach(t=>{
  const ni=+t.dataset.cardThumb.split(":")[1];
  if((x.gifImages||[]).includes(x.images[ni])&&t.tagName==="IMG"){
   const b=document.createElement("button");b.type="button";b.className="nc-thumb-gif";b.textContent="움짤 "+(ni+1);b.dataset.cardThumb=i+":"+ni;t.replaceWith(b);bindCardThumbs(card,x,i);
  }
 });
}
function bindCardThumbs(card,x,i){
 card.querySelectorAll("[data-card-thumb]").forEach(t=>{
  t.onclick=()=>{
   const ni=+t.dataset.cardThumb.split(":")[1];
   const wrap=card.querySelector(".nc-main-wrap");
   if(wrap){wrap.innerHTML=cardMainHtml(x,0,ni);bindCardMain(card,x,i)}
  };
  if(t.tagName==="IMG"){
   const swap=()=>{if(dcIsLogoImg(t)){const ni=+t.dataset.cardThumb.split(":")[1];if(!x.gifImages)x.gifImages=[];if(!x.gifImages.includes(x.images[ni]))x.gifImages.push(x.images[ni]);markGifThumbs(card,x,i)}};
   if(t.complete&&t.naturalWidth)swap();else t.addEventListener("load",swap);
  }
 });
}
function cardVideoHtml(x,i){
 const v=(x.videos||[])[0];if(!v)return "";
 if(v.t==="youtube")return '<div class="nc-images"><div class="nc-main-wrap"><iframe class="nc-video" '+(i<1?'src="':'data-src="')+esc(v.u)+'" title="원문 동영상" loading="lazy" allow="accelerometer; autoplay; encrypted-media; picture-in-picture" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe></div></div>';
 return '<div class="nc-images"><div class="nc-main-wrap"><video class="nc-main-img nc-video-el" '+(i<1?'src="':'data-src="')+esc(v.u)+'" autoplay muted loop playsinline controls preload="metadata" referrerpolicy="no-referrer"></video></div></div>';
}
function cardNeedsNative(x,i){
 /* 수집기가 아직 동영상·댓글을 못 채운 최신 카드만 앱이 원문을 열어
    뽑는다(전부 열면 무겁다). 기록·질문성 글 우선. */
 if(!x.raw||!dcNativeMediaOk())return false;
 const noMedia=!(x.images&&x.images.length)&&!(x.videos&&x.videos.length)&&!(dcFreshCache[dcPostNo(x)]&&dcFreshCache[dcPostNo(x)].length);
 const noComments=!(x.comments&&x.comments.length)&&!(dcCommentsCache[dcPostNo(x)]&&dcCommentsCache[dcPostNo(x)].length);
 if(!noMedia&&!noComments)return false;
 /* 미디어 없음이 확인된 글은 댓글까지 있으면 원문을 다시 열지 않는다. */
 if(dcFreshAbsent[dcPostNo(x)]&&!noComments)return false;
 const hint=String(x.raw.category||"")+" "+String(x.title||"");
 return /기록|영상|움짤|클립|질문|있냐|추천|어떻게|뭐|왜/.test(hint)||noMedia;
}
function buildCardNews(){
 const byNo=new Map();
 [...DC_POSTS,...DC_LEAKS].forEach(x=>{const id="dc:"+(x.no||x.url||x.title);if(!byNo.has(id))byNo.set(id,x)});
 /* 최신 글은 사진이 아직 안 붙었어도 카드로 먼저 보여준다. 예전엔 사진 있는
    글만 올려서, 제목만 확인한 새 글이 몰린 날엔 카드 첫 장이 며칠 전 글로
    멈춰 업데이트가 없는 것처럼 보였다.
    구성: 최신 8건(사진 유무 무관) + 사진 있는 최신 글 4건 = 디시 카드 12장.
    사진 없는 글은 최신 8건 안에 든 것만 카드가 되므로 오래된 글 카드로
    도배되지 않고, 사진 카드는 항상 4장 자리를 지킨다. 사진이 나중에
    수집되면 같은 id(dc:글번호) 카드에 사진이 붙는다. */
 const dcSorted=[...byNo.values()]
  .sort((a,b)=>String(b.date||"").localeCompare(String(a.date||""))||((+b.no||0)-(+a.no||0)));
 const dcHasImg=x=>(Array.isArray(x.images)?x.images:[]).some(dcImgOk)||(Array.isArray(x.videos)&&x.videos.length>0);
 const dcPicked=[],dcPickedIds=new Set();
 const dcPick=x=>{const id="dc:"+(x.no||x.url||x.title);if(dcPickedIds.has(id)||dcPicked.length>=12)return;dcPickedIds.add(id);dcPicked.push(x)};
 dcSorted.slice(0,8).forEach(dcPick);
 dcSorted.filter(dcHasImg).forEach(x=>{if(dcPicked.length<12)dcPick(x)});
 dcSorted.forEach(x=>{if(dcPicked.length<12)dcPick(x)});
 dcPicked.sort((a,b)=>String(b.date||"").localeCompare(String(a.date||""))||((+b.no||0)-(+a.no||0)));
 const posts=dcPicked
  .map(x=>({id:"dc:"+(x.no||x.url),kind:x.unofficial?"데이터마이닝":(dcIsSeason(x)?"시즌정보":"정보공략"),title:x.title,date:x.date||"",summary:dcPending(x)?"요약 준비 중":cardCore(x).text,titleOnly:cardCore(x).titleOnly,points:[],source:String(x.source||("디시인사이드 몬헌아웃랜더스 갤러리 · "+(x.date||"")+(x.unofficial?" · 비공식":""))).replace(/\s*\([^)]*(제목만 확인|미확인)[^)]*\)/g,""),url:x.url,raw:x,images:(Array.isArray(x.images)?x.images:[]).filter(dcImgOk).slice(0,8),videos:(Array.isArray(x.videos)?x.videos:[]).filter(v=>v&&/^https:\/\//.test(v.u||"")).slice(0,4),comments:((Array.isArray(x.comments)&&x.comments.length)?x.comments:(dcCommentsCache[String(x.no||"")]||[])).slice(0,5),gifImages:(Array.isArray(x.gif_images)?x.gif_images:[]).filter(dcImgOk),unverified:!!x.unofficial}));
 const now=Date.now();
 const events=(NEWS_EVENTS||[]).filter(e=>e&&e.title&&(!e.ends||new Date(e.ends)>now)).sort((a,b)=>new Date(b.starts||0)-new Date(a.starts||0)).slice(0,3)
  .map(e=>({id:"event:"+e.title,kind:e.kind||"이벤트·공지",title:e.title,summary:cardText(e.detail||e.reward||"진행 중인 이벤트예요.",150),points:[e.reward?"보상: "+e.reward:"",e.ends?"종료: "+fmtDate(e.ends):""].filter(Boolean),source:"공식·공개 출처 정리"+(e.srcLang?" · "+e.srcLang:""),url:e.src||"",event:e}));
 const coupons=(typeof COUPONS!=="undefined"?COUPONS:[]).filter(c=>c[2]!=="invalid").slice(0,2)
  .map(c=>({id:"coupon:"+c[0],kind:"쿠폰",title:c[0],summary:cardText(c[1],150),points:["이벤트 센터 → 코드 교환에서 입력","보상·한국 서버 적용은 카드 문구를 확인"],source:"쿠폰 목록 · 미확인 표기는 직접 확인 필요",url:"",coupon:c[0],unverified:/미확인/.test(c[1])}));
 /* 상한: 디시 12 + 이벤트 3 + 쿠폰 2 = 최대 17장. 새 글이 들어오면 오래된 카드부터 밀려난다. */
 return [...posts,...events,...coupons];
}
function cardSeenIds(){try{const v=JSON.parse(localStorage.getItem(CARD_SEEN_KEY)||"null");return Array.isArray(v)?v:null}catch(e){return null}}
/* 배지 조건: 아직 안 본 새 카드 수. 카드를 화면에서 실제로 보면(탭 진입·넘기기) 그 카드만 읽음 처리돼
   배지가 하나씩 줄고, 다 보면 사라진다. 예전엔 공유·원문 버튼을 눌러야만 사라졌다. */
function cardNewsVisible(){const p=$("sub-dc-cards");return curTab==="dc"&&!!p&&p.classList.contains("on")&&document.visibilityState!=="hidden"}
function updateCardBadge(){
 const seen=new Set(cardSeenIds()||[]),unseen=cardNewsItems.filter(x=>!seen.has(x.id));
 const badge=$("cardNewsBadge");if(badge){badge.hidden=!unseen.length;badge.textContent=unseen.length>9?"9+":String(unseen.length)}
 const count=$("cardNewsCount");if(count&&cardNewsItems.length)count.textContent=(cardNewsIndex+1)+" / "+cardNewsItems.length+(unseen.length?" · 새 카드 "+unseen.length+"개":"");
}
function markVisibleCardSeen(){
 if(!cardNewsVisible())return;
 const x=cardNewsItems[cardNewsIndex];if(!x)return;
 let seen=cardSeenIds()||[];if(seen.includes(x.id))return;
 seen.push(x.id);try{localStorage.setItem(CARD_SEEN_KEY,JSON.stringify(seen.slice(-300)))}catch(e){}
 updateCardBadge();
}
window.openCardNews=function(){
 goTab("dc");
 const btn=document.querySelector('.seg[data-seg="dc"] button[data-sub="cards"]');if(btn)btn.click();
 setTimeout(()=>{const p=$("sub-dc-cards");if(p)p.scrollIntoView({behavior:"smooth",block:"start"});markVisibleCardSeen()},80);
};
function requestCardNativeAround(idx){
 [idx,idx+1].forEach((i,n)=>{
  const x=cardNewsItems[i];if(!x)return;
  if(cardNeedsNative(x,i))dcRequestFresh(x,false,true,n===0);
 });
}
function renderCardNews(){
 const rail=$("cardNewsRail");if(!rail)return;
 cardNewsItems=buildCardNews();
 let seen=cardSeenIds();const firstSeen=seen===null;
 if(firstSeen){seen=cardNewsItems.map(x=>x.id);try{localStorage.setItem(CARD_SEEN_KEY,JSON.stringify(seen.slice(-300)))}catch(e){}}
 const seenSet=new Set(seen),unseen=cardNewsItems.filter(x=>!seenSet.has(x.id));
 const badge=$("cardNewsBadge");if(badge){badge.hidden=!unseen.length;badge.textContent=unseen.length>9?"9+":String(unseen.length)}
 rail.innerHTML=cardNewsItems.length?cardNewsItems.map((x,i)=>'<article class="news-card'+(x.raw&&!(x.images&&x.images.length)&&!(x.videos&&x.videos.length)?' nc-textonly':'')+'" data-card-index="'+i+'">'
  +'<div class="nc-top"><span class="chip hot">'+esc(x.kind)+'</span>'+(!seenSet.has(x.id)?'<span class="chip hot">NEW</span>':'')+(x.unverified?'<span class="chip">미확인 포함</span>':(x.raw&&!(x.images&&x.images.length)&&x.date?'<span class="chip">'+esc(x.date)+'</span>':''))+'</div>'
  +'<h3>'+esc(x.title)+'</h3>'
  +(x.videos&&x.videos.length?cardVideoHtml(x,i)
    :x.images&&x.images.length?'<div class="nc-images"><div class="nc-main-wrap">'+cardMainHtml(x,i,0)+'</div>'
    +(x.images.length>1?'<div class="nc-thumbs">'+x.images.slice(0,4).map((u,n)=>(x.gifImages||[]).includes(u)?'<button type="button" class="nc-thumb-gif" data-card-thumb="'+i+':'+n+'">움짤 '+(n+1)+'</button>':'<img '+(i<1?'src="'+esc(u)+'"':'data-src="'+esc(u)+'"')+' alt="스크린샷 '+(n+1)+'" loading="lazy" decoding="async" referrerpolicy="no-referrer" data-card-thumb="'+i+':'+n+'" onerror="this.style.display=\'none\'">').join("")+'</div>':'')+'</div>'
    :(x.raw&&dcCardFreshEntry(x)?'<div class="nc-images"><div class="nc-main-wrap">'+dcFreshMediaHtml(dcCardFreshEntry(x),"nc-main-img",'data-card-image="'+i+'" data-card-img-idx="0" data-dc-gif-post="'+esc(dcPostNo(x))+'" data-dc-gif-idx="0" data-dc-fresh="1"',i>0)+'</div></div>'
    :x.raw&&dcNativeMediaOk()&&!dcFreshAbsent[dcPostNo(x)]?'<div class="nc-images"><div class="nc-main-wrap"><div class="nc-gif-note" data-dc-gif-post="'+esc(dcPostNo(x))+'" data-dc-gif-idx="0" data-dc-optional="1"'+(dcFreshFailed[dcPostNo(x)]?' data-dc-retry="1">동영상·댓글을 아직 못 가져왔어요<span>눌러서 다시 가져오기</span>':' style="display:none">동영상·사진 확인 중<span>원문에서 바로 가져오고 있어요</span>')+'</div></div></div>'
    :x.raw&&window.MhoNative&&!dcFreshAbsent[dcPostNo(x)]?'<div class="nc-images"><div class="nc-main-wrap"><div class="nc-gif-note">동영상·댓글은 앱 1.43에서<span>업데이트하면 카드에 바로 붙어요</span></div></div></div>':''))
  +'<p class="nc-summary">'+esc(x.summary)+'</p>'
  +(x.raw?'<div class="nc-comments-wrap" data-dc-comments-post="'+esc(dcPostNo(x))+'"'+(x.comments&&x.comments.length?'':' hidden')+'>'+cardCommentsHtml(x.comments)+'</div>':'')
  +(x.points&&x.points.length?'<p class="nc-meta">'+esc(x.points.join(" · "))+'</p>':'')
  +'<div class="nc-source">'+esc(x.source)+'</div>'
  +'<div class="nc-actions"><button type="button" class="primary" data-card-share="'+i+'">공유</button>'
  +(x.raw?'<button type="button" data-card-detail="'+i+'">원문·사진</button>':x.event?'<button type="button" data-card-event="'+i+'">이벤트 보기</button>':'<button type="button" data-card-copy="'+i+'">쿠폰 복사</button>')
  +(x.url?'<a href="'+esc(x.url)+'" target="_blank" rel="noopener">디시 ›</a>':'<button type="button" data-card-read="'+i+'">읽음 표시</button>')
  +'</div></article>').join(""):'<article class="news-card"><h3>새 카드가 아직 없어요</h3><p class="nc-summary">새 글이나 공지가 들어오면 핵심 카드로 여기에 떠요.</p></article>';
 const dots=$("cardNewsDots");if(dots)dots.innerHTML=cardNewsItems.map((_,i)=>'<i class="'+(i===cardNewsIndex?"on":"")+'"></i>').join("");
 const count=$("cardNewsCount");if(count)count.textContent=cardNewsItems.length?((cardNewsIndex+1)+" / "+cardNewsItems.length+(unseen.length?" · 새 카드 "+unseen.length+"개":"")):"";
 const prev=$("cardNewsPrev"),next=$("cardNewsNext");
 if(prev)prev.disabled=cardNewsIndex<=0;if(next)next.disabled=cardNewsIndex>=cardNewsItems.length-1;
 [...rail.children].forEach((card,i)=>{const x=cardNewsItems[i];if(!x)return;bindCardMain(card,x,i);bindCardThumbs(card,x,i)});
 /* 첫 3장을 한꺼번에 요청하면 앱이 차례로 여느라 지금 카드까지 늦어진다.
    지금 카드+다음 카드만 먼저 뽑고, 나머지는 넘길 때 뒤에서 준비한다. */
 requestCardNativeAround(cardNewsIndex);
 rail.querySelectorAll("[data-card-share]").forEach(b=>b.onclick=()=>shareCardNews(cardNewsItems[+b.dataset.cardShare],b));
 rail.querySelectorAll("[data-card-detail]").forEach(b=>b.onclick=()=>{const x=cardNewsItems[+b.dataset.cardDetail];markCardSeen(x.id,false);openDc([x.raw],0)});
 rail.querySelectorAll("[data-card-event]").forEach(b=>b.onclick=()=>{markCardSeen(cardNewsItems[+b.dataset.cardEvent].id,false);goTab("events")});
 rail.querySelectorAll("[data-card-copy]").forEach(b=>b.onclick=()=>copyCardText(cardNewsItems[+b.dataset.cardCopy].coupon,b,"복사됨 ✓"));
 rail.querySelectorAll("[data-card-read]").forEach(b=>b.onclick=()=>markCardSeen(cardNewsItems[+b.dataset.cardRead].id));
 /* 브라우저·아이폰은 네이티브 푸시가 없어 앱 안에서 한 번만 묶어 알린다.
    안드로이드 앱은 기존 푸시·최대 3건 팝업과 겹치지 않게 이 배너를 띄우지 않는다. */
 const alertBox=$("cardNewsAlert");
 if(alertBox&&!window.MhoNative&&!firstSeen&&unseen.length){
  let last=0;try{last=+localStorage.getItem(CARD_ALERT_KEY)||0}catch(e){}
  if(Date.now()-last>=30*60*1000){
   const show=unseen.slice(0,3);
   alertBox.innerHTML='<b>새 카드뉴스 '+unseen.length+'개</b><span>'+esc(show.map(x=>x.title).join(" · "))+(unseen.length>3?" 외 "+(unseen.length-3)+"건":"")+' · 눌러서 휙휙 보기</span>';
   alertBox.style.display="block";
   try{localStorage.setItem(CARD_ALERT_KEY,String(Date.now()))}catch(e){}
   const open=()=>{alertBox.style.display="none";goTab("dc");const btn=document.querySelector('.seg[data-seg="dc"] button[data-sub="cards"]');if(btn)btn.click();setTimeout(()=>$("sub-dc-cards").scrollIntoView({behavior:"smooth",block:"start"}),60)};
   alertBox.onclick=open;alertBox.onkeydown=e=>{if(e.key==="Enter")open()};
  }
 }
 loadCardImagesAround(cardNewsIndex);setTimeout(markVisibleCardSeen,60);
}
function markCardSeen(id,rerender=true){
 let seen=cardSeenIds()||[];if(!seen.includes(id))seen.push(id);
 try{localStorage.setItem(CARD_SEEN_KEY,JSON.stringify(seen.slice(-300)))}catch(e){}
 if(rerender)renderCardNews();
}
function copyCardText(text,btn,doneText){
 const orig=btn?btn.textContent:"";const done=ok=>{if(btn){btn.textContent=ok?doneText:"복사 실패";setTimeout(()=>btn.textContent=orig,1600)}};
 if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(text).then(()=>done(true)).catch(()=>done(dcCopyFallback(text)));
 else done(dcCopyFallback(text));
}
async function shareCardNews(x,btn){
 if(!x)return;markCardSeen(x.id,false);
 const text="몬헌 DR 카드뉴스\n"+x.title+"\n"+x.summary+(x.url?"\n"+x.url:"");
 if(navigator.share){try{await navigator.share({title:x.title,text,url:x.url||location.href});return}catch(e){if(e&&e.name==="AbortError")return}}
 copyCardText(text,btn,"공유문 복사됨 ✓");
}
function moveCardNews(dir){
 const rail=$("cardNewsRail");if(!rail||!cardNewsItems.length)return;
 cardNewsIndex=Math.min(cardNewsItems.length-1,Math.max(0,cardNewsIndex+dir));
 const card=rail.children[cardNewsIndex];if(card)rail.scrollTo({left:card.offsetLeft-rail.offsetLeft,behavior:"smooth"});
 renderCardNewsDots();setTimeout(markVisibleCardSeen,450);
}
function loadCardImagesAround(idx){const rail=$("cardNewsRail");if(!rail)return;[...rail.children].forEach((c,i)=>{if(Math.abs(i-idx)>1)return;c.querySelectorAll("img[data-src],iframe[data-src],video[data-src]").forEach(img=>{img.src=img.dataset.src;img.removeAttribute("data-src")})})}
let cardImgTimer=null;
function scheduleCardImages(){clearTimeout(cardImgTimer);cardImgTimer=setTimeout(()=>{loadCardImagesAround(cardNewsIndex);requestCardNativeAround(cardNewsIndex)},200)}
function renderCardNewsDots(){scheduleCardImages();
 const dots=$("cardNewsDots");if(dots)[...dots.children].forEach((d,i)=>d.classList.toggle("on",i===cardNewsIndex));
 updateCardBadge();
 const prev=$("cardNewsPrev"),next=$("cardNewsNext");
 if(prev)prev.disabled=cardNewsIndex<=0;if(next)next.disabled=cardNewsIndex>=cardNewsItems.length-1;
}
document.addEventListener("DOMContentLoaded",()=>{
 const rail=$("cardNewsRail"),prev=$("cardNewsPrev"),next=$("cardNewsNext");
 if(prev)prev.onclick=()=>moveCardNews(-1);if(next)next.onclick=()=>moveCardNews(1);
 if(rail){let ticking=false,seenTimer=null;rail.addEventListener("scroll",()=>{if(ticking)return;ticking=true;requestAnimationFrame(()=>{ticking=false;const first=rail.children[0];if(!first)return;const step=first.offsetWidth+14;const best=Math.min(cardNewsItems.length-1,Math.max(0,Math.round(rail.scrollLeft/step)));if(best!==cardNewsIndex){cardNewsIndex=best;renderCardNewsDots()}clearTimeout(seenTimer);seenTimer=setTimeout(markVisibleCardSeen,350)})},{passive:true})}
 document.querySelectorAll("nav button").forEach(b=>b.addEventListener("click",()=>setTimeout(markVisibleCardSeen,80)));
 document.querySelectorAll('.seg[data-seg="dc"] button').forEach(b=>b.addEventListener("click",()=>setTimeout(markVisibleCardSeen,80)));
 document.addEventListener("visibilitychange",()=>setTimeout(markVisibleCardSeen,80));
 if(location.hash==="#cards")window.openCardNews();
 window.addEventListener("hashchange",()=>{if(location.hash==="#cards")window.openCardNews()});
});

function renderDcListsOnly(){
 const all=dcLists();
 const season=dcFilterSearch(all.season,"season"),guide=dcFilterSearch(all.guide,"guide");
 const sPages=Math.max(1,Math.ceil(season.length/DC_PAGE_SIZE)),gPages=Math.max(1,Math.ceil(guide.length/DC_PAGE_SIZE));
 dcPage.season=Math.min(Math.max(0,dcPage.season),sPages-1);
 dcPage.guide=Math.min(Math.max(0,dcPage.guide),gPages-1);
 const emptyFor=key=>dcSearchTerms(dcSearch[key]).length?"검색 결과가 없어요. 다른 단어로 찾아보세요.":"아직 수집된 글이 없어요.";
 renderDcList("dcLeaks",season.slice(dcPage.season*DC_PAGE_SIZE,(dcPage.season+1)*DC_PAGE_SIZE),"data-dcleak",emptyFor("season"));
 renderDcList("dcPosts",guide.slice(dcPage.guide*DC_PAGE_SIZE,(dcPage.guide+1)*DC_PAGE_SIZE),"data-dc",emptyFor("guide"));
 renderDcPager("dcSeasonPager","season",season.length);
 renderDcPager("dcGuidePager","guide",guide.length);
 [["season",season.length,all.season.length,"dcSeasonSearchCount","dcSeasonSearchClear"],
  ["guide",guide.length,all.guide.length,"dcGuideSearchCount","dcGuideSearchClear"]].forEach(([key,found,total,countId,clearId])=>{
  const count=$(countId);if(count)count.textContent=dcSearchTerms(dcSearch[key]).length?("검색 결과 "+found+"건 · 전체 "+total+"건"):("전체 "+total+"건");
  const clear=$(clearId);if(clear)clear.hidden=!dcSearch[key];
 });
}
function renderDcPosts(){
 renderDcListsOnly();
 renderCardNews();
}
/* 검색 입력: 한 글자 칠 때마다 카드뉴스까지 다시 만들지 않게 목록만 다시 그린다.
   검색어가 바뀌면 항상 1페이지부터 본다. */
[["season","dcSeasonSearch","dcSeasonSearchClear"],["guide","dcGuideSearch","dcGuideSearchClear"]].forEach(([key,inputId,clearId])=>{
 const input=$(inputId),clear=$(clearId);
 if(input)input.addEventListener("input",()=>{dcSearch[key]=input.value;dcPage[key]=0;renderDcListsOnly()});
 if(clear)clear.onclick=()=>{dcSearch[key]="";dcPage[key]=0;if(input){input.value="";input.focus()}renderDcListsOnly()};
});
function dcMobileUrl(u){
 const m=String(u||"").match(/[?&]no=(\d+)/);
 return m?"https://m.dcinside.com/board/mhmobile/"+m[1]:u;
}
function dcImgOk(u){return /^https:\/\/[a-z0-9.-]*dcinside\.(co\.kr|com)\//i.test(String(u||""))}
function openDc(list,i){
 const x=(list||DC_POSTS)[i];if(!x)return;
 const dcImgs=(Array.isArray(x.images)?x.images:[]).filter(dcImgOk).slice(0,16);
 const gifImgs=Array.isArray(x.gif_images)?x.gif_images:[];
 const imgFig=(u,n)=>{const ord=gifImgs.indexOf(u);const fresh=dcFreshEntry(x,n,ord>=0?ord:null);if(fresh&&(ord<0||fresh.t==="gif"||fresh.t==="mp4"||!fresh.t))return '<figure>'+dcFreshMediaHtml(fresh,"",'data-dc-gif-post="'+esc(dcPostNo(x))+'" data-dc-gif-idx="'+n+'" data-dc-fresh="1"')+'<figcaption>'+(ord>=0?"움짤 ":"그림 ")+(n+1)+'</figcaption></figure>';if(gifImgs.includes(u)&&dcNativeGifOk()){if(dcFreshCache[dcPostNo(x)])return '<figure>'+dcGifNoteHtml()+'<figcaption>움짤 '+(n+1)+'</figcaption></figure>';dcRequestFresh(x);return '<figure>'+dcGifPlaceholderHtml(x,n,"dc-gif-note")+'<figcaption>움짤 '+(n+1)+'</figcaption></figure>'}return '<figure><img src="'+esc(u)+'" alt="원문 그림 '+(n+1)+'" loading="lazy" referrerpolicy="no-referrer" data-dc-img="'+esc(u)+'" data-dc-img-idx="'+n+'"><figcaption>그림 '+(n+1)+'</figcaption></figure>'};
 const dcVideos=(Array.isArray(x.videos)?x.videos:[]).filter(v=>v&&/^https:\/\//.test(v.u||""));
 const videosHtml=dcVideos.length?'<div class="dc-imgs">'+dcVideos.map(v=>v.t==="youtube"?'<figure><iframe class="dc-video" src="'+esc(v.u)+'" title="원문 동영상" loading="lazy" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe><figcaption>동영상</figcaption></figure>':'<figure><video src="'+esc(v.u)+'" autoplay muted loop playsinline controls preload="metadata" referrerpolicy="no-referrer"></video><figcaption>동영상</figcaption></figure>').join("")+'</div>':"";
 const commentsHtml=(Array.isArray(x.comments)&&x.comments.length)?'<p class="sec-title" style="font-size:16px;margin-top:16px">댓글 답변</p><div data-dc-comments-post="'+esc(x.no||"")+'">'+cardCommentsHtml(x.comments)+'</div>':'<div data-dc-comments-post="'+esc(x.no||"")+'" hidden></div>';
 const imgsHtml=(videosHtml+(dcImgs.length?'<div class="dc-imgs">'+dcImgs.map(imgFig).join("")+'</div>':""));
 const bodyHtml='<iframe class="dc-frame" src="'+esc(dcMobileUrl(x.url))+'" title="디시 원문" loading="lazy" referrerpolicy="strict-origin-when-cross-origin"></iframe>';
 const pending=dcPending(x);
 const points=(x.points&&x.points.length)?x.points:(pending?[]:String(x.summary).split(/(?<=[.。])\s+/).filter(s=>s.trim().length>4));
 const summaryHtml=(pending?'<p class="sec-note">요약 준비 중</p>'
 :'<p class="sec-title" style="font-size:16px">요약</p><p class="sec-note" style="font-size:15px;color:var(--text)">'+esc(x.summary)+'</p>'
 +'<p class="sec-title" style="font-size:16px;margin-top:16px">핵심 정리</p><ul style="margin:6px 0;padding-left:20px;line-height:1.65">'+points.map(p=>'<li>'+esc(p)+'</li>').join("")+'</ul>')+imgsHtml+commentsHtml;
 $("dcDetail").innerHTML='<div class="dc-head"><p class="sec-title" style="margin:0">'+esc(x.title)+'</p>'
 +'<p style="margin:6px 0 0"><span class="chip hot">추천 '+esc(x.recommend)+'</span><span class="chip">'+esc(x.category)+'</span><span class="chip">'+esc(x.date)+'</span>'+(x.unofficial?'<span class="chip">비공식 데이터 마이닝</span>':'')+(x.spoiler?'<span class="chip hot">스포일러 주의</span>':'')+'</p></div>'
 +dcLinkBtns(x)
 +'<div class="dc-tabs" role="tablist">'
 +'<button type="button" class="on" data-dctab="orig">원문</button>'
 +'<button type="button" data-dctab="sum">요약·핵심</button></div>'
 +'<div class="dc-body"><div class="dc-summary" data-dcpane="orig">'+bodyHtml+'</div>'
 +'<div class="dc-summary" data-dcpane="sum" hidden>'+summaryHtml+'</div></div>'
 +'<p class="small dc-foot" style="margin:0">원문이 안 보이면 <a href="'+esc(x.url)+'" target="_blank" rel="noopener">여기서 열어주세요 ›</a></p>';
 document.querySelectorAll("#dcDetail .dc-imgs img").forEach(img=>{const swap=()=>{if(dcIsLogoImg(img)&&!img.dataset.dcFresh){const f=img.closest("figure");const u=img.dataset.dcImg;const n=+img.dataset.dcImgIdx||0;if(f&&u){if(!x.gif_images)x.gif_images=[];if(!x.gif_images.includes(u))x.gif_images.push(u);if(dcNativeGifOk()){f.innerHTML=dcGifPlaceholderHtml(x,n,"dc-gif-note")+'<figcaption>움짤</figcaption>';dcRequestFresh(x)}else f.innerHTML=dcGifNoteHtml()+'<figcaption>움짤</figcaption>'}}};if(img.complete&&img.naturalWidth)swap();else img.addEventListener("load",swap)});
 if(dcNativeMediaOk()&&(!(x.comments&&x.comments.length)||!(dcVideos.length||dcImgs.length)))dcRequestFresh({raw:x,images:dcImgs},false,true);
 document.querySelectorAll("[data-dctab]").forEach(btn=>btn.addEventListener("click",()=>{
  document.querySelectorAll("[data-dctab]").forEach(b=>b.classList.toggle("on",b===btn));
  document.querySelectorAll("[data-dcpane]").forEach(pane=>{pane.hidden=pane.dataset.dcpane!==btn.dataset.dctab});
 }));
 $("dcSheet").classList.add("on");document.body.style.overflow="hidden";
}
function closeDc(){$("dcSheet").classList.remove("on");document.body.style.overflow="";$("dcDetail").innerHTML=""}
$("dcClose").addEventListener("click",closeDc);$("dcDim").addEventListener("click",closeDc);document.addEventListener("keydown",e=>{if(e.key==="Escape"&&$("dcSheet").classList.contains("on"))closeDc()});

// 초기화
if(state.calc.ruta!=null){$("calcRuta").value=state.calc.ruta;$("calcTicket").value=state.calc.ticket||0;$("calcPity").value=state.calc.pity||0}
$("spendDate").value=new Date().toISOString().slice(0,10);
renderTasks();renderEvents();renderCalc();
fetch("news.json?t="+Date.now(),{cache:"no-store"}).then(r=>r.ok?r.json():null).then(n=>{if(!n)return;NEWS_EVENTS=n.events;
 const ok=Object.values(n.source_status||{}).filter(s=>s.status===200).length;
 const total=Object.keys(n.source_status||{}).length;
 if(n.dc_posts){DC_POSTS=n.dc_posts} /* 보관된 글은 전부 정보성으로 추린 것이라 말머리(일반 등)로 거르지 않는다 — 거르면 대부분이 사라져 2페이지에서 끝났다 */ if(n.dc_leaks){DC_LEAKS=n.dc_leaks} renderDcPosts()
 /* dcNote는 짧은 고정 문구 유지 */
 const ageH=n.checked_at?(Date.now()-new Date(n.checked_at))/3600000:999;
 const stale=ageH>12?" · 오래됨":"";
 const changed=(n.changed_sources&&n.changed_sources.length)?" · 변경 "+n.changed_sources.length+"곳":"";
 const fa=$("freshAuto");if(fa)fa.textContent=String(n.checked_at||"").replace("T"," ").slice(5,16)+" KST"+(ageH>12?" · 오래됨":"");
 $("newsFresh").textContent=String(n.checked_at||"").replace("T"," ").slice(0,16)+" KST"+stale+changed;
 renderEvents();renderCardNews();syncSimBanners()}).catch(()=>{});renderBudget();renderPacks();renderSpend();renderChars();renderVisage();renderHero();
setInterval(()=>{renderTasks();renderEvents()},60000);
document.addEventListener("visibilitychange",()=>{if(!document.hidden){renderTasks();renderEvents()}});

