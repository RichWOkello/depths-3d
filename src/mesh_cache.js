// Reorder triangles only. Preserve every vertex ID used by skinning and UVs.
function optimizeCreatureIndices(geometry) {
  const index=geometry.index;
  if(!index || !index.count || !MeshoptEncoder.supported) return;
  MeshoptEncoder.ready.then(()=>{
    const triangles=new Uint32Array(index.array);
    const [remap,count]=MeshoptEncoder.reorderMesh(triangles,true,false);
    const original=new Uint32Array(count);
    for(let i=0;i<remap.length;i++) if(remap[i]<count) original[remap[i]]=i;
    for(let i=0;i<triangles.length;i++) triangles[i]=original[triangles[i]];
    if(geometry.index!==index) return;
    if(index.array.set) index.array.set(triangles);
    else for(let i=0;i<triangles.length;i++) index.array[i]=triangles[i];
    index.needsUpdate=true;
    geometry.userData=geometry.userData||{};
    geometry.userData.meshopt=true;
  }).catch(()=>{}); // Optional acceleration. The original index remains usable.
}
