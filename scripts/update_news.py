#!/usr/bin/env python3
"""매일 공개 소스 상태를 확인하고 news.json 신선도를 갱신한다.
스크래핑이 막힌 소스는 우회하지 않고 상태만 기록한다.
종료된 이벤트는 삭제하지 않고 ended 플래그를 달아 화면에서 접어 숨긴다.
새 이벤트 본문 추가는 Muse 일일 점검이 담당한다(이중 구조)."""
import json, urllib.request, datetime, pathlib, re, html as htmlmod
ROOT=pathlib.Path(__file__).resolve().parent.parent
SOURCES={
 "gamewith_events":"https://gamewith.ai/monster-hunter-outlanders/en/articles/event-list",
 "gamewith_latest":"https://gamewith.ai/monster-hunter-outlanders/ko/articles/latest-update",
 "gamenavi_events":"https://gamenavi.net/monster-hunter-outlanders/guides/events/",
 "game8_dailies":"https://game8.co/games/Monster-Hunter-Outlanders/archives/618329",
}
def check(url):
    req=urllib.request.Request(url,headers={"User-Agent":"mho-helper-freshness-check"})
    try:
        with urllib.request.urlopen(req,timeout=20) as r:
            body=r.read(200000).decode("utf-8","ignore")
            return {"status":r.status,"bytes":len(body)}
    except Exception as e:
        return {"status":"error","error":str(e)[:200]}
def main():
    news=json.loads((ROOT/"news.json").read_text(encoding="utf-8"))
    now=datetime.datetime.now(datetime.timezone(datetime.timedelta(hours=9)))
    news["checked_at"]=now.isoformat(timespec="seconds")
    news["source_status"]={k:check(v) for k,v in SOURCES.items()}
    # 디시 개념글 공략 후보 수집 (제목·링크·날짜·추천수만; 요약은 Muse 일일 점검)
    try:
        req=urllib.request.Request("https://gall.dcinside.com/mgallery/board/lists/?id=mhmobile&exception_mode=recommend&page=1",headers={"User-Agent":"Mozilla/5.0 mho-helper"})
        page=urllib.request.urlopen(req,timeout=20).read().decode("utf-8","ignore")
        kw=["공략","정리","가이드","정보","티어","세팅","빌드","알아보자","팁","과금","삽화","장비","무기","시즌","이벤트","쿠폰","숙제","돌파","깨달음"]
        known={x.get("no") for x in news.get("dc_posts",[])}
        cand=[]
        for r in re.findall(r'<tr class="ub-content[^"]*".*?</tr>',page,re.S):
            m=re.search(r'no=(\d+)',r); t=re.search(r'class="gall_tit[^"]*">.*?<a[^>]*>(.*?)</a>',r,re.S)
            if not m or not t: continue
            subj=re.search(r'class="gall_subject"[^>]*>(.*?)</td>',r,re.S)
            category=re.sub(r'[^가-힣]','',htmlmod.unescape(re.sub("<[^>]+>","",subj.group(1)))) if subj else ""
            if category not in ("정보","공략"): continue
            title=htmlmod.unescape(re.sub("<[^>]+>","",t.group(1))).strip()
            no=int(m.group(1))
            if no in known or not any(k in title for k in kw): continue
            d=re.search(r'class="gall_date"[^>]*title="([^"]*)"',r)
            rec=re.search(r'class="gall_recommend">([^<]*)',r)
            cand.append({"no":no,"title":title,"date":(d.group(1)[:10] if d else ""),"recommend":(rec.group(1).strip() if rec else ""),"url":f"https://gall.dcinside.com/mgallery/board/view/?id=mhmobile&no={no}","category":category,"summary":"새로 수집된 개념글 공략 후보 — 요약은 다음 Muse 일일 점검에서 추가됩니다."})
        if cand:
            news["dc_posts"]=(cand+[x for x in news.get("dc_posts",[]) if x.get("category") in ("정보","공략")])[:30]
        news["source_status"]["dc_recommend"]={"status":200,"new_candidates":len(cand)}
    except Exception as e:
        news["source_status"]["dc_recommend"]={"status":"error","error":str(e)[:200]}
    for e in news.get("events",[]):
        ends=e.get("ends")
        e["ended"]=bool(ends and datetime.datetime.fromisoformat(ends)<now)
    (ROOT/"news.json").write_text(json.dumps(news,ensure_ascii=False,indent=1),encoding="utf-8")
    print("checked_at",news["checked_at"],news["source_status"])
if __name__=="__main__":
    main()
