import init from './vendor/jolt.mjs';

export async function createDebris(){
  const J=await init(), settings=new J.JoltSettings();
  settings.mMaxWorkerThreads=0;
  settings.mMaxBodies=128;
  const pairs=new J.ObjectLayerPairFilterTable(2);
  pairs.EnableCollision(0,1);
  const layers=new J.BroadPhaseLayerInterfaceTable(2,2);
  for(let i=0;i<2;i++){
    const layer=new J.BroadPhaseLayer(i);
    layers.MapObjectToBroadPhaseLayer(i,layer);
    J.destroy(layer);
  }
  settings.mObjectLayerPairFilter=pairs;
  settings.mBroadPhaseLayerInterface=layers;
  settings.mObjectVsBroadPhaseLayerFilter=new J.ObjectVsBroadPhaseLayerFilterTable(layers,2,pairs,2);
  const world=new J.JoltInterface(settings);
  J.destroy(settings);
  const bodies=world.GetPhysicsSystem().GetBodyInterface(), active=new Map();
  function add(shape,x,y,z,dynamic){
    const p=new J.RVec3(x,y,z), q=new J.Quat(0,0,0,1);
    const cfg=new J.BodyCreationSettings(shape,p,q,dynamic?J.EMotionType_Dynamic:J.EMotionType_Static,dynamic?1:0);
    cfg.mRestitution=.43;
    const body=bodies.CreateBody(cfg);
    J.destroy(cfg); J.destroy(p); J.destroy(q);
    bodies.AddBody(body.GetID(),dynamic?J.EActivation_Activate:J.EActivation_DontActivate);
    return body;
  }
  const bounds=new J.Vec3(512,.5,512);
  add(new J.BoxShape(bounds),0,-.5,0,false);
  J.destroy(bounds);
  const sphere=new J.SphereShape(.07);
  sphere.AddRef();
  function spawn(f){
    if(active.size>=48)return;
    const p=f.mesh.position, body=add(sphere,p.x,Math.max(.07,p.y),p.z,true);
    const velocity=new J.Vec3(f.vx,f.vy,f.vz);
    body.SetLinearVelocity(velocity);
    J.destroy(velocity);
    active.set(f,body);
  }
  function release(f){
    const body=active.get(f);
    if(!body)return;
    const id=body.GetID();
    bodies.RemoveBody(id);
    bodies.DestroyBody(id);
    active.delete(f);
  }
  function step(dt){
    if(!active.size||dt<=0)return;
    world.Step(Math.min(dt,.05),dt>1/45?2:1);
    for(const [f,body] of active){
      const p=body.GetPosition();
      f.mesh.position.set(p.GetX(),p.GetY(),p.GetZ());
    }
  }
  return {spawn,step,release,has:f=>active.has(f),reset(){for(const f of active.keys())release(f);}};
}
