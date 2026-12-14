import { forms, formAtlas } from './forms.js?v=20261214f';
import { quad, clouds, copy, resolve } from './clouds.js?v=20261214i';

export async function createRenderer(canvas,onVolumeReady) {
  const gl=canvas.getContext('webgl2',{
    alpha:false,depth:false,stencil:false,antialias:false,
    preserveDrawingBuffer:false,powerPreference:'high-performance'
  });
  if(!gl)throw Error('WebGL 2 unavailable');
  const debug=gl.getExtension('WEBGL_debug_renderer_info');
  if(debug && /swiftshader|llvmpipe|software renderer/i.test(gl.getParameter(debug.UNMASKED_RENDERER_WEBGL))){
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    throw Error('Software WebGL');
  }

  // Queue GPU work before waiting for the volume. Asking for compile/link
  // status immediately can stall the UI for the entire first compilation.
  const parallel=gl.getExtension('KHR_parallel_shader_compile');
  function shader(type,text){
    const obj=gl.createShader(type);
    gl.shaderSource(obj,text);
    gl.compileShader(obj);
    return obj;
  }
  const vertex=shader(gl.VERTEX_SHADER,quad);
  function link(text){
    const program=gl.createProgram();
    const fragment=shader(gl.FRAGMENT_SHADER,text);
    gl.attachShader(program,vertex);
    gl.attachShader(program,fragment);
    gl.linkProgram(program);
    return {program,fragment};
  }
  function bindings(job,names,units){
    const {program,fragment}=job;
    if(!gl.getProgramParameter(program,gl.LINK_STATUS)){
      throw Error(gl.getShaderInfoLog(fragment)||gl.getShaderInfoLog(vertex)||gl.getProgramInfoLog(program)||'WebGL context lost');
    }
    gl.deleteShader(fragment);
    const u={program};
    gl.useProgram(program);
    for(const name of names.split(' '))u[name]=gl.getUniformLocation(program,name);
    for(const [key,unit] of Object.entries(units)){
      gl.uniform1i(gl.getUniformLocation(program,key),unit);
    }
    return u;
  }
  const source=fetch('./volume.bin').then(r=>r.arrayBuffer());
  const primary=link(clouds), screen=link(copy), temporal=link(resolve);
  const bytes=await source;
  if(bytes.byteLength!==128**3*2)throw Error('Volume unavailable');
  onVolumeReady?.();
  if(parallel){
    const pending=[primary,screen,temporal];
    while(!gl.isContextLost() && pending.some(p=>!gl.getProgramParameter(p.program,parallel.COMPLETION_STATUS_KHR))){
      await new Promise(done=>setTimeout(done,16));
    }
  }
  const uniforms='clock frame detailed eye basis anchor axes moonlight sourceDir oldEye oldBasis light blend painting resolution phase cloudPose[0] cloudShape[0] cloudGrowth[0] formCount convection overturn';
  const samplers={volume:0,parcels:1,occupied:2,history:3,outlines:5};
  const scene=bindings(primary,uniforms,samplers);
  const display=bindings(screen,'source',{source:3});
  const expand=bindings(temporal,'offset texel aspect blend camera translation',{history:3,rays:4});
  // A specialised flight program can omit the entire near-field integral.
  // Let capable drivers build it in the background after the first frame.
  let flightJob,flightProgram,flightQueued=false;
  function scheduleFlight(){
    if(flightQueued || !parallel)return;
    flightQueued=true;
    flightJob=link(clouds.replace('uniform bool painting;', 'const bool painting=false;'));
  }
  function texture(unit,dim=gl.TEXTURE_2D){
    const t=gl.createTexture();
    gl.activeTexture(gl.TEXTURE0+unit);
    gl.bindTexture(dim,t);
    gl.texParameteri(dim,gl.TEXTURE_MAG_FILTER,gl.LINEAR);
    gl.texParameteri(dim,gl.TEXTURE_MIN_FILTER,gl.LINEAR);
    if(unit!==0){
      gl.texParameteri(dim,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);
      gl.texParameteri(dim,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
      if(dim===gl.TEXTURE_3D)gl.texParameteri(dim,gl.TEXTURE_WRAP_R,gl.CLAMP_TO_EDGE);
    }
    return t;
  }
  texture(0,gl.TEXTURE_3D);
  gl.texImage3D(gl.TEXTURE_3D,0,gl.RG8,128,128,128,0,gl.RG,gl.UNSIGNED_BYTE,new Uint8Array(bytes));
  gl.generateMipmap(gl.TEXTURE_3D);
  gl.texParameteri(gl.TEXTURE_3D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_NEAREST);
  // One tiny, shared distance texture for all automatic formations.
  texture(5);
  gl.texImage2D(gl.TEXTURE_2D,0,gl.R8,160,160*forms.length,0,gl.RED,gl.UNSIGNED_BYTE,formAtlas());
  texture(1,gl.TEXTURE_3D);
  gl.texImage3D(gl.TEXTURE_3D,0,gl.R8,1,1,1,0,gl.RED,gl.UNSIGNED_BYTE,null);
  texture(2);
  gl.texImage2D(gl.TEXTURE_2D,0,gl.R8,1,1,0,gl.RED,gl.UNSIGNED_BYTE,null);
  let gridW=0,gridH=0,gridD=0;
  function upload(mask){
    const {w,h,d,field,occupied}=mask;
    const fresh=w!==gridW||h!==gridH||d!==gridD;
    if(fresh){
      gridW=w;gridH=h;gridD=d;
      gl.activeTexture(gl.TEXTURE1);
      gl.texImage3D(gl.TEXTURE_3D,0,gl.R8,w,h,d,0,gl.RED,gl.UNSIGNED_BYTE,null);
      gl.activeTexture(gl.TEXTURE2);
      gl.texImage2D(gl.TEXTURE_2D,0,gl.R8,w,h,0,gl.RED,gl.UNSIGNED_BYTE,null);
    }
    const b=mask.dirty;
    if(b.w&&b.h&&b.d){
      // Keep row/slice strides of the source. No temporary JS staging copy.
      gl.pixelStorei(gl.UNPACK_ROW_LENGTH,w);
      gl.pixelStorei(gl.UNPACK_IMAGE_HEIGHT,h);
      gl.activeTexture(gl.TEXTURE1);
      gl.texSubImage3D(gl.TEXTURE_3D,0,b.x,b.y,b.z,b.w,b.h,b.d,gl.RED,gl.UNSIGNED_BYTE,field,(b.z*h+b.y)*w+b.x);
      gl.pixelStorei(gl.UNPACK_IMAGE_HEIGHT,0);
      gl.activeTexture(gl.TEXTURE2);
      gl.texSubImage2D(gl.TEXTURE_2D,0,b.x,b.y,b.w,b.h,gl.RED,gl.UNSIGNED_BYTE,occupied,b.y*w+b.x);
      gl.pixelStorei(gl.UNPACK_ROW_LENGTH,0);
    }
    mask.uploaded();
  }

  function target(unit,w,h){
    const t=texture(unit);
    gl.texStorage2D(gl.TEXTURE_2D,1,gl.RGBA8,w,h);
    const fb=gl.createFramebuffer();
    gl.bindFramebuffer(gl.FRAMEBUFFER,fb);
    gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,t,0);
    gl.bindFramebuffer(gl.FRAMEBUFFER,null);
    return {fb,t,w,h};
  }
  function disposeTarget(buffer){
    if(buffer){
      gl.deleteFramebuffer(buffer.fb);
      gl.deleteTexture(buffer.t);
    }
  }
  let frame=0,priorEye,priorBasis,history=[],rays;
  const offsets=[-.125,.375,-.375,.125];
  function resize(w,h){
    if(w===canvas.width && h===canvas.height && history.length){frame=0;return;}
    for(const b of history)disposeTarget(b);
    disposeTarget(rays);
    rays=null;
    canvas.width=w;canvas.height=h;
    gl.viewport(0,0,w,h);
    history=[target(3,w,h),target(3,w,h)];
    frame=0;
  }
  const relative=new Float32Array(9),delta=new Float32Array(3);
  function project(basis,eye){
    for(let i=0;i<3;i++){
      const x=priorBasis[3*i],y=priorBasis[3*i+1],z=priorBasis[3*i+2];
      delta[i]=x*(eye[0]-priorEye[0])+y*(eye[1]-priorEye[1])+z*(eye[2]-priorEye[2]);
      for(let j=0;j<9;j+=3)relative[j+i]=x*basis[j]+y*basis[j+1]+z*basis[j+2];
    }
    gl.uniformMatrix3fv(expand.camera,false,relative);
    gl.uniform3fv(expand.translation,delta);
  }
  const poses=new Float32Array(12),shapes=new Float32Array(12),growth=new Float32Array(9);
  const empty=[];
  function draw({time,light,mask,update,blend=.18,detail=1,eye,basis,anchor,axes,night,sun,sampling=1,formations=empty,turbulence=1,overturn=time*turbulence}){
    if(flightJob && gl.getProgramParameter(flightJob.program,parallel.COMPLETION_STATUS_KHR)){
      try{flightProgram=bindings(flightJob,uniforms,samplers);}
      catch{gl.deleteProgram(flightJob.program);}
      flightJob=null;
    }
    const painting=!!mask?.field;
    const u=painting||!flightProgram?scene:flightProgram;
    const width=canvas.width,height=canvas.height;
    const w=Math.round(width*sampling),h=Math.round(height*sampling);
    const sparse=sampling<1;
    if(sparse&&(!rays||rays.w!==w||rays.h!==h)){
      disposeTarget(rays);
      rays=target(4,w,h);
    }
    const phaseX=sparse?((frame%4)*.25-.375):0;
    const phaseY=sparse?offsets[frame%4]:0;
    const read=history[frame%2], next=history[1-frame%2];
    if(!frame){blend=1;priorEye=eye;priorBasis=basis;}
    gl.useProgram(u.program);
    gl.uniform1f(u.clock,time);
    gl.uniform1f(u.overturn,overturn);
    // Vertical travel in km, with a small speed difference between scales.
    gl.uniform3f(u.convection,.006*overturn,.014*overturn,.002*overturn);
    const count=formations.length;
    gl.uniform1i(u.formCount,count);
    if(count){
      for(let i=0;i<count;i++){
        const {right,center,radius,index,progress,density,points}=formations[i];
        const j=4*i,k=3*i;
        poses.set(center,j);poses[j+3]=radius;
        shapes[j]=right[0];shapes[j+1]=right[2];shapes[j+2]=index;shapes[j+3]=points[0][2];
        growth[k]=progress;growth[k+1]=density;growth[k+2]=1/forms.length;
      }
      gl.uniform4fv(u['cloudPose[0]'],poses);
      gl.uniform4fv(u['cloudShape[0]'],shapes);
      gl.uniform3fv(u['cloudGrowth[0]'],growth);
    }
    gl.uniform1f(u.frame,frame%4096);
    gl.uniform1f(u.detailed,detail);
    gl.uniform1f(u.blend,sparse?1:blend);
    gl.uniform3fv(u.light,light);
    gl.uniform1f(u.moonlight,night);
    gl.uniform3fv(u.sourceDir,sun);
    gl.uniform3fv(u.eye,eye);
    gl.uniform3fv(u.oldEye,priorEye);
    gl.uniformMatrix3fv(u.oldBasis,false,priorBasis);
    gl.uniformMatrix3fv(u.basis,false,basis);
    gl.uniform2f(u.resolution,w,h);
    gl.uniform3f(u.phase,phaseX,phaseY,sparse ? .32 : .89);
    if(u===scene){
      gl.uniform1i(u.painting,painting);
      if(painting){
        gl.uniform3fv(u.anchor,anchor);
        gl.uniformMatrix3fv(u.axes,false,axes);
        if(update)upload(mask);
      }
    }
    gl.activeTexture(gl.TEXTURE3);
    gl.bindTexture(gl.TEXTURE_2D,read.t);
    gl.bindFramebuffer(gl.FRAMEBUFFER,sparse?rays.fb:next.fb);
    if(sparse)gl.viewport(0,0,w,h);
    gl.drawArrays(gl.TRIANGLES,0,3);
    if(sparse){
      gl.bindFramebuffer(gl.FRAMEBUFFER,next.fb);
      gl.viewport(0,0,width,height);
      gl.useProgram(expand.program);
      gl.uniform1f(expand.aspect,width/height);
      gl.uniform2f(expand.offset,phaseX/w,phaseY/h);
      gl.uniform2f(expand.texel,1/w,1/h);
      gl.uniform1f(expand.blend,blend);
      project(basis,eye);
      gl.drawArrays(gl.TRIANGLES,0,3);
    }
    priorEye=eye;priorBasis=basis;
    frame++;
    gl.bindFramebuffer(gl.FRAMEBUFFER,null);
    gl.useProgram(display.program);
    gl.bindTexture(gl.TEXTURE_2D,next.t);
    gl.drawArrays(gl.TRIANGLES,0,3);
    if(frame===2 && !flightQueued && !painting && detail===1)scheduleFlight();
  }
  const maxSide=Math.min(gl.getParameter(gl.MAX_TEXTURE_SIZE),gl.getParameter(gl.MAX_RENDERBUFFER_SIZE),
    ...gl.getParameter(gl.MAX_VIEWPORT_DIMS));
  return {resize,draw,maxSide,dispose(){if(!gl.isContextLost())gl.getExtension('WEBGL_lose_context')?.loseContext();}};
}
