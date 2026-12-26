// Pass a local copy of the same Three.js r128 used by the game.
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
global.THREE=require(path.resolve(process.argv[2]));
assert.equal(THREE.REVISION,'128');
const source=fs.readFileSync('src/game.js','utf8');
const addon=source.slice(source.indexOf('(function(root){'),source.indexOf("})(typeof window!=='undefined'?window:globalThis);"));
assert.ok(addon.includes('function optimizeCreatureIndices'));
const test=addon+`
root.TEST={createGeometry,SPEC,MeshoptEncoder};
})(globalThis);`;
require('node:vm').runInThisContext(test);
function faces(data){
 const result=[];
 for(let i=0;i<data.length;i+=3)result.push(data[i]+','+data[i+1]+','+data[i+2]);
 return result.sort();
}
(async()=>{
 await TEST.MeshoptEncoder.ready;
 let count=0,triangles=0;
 for(const plan of Object.values(TEST.SPEC))for(const n of [24,15,5]){
   const g=TEST.createGeometry(plan,n),before=faces(g.index.array);
   const copy=Object.entries(g.attributes).map(([name,a])=>[name,a.array.slice()]);
   await Promise.resolve();
   assert.equal(g.userData.meshopt,true);
   assert.deepEqual(faces(g.index.array),before);
   for(const [name,values] of copy)assert.deepEqual(g.attributes[name].array,values);
   count++;triangles+=before.length;
 }
 assert.equal(count,18);
 console.log('PASS',count,'meshes,',triangles,'triangles, identical winding and attributes');
})().catch(e=>{console.error(e);process.exitCode=1;});
