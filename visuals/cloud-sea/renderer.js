import { quad, clouds, copy } from './clouds.js';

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
  const [bytes, mountains] = await Promise.all([
    fetch('./volume.bin').then(r => r.arrayBuffer()),
    fetch('./peaks.png').then(r=>r.ok ? r.blob().then(b => createImageBitmap(b,{colorSpaceConversion:'none'})) : null)
  ]);
  if (bytes.byteLength!==128**3*2) throw Error('Volume unavailable');
  const scene=program(clouds), display=program(copy);
  const u = {};
  for (const k of ['volume','peaks','trail','history','clock','frame','detailed','light','blend','painting','resolution']) {
    u[k] = gl.getUniformLocation(scene,k);
  }
  gl.useProgram(scene);
  gl.uniform1i(u.volume,0);
  gl.uniform1i(u.peaks,1);
  gl.uniform1i(u.trail,2);
  gl.uniform1i(u.history,3);
  gl.useProgram(display);
  gl.uniform1i(gl.getUniformLocation(display,'source'),3);
  tex(0,gl.TEXTURE_3D);
  gl.texImage3D(gl.TEXTURE_3D,0,gl.RG8,128,128,128,0,gl.RG,gl.UNSIGNED_BYTE,new Uint8Array(bytes));
  gl.generateMipmap(gl.TEXTURE_3D);
  gl.texParameteri(gl.TEXTURE_3D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_NEAREST);
  tex(1);
  if(mountains) {
    gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,mountains);
    mountains.close();
  }
  else gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,1,1,0,gl.RGBA,gl.UNSIGNED_BYTE,new Uint8Array([255,0,0,255]));
  const ink=tex(2);
  gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,1,1,0,gl.RGBA,gl.UNSIGNED_BYTE,null);
  const history=[tex(3),tex(3)], fbo = gl.createFramebuffer();
  let frame=0, maskWidth=0, maskHeight=0;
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
  function draw({time,light,mask,update,blend=.18,detail=1}) {
    gl.useProgram(scene);
    gl.uniform1f(u.clock,time);
    gl.uniform1f(u.frame,frame%4096);
    gl.uniform1f(u.detailed,detail);
    gl.uniform1f(u.blend,frame ? blend : 1);
    gl.uniform1i(u.painting,!!mask);
    gl.uniform3fv(u.light,light);
    gl.uniform2f(u.resolution,canvas.width,canvas.height);
    if (mask && update) {
      gl.activeTexture(gl.TEXTURE2);
      gl.bindTexture(gl.TEXTURE_2D,ink);
      if (mask.width!==maskWidth || mask.height!==maskHeight) {
        maskWidth=mask.width; maskHeight=mask.height;
        gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,mask);
      } else {
        gl.texSubImage2D(gl.TEXTURE_2D,0,0,0,gl.RGBA,gl.UNSIGNED_BYTE,mask);
      }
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
  return {resize,draw};
}
