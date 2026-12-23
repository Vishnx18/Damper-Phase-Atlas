from pathlib import Path
import sys,json
from playwright.sync_api import sync_playwright
file=Path('dist/index.html').resolve()
with sync_playwright() as pw:
    b=pw.chromium.launch()
    ctx=b.new_context(viewport={'width':1360,'height':1040})
    assert not ctx.cookies()
    p=ctx.new_page()
    errors=[]
    p.on('pageerror',lambda e:errors.append(str(e)))
    r=p.goto(sys.argv[1] if len(sys.argv)>1 else file.as_uri())
    if len(sys.argv)>1:
        assert r.status==200 and r.body()==file.read_bytes()
    assert 'No contact' in p.inner_text('#message'),errors
    assert '100.973' in p.inner_text('#intervals')
    assert p.locator('polyline').count()==1
    p.screenshot(path='assets/study.png',full_page=True)
    p.click('#replay')
    assert 'First contact' in p.inner_text('#message')
    with p.expect_download() as f:p.click('#save')
    data=json.loads(f.value.path().read_text())
    assert 0.198<data['first']<0.2 and len(data['trace'])==401
    p.set_viewport_size({'width':390,'height':844})
    p.locator('#gap').press('End')
    assert 'No contact' in p.inner_text('#message')
    p.locator('#phase').press('Home')
    p.locator('#support').press('Home')
    p.locator('#ms').press('End')
    assert '800 ms' in p.inner_text('#duration') and '75%' in p.inner_text('#stiff')
    assert p.evaluate('document.documentElement.scrollWidth<=innerWidth')
    assert not errors,errors
    b.close()
