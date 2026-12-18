// 몬헌 아웃랜더스 도우미 데이터 (2026-12-18 확인 기준)
const DAILY_TASKS=[
{id:"d1",p:1,t:"모험 제안 활약도 120",d:"일일 미션으로 활약도 120 달성",r:"루타코인 50 · 모험 경험치 3,600 · 범용 깨달음 티켓"},
{id:"d2",p:1,t:"의뢰 사냥에 에너지 소모",d:"에너지 1회 20, 상한 120, 12분당 1 회복. 상한에 닿기 전에 소모",r:"육성 재료 · 경험치 · 제니"},
{id:"d3",p:1,t:"시련 원정 티켓 사용",d:"매일 원정 티켓 3장 충전(최대 6장)",r:"각인 보석 · 운명의 모험가 깨달음"},
{id:"d4",p:1,t:"활활 화로 일일 퀘스트",d:"시즌 패스 일일 퀘스트 완료",r:"패스 보상 · 육성 재료 · 모집권"},
{id:"d5",p:1,t:"우편함·이벤트 센터 보상 수령",d:"만료 임박 보상과 로그인 보상 확인",r:"이벤트별 상이"},
{id:"d6",p:2,t:"연속 조사 사냥(마라톤 헌트)",d:"7분 협동, 일일 보물상자 최대 3개",r:"제니 · 공명 조각"},
{id:"d7",p:2,t:"익명 의뢰",d:"모험 랭크 40 해금, 의뢰서 30,000제니",r:"휘광의 결정(전설 하루 2회·영웅 4회 상한) · 시즌 코스메틱"},
{id:"d8",p:2,t:"모험단 일일 지급품·기여",d:"모험단 지급품 수령과 기여",r:"모험단 휘장 · 원초 각인 보석 · 제니"},
{id:"d9",p:2,t:"인연 선물 5개",d:"모험가에게 선물 하루 5회",r:"인연 10레벨 시 공명 결정"},
{id:"d10",p:3,t:"무료 SSR 진행 확인",d:"전광석화(루카)·모험가 연대기(파이로) 진행도",r:"SSR 모험가 · 상시 모집권"},
{id:"d11",p:3,t:"금관·최소금관 사냥",d:"왕관 몬스터 최초 토벌 보상",r:"최초 각 50 루타코인 · 지역 연구 보상"},
{id:"d12",p:3,t:"보급 담당 상점 확인",d:"한정 물자 12:00 갱신, 필요한 재료만 구매",r:"경험치·돌파 재료 · 삽화 상자"}];
const WEEKLY_TASKS=[
{id:"w1",p:1,t:"주간 활약도 500",d:"모험 제안 주간 활약도 달성",r:"제니 50,000 · 공명 조각 · 루타코인 100 · 상시 모집권 1"},
{id:"w2",p:1,t:"활활 화로 주간 퀘스트",d:"주간 열기 최대 18,000",r:"패스 보상"},
{id:"w3",p:1,t:"격투대회·격투장 보상",d:"거대 몬스터 격투장 마스터 S랭크 등 (격투장은 2주마다 초기화)",r:"루타코인 최대 1,200"},
{id:"w4",p:2,t:"현상금 챌린지",d:"랭크 30 해금, 주 3장 무료 입장권",r:"교환용 쿠키 · 제니"},
{id:"w5",p:2,t:"필드 사냥 강화 묘사 횟수 소진",d:"주간 횟수 안에 삽화 확정 획득 노리기",r:"삽화"},
{id:"w6",p:2,t:"융광종 토벌",d:"금~일 하루 1회",r:"사냥 코인 → 육성 재료 · 공명 결정"},
{id:"w7",p:3,t:"주간 교환소·상점 확인",d:"협동 포인트 주간 상한 12,600, 상점 무료 팩 수령",r:"코스메틱 · 재료 · 제니"}];
// 숙제 항목별 배경: 항목마다 다른 아트워크/스크린샷 URL 연결 (2026-12-17 핫링크 200 확인, © CAPCOM / Proxima Beta)
const TASK_BG={
d1:"https://www.gamespark.jp/imgs/zoom/1212944.jpg",
d2:"https://storage.ghost.io/c/50/c6/50c61f91-0165-4605-93bc-f8598149e466/content/images/size/w1000/2025/09/Screenshot-9.jpg",
d3:"https://www.4gamer.net/games/667/G066758/20261022012/TN/027.jpg",
d4:"https://monsterhunteroutlanders.com/assets/part2_1-KI09mmAl.jpg",
d5:"https://www.4gamer.net/games/667/G066758/20261022012/TN/028.jpg",
d6:"https://onemoregame.ph/wp-content/uploads/2025/09/monster-hunter-outlanders-screenshot-4-760x567.jpg",
d7:"https://automaton-media.com/wp-content/uploads/2026/09/20260929-470503-005-1080x498.jpg",
d8:"https://monsterhunterhq.com/wp-content/uploads/2026/10/gatheringhall-outlanders-05-1024x576.jpg",
d9:"https://www.gamechosun.co.kr/dataroom/article/20261105/227260/904108_1793869539.jpg",
d10:"https://www.ateliergaming.fr/wp-content/uploads/2026/11/ag-1795514515-mho-freya-crimson-authority-768x432.jpg",
d11:"https://www.pockettactics.com/wp-content/sites/pockettactics/2025/09/monster-hunter-outlanders-monsters-legiana-550x309.jpg",
d12:"https://game.takatumuri.com/wp-content/uploads/2026/11/IMG_4511-1024x471.png",
w1:"https://gamehall.com.br/wp-content/uploads/2025/09/monster-hunter-outlanders.webp",
w2:"https://www.pockettactics.com/wp-content/sites/pockettactics/2026/09/monster-hunter-outlanders-preview-1-550x309.jpg",
w3:"https://cdn.gamerch.com/contents/wiki/5772/entry/QDXHfYxi.jpg",
w4:"https://www.4gamer.net/games/667/G066758/20261022012/TN/016.jpg",
w5:"https://www.jagatreview.com/wp-content/webp-express/webp-images/uploads/2026/11/359d9ee5ae0217fbf4f62aad9346d447.jpg.webp",
w6:"https://monsterhunter.fr/wp-content/uploads/2026/02/main-scaled.jpg",
w7:"https://media.pocketgamer.com/artwork/na-36903-1787698988/monster-hunter-outlanders-ios-android-ruger-cover_jpg_640.webp"};
const TASK_BG_POOL=[TASK_BG.d2,TASK_BG.d11,TASK_BG.d8,TASK_BG.d4,TASK_BG.d1];
const EVENTS=[
{kind:"이벤트",title:"네르기간테 습격 (Nergigante Approaches)",ends:"2026-12-17T23:59:00+09:00",detail:"난이도를 설정해 네르기간테 토벌. 기간 한정 챌린지는 모험 랭크 40 해금.",reward:"루타코인 · 휘광 코인 · 네르기간테 인형",src:"https://gamenavi.net/monster-hunter-outlanders/guides/events/"},
{kind:"모집",title:"스티리아 특별 모집 ‘눈 녹는 마음’",ends:"2026-12-25T04:59:00+09:00",detail:"얼음 활 지원형 SSR. 시즌 0 종료와 함께 마감, 종료 후 상시 편입 예정 없음.",reward:"스티리아",src:"https://gamewith.ai/monster-hunter-outlanders/ko/articles/latest-update"},
{kind:"이벤트",title:"스티리아 체험 ‘눈 녹는 마음’",ends:"2026-12-25T04:59:00+09:00",detail:"체험 스티리아로 스테이지 클리어.",reward:"루타코인 · 육성 재료",src:"https://gamenavi.net/monster-hunter-outlanders/guides/events/"},
{kind:"이벤트",title:"활활 화로: 이스타브",ends:"2026-12-25T04:59:00+09:00",detail:"퀘스트로 화로 레벨을 올려 보상 수령.",reward:"지원형 SSR 동반자 이스타브 · 육성 보상",src:"https://gamewith.ai/monster-hunter-outlanders/ko/articles/latest-update"},
{kind:"이벤트",title:"캠프 보급 계획",ends:"2026-12-25T04:59:00+09:00",detail:"로그인 체크인 보상이 날짜별로 개방.",reward:"상시 모집권 총 10장",src:"https://gamenavi.net/monster-hunter-outlanders/guides/events/"},
{kind:"공지",title:"시즌 0 종료 임박",ends:"2026-12-25T04:59:00+09:00",detail:"스티리아 모집·체험, 캠프 보급 계획 등이 시즌 0과 함께 종료. 남은 보상은 종료 전에 수령.",reward:"-",src:"https://gamenavi.net/monster-hunter-outlanders/guides/events/"},
{kind:"모집",title:"프레야 페스티벌 모집 ‘Crimson Authority’",ends:"2027-01-22T11:59:00+09:00",detail:"불 대검 교란형 SSR. 페스티벌 천장은 특별 모집과 이월 안 됨.",reward:"프레야",src:"https://gamewith.ai/monster-hunter-outlanders/ko/articles/latest-update"},
{kind:"이벤트",title:"프레야 체험 ‘Crimson Authority’",ends:"2027-01-22T11:59:00+09:00",detail:"체험 프레야로 스테이지 클리어.",reward:"루타코인 · 육성 재료",src:"https://gamewith.ai/monster-hunter-outlanders/en/articles/event-list"},
{kind:"이벤트",title:"검을 든 자의 시련 (Trial of the Blade)",ends:"2027-01-22T11:59:00+09:00",detail:"시련 퀘스트로 용염 코인을 모아 이벤트 상점에서 교환.",reward:"특별 모집권 10장 · 제스처 2종 · 육성 재료",src:"https://gamewith.ai/monster-hunter-outlanders/ko/articles/latest-update"},
{kind:"이벤트",title:"잔불을 다스리는 기교",ends:"2027-01-22T11:59:00+09:00",detail:"활활 화로 Lv.60, 펑펑 화로·쾅쾅 화로 보유 조건마다 보상.",reward:"교란형 SSR 동반자 제르타 최대 3개",src:"https://gamewith.ai/monster-hunter-outlanders/ko/articles/latest-update"},
{kind:"업데이트",title:"S1 ‘Molten Sun & Spark of Blue’",ends:null,detail:"2026-12-25 시작 예정(정확한 시각 미발표). 신규 모험가 2명, 새 지역 Magma Lake, 융광종 포함 몬스터 10종+.",reward:"-",src:"https://gamewith.ai/monster-hunter-outlanders/ko/articles/latest-update"},
{kind:"업데이트",title:"S2 ‘Azure Thunder Dance’",ends:null,detail:"2027년 2월 하순 예정. 새 무기 건랜스, 신규 모험가·몬스터·융광종.",reward:"-",src:"https://gamewith.ai/monster-hunter-outlanders/ko/articles/latest-update"}];
// 이벤트 배너 배경: 이벤트마다 미리 골라 둔 아트워크 URL 연결 (2026-12-17 핫링크 200 확인, © CAPCOM / Proxima Beta)
// 스티리아는 400x240 썸네일이 흐려서 2026-12-18에 같은 아트워크 1200x630 원본(오른쪽 절반이 스티리아)으로 교체, 240%·right 35%로 로고 없이 스티리아 쪽만 표시
const EVENT_BG=[
["네르기간테 습격","https://pixeltwelve.com/media/sanity/2559645aa17ad8240ed069f010ed746612ea5aa4-1920x1080.jpg?fm=webp&fit=max&w=3840&q=75","left 55%","150% auto"],
["스티리아 특별 모집","https://thisisgamethailand.com/wp-content/uploads/2026/11/Monster-Hunter-Outlanders_main.jpg","right 35%","240% auto"],
["스티리아 체험","https://thisisgamethailand.com/wp-content/uploads/2026/11/Monster-Hunter-Outlanders_main.jpg","right 35%","240% auto"],
["활활 화로: 이스타브","https://monsterhunteroutlanders.com/assets/part2_1-KI09mmAl.jpg","center"],
["캠프 보급 계획","https://www.4gamer.net/games/667/G066758/20261022012/TN/028.jpg","center"],
["시즌 0 종료","https://mhosokuho.com/wp-content/uploads/2026/11/rugaearudas0.jpg","center"],
["프레야 페스티벌 모집","https://www.ateliergaming.fr/wp-content/uploads/2026/11/ag-1795514515-mho-freya-crimson-authority-768x432.jpg","72% center"],
["프레야 체험","https://www.ateliergaming.fr/wp-content/uploads/2026/11/ag-1795514515-mho-freya-crimson-authority-768x432.jpg","72% center"],
["검을 든 자의 시련","https://www.4gamer.net/games/667/G066758/20261022012/TN/027.jpg","center"],
["잔불을 다스리는 기교","https://www.pockettactics.com/wp-content/sites/pockettactics/2026/09/monster-hunter-outlanders-preview-1-550x309.jpg","center 30%"],
["Molten Sun","https://monsterhunter.fr/wp-content/uploads/2026/02/main-scaled.jpg","center"],
["Azure Thunder","https://www.gamespark.jp/imgs/zoom/1212944.jpg","center"],
["네르기간테","https://pixeltwelve.com/media/sanity/2559645aa17ad8240ed069f010ed746612ea5aa4-1920x1080.jpg?fm=webp&fit=max&w=3840&q=75","left 55%","150% auto"],
["스티리아","https://thisisgamethailand.com/wp-content/uploads/2026/11/Monster-Hunter-Outlanders_main.jpg","right 35%","240% auto"],
["프레야","https://www.ateliergaming.fr/wp-content/uploads/2026/11/ag-1795514515-mho-freya-crimson-authority-768x432.jpg","72% center"],
["캠프","https://www.4gamer.net/games/667/G066758/20261022012/TN/028.jpg","center"],
["화로","https://monsterhunteroutlanders.com/assets/part2_1-KI09mmAl.jpg","center"],
["시련","https://www.4gamer.net/games/667/G066758/20261022012/TN/027.jpg","center"],
["시즌","https://mhosokuho.com/wp-content/uploads/2026/11/rugaearudas0.jpg","center"]];
const EVENT_BG_DEFAULT=["https://media.techz.vn/resize_x700x/media2019/source/0-GiaKhang/thang9/tuan4/mon-5.jpg","center"];
const ROADMAP=[
["S0 후반","~2026-12-25 04:59 KST","스티리아 모집·캠프 보급 계획 등 마감"],
["S1 Molten Sun & Spark of Blue","2026-12-25 예정","신규 모험가 2명 · Magma Lake · 몬스터 10종+"],
["S2 Azure Thunder Dance","2027년 2월 하순","새 무기 건랜스 · 신규 모험가·몬스터"],
["S3 (이름 미발표)","2027년 4월 중순","하프 애니버서리 · 새 게임 시스템"],
["S4 이후","2027년 6월 중순 이후","새 무기 종류(미발표) · 신규 모험가·몬스터"]];
const COUPONS=[
["mho1029","루타코인 200 · 제니 20,000 (한국 서버 확인)"],
["mhogohunt","제니 2,000 · 그레이트 회복약 3 · 해독약 3 · 에너지드링크 3 · 초록 이슬 5 (한국 서버 확인)"],
["mhogreathunt","해외 목록 코드 — 한국 서버 적용 미확인"],
["famitsumho2026","일섭 전용으로 알려짐 — 한국 서버 적용 미확인"]];
const BUDGETS={
free:"무과금이면 무료 선물 팩과 이벤트 모집권을 놓치지 말고, 한 배너에 몰아서 120회 첫 픽업 확정까지 계산해 뽑으세요. 프레야·스티리아처럼 상시 편입이 없는 모집은 복각 전까지 못 얻습니다.",
monthly:"월정액(₩7,100)부터 사세요. 한정 22회 환산이라 1회당 약 ₩323, 직접 교환보다 8.11배 싸요.",
pass:"월정액에 펑펑 화로 패스까지가 가성비 구간이에요. 패스는 한정권 5장, 루타 680개, SSR 동반자까지 줘요.",
weekly:"여기에 주간 셀렉트·한정 주간 모집 세일(1회당 ₩1,047, 2.50배)까지가 효율 구간. 그 아래 팩은 1회당 가격이 빠르게 오르니 천장 계산 후 필요한 만큼만 사세요."};
const PACKS=[
[0, "진홍의 맹세-만남의 선물", "무료", "한정권 1장", "무료", "무료"],
[0, "빙설의 춤-만남의 선물", "무료", "한정권 1장", "무료", "무료"],
[1, "월정액 플랜", "₩7,100", "루타 3,300 + 상시권 5장", "₩323", "최우선"],
[2, "루키 팩 II (원정·1회)", "60코인", "한정권 2장 + 루타 60", "₩436", "추천"],
[3, "초보자 팩 III (최초 1회)", "60코인", "한정권 2장", "₩524", "추천"],
[4, "주간 셀렉트", "60코인", "한정권 1장", "₩1,047", "추천"],
[5, "한정 주간 모집 세일", "300코인", "한정권 5장", "₩1,047", "추천"],
[6, "동반자 보물", "₩28,000", "한정권 15장 + 루타 1,280 + 상시권 20장", "₩1,190", "추천"],
[7, "펑펑 화로 (시즌 패스)", "₩14,500", "한정권 5장 + 루타 680", "₩1,521", "보통"],
[8, "주간 성장 지원", "680코인", "한정권 5장 + 루타 300 + 상시권 5장", "₩1,695", "보통"],
[9, "진홍의 맹세-모집(소)", "980코인", "한정권 10장", "₩1,710", "보통"],
[10, "빙설의 춤-모집(소)", "980코인", "한정권 10장", "₩1,710", "보통"],
[11, "주간 모집 셀렉트", "1,280코인", "한정권 10장 + 루타 450", "₩1,718", "보통"],
[12, "진홍의 맹세-모집(대)", "5,980코인", "한정권 55장", "₩1,897", "보통"],
[13, "빙설의 춤-모집(대)", "5,980코인", "한정권 55장", "₩1,897", "보통"],
[14, "주간 모집 팩", "3,280코인", "한정권 30장 + 상시권 10장", "₩1,908", "보통"],
[15, "월간 셀렉트", "1,980코인", "한정권 15장 + 루타 300 + 상시권 10장", "₩2,032", "신중"],
[16, "진홍의 맹세-모집(중)", "2,980코인", "한정권 25장", "₩2,080", "신중"],
[17, "빙설의 춤-모집(중)", "2,980코인", "한정권 25장", "₩2,080", "신중"],
[18, "월간 모집 셀렉트", "6,480코인", "한정권 50장", "₩2,262", "신중"],
[19, "월간 모집 세일", "3,280코인", "한정권 25장", "₩2,290", "신중"],
[20, "모험가 모집-셀렉션", "₩28,000", "한정권 12장 + 상시권 10장", "₩2,333", "신중"],
[21, "진홍의 맹세-육성 팩", "1,980코인", "루타 2,000", "₩2,591", "신중"],
[22, "빙설의 춤-육성 팩", "1,980코인", "루타 2,000", "₩2,591", "신중"],
[23, "6,480 결제 → 코인 교환", "₩141,000", "루타 8,080", "₩2,618", "신중"],
[24, "루키 팩 I (원정·1회)", "60코인", "루타 60 + 상시권 5장", "₩2,618", "신중"],
[25, "월간 육성 세일", "3,280코인", "루타 3,280", "₩2,618", "신중"],
[26, "사브리 추천", "₩141,000", "한정권 50장 + 상시권 15장", "₩2,820", "비추천"],
[27, "3,280 결제 → 코인 교환", "₩75,000", "루타 3,880", "₩2,899", "비추천"],
[28, "1,280 결제 → 코인 교환", "₩28,000", "루타 1,440", "₩2,917", "비추천"],
[29, "1,980 결제 → 코인 교환", "₩44,000", "루타 2,260", "₩2,920", "비추천"],
[30, "쾅쾅 화로", "₩28,000", "한정권 5장 + 루타 680", "₩2,937", "비추천"],
[31, "모험가 모집-프리미엄", "₩75,000", "한정권 25장 + 상시권 10장", "₩3,000", "비추천"],
[32, "980 결제 → 코인 교환", "₩22,000", "루타 1,100", "₩3,000", "비추천"],
[33, "60 결제 → 코인 교환", "₩1,400", "루타 66", "₩3,182", "비추천"],
[34, "300 결제 → 코인 교환", "₩7,100", "루타 330", "₩3,227", "비추천"],
[0, "초보자 팩 I (최초 1회)", "루타 60", "상시권 5장", "-", "상시용"],
[0, "초보자 팩 II (최초 1회)", "60코인", "상시권 5장", "-", "상시용"],
[0, "주간 모집 세일 (상시)", "300코인", "상시권 10장", "-", "상시용"],
[0, "모집-셀렉션 (상시·시즌)", "₩28,000", "상시권 20장", "-", "상시용"],
[0, "루키 팩 III (원정·1회)", "300코인", "상시권 10장", "-", "상시용"],
[0, "주간 붓 셀렉트", "300코인", "빛나는 붓 40 · 제니", "-", "재화용"],
[0, "월간 붓 셀렉트", "980코인", "빛나는 붓 150 · 제니", "-", "재화용"],
[0, "기원 · 의상", "60코인~", "외형용", "-", "외형용"]];
// name, tier, rarity, weapon, element, role, summary, gear{weapon,apex,armor[5],skills,core,coreEffect,set,options,note}
const RATH=["융광종 리오하트헬름Ⅵ","융광종 리오하트메일Ⅵ","발킨암Ⅵ","융광종 레우스코일Ⅵ","융광종 쟈나프그리브Ⅵ"];
const CHARACTERS=[
{name:"프레야",tier:"SS",rarity:"SSR",weapon:"대검",element:"불",role:"교란",summary:"받아넘기기로 심화를 올리고 오의로 제압하는 페스티벌 모집 SSR.",gear:{weapon:"융광종 레드윙Ⅵ (불)",apex:"광릉 듀랜달",armor:RATH,skills:"앵화룡의 폭주 · 모으기 강화 Lv7 · 불굴의 의지 Lv3 · 회심격 Lv3",core:"삽화-크샬다오라",coreEffect:"속성 대미지 +10%, 파괴 부위에는 18% (S0 한정)",set:"강룡의 폭풍 위엄 2세트 + 삽화의 작염 4세트",options:"직접 조작 시 회심률 우선",note:"서브 운용 시에는 삽화의 인도 계열도 후보."}},
{name:"스티리아",tier:"SS",rarity:"SSR",weapon:"활",element:"얼음",role:"지원",summary:"연주 템포로 프레이즈를 바꾸고 오의로 파티 속성 피해를 올리는 지원형.",gear:{weapon:"합금궁Ⅵ (마비)",apex:"광익 히포그리프",armor:["융광종 기에나헬름Ⅵ","융광종 가론메일Ⅵ","기에나암Ⅵ","체인벨트Ⅵ","융광종 가론그리브Ⅵ"],skills:"참조룡의 격동(세트) · 얼음속성 대미지 UP Lv7 · 연격 강화 Lv3 · 샘솟는 에너지 Lv2",core:"삽화-안쟈나프",coreEffect:"멤버에게 버프 부여 시 전원 대미지 +3.5% (60초)",set:"삽화의 은혜 4세트 (대안: 빙상 4세트, 인도 2세트)",options:"얼음속성 대미지(오의 버프량) > 오의 충전 효율",note:"서포트 특화 구성이라 무기는 마비 속성."}},
{name:"미도리",tier:"SS",rarity:"SSR",weapon:"태도",element:"불",role:"돌격",summary:"연기 게이지를 빠르게 채워 반격으로 화력을 내는 불 태도 딜러.",gear:{weapon:"융광종 비룡도Ⅵ (불)",apex:"광요 주와이외즈",armor:["융광종 리오하트헬름Ⅵ","융광종 리오하트메일Ⅵ","랑고암Ⅵ","융광종 쿠루루코일Ⅵ","융광종 카가치그리브Ⅵ"],skills:"앵화룡의 폭주 · 회피 강화 Lv7 · 불굴의 의지 Lv3 · 회심격 Lv3",core:"삽화-크샬다오라",coreEffect:"속성 대미지 +10%, 파괴 부위에는 18% (S0 한정)",set:"강룡의 폭풍 위엄 2세트 + 삽화의 작염 4세트",options:"회심률 우선 (코어 패시브 영향)",note:"디시 갤러리 가이드에서는 초중반 속성 우선, 동반자 코지로가 언급됨."}},
{name:"케레스",tier:"SS",rarity:"SSR",weapon:"쌍검",element:"용",role:"교란",summary:"연계 추격으로 부위를 계속 흔드는 용 쌍검.",gear:{weapon:"융광종 흡혈의사슬낫Ⅵ (용)",apex:"광영 오트클레르",armor:["융광종 리오하트헬름Ⅵ","융광종 리오하트메일Ⅵ","융광종 기르오스암Ⅵ","쿠루루코일Ⅵ","융광종 쿠루루그리브Ⅵ"],skills:"앵화룡의 폭주 · 연격 강화 Lv7 · 불굴의 의지 Lv3 · 회심격 Lv3",core:"삽화-크샬다오라",coreEffect:"속성 대미지 +10%, 파괴 부위에는 18% (S0 한정)",set:"강룡의 폭풍 위엄 2세트 + 삽화의 파룡 4세트",options:"회심률 우선 (회심↑ 시 몬스터 피격 대미지↑ 패시브)",note:""}},
{name:"헤이즈",tier:"S",rarity:"SSR",weapon:"쌍검",element:"번개",role:"지원",summary:"오의 표식으로 파티 속성 회심 피해를 올리는 지원형. 모험단 상점에서 무료 획득 가능.",gear:{weapon:"광영 오트클레르 (지배자, 속성 선택)",apex:"광영 오트클레르",armor:["융광종 리오하트헬름","융광종 리오하트메일","융광종 기르오스암","쿠루루코일","융광종 쿠루루그리브"],skills:"연격 강화 Lv7 · 회심격 Lv3 · 불굴의 의지 Lv3",core:"메인: 삽화-크샬다오라 / 서브: 삽화-안쟈나프",coreEffect:"크샬다오라: 속성 대미지 +10% / 안쟈나프: 버프 시 전원 +3.5%",set:"메인: 삽화의 용뢰 4세트 + 강룡의 폭풍 위엄 2세트 / 서브: 삽화의 은혜 4세트",options:"회심률 · 번개속성 대미지 보너스",note:"GameWith 한국어 세팅이 없어 영어권 가이드(Game8 등) 기준. 방어구 등급 표기는 미확인."}},
{name:"루카",tier:"S",rarity:"SSR",weapon:"활",element:"번개",role:"돌격",summary:"전광석화 이벤트로 무료 획득. 번개 코팅 관통 화살이 강점.",gear:{weapon:"융광종 비뢰궁이테카가치Ⅵ (번개)",apex:"광익 히포그리프",armor:["융광종 리오하트헬름Ⅵ","융광종 리오하트메일Ⅵ","치치암Ⅵ","융광종 치치코일Ⅵ","레더팬츠Ⅵ"],skills:"앵화룡의 폭주 · 일격 관통 Lv7 · 불굴의 의지 Lv3 · 회심격 Lv3",core:"삽화-크샬다오라",coreEffect:"속성 대미지 +10%, 파괴 부위에는 18% (S0 한정)",set:"강룡의 폭풍 위엄 2세트 + 삽화의 용뢰 4세트",options:"회심률 우선",note:""}},
{name:"페퍼",tier:"S",rarity:"SSR",weapon:"헤비보우건",element:"물",role:"교란",summary:"공중 속사로 안전한 거리에서 화력을 유지하는 물 헤보. GameWith 표기는 ‘페페’.",gear:{weapon:"발킨캐논Ⅵ (수면)",apex:"광벌 바야르",armor:["융광종 가론헬름Ⅵ","치치메일Ⅵ","융광종 쥬라암Ⅵ","치치코일Ⅵ","융광종 가론그리브Ⅵ"],skills:"참조룡의 격동 · 물속성 대미지 UP Lv7 · 축적 준비 Lv3 · 샘솟는 에너지 Lv2",core:"삽화-리오레우스",coreEffect:"오의로 제압 명중 시 전원 대미지 +6%",set:"삽화의 인도 4세트 + 은혜/수호/수어 중 2세트",options:"물속성 대미지·공격력 > 오의 충전 효율",note:"서포트 특화 구성이라 무기는 수면 속성."}},
{name:"아케니아",tier:"A",rarity:"SSR",weapon:"랜스",element:"용",role:"지원",summary:"각오 게이지를 모아 강한 일격과 파티 실드를 주는 랜스 지원형.",gear:{weapon:"흑강의랜스Ⅵ (용)",apex:"광망 커타나",armor:RATH,skills:"앵화룡의 폭주 · 모으기 강화 Lv7 · 불굴의 의지 Lv3 · 회심격 Lv3",core:"삽화-크샬다오라",coreEffect:"속성 대미지 +10%, 파괴 부위에는 18% (S0 한정)",set:"강룡의 폭풍 위엄 2세트 + 삽화의 파룡 4세트",options:"용속성 대미지 보너스 최우선(버프량), 회심률 보조",note:""}},
{name:"엔쇼우",tier:"A",rarity:"SSR",weapon:"대검",element:"용",role:"돌격",summary:"용 대검 딜러. 모험가 연대기 등 무료 획득 경로가 있음.",gear:{weapon:"융광종 괴검라도바르크Ⅵ (용)",apex:"광릉 듀랜달",armor:RATH,skills:"앵화룡의 폭주 · 모으기 강화 Lv7 · 불굴의 의지 Lv3 · 회심격 Lv3",core:"삽화-크샬다오라",coreEffect:"속성 대미지 +10%, 파괴 부위에는 18% (S0 한정)",set:"강룡의 폭풍 위엄 2세트 + 삽화의 파룡 4세트",options:"속성 대미지 + 공격력",note:""}},
{name:"로드",tier:"A",rarity:"SSR",weapon:"해머",element:"얼음",role:"돌격",summary:"유일한 해머 모험가. 무기 회심 -6%를 삽화로 보완.",gear:{weapon:"블로스헤드Ⅵ (얼음, 회심 -6%)",apex:"광향 올리팡",armor:RATH,skills:"앵화룡의 폭주 · 모으기 강화 Lv7 · 불굴의 의지 Lv3 · 회심격 Lv3",core:"삽화-크샬다오라",coreEffect:"속성 대미지 +10%, 파괴 부위에는 18% (S0 한정)",set:"강룡의 폭풍 위엄 2세트 + 삽화의 빙상 4세트",options:"회심률 우선 (무기 -6% 보완)",note:""}},
{name:"폴리오",tier:"A",rarity:"SR",weapon:"랜스",element:"물",role:"돌격",summary:"물 랜스 SR. 초반 파티 빈자리용.",gear:{weapon:"융광종 워터스파이크Ⅵ (물)",apex:"광망 커타나",armor:["융광종 리오하트헬름Ⅵ","융광종 리오하트메일Ⅵ","랑고암Ⅵ","융광종 쿠루루코일Ⅵ","융광종 카가치그리브Ⅵ"],skills:"앵화룡의 폭주 · 회피 강화 Lv7 · 불굴의 의지 Lv3 · 회심격 Lv3",core:"삽화-크샬다오라",coreEffect:"속성 대미지 +10%, 파괴 부위에는 18% (S0 한정)",set:"강룡의 폭풍 위엄 2세트 + 삽화의 수어 4세트",options:"회심률 우선",note:""}},
{name:"매들린",tier:"A",rarity:"SR",weapon:"활",element:"물",role:"지원",summary:"오의·연계기로 버프를 주는 물 활 지원 SR.",gear:{weapon:"합금궁Ⅵ (마비)",apex:"광익 히포그리프",armor:["융광종 가론헬름Ⅵ","치치메일Ⅵ","카가치암Ⅵ","융광종 기에나코일Ⅵ","융광종 가론그리브Ⅵ"],skills:"참조룡의 격동 · 가호 Lv5 · 축적 준비 Lv3 · 물속성 대미지 UP Lv3 · 샘솟는 에너지 Lv2",core:"삽화-푸케푸케",coreEffect:"오의로 회복 시 전원 대미지 +3.5%",set:"삽화의 은혜 4세트 + 인도/수호 2세트",options:"오의 충전 효율 > 물속성 대미지",note:"서포트 특화 구성이라 무기는 마비 속성."}},
{name:"류노스케",tier:"A",rarity:"SR",weapon:"태도",element:"불",role:"지원",summary:"불속성 버프를 주는 태도 지원 SR.",gear:{weapon:"다크시미터Ⅵ (마비)",apex:"광요 주와이외즈",armor:["융광종 가론헬름Ⅵ","본메일Ⅵ","카가치암Ⅵ","우르무코일Ⅵ","융광종 가론그리브Ⅵ"],skills:"참조룡의 격동 · 축적 준비 Lv3 · 체력 회복 Lv3 · 체력 강화 Lv3 · 가호 Lv3",core:"삽화-안쟈나프",coreEffect:"멤버에게 버프 부여 시 전원 대미지 +3.5% (60초)",set:"삽화의 은혜 4세트 + 인도/수호 2세트",options:"오의 충전 효율 최우선",note:"서포트 특화 구성이라 무기는 마비 속성."}},
{name:"브릭스",tier:"A",rarity:"SR",weapon:"대검",element:"번개",role:"교란",summary:"현기증으로 제압을 돕는 대검 교란 SR.",gear:{weapon:"괴검라도바르크Ⅵ (수면)",apex:"광릉 듀랜달",armor:["융광종 가론헬름Ⅵ","융광종 기르오스메일Ⅵ","기르오스암Ⅵ","융광종 기르오스코일Ⅵ","융광종 가론그리브Ⅵ"],skills:"참조룡의 격동 + 도스기르오스의 통솔(세트) · 번개속성 대미지 UP Lv7 · 축적 준비 Lv3",core:"삽화-치치야크",coreEffect:"현기증 연장 + 피격 대미지 +6%",set:"삽화의 인도 4세트 (대안: 용뢰 4, 은혜/수호 2)",options:"번개속성 대미지·공격력 > 오의 충전 효율",note:"서포트 특화 구성이라 무기는 수면 속성."}},
{name:"라야",tier:"B",rarity:"SR",weapon:"쌍검",element:"불",role:"교란",summary:"스토리로 얻는 불 쌍검 SR. 초반용.",gear:{weapon:"다크리퍼Ⅵ (마비)",apex:"광영 오트클레르",armor:["융광종 가론헬름Ⅵ","본메일Ⅵ","카가치암Ⅵ","우르무코일Ⅵ","융광종 가론그리브Ⅵ"],skills:"참조룡의 격동 · 축적 준비 Lv3 · 체력 회복 Lv3 · 체력 강화 Lv3 · 가호 Lv3",core:"삽화-리오레우스",coreEffect:"오의로 제압 명중 시 전원 대미지 +6%",set:"삽화의 인도 4세트 + 은혜/수호 2세트",options:"오의 충전 효율 우선",note:"서포트 특화 구성이라 무기는 마비 속성."}}];

const HERO_WEAPONS=[
{name:"헤비보우건",tier:"SS",final:"파워슈터Ⅵ (범용·불) → 약점 속성 무기로 교체",apex:"광벌 바야르",armor:["융광종 리오하트헬름Ⅵ","융광종 리오하트메일Ⅵ","리오하트암Ⅵ","리오하트코일Ⅵ","융광종 리오하트그리브Ⅵ"],skills:"앵화룡의 폭주 · 장전 강화 Lv7 · 불굴의 의지 Lv3 · 회심격【속성】 Lv3 · 융광활성 Lv1",visage:"코어 크샬다오라 + 강룡 2세트 + 맹력 4세트 (속성 특화 시 해당 속성 4세트)",dealer:"내장탄 → 숙련된 건너 (라이플링 강화는 일반탄 위주 운용 시 교체)",support:"내장탄 → 라이플링 강화. 교란형 섬광 오의 + 철갑유탄 기절, 삽화는 인도/은혜 4세트",note:"주인공 최종 1순위. 모든 탄 사용 가능, 자동 가드로 안정적. 속성별 최종은 지배자 무기 광벌 바야르(속성 선택)."},
{name:"쌍검",tier:"S",final:"흡혈의사슬낫Ⅵ (불) → 약점 속성 쌍검으로 교체",apex:"광영 오트클레르",armor:["융광종 리오하트헬름Ⅵ","융광종 리오하트메일Ⅵ","융광종 기르오스암Ⅵ","쿠루루코일Ⅵ","융광종 쿠루루그리브Ⅵ"],skills:"앵화룡의 폭주 · 연격 강화 Lv7 · 불굴의 의지 Lv3 · 회심격【속성】 Lv3",visage:"코어 크샬다오라 + 강룡 2세트 + 맹력 4세트 (속성 특화 시 해당 속성 4세트)",dealer:"스태미나 강화 → 발놀림 살랑이는 춤사위 (귀인역상은 슈퍼아머 필요 시)",support:"스태미나 강화 → 귀인역상. 지원형 치유 오의, 상태이상(마비 등) 쌍검 + 은혜 4세트",note:"타수가 많아 속성 약점 공략에 강함. 귀인화 스태미나 관리가 핵심."},
{name:"활",tier:"S",final:"융광종 화룡의강궁Ⅵ (불) → 약점 속성 활로 교체",apex:"광익 히포그리프",armor:["융광종 리오하트헬름Ⅵ","융광종 리오하트메일Ⅵ","융광종 우르무암Ⅵ","푸케푸케코일Ⅵ","융광종 기에나그리브Ⅵ"],skills:"앵화룡의 폭주 · 모으기 강사 Lv7 · 불굴의 의지 Lv3 · 회심격【속성】 Lv3",visage:"코어 크샬다오라 + 강룡 2세트 + 맹력 4세트 (속성 특화 시 해당 속성 4세트)",dealer:"심기체 → 활당기기 완력",support:"심기체 → 심신 합일. 지원형 + 마비 활(합금궁 계열) + 은혜 4세트, 오의 충전 우선",note:"스텝 사격으로 모으기 단계 유지가 화력의 핵심."},
{name:"차지액스",tier:"S",final:"융광종 염부 액셀리온Ⅵ (불) → 약점 속성 차지액스로 교체",apex:"광휘 몽토방",armor:["융광종 리오하트헬름Ⅵ","융광종 리오하트메일Ⅵ","융광종 기르오스암Ⅵ","쿠루루코일Ⅵ","융광종 쿠루루그리브Ⅵ"],skills:"앵화룡의 폭주 · 연격 강화 Lv7 · 불굴의 의지 Lv3 · 회심격【속성】 Lv3",visage:"코어 크샬다오라 + 강룡 2세트 + 작염 4세트 (속성 교체 시 해당 속성 4세트)",dealer:"화염병 폭발 → 방패 반격",support:"방패 반격 → 검 자세 회복. 교란형 섬광 오의로 제압 연계, 인도 4세트",note:"속성 대미지 비중이 높아 약점 속성일 때 특히 강함. 조작 난도 높음."},
{name:"해머",tier:"S",final:"쟈나프스트라이크Ⅵ (불, 회심 -3%) → 약점 속성 해머로 교체",apex:"광향 올리팡",armor:RATH,skills:"앵화룡의 폭주 · 모으기 강화 Lv7 · 불굴의 의지 Lv3 · 회심격【속성】 Lv3",visage:"코어 크샬다오라 + 강룡 2세트 + 맹력 4세트 (속성 특화 시 해당 속성 4세트)",dealer:"노도의 내려치기 → 모으기 마스터",support:"모으기 마스터 → 노도의 내려치기. 교란형 + 머리 기절 담당, 인도 4세트",note:"기절로 파티 딜 타이밍을 여는 무기. 회심 마이너스 보완 필요."},
{name:"대검",tier:"A",final:"융광종 레드윙Ⅵ (불) → 약점 속성 대검으로 교체",apex:"광릉 듀랜달",armor:RATH,skills:"앵화룡의 폭주 · 모으기 강화 Lv7 · 불굴의 의지 Lv3 · 회심격【속성】 Lv3",visage:"코어 크샬다오라 + 강룡 2세트 + 맹력 4세트 (속성 특화 시 해당 속성 4세트)",dealer:"집중 모으기 → 대검의 무게",support:"대검의 무게 → 집중 모으기. 교란형 섬광 오의, 꼬리 절단·부위 파괴 담당",note:"한 방 화력과 부위 파괴. 모으기 단계 유지 운용이 중요."},
{name:"태도",tier:"A",final:"융광종 스틸러Ⅵ (얼음) → 약점 속성 태도로 교체",apex:"광요 주와이외즈",armor:["융광종 리오하트헬름Ⅵ","융광종 리오하트메일Ⅵ","레이아암Ⅵ","융광종 디아블로코일Ⅵ","융광종 레이아그리브Ⅵ"],skills:"앵화룡의 폭주 · 발도일섬 Lv7 · 불굴의 의지 Lv3 · 회심격【속성】 Lv3",visage:"코어 크샬다오라 + 강룡 2세트 + 맹력 4세트 (대안 인도/은혜 4세트)",dealer:"거합술【순수】 → 잔심 연기",support:"잔심 연기 → 연기 방출. 지원형 치유 오의 + 은혜 4세트",note:"카운터(간파베기·특수납도) 숙련 시 솔로 강함. 연기 게이지 단계 관리 필수."},
{name:"랜스",tier:"A",final:"융광종 레드테일Ⅵ (불) → 약점 속성 랜스로 교체",apex:"광망 커타나",armor:RATH,skills:"앵화룡의 폭주 · 모으기 강화 Lv7 · 불굴의 의지 Lv3 · 회심격【속성】 Lv3",visage:"코어 크샬다오라 + 강룡 2세트 + 맹력 4세트 (속성 특화 시 해당 속성 4세트)",dealer:"반격의 달인 → 찌르기의 미학",support:"위력 축적 → 반격의 달인. 지원/교란형, 어그로·가드로 파티 보호, 은혜/인도 4세트",note:"가드 성능 최강. 파티에서는 타깃 분산으로 카운터 타이밍이 어려워짐."}];
const HERO_ELEMENTS=[
["불","삽화의 작염 4세트 (약점 부위 명중 시 불속성 +24%)","미도리·프레야·류노스케·라야와 공명","불 약점 몬스터 담당. 범용 최종 무기 다수가 불이라 첫 속성으로 무난"],
["번개","삽화의 용뢰 4세트 (타격마다 번개속성 +5%, 최대 5중첩)","루카·헤이즈·브릭스와 공명","네르기간테 등 번개 약점 대응. 타수 많은 쌍검·활과 궁합 좋음"],
["물","삽화의 수어 4세트","페퍼·매들린·폴리오와 공명","물 파티 빈자리 채우기. 서폿 주인공이면 물+지원형도 후보"],
["얼음","삽화의 빙상 4세트 (명중 시 얼음속성 +24%)","로드·스티리아와 공명","얼음 파트너가 적어 주인공이 채우면 공명이 켜지는 경우가 많음"],
["용","삽화의 파룡 4세트","케레스·엔쇼우·아케니아와 공명","고룡종 대응. 케레스와 함께 용속성 파티 핵심"]];
const HERO_BREAK=[
["돌파 구조","최대 6돌파(깨달음 포인트 180)로 알려져 있어요. 커뮤니티 자료 기준이라 공식 수치는 아니에요. 주인공 재료는 시련 원정에서만 나오고 만능 티켓으로는 못 바꿔요. 시즌 0은 원정 60층까지라 지금은 2돌파 분량이 상한이고, 층이 늘면 3돌파 이상도 열릴 거예요. 2돌이 끝은 아니에요. 돌파마다 포인트 +30이라 30포인트 깨달음을 1돌 1개, 2돌 2개 낄 수 있어요. (GameWith SSR 돌파 공략, 2026-12-17 확인)"],
["딜러(돌격형)일 때","무기별 ★★★★★ 깨달음 2개를 우선 장착(위 무기 카드의 딜러 추천 순서). 타입은 돌격형(관통 오의), 삽화는 크샬다오라 코어+강룡 2+속성/맹력 4, 옵션은 회심률 최우선."],
["서폿(지원/교란형)일 때","깨달음 자체는 무기별 유틸·생존 계열을 먼저(위 카드의 서폿 추천). 타입은 지원형(치유 오의) 또는 교란형(섬광 오의, 비행 몬스터 추락·현기증). 삽화는 은혜 4세트(버프)나 인도 4세트(제압) 코어 안쟈나프/푸케푸케/리오레우스, 옵션은 오의 충전 효율 최우선, 무기는 상태이상(마비·수면) 속성도 후보. 서폿 전용 깨달음 순위는 출처마다 갈려 단정하지 않음."],
["최종 추천 한 줄","하나만 키운다면 헤비보우건+약점 속성 교체가 최종. 딜러는 돌격형+내장탄/숙련된 건너, 서폿은 교란·지원형+내장탄/라이플링 강화에 오의 충전 삽화가 정석."]];

const VISAGE_GUIDE=[
"비용 합계 12 안에서 코어 1개 + 4세트(+2세트)를 맞추는 게 기본이에요.",
"코어 슬롯은 주요 효과가 핵심: 딜러는 크샬다오라(속성 +10%), 버퍼는 안쟈나프/푸케푸케, 제압형은 리오레우스/치치야크.",
"메인 옵션은 얻을 때 고정되고 레벨 따라 올라요. 서브 옵션은 채색으로 무작위로 붙으니 속성 대미지 → 회심률 → (서폿은) 오의 충전 순으로 고르세요.",
"채색은 자주 쓰는 모험가 핵심 삽화부터 하세요. 전설 삽화 파밍은 삽화집 18레벨부터가 좋아요.",
"직접 잡는 딜러는 강룡 2세트 + 속성 4세트, 서브·서폿은 은혜 4세트(버퍼)나 인도 4세트(제압) + 오의 충전 2세트가 정석이에요.",
"백련의 증표 랭크가 높으면 코어 삽화가 세트 효과에서 2개로 쳐줘요."];
const VISAGE_SETS=[
["삽화의 작염","불속성 대미지 소폭 증가","약점 부위 명중 시 불속성 대미지 +24% (20초)"],
["삽화의 빙상","얼음속성 대미지 소폭 증가","명중 시 얼음속성 대미지 +24% (8초)"],
["삽화의 용뢰","번개속성 대미지 소폭 증가","대미지 시 번개속성 대미지 +5% 중첩 (최대 5)"],
["삽화의 수어","물속성 대미지 소폭 증가","물속성 화력 강화 (세부 수치는 인게임 확인)"],
["삽화의 파룡","용속성 대미지 소폭 증가","용속성 화력 강화 (세부 수치는 인게임 확인)"],
["삽화의 맹력","물리 대미지 소폭 증가","회심격 발생 시 물리 대미지 +12% (60초)"],
["삽화의 은혜","버프 관련 강화","버프 부여 시 전원 대미지 +6.5% (60초)"],
["삽화의 인도","오의 충전 효율 +5%","오의 제압 후 멤버 오의마다 전원 대미지 +2.2% 중첩"],
["삽화의 수호","생존 강화","피격 경감 계열 (세부 수치는 인게임 확인)"],
["강룡의 폭풍 위엄","속성 대미지 +3%, 제압 시 10% (S0 한정)","-"]];
const SOURCES=[
["MHO 과금 플래너 (과금 효율표)","https://grasscat1204.github.io/MHO-calculator/"],
["GameWith 주인공 무기 티어·깨달음","https://gamewith.ai/monster-hunter-outlanders/ko/articles/main-character-build"],
["GameWith SSR 돌파와 깨달음","https://gamewith.ai/monster-hunter-outlanders/ko/articles/ssr-dupes-and-insights"],
["GameWith 무기별 최강 장비","https://gamewith.ai/monster-hunter-outlanders/ko/articles/best-builds"],
["GameWith 활 최강 장비","https://gamewith.ai/monster-hunter-outlanders/ko/articles/best-bow-builds"],
["GameWith 일일·주간 체크리스트","https://gamewith.ai/monster-hunter-outlanders/ko/articles/daily-and-weekly-checklist"],
["GameWith 최신 업데이트·로드맵","https://gamewith.ai/monster-hunter-outlanders/ko/articles/latest-update"],
["GameWith 뽑기 확률·천장","https://gamewith.ai/monster-hunter-outlanders/ko/articles/gacha-rates-and-pity"],
["GameWith 삽화 가이드","https://gamewith.ai/monster-hunter-outlanders/ko/articles/visage-guide"],
["Game8 일일·주간 가이드","https://game8.co/games/Monster-Hunter-Outlanders/archives/618329"],
["GameNavi 이벤트 정리","https://gamenavi.net/monster-hunter-outlanders/guides/events/"],
["디시인사이드 몬헌 아웃랜더스 갤러리","https://gall.dcinside.com/mgallery/board/lists/?id=mhmobile"],
["디시 개념글 헤보 세팅 정리","https://gall.dcinside.com/mgallery/board/view/?id=mhmobile&no=22878"],
["디시 개념글 융광+속성7 세팅","https://gall.dcinside.com/mgallery/board/view/?id=mhmobile&no=21494"]];

// 몬스터 도감 (2026-12-17 확인: GameWith 몬스터 목록, 카제나 약점표 2026-11-20 갱신)
// name, kind(일반/아종/융광종/고룡종), shape(아이콘 형태), weak(약점 속성), status(잘 듣는 상태이상), parts(파괴 부위), mats(부위 파괴 소재), note
const MONSTERS=[
{name:"도스쟈그라스",kind:"일반",shape:"fanged",weak:"불",status:"독·수면·마비·폭파·기절",parts:"머리·앞다리·배",mats:"머리: 도스쟈그라스 갈기 / 앞다리: 발톱 / 배: 가죽",note:"상태이상이 다 잘 들어가는 초반 상대."},
{name:"쿠루루야크",kind:"일반",shape:"bird",weak:"물",status:"-",parts:"머리·앞다리",mats:"머리: 부리 / 앞다리: 깃털",note:"돌을 들고 있을 땐 앞다리보다 머리를 노리세요."},
{name:"푸케푸케",kind:"일반",shape:"bird",weak:"번개",status:"수면·마비",parts:"머리·날개·몸통·꼬리",mats:"머리: 주머니 / 날개: 깃털 / 몸통: 갑각 / 꼬리: 꼬리",note:"독 브레스 주의. 머리 파괴로 독이 약해져요."},
{name:"도스기르오스",kind:"일반",shape:"fanged",weak:"물",status:"수면",parts:"머리·앞다리·꼬리",mats:"머리: 두건 / 앞다리: 가죽 / 꼬리: 꼬리",note:"마비 공격 주의. 수면이 잘 들어가요."},
{name:"볼보로스",kind:"일반",shape:"brute",weak:"불 (진흙 부위는 물)",status:"독·마비·폭파",parts:"머리·앞다리·뒷다리·꼬리",mats:"머리: 두피 / 앞다리: 발톱 / 몸통: 갑각",note:"진흙이 붙은 부위는 물, 떨어진 몸통은 불. 진흙부터 털어내세요."},
{name:"쥬라토도스",kind:"일반",shape:"piscine",weak:"번개 (진흙 시 물)",status:"기절",parts:"머리·꼬리",mats:"머리·꼬리 소재",note:"진흙을 두르면 머리에 탄이 덜 들어가요."},
{name:"안쟈나프",kind:"일반",shape:"brute",weak:"물",status:"-",parts:"머리·뒷다리·꼬리",mats:"머리: 코뼈 / 뒷다리: 비늘 / 꼬리: 꼬리",note:"머리가 약점. 화염 브레스 전 코가 부풀어요."},
{name:"토비카가치",kind:"일반",shape:"fanged",weak:"없음 (불·물·얼음 무난)",status:"독",parts:"머리·앞다리·몸통·꼬리",mats:"머리·꼬리: 축전기 / 앞다리: 발톱 / 몸통: 모피",note:"최고 약점 속성이 없어요. 꼬리가 제일 잘 들어가요."},
{name:"치치야크",kind:"일반",shape:"bird",weak:"번개·얼음",status:"-",parts:"발광기관(머리)",mats:"머리: 발광기관",note:"발광기관을 부수면 섬광을 못 써요."},
{name:"파오우르무",kind:"일반",shape:"flying",weak:"불",status:"폭파·기절",parts:"머리·목주머니",mats:"머리·목주머니 소재",note:"목주머니가 부풀면 약점. 찌르면 바람이 빠져요."},
{name:"레이기에나",kind:"일반",shape:"flying",weak:"번개",status:"독",parts:"머리·날개·꼬리",mats:"머리·날개·꼬리 소재",note:"날개를 부수면 비행이 약해져요."},
{name:"오도가론",kind:"일반",shape:"fanged",weak:"얼음",status:"마비",parts:"머리·앞다리·뒷다리·꼬리",mats:"머리: 송곳니 / 앞다리: 발톱 / 뒷다리: 힘줄 / 꼬리: 꼬리",note:"속도가 빨라 마비로 묶으면 편해요."},
{name:"라도발킨",kind:"일반",shape:"brute",weak:"용",status:"폭파",parts:"턱·몸통·꼬리",mats:"머리·꼬리: 기름갑각 / 몸통: 갑각 / 뒷다리: 비룡 골수",note:"뼈 갑옷을 부수면 육질이 부드러워져요."},
{name:"리오레이아",kind:"일반",shape:"flying",weak:"용",status:"기절",parts:"머리·날개·몸통·꼬리",mats:"머리: 갑각 / 날개: 날개막 / 몸통: 비늘 / 꼬리: 가시",note:"꼬리 서머솔트 독 주의. 꼬리 절단하면 독이 약해져요."},
{name:"리오레이아 아종",kind:"아종",shape:"flying",weak:"용",status:"기절",parts:"머리·날개·몸통·꼬리",mats:"머리: 갑각 / 날개: 날개막 / 몸통: 비늘 / 꼬리: 가시",note:"원종보다 공격이 거칠어요. 약점은 같아요."},
{name:"리오레우스",kind:"일반",shape:"flying",weak:"용",status:"-",parts:"머리·날개·몸통·꼬리",mats:"머리: 갑각 / 날개: 날개막 / 몸통: 비늘 / 꼬리: 꼬리",note:"머리가 약점. 날개 파괴로 비행 시간이 줄어요."},
{name:"디아블로스",kind:"일반",shape:"flying",weak:"얼음",status:"마비",parts:"머리(뿔)·배·날개",mats:"머리: 뿔 / 배·날개 소재",note:"배가 약점. 뿔은 타격·탄으로 부수세요."},
{name:"디아블로스 아종",kind:"아종",shape:"flying",weak:"얼음",status:"마비",parts:"머리(뿔)·배·날개",mats:"머리: 뿔 / 배·날개 소재",note:"원종보다 돌진이 잦아요."},
{name:"크샬다오라",kind:"고룡종",shape:"elder",weak:"번개",status:"독·폭파",parts:"머리·앞다리·꼬리",mats:"머리·앞다리·꼬리 소재",note:"독을 걸면 바람 갑옷이 약해져요. 포획 불가."},
{name:"루가 에알다",kind:"고룡종",shape:"elder",weak:"불·얼음",status:"폭파",parts:"머리·날개·앞다리·꼬리",mats:"머리·날개·앞다리·꼬리 소재",note:"꼬리는 참격이 제일 잘 들어가요. 포획 불가."},
{name:"네르기간테",kind:"고룡종",shape:"elder",weak:"번개·용 (자료마다 갈림)",status:"-",parts:"머리·앞다리",mats:"머리·앞다리 소재",note:"이벤트 몬스터. 흰 가시를 부수면 위험한 패턴이 끊겨요. 약점은 인게임 도감을 확인하세요."},
{name:"융광종 도스쟈그라스",kind:"융광종",shape:"fanged",weak:"불",status:"독·수면·마비·폭파·기절",parts:"배 (융광 약점 부위)",mats:"배 소재",note:"배를 부수면 융광 폭주가 풀려요."},
{name:"융광종 쿠루루야크",kind:"융광종",shape:"bird",weak:"물",status:"-",parts:"머리·앞다리",mats:"머리: 부리 / 앞다리: 깃털",note:"앞다리는 타격이 잘 들어가요."},
{name:"융광종 푸케푸케",kind:"융광종",shape:"bird",weak:"번개",status:"수면·마비",parts:"머리",mats:"머리 소재",note:"머리가 융광 약점 부위예요."},
{name:"융광종 도스기르오스",kind:"융광종",shape:"fanged",weak:"용",status:"수면",parts:"머리",mats:"머리 소재",note:"원종과 달리 약점이 용으로 바뀌어요."},
{name:"융광종 볼보로스",kind:"융광종",shape:"brute",weak:"불",status:"독·마비·폭파",parts:"머리·앞다리",mats:"머리·앞다리 소재",note:"진흙 부위는 잘 안 들어가요. 털어낸 뒤 공격하세요."},
{name:"융광종 쥬라토도스",kind:"융광종",shape:"piscine",weak:"얼음",status:"기절",parts:"머리·몸통",mats:"머리·몸통 소재",note:"원종과 달리 약점이 얼음이에요."},
{name:"융광종 안쟈나프",kind:"융광종",shape:"brute",weak:"물",status:"-",parts:"머리",mats:"머리 소재",note:"머리가 융광 약점 부위예요."},
{name:"융광종 토비카가치",kind:"융광종",shape:"fanged",weak:"물",status:"독",parts:"꼬리",mats:"꼬리 소재",note:"원종과 달리 물 약점이 생겨요."},
{name:"융광종 치치야크",kind:"융광종",shape:"bird",weak:"용",status:"-",parts:"발광기관(머리)",mats:"머리: 발광기관",note:"원종과 달리 약점이 용이에요."},
{name:"융광종 파오우르무",kind:"융광종",shape:"flying",weak:"불",status:"폭파·기절",parts:"머리·목주머니",mats:"머리·목주머니 소재",note:"목주머니가 약점 부위예요."},
{name:"융광종 레이기에나",kind:"융광종",shape:"flying",weak:"불",status:"독",parts:"머리·날개",mats:"머리·날개 소재",note:"원종과 달리 약점이 불로 바뀌어요."},
{name:"융광종 오도가론",kind:"융광종",shape:"fanged",weak:"얼음",status:"마비",parts:"머리·앞다리",mats:"머리·앞다리 소재",note:"앞다리는 참격이 잘 들어가요."},
{name:"융광종 라도발킨",kind:"융광종",shape:"brute",weak:"용",status:"폭파",parts:"머리·몸통",mats:"머리·몸통 소재",note:"몸통까지 부수면 육질이 부드러워져요."},
{name:"융광종 리오레이아",kind:"융광종",shape:"flying",weak:"번개",status:"기절",parts:"머리·꼬리",mats:"머리·꼬리 소재",note:"원종과 달리 약점이 번개예요."},
{name:"융광종 리오레이아 아종",kind:"융광종",shape:"flying",weak:"용",status:"기절",parts:"머리·꼬리",mats:"머리·꼬리 소재",note:"아종 융광종은 약점이 용 그대로예요."},
{name:"융광종 리오레우스",kind:"융광종",shape:"flying",weak:"번개",status:"-",parts:"머리",mats:"머리 소재",note:"원종과 달리 약점이 번개예요. 머리는 타격이 잘 들어가요."},
{name:"융광종 디아블로스",kind:"융광종",shape:"flying",weak:"얼음",status:"마비",parts:"머리·배",mats:"머리·배 소재",note:"배가 약점 부위예요."},
{name:"융광종 디아블로스 아종",kind:"융광종",shape:"flying",weak:"얼음",status:"마비",parts:"머리·배",mats:"머리·배 소재",note:"배가 약점 부위예요."}];
SOURCES.push(["GameWith 몬스터 목록","https://gamewith.ai/monster-hunter-outlanders/ko/monsters"],
["카제나 몬스터 약점표","https://kazena.co.kr/monster-hunter-outlanders/monsters"],
["GameWith 부위 파괴 가이드","https://gamewith.ai/monster-hunter-outlanders/en/articles/part-breaks"]);

// 몬스터 이미지: GameWith 도감 원본 URL 연결 (2026-12-17 확인, © CAPCOM / Proxima Beta)
const MON_IMG={"도스쟈그라스":"https://img.gamewith.jp/img/16be125fa99173dfb07440c973906a51.png","토비카가치":"https://img.gamewith.jp/img/2d4ec8f82af2e2e3d2518b17a44b24a8.png","도스기르오스":"https://img.gamewith.jp/img/b132dfb1a241b6d7e618793f55e6ba93.png","오도가론":"https://img.gamewith.jp/img/83acec41671751f939ee3951e972b513.png","쿠루루야크":"https://img.gamewith.jp/img/c57b0dc4dc4036445ea14635d0e07a8f.png","푸케푸케":"https://img.gamewith.jp/img/f4f663c734ac918b4f7040f03f5bad55.png","치치야크":"https://img.gamewith.jp/img/f8f2420a3ec34c96bb2cccfaa212d3ff.png","볼보로스":"https://img.gamewith.jp/img/8f814b5c783b6f49fda91270a5dc4a77.png","안쟈나프":"https://img.gamewith.jp/img/20375c4ac24f453788046399b5f8380d.png","라도발킨":"https://img.gamewith.jp/img/25226e257b8dccd218b9b17d059ea938.png","리오레이아":"https://img.gamewith.jp/img/563c1576edc576e7d77234875a1bbbb4.png","리오레이아 아종":"https://img.gamewith.jp/img/dbbbcc9c60e5eb21f7df400f198d508e.png","리오레우스":"https://img.gamewith.jp/img/e4e63d2fb80b27c23ed77184cb0ffe12.png","디아블로스":"https://img.gamewith.jp/img/581bb30b4fe2313da543aaa6541539cb.png","디아블로스 아종":"https://img.gamewith.jp/img/55b7be62dc5e830b1efc639906eabc98.png","파오우르무":"https://img.gamewith.jp/img/41da3e57e41f84f9ddef6693b332ff11.png","레이기에나":"https://img.gamewith.jp/img/ab9173870746e9ccf7ce5b6407cbb0d4.png","쥬라토도스":"https://img.gamewith.jp/img/544fb9e93a09214cc3b1664dfa6cb7ec.png","융광종 도스쟈그라스":"https://img.gamewith.jp/img/ba4091a2e1e5980a73c3e94e5ea40388.png","융광종 쿠루루야크":"https://img.gamewith.jp/img/c4b940ce9029b155bb5ba583881f990e.png","융광종 푸케푸케":"https://img.gamewith.jp/img/0f6ab52f941632681937548882cfa5d5.png","융광종 쥬라토도스":"https://img.gamewith.jp/img/f34cec55f94c5640ffafede1cdbc2383.png","융광종 볼보로스":"https://img.gamewith.jp/img/9315eb6ab996ef467c637e4bd17dd2e4.png","융광종 안쟈나프":"https://img.gamewith.jp/img/aa809517b50c482cd80e9bf0de700252.png","융광종 리오레이아":"https://img.gamewith.jp/img/325d249dbba5c597ae66df831c7855bf.png","융광종 디아블로스":"https://img.gamewith.jp/img/52144cd38e28b846f02f0216fc825d66.png","융광종 레이기에나":"https://img.gamewith.jp/img/010b8204936659db2c179d3d4233bde5.png","융광종 파오우르무":"https://img.gamewith.jp/img/75bce4b6ac4b2293862afc5a5d68dc96.png","융광종 리오레우스":"https://img.gamewith.jp/img/05c108fc3d4072be0ed525f416aef83b.png","크샬다오라":"https://img.gamewith.jp/img/26d8fe023175fa55d6e55f909cfc155a.png","네르기간테":"https://img.gamewith.jp/img/48747e0839e4b762fdedc76690d5e706.png","융광종 리오레이아 아종":"https://img.gamewith.jp/img/498d60f734518b44d0c3bb6616ff28ba.png","융광종 디아블로스 아종":"https://img.gamewith.jp/img/9c42e283a7da696a805247ee0122aae7.png","융광종 라도발킨":"https://img.gamewith.jp/img/98622936eac225a54ead3ce53c3b127d.png","융광종 도스기르오스":"https://img.gamewith.jp/img/c2ac4aae99d3ef8c9bbe18d7947bb319.png","융광종 토비카가치":"https://img.gamewith.jp/img/af132cd3548e085c19b53ba831453656.png","융광종 치치야크":"https://img.gamewith.jp/img/e1c78baf29aae45ae6e4d1b513f34b21.png","융광종 오도가론":"https://img.gamewith.jp/img/ff5a0919a58e9ffba0821a2cb242b7f2.png","루가 에알다":"https://img.gamewith.jp/img/32ec5fea3e2f8a3107735420290e708c.png"};
SOURCES.push(["몬스터 이미지 출처 GameWith 도감","https://gamewith.ai/monster-hunter-outlanders/ko/monsters"]);
// 모험가 일러스트 (GameWith 모험가 목록 원본 URL 연결, © CAPCOM/Proxima Beta)
const CHAR_IMG={
"프레야":"https://img.gamewith.jp/img/1f90476b408f5c2c78cbc1cc41180515.png",
"스티리아":"https://img.gamewith.jp/img/95c6e406fde04c5704cc1c82ef3e08bc.png",
"미도리":"https://img.gamewith.jp/img/9d1497be7cea177f0a21aca743a2121a.png",
"케레스":"https://img.gamewith.jp/img/12a98419be010ebfecf5586c86192438.png",
"헤이즈":"https://img.gamewith.jp/img/47f5a8ce3326ec59d6b59fe4cf19d449.jpg",
"루카":"https://img.gamewith.jp/img/9e4000429ded9c44b30801954d0d8b72.png",
"페퍼":"https://img.gamewith.jp/img/0587e356a64cd6c2c6cf3177ce92b2db.png",
"아케니아":"https://img.gamewith.jp/img/21c5ee258e8939517b09a0dc879cb345.png",
"엔쇼우":"https://img.gamewith.jp/img/277c2b6488f8e643d90924cfba3feb7a.png",
"로드":"https://img.gamewith.jp/img/2f27ad2ae451a139897535bab08a2204.png",
"폴리오":"https://img.gamewith.jp/img/43a43cfcf16d501ccb28ffdfb09811b0.png",
"매들린":"https://img.gamewith.jp/img/7f066202ea8e4192737ab4032d52e86a.png",
"류노스케":"https://img.gamewith.jp/img/14dcb977934d9922a1d297a23f61c228.png",
"브릭스":"https://img.gamewith.jp/img/acf40125ac8531df471d64c15aaa7799.png",
"라야":"https://img.gamewith.jp/img/44bdfe618d56832ab23b27546f9224c8.png"};
SOURCES.push(["모험가 이미지 출처 GameWith 모험가 목록","https://gamewith.ai/monster-hunter-outlanders/ko/adventurers"]);
// 부위별 육질 (Game8 부위별 표 기준, ◎ 가장 잘 들어감 ○ 잘 들어감 △ 덜 들어감, 2026-12-17 확인)
const MON_HITZ={
"도스쟈그라스":{slash:"머리◎ 배◎ 앞다리○",blunt:"머리◎ 배◎ 앞다리○",shot:"머리◎ 배◎ 앞다리○"},
"쿠루루야크":{slash:"머리◎",blunt:"머리◎",shot:"머리◎"},
"푸케푸케":{slash:"머리◎ 날개○ 꼬리○",blunt:"머리◎ 날개○ 꼬리○",shot:"머리◎ 날개○ 꼬리○"},
"도스기르오스":{slash:"머리◎ 앞다리○ 꼬리○",blunt:"머리◎ 앞다리○ 꼬리○",shot:"머리◎ 앞다리○ 꼬리△"},
"볼보로스":{slash:"앞다리◎ 꼬리○",blunt:"앞다리◎ 꼬리○",shot:"앞다리◎ 꼬리○",note:"진흙 상태에서는 앞다리·꼬리 모두 △. 진흙부터 털어내세요."},
"쥬라토도스":{slash:"머리◎ 꼬리◎",blunt:"머리◎ 꼬리◎",shot:"머리◎ 꼬리○",note:"진흙 상태에서는 머리 탄이 ○로 떨어져요."},
"안쟈나프":{slash:"머리◎ 꼬리○",blunt:"머리◎ 꼬리○",shot:"머리◎ 꼬리○"},
"토비카가치":{slash:"꼬리◎ 머리○",blunt:"꼬리◎ 머리○",shot:"꼬리◎ 머리○"},
"오도가론":{slash:"머리◎ 앞다리○ 꼬리○",blunt:"머리◎ 앞다리○ 꼬리○",shot:"머리◎ 앞다리○ 꼬리○"},
"리오레우스":{slash:"머리◎ 날개○ 꼬리○",blunt:"머리◎ 날개○ 꼬리○",shot:"머리◎ 날개○ 꼬리○"},
"리오레이아":{slash:"머리◎ 날개○ 꼬리○",blunt:"머리◎ 날개○ 꼬리○",shot:"머리◎ 날개○ 꼬리○"},
"디아블로스":{slash:"배◎ 머리○ 날개○",blunt:"머리◎ 배◎ 날개△",shot:"날개◎ 배○ 머리○"},
"네르기간테":{slash:"앞다리◎ 머리○",blunt:"머리◎ 앞다리○",shot:"앞다리○ 머리○",note:"흰 가시(재생) 상태에서는 앞다리·머리 모두 ◎, 검은 가시(경화)에서는 △라 튕겨요."},
"치치야크":{slash:"발광기관◎",blunt:"발광기관◎",shot:"발광기관◎"},
"파오우르무":{slash:"목주머니◎ 머리○",blunt:"목주머니◎ 머리○",shot:"목주머니◎ 머리○"},
"레이기에나":{slash:"머리◎ 날개○ 꼬리○",blunt:"머리◎ 날개○ 꼬리○",shot:"머리◎ 날개○ 꼬리○"},
"라도발킨":{slash:"머리◎ 뒷다리○",blunt:"머리◎ 뒷다리○",shot:"머리◎ 뒷다리○"},
"크샬다오라":{slash:"머리◎ 꼬리○ 앞다리○",blunt:"머리◎ 꼬리○ 앞다리○",shot:"꼬리◎ 머리○ 앞다리○"}};
SOURCES.push(["부위별 육질 출처 Game8 몬스터 공략","https://game8.jp/mhoutlanders/"]);

const HERO_BUILDS={"헤비보우건": {"불": {"weapon": "파워슈터Ⅵ", "armor": ["융광종 리오하트헬름Ⅴ", "융광종 리오하트메일Ⅴ", "융광종 리오레우스암Ⅴ", "쟈나프코일Ⅴ", "융광종 리오레우스그리브Ⅴ"], "skills": "불속성 대미지 UP Lv7 · 장전 강화 · 회심격【속성】 Lv3 · 불굴의 의지 Lv3 · 융광활성 Lv1", "visage": "코어 크샬다오라 + 강룡 2세트 + 작염 4세트", "src": "디시 개념글 확인"}, "물": {"weapon": "융광종 워터캐논Ⅵ", "armor": ["융광종 리오하트헬름Ⅴ", "융광종 리오하트메일Ⅴ", "융광종 쥬라암Ⅴ", "치치코일Ⅴ", "융광종 치치그리브Ⅴ"], "skills": "물속성 대미지 UP Lv7 · 장전 강화 · 회심격【속성】 Lv3 · 불굴의 의지 Lv3 · 융광활성 Lv1", "visage": "코어 크샬다오라 + 강룡 2세트 + 수어 4세트", "src": "디시 개념글 확인"}, "번개": {"weapon": "융광종 카가치의사자Ⅵ", "armor": ["카가치헬름Ⅴ", "왕풍뎅이토락스Ⅴ (킹비트페트)", "기르오스암Ⅴ", "융광종 기르오스코일Ⅴ", "융광종 리오하트그리브Ⅴ"], "skills": "번개속성 대미지 UP Lv7 · 장전 강화 Lv6 (회심격 Lv3 불가)", "visage": "코어 크샬다오라 + 강룡 2세트 + 용뢰 4세트", "note": "탄 구성 관통 11 · 산탄 11 · 철갑 5 · 참렬 6. 아르마데스테리오가 아니라 융광종 카가치의사자를 써요.", "src": "디시 개념글 확인"}, "얼음": {"weapon": "로제테스Ⅵ", "armor": ["융광종 기에나헬름Ⅴ", "킹비트페트Ⅴ (왕풍뎅이토락스)", "기에나암Ⅴ", "체인벨트Ⅴ", "융광종 리오하트그리브Ⅴ"], "skills": "얼음속성 대미지 UP Lv7 · 장전 강화 Lv6", "visage": "코어 크샬다오라 + 강룡 2세트 + 빙상 4세트", "note": "빙결 헤보는 디시 개념글에서 비추 평가예요. 얼음이 꼭 필요할 때만 이 구성을 보세요.", "src": "디시 개념글 확인"}, "용": {"weapon": "용골포Ⅵ", "armor": ["융광종 리오하트헬름Ⅴ", "융광종 리오하트메일Ⅴ", "타로스암Ⅴ", "디아네로코일Ⅴ", "본그리브Ⅴ"], "skills": "용속성 대미지 UP Lv7 · 회심격【속성】 Lv3 · 불굴의 의지 Lv3 · 융광활성 Lv1", "visage": "코어 크샬다오라 + 강룡 2세트 + 파룡 4세트", "apexNote": "지배자 무기 광벌 바야르 (용 속성 선택)가 0순위 권장 — 만들 수 있으면 용골포보다 먼저예요", "stages": [["디아네로 제작 전", ["우르므헬름Ⅴ", "디아블로메일Ⅴ", "타로스암Ⅴ", "모험가코일Ⅴ", "본그리브Ⅴ"], "용속성 대미지 UP Lv7 · 발리스타 Lv4"], ["디아네로 제작 후", ["융광종 리오하트헬름Ⅴ", "융광종 리오하트메일Ⅴ", "타로스암Ⅴ", "디아네로코일Ⅴ", "본그리브Ⅴ"], "용속성 대미지 UP Lv7 · 회심격【속성】 Lv3 · 불굴의 의지 Lv3 · 융광활성 Lv1"]], "src": "디시 개념글 확인"}}, "쌍검": {"불": {"weapon": "흡혈의사슬낫Ⅵ", "armor": ["융광종 리오하트헬름Ⅴ", "융광종 리오하트메일Ⅴ", "융광종 리오레우스암Ⅴ", "쟈나프코일Ⅴ", "융광종 리오레우스그리브Ⅴ"], "skills": "불속성 대미지 UP Lv7 · 귀인의 수라", "visage": "코어 크샬다오라 + 강룡 2세트 + 작염 4세트"}, "물": {"weapon": "융광종 슈람해체트Ⅵ", "armor": ["융광종 리오하트헬름Ⅴ", "융광종 리오하트메일Ⅴ", "융광종 쥬라암Ⅴ", "치치코일Ⅴ", "융광종 치치그리브Ⅴ"], "skills": "물속성 대미지 UP Lv7 · 귀인의 수라", "visage": "코어 크샬다오라 + 강룡 2세트 + 수어 4세트"}, "번개": {"weapon": "융광종 듀얼데스테리오Ⅵ", "armor": ["카가치헬름Ⅴ", "오도가론메일Ⅴ", "기르오스암Ⅴ", "융광종 기르오스코일Ⅴ", "쿠루루그리브Ⅴ"], "skills": "번개속성 대미지 UP Lv7 · 귀인의 수라", "visage": "코어 크샬다오라 + 강룡 2세트 + 용뢰 4세트"}, "얼음": {"weapon": "융광종 프리즈체인Ⅵ", "armor": ["융광종 쿠루루헤드Ⅴ", "하이메탈메일Ⅴ", "레이기에나암Ⅴ", "융광종 오도가론코일Ⅴ", "하이메탈그리브Ⅴ"], "skills": "얼음속성 대미지 UP Lv7 · 귀인의 수라", "visage": "코어 크샬다오라 + 강룡 2세트 + 빙상 4세트"}, "용": {"weapon": "융광종 흡혈의사슬낫Ⅵ", "armor": ["융광종 쿠루루헤드Ⅴ", "디아블로스메일Ⅴ", "호넷타우르암Ⅴ", "융광종 오도가론코일Ⅴ", "본그리브Ⅴ"], "skills": "용속성 대미지 UP Lv7 · 귀인의 수라", "visage": "코어 크샬다오라 + 강룡 2세트 + 파룡 4세트"}}, "활": {"불": {"weapon": "융광종 화룡의강궁Ⅵ", "armor": ["융광종 리오하트헬름Ⅴ", "융광종 리오하트메일Ⅴ", "융광종 리오레우스암Ⅴ", "쟈나프코일Ⅴ", "융광종 리오레우스그리브Ⅴ"], "skills": "불속성 대미지 UP Lv7 · Bow Skill Boost", "visage": "코어 크샬다오라 + 강룡 2세트 + 작염 4세트"}, "물": {"weapon": "융광종 워터슛Ⅵ", "armor": ["융광종 리오하트헬름Ⅴ", "융광종 리오하트메일Ⅴ", "융광종 쥬라암Ⅴ", "치치코일Ⅴ", "융광종 치치그리브Ⅴ"], "skills": "물속성 대미지 UP Lv7 · Bow Skill Boost", "visage": "코어 크샬다오라 + 강룡 2세트 + 수어 4세트"}, "번개": {"weapon": "융광종 비뢰궁이테카가치Ⅵ", "armor": ["카가치헬름Ⅴ", "융광종 기르오스메일Ⅴ", "융광종 카가치암Ⅴ", "카가치코일Ⅴ", "융광종 푸케그리브Ⅴ"], "skills": "번개속성 대미지 UP Lv7 · Bow Skill Boost", "visage": "코어 크샬다오라 + 강룡 2세트 + 용뢰 4세트"}, "얼음": {"weapon": "융광종 펀라이크Ⅵ", "armor": ["푸케후드Ⅴ", "하이메탈메일Ⅴ", "레이기에나암Ⅴ", "체인메일벨트Ⅴ", "융광종 푸케그리브Ⅴ"], "skills": "얼음속성 대미지 UP Lv7 · Bow Skill Boost", "visage": "코어 크샬다오라 + 강룡 2세트 + 빙상 4세트"}, "용": {"weapon": "로제스애로우Ⅵ", "armor": ["푸케후드Ⅴ", "디아블로스메일Ⅴ", "호넷타우르암Ⅴ", "융광종 카가치코일Ⅴ", "본그리브Ⅴ"], "skills": "용속성 대미지 UP Lv7 · Bow Skill Boost", "visage": "코어 크샬다오라 + 강룡 2세트 + 파룡 4세트"}}, "차지액스": {"불": {"weapon": "융광종 염부 액셀리온Ⅵ", "armor": ["융광종 리오하트헬름Ⅴ", "융광종 리오하트메일Ⅴ", "융광종 리오레우스암Ⅴ", "쟈나프코일Ⅴ", "융광종 리오레우스그리브Ⅴ"], "skills": "불속성 대미지 UP Lv7 · Morph Boost", "visage": "코어 크샬다오라 + 강룡 2세트 + 작염 4세트"}, "물": {"weapon": "융광종 딥슈람Ⅵ", "armor": ["융광종 리오하트헬름Ⅴ", "융광종 리오하트메일Ⅴ", "융광종 쥬라암Ⅴ", "치치코일Ⅴ", "융광종 치치그리브Ⅴ"], "skills": "물속성 대미지 UP Lv7 · Morph Boost", "visage": "코어 크샬다오라 + 강룡 2세트 + 수어 4세트"}, "번개": {"weapon": "융광종 카가치의팔Ⅵ", "armor": ["본헬름Ⅴ", "융광종 기르오스메일Ⅴ", "기르오스암Ⅴ", "융광종 기르오스코일Ⅴ", "루가 에알다 리졸브Ⅴ"], "skills": "번개속성 대미지 UP Lv7 · Morph Boost", "visage": "코어 크샬다오라 + 강룡 2세트 + 용뢰 4세트"}, "얼음": {"weapon": "융광종 기가프로스트Ⅵ", "armor": ["본헬름Ⅴ", "하이메탈메일Ⅴ", "레이기에나암Ⅴ", "체인메일벨트Ⅴ", "루가 에알다 리졸브Ⅴ"], "skills": "얼음속성 대미지 UP Lv7 · Morph Boost", "visage": "코어 크샬다오라 + 강룡 2세트 + 빙상 4세트"}, "용": {"weapon": "융광종 증오의불꽃Ⅵ", "armor": ["본헬름Ⅴ", "디아블로스메일Ⅴ", "호넷타우르암Ⅴ", "하이메탈코일Ⅴ", "본그리브Ⅴ"], "skills": "용속성 대미지 UP Lv7 · Morph Boost", "visage": "코어 크샬다오라 + 강룡 2세트 + 파룡 4세트"}}, "해머": {"불": {"weapon": "쟈나프스트라이크Ⅵ", "armor": ["융광종 리오하트헬름Ⅴ", "융광종 리오하트메일Ⅴ", "융광종 리오레우스암Ⅴ", "쟈나프코일Ⅴ", "융광종 리오레우스그리브Ⅴ"], "skills": "불속성 대미지 UP Lv7 · Intimidation", "visage": "코어 크샬다오라 + 강룡 2세트 + 작염 4세트"}, "물": {"weapon": "융광종 워터배시Ⅵ", "armor": ["융광종 리오하트헬름Ⅴ", "융광종 리오하트메일Ⅴ", "융광종 쥬라암Ⅴ", "치치코일Ⅴ", "융광종 치치그리브Ⅴ"], "skills": "물속성 대미지 UP Lv7 · Intimidation", "visage": "코어 크샬다오라 + 강룡 2세트 + 수어 4세트"}, "번개": {"weapon": "융광종 라이트닝배시Ⅵ", "armor": ["주철헬름Ⅴ", "융광종 기르오스메일Ⅴ", "융광종 라도발킨암Ⅴ", "융광종 기르오스코일Ⅴ", "주철그리브Ⅴ"], "skills": "번개속성 대미지 UP Lv7 · Intimidation", "visage": "코어 크샬다오라 + 강룡 2세트 + 용뢰 4세트"}, "얼음": {"weapon": "블로스헤드Ⅵ", "armor": ["주철헬름Ⅴ", "하이메탈메일Ⅴ", "레이기에나암Ⅴ", "체인메일벨트Ⅴ", "체인메일트라우저Ⅴ"], "skills": "얼음속성 대미지 UP Lv7 · Intimidation", "visage": "코어 크샬다오라 + 강룡 2세트 + 빙상 4세트"}, "용": {"weapon": "융광종 발킨스트라이크Ⅵ", "armor": ["주철헬름Ⅴ", "디아블로스메일Ⅴ", "호넷타우르암Ⅴ", "융광종 라도발킨코일Ⅴ", "본그리브Ⅴ"], "skills": "용속성 대미지 UP Lv7 · Intimidation", "visage": "코어 크샬다오라 + 강룡 2세트 + 파룡 4세트"}}, "대검": {"불": {"weapon": "융광종 레드윙Ⅵ", "armor": ["융광종 리오하트헬름Ⅴ", "융광종 리오하트메일Ⅴ", "융광종 리오레우스암Ⅴ", "쟈나프코일Ⅴ", "융광종 리오레우스그리브Ⅴ"], "skills": "불속성 대미지 UP Lv7 · Wrecker", "visage": "코어 크샬다오라 + 강룡 2세트 + 작염 4세트"}, "물": {"weapon": "융광종 워터골렘Ⅵ", "armor": ["융광종 리오하트헬름Ⅴ", "융광종 리오하트메일Ⅴ", "융광종 쥬라암Ⅴ", "치치코일Ⅴ", "융광종 치치그리브Ⅴ"], "skills": "물속성 대미지 UP Lv7 · Wrecker", "visage": "코어 크샬다오라 + 강룡 2세트 + 수어 4세트"}, "번개": {"weapon": "융광종 라이트닝퍼니시Ⅵ", "armor": ["쟈나프헬름Ⅴ", "융광종 기르오스메일Ⅴ", "융광종 쟈나프암Ⅴ", "융광종 기르오스코일Ⅴ", "주철그리브Ⅴ"], "skills": "번개속성 대미지 UP Lv7 · Wrecker", "visage": "코어 크샬다오라 + 강룡 2세트 + 용뢰 4세트"}, "얼음": {"weapon": "융광종 프로스트블레이즈Ⅵ", "armor": ["쟈나프헬름Ⅴ", "하이메탈메일Ⅴ", "레이기에나암Ⅴ", "리오레우스코일Ⅴ", "하이메탈그리브Ⅴ"], "skills": "얼음속성 대미지 UP Lv7 · Wrecker", "visage": "코어 크샬다오라 + 강룡 2세트 + 빙상 4세트"}, "용": {"weapon": "융광종 괴검라도바르크Ⅵ", "armor": ["쟈나프헬름Ⅴ", "디아블로스메일Ⅴ", "호넷타우르암Ⅴ", "리오레우스코일Ⅴ", "본그리브Ⅴ"], "skills": "용속성 대미지 UP Lv7 · Wrecker", "visage": "코어 크샬다오라 + 강룡 2세트 + 파룡 4세트"}}, "태도": {"불": {"weapon": "융광종 비룡도【주】Ⅵ", "armor": ["리오하트헬름Ⅴ", "리오레우스메일Ⅴ", "쟈그라스암Ⅴ", "쟈나프코일Ⅴ", "리오하트그리브Ⅴ"], "skills": "불속성 대미지 UP Lv7 · Spirit Bind Blade", "visage": "코어 크샬다오라 + 강룡 2세트 + 작염 4세트"}, "물": {"weapon": "융광종 디프테루스Ⅵ", "armor": ["리오레이아헬름Ⅴ", "치치메일Ⅴ", "융광종 쥬라암Ⅴ", "치치코일Ⅴ", "리오하트그리브Ⅴ"], "skills": "물속성 대미지 UP Lv7 · Spirit Bind Blade", "visage": "코어 크샬다오라 + 강룡 2세트 + 수어 4세트"}, "번개": {"weapon": "융광종 현혹도【섬】Ⅵ", "armor": ["리오레이아헬름Ⅴ", "융광종 기르오스메일Ⅴ", "쟈그라스암Ⅴ", "융광종 기르오스코일Ⅴ", "주철그리브Ⅴ"], "skills": "번개속성 대미지 UP Lv7 · Spirit Bind Blade", "visage": "코어 크샬다오라 + 강룡 2세트 + 용뢰 4세트"}, "얼음": {"weapon": "융광종 스틸러Ⅵ", "armor": ["리오레이아헬름Ⅴ", "하이메탈메일Ⅴ", "레이기에나암Ⅴ", "리오레이아코일Ⅴ", "하이메탈그리브Ⅴ"], "skills": "얼음속성 대미지 UP Lv7 · Spirit Bind Blade", "visage": "코어 크샬다오라 + 강룡 2세트 + 빙상 4세트"}, "용": {"weapon": "흑강의태도Ⅵ", "armor": ["리오레이아헬름", "디아블로스메일", "호넷타우르암", "리오레이아코일", "본그리브"], "skills": "용속성 대미지 UP Lv7 · Spirit Bind Blade", "visage": "코어 크샬다오라 + 강룡 2세트 + 파룡 4세트"}}, "랜스": {"불": {"weapon": "융광종 레드테일Ⅵ", "armor": ["융광종 리오하트헬름Ⅴ", "융광종 리오하트메일Ⅴ", "융광종 리오레우스암Ⅴ", "쟈나프코일Ⅴ", "융광종 리오레우스그리브Ⅴ"], "skills": "불속성 대미지 UP Lv7 · Pierce", "visage": "코어 크샬다오라 + 강룡 2세트 + 작염 4세트"}, "물": {"weapon": "융광종 워터스파이크Ⅵ", "armor": ["융광종 리오하트헬름Ⅴ", "융광종 리오하트메일Ⅴ", "융광종 쥬라암Ⅴ", "치치코일Ⅴ", "융광종 치치그리브Ⅴ"], "skills": "물속성 대미지 UP Lv7 · Pierce", "visage": "코어 크샬다오라 + 강룡 2세트 + 수어 4세트"}, "번개": {"weapon": "융광종 라이트닝파일Ⅵ", "armor": ["카가치헬름Ⅴ", "볼보로스메일Ⅴ", "기르오스암Ⅴ", "디아블로스코일Ⅴ", "주철그리브Ⅴ"], "skills": "번개속성 대미지 UP Lv7 · Pierce", "visage": "코어 크샬다오라 + 강룡 2세트 + 용뢰 4세트"}, "얼음": {"weapon": "융광종 기에나할버드Ⅵ", "armor": ["융광종 디아블로스헬름Ⅴ", "하이메탈메일Ⅴ", "융광종 디아블로스암Ⅴ", "체인메일벨트Ⅴ", "하이메탈그리브Ⅴ"], "skills": "얼음속성 대미지 UP Lv7 · Pierce", "visage": "코어 크샬다오라 + 강룡 2세트 + 빙상 4세트"}, "용": {"weapon": "흑강의랜스Ⅵ", "armor": ["융광종 디아블로스헬름Ⅴ", "디아블로스메일Ⅴ", "호넷타우르암Ⅴ", "디아블로스코일Ⅴ", "본그리브Ⅴ"], "skills": "용속성 대미지 UP Lv7 · Pierce", "visage": "코어 크샬다오라 + 강룡 2세트 + 파룡 4세트"}}};
