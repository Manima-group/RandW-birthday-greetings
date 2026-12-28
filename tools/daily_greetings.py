"""Makes one birthday greeting per child for a given day.

  python3 tools/daily_greetings.py LIST.csv OUT_FOLDER [--date 2026-12-30] [--kind video|flyer] [--check]

LIST.csv columns: Name, Date of birth, Batch, WhatsApp group. Never commit a real list to this repository.
Writes the numbered files and plan.json (order, group, message). Prints any row whose date can't be read.
"""
import argparse, calendar, csv, datetime as dt, functools, http.server, json, pathlib, re, threading, zoneinfo
from playwright.sync_api import sync_playwright

FORMATS = ("%d-%b-%Y", "%d-%B-%Y", "%d %b %Y", "%d %B %Y", "%Y-%m-%d", "%d/%m/%Y", "%d-%m-%Y")

def read_date(text):
    for f in FORMATS:
        try: return dt.datetime.strptime(text.strip(), f).date()
        except ValueError: pass

def load(path):
    good, bad = [], []
    for n, row in enumerate(csv.DictReader(open(path, encoding="utf-8-sig")), 2):
        r = {re.sub(r"\s+", " ", (k or "").strip().lower()): (v or "").strip() for k, v in row.items() if isinstance(v, str)}
        name, born = r.get("name", ""), read_date(r.get("date of birth", ""))
        if not name and not r.get("date of birth"): continue
        item = {"row": n, "name": name, "born": born, "batch": r.get("batch", ""), "group": r.get("whatsapp group", "")}
        (good if name and born else bad).append(item)
    return good, bad

def is_birthday(born, day):
    if (born.month, born.day) == (2, 29) and not calendar.isleap(day.year): return (day.month, day.day) == (2, 28)
    return (born.month, born.day) == (day.month, day.day)

def make(children, day, kind, out):
    site = pathlib.Path(__file__).resolve().parent.parent
    class Quiet(http.server.SimpleHTTPRequestHandler):
        def log_message(self, *a): pass
    srv = http.server.ThreadingHTTPServer(("127.0.0.1", 0), functools.partial(Quiet, directory=str(site)))
    threading.Thread(target=srv.serve_forever, daemon=True).start()
    with sync_playwright() as p:
        b = p.chromium.launch(channel="chrome", args=["--no-sandbox"])
        g = b.new_page(viewport={"width": 390, "height": 800})
        g.add_init_script("delete Navigator.prototype.canShare")  # use the Download path
        g.goto(f"http://127.0.0.1:{srv.server_port}/index.html")
        g.wait_for_selector("#make:not([disabled])")
        for i, c in enumerate(children):
            g.click("#tabv" if kind == "video" else "#tabf")
            g.fill("#child", c["name"]); g.select_option("#month", str(c["born"].month)); g.select_option("#day", str(c["born"].day))
            if i: g.click("#next")  # a different message for each child
            c["message"] = g.evaluate("[...document.getElementById('text').childNodes].map(n=>n.nodeName==='B'?'*'+n.textContent+'*':n.textContent).join('')")
            with g.expect_download(timeout=400000) as d: g.click("#make")
            safe = re.sub(r"[^\w]+", "-", c["name"]).strip("-")
            c["file"] = f"{i+1}-{safe}{pathlib.Path(d.value.suggested_filename).suffix}"
            d.value.save_as(str(out / c["file"])); g.wait_for_selector("#make:not([disabled])")
        b.close()
    srv.shutdown()

if __name__ == "__main__":
    a = argparse.ArgumentParser(); a.add_argument("list"); a.add_argument("out"); a.add_argument("--date"); a.add_argument("--kind", default="video", choices=("video", "flyer")); a.add_argument("--check", action="store_true")
    a = a.parse_args()
    day = dt.date.fromisoformat(a.date) if a.date else dt.datetime.now(zoneinfo.ZoneInfo("Asia/Kolkata")).date()
    good, bad = load(a.list)
    today = sorted((c for c in good if is_birthday(c["born"], day)), key=lambda c: (c["group"], c["name"].lower()))
    print(f"{day:%d %B %Y}: {len(good)} children read, {len(today)} birthday(s)")
    for c in bad: print(f"CHECK row {c['row']}: {c['name'] or 'no name'} has no readable date of birth or name")
    out = pathlib.Path(a.out); out.mkdir(parents=True, exist_ok=True)
    if today and not a.check: make(today, day, a.kind, out)
    plan = [{"order": i + 1, **{k: c.get(k) for k in ("name", "batch", "group", "file", "message")}} for i, c in enumerate(today)]
    (out / "plan.json").write_text(json.dumps(plan, ensure_ascii=False, indent=1))
    for c in plan: print(c["order"], "|", c["group"], "|", c["name"], "|", c["file"])
