"""Run with python tests/engine_browser.py /path/to/three.r128.min.js"""
import os
import sys,threading
from http.server import SimpleHTTPRequestHandler,ThreadingHTTPServer
from pathlib import Path
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parents[1]
three=Path(sys.argv[1]).read_bytes()
server=ThreadingHTTPServer(('127.0.0.1',0),SimpleHTTPRequestHandler)
threading.Thread(target=server.serve_forever,daemon=True).start()
marker='// Initial dungeon renders behind overlays, which also own their illustrated art.'
probe="""window.checkEngines=()=>!!navigation && !!debris;
window.exercise=()=>{
const field=stoneField(11,128);
if(field(0,42)!==field(128,42))throw Error('seam');
const gridTest=[[0,1,0],[0,1,0],[0,0,0]];
navigation.reset();
const target=navigation.waypoint({x:2,z:2},{x:10,z:2},gridTest,4,(x,z,a,b)=>a<4);
navigation.reset();
if(!target || target.z<7)throw Error('route');
SET.quality=1;burst(6,1,6,0xffffff,7,1);
const f=fx[fx.length-1];
if(!debris.has(f))throw Error('shard');
debris.step(.02);debris.reset();
const fieldDistances=getMonsterNavigation();
const far=fieldDistances.indexOf(Math.max(...fieldDistances));
const enemy={x:(far%GW+.5)*CELL,z:(Math.floor(far/GW)+.5)*CELL,r:.3};
const turn=navigation.waypoint(enemy,P,grid,CELL,los);
if(!turn || solid(turn.x,turn.z))throw Error('real maze route');
state='playing';paused=false;P.hp=10000;
makeShot(0,0,0);for(let j=0;j<12;j++)updateProjectiles(1/60);
if(!fx.some(f=>f.kind==='spark')||!fx.some(f=>f.kind==='smoke'))throw Error('wall impact');
for(let i=0;i<20;i++)update(1/60);
if(!navigation || !debris)throw Error('lost integration');
window.meshes=window.DEPTHS_BESTIARY.TYPES.flatMap(t=>window.DEPTHS_BESTIARY.build(t).userData.bestiary.lod.levels.map(l=>l.object.geometry));
return [THREE.REVISION,meshes.length,grid.length,renderer.info.render.calls];
};
"""
def inject(s):
    assert marker in s
    return s.replace(marker,probe+marker,1).replace('  requestAnimationFrame(loop);','  // Single frame for software rendering',1)
with sync_playwright() as p:
 b=p.chromium.launch(executable_path=os.getenv('CHROMIUM','/usr/bin/chromium'),args=['--no-sandbox','--enable-unsafe-swiftshader'])
 for name in ['index.html','PLAY_DIRECTLY.html']:
  page=b.new_page()
  errors=[]
  page.on('pageerror',lambda e: (errors.append(str(e)),print(str(e)[:350],flush=True)))
  page.on('console',lambda m:print(m.text[:260],flush=True) if m.type in ('warning','error') else None)
  page.route('**/three.min.js',lambda r:r.fulfill(body=three,content_type='application/javascript'))
  page.route('**/src/game.js',lambda r:r.fulfill(body=inject((root/'src/game.js').read_text()),content_type='application/javascript'))
  page.route('**/PLAY_DIRECTLY.html',lambda r:r.fulfill(body=inject((root/name).read_text()),content_type='text/html'))
  page.goto(f'http://127.0.0.1:{server.server_port}/index.html' if name=='index.html' else (root/name).as_uri())
  page.wait_for_function('window.checkEngines?.()',timeout=60000)
  print(name,page.evaluate('exercise()'),flush=True)
  page.wait_for_function('meshes.length===18 && meshes.every(g=>g.userData.meshopt)',timeout=8000)
  assert not errors,errors
  page.close()
 b.close()
server.shutdown()
