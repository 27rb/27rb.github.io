#!/usr/bin/env python3
"""Veille automatique : l'IA et la technologie dans le sport de haut niveau.

Chaque jour (GitHub Actions), ce script :
  1. lit des flux RSS Google Actualités construits à partir de mes mots-clés (FR et EN) ;
  2. garde les articles qui parlent à la fois de technologie/IA ET de sport ;
  3. les classe par thème (arbitrage, performance, santé, spectateurs) ;
  4. fusionne avec les articles déjà collectés, retire les doublons ;
  5. écrit veille/veille.json (lu par la page veille.html) et veille/feed.xml (mon flux RSS).
Aucune dépendance : seulement la bibliothèque standard de Python.
"""
import json, re, sys, unicodedata, urllib.parse, urllib.request
from datetime import datetime, timedelta, timezone
from email.utils import parsedate_to_datetime, format_datetime
from pathlib import Path
from xml.etree import ElementTree as ET
from xml.sax.saxutils import escape

ROOT = Path(__file__).resolve().parent.parent
OUT_JSON = ROOT / "veille" / "veille.json"
OUT_RSS = ROOT / "veille" / "feed.xml"
SITE = "https://27rb.github.io/"
KEEP_DAYS = 120
MAX_ARTICLES = 150

# Requêtes Google Actualités (mes mots-clés de veille)
QUERIES = [
    ("fr", '"intelligence artificielle" sport haut niveau'),
    ("fr", "IA arbitrage vidéo football OR basket OR rugby OR tennis"),
    ("fr", "hors-jeu semi-automatique"),
    ("fr", "IA prévention blessures sportifs"),
    ("fr", "data performance sportive athlètes IA"),
    ("fr", "IA NBA OR Euroleague OR \"basket\" technologie"),
    ("en", '"artificial intelligence" elite sport'),
    ("en", "AI referee technology sport"),
    ("en", "AI injury prediction athletes"),
    ("en", "AI sports analytics NBA OR football tracking"),
]

# Un article est gardé s'il contient au moins un terme « technologie » ET un terme « sport », et aucun terme exclu.
TECH = [r"\bia\b", r"\bai\b", "intelligence artificielle", "artificial intelligence", "algorithm", "machine learning",
        "apprentissage automatique", "deep learning", "capteur", "sensor", "tracking", "hawk-eye", r"\bvar\b", "arbitrage video",
        "video assistant", "hors-jeu semi", "semi-automated", "technolog", "data", "donnees", "analytics", "wearable", "robot"]
SPORT = ["sport", "football", "basket", r"\bnba\b", "rugby", "tennis", "athlet", "olymp", "coupe du monde", "world cup",
         "fifa", "uefa", "ligue 1", "league", "joueur", "player", "arbitr", "referee", "cyclis", "formula 1", r"\bf1\b",
         "handball", "volley", r"\bnfl\b", "champions"]
EXCLUDE = ["betting", "pari sportif", "paris sportifs", "picks", "pronostic", "casino", "mafia"]
THEMES = {
    "arbitrage": ["arbitr", "referee", "umpire", r"\bvar\b", "hors-jeu", "offside", "hawk-eye", "goal-line", "officiat", "judg", "juge"],
    "sante": ["blessure", "injur", "sante", "health", "medical", "medic", "fatigue", "recuperation", "recovery", "commotion", "concussion"],
    "performance": ["performance", "entrainement", "training", "tactique", "tactic", "analys", "statisti", "scouting", "recrutement", "coach", "data", "tracking"],
    "spectateurs": ["fan", "supporter", "spectat", "diffusion", "broadcast", "billet", "ticket", "stade", "stadium", "streaming", "audience", "experience"],
}


def norm(text: str) -> str:
    text = unicodedata.normalize("NFKD", text.lower())
    return " " + "".join(c for c in text if not unicodedata.combining(c)) + " "


def classify(title: str) -> str:
    t = norm(title)
    scores = {k: sum(bool(re.search(w, t)) for w in words) for k, words in THEMES.items()}
    best = max(scores, key=scores.get)
    return best if scores[best] else "autre"


def has(t: str, words) -> bool:
    return any(re.search(w, t) for w in words)


def relevant(title: str) -> bool:
    t = norm(title)
    return has(t, TECH) and has(t, SPORT) and not has(t, EXCLUDE)


def fetch(lang: str, query: str):
    params = {"q": query + " when:30d"}
    params.update({"hl": "fr", "gl": "FR", "ceid": "FR:fr"} if lang == "fr" else {"hl": "en-US", "gl": "US", "ceid": "US:en"})
    url = "https://news.google.com/rss/search?" + urllib.parse.urlencode(params)
    req = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0 (veille-portfolio)"})
    with urllib.request.urlopen(req, timeout=30) as r:
        root = ET.fromstring(r.read())
    for item in root.iter("item"):
        title = (item.findtext("title") or "").strip()
        source = (item.findtext("source") or "").strip()
        if source and title.endswith(" - " + source):
            title = title[: -len(source) - 3].strip()
        try:
            date = parsedate_to_datetime(item.findtext("pubDate")).astimezone(timezone.utc)
        except Exception:
            date = datetime.now(timezone.utc)
        yield {"title": title, "link": (item.findtext("link") or "").strip(), "source": source or "Google Actualités",
               "date": date.isoformat(timespec="seconds"), "lang": lang}


def key(a) -> str:
    return re.sub(r"[^a-z0-9]", "", norm(a["title"]))[:80]


def main():
    old = []
    if OUT_JSON.exists():
        old = json.loads(OUT_JSON.read_text(encoding="utf-8")).get("articles", [])
    found, errors = [], 0
    for lang, q in QUERIES:
        try:
            found.extend(a for a in fetch(lang, q) if relevant(a["title"]))
        except Exception as e:  # une requête en échec ne bloque pas les autres
            errors += 1
            print(f"Requête en échec ({q}) : {e}", file=sys.stderr)
    if errors == len(QUERIES):
        sys.exit("Aucun flux n'a pu être lu : fichier conservé tel quel.")

    limit = datetime.now(timezone.utc) - timedelta(days=KEEP_DAYS)
    merged = {}
    for a in old + found:
        a["theme"] = classify(a["title"])
        if datetime.fromisoformat(a["date"]) >= limit:
            merged.setdefault(key(a), a)
    articles = sorted(merged.values(), key=lambda a: a["date"], reverse=True)[:MAX_ARTICLES]
    new = len({key(a) for a in articles} - {key(a) for a in old})

    now = datetime.now(timezone.utc).isoformat(timespec="seconds")
    OUT_JSON.parent.mkdir(exist_ok=True)
    OUT_JSON.write_text(json.dumps({"updated": now, "topic": "L'IA et la technologie dans le sport de haut niveau",
                                    "new_today": new, "articles": articles}, ensure_ascii=False, indent=1), encoding="utf-8")

    items = "".join(
        f"<item><title>{escape(a['title'])}</title><link>{escape(a['link'])}</link><guid isPermaLink=\"false\">{key(a)}</guid>"
        f"<category>{a['theme']}</category><source url=\"{escape(a['link'])}\">{escape(a['source'])}</source>"
        f"<pubDate>{format_datetime(datetime.fromisoformat(a['date']))}</pubDate></item>" for a in articles[:50])
    OUT_RSS.write_text(
        '<?xml version="1.0" encoding="UTF-8"?><rss version="2.0"><channel>'
        "<title>Veille de Farba Niang : l'IA dans le sport de haut niveau</title>"
        f"<link>{SITE}veille.html</link><description>Articles collectés et triés automatiquement chaque jour.</description>"
        f"<language>fr</language><lastBuildDate>{format_datetime(datetime.now(timezone.utc))}</lastBuildDate>{items}</channel></rss>",
        encoding="utf-8")
    print(f"{len(articles)} articles au total, {new} nouveaux.")


if __name__ == "__main__":
    main()
