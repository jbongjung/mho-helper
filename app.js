// 각자 브라우저 localStorage 저장 (서버 전송 없음)
const KEY="mho-helper-v1";
let state=JSON.parse(localStorage.getItem(KEY)||"{}");
state.checks=state.checks||{};state.custom=state.custom||[];state.spend=state.spend||[];
state.chars=state.chars||{};state.hero=state.hero||{};state.calc=state.calc||{};state.budget=state.budget||"monthly";
const save=()=>localStorage.setItem(KEY,JSON.stringify(state));
const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const won=n=>"₩"+Number(n||0).toLocaleString("ko-KR");

// KST 기준 주기 키 (매일 05:00 / 월요일 05:00 초기화)
function kstNow(){return new Date(Date.now()+9*3600*1000)}
function dailyKey(){const d=kstNow();if(d.getUTCHours()<5)d.setUTCDate(d.getUTCDate()-1);return d.toISOString().slice(0,10)}
function weeklyKey(){const d=kstNow();if(d.getUTCHours()<5)d.setUTCDate(d.getUTCDate()-1);const dow=(d.getUTCDay()+6)%7;d.setUTCDate(d.getUTCDate()-dow);return d.toISOString().slice(0,10)}
function resetLeftText(){const d=kstNow();const next=new Date(Date.UTC(d.getUTCFullYear(),d.getUTCMonth(),d.getUTCDate(),5,0,0));if(d>=next)next.setUTCDate(next.getUTCDate()+1);const ms=next-d;const h=Math.floor(ms/3600000),m=Math.floor(ms%3600000/60000);return h+"시간 "+m+"분"}

// 탭
document.querySelectorAll("nav button").forEach(b=>b.onclick=()=>{
 document.querySelectorAll("nav button").forEach(x=>x.classList.toggle("on",x===b));
 document.querySelectorAll(".tab").forEach(t=>t.classList.toggle("on",t.id==="tab-"+b.dataset.tab));
 window.scrollTo(0,0)});
function goTab(name){document.querySelector('nav button[data-tab="'+name+'"]').click()}

// 숙제
function taskHTML(t,period){
 const key=period+":"+t.id,checked=!!state.checks[key];
 return '<div class="task'+(checked?" done":"")+'"><input type="checkbox" data-check="'+key+'" '+(checked?"checked":"")+'>'
 +'<div style="flex:1"><span class="chip '+(t.p===1?"hot":"")+'">'+(t.p===1?"필수":t.p===2?"중요":"여유")+'</span><span class="t">'+esc(t.t)+'</span>'
 +(t.d?'<div class="d">'+esc(t.d)+'</div>':"")+(t.r?'<div class="d">보상: '+esc(t.r)+'</div>':"")+'</div>'
 +(t.custom?'<button class="del" data-delcustom="'+t.id+'" title="삭제">×</button>':"")+'</div>'}
function renderTasks(){
 const dk=dailyKey(),wk=weeklyKey();
 const daily=[...DAILY_TASKS,...state.custom.filter(c=>c.period==="daily")];
 const weekly=[...WEEKLY_TASKS,...state.custom.filter(c=>c.period==="weekly")];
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
function fmtDate(iso){if(!iso)return "";const d=new Date(iso);return (d.getMonth()+1)+"/"+d.getDate()+" "+String(d.getHours()).padStart(2,"0")+":"+String(d.getMinutes()).padStart(2,"0")+" 종료"}
let NEWS_EVENTS=null;
function renderEvents(){
 const sorted=[...(NEWS_EVENTS||EVENTS)].sort((a,b)=>(a.ends?new Date(a.ends):Infinity)-(b.ends?new Date(b.ends):Infinity));
 const live=sorted.filter(e=>!e.ends||new Date(e.ends)>Date.now());
 const ended=sorted.filter(e=>e.ends&&new Date(e.ends)<=Date.now());
 $("eventEnded").innerHTML=ended.length?ended.map(e=>'<div class="task"><div style="flex:1"><span class="chip">종료</span><span class="t">'+esc(e.title)+'</span><div class="d">'+fmtDate(e.ends)+'</div></div></div>').join(""):'<p class="small">종료된 이벤트가 없어요.</p>';
 $("eventList").innerHTML=live.map(e=>'<div class="task"><div style="flex:1">'
  +'<span class="chip hot">'+esc(ddayText(e.ends))+'</span><span class="chip">'+esc(e.kind)+'</span>'
  +'<span class="t">'+esc(e.title)+'</span><div class="d">'+esc(e.detail)+'</div>'
  +(e.reward&&e.reward!=="-"?'<div class="d">보상: '+esc(e.reward)+'</div>':"")
  +'<div class="d">'+fmtDate(e.ends)+' · <a href="'+e.src+'" target="_blank" rel="noopener">출처</a></div></div></div>').join("");
 const urgent=live.find(e=>e.ends&&new Date(e.ends)>Date.now());
 if(urgent)$("urgent").innerHTML='<div class="banner" onclick="goTab(\'events\')">⏰ <b>'+esc(urgent.title)+'</b> '+esc(ddayText(urgent.ends))+' ('+fmtDate(urgent.ends)+') — 눌러서 이벤트 보기</div>';
 $("roadmap").innerHTML=ROADMAP.map(r=>'<div class="task"><div><span class="t">'+esc(r[0])+'</span> <span class="chip">'+esc(r[1])+'</span><div class="d">'+esc(r[2])+'</div></div></div>').join("");
 $("coupons").innerHTML=COUPONS.map(c=>'<div class="coupon"><div><code>'+esc(c[0])+'</code><div class="small">'+esc(c[1])+'</div></div>'
  +'<button class="btn ghost small-btn" data-copy="'+esc(c[0])+'">복사</button></div>').join("");
 document.querySelectorAll("[data-copy]").forEach(b=>b.onclick=()=>{
   navigator.clipboard&&navigator.clipboard.writeText(b.dataset.copy);b.textContent="복사됨";setTimeout(()=>b.textContent="복사",1200)});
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
function renderPacks(){
 document.querySelector("#packTable tbody").innerHTML=PACKS.map(p=>{
  const cls=p[5]==="최우선"||p[5]==="추천"?"good":(p[5]==="비추천"?"bad":"");
  return "<tr><td>"+p[0]+"</td><td>"+esc(p[1])+"</td><td>"+esc(p[2])+"</td><td>"+esc(p[3])+"</td><td>"+esc(p[4])+'</td><td><span class="chip '+cls+'">'+esc(p[5])+"</span></td></tr>"}).join("");
}
function renderSpend(){
 const now=new Date(),ym=now.getFullYear()+"-"+String(now.getMonth()+1).padStart(2,"0");
 $("spendMonth").textContent=won(state.spend.filter(s=>s.date.startsWith(ym)).reduce((a,s)=>a+s.amt,0));
 $("spendTotal").textContent=won(state.spend.reduce((a,s)=>a+s.amt,0));
 $("spendList").innerHTML=state.spend.length?[...state.spend].reverse().map(s=>
  '<div class="task"><div style="flex:1"><span class="t">'+esc(s.name)+'</span> '+won(s.amt)+'<div class="d">'+esc(s.date)+'</div></div>'
  +'<button class="del" data-delspend="'+s.id+'">×</button></div>').join("")
  :'<p class="small">아직 기록이 없어요.</p>';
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
function charHTML(c){
 const st=state.chars[c.name]||{};
 const g=c.gear,parts=["머리","몸통","팔","허리","다리"];
 return '<details><summary><span class="chip hot">'+c.tier+'</span><b>'+esc(c.name)+'</b> '
  +'<span class="small">'+c.rarity+" · "+esc(c.weapon)+" · "+esc(c.element)+" · "+esc(c.role)+"</span>"
  +(st.owned?' <span class="chip good">보유</span>':"")
  +'<div class="small" style="margin-top:4px">'+esc(c.summary)+"</div></summary>"
  +'<div class="detail"><h3>장비 세팅</h3><table>'
  +"<tr><td>추천 무기</td><td>"+esc(g.weapon)+"</td></tr>"
  +"<tr><td>지배자 무기</td><td>"+esc(g.apex)+" (시즌 한정 목표)</td></tr>"
  +g.armor.map((a,i)=>"<tr><td>"+parts[i]+"</td><td>"+esc(a)+"</td></tr>").join("")
  +"<tr><td>핵심 스킬</td><td>"+esc(g.skills)+"</td></tr></table>"
  +"<h3>삽화 추천</h3><table>"
  +"<tr><td>코어</td><td>"+esc(g.core)+"</td></tr>"
  +"<tr><td>코어 효과</td><td>"+esc(g.coreEffect)+"</td></tr>"
  +"<tr><td>세트 조합</td><td>"+esc(g.set)+"</td></tr>"
  +"<tr><td>옵션 우선순위</td><td>"+esc(g.options)+"</td></tr></table>"
  +(g.note?'<p class="small" style="margin-top:6px">'+esc(g.note)+"</p>":"")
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
 $("heroBreak").innerHTML=HERO_BREAK.map(b=>'<p style="margin:6px 0"><b>'+esc(b[0])+'</b><br><span class="small">'+esc(b[1])+'</span></p>').join("");
 const parts=["머리","몸통","팔","허리","다리"];
 $("heroWeapons").innerHTML=HERO_WEAPONS.map(w=>'<details><summary><span class="chip hot">'+w.tier+'</span><b>'+esc(w.name)+'</b><div class="small" style="margin-top:4px">'+esc(w.note)+'</div></summary>'
  +'<div class="detail"><table>'
  +"<tr><td>최종 무기</td><td>"+esc(w.final)+"</td></tr>"
  +"<tr><td>지배자 무기</td><td>"+esc(w.apex)+" (시즌 한정, 속성 선택 가능)</td></tr>"
  +w.armor.map((a,i)=>"<tr><td>"+parts[i]+"</td><td>"+esc(a)+"</td></tr>").join("")
  +"<tr><td>핵심 스킬</td><td>"+esc(w.skills)+"</td></tr>"
  +"<tr><td>삽화</td><td>"+esc(w.visage)+"</td></tr>"
  +"<tr><td>돌파·딜러</td><td>"+esc(w.dealer)+"</td></tr>"
  +"<tr><td>돌파·서폿</td><td>"+esc(w.support)+"</td></tr>"
  +"</table></div></details>").join("");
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
function renderVisage(){
 $("visageGuide").innerHTML=VISAGE_GUIDE.map(g=>'<p style="margin:6px 0">· '+esc(g)+"</p>").join("");
 document.querySelector("#visageTable tbody").innerHTML=VISAGE_SETS.map(s=>
  "<tr><td>"+esc(s[0])+"</td><td>"+esc(s[1])+"</td><td>"+esc(s[2])+"</td></tr>").join("");
}
$("sources").innerHTML="<p>숙제·이벤트·티어·장비·삽화 세팅은 2026-12-17 확인 기준(GameWith 무기별 최강 장비 12/12 업데이트), 과금 효율표는 MHO 과금 플래너 11/30 업데이트 기준이에요. 커뮤니티 평가가 갈릴 수 있고, 일부 가격은 추정이라 실제와 다를 수 있습니다. 체크·기록은 이 브라우저의 localStorage에만 저장되며 서버로 전송되지 않아요.</p><ul>"
 +SOURCES.map(s=>'<li><a href="'+s[1]+'" target="_blank" rel="noopener">'+esc(s[0])+"</a></li>").join("")+"</ul>";

// 초기화
if(state.calc.ruta!=null){$("calcRuta").value=state.calc.ruta;$("calcTicket").value=state.calc.ticket||0;$("calcPity").value=state.calc.pity||0}
$("spendDate").value=new Date().toISOString().slice(0,10);
renderTasks();renderEvents();renderCalc();
fetch("news.json").then(r=>r.ok?r.json():null).then(n=>{if(!n)return;NEWS_EVENTS=n.events;
 const ok=Object.values(n.source_status||{}).filter(s=>s.status===200).length;
 const total=Object.keys(n.source_status||{}).length;
 if(n.dc_posts)$("dcPosts").innerHTML=n.dc_posts.map(x=>'<div class="task"><div style="flex:1"><span class="chip hot">추천 '+esc(x.recommend)+'</span><span class="chip">'+esc(x.date)+'</span><a href="'+x.url+'" target="_blank" rel="noopener"><b>'+esc(x.title)+'</b></a><div class="d">'+esc(x.summary||"")+'</div></div></div>').join("");
 if(n.dc_note)$("dcNote").textContent=n.dc_note;
 $("newsFresh").textContent="데이터 확인: "+String(n.checked_at||"").replace("T"," ").slice(0,16)+" KST · 공개 소스 "+ok+"/"+total+" 접근 가능 · 종료 이벤트는 자동으로 접혀요";
 renderEvents()}).catch(()=>{});renderBudget();renderPacks();renderSpend();renderChars();renderVisage();renderHero();
setInterval(()=>{renderTasks();renderEvents()},60000);
