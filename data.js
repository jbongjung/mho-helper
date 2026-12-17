// 몬헌 아웃랜더스 도우미 데이터 (2026-12-17 확인 기준)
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
monthly:"월정액 플랜(₩7,100)이 압도적 1순위예요. 한정 22회 환산, 1회당 약 ₩323으로 직접 교환 대비 8.11배 효율입니다.",
pass:"월정액 + 펑펑 화로 패스 조합이 가성비 구간이에요. 패스는 한정권 5장+루타 680개에 SSR 동반자까지 줍니다.",
weekly:"여기에 주간 셀렉트·한정 주간 모집 세일(1회당 ₩1,047, 2.50배)까지가 효율 구간. 그 아래 팩은 1회당 가격이 빠르게 오르니 천장 계산 후 필요한 만큼만 사세요."};
const PACKS=[
[1,"월정액 플랜","₩7,100","22.0회","₩323","최우선"],
[2,"초보자 팩 III (최초 1회)","60코인","한정권 2장","약 ₩524","추천"],
[3,"펑펑 화로 (시즌 패스)","₩14,500","9.5회 + SSR 동반자","약 ₩1,521","추천"],
[4,"주간 셀렉트","60코인","한정권 1장","₩1,047","추천"],
[4,"한정 주간 모집 세일","300코인","한정권 5장","₩1,047","추천"],
[6,"주간 성장 지원","680코인","한정권 5+루타 300+상시권 5","₩1,695","보통"],
[7,"진홍의 맹세/빙설의 춤 모집(소)","980코인","한정권 10장","₩1,710","보통"],
[8,"모집(대) 팩","5,980코인","한정권 55장","₩1,897","보통"],
[9,"모험가 모집-셀렉션 (시즌)","₩28,000","한정권 12+상시권 10","₩2,333","신중"],
[10,"육성 팩","1,980코인","루타 2,000","₩2,591","신중"],
[11,"사브리 추천 / 모집-프리미엄","₩141,000 / ₩75,000","한정권 50+상시권 15 등","₩2,820~3,000","비추천"],
[12,"기원 · 의상","-","외형용","-","외형용"]];
// name, tier, rarity, weapon, element, role, summary, gear{weapon,apex,armor[5],skills,core,coreEffect,set,options,note}
const RATH=["융광종 리오하트헬름Ⅵ","융광종 리오하트메일Ⅵ","발킨암Ⅵ","융광종 레우스코일Ⅵ","융광종 쟈나프그리브Ⅵ"];
const CHARACTERS=[
{name:"주인공 모험가",tier:"SS",rarity:"SSR",weapon:"헤비보우건(전 무기 변경 가능)",element:"전 속성",role:"교란 추천",summary:"무기·속성·타입을 바꿔 파티 빈자리를 채우는 만능형. 최강 무기 종류는 헤비보우건.",gear:{weapon:"파워슈터Ⅵ (불, 약점 따라 교체)",apex:"광벌 바야르",armor:["융광종 리오하트헬름Ⅵ","융광종 리오하트메일Ⅵ","리오하트암Ⅵ","리오하트코일Ⅵ","융광종 리오하트그리브Ⅵ"],skills:"앵화룡의 폭주(세트) · 장전 강화 Lv7 · 불굴의 의지 Lv3 · 회심격 Lv3",core:"삽화-크샬다오라",coreEffect:"속성 대미지 +10%, 파괴 부위에는 18% (S0 한정)",set:"강룡의 폭풍 위엄 2세트 + 삽화의 맹력 4세트",options:"회심률 최우선. 무기 회심 마이너스는 피하기",note:"직접 조작 딜러 공통 골격(리오하트 머리+몸통) 기준."}},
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
const VISAGE_GUIDE=[
"비용 합계 12 안에서 코어 1개 + 4세트(+2세트)를 맞추는 게 기본 골격이에요.",
"코어 슬롯은 주요 효과가 핵심: 딜러는 크샬다오라(속성 +10%), 버퍼는 안쟈나프/푸케푸케, 제압형은 리오레우스/치치야크.",
"메인 옵션은 획득 시 고정되고 레벨 따라 오릅니다. 서브 옵션은 채색으로 무작위 부여되니, 특화 속성 대미지 보너스 → 회심률 → (서포트는) 오의 충전 효율 순으로 선별하세요.",
"채색은 자주 쓰는 모험가의 핵심 삽화부터. 전설 삽화 파밍은 삽화집 레벨 18부터 권장됩니다.",
"직접 조작 딜러는 강룡의 폭풍 위엄 2세트 + 속성 4세트, 서브/서포트는 은혜 4세트(버퍼) 또는 인도 4세트(제압) + 오의 충전 2세트가 정석이에요.",
"백련의 증표가 높은 랭크에 닿으면 코어 슬롯 삽화가 세트 효과에서 2개로 계산됩니다."];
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
["GameWith 무기별 최강 장비","https://gamewith.ai/monster-hunter-outlanders/ko/articles/best-builds"],
["GameWith 활 최강 장비","https://gamewith.ai/monster-hunter-outlanders/ko/articles/best-bow-builds"],
["GameWith 일일·주간 체크리스트","https://gamewith.ai/monster-hunter-outlanders/ko/articles/daily-and-weekly-checklist"],
["GameWith 최신 업데이트·로드맵","https://gamewith.ai/monster-hunter-outlanders/ko/articles/latest-update"],
["GameWith 뽑기 확률·천장","https://gamewith.ai/monster-hunter-outlanders/ko/articles/gacha-rates-and-pity"],
["GameWith 삽화 가이드","https://gamewith.ai/monster-hunter-outlanders/ko/articles/visage-guide"],
["Game8 일일·주간 가이드","https://game8.co/games/Monster-Hunter-Outlanders/archives/618329"],
["GameNavi 이벤트 정리","https://gamenavi.net/monster-hunter-outlanders/guides/events/"],
["디시인사이드 몬헌 아웃랜더스 갤러리","https://gall.dcinside.com/mgallery/board/lists/?id=mhmobile"]];
