// Blend opposite samples so stone wear repeats across the texture boundary.
function stoneField(seed, size) {
  const noise = new FastNoiseLite(seed);
  noise.SetFrequency(4 / size);
  const sample = (x,y) => noise.GetNoise(x,y) + .35 * noise.GetNoise(3*x,3*y);
  const smooth = t => t*t*(3-2*t);
  return (x,y) => {
    const u=smooth(x/size), v=smooth(y/size);
    const row = j => (1-u)*sample(x,j) + u*sample(x-size,j);
    return (1-v)*row(y) + v*row(y-size);
  };
}

function weatherStone(ctx, seed) {
  const size=128, field=stoneField(seed,size);
  const tile=document.createElement('canvas');
  tile.width=tile.height=size;
  const brush=tile.getContext('2d'), pixels=brush.createImageData(size,size);
  for(let j=0;j<size*size;j++){
    const value=field(j%size,Math.floor(j/size));
    const offset=j*4;
    if(value>0) pixels.data.set([220,203,172],offset);
    pixels.data[offset+3]=Math.min(68,Math.abs(value)*(value>0?39:85));
  }
  brush.putImageData(pixels,0,0);
  ctx.drawImage(tile,0,0,ctx.canvas.width,ctx.canvas.height);
}
