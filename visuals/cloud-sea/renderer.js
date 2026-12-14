import { quad, clouds, copy } from './clouds.js?v=20261214c';

export async function createRenderer(canvas) {
  const gl = canvas.getContext('webgl2', {
    alpha: false, depth: false, stencil: false, antialias: false,
    preserveDrawingBuffer: false, powerPreference: 'high-performance'
  });
  if (!gl) throw new Error('WebGL 2 unavailable');
  const debug=gl.getExtension('WEBGL_debug_renderer_info');
  if (debug && /swiftshader|llvmpipe|software renderer/i.test(gl.getParameter(debug.UNMASKED_RENDERER_WEBGL))) {
    throw new Error('Software WebGL');
  }

  function shader(type, text) {
    const obj = gl.createShader(type);
    gl.shaderSource(obj, text);
    gl.compileShader(obj);
    if (!gl.getShaderParameter(obj, gl.COMPILE_STATUS)) throw Error(gl.getShaderInfoLog(obj));
    return obj;
  }
  function program(text) {
    const obj = gl.createProgram();
    gl.attachShader(obj, shader(gl.VERTEX_SHADER, quad));
    gl.attachShader(obj, shader(gl.FRAGMENT_SHADER, text));
    gl.linkProgram(obj);
    if (!gl.getProgramParameter(obj, gl.LINK_STATUS)) throw Error(gl.getProgramInfoLog(obj));
    return obj;
  }
  function tex(unit, dim=gl.TEXTURE_2D) {
    const t = gl.createTexture();
    gl.activeTexture(gl.TEXTURE0+unit);
    gl.bindTexture(dim,t);
    gl.texParameteri(dim,gl.TEXTURE_MAG_FILTER,gl.LINEAR);
    gl.texParameteri(dim,gl.TEXTURE_MIN_FILTER,gl.LINEAR);
    if (dim===gl.TEXTURE_2D) {
      gl.texParameteri(dim,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);
      gl.texParameteri(dim,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
    }
    return t;
  }
  const bytes=await fetch('./volume.bin').then(r=>r.arrayBuffer());
  if (bytes.byteLength!==128**3*2) throw Error('Volume unavailable');
  const scene=program(clouds), display=program(copy);
  const u = {};
  for (const k of ['volume','parcels','occupied','history','clock','frame','detailed','eye','basis','anchor','axes','moonlight','sourceDir','oldEye','oldBasis','light','blend','painting','resolution']) {
    u[k] = gl.getUniformLocation(scene,k);
  }
  gl.useProgram(scene);
  gl.uniform1i(u.volume,0);
  gl.uniform1i(u.parcels,1);
  gl.uniform1i(u.occupied,2);
  gl.uniform1i(u.history,3);
  gl.useProgram(display);
  gl.uniform1i(gl.getUniformLocation(display,'source'),3);
  tex(0,gl.TEXTURE_3D);
  gl.texImage3D(gl.TEXTURE_3D,0,gl.RG8,128,128,128,0,gl.RG,gl.UNSIGNED_BYTE,new Uint8Array(bytes));
  gl.generateMipmap(gl.TEXTURE_3D);
  gl.texParameteri(gl.TEXTURE_3D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_NEAREST);
  const water=tex(1,gl.TEXTURE_3D);
  for (const axis of [gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T,gl.TEXTURE_WRAP_R]) {
    gl.texParameteri(gl.TEXTURE_3D,axis,gl.CLAMP_TO_EDGE);
  }
  gl.texImage3D(gl.TEXTURE_3D,0,gl.R8,1,1,1,0,gl.RED,gl.UNSIGNED_BYTE,null);
  const coverage=tex(2);
  gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,1,1,0,gl.RGBA,gl.UNSIGNED_BYTE,null);
  const history=[tex(3),tex(3)], fbo = gl.createFramebuffer();
  let frame=0, gridSize='', previousEye, previousBasis;
  function resize(width,height) {
    canvas.width=width;
    canvas.height=height;
    gl.viewport(0,0,width,height);
    gl.activeTexture(gl.TEXTURE3);
    for (const t of history) {
      gl.bindTexture(gl.TEXTURE_2D,t);
      gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,width,height,0,gl.RGBA,gl.UNSIGNED_BYTE,null);
    }
    frame=0;
  }
  function draw({time,light,mask,update,blend=.18,detail=1,eye,basis,anchor,axes,night,sun}) {
    gl.useProgram(scene);
    gl.uniform1f(u.clock,time);
    gl.uniform1f(u.frame,frame%4096);
    gl.uniform1f(u.detailed,detail);
    gl.uniform1f(u.blend,frame ? blend : 1);
    gl.uniform1i(u.painting,!!mask);
    gl.uniform3fv(u.light,light);
    gl.uniform1f(u.moonlight,night);
    gl.uniform3fv(u.sourceDir,sun);
    gl.uniform3fv(u.eye,eye);
    gl.uniform3fv(u.oldEye,previousEye||eye);
    gl.uniformMatrix3fv(u.oldBasis,false,previousBasis||basis);
    previousEye=eye.slice();
    previousBasis=basis;
    gl.uniform3fv(u.anchor,anchor);
    gl.uniformMatrix3fv(u.basis,false,basis);
    gl.uniformMatrix3fv(u.axes,false,axes);
    gl.uniform2f(u.resolution,canvas.width,canvas.height);
    if (mask && update) {
      const {w,h,d,field,occupied}=mask;
      const size=[w,h,d].join(',');
      gl.activeTexture(gl.TEXTURE1);
      gl.bindTexture(gl.TEXTURE_3D,water);
      if(size!==gridSize)gl.texImage3D(gl.TEXTURE_3D,0,gl.R8,w,h,d,0,gl.RED,gl.UNSIGNED_BYTE,null);
      gl.texSubImage3D(gl.TEXTURE_3D,0,0,0,0,w,h,d,gl.RED,gl.UNSIGNED_BYTE,field);
      gl.activeTexture(gl.TEXTURE2);
      gl.bindTexture(gl.TEXTURE_2D,coverage);
      gl.texImage2D(gl.TEXTURE_2D,0,gl.R8,w,h,0,gl.RED,gl.UNSIGNED_BYTE,occupied);
      gridSize=size;
    }
    gl.activeTexture(gl.TEXTURE3);
    gl.bindTexture(gl.TEXTURE_2D,history[frame%2]);
    gl.bindFramebuffer(gl.FRAMEBUFFER,fbo);
    gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,history[++frame%2],0);
    gl.drawArrays(gl.TRIANGLES,0,3);
    gl.bindFramebuffer(gl.FRAMEBUFFER,null);
    gl.useProgram(display);
    gl.bindTexture(gl.TEXTURE_2D,history[frame%2]);
    gl.drawArrays(gl.TRIANGLES,0,3);
  }
  const maxSide=Math.min(gl.getParameter(gl.MAX_TEXTURE_SIZE),gl.getParameter(gl.MAX_RENDERBUFFER_SIZE),
    ...gl.getParameter(gl.MAX_VIEWPORT_DIMS));
  return {resize,draw,maxSide};
}
