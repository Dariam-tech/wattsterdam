"""Write the house builder's default screen into index.html as plain HTML.

Search engines and AI assistants read this text (the question, the bill numbers,
the tiles) without running JavaScript. In the browser the script replaces it with
the live version.

Run after changing the builder template or its numbers:
    python3 -m http.server 8080 &   # from the repo root
    python3 src/prerender/prerender.py
Needs: pip install playwright && playwright install chromium
"""
import asyncio, re, pathlib
from playwright.async_api import async_playwright

ROOT = pathlib.Path(__file__).resolve().parents[2]
INDEX = ROOT / "index.html"
START, END = "<!-- prerender:start -->", "<!-- prerender:end -->"

async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch()
        pg = await b.new_page(viewport={"width": 1280, "height": 800}, reduced_motion="reduce")
        await pg.goto("http://localhost:8080/", wait_until="networkidle")
        await pg.wait_for_timeout(300)
        html = await pg.evaluate("document.getElementById('wd-root').innerHTML")
        await b.close()
    html = re.sub(r"<!-- prerender:(start|end) -->", "", html)
    src = INDEX.read_text()
    i, j = src.index(START) + len(START), src.index(END)
    INDEX.write_text(src[:i] + html + src[j:])
    print("prerendered", len(html), "chars")

asyncio.run(main())
