#!/usr/bin/env python3
"""매일 공개 소스 상태를 확인하고 news.json 신선도를 갱신한다.

- 이벤트/모집/업데이트, 도감, 모험가·주인공 세팅, 과금 소스의 접근 가능 여부와
  내용 해시를 기록해, 소스가 바뀌면 changed_sources로 표시한다.
  (본문 반영은 Muse 4시간 점검이 담당하는 이중 구조)
- 디시 개념글은 정보·공략 카테고리만, 최근 3페이지에서 수집해
  기존 글의 추천수·날짜를 갱신하고 날짜순으로 정렬한다. 요약은 보존한다.
- 종료된 이벤트는 삭제하지 않고 ended 플래그를 달아 화면에서 접어 숨긴다.
스크래핑이 막힌 소스는 우회하지 않고 상태만 기록한다."""
import json, urllib.request, datetime, pathlib, re, html as htmlmod, hashlib

ROOT = pathlib.Path(__file__).resolve().parent.parent
SOURCES = {
    "gamewith_events": "https://gamewith.ai/monster-hunter-outlanders/en/articles/event-list",
    "gamewith_latest": "https://gamewith.ai/monster-hunter-outlanders/ko/articles/latest-update",
    "gamenavi_events": "https://gamenavi.net/monster-hunter-outlanders/guides/events/",
    "game8_dailies": "https://game8.co/games/Monster-Hunter-Outlanders/archives/618329",
    "gamewith_monsters": "https://gamewith.ai/monster-hunter-outlanders/ko/monsters",
    "gamewith_adventurers": "https://gamewith.ai/monster-hunter-outlanders/ko/adventurers",
    "gamewith_best_builds": "https://gamewith.ai/monster-hunter-outlanders/ko/articles/best-builds",
    "gamewith_hero_build": "https://gamewith.ai/monster-hunter-outlanders/ko/articles/main-character-build",
    "gamewith_gacha": "https://gamewith.ai/monster-hunter-outlanders/ko/articles/gacha-rates-and-pity",
    "gamewith_visage": "https://gamewith.ai/monster-hunter-outlanders/ko/articles/visage-guide",
    "mho_planner": "https://grasscat1204.github.io/MHO-calculator/",
}
DC_EXCLUDE = {28151}  # 정보 말머리지만 갤러리 운영 드라마 글이라 제외
DC_KEYWORDS = ["공략", "정리", "가이드", "정보", "티어", "세팅", "빌드", "알아보자",
               "팁", "과금", "삽화", "장비", "무기", "시즌", "이벤트", "쿠폰",
               "숙제", "돌파", "깨달음", "교복", "모험가", "주인공"]


def fetch(url, ua="mho-helper-freshness-check"):
    req = urllib.request.Request(url, headers={"User-Agent": ua})
    with urllib.request.urlopen(req, timeout=20) as r:
        return r.status, r.read(600000).decode("utf-8", "ignore")


def check_sources(prev_status):
    status, changed = {}, []
    for key, url in SOURCES.items():
        try:
            code, body = fetch(url)
            text = re.sub(r"<script.*?</script>|<style.*?</style>", "", body, flags=re.S)
            text = htmlmod.unescape(re.sub(r"<[^>]+>", " ", text))
            text = re.sub(r"\s+", " ", text).strip()
            digest = hashlib.sha256(text.encode("utf-8")).hexdigest()[:16]
            status[key] = {"status": code, "bytes": len(body), "hash": digest}
            prev = (prev_status or {}).get(key) or {}
            if prev.get("hash") and prev["hash"] != digest:
                changed.append(key)
        except Exception as e:
            status[key] = {"status": "error", "error": str(e)[:200]}
    return status, changed


def collect_dc(existing):
    by_no = {}
    for x in existing or []:
        if x.get("category") in ("정보", "공략") and x.get("no"):
            by_no[int(x["no"])] = dict(x)
    new_count, errors = 0, []
    for page_no in (1, 2, 3):
        url = ("https://gall.dcinside.com/mgallery/board/lists/"
               f"?id=mhmobile&exception_mode=recommend&page={page_no}")
        try:
            _, page = fetch(url, ua="Mozilla/5.0 mho-helper")
        except Exception as e:
            errors.append(str(e)[:120])
            continue
        for row in re.findall(r'<tr class="ub-content[^"]*".*?</tr>', page, re.S):
            m = re.search(r'no=(\d+)', row)
            t = re.search(r'class="gall_tit[^"]*">.*?<a[^>]*>(.*?)</a>', row, re.S)
            if not m or not t:
                continue
            subj = re.search(r'class="gall_subject"[^>]*>(.*?)</td>', row, re.S)
            category = ""
            if subj:
                category = re.sub(r'[^가-힣]', '',
                                  htmlmod.unescape(re.sub("<[^>]+>", "", subj.group(1))))
            if category not in ("정보", "공략"):
                continue
            title = htmlmod.unescape(re.sub("<[^>]+>", "", t.group(1))).strip()
            no = int(m.group(1))
            if no in DC_EXCLUDE:
                continue
            d = re.search(r'class="gall_date"[^>]*title="([^"]*)"', row)
            rec = re.search(r'class="gall_recommend">([^<]*)', row)
            date = d.group(1)[:10] if d else ""
            recommend = rec.group(1).strip() if rec else ""
            if no in by_no:
                by_no[no].update({"title": title, "date": date or by_no[no].get("date", ""),
                                  "recommend": recommend or by_no[no].get("recommend", ""),
                                  "category": category})
            elif any(k in title for k in DC_KEYWORDS):
                by_no[no] = {
                    "no": no, "title": title, "date": date, "recommend": recommend,
                    "url": f"https://gall.dcinside.com/mgallery/board/view/?id=mhmobile&no={no}",
                    "category": category,
                    "summary": "새로 수집된 개념글 공략 후보 — 요약은 다음 Muse 4시간 점검에서 추가됩니다.",
                }
                new_count += 1
    posts = sorted(by_no.values(),
                   key=lambda x: (x.get("date") or "", int(x["recommend"]) if str(x.get("recommend", "")).isdigit() else 0),
                   reverse=True)[:30]
    return posts, new_count, errors


def main():
    news = json.loads((ROOT / "news.json").read_text(encoding="utf-8"))
    now = datetime.datetime.now(datetime.timezone(datetime.timedelta(hours=9)))
    prev_status = news.get("source_status") or {}
    status, changed = check_sources(prev_status)
    posts, new_count, dc_errors = collect_dc(news.get("dc_posts"))
    if posts:
        news["dc_posts"] = posts
    status["dc_recommend"] = ({"status": "error", "error": dc_errors[0]}
                              if dc_errors and not posts
                              else {"status": 200, "new_candidates": new_count,
                                    "pages": 3, "total": len(posts)})
    news["checked_at"] = now.isoformat(timespec="seconds")
    news["source_status"] = status
    news["changed_sources"] = changed
    for e in news.get("events", []):
        ends = e.get("ends")
        e["ended"] = bool(ends and datetime.datetime.fromisoformat(ends) < now)
    (ROOT / "news.json").write_text(
        json.dumps(news, ensure_ascii=False, indent=1), encoding="utf-8")
    print("checked_at", news["checked_at"], "changed", changed,
          "dc_new", new_count, "dc_total", len(posts))


if __name__ == "__main__":
    main()
