#!/usr/bin/env python3
"""매일 공개 소스 상태를 확인하고 news.json 신선도를 갱신한다.
스크래핑이 막힌 소스는 우회하지 않고 상태만 기록한다.
종료된 이벤트는 삭제하지 않고 ended 플래그를 달아 화면에서 접어 숨긴다.
새 이벤트 본문 추가는 Muse 일일 점검이 담당한다(이중 구조)."""
import json, urllib.request, datetime, pathlib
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
    for e in news.get("events",[]):
        ends=e.get("ends")
        e["ended"]=bool(ends and datetime.datetime.fromisoformat(ends)<now)
    (ROOT/"news.json").write_text(json.dumps(news,ensure_ascii=False,indent=1),encoding="utf-8")
    print("checked_at",news["checked_at"],news["source_status"])
if __name__=="__main__":
    main()
