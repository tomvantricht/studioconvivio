"""Geeft gewijzigde pagina's door aan Bing e.a. via IndexNow.

Gebruik: python .github/indexnow.py [--dry-run] [<oude commit> <nieuwe commit>]
Zonder commits gaan alle adressen uit sitemap.xml mee.
"""
import json
import re
import subprocess
import sys
import time
import urllib.error
import urllib.request

HOST = "www.studio-convivio.nl"
KEY = "36c951ba4e30cb635f7cc017381334d5"  # openbaar, zelfde als de naam en inhoud van het .txt-bestand
KEY_URL = f"https://{HOST}/{KEY}.txt"


def sitemap_urls():
    with open("sitemap.xml", encoding="utf-8") as f:
        return re.findall(r"<loc>\s*(.*?)\s*</loc>", f.read())


def changed_urls(old, new):
    """Gewijzigde pagina's die in de sitemap staan; None = alles doorgeven."""
    diff = subprocess.run(["git", "diff", "--name-only", old, new],
                          capture_output=True, text=True)
    if diff.returncode != 0:  # eerste push of geforceerde push
        return None
    files = diff.stdout.splitlines()
    if f"{KEY}.txt" in files:  # sleutel net geplaatst: eerste keer alles
        return None
    pages = {f"https://{HOST}/" + ("" if f == "index.html" else f[:-5])
             for f in files if f.endswith(".html")}
    return [u for u in sitemap_urls() if u in pages]


def wait_for_key():
    for _ in range(20):
        try:
            req = urllib.request.Request(KEY_URL, headers={"User-Agent": "indexnow-notify"})
            with urllib.request.urlopen(req, timeout=15) as r:
                if r.read().decode("utf-8", "replace").strip() == KEY:
                    return
        except (urllib.error.URLError, TimeoutError):
            pass
        time.sleep(15)
    sys.exit(f"Sleutelbestand niet bereikbaar: {KEY_URL}")


def main():
    args = [a for a in sys.argv[1:] if a != "--dry-run"]
    urls = changed_urls(*args) if len(args) == 2 else None
    if urls is None:
        urls = sitemap_urls()
    print(f"{len(urls)} pagina('s):", *urls, sep="\n  ")
    if not urls or "--dry-run" in sys.argv:
        return
    wait_for_key()
    body = json.dumps({"host": HOST, "key": KEY, "keyLocation": KEY_URL,
                       "urlList": urls}).encode()
    req = urllib.request.Request("https://api.indexnow.org/indexnow", data=body,
                                 headers={"Content-Type": "application/json; charset=utf-8",
                                          "User-Agent": "indexnow-notify"})
    try:
        with urllib.request.urlopen(req, timeout=30) as r:
            print("IndexNow antwoordt:", r.status)
    except urllib.error.HTTPError as e:
        sys.exit(f"IndexNow weigert: {e.code} {e.read().decode('utf-8', 'replace')}")


if __name__ == "__main__":
    main()
