"""Browser smoke test for the static portfolio; no network requests are needed."""
from pathlib import Path
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from threading import Thread
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[1]
server = ThreadingHTTPServer(("127.0.0.1", 0), lambda *a, **k: SimpleHTTPRequestHandler(*a, directory=str(ROOT), **k))
Thread(target=server.serve_forever, daemon=True).start()
base = f"http://127.0.0.1:{server.server_port}"
try:
    with sync_playwright() as p:
        browser = p.chromium.launch()
        for width in (375, 800, 1024, 1440):
            page = browser.new_page(viewport={"width": width, "height": 850}, reduced_motion="reduce")
            errors, missing = [], []
            page.on("pageerror", lambda e: errors.append(str(e)))
            page.on("response", lambda r: missing.append(r.url) if r.status >= 400 and r.url.startswith(base) else None)
            page.goto(base + "/")
            page.evaluate("document.fonts.ready")
            assert page.evaluate("document.documentElement.scrollWidth <= innerWidth + 1"), f"Overflow at {width}px"
            assert not page.locator('#links a[href="#writing"]').count()
            assert not page.locator('#writing, a[href="blog/"]').count()
            assert page.locator(".project").count() == 5
            assert page.locator(".project details").count() == 5
            assert page.locator("a[data-demo]").count() == 10
            assert all(x.startswith("https://") for x in page.locator("a[data-demo]").evaluate_all("(links) => links.map(a => a.href)"))
            page.locator('[data-filter="ml"]').click()
            assert page.locator(".project:visible").count() == 2
            page.locator('[data-filter="all"]').click()
            assert page.locator(".project:visible").count() == 5
            page.locator(".compact details summary").first.click()
            assert page.locator(".compact details").first.get_attribute("open") is not None
            assert page.evaluate("document.documentElement.scrollWidth <= innerWidth + 1"), f"Expanded details overflow at {width}px"
            page.locator("#review-more").click()
            assert page.locator("#caught").inner_text() == "61"
            assert page.locator("#alerts").inner_text() == "93"
            page.locator("#baseline").click()
            assert page.locator("#caught").inner_text() == "52"
            assert page.locator("#alerts").inner_text() == "55"
            page.locator("#theme").click()
            assert page.locator("html").get_attribute("data-theme") == "light"
            assert page.locator("#theme").get_attribute("aria-label") == "Toggle theme"
            if width <= 1050:
                page.locator("#menu").click()
                assert page.locator("#links").is_visible()
                page.locator('#links a[href="#about"]').click()
                assert not page.locator("#links").is_visible()
            page.locator('[data-architecture="edgevision-ai"]').click()
            assert page.locator("#arch-title strong").inner_text() == "EdgeVision"
            page.locator(".featured .image-button").click()
            assert page.locator("#preview").is_visible()
            page.locator("#close").click()
            assert not errors and not missing, (errors, missing)
            assert page.request.get(base + "/Mula-Sreeja-Resume.pdf").ok
            page.goto(base + "/blog/")
            assert page.get_by_text("No published posts yet.").is_visible()
            assert not page.locator('a[href*=".drafts"]').count()
            print(f"Passed {width}px")
            page.close()
        browser.close()
finally:
    server.shutdown()
