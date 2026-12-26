// The local -Z axis follows the player's starting corridor.
let thresholdTick=()=>{};
function buildThreshold(){
 const root=new THREE.Group();
 root.position.set(P.x,0,P.z);root.rotation.y=P.yaw;
 levelGroup.add(root);
 const stone=new THREE.MeshStandardMaterial({color:0xa2a2ac,map:currentTheme.floorMap,bumpMap:currentTheme.floorMap,bumpScale:.035,roughness:.84});
 const iron=new THREE.MeshStandardMaterial({color:0x393041,metalness:.47,roughness:.48});
 const gold=new THREE.MeshStandardMaterial({color:0xc18b48,metalness:.48,roughness:.36});
 const rune=new THREE.MeshBasicMaterial({color:0x75faff,toneMapped:false});
 function put(geometry,material,x,y,z){
   const m=new THREE.Mesh(geometry,material);m.position.set(x,y,z);root.add(m);return m;
 }
 const box=new THREE.BoxGeometry(1,1,1);
 function block(mat,x,y,z,w,h,d){
   const m=put(box,mat,x,y,z);m.scale.set(w,h,d);return m;
 }
 const depth=-4.38, spring=2.32;
 // Individually cut wedge stones with recessed joints.
 for(let i=0;i<17;i++){
   const a=Math.PI*(i+.022)/17,b=Math.PI*(i+.978)/17;
   const shape=new THREE.Shape();
   const points=[[a,1.49],[a,2.04],[b,2.04],[b,1.49]];
   points.forEach(([angle,r],j)=>shape[j?'lineTo':'moveTo'](Math.cos(angle)*r,Math.sin(angle)*r));
   const key=i===8;
   put(new THREE.ExtrudeGeometry(shape,{depth:key?.76:.6,bevelSize:.018,bevelThickness:.025,bevelSegments:1}),key?gold:stone,0,spring,depth-.3);
 }
 for(const r of [1.5,1.58,1.98]){
   put(new THREE.TorusGeometry(r,r===1.58?.015:.045,6,48,Math.PI),r===1.58?gold:iron,0,spring,depth+.34);
 }
 const jewel=new THREE.OctahedronGeometry(.15);
 put(jewel,rune,0,4.03,depth+.51).scale.set(.75,1.65,.65);
 const fires=[],lights=[];
 for(const side of [-1,1]){
   const x=side*1.78;
   block(stone,x,1.14,depth,.48,2.28,.55);
   for(const off of [-.13,0,.13]){
     put(new THREE.CylinderGeometry(.092,.107,1.83,10),stone,x+off,1.16,depth+.3);
   }
   for(const y of [.09,.25,.38,1.99,2.11,2.26]){
     const wide=y===.09||y===2.26;
     block(wide?stone:iron,x,y,depth+.045,wide?.75:.61,wide?.18:.1,wide?.9:.78);
     block(gold,x,y+.046,depth+.05,wide?.76:.63,.024,wide?.91:.81);
   }
   const bx=side*1.53, z=depth+.64;
   put(new THREE.CylinderGeometry(.24,.095,.22,10),iron,bx,1.28,z);
   for(const y of [1.19,1.39])put(new THREE.CylinderGeometry(y>1.3?.25:.14,y>1.3?.25:.14,.045,10),gold,bx,y,z);
   block(iron,bx,1.11,z-.19,.085,.085,.5).rotation.x=.63;
   const lamp=new THREE.PointLight(0xff712b,3.4,6,1.65);
   lamp.position.set(bx,1.7,z+.24);root.add(lamp);lights.push(lamp);
   for(let j=0;j<5;j++){
     const flame=new THREE.Sprite(new THREE.SpriteMaterial({map:j===4?glowTex:VFX_TEXTURES.fire,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,toneMapped:false}));
     flame.position.set(bx,1.65,z);root.add(flame);fires.push({flame,j,bx});
   }
 }
 const cyan=new THREE.PointLight(0x40dfff,3.8,9,1.5);
 cyan.position.set(0,2.3,-5.7);root.add(cyan);
 // Fine concentric engraving, mirrored compass points and angular glyphs.
 const cv=document.createElement('canvas');cv.width=cv.height=768;
 const ctx=cv.getContext('2d');ctx.translate(384,384);
 ctx.strokeStyle='#7cfbff';ctx.shadowBlur=11;ctx.shadowColor='#00eaff';
 function line(points,w){
   ctx.lineWidth=w;ctx.beginPath();points.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));ctx.stroke();
 }
 for(const r of [136,144,239,249,322,340]){
   ctx.lineWidth=r===322?5:2;ctx.beginPath();ctx.arc(0,0,r,0,Math.PI*2);ctx.stroke();
 }
 for(let i=0;i<32;i++){
   ctx.rotate(Math.PI/16);
   line([[-12,-269],[-12,-305],[12,-285],[-12,-279]],4);
   if(i%3)line([[12,-270],[12,-303]],3);
   if(i%4===0)line([[-25,-145],[0,-230],[25,-145],[0,-110],[-25,-145]],4);
   if(i%8===0)line([[0,-122],[48,-38],[0,0],[-48,-38],[0,-122]],5);
 }
 const seal=put(new THREE.PlaneGeometry(3.18,3.18),new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(cv),transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,toneMapped:false}),0,.018,-3.08);
 seal.rotation.x=-Math.PI/2;
 const motes=new THREE.BufferGeometry(),xyz=new Float32Array(3*78);
 motes.setAttribute('position',new THREE.BufferAttribute(xyz,3));
 const ash=new THREE.Points(motes,new THREE.PointsMaterial({color:0xffb950,size:.037,map:glowTex,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false}));
 ash.frustumCulled=false;root.add(ash);
 thresholdTick=t=>{
   const near=Math.hypot(P.x-root.position.x,P.z-root.position.z)<24;
   root.visible=near;if(!near)return;
   seal.material.opacity=.59+.13*Math.sin(t*1.7);
   cyan.intensity=2.25+.38*Math.sin(t*1.7);
   lights.forEach((l,i)=>l.intensity=1.85+.26*Math.sin(12*t+i)+.24*Math.cos(23*t+i));
   for(const {flame,j,bx} of fires){
     const w=Math.sin(t*9+j*2+bx),h=.74+.16*w-.095*j;
     flame.position.x=bx+.07*Math.sin(6*t+j+bx);
     flame.position.y=1.42+h*.38;
     flame.scale.set(j===4?1.23:.28,j===4?1.6:h,1);
     flame.material.opacity=j===4?.39:.67;
   }
   for(let i=0;i<78;i++){
     const u=(i*.618+t*(.33+(i%5)*.07))%1;
     xyz[3*i]=(i%2?1:-1)*1.53+Math.sin(31*i+t*3)*(.09+u*.26);
     xyz[3*i+1]=1.5+u*1.44;xyz[3*i+2]=depth+.65+.25*Math.cos(i*7+u*5);
   }
   motes.attributes.position.needsUpdate=true;
 };
 thresholdTick(0);
}
