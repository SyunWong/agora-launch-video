import sys
from playwright.sync_api import sync_playwright
src,outp=sys.argv[1],sys.argv[2];ts=[float(x) for x in sys.argv[3].split(',')]
with sync_playwright() as p:
    b=p.chromium.launch(executable_path="/usr/bin/google-chrome",args=["--no-sandbox","--allow-file-access-from-files"])
    pg=b.new_page(viewport={"width":1920,"height":1080});pg.on('pageerror',lambda e:print('ERR',e))
    pg.goto("file://"+src);pg.wait_for_function("window.__ready===true")
    for t in ts:
        pg.evaluate(f"setT({t})");pg.screenshot(path=f"{outp}_{t}.jpg",type="jpeg",quality=88)
    b.close()
