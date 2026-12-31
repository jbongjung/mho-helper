#!/usr/bin/env python3
"""매일 공개 소스 상태를 확인하고 news.json 신선도를 갱신한다.

- 이벤트/모집/업데이트, 도감, 모험가·주인공 세팅, 과금 소스의 접근 가능 여부와
  내용 해시를 기록해, 소스가 바뀌면 changed_sources로 표시한다.
  (본문 반영은 Muse 4시간 점검이 담당하는 이중 구조)
- 디시 개념글은 정보·공략·소식 카테고리, 최근 10페이지에서 수집해
  기존 글의 추천수·날짜를 갱신하고 날짜순으로 정렬한다. 요약은 보존한다.
- 데이터 마이닝(신캐·시즌 업데이트 등 비공식 정보) 글은 개념글이 아니어도
  일반 목록 최근 15페이지에서 제목 키워드로 수집해 dc_leaks에 따로 모은다.
- 종료된 이벤트는 삭제하지 않고 ended 플래그를 달아 화면에서 접어 숨긴다.
스크래핑이 막힌 소스는 우회하지 않고 상태만 기록한다."""
import json, urllib.request, urllib.parse, datetime, pathlib, re, html as htmlmod, hashlib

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
    # 고정 데이터(티어·동반자·쿠폰·숙제·환경생물)도 출처가 바뀌면 감지되게 (2026-12-30 전체 점검)
    "gamewith_tier": "https://gamewith.ai/monster-hunter-outlanders/en/articles/adventurer-tier-list",
    "gamewith_buddy_tier": "https://gamewith.ai/monster-hunter-outlanders/ko/articles/buddy-tier-list",
    "gamewith_coupons": "https://gamewith.ai/monster-hunter-outlanders/ko/articles/redeem-codes",
    "gamewith_dailies": "https://gamewith.ai/monster-hunter-outlanders/ko/articles/daily-and-weekly-checklist",
    "gamewith_endemic": "https://gamewith.ai/monster-hunter-outlanders/ko/endemic-life",
}
DC_EXCLUDE = {41181, 28151, 37502, 37500, 37775, 37747, 38769, 38850, 39650}  # 37502·37500·37775는 질문성, 37747은 디자인 감상이라 제외  # 38769·38850·41181은 S1 질문성 글이라 제외, 28151은 정보 말머리지만 갤러리 운영 드라마 글이라 제외, 39650은 유출 여부 질문글이라 제외
DC_KEYWORDS = ["공략", "정리", "가이드", "정보", "티어", "세팅", "빌드", "알아보자",
               "팁", "과금", "삽화", "장비", "무기", "시즌", "이벤트", "쿠폰",
               "숙제", "돌파", "깨달음", "교복", "모험가", "주인공", "풀돌", "업적", "후딜", "쓰는 법",
               "타는법", "계산기", "풀육성", "재화", "버스", "동반자", "약점", "육질", "속성",
               "회심", "오의", "딜량", "DPS", "dps", "노데미지", "노뎀", "솔플", "파티", "길드",
               "격투장", "시련", "등반", "스킵", "파밍", "드랍", "드롭", "보상", "교환", "상점",
               "팩", "효율", "천장", "모집", "뽑기", "픽업", "신규", "업데이트", "패치", "점검",
               "버그", "오류", "해결", "설정", "최적화", "프레임", "그래픽", "컨트롤", "조작",
               "콤보", "스킬", "모션", "판정", "무적", "회피", "가드", "카운터", "약점표",
               "지도", "위치", "채집", "낚시", "환경생물", "몬스터", "고룡", "지배자", "레어",
               "강화", "업글", "제작", "소재", "재료", "레벨", "성장", "특훈", "한계돌파",
               "순위", "랭킹", "추천", "비교", "분석", "실험", "검증", "수치", "공식", "공지",
               "일정", "종료", "시작", "방법", "하는법", "하는 법", "꿀팁", "주의", "필독"]
# 너무 야한 팬 일러/성인성 글은 정보성이어도 제외한다(일반 팬아트는 허용).
DC_ADULT_KEYWORDS = ["야짤", "야한", "후방주의", "후방 주의", "19금", "성인", "누드", "벗은",
                     "노출", "가슴", "엉덩이", "수위", "꼴림", "음란", "에로", "R18", "r18",
                     "NSFW", "nsfw", "팬일러 야", "일러 야"]
def is_adult_title(title):
    return any(k in (title or "") for k in DC_ADULT_KEYWORDS)


def fetch(url, ua="mho-helper-freshness-check"):
    req = urllib.request.Request(url, headers={"User-Agent": ua})
    with urllib.request.urlopen(req, timeout=20) as r:
        return r.status, r.read(600000).decode("utf-8", "ignore")


# 본문 그림은 viewimage.php 주소(확장자 없음)로 들어 있다.
# 모바일 페이지에서는 webp 그림이 m_webp.png 자리표시자+alt 해시로만 나와
# 실제 주소를 못 뽑는다(2026-12-21, 38613). 데스크톱 페이지 write_div 안
# img src에 실제 viewimage 주소가 그대로 있어 그쪽에서 뽑는다.
DC_IMG_RE = re.compile(
    r'(?:data-original|src)="(https://[a-z0-9.-]*dcinside\.(?:co\.kr|com)/viewimage\.php[^"]+)"', re.I)
# 디시콘·로딩 자리표시자는 본문 그림이 아니다
DC_IMG_SKIP = ("nstatic", "dccon")


def fetch_post_images(no):
    """글 본문 그림 주소만 뽑는다. 원문 iframe 안에서 디시 지연 로딩이
    걸려 그림이 안 뜨는 경우가 있어, 앱이 그림 탭에서 직접 보여준다."""
    _, page = fetch(
        f"https://gall.dcinside.com/mgallery/board/view/?id=mhmobile&no={no}",
        ua="Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 "
           "Chrome/120 Safari/537.36 mho-helper")
    body = page.split('class="write_div"', 1)[-1]
    # 본문 끝(댓글·추천 글 그림이 섞이지 않게)에서 자른다
    body = body.split('id="img_numbering-tmpl"', 1)[0]
    imgs = []
    for u in DC_IMG_RE.findall(body):
        u = htmlmod.unescape(u)
        if any(s in u.lower() for s in DC_IMG_SKIP):
            continue
        if u not in imgs:
            imgs.append(u)
        if len(imgs) >= 16:
            break
    return imgs


def fetch_post_body(no):
    """원문 본문을 글/그림 블록 순서대로 뽑는다. iframe 지연 로딩 스피너를
    피하려고 앱이 원문 화면 안에서 직접 렌더링한다."""
    _, page = fetch(
        f"https://gall.dcinside.com/mgallery/board/view/?id=mhmobile&no={no}",
        ua="Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 "
           "Chrome/120 Safari/537.36 mho-helper")
    if 'class="write_div"' not in page:
        # 차단·빈 페이지를 "사진 없는 글"로 확정하면 images_checked가 남아
        # 카드뉴스 사진이 영원히 안 붙는다. 실패로 보고 다음 수집에서 재시도한다.
        raise ValueError("write_div 없음(차단/빈 페이지)")
    body = page.split('class="write_div"', 1)[-1]
    body = body.split('id="img_numbering-tmpl"', 1)[0]
    videos = extract_videos(body)
    body = re.sub(r"<script.*?</script>|<style.*?</style>", "", body, flags=re.S|re.I)
    # 그림 자리를 토큰으로 바꿔 순서 보존
    imgs=[]
    def img_repl(m):
        u=htmlmod.unescape(m.group(1))
        if any(x in u.lower() for x in DC_IMG_SKIP): return "\n"
        if u not in imgs: imgs.append(u)
        return f"\n\x00IMG{imgs.index(u)}\x00\n"
    body = re.sub(r'<img[^>]+(?:data-original|src)="(https://[a-z0-9.-]*dcinside\.(?:co\.kr|com)/viewimage\.php[^"]+)"[^>]*>', img_repl, body, flags=re.I)
    body = re.sub(r"<br\s*/?>|</p>|</div>|</li>|</tr>|</h[1-6]>", "\n", body, flags=re.I)
    body = re.sub(r"<[^>]+>", "", body)
    text = htmlmod.unescape(body)
    blocks=[]; total=0
    for line in text.splitlines():
        line=line.strip()
        if not line: continue
        m=re.fullmatch(r"\x00IMG(\d+)\x00", line)
        if m:
            blocks.append({"img": imgs[int(m.group(1))]})
        else:
            if total>12000: continue
            total+=len(line)
            if blocks and "t" in blocks[-1]: blocks[-1]["t"]+="\n"+line
            else: blocks.append({"t": line})
        if len(blocks)>=100: break
    return blocks, imgs[:16], videos, fetch_post_comments(no, page)



DC_VIDEO_RE = re.compile(
    r'<(?:video|source)[^>]+(?:data-src|src)="(https://[^"]+?\.(?:mp4|webm|mov|m4v)(?:\?[^"]*)?)"', re.I)
# 디시 동영상 첨부는 확장자 없는 viewimage.php 주소로 붙기도 한다.
DC_VIDEO_VIEWIMAGE_RE = re.compile(
    r'<(?:video|source)[^>]+(?:data-src|src)="(https://[a-z0-9.-]*dcinside\.(?:co\.kr|com)/viewimage\.php[^"]+)"', re.I)
DC_VIDEO_FILE_RE = re.compile(
    r'href="(https://[a-z0-9.-]*dcinside\.(?:co\.kr|com)/[^"]+)"[^>]*>[^<]*\.(?:mp4|webm|mov|m4v)', re.I)
DC_YT_RE = re.compile(
    r'(?:youtube(?:-nocookie)?\.com/(?:embed/|watch\?v=)|youtu\.be/)([A-Za-z0-9_-]{6,20})', re.I)


def extract_videos(body_html):
    """본문 동영상(mp4/webm·유튜브 임베드) 주소를 뽑는다. 수집기가 그림만
    뽑아서 동영상 글(2026-12-31 44915)이 카드에 글로만 떴다."""
    videos, seen = [], set()
    for rx in (DC_VIDEO_RE, DC_VIDEO_VIEWIMAGE_RE, DC_VIDEO_FILE_RE):
        for u in rx.findall(body_html or ""):
            u = htmlmod.unescape(u)
            if u not in seen:
                seen.add(u)
                videos.append({"u": u, "t": "mp4"})
    for vid in DC_YT_RE.findall(body_html or ""):
        if vid not in seen:
            seen.add(vid)
            videos.append({"u": f"https://www.youtube-nocookie.com/embed/{vid}",
                           "t": "youtube", "id": vid})
    return videos[:4]


def _clean_comment(text):
    t = re.sub(r"<[^>]+>", " ", text or "")
    t = htmlmod.unescape(t)
    t = re.sub(r"\s+", " ", t).strip()
    return t


def fetch_post_comments(no, page_html=""):
    """주요 댓글 답변을 가져온다. 질문글은 답이 댓글에 있어 카드에 같이
    보여줘야 한다. 댓글은 본문 HTML에 없고 따로 불러오는 방식이라
    댓글 엔드포인트를 POST로 호출한다. 실패하면 빈 목록(다음 수집 재시도)."""
    try:
        m = re.search(r'name="e_s_n_o"[^>]*value="([^"]*)"', page_html or "")
        data = urllib.parse.urlencode({
            "id": "mhmobile", "no": str(no), "cmt_id": "mhmobile",
            "cmt_no": str(no), "focus_cmt": "", "focus_pno": "",
            "e_s_n_o": m.group(1) if m else "", "comment_page": "1",
            "_GALLTYPE_": "M",
        }).encode()
        req = urllib.request.Request(
            "https://gall.dcinside.com/board/comment/", data=data, headers={
                "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) "
                              "AppleWebKit/537.36 Chrome/120 Safari/537.36 mho-helper",
                "Referer": f"https://gall.dcinside.com/mgallery/board/view/?id=mhmobile&no={no}",
                "X-Requested-With": "XMLHttpRequest",
                "Content-Type": "application/x-www-form-urlencoded",
            })
        with urllib.request.urlopen(req, timeout=20) as r:
            raw = r.read(900000).decode("utf-8", "ignore")
    except Exception:
        return []
    items = []
    try:
        payload = json.loads(raw)
        rows = payload.get("comments") or payload.get("comment") or []
        if isinstance(rows, dict):
            rows = list(rows.values())
        for row in rows:
            if not isinstance(row, dict):
                continue
            if str(row.get("del_yn") or "").upper() == "Y":
                continue
            t = _clean_comment(row.get("memo") or row.get("content") or "")
            if len(t) < 2:
                continue
            try:
                rec = int(row.get("recommend") or row.get("up") or 0)
            except Exception:
                rec = 0
            items.append({"t": t[:300], "rec": rec,
                          "depth": int(row.get("depth") or 0)})
    except Exception:
        for frag in re.findall(r'class="usertxt[^"]*"[^>]*>(.*?)</p>', raw, re.S):
            t = _clean_comment(frag)
            if len(t) >= 2:
                items.append({"t": t[:300], "rec": 0, "depth": 0})
    seen, out = set(), []
    for it in sorted(items, key=lambda x: -x["rec"]):
        if it["t"] in seen:
            continue
        seen.add(it["t"])
        out.append({"t": it["t"], "rec": it["rec"]})
        if len(out) >= 5:
            break
    return out


PLACEHOLDER_SUMMARY_RE = re.compile(
    r"제목만 확인|본문 차단|원문 확인이 필요|요약은 다음")


def body_excerpt(blocks, limit=220):
    """본문 블록에서 카드에 바로 보여줄 핵심 발췌를 만든다."""
    lines = []
    for b in blocks or []:
        if not isinstance(b, dict) or not isinstance(b.get("t"), str):
            continue
        for line in b["t"].splitlines():
            t = re.sub(r"\s+", " ", line).strip()
            if len(t) < 4:
                continue
            if re.search(r"style=|data-tracking|<script|function\(|dcinside|https?://", t):
                continue
            lines.append(t)
    text = " ".join(lines).strip()
    if len(text) <= limit:
        return text
    cut = text[:limit]
    # 문장 경계에서 자른다
    m = list(re.finditer(r"[.。]\s", cut))
    if m and m[-1].start() > 60:
        return cut[:m[-1].start() + 1].strip()
    return cut.rstrip() + "…"


def refresh_placeholder_summaries(posts):
    """본문이 수집된 글은 제목만 확인 요약을 본문 발췌로 자동 교체한다.
    카드뉴스는 원문 안 보고 읽는 화면이라 안내 문구가 남으면 안 된다."""
    changed = 0
    for x in posts or []:
        summary = x.get("summary") or ""
        if not PLACEHOLDER_SUMMARY_RE.search(summary):
            continue
        excerpt = body_excerpt(x.get("body"))
        if len(excerpt) >= 20 and not summary.startswith(excerpt[:20]):
            x["summary"] = excerpt
            changed += 1
    return changed


def enrich_images(posts, budget=30):
    """사진이 비어 있는 글을 최신순으로 budget건까지 채운다.

    점검에서 요약만 넣은 글은 body에 요약 한 블록이 들어 있어, 예전처럼
    body가 있으면 건너뛰면 원문 사진이 영원히 안 들어온다(카드뉴스 사진 없음).
    사진이 없으면 body 유무와 상관없이 원문을 다시 읽는다. 실제로 사진이
    없는 글은 images_checked를 남겨 매번 다시 긁지 않고, 실패하면 다음
    점검에서 재시도한다."""
    def needs(x):
        if not x.get("no"):
            return False
        # 동영상·댓글을 아직 안 뽑은 글은 사진이 있어도 한 번 다시 읽는다
        if not x.get("media_checked"):
            return True
        if not x.get("images") and not x.get("images_checked") \
                and not any("img" in b for b in (x.get("body") or [])):
            return True
        # 최근 글 댓글은 답이 계속 달리므로 수집마다 새로고침한다
        return (x.get("date") or "") >= (
            datetime.date.today() - datetime.timedelta(days=2)).isoformat()
    cands = sorted((x for x in posts if needs(x)),
                   key=lambda x: (x.get("date") or "", int(x["no"])),
                   reverse=True)
    filled = 0
    attempts = 0
    for x in cands:
        if filled >= budget or attempts >= budget + 15:
            break
        attempts += 1
        try:
            blocks, imgs, videos, comments = fetch_post_body(int(x["no"]))
        except Exception:
            continue
        x["videos"] = videos
        if comments:
            x["comments"] = comments
        x["media_checked"] = True
        if imgs:
            x["images"] = imgs
            x.pop("images_checked", None)
        else:
            x.setdefault("images", [])
            x["images_checked"] = True
        # 요약 한 블록뿐이면 실제 본문 블록으로 바꾼다(요약은 summary에 남음)
        old = x.get("body") or []
        if blocks and len(old) <= 1:
            x["body"] = blocks
        # 본문을 가져온 김에 제목만 확인 요약이면 본문 발췌로 교체
        if PLACEHOLDER_SUMMARY_RE.search(x.get("summary") or ""):
            excerpt = body_excerpt(blocks)
            if len(excerpt) >= 20:
                x["summary"] = excerpt
        filled += 1
    return filled


def refresh_image_urls(posts, budget=24):
    """그림 주소 토큰은 시간이 지나면 낡아 로고(logo.gif)로만 뜬다
    (2026-12-31 확인: 저장된 로드 서브 주소는 로고, 원문에서 새로 뽑은
    주소는 바로 받아와짐. 볼가노스·시즌 수련 jpg도 낡은 토큰 때문에
    움짤로 오인됐다). 움짤 표시 글과 최근 글은 매 수집마다 원문에서
    그림 주소를 새로 뽑아 교체하고, 움짤 판정을 다시 한다."""
    cands = [x for x in posts if x.get("no") and x.get("images")
             and (x.get("gif_images") or not x.get("gif_checked"))]
    cands.sort(key=lambda x: (x.get("date") or "", int(x.get("no") or 0)),
               reverse=True)
    done = 0
    for x in cands[:budget]:
        try:
            _blocks, imgs, videos, comments = fetch_post_body(int(x["no"]))
        except Exception:
            continue
        if videos:
            x["videos"] = videos
        if comments:
            x["comments"] = comments
        x["media_checked"] = True
        if not imgs:
            continue
        if imgs != x.get("images"):
            x["images"] = imgs
            bi = 0
            for b in x.get("body") or []:
                if isinstance(b, dict) and b.get("img") and bi < len(imgs):
                    b["img"] = imgs[bi]
                    bi += 1
            x.pop("gif_checked", None)
            x.pop("gif_images", None)
            done += 1
    return done


def probe_gif_images(posts, budget=40):
    """낡은 토큰 등으로 로고(logo.gif)가 오는 그림을 gif_images로 표시해
    두면 앱이 원문에서 새 그림 주소를 뽑아 카드 안에서 바로 재생한다.
    한 번 확인한 글은 gif_checked로 건너뛰되, 주소가 새로고침되면
    refresh_image_urls가 표시를 지워 다시 판정한다."""
    cands = [x for x in posts if x.get("images") and not x.get("gif_checked")]
    cands.sort(key=lambda x: (x.get("date") or "", int(x.get("no") or 0)), reverse=True)
    done = 0
    for x in cands[:budget]:
        gifs = []
        ok = True
        for u in x.get("images") or []:
            try:
                req = urllib.request.Request(
                    u, method="HEAD",
                    headers={"User-Agent": "Mozilla/5.0"})
                with urllib.request.urlopen(req, timeout=10) as r:
                    disp = r.headers.get("Content-Disposition") or ""
                    if "logo.gif" in disp:
                        gifs.append(u)
            except Exception:
                ok = False
                break
        if not ok:
            continue  # 확인 실패는 다음 수집에서 재시도
        x["gif_images"] = gifs
        x["gif_checked"] = True
        done += 1
    return done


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
            # 실패해도 이전 해시를 남겨 다음 성공 때 변경 감지가 끊기지 않게 한다
            prev = (prev_status or {}).get(key) or {}
            status[key] = {"status": "error", "error": str(e)[:200],
                           "hash": prev.get("hash"), "bytes": prev.get("bytes")}
    return status, changed


def collect_dc(existing):
    by_no = {}
    for x in existing or []:
        if x.get("no") and not is_adult_title(x.get("title")):  # 큐레이션된 기존 글은 말머리와 무관하게 유지
            by_no[int(x["no"])] = dict(x)
    new_count, errors = 0, []
    # 넓힌 수집 범위가 옛 글 placeholder를 한꺼번에 쏟아내지 않게,
    # 기존 큐레이션의 최신 날짜 이후 글만 신규 후보로 넣는다.
    latest_date = max((x.get("date") or "" for x in by_no.values()), default="")
    for page_no in range(1, 11):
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
            if category not in ("정보", "공략", "소식"):
                continue
            title = htmlmod.unescape(re.sub("<[^>]+>", "", t.group(1))).strip()
            no = int(m.group(1))
            if no in DC_EXCLUDE or is_adult_title(title):
                continue
            d = re.search(r'class="gall_date"[^>]*title="([^"]*)"', row)
            rec = re.search(r'class="gall_recommend">([^<]*)', row)
            date = d.group(1)[:10] if d else ""
            recommend = rec.group(1).strip() if rec else ""
            if no in by_no:
                by_no[no].update({"title": title, "date": date or by_no[no].get("date", ""),
                                  "recommend": recommend or by_no[no].get("recommend", ""),
                                  "category": category})
            elif date >= latest_date and (category in ("정보", "공략") or any(k in title for k in DC_KEYWORDS)):
                by_no[no] = {
                    "no": no, "title": title, "date": date, "recommend": recommend,
                    "url": f"https://gall.dcinside.com/mgallery/board/view/?id=mhmobile&no={no}",
                    "category": category,
                    "summary": "새로 수집된 개념글 공략 후보 — 요약은 다음 Muse 4시간 점검에서 추가됩니다.",
                }
                new_count += 1
    posts = sorted(by_no.values(),
                   key=lambda x: (x.get("date") or "", int(x["recommend"]) if str(x.get("recommend", "")).isdigit() else 0),
                   reverse=True)[:200]  # 정보공략 보관 상한: 계속 쌓이게 80→200
    return posts, new_count, errors


LEAK_SEASON = ["S1", "S2", "시즌1", "시즌 1", "시즌2", "시즌 2"]
LEAK_SEASON_WITH = ["정보", "업데이트", "신규", "캐릭터", "모험가", "일정", "무기", "삽화", "동반자", "몬스터", "이벤트", "패치", "밸런스", "변경", "추가", "공개", "준비", "정리", "공략", "세팅", "티어", "보상", "쿠폰"]


def is_leak_title(title):
    # 잡담 글까지 긁지 않게 정보성 제목만: 마이닝 자체, 유출/스포+대상,
    # 신캐+구체 정보, 시즌+정보성 단어 조합
    if is_adult_title(title):
        return False
    if any(k in title for k in ("없음", "만보면", "안뽑고")):
        return False
    if any(k in title for k in ("마이닝", "미래시", "데이터마이닝", "패치노트", "밸런스 패치")):
        return True
    if any(k in title for k in ("유출", "스포")) and any(
            k in title for k in ("신캐", "시즌", "S1", "S2", "신몹", "레딧", "신규", "캐릭", "몹", "무기", "삽화", "동반자", "이벤트", "스킨", "맵", "지역")):
        return True
    if "신캐" in title and any(k in title for k in (
            "스킨", "모습", "속성", "장비", "정보", "공개", "출시", "모티브")):
        return True
    if any(k in title for k in ("신규 SSR", "신규 모험가", "신규 캐릭터", "신규 몬스터", "신규 무기",
                                  "신규 삽화", "신규 동반자", "신규 이벤트", "신규 스킨", "신규 맵")):
        return True
    return (any(k in title for k in LEAK_SEASON)
            and any(k in title for k in LEAK_SEASON_WITH))


def collect_dc_leaks(existing, exclude_nos=()):
    by_no = {}
    for x in existing or []:
        if x.get("no") and int(x["no"]) not in DC_EXCLUDE and not is_adult_title(x.get("title")):
            by_no[int(x["no"])] = dict(x)
    new_count, errors = 0, []
    latest_date = max((x.get("date") or "" for x in by_no.values()), default="")
    for page_no in range(1, 16):
        url = ("https://gall.dcinside.com/mgallery/board/lists/"
               f"?id=mhmobile&page={page_no}")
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
            title = htmlmod.unescape(re.sub("<[^>]+>", "", t.group(1))).strip()
            no = int(m.group(1))
            if no in DC_EXCLUDE or no in exclude_nos or not is_leak_title(title):
                continue
            subj = re.search(r'class="gall_subject"[^>]*>(.*?)</td>', row, re.S)
            category = ""
            if subj:
                category = re.sub(r'[^가-힣]', '',
                                  htmlmod.unescape(re.sub("<[^>]+>", "", subj.group(1))))
            d = re.search(r'class="gall_date"[^>]*title="([^"]*)"', row)
            rec = re.search(r'class="gall_recommend">([^<]*)', row)
            date = d.group(1)[:10] if d else ""
            recommend = rec.group(1).strip() if rec else ""
            if no in by_no:
                by_no[no].update({"title": title, "date": date or by_no[no].get("date", ""),
                                  "recommend": recommend or by_no[no].get("recommend", ""),
                                  "category": category or by_no[no].get("category", ""),
                                  "unofficial": True, "spoiler": "스포" in title})
            elif date >= latest_date:
                by_no[no] = {
                    "no": no, "title": title, "date": date, "recommend": recommend,
                    "url": f"https://gall.dcinside.com/mgallery/board/view/?id=mhmobile&no={no}",
                    "category": category or "일반", "unofficial": True,
                    "spoiler": "스포" in title,
                    "summary": "새로 수집된 데이터 마이닝 글 — 요약은 다음 Muse 4시간 점검에서 추가됩니다.",
                }
                new_count += 1
    posts = sorted(by_no.values(),
                   key=lambda x: (x.get("date") or "", int(x["recommend"]) if str(x.get("recommend", "")).isdigit() else 0),
                   reverse=True)[:120]  # 시즌정보(데이터 마이닝) 보관 상한: 60→120
    return posts, new_count, errors


def main():
    news = json.loads((ROOT / "news.json").read_text(encoding="utf-8"))
    now = datetime.datetime.now(datetime.timezone(datetime.timedelta(hours=9)))
    prev_status = news.get("source_status") or {}
    status, changed = check_sources(prev_status)
    posts, new_count, dc_errors = collect_dc(news.get("dc_posts"))
    # 폴백: 수집이 비거나 기존보다 크게 줄면 기존 정상 데이터를 덮지 않는다
    if posts and len(posts) >= min(len(news.get("dc_posts") or []), 5):
        news["dc_posts"] = posts
    elif news.get("dc_posts"):
        posts = news["dc_posts"]
    leaks, leak_new, leak_errors = collect_dc_leaks(news.get("dc_leaks"), {int(x["no"]) for x in posts if x.get("no")})
    if leaks and len(leaks) >= min(len(news.get("dc_leaks") or []), 3):
        news["dc_leaks"] = leaks
    elif news.get("dc_leaks"):
        leaks = news["dc_leaks"]
    # 카드뉴스는 사진 있는 글만 뜨므로, 새 글 사진 채우기가 수집의 필수 단계다.
    img_filled = enrich_images(posts) + enrich_images(leaks)
    # 이미 본문이 있는 글도 제목만 확인 요약이 남아 있으면 본문 발췌로 교체
    refresh_placeholder_summaries(posts)
    refresh_placeholder_summaries(leaks)
    refresh_image_urls(posts)
    refresh_image_urls(leaks)
    probe_gif_images(posts)
    probe_gif_images(leaks)
    status["dc_recommend"] = ({"status": "error", "error": dc_errors[0]}
                              if dc_errors and not posts
                              else {"status": 200, "new_candidates": new_count,
                                    "pages": 10, "leak_pages": 15, "total": len(posts),
                                    "leak_new": leak_new, "leak_total": len(leaks),
                                    "images_filled": img_filled,
                                    "leak_errors": leak_errors[:1]})
    any_ok = any(v.get("status") == 200 for v in status.values())
    news["last_attempt_at"] = now.isoformat(timespec="seconds")
    if any_ok:
        news["checked_at"] = now.isoformat(timespec="seconds")
    # 전부 실패하면 checked_at을 올리지 않아 오래됨 경고가 그대로 뜬다
    news["source_status"] = status
    news["changed_sources"] = changed
    for e in news.get("events", []):
        ends = e.get("ends")
        e["ended"] = bool(ends and datetime.datetime.fromisoformat(ends) < now)
    news["dc_note"] = ("개념글 정보·공략·소식을 넓게 추렸어요. 위 데이터 마이닝 섹션은 "
                       "개념글이 아닌 신캐·시즌 비공식 정보 글이에요. 누르면 앱 안에서 원문을 바로 볼 수 있어요. 4시간마다 최신화해요.")
    if not isinstance(news.get("events"), list) or not news["events"]:
        raise SystemExit("events 비어 있음 — 기존 news.json 보존하고 중단")
    tmp = ROOT / "news.json.tmp"
    tmp.write_text(json.dumps(news, ensure_ascii=False, indent=1), encoding="utf-8")
    tmp.replace(ROOT / "news.json")
    print("checked_at", news["checked_at"], "changed", changed,
          "dc_new", new_count, "dc_total", len(posts),
          "leak_new", leak_new, "leak_total", len(leaks))


if __name__ == "__main__":
    main()
