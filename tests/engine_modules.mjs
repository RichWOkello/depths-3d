import assert from 'node:assert/strict';
import {createNavigation} from '../src/navigation.mjs';
import {createDebris} from '../src/debris.mjs';
const nav=await createNavigation();
const grid=[[0,1,0],[0,1,0],[0,0,0]];
for(let i=0;i<3;i++){
 const point=nav.waypoint({x:2,z:2},{x:10,z:2},grid,4,(x,z,a,b)=>a<4);
 assert.ok(point && point.z>7,JSON.stringify(point));
 nav.reset();
}
const sim=await createDebris();
for(let round=0;round<3;round++){
 const shard={mesh:{position:{x:0,y:1,z:0,set(x,y,z){Object.assign(this,{x,y,z})}}},vx:1,vy:0,vz:0};
 sim.spawn(shard);
 let rebound=false,last=1;
 for(let j=0;j<60;j++){
   sim.step(1/60);
   const y=shard.mesh.position.y;
   if(y>last)rebound=true;
   assert.ok(y>-.03);
   last=y;
 }
 assert.ok(rebound && shard.mesh.position.x>0);
 sim.reset();
 assert.ok(!sim.has(shard));
}
console.log('PASS: Recast turns, Jolt rebound and resets');
