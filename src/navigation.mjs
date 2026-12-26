import {init, NavMeshQuery} from './vendor/recast-core.mjs';
import {generateSoloNavMesh} from './vendor/recast-generators.mjs';

export async function createNavigation(){
  await init();
  let query, mesh, cache=new WeakMap();
  function reset(){
    query?.destroy();
    mesh?.destroy();
    query=mesh=null;
    cache=new WeakMap();
  }
  function build(grid,size){
    const vertices=[], faces=[];
    grid.forEach((row,z)=>row.forEach((cell,x)=>{
      if(cell!==0)return;
      const i=vertices.length/3, a=x*size, b=z*size;
      vertices.push(a,0,b,a,0,b+size,a+size,0,b+size,a+size,0,b);
      faces.push(i,i+1,i+2,i,i+2,i+3);
    }));
    const result=generateSoloNavMesh(new Float32Array(vertices),new Uint32Array(faces),
      {cs:.25,ch:.2,walkableHeight:10,walkableClimb:1,walkableRadius:2,minRegionArea:1,mergeRegionArea:4});
    if(!result.success)throw Error(result.error);
    mesh=result.navMesh;
    query=new NavMeshQuery(mesh);
  }
  function waypoint(enemy,player,grid,size,clear){
    if(!query)build(grid,size);
    const now=performance.now(), prev=cache.get(enemy);
    if(prev && prev.until>now && prev.goalX===Math.floor(player.x/size) &&
      prev.goalZ===Math.floor(player.z/size) && (!prev.point ||
      Math.hypot(prev.point.x-enemy.x,prev.point.z-enemy.z)>.24)) return prev.point;
    const pos=o=>({x:o.x,y:0,z:o.z});
    const route=query.computePath(pos(enemy),pos(player));
    let point=null;
    if(route.success)for(const p of route.path){
      if(Math.hypot(p.x-enemy.x,p.z-enemy.z)<.24)continue;
      if(!clear(enemy.x,enemy.z,p.x,p.z))break;
      point=p;
    }
    cache.set(enemy,{point,until:now+220,goalX:Math.floor(player.x/size),goalZ:Math.floor(player.z/size)});
    return point;
  }
  return {waypoint,reset};
}
