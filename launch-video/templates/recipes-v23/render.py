import sys, asyncio, subprocess, os
from playwright.async_api import async_playwright
FPS=60
f0,f1,out=int(sys.argv[1]),int(sys.argv[2]),sys.argv[3]
async def main():
    tmp=out[:-4]+".part.mp4"
    ff=subprocess.Popen(["ffmpeg","-v","error","-y","-f","image2pipe","-framerate",str(FPS),"-c:v","mjpeg","-i","-",
        "-c:v","libx264","-preset","veryfast","-crf","16","-pix_fmt","yuv420p","-r",str(FPS),"-g","120",tmp],stdin=subprocess.PIPE)
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path="/usr/bin/google-chrome",args=["--no-sandbox","--allow-file-access-from-files"])
        pg=await b.new_page(viewport={"width":1920,"height":1080})
        await pg.goto("file://"+os.path.abspath(sys.argv[4] if len(sys.argv)>4 else "index.html")+""); await pg.wait_for_function("window.__ready===true")
        for f in range(f0,f1):
            await pg.evaluate(f"setT({f/FPS})")
            ff.stdin.write(await pg.screenshot(type="jpeg",quality=92))
            if f%300==0: print(out,f,flush=True)
        await b.close()
    ff.stdin.close(); rc=ff.wait()
    if rc==0: os.rename(tmp,out)
    print("done",out,rc)
asyncio.run(main())
