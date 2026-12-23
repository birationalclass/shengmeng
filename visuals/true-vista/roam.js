/* The MIT License

Copyright © 2010-2025 three.js authors

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in
all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
THE SOFTWARE.
 */
var Wm=Object.defineProperty;var Xm=(s,e)=>{for(var t in e)Wm(s,t,{get:e[t],enumerable:!0})};var Ur={};Xm(Ur,{ACESFilmicToneMapping:()=>Qu,AddEquation:()=>jn,AddOperation:()=>Ju,AdditiveAnimationBlendMode:()=>yh,AdditiveBlending:()=>hh,AgXToneMapping:()=>td,AlphaFormat:()=>vh,AlwaysCompare:()=>gd,AlwaysDepth:()=>_a,AlwaysStencilFunc:()=>tc,AmbientLight:()=>oa,AnimationAction:()=>xa,AnimationClip:()=>Ci,AnimationLoader:()=>yc,AnimationMixer:()=>Lc,AnimationObjectGroup:()=>Dc,AnimationUtils:()=>_c,ArcCurve:()=>Eo,ArrayCamera:()=>fa,ArrowHelper:()=>ih,AttachedBindMode:()=>ec,Audio:()=>ma,AudioAnalyser:()=>Ic,AudioContext:()=>_r,AudioListener:()=>Rc,AudioLoader:()=>Tc,AxesHelper:()=>sh,BackSide:()=>Ot,BasicDepthPacking:()=>ad,BasicShadowMap:()=>rp,BatchedMesh:()=>xo,Bone:()=>js,BooleanKeyframeTrack:()=>Nn,Box2:()=>Wc,Box3:()=>wt,Box3Helper:()=>th,BoxGeometry:()=>Mi,BoxHelper:()=>eh,BufferAttribute:()=>st,BufferGeometry:()=>Ke,BufferGeometryLoader:()=>da,ByteType:()=>ph,Cache:()=>Sn,Camera:()=>$i,CameraHelper:()=>Qc,CanvasTexture:()=>xc,CapsuleGeometry:()=>Mo,CatmullRomCurve3:()=>Ao,CineonToneMapping:()=>ju,CircleGeometry:()=>bo,ClampToEdgeWrapping:()=>sn,Clock:()=>pa,Color:()=>Ne,ColorKeyframeTrack:()=>gr,ColorManagement:()=>et,CompressedArrayTexture:()=>mc,CompressedCubeTexture:()=>gc,CompressedTexture:()=>es,CompressedTextureLoader:()=>Mc,ConeGeometry:()=>ir,ConstantAlphaFactor:()=>qu,ConstantColorFactor:()=>Wu,Controls:()=>oh,CubeCamera:()=>ro,CubeReflectionMapping:()=>zn,CubeRefractionMapping:()=>si,CubeTexture:()=>bi,CubeTextureLoader:()=>bc,CubeUVReflectionMapping:()=>os,CubicBezierCurve:()=>sr,CubicBezierCurve3:()=>To,CubicInterpolant:()=>jo,CullFaceBack:()=>lh,CullFaceFront:()=>Cu,CullFaceFrontBack:()=>sp,CullFaceNone:()=>Tu,Curve:()=>$t,CurvePath:()=>Ro,CustomBlending:()=>Pu,CustomToneMapping:()=>ed,CylinderGeometry:()=>nr,Cylindrical:()=>Hc,Data3DTexture:()=>Qn,DataArrayTexture:()=>Ji,DataTexture:()=>on,DataTextureLoader:()=>Sc,DataUtils:()=>sc,DecrementStencilOp:()=>_p,DecrementWrapStencilOp:()=>Mp,DefaultLoadingManager:()=>wd,DepthFormat:()=>qi,DepthStencilFormat:()=>us,DepthTexture:()=>er,DetachedBindMode:()=>id,DirectionalLight:()=>ra,DirectionalLightHelper:()=>jc,DiscreteInterpolant:()=>Qo,DodecahedronGeometry:()=>So,DoubleSide:()=>Cn,DstAlphaFactor:()=>zu,DstColorFactor:()=>Vu,DynamicCopyUsage:()=>Fp,DynamicDrawUsage:()=>Pp,DynamicReadUsage:()=>Lp,EdgesGeometry:()=>wo,EllipseCurve:()=>ts,EqualCompare:()=>dd,EqualDepth:()=>Ma,EqualStencilFunc:()=>Ep,EquirectangularReflectionMapping:()=>Mr,EquirectangularRefractionMapping:()=>br,Euler:()=>Jt,EventDispatcher:()=>an,ExternalTexture:()=>tr,ExtrudeGeometry:()=>Lo,FileLoader:()=>mn,Float16BufferAttribute:()=>hc,Float32BufferAttribute:()=>Be,FloatType:()=>Gt,Fog:()=>lo,FogExp2:()=>ao,FramebufferTexture:()=>pc,FrontSide:()=>Un,Frustum:()=>ni,FrustumArray:()=>go,GLBufferAttribute:()=>Bc,GLSL1:()=>Bp,GLSL3:()=>bh,GreaterCompare:()=>fd,GreaterDepth:()=>Sa,GreaterEqualCompare:()=>md,GreaterEqualDepth:()=>ba,GreaterEqualStencilFunc:()=>Rp,GreaterStencilFunc:()=>Tp,GridHelper:()=>Kc,Group:()=>Kn,HalfFloatType:()=>cs,HemisphereLight:()=>ta,HemisphereLightHelper:()=>Jc,IcosahedronGeometry:()=>Uo,ImageBitmapLoader:()=>Ac,ImageLoader:()=>Ri,ImageUtils:()=>so,IncrementStencilOp:()=>vp,IncrementWrapStencilOp:()=>yp,InstancedBufferAttribute:()=>ti,InstancedBufferGeometry:()=>ua,InstancedInterleavedBuffer:()=>Oc,InstancedMesh:()=>mo,Int16BufferAttribute:()=>lc,Int32BufferAttribute:()=>cc,Int8BufferAttribute:()=>rc,IntType:()=>Aa,InterleavedBuffer:()=>Qi,InterleavedBufferAttribute:()=>Si,Interpolant:()=>wi,InterpolateDiscrete:()=>Hs,InterpolateLinear:()=>io,InterpolateSmooth:()=>$r,InterpolationSamplingMode:()=>Vp,InterpolationSamplingType:()=>kp,InvertStencilOp:()=>bp,KeepStencilOp:()=>pi,KeyframeTrack:()=>Wt,LOD:()=>uo,LatheGeometry:()=>No,Layers:()=>Ki,LessCompare:()=>ud,LessDepth:()=>ya,LessEqualCompare:()=>Mh,LessEqualDepth:()=>vi,LessEqualStencilFunc:()=>Ap,LessStencilFunc:()=>wp,Light:()=>An,LightProbe:()=>ca,Line:()=>En,Line3:()=>Xc,LineBasicMaterial:()=>Pt,LineCurve:()=>rr,LineCurve3:()=>Co,LineDashedMaterial:()=>$o,LineLoop:()=>vo,LineSegments:()=>cn,LinearFilter:()=>_t,LinearInterpolant:()=>mr,LinearMipMapLinearFilter:()=>cp,LinearMipMapNearestFilter:()=>lp,LinearMipmapLinearFilter:()=>hn,LinearMipmapNearestFilter:()=>Sr,LinearSRGBColorSpace:()=>yi,LinearToneMapping:()=>Ku,LinearTransfer:()=>Ws,Loader:()=>Dt,LoaderUtils:()=>vr,LoadingManager:()=>xr,LoopOnce:()=>sd,LoopPingPong:()=>od,LoopRepeat:()=>rd,MOUSE:()=>np,Material:()=>Et,MaterialLoader:()=>ha,MathUtils:()=>Hp,Matrix2:()=>Gc,Matrix3:()=>Ze,Matrix4:()=>qe,MaxEquation:()=>Uu,Mesh:()=>gt,MeshBasicMaterial:()=>wn,MeshDepthMaterial:()=>fr,MeshDistanceMaterial:()=>pr,MeshLambertMaterial:()=>Jo,MeshMatcapMaterial:()=>Ko,MeshNormalMaterial:()=>Zo,MeshPhongMaterial:()=>qo,MeshPhysicalMaterial:()=>Xo,MeshStandardMaterial:()=>dr,MeshToonMaterial:()=>Yo,MinEquation:()=>Lu,MirroredRepeatWrapping:()=>Vs,MixOperation:()=>Zu,MultiplyBlending:()=>dh,MultiplyOperation:()=>yr,NearestFilter:()=>Rt,NearestMipMapLinearFilter:()=>ap,NearestMipMapNearestFilter:()=>op,NearestMipmapLinearFilter:()=>as,NearestMipmapNearestFilter:()=>fh,NeutralToneMapping:()=>nd,NeverCompare:()=>hd,NeverDepth:()=>va,NeverStencilFunc:()=>Sp,NoBlending:()=>On,NoColorSpace:()=>Vn,NoToneMapping:()=>Bn,NormalAnimationBlendMode:()=>ol,NormalBlending:()=>xi,NotEqualCompare:()=>pd,NotEqualDepth:()=>wa,NotEqualStencilFunc:()=>Cp,NumberKeyframeTrack:()=>Ei,Object3D:()=>it,ObjectLoader:()=>Ec,ObjectSpaceNormalMap:()=>cd,OctahedronGeometry:()=>hr,OneFactor:()=>Fu,OneMinusConstantAlphaFactor:()=>Yu,OneMinusConstantColorFactor:()=>Xu,OneMinusDstAlphaFactor:()=>ku,OneMinusDstColorFactor:()=>Hu,OneMinusSrcAlphaFactor:()=>no,OneMinusSrcColorFactor:()=>Bu,OrthographicCamera:()=>rs,PCFShadowMap:()=>ch,PCFSoftShadowMap:()=>Ru,PMREMGenerator:()=>ll,Path:()=>ns,PerspectiveCamera:()=>bt,Plane:()=>yn,PlaneGeometry:()=>ss,PlaneHelper:()=>nh,PointLight:()=>sa,PointLightHelper:()=>Zc,Points:()=>_o,PointsMaterial:()=>Qs,PolarGridHelper:()=>$c,PolyhedronGeometry:()=>ii,PositionalAudio:()=>Pc,PropertyBinding:()=>ot,PropertyMixer:()=>ga,QuadraticBezierCurve:()=>or,QuadraticBezierCurve3:()=>ar,Quaternion:()=>It,QuaternionKeyframeTrack:()=>Ai,QuaternionLinearInterpolant:()=>ea,RED_GREEN_RGTC2_Format:()=>sl,RED_RGTC1_Format:()=>nl,REVISION:()=>Au,RGBADepthPacking:()=>ld,RGBAFormat:()=>Ft,RGBAIntegerFormat:()=>Ia,RGBA_ASTC_10x10_Format:()=>Ka,RGBA_ASTC_10x5_Format:()=>Ya,RGBA_ASTC_10x6_Format:()=>Za,RGBA_ASTC_10x8_Format:()=>Ja,RGBA_ASTC_12x10_Format:()=>$a,RGBA_ASTC_12x12_Format:()=>ja,RGBA_ASTC_4x4_Format:()=>za,RGBA_ASTC_5x4_Format:()=>ka,RGBA_ASTC_5x5_Format:()=>Va,RGBA_ASTC_6x5_Format:()=>Ha,RGBA_ASTC_6x6_Format:()=>Ga,RGBA_ASTC_8x5_Format:()=>Wa,RGBA_ASTC_8x6_Format:()=>Xa,RGBA_ASTC_8x8_Format:()=>qa,RGBA_BPTC_Format:()=>Qa,RGBA_ETC2_EAC_Format:()=>Ba,RGBA_PVRTC_2BPPV1_Format:()=>Na,RGBA_PVRTC_4BPPV1_Format:()=>Ua,RGBA_S3TC_DXT1_Format:()=>Tr,RGBA_S3TC_DXT3_Format:()=>Cr,RGBA_S3TC_DXT5_Format:()=>Rr,RGBDepthPacking:()=>pp,RGBFormat:()=>_h,RGBIntegerFormat:()=>hp,RGB_BPTC_SIGNED_Format:()=>el,RGB_BPTC_UNSIGNED_Format:()=>tl,RGB_ETC1_Format:()=>Fa,RGB_ETC2_Format:()=>Oa,RGB_PVRTC_2BPPV1_Format:()=>La,RGB_PVRTC_4BPPV1_Format:()=>Da,RGB_S3TC_DXT1_Format:()=>Ar,RGDepthPacking:()=>mp,RGFormat:()=>Er,RGIntegerFormat:()=>Pa,RawShaderMaterial:()=>Wo,Ray:()=>ei,Raycaster:()=>zc,RectAreaLight:()=>aa,RedFormat:()=>Ra,RedIntegerFormat:()=>wr,ReinhardToneMapping:()=>$u,RenderTarget:()=>Zs,RenderTarget3D:()=>Uc,RepeatWrapping:()=>_i,ReplaceStencilOp:()=>xp,ReverseSubtractEquation:()=>Du,RingGeometry:()=>Fo,SIGNED_RED_GREEN_RGTC2_Format:()=>rl,SIGNED_RED_RGTC1_Format:()=>il,SRGBColorSpace:()=>Vt,SRGBTransfer:()=>at,Scene:()=>co,ShaderChunk:()=>je,ShaderLib:()=>Rn,ShaderMaterial:()=>Kt,ShadowMaterial:()=>Go,Shape:()=>Ln,ShapeGeometry:()=>Oo,ShapePath:()=>rh,ShapeUtils:()=>pn,ShortType:()=>mh,Skeleton:()=>po,SkeletonHelper:()=>Yc,SkinnedMesh:()=>fo,Source:()=>bn,Sphere:()=>St,SphereGeometry:()=>ur,Spherical:()=>Vc,SphericalHarmonics3:()=>la,SplineCurve:()=>lr,SpotLight:()=>ia,SpotLightHelper:()=>qc,Sprite:()=>ho,SpriteMaterial:()=>$s,SrcAlphaFactor:()=>to,SrcAlphaSaturateFactor:()=>Gu,SrcColorFactor:()=>Ou,StaticCopyUsage:()=>Np,StaticDrawUsage:()=>Xs,StaticReadUsage:()=>Dp,StereoCamera:()=>Cc,StreamCopyUsage:()=>Op,StreamDrawUsage:()=>Ip,StreamReadUsage:()=>Up,StringKeyframeTrack:()=>Fn,SubtractEquation:()=>Iu,SubtractiveBlending:()=>uh,TOUCH:()=>ip,TangentSpaceNormalMap:()=>ri,TetrahedronGeometry:()=>Bo,Texture:()=>mt,TextureLoader:()=>wc,TextureUtils:()=>ah,Timer:()=>kc,TimestampQuery:()=>zp,TorusGeometry:()=>zo,TorusKnotGeometry:()=>ko,Triangle:()=>Mn,TriangleFanDrawMode:()=>fp,TriangleStripDrawMode:()=>dp,TrianglesDrawMode:()=>up,TubeGeometry:()=>Vo,UVMapping:()=>Ea,Uint16BufferAttribute:()=>Js,Uint32BufferAttribute:()=>Ks,Uint8BufferAttribute:()=>oc,Uint8ClampedBufferAttribute:()=>ac,Uniform:()=>Nc,UniformsGroup:()=>Fc,UniformsLib:()=>Le,UniformsUtils:()=>Md,UnsignedByteType:()=>gn,UnsignedInt101111Type:()=>xh,UnsignedInt248Type:()=>hs,UnsignedInt5999Type:()=>gh,UnsignedIntType:()=>kn,UnsignedShort4444Type:()=>Ta,UnsignedShort5551Type:()=>Ca,UnsignedShortType:()=>ls,VSMShadowMap:()=>Tn,Vector2:()=>Me,Vector3:()=>F,Vector4:()=>tt,VectorKeyframeTrack:()=>Ti,VideoFrameTexture:()=>fc,VideoTexture:()=>yo,WebGL3DRenderTarget:()=>ic,WebGLArrayRenderTarget:()=>nc,WebGLCoordinateSystem:()=>Zt,WebGLCubeRenderTarget:()=>oo,WebGLRenderTarget:()=>ln,WebGLRenderer:()=>cl,WebGLUtils:()=>Tm,WebGPUCoordinateSystem:()=>Yi,WebXRController:()=>ji,WireframeGeometry:()=>Ho,WrapAroundEnding:()=>Gs,ZeroCurvatureEnding:()=>mi,ZeroFactor:()=>Nu,ZeroSlopeEnding:()=>gi,ZeroStencilOp:()=>gp,createCanvasElement:()=>_d});/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var Au="180",np={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},ip={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Tu=0,lh=1,Cu=2,sp=3,rp=0,ch=1,Ru=2,Tn=3,Un=0,Ot=1,Cn=2,On=0,xi=1,hh=2,uh=3,dh=4,Pu=5,jn=100,Iu=101,Du=102,Lu=103,Uu=104,Nu=200,Fu=201,Ou=202,Bu=203,to=204,no=205,zu=206,ku=207,Vu=208,Hu=209,Gu=210,Wu=211,Xu=212,qu=213,Yu=214,va=0,_a=1,ya=2,vi=3,Ma=4,ba=5,Sa=6,wa=7,yr=0,Zu=1,Ju=2,Bn=0,Ku=1,$u=2,ju=3,Qu=4,ed=5,td=6,nd=7,ec="attached",id="detached",Ea=300,zn=301,si=302,Mr=303,br=304,os=306,_i=1e3,sn=1001,Vs=1002,Rt=1003,fh=1004,op=1004,as=1005,ap=1005,_t=1006,Sr=1007,lp=1007,hn=1008,cp=1008,gn=1009,ph=1010,mh=1011,ls=1012,Aa=1013,kn=1014,Gt=1015,cs=1016,Ta=1017,Ca=1018,hs=1020,gh=35902,xh=35899,vh=1021,_h=1022,Ft=1023,qi=1026,us=1027,Ra=1028,wr=1029,Er=1030,Pa=1031,hp=1032,Ia=1033,Ar=33776,Tr=33777,Cr=33778,Rr=33779,Da=35840,La=35841,Ua=35842,Na=35843,Fa=36196,Oa=37492,Ba=37496,za=37808,ka=37809,Va=37810,Ha=37811,Ga=37812,Wa=37813,Xa=37814,qa=37815,Ya=37816,Za=37817,Ja=37818,Ka=37819,$a=37820,ja=37821,Qa=36492,el=36494,tl=36495,nl=36283,il=36284,sl=36285,rl=36286,sd=2200,rd=2201,od=2202,Hs=2300,io=2301,$r=2302,mi=2400,gi=2401,Gs=2402,ol=2500,yh=2501,up=0,dp=1,fp=2,ad=3200,ld=3201,pp=3202,mp=3203,ri=0,cd=1,Vn="",Vt="srgb",yi="srgb-linear",Ws="linear",at="srgb",gp=0,pi=7680,xp=7681,vp=7682,_p=7683,yp=34055,Mp=34056,bp=5386,Sp=512,wp=513,Ep=514,Ap=515,Tp=516,Cp=517,Rp=518,tc=519,hd=512,ud=513,dd=514,Mh=515,fd=516,pd=517,md=518,gd=519,Xs=35044,Pp=35048,Ip=35040,Dp=35045,Lp=35049,Up=35041,Np=35046,Fp=35050,Op=35042,Bp="100",bh="300 es",Zt=2e3,Yi=2001,zp={COMPUTE:"compute",RENDER:"render"},kp={PERSPECTIVE:"perspective",LINEAR:"linear",FLAT:"flat"},Vp={NORMAL:"normal",CENTROID:"centroid",SAMPLE:"sample",FIRST:"first",EITHER:"either"},an=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,e);e.target=null}}},Lt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Zd=1234567,Xi=Math.PI/180,Zi=180/Math.PI;function rn(){let s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Lt[s&255]+Lt[s>>8&255]+Lt[s>>16&255]+Lt[s>>24&255]+"-"+Lt[e&255]+Lt[e>>8&255]+"-"+Lt[e>>16&15|64]+Lt[e>>24&255]+"-"+Lt[t&63|128]+Lt[t>>8&255]+"-"+Lt[t>>16&255]+Lt[t>>24&255]+Lt[n&255]+Lt[n>>8&255]+Lt[n>>16&255]+Lt[n>>24&255]).toLowerCase()}function Xe(s,e,t){return Math.max(e,Math.min(t,s))}function xd(s,e){return(s%e+e)%e}function qm(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function Ym(s,e,t){return s!==e?(t-s)/(e-s):0}function jr(s,e,t){return(1-t)*s+t*e}function Zm(s,e,t,n){return jr(s,e,1-Math.exp(-t*n))}function Jm(s,e=1){return e-Math.abs(xd(s,e*2)-e)}function Km(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function $m(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function jm(s,e){return s+Math.floor(Math.random()*(e-s+1))}function Qm(s,e){return s+Math.random()*(e-s)}function e0(s){return s*(.5-Math.random())}function t0(s){s!==void 0&&(Zd=s);let e=Zd+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function n0(s){return s*Xi}function i0(s){return s*Zi}function s0(s){return(s&s-1)===0&&s!==0}function r0(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function o0(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function a0(s,e,t,n,i){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+n)/2),h=o((e+n)/2),d=r((e-n)/2),u=o((e-n)/2),f=r((n-e)/2),m=o((n-e)/2);switch(i){case"XYX":s.set(a*h,l*d,l*u,a*c);break;case"YZY":s.set(l*u,a*h,l*d,a*c);break;case"ZXZ":s.set(l*d,l*u,a*h,a*c);break;case"XZX":s.set(a*h,l*m,l*f,a*c);break;case"YXY":s.set(l*f,a*h,l*m,a*c);break;case"ZYZ":s.set(l*m,l*f,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function Ht(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function $e(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}var Hp={DEG2RAD:Xi,RAD2DEG:Zi,generateUUID:rn,clamp:Xe,euclideanModulo:xd,mapLinear:qm,inverseLerp:Ym,lerp:jr,damp:Zm,pingpong:Jm,smoothstep:Km,smootherstep:$m,randInt:jm,randFloat:Qm,randFloatSpread:e0,seededRandom:t0,degToRad:n0,radToDeg:i0,isPowerOfTwo:s0,ceilPowerOfTwo:r0,floorPowerOfTwo:o0,setQuaternionFromProperEuler:a0,normalize:$e,denormalize:Ht},Me=class s{constructor(e=0,t=0){s.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Xe(this.x,e.x,t.x),this.y=Xe(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Xe(this.x,e,t),this.y=Xe(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Xe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Xe(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*i+e.x,this.y=r*i+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},It=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,o,a){let l=n[i+0],c=n[i+1],h=n[i+2],d=n[i+3],u=r[o+0],f=r[o+1],m=r[o+2],x=r[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=d;return}if(a===1){e[t+0]=u,e[t+1]=f,e[t+2]=m,e[t+3]=x;return}if(d!==x||l!==u||c!==f||h!==m){let g=1-a,p=l*u+c*f+h*m+d*x,M=p>=0?1:-1,v=1-p*p;if(v>Number.EPSILON){let A=Math.sqrt(v),E=Math.atan2(A,p*M);g=Math.sin(g*E)/A,a=Math.sin(a*E)/A}let _=a*M;if(l=l*g+u*_,c=c*g+f*_,h=h*g+m*_,d=d*g+x*_,g===1-a){let A=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=A,c*=A,h*=A,d*=A}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,i,r,o){let a=n[i],l=n[i+1],c=n[i+2],h=n[i+3],d=r[o],u=r[o+1],f=r[o+2],m=r[o+3];return e[t]=a*m+h*d+l*f-c*u,e[t+1]=l*m+h*u+c*d-a*f,e[t+2]=c*m+h*f+a*u-l*d,e[t+3]=h*m-a*d-l*u-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(i/2),d=a(r/2),u=l(n/2),f=l(i/2),m=l(r/2);switch(o){case"XYZ":this._x=u*h*d+c*f*m,this._y=c*f*d-u*h*m,this._z=c*h*m+u*f*d,this._w=c*h*d-u*f*m;break;case"YXZ":this._x=u*h*d+c*f*m,this._y=c*f*d-u*h*m,this._z=c*h*m-u*f*d,this._w=c*h*d+u*f*m;break;case"ZXY":this._x=u*h*d-c*f*m,this._y=c*f*d+u*h*m,this._z=c*h*m+u*f*d,this._w=c*h*d-u*f*m;break;case"ZYX":this._x=u*h*d-c*f*m,this._y=c*f*d+u*h*m,this._z=c*h*m-u*f*d,this._w=c*h*d+u*f*m;break;case"YZX":this._x=u*h*d+c*f*m,this._y=c*f*d+u*h*m,this._z=c*h*m-u*f*d,this._w=c*h*d-u*f*m;break;case"XZY":this._x=u*h*d-c*f*m,this._y=c*f*d-u*h*m,this._z=c*h*m+u*f*d,this._w=c*h*d+u*f*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],d=t[10],u=n+a+d;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(o-i)*f}else if(n>a&&n>d){let f=2*Math.sqrt(1+n-a-d);this._w=(h-l)/f,this._x=.25*f,this._y=(i+o)/f,this._z=(r+c)/f}else if(a>d){let f=2*Math.sqrt(1+a-n-d);this._w=(r-c)/f,this._x=(i+o)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+d-n-a);this._w=(o-i)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Xe(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+o*a+i*c-r*l,this._y=i*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-i*a,this._w=o*h-n*a-i*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,i=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+i*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=i,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let f=1-t;return this._w=f*o+t*this._w,this._x=f*n+t*this._x,this._y=f*i+t*this._y,this._z=f*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),d=Math.sin((1-t)*h)/c,u=Math.sin(t*h)/c;return this._w=o*d+this._w*u,this._x=n*d+this._x*u,this._y=i*d+this._y*u,this._z=r*d+this._z*u,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},F=class s{constructor(e=0,t=0,n=0){s.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Jd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Jd.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*i-a*n),h=2*(a*t-r*i),d=2*(r*n-o*t);return this.x=t+l*c+o*d-a*h,this.y=n+l*h+a*c-r*d,this.z=i+l*d+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Xe(this.x,e.x,t.x),this.y=Xe(this.y,e.y,t.y),this.z=Xe(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Xe(this.x,e,t),this.y=Xe(this.y,e,t),this.z=Xe(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Xe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=i*l-r*a,this.y=r*o-n*l,this.z=n*a-i*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Ph.copy(this).projectOnVector(e),this.sub(Ph)}reflect(e){return this.sub(Ph.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Xe(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ph=new F,Jd=new It,Ze=class s{constructor(e,t,n,i,r,o,a,l,c){s.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,l,c)}set(e,t,n,i,r,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=i,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],d=n[7],u=n[2],f=n[5],m=n[8],x=i[0],g=i[3],p=i[6],M=i[1],v=i[4],_=i[7],A=i[2],E=i[5],P=i[8];return r[0]=o*x+a*M+l*A,r[3]=o*g+a*v+l*E,r[6]=o*p+a*_+l*P,r[1]=c*x+h*M+d*A,r[4]=c*g+h*v+d*E,r[7]=c*p+h*_+d*P,r[2]=u*x+f*M+m*A,r[5]=u*g+f*v+m*E,r[8]=u*p+f*_+m*P,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-n*r*h+n*a*l+i*r*c-i*o*l}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],d=h*o-a*c,u=a*l-h*r,f=c*r-o*l,m=t*d+n*u+i*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/m;return e[0]=d*x,e[1]=(i*c-h*n)*x,e[2]=(a*n-i*o)*x,e[3]=u*x,e[4]=(h*t-i*l)*x,e[5]=(i*r-a*t)*x,e[6]=f*x,e[7]=(n*l-c*t)*x,e[8]=(o*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-i*c,i*l,-i*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Ih.makeScale(e,t)),this}rotate(e){return this.premultiply(Ih.makeRotation(-e)),this}translate(e,t){return this.premultiply(Ih.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Ih=new Ze;function vd(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}var l0={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};function zs(s,e){return new l0[s](e)}function qs(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function _d(){let s=qs("canvas");return s.style.display="block",s}var Kd={};function Ys(s){s in Kd||(Kd[s]=!0,console.warn(s))}function Gp(s,e,t){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var $d=new Ze().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),jd=new Ze().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function c0(){let s={enabled:!0,workingColorSpace:yi,spaces:{},convert:function(i,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===at&&(i.r=$n(i.r),i.g=$n(i.g),i.b=$n(i.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===at&&(i.r=ks(i.r),i.g=ks(i.g),i.b=ks(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Vn?Ws:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,o){return i.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,r){return Ys("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),s.workingToColorSpace(i,r)},toWorkingColorSpace:function(i,r){return Ys("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),s.colorSpaceToWorking(i,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[yi]:{primaries:e,whitePoint:n,transfer:Ws,toXYZ:$d,fromXYZ:jd,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Vt},outputColorSpaceConfig:{drawingBufferColorSpace:Vt}},[Vt]:{primaries:e,whitePoint:n,transfer:at,toXYZ:$d,fromXYZ:jd,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Vt}}}),s}var et=c0();function $n(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function ks(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var _s,so=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{_s===void 0&&(_s=qs("canvas")),_s.width=e.width,_s.height=e.height;let i=_s.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=_s}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=qs("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=$n(r[o]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor($n(t[n]/255)*255):t[n]=$n(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},h0=0,bn=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:h0++}),this.uuid=rn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(Dh(i[o].image)):r.push(Dh(i[o]))}else r=Dh(i);n.url=r}return t||(e.images[this.uuid]=n),n}};function Dh(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?so.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var u0=0,Lh=new F,mt=class s extends an{constructor(e=s.DEFAULT_IMAGE,t=s.DEFAULT_MAPPING,n=sn,i=sn,r=_t,o=hn,a=Ft,l=gn,c=s.DEFAULT_ANISOTROPY,h=Vn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:u0++}),this.uuid=rn(),this.name="",this.source=new bn(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Me(0,0),this.repeat=new Me(1,1),this.center=new Me(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ze,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Lh).x}get height(){return this.source.getSize(Lh).y}get depth(){return this.source.getSize(Lh).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Ea)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case _i:e.x=e.x-Math.floor(e.x);break;case sn:e.x=e.x<0?0:1;break;case Vs:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case _i:e.y=e.y-Math.floor(e.y);break;case sn:e.y=e.y<0?0:1;break;case Vs:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};mt.DEFAULT_IMAGE=null;mt.DEFAULT_MAPPING=Ea;mt.DEFAULT_ANISOTROPY=1;var tt=class s{constructor(e=0,t=0,n=0,i=1){s.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*i+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r,l=e.elements,c=l[0],h=l[4],d=l[8],u=l[1],f=l[5],m=l[9],x=l[2],g=l[6],p=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-x)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+x)<.1&&Math.abs(m+g)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let v=(c+1)/2,_=(f+1)/2,A=(p+1)/2,E=(h+u)/4,P=(d+x)/4,T=(m+g)/4;return v>_&&v>A?v<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(v),i=E/n,r=P/n):_>A?_<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(_),n=E/i,r=T/i):A<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(A),n=P/r,i=T/r),this.set(n,i,r,t),this}let M=Math.sqrt((g-m)*(g-m)+(d-x)*(d-x)+(u-h)*(u-h));return Math.abs(M)<.001&&(M=1),this.x=(g-m)/M,this.y=(d-x)/M,this.z=(u-h)/M,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Xe(this.x,e.x,t.x),this.y=Xe(this.y,e.y,t.y),this.z=Xe(this.z,e.z,t.z),this.w=Xe(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Xe(this.x,e,t),this.y=Xe(this.y,e,t),this.z=Xe(this.z,e,t),this.w=Xe(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Xe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Zs=class extends an{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:_t,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new tt(0,0,e,t),this.scissorTest=!1,this.viewport=new tt(0,0,e,t);let i={width:e,height:t,depth:n.depth},r=new mt(i);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:_t,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n,this.textures[i].isArrayTexture=this.textures[i].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new bn(i)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},ln=class extends Zs{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Ji=class extends mt{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Rt,this.minFilter=Rt,this.wrapR=sn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},nc=class extends ln{constructor(e=1,t=1,n=1,i={}){super(e,t,i),this.isWebGLArrayRenderTarget=!0,this.depth=n,this.texture=new Ji(null,e,t,n),this._setTextureOptions(i),this.texture.isRenderTargetTexture=!0}},Qn=class extends mt{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Rt,this.minFilter=Rt,this.wrapR=sn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},ic=class extends ln{constructor(e=1,t=1,n=1,i={}){super(e,t,i),this.isWebGL3DRenderTarget=!0,this.depth=n,this.texture=new Qn(null,e,t,n),this._setTextureOptions(i),this.texture.isRenderTargetTexture=!0}},wt=class{constructor(e=new F(1/0,1/0,1/0),t=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(xn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(xn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=xn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,xn):xn.fromBufferAttribute(r,o),xn.applyMatrix4(e.matrixWorld),this.expandByPoint(xn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),dl.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),dl.copy(n.boundingBox)),dl.applyMatrix4(e.matrixWorld),this.union(dl)}let i=e.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,xn),xn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Or),fl.subVectors(this.max,Or),ys.subVectors(e.a,Or),Ms.subVectors(e.b,Or),bs.subVectors(e.c,Or),ai.subVectors(Ms,ys),li.subVectors(bs,Ms),Di.subVectors(ys,bs);let t=[0,-ai.z,ai.y,0,-li.z,li.y,0,-Di.z,Di.y,ai.z,0,-ai.x,li.z,0,-li.x,Di.z,0,-Di.x,-ai.y,ai.x,0,-li.y,li.x,0,-Di.y,Di.x,0];return!Uh(t,ys,Ms,bs,fl)||(t=[1,0,0,0,1,0,0,0,1],!Uh(t,ys,Ms,bs,fl))?!1:(pl.crossVectors(ai,li),t=[pl.x,pl.y,pl.z],Uh(t,ys,Ms,bs,fl))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,xn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(xn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Gn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Gn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Gn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Gn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Gn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Gn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Gn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Gn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Gn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Gn=[new F,new F,new F,new F,new F,new F,new F,new F],xn=new F,dl=new wt,ys=new F,Ms=new F,bs=new F,ai=new F,li=new F,Di=new F,Or=new F,fl=new F,pl=new F,Li=new F;function Uh(s,e,t,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){Li.fromArray(s,r);let a=i.x*Math.abs(Li.x)+i.y*Math.abs(Li.y)+i.z*Math.abs(Li.z),l=e.dot(Li),c=t.dot(Li),h=n.dot(Li);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var d0=new wt,Br=new F,Nh=new F,St=class{constructor(e=new F,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):d0.setFromPoints(e).getCenter(n);let i=0;for(let r=0,o=e.length;r<o;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Br.subVectors(e,this.center);let t=Br.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(Br,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Nh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Br.copy(e.center).add(Nh)),this.expandByPoint(Br.copy(e.center).sub(Nh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Wn=new F,Fh=new F,ml=new F,ci=new F,Oh=new F,gl=new F,Bh=new F,ei=class{constructor(e=new F,t=new F(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Wn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Wn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Wn.copy(this.origin).addScaledVector(this.direction,t),Wn.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){Fh.copy(e).add(t).multiplyScalar(.5),ml.copy(t).sub(e).normalize(),ci.copy(this.origin).sub(Fh);let r=e.distanceTo(t)*.5,o=-this.direction.dot(ml),a=ci.dot(this.direction),l=-ci.dot(ml),c=ci.lengthSq(),h=Math.abs(1-o*o),d,u,f,m;if(h>0)if(d=o*l-a,u=o*a-l,m=r*h,d>=0)if(u>=-m)if(u<=m){let x=1/h;d*=x,u*=x,f=d*(d+o*u+2*a)+u*(o*d+u+2*l)+c}else u=r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*l)+c;else u=-r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*l)+c;else u<=-m?(d=Math.max(0,-(-o*r+a)),u=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c):u<=m?(d=0,u=Math.min(Math.max(-r,-l),r),f=u*(u+2*l)+c):(d=Math.max(0,-(o*r+a)),u=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c);else u=o>0?-r:r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),i&&i.copy(Fh).addScaledVector(ml,u),f}intersectSphere(e,t){Wn.subVectors(e.center,this.origin);let n=Wn.dot(this.direction),i=Wn.dot(Wn)-n*n,r=e.radius*e.radius;if(i>r)return null;let o=Math.sqrt(r-i),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(n=(e.min.x-u.x)*c,i=(e.max.x-u.x)*c):(n=(e.max.x-u.x)*c,i=(e.min.x-u.x)*c),h>=0?(r=(e.min.y-u.y)*h,o=(e.max.y-u.y)*h):(r=(e.max.y-u.y)*h,o=(e.min.y-u.y)*h),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),d>=0?(a=(e.min.z-u.z)*d,l=(e.max.z-u.z)*d):(a=(e.max.z-u.z)*d,l=(e.min.z-u.z)*d),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,Wn)!==null}intersectTriangle(e,t,n,i,r){Oh.subVectors(t,e),gl.subVectors(n,e),Bh.crossVectors(Oh,gl);let o=this.direction.dot(Bh),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;ci.subVectors(this.origin,e);let l=a*this.direction.dot(gl.crossVectors(ci,gl));if(l<0)return null;let c=a*this.direction.dot(Oh.cross(ci));if(c<0||l+c>o)return null;let h=-a*ci.dot(Bh);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},qe=class s{constructor(e,t,n,i,r,o,a,l,c,h,d,u,f,m,x,g){s.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,l,c,h,d,u,f,m,x,g)}set(e,t,n,i,r,o,a,l,c,h,d,u,f,m,x,g){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=i,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=d,p[14]=u,p[3]=f,p[7]=m,p[11]=x,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,i=1/Ss.setFromMatrixColumn(e,0).length(),r=1/Ss.setFromMatrixColumn(e,1).length(),o=1/Ss.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let u=o*h,f=o*d,m=a*h,x=a*d;t[0]=l*h,t[4]=-l*d,t[8]=c,t[1]=f+m*c,t[5]=u-x*c,t[9]=-a*l,t[2]=x-u*c,t[6]=m+f*c,t[10]=o*l}else if(e.order==="YXZ"){let u=l*h,f=l*d,m=c*h,x=c*d;t[0]=u+x*a,t[4]=m*a-f,t[8]=o*c,t[1]=o*d,t[5]=o*h,t[9]=-a,t[2]=f*a-m,t[6]=x+u*a,t[10]=o*l}else if(e.order==="ZXY"){let u=l*h,f=l*d,m=c*h,x=c*d;t[0]=u-x*a,t[4]=-o*d,t[8]=m+f*a,t[1]=f+m*a,t[5]=o*h,t[9]=x-u*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let u=o*h,f=o*d,m=a*h,x=a*d;t[0]=l*h,t[4]=m*c-f,t[8]=u*c+x,t[1]=l*d,t[5]=x*c+u,t[9]=f*c-m,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let u=o*l,f=o*c,m=a*l,x=a*c;t[0]=l*h,t[4]=x-u*d,t[8]=m*d+f,t[1]=d,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=f*d+m,t[10]=u-x*d}else if(e.order==="XZY"){let u=o*l,f=o*c,m=a*l,x=a*c;t[0]=l*h,t[4]=-d,t[8]=c*h,t[1]=u*d+x,t[5]=o*h,t[9]=f*d-m,t[2]=m*d-f,t[6]=a*h,t[10]=x*d+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(f0,e,p0)}lookAt(e,t,n){let i=this.elements;return tn.subVectors(e,t),tn.lengthSq()===0&&(tn.z=1),tn.normalize(),hi.crossVectors(n,tn),hi.lengthSq()===0&&(Math.abs(n.z)===1?tn.x+=1e-4:tn.z+=1e-4,tn.normalize(),hi.crossVectors(n,tn)),hi.normalize(),xl.crossVectors(tn,hi),i[0]=hi.x,i[4]=xl.x,i[8]=tn.x,i[1]=hi.y,i[5]=xl.y,i[9]=tn.y,i[2]=hi.z,i[6]=xl.z,i[10]=tn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],d=n[5],u=n[9],f=n[13],m=n[2],x=n[6],g=n[10],p=n[14],M=n[3],v=n[7],_=n[11],A=n[15],E=i[0],P=i[4],T=i[8],S=i[12],b=i[1],N=i[5],B=i[9],W=i[13],j=i[2],te=i[6],ne=i[10],ae=i[14],Q=i[3],ee=i[7],X=i[11],Z=i[15];return r[0]=o*E+a*b+l*j+c*Q,r[4]=o*P+a*N+l*te+c*ee,r[8]=o*T+a*B+l*ne+c*X,r[12]=o*S+a*W+l*ae+c*Z,r[1]=h*E+d*b+u*j+f*Q,r[5]=h*P+d*N+u*te+f*ee,r[9]=h*T+d*B+u*ne+f*X,r[13]=h*S+d*W+u*ae+f*Z,r[2]=m*E+x*b+g*j+p*Q,r[6]=m*P+x*N+g*te+p*ee,r[10]=m*T+x*B+g*ne+p*X,r[14]=m*S+x*W+g*ae+p*Z,r[3]=M*E+v*b+_*j+A*Q,r[7]=M*P+v*N+_*te+A*ee,r[11]=M*T+v*B+_*ne+A*X,r[15]=M*S+v*W+_*ae+A*Z,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],d=e[6],u=e[10],f=e[14],m=e[3],x=e[7],g=e[11],p=e[15];return m*(+r*l*d-i*c*d-r*a*u+n*c*u+i*a*f-n*l*f)+x*(+t*l*f-t*c*u+r*o*u-i*o*f+i*c*h-r*l*h)+g*(+t*c*d-t*a*f-r*o*d+n*o*f+r*a*h-n*c*h)+p*(-i*a*h-t*l*d+t*a*u+i*o*d-n*o*u+n*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],d=e[9],u=e[10],f=e[11],m=e[12],x=e[13],g=e[14],p=e[15],M=d*g*c-x*u*c+x*l*f-a*g*f-d*l*p+a*u*p,v=m*u*c-h*g*c-m*l*f+o*g*f+h*l*p-o*u*p,_=h*x*c-m*d*c+m*a*f-o*x*f-h*a*p+o*d*p,A=m*d*l-h*x*l-m*a*u+o*x*u+h*a*g-o*d*g,E=t*M+n*v+i*_+r*A;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let P=1/E;return e[0]=M*P,e[1]=(x*u*r-d*g*r-x*i*f+n*g*f+d*i*p-n*u*p)*P,e[2]=(a*g*r-x*l*r+x*i*c-n*g*c-a*i*p+n*l*p)*P,e[3]=(d*l*r-a*u*r-d*i*c+n*u*c+a*i*f-n*l*f)*P,e[4]=v*P,e[5]=(h*g*r-m*u*r+m*i*f-t*g*f-h*i*p+t*u*p)*P,e[6]=(m*l*r-o*g*r-m*i*c+t*g*c+o*i*p-t*l*p)*P,e[7]=(o*u*r-h*l*r+h*i*c-t*u*c-o*i*f+t*l*f)*P,e[8]=_*P,e[9]=(m*d*r-h*x*r-m*n*f+t*x*f+h*n*p-t*d*p)*P,e[10]=(o*x*r-m*a*r+m*n*c-t*x*c-o*n*p+t*a*p)*P,e[11]=(h*a*r-o*d*r-h*n*c+t*d*c+o*n*f-t*a*f)*P,e[12]=A*P,e[13]=(h*x*i-m*d*i+m*n*u-t*x*u-h*n*g+t*d*g)*P,e[14]=(m*a*i-o*x*i-m*n*l+t*x*l+o*n*g-t*a*g)*P,e[15]=(o*d*i-h*a*i+h*n*l-t*d*l-o*n*u+t*a*u)*P,this}scale(e){let t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-i*l,c*l+i*a,0,c*a+i*l,h*a+n,h*l-i*o,0,c*l-i*a,h*l+i*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,o){return this.set(1,n,r,0,e,1,o,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,d=a+a,u=r*c,f=r*h,m=r*d,x=o*h,g=o*d,p=a*d,M=l*c,v=l*h,_=l*d,A=n.x,E=n.y,P=n.z;return i[0]=(1-(x+p))*A,i[1]=(f+_)*A,i[2]=(m-v)*A,i[3]=0,i[4]=(f-_)*E,i[5]=(1-(u+p))*E,i[6]=(g+M)*E,i[7]=0,i[8]=(m+v)*P,i[9]=(g-M)*P,i[10]=(1-(u+x))*P,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements,r=Ss.set(i[0],i[1],i[2]).length(),o=Ss.set(i[4],i[5],i[6]).length(),a=Ss.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),e.x=i[12],e.y=i[13],e.z=i[14],vn.copy(this);let c=1/r,h=1/o,d=1/a;return vn.elements[0]*=c,vn.elements[1]*=c,vn.elements[2]*=c,vn.elements[4]*=h,vn.elements[5]*=h,vn.elements[6]*=h,vn.elements[8]*=d,vn.elements[9]*=d,vn.elements[10]*=d,t.setFromRotationMatrix(vn),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,i,r,o,a=Zt,l=!1){let c=this.elements,h=2*r/(t-e),d=2*r/(n-i),u=(t+e)/(t-e),f=(n+i)/(n-i),m,x;if(l)m=r/(o-r),x=o*r/(o-r);else if(a===Zt)m=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===Yi)m=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,i,r,o,a=Zt,l=!1){let c=this.elements,h=2/(t-e),d=2/(n-i),u=-(t+e)/(t-e),f=-(n+i)/(n-i),m,x;if(l)m=1/(o-r),x=o/(o-r);else if(a===Zt)m=-2/(o-r),x=-(o+r)/(o-r);else if(a===Yi)m=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Ss=new F,vn=new qe,f0=new F(0,0,0),p0=new F(1,1,1),hi=new F,xl=new F,tn=new F,Qd=new qe,ef=new It,Jt=class s{constructor(e=0,t=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,r=i[0],o=i[4],a=i[8],l=i[1],c=i[5],h=i[9],d=i[2],u=i[6],f=i[10];switch(t){case"XYZ":this._y=Math.asin(Xe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Xe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Xe(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Xe(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Xe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Xe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Qd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Qd,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ef.setFromEuler(this),this.setFromQuaternion(ef,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Jt.DEFAULT_ORDER="XYZ";var Ki=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},m0=0,tf=new F,ws=new It,Xn=new qe,vl=new F,zr=new F,g0=new F,x0=new It,nf=new F(1,0,0),sf=new F(0,1,0),rf=new F(0,0,1),of={type:"added"},v0={type:"removed"},Es={type:"childadded",child:null},zh={type:"childremoved",child:null},it=class s extends an{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:m0++}),this.uuid=rn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let e=new F,t=new Jt,n=new It,i=new F(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new qe},normalMatrix:{value:new Ze}}),this.matrix=new qe,this.matrixWorld=new qe,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ki,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ws.setFromAxisAngle(e,t),this.quaternion.multiply(ws),this}rotateOnWorldAxis(e,t){return ws.setFromAxisAngle(e,t),this.quaternion.premultiply(ws),this}rotateX(e){return this.rotateOnAxis(nf,e)}rotateY(e){return this.rotateOnAxis(sf,e)}rotateZ(e){return this.rotateOnAxis(rf,e)}translateOnAxis(e,t){return tf.copy(e).applyQuaternion(this.quaternion),this.position.add(tf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(nf,e)}translateY(e){return this.translateOnAxis(sf,e)}translateZ(e){return this.translateOnAxis(rf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Xn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?vl.copy(e):vl.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),zr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Xn.lookAt(zr,vl,this.up):Xn.lookAt(vl,zr,this.up),this.quaternion.setFromRotationMatrix(Xn),i&&(Xn.extractRotation(i.matrixWorld),ws.setFromRotationMatrix(Xn),this.quaternion.premultiply(ws.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(of),Es.child=e,this.dispatchEvent(Es),Es.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(v0),zh.child=e,this.dispatchEvent(zh),zh.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Xn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Xn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Xn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(of),Es.child=e,this.dispatchEvent(Es),Es.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(zr,e,g0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(zr,x0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(e.shapes,d)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));i.material=a}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];i.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),d=o(e.shapes),u=o(e.skeletons),f=o(e.animations),m=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),m.length>0&&(n.nodes=m)}return n.object=i,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}};it.DEFAULT_UP=new F(0,1,0);it.DEFAULT_MATRIX_AUTO_UPDATE=!0;it.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var _n=new F,qn=new F,kh=new F,Yn=new F,As=new F,Ts=new F,af=new F,Vh=new F,Hh=new F,Gh=new F,Wh=new tt,Xh=new tt,qh=new tt,Mn=class s{constructor(e=new F,t=new F,n=new F){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),_n.subVectors(e,t),i.cross(_n);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){_n.subVectors(i,t),qn.subVectors(n,t),kh.subVectors(e,t);let o=_n.dot(_n),a=_n.dot(qn),l=_n.dot(kh),c=qn.dot(qn),h=qn.dot(kh),d=o*c-a*a;if(d===0)return r.set(0,0,0),null;let u=1/d,f=(c*l-a*h)*u,m=(o*h-a*l)*u;return r.set(1-f-m,m,f)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,Yn)===null?!1:Yn.x>=0&&Yn.y>=0&&Yn.x+Yn.y<=1}static getInterpolation(e,t,n,i,r,o,a,l){return this.getBarycoord(e,t,n,i,Yn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Yn.x),l.addScaledVector(o,Yn.y),l.addScaledVector(a,Yn.z),l)}static getInterpolatedAttribute(e,t,n,i,r,o){return Wh.setScalar(0),Xh.setScalar(0),qh.setScalar(0),Wh.fromBufferAttribute(e,t),Xh.fromBufferAttribute(e,n),qh.fromBufferAttribute(e,i),o.setScalar(0),o.addScaledVector(Wh,r.x),o.addScaledVector(Xh,r.y),o.addScaledVector(qh,r.z),o}static isFrontFacing(e,t,n,i){return _n.subVectors(n,t),qn.subVectors(e,t),_n.cross(qn).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return _n.subVectors(this.c,this.b),qn.subVectors(this.a,this.b),_n.cross(qn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return s.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return s.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return s.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return s.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return s.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,r=this.c,o,a;As.subVectors(i,n),Ts.subVectors(r,n),Vh.subVectors(e,n);let l=As.dot(Vh),c=Ts.dot(Vh);if(l<=0&&c<=0)return t.copy(n);Hh.subVectors(e,i);let h=As.dot(Hh),d=Ts.dot(Hh);if(h>=0&&d<=h)return t.copy(i);let u=l*d-h*c;if(u<=0&&l>=0&&h<=0)return o=l/(l-h),t.copy(n).addScaledVector(As,o);Gh.subVectors(e,r);let f=As.dot(Gh),m=Ts.dot(Gh);if(m>=0&&f<=m)return t.copy(r);let x=f*c-l*m;if(x<=0&&c>=0&&m<=0)return a=c/(c-m),t.copy(n).addScaledVector(Ts,a);let g=h*m-f*d;if(g<=0&&d-h>=0&&f-m>=0)return af.subVectors(r,i),a=(d-h)/(d-h+(f-m)),t.copy(i).addScaledVector(af,a);let p=1/(g+x+u);return o=x*p,a=u*p,t.copy(n).addScaledVector(As,o).addScaledVector(Ts,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Wp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ui={h:0,s:0,l:0},_l={h:0,s:0,l:0};function Yh(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}var Ne=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Vt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,et.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=et.workingColorSpace){return this.r=e,this.g=t,this.b=n,et.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=et.workingColorSpace){if(e=xd(e,1),t=Xe(t,0,1),n=Xe(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Yh(o,r,e+1/3),this.g=Yh(o,r,e),this.b=Yh(o,r,e-1/3)}return et.colorSpaceToWorking(this,i),this}setStyle(e,t=Vt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Vt){let n=Wp[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=$n(e.r),this.g=$n(e.g),this.b=$n(e.b),this}copyLinearToSRGB(e){return this.r=ks(e.r),this.g=ks(e.g),this.b=ks(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Vt){return et.workingToColorSpace(Ut.copy(this),e),Math.round(Xe(Ut.r*255,0,255))*65536+Math.round(Xe(Ut.g*255,0,255))*256+Math.round(Xe(Ut.b*255,0,255))}getHexString(e=Vt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=et.workingColorSpace){et.workingToColorSpace(Ut.copy(this),t);let n=Ut.r,i=Ut.g,r=Ut.b,o=Math.max(n,i,r),a=Math.min(n,i,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let d=o-a;switch(c=h<=.5?d/(o+a):d/(2-o-a),o){case n:l=(i-r)/d+(i<r?6:0);break;case i:l=(r-n)/d+2;break;case r:l=(n-i)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=et.workingColorSpace){return et.workingToColorSpace(Ut.copy(this),t),e.r=Ut.r,e.g=Ut.g,e.b=Ut.b,e}getStyle(e=Vt){et.workingToColorSpace(Ut.copy(this),e);let t=Ut.r,n=Ut.g,i=Ut.b;return e!==Vt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(ui),this.setHSL(ui.h+e,ui.s+t,ui.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ui),e.getHSL(_l);let n=jr(ui.h,_l.h,t),i=jr(ui.s,_l.s,t),r=jr(ui.l,_l.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ut=new Ne;Ne.NAMES=Wp;var _0=0,Et=class extends an{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:_0++}),this.uuid=rn(),this.name="",this.type="Material",this.blending=xi,this.side=Un,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=to,this.blendDst=no,this.blendEquation=jn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ne(0,0,0),this.blendAlpha=0,this.depthFunc=vi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=tc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=pi,this.stencilZFail=pi,this.stencilZPass=pi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==xi&&(n.blending=this.blending),this.side!==Un&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==to&&(n.blendSrc=this.blendSrc),this.blendDst!==no&&(n.blendDst=this.blendDst),this.blendEquation!==jn&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==vi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==tc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==pi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==pi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==pi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=i(e.textures),o=i(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},wn=class extends Et{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ne(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Jt,this.combine=yr,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Jn=y0();function y0(){let s=new ArrayBuffer(4),e=new Float32Array(s),t=new Uint32Array(s),n=new Uint32Array(512),i=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(n[l]=0,n[l|256]=32768,i[l]=24,i[l|256]=24):c<-14?(n[l]=1024>>-c-14,n[l|256]=1024>>-c-14|32768,i[l]=-c-1,i[l|256]=-c-1):c<=15?(n[l]=c+15<<10,n[l|256]=c+15<<10|32768,i[l]=13,i[l|256]=13):c<128?(n[l]=31744,n[l|256]=64512,i[l]=24,i[l|256]=24):(n[l]=31744,n[l|256]=64512,i[l]=13,i[l|256]=13)}let r=new Uint32Array(2048),o=new Uint32Array(64),a=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;(c&8388608)===0;)c<<=1,h-=8388608;c&=-8388609,h+=947912704,r[l]=c|h}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)o[l]=l<<23;o[31]=1199570944,o[32]=2147483648;for(let l=33;l<63;++l)o[l]=2147483648+(l-32<<23);o[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(a[l]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:i,mantissaTable:r,exponentTable:o,offsetTable:a}}function Yt(s){Math.abs(s)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),s=Xe(s,-65504,65504),Jn.floatView[0]=s;let e=Jn.uint32View[0],t=e>>23&511;return Jn.baseTable[t]+((e&8388607)>>Jn.shiftTable[t])}function Jr(s){let e=s>>10;return Jn.uint32View[0]=Jn.mantissaTable[Jn.offsetTable[e]+(s&1023)]+Jn.exponentTable[e],Jn.floatView[0]}var sc=class{static toHalfFloat(e){return Yt(e)}static fromHalfFloat(e){return Jr(e)}},Mt=new F,yl=new Me,M0=0,st=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:M0++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Xs,this.updateRanges=[],this.gpuType=Gt,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)yl.fromBufferAttribute(this,t),yl.applyMatrix3(e),this.setXY(t,yl.x,yl.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Mt.fromBufferAttribute(this,t),Mt.applyMatrix3(e),this.setXYZ(t,Mt.x,Mt.y,Mt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Mt.fromBufferAttribute(this,t),Mt.applyMatrix4(e),this.setXYZ(t,Mt.x,Mt.y,Mt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Mt.fromBufferAttribute(this,t),Mt.applyNormalMatrix(e),this.setXYZ(t,Mt.x,Mt.y,Mt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Mt.fromBufferAttribute(this,t),Mt.transformDirection(e),this.setXYZ(t,Mt.x,Mt.y,Mt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Ht(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=$e(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Ht(t,this.array)),t}setX(e,t){return this.normalized&&(t=$e(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Ht(t,this.array)),t}setY(e,t){return this.normalized&&(t=$e(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Ht(t,this.array)),t}setZ(e,t){return this.normalized&&(t=$e(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Ht(t,this.array)),t}setW(e,t){return this.normalized&&(t=$e(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=$e(t,this.array),n=$e(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=$e(t,this.array),n=$e(n,this.array),i=$e(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=$e(t,this.array),n=$e(n,this.array),i=$e(i,this.array),r=$e(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Xs&&(e.usage=this.usage),e}},rc=class extends st{constructor(e,t,n){super(new Int8Array(e),t,n)}},oc=class extends st{constructor(e,t,n){super(new Uint8Array(e),t,n)}},ac=class extends st{constructor(e,t,n){super(new Uint8ClampedArray(e),t,n)}},lc=class extends st{constructor(e,t,n){super(new Int16Array(e),t,n)}},Js=class extends st{constructor(e,t,n){super(new Uint16Array(e),t,n)}},cc=class extends st{constructor(e,t,n){super(new Int32Array(e),t,n)}},Ks=class extends st{constructor(e,t,n){super(new Uint32Array(e),t,n)}},hc=class extends st{constructor(e,t,n){super(new Uint16Array(e),t,n),this.isFloat16BufferAttribute=!0}getX(e){let t=Jr(this.array[e*this.itemSize]);return this.normalized&&(t=Ht(t,this.array)),t}setX(e,t){return this.normalized&&(t=$e(t,this.array)),this.array[e*this.itemSize]=Yt(t),this}getY(e){let t=Jr(this.array[e*this.itemSize+1]);return this.normalized&&(t=Ht(t,this.array)),t}setY(e,t){return this.normalized&&(t=$e(t,this.array)),this.array[e*this.itemSize+1]=Yt(t),this}getZ(e){let t=Jr(this.array[e*this.itemSize+2]);return this.normalized&&(t=Ht(t,this.array)),t}setZ(e,t){return this.normalized&&(t=$e(t,this.array)),this.array[e*this.itemSize+2]=Yt(t),this}getW(e){let t=Jr(this.array[e*this.itemSize+3]);return this.normalized&&(t=Ht(t,this.array)),t}setW(e,t){return this.normalized&&(t=$e(t,this.array)),this.array[e*this.itemSize+3]=Yt(t),this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=$e(t,this.array),n=$e(n,this.array)),this.array[e+0]=Yt(t),this.array[e+1]=Yt(n),this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=$e(t,this.array),n=$e(n,this.array),i=$e(i,this.array)),this.array[e+0]=Yt(t),this.array[e+1]=Yt(n),this.array[e+2]=Yt(i),this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=$e(t,this.array),n=$e(n,this.array),i=$e(i,this.array),r=$e(r,this.array)),this.array[e+0]=Yt(t),this.array[e+1]=Yt(n),this.array[e+2]=Yt(i),this.array[e+3]=Yt(r),this}},Be=class extends st{constructor(e,t,n){super(new Float32Array(e),t,n)}},b0=0,fn=new qe,Zh=new it,Cs=new F,nn=new wt,kr=new wt,Ct=new F,Ke=class s extends an{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:b0++}),this.uuid=rn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(vd(e)?Ks:Js)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ze().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return fn.makeRotationFromQuaternion(e),this.applyMatrix4(fn),this}rotateX(e){return fn.makeRotationX(e),this.applyMatrix4(fn),this}rotateY(e){return fn.makeRotationY(e),this.applyMatrix4(fn),this}rotateZ(e){return fn.makeRotationZ(e),this.applyMatrix4(fn),this}translate(e,t,n){return fn.makeTranslation(e,t,n),this.applyMatrix4(fn),this}scale(e,t,n){return fn.makeScale(e,t,n),this.applyMatrix4(fn),this}lookAt(e){return Zh.lookAt(e),Zh.updateMatrix(),this.applyMatrix4(Zh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Cs).negate(),this.translate(Cs.x,Cs.y,Cs.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,r=e.length;i<r;i++){let o=e[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Be(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new wt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let r=t[n];nn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ct.addVectors(this.boundingBox.min,nn.min),this.boundingBox.expandByPoint(Ct),Ct.addVectors(this.boundingBox.max,nn.max),this.boundingBox.expandByPoint(Ct)):(this.boundingBox.expandByPoint(nn.min),this.boundingBox.expandByPoint(nn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new St);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(e){let n=this.boundingSphere.center;if(nn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];kr.setFromBufferAttribute(a),this.morphTargetsRelative?(Ct.addVectors(nn.min,kr.min),nn.expandByPoint(Ct),Ct.addVectors(nn.max,kr.max),nn.expandByPoint(Ct)):(nn.expandByPoint(kr.min),nn.expandByPoint(kr.max))}nn.getCenter(n);let i=0;for(let r=0,o=e.count;r<o;r++)Ct.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(Ct));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Ct.fromBufferAttribute(a,c),l&&(Cs.fromBufferAttribute(e,c),Ct.add(Cs)),i=Math.max(i,n.distanceToSquared(Ct))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,i=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new st(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let T=0;T<n.count;T++)a[T]=new F,l[T]=new F;let c=new F,h=new F,d=new F,u=new Me,f=new Me,m=new Me,x=new F,g=new F;function p(T,S,b){c.fromBufferAttribute(n,T),h.fromBufferAttribute(n,S),d.fromBufferAttribute(n,b),u.fromBufferAttribute(r,T),f.fromBufferAttribute(r,S),m.fromBufferAttribute(r,b),h.sub(c),d.sub(c),f.sub(u),m.sub(u);let N=1/(f.x*m.y-m.x*f.y);isFinite(N)&&(x.copy(h).multiplyScalar(m.y).addScaledVector(d,-f.y).multiplyScalar(N),g.copy(d).multiplyScalar(f.x).addScaledVector(h,-m.x).multiplyScalar(N),a[T].add(x),a[S].add(x),a[b].add(x),l[T].add(g),l[S].add(g),l[b].add(g))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let T=0,S=M.length;T<S;++T){let b=M[T],N=b.start,B=b.count;for(let W=N,j=N+B;W<j;W+=3)p(e.getX(W+0),e.getX(W+1),e.getX(W+2))}let v=new F,_=new F,A=new F,E=new F;function P(T){A.fromBufferAttribute(i,T),E.copy(A);let S=a[T];v.copy(S),v.sub(A.multiplyScalar(A.dot(S))).normalize(),_.crossVectors(E,S);let N=_.dot(l[T])<0?-1:1;o.setXYZW(T,v.x,v.y,v.z,N)}for(let T=0,S=M.length;T<S;++T){let b=M[T],N=b.start,B=b.count;for(let W=N,j=N+B;W<j;W+=3)P(e.getX(W+0)),P(e.getX(W+1)),P(e.getX(W+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new st(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);let i=new F,r=new F,o=new F,a=new F,l=new F,c=new F,h=new F,d=new F;if(e)for(let u=0,f=e.count;u<f;u+=3){let m=e.getX(u+0),x=e.getX(u+1),g=e.getX(u+2);i.fromBufferAttribute(t,m),r.fromBufferAttribute(t,x),o.fromBufferAttribute(t,g),h.subVectors(o,r),d.subVectors(i,r),h.cross(d),a.fromBufferAttribute(n,m),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,g),a.add(h),l.add(h),c.add(h),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let u=0,f=t.count;u<f;u+=3)i.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),o.fromBufferAttribute(t,u+2),h.subVectors(o,r),d.subVectors(i,r),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Ct.fromBufferAttribute(e,t),Ct.normalize(),e.setXYZ(t,Ct.x,Ct.y,Ct.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,d=a.normalized,u=new c.constructor(l.length*h),f=0,m=0;for(let x=0,g=l.length;x<g;x++){a.isInterleavedBufferAttribute?f=l[x]*a.data.stride+a.offset:f=l[x]*h;for(let p=0;p<h;p++)u[m++]=c[f++]}return new st(u,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new s,n=this.index.array,i=this.attributes;for(let a in i){let l=i[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,d=c.length;h<d;h++){let u=c[h],f=e(u,n);l.push(f)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let i={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){let f=c[d];h.push(f.toJSON(e.data))}h.length>0&&(i[l]=h,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let i=e.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],d=r[c];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},lf=new qe,Ui=new ei,Ml=new St,cf=new F,bl=new F,Sl=new F,wl=new F,Jh=new F,El=new F,hf=new F,Al=new F,gt=class extends it{constructor(e=new Ke,t=new wn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let a=this.morphTargetInfluences;if(r&&a){El.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],d=r[l];h!==0&&(Jh.fromBufferAttribute(d,e),o?El.addScaledVector(Jh,h):El.addScaledVector(Jh.sub(t),h))}t.add(El)}return t}raycast(e,t){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ml.copy(n.boundingSphere),Ml.applyMatrix4(r),Ui.copy(e.ray).recast(e.near),!(Ml.containsPoint(Ui.origin)===!1&&(Ui.intersectSphere(Ml,cf)===null||Ui.origin.distanceToSquared(cf)>(e.far-e.near)**2))&&(lf.copy(r).invert(),Ui.copy(e.ray).applyMatrix4(lf),!(n.boundingBox!==null&&Ui.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ui)))}_computeIntersections(e,t,n){let i,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,x=u.length;m<x;m++){let g=u[m],p=o[g.materialIndex],M=Math.max(g.start,f.start),v=Math.min(a.count,Math.min(g.start+g.count,f.start+f.count));for(let _=M,A=v;_<A;_+=3){let E=a.getX(_),P=a.getX(_+1),T=a.getX(_+2);i=Tl(this,p,e,n,c,h,d,E,P,T),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=g.materialIndex,t.push(i))}}else{let m=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let g=m,p=x;g<p;g+=3){let M=a.getX(g),v=a.getX(g+1),_=a.getX(g+2);i=Tl(this,o,e,n,c,h,d,M,v,_),i&&(i.faceIndex=Math.floor(g/3),t.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,x=u.length;m<x;m++){let g=u[m],p=o[g.materialIndex],M=Math.max(g.start,f.start),v=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let _=M,A=v;_<A;_+=3){let E=_,P=_+1,T=_+2;i=Tl(this,p,e,n,c,h,d,E,P,T),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=g.materialIndex,t.push(i))}}else{let m=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let g=m,p=x;g<p;g+=3){let M=g,v=g+1,_=g+2;i=Tl(this,o,e,n,c,h,d,M,v,_),i&&(i.faceIndex=Math.floor(g/3),t.push(i))}}}};function S0(s,e,t,n,i,r,o,a){let l;if(e.side===Ot?l=n.intersectTriangle(o,r,i,!0,a):l=n.intersectTriangle(i,r,o,e.side===Un,a),l===null)return null;Al.copy(a),Al.applyMatrix4(s.matrixWorld);let c=t.ray.origin.distanceTo(Al);return c<t.near||c>t.far?null:{distance:c,point:Al.clone(),object:s}}function Tl(s,e,t,n,i,r,o,a,l,c){s.getVertexPosition(a,bl),s.getVertexPosition(l,Sl),s.getVertexPosition(c,wl);let h=S0(s,e,t,n,bl,Sl,wl,hf);if(h){let d=new F;Mn.getBarycoord(hf,bl,Sl,wl,d),i&&(h.uv=Mn.getInterpolatedAttribute(i,a,l,c,d,new Me)),r&&(h.uv1=Mn.getInterpolatedAttribute(r,a,l,c,d,new Me)),o&&(h.normal=Mn.getInterpolatedAttribute(o,a,l,c,d,new F),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:l,c,normal:new F,materialIndex:0};Mn.getNormal(bl,Sl,wl,u.normal),h.face=u,h.barycoord=d}return h}var Mi=class s extends Ke{constructor(e=1,t=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};let a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],d=[],u=0,f=0;m("z","y","x",-1,-1,n,t,e,o,r,0),m("z","y","x",1,-1,n,t,-e,o,r,1),m("x","z","y",1,1,e,n,t,i,o,2),m("x","z","y",1,-1,e,n,-t,i,o,3),m("x","y","z",1,-1,e,t,n,i,r,4),m("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new Be(c,3)),this.setAttribute("normal",new Be(h,3)),this.setAttribute("uv",new Be(d,2));function m(x,g,p,M,v,_,A,E,P,T,S){let b=_/P,N=A/T,B=_/2,W=A/2,j=E/2,te=P+1,ne=T+1,ae=0,Q=0,ee=new F;for(let X=0;X<ne;X++){let Z=X*N-W;for(let fe=0;fe<te;fe++){let ue=fe*b-B;ee[x]=ue*M,ee[g]=Z*v,ee[p]=j,c.push(ee.x,ee.y,ee.z),ee[x]=0,ee[g]=0,ee[p]=E>0?1:-1,h.push(ee.x,ee.y,ee.z),d.push(fe/P),d.push(1-X/T),ae+=1}}for(let X=0;X<T;X++)for(let Z=0;Z<P;Z++){let fe=u+Z+te*X,ue=u+Z+te*(X+1),Se=u+(Z+1)+te*(X+1),ge=u+(Z+1)+te*X;l.push(fe,ue,ge),l.push(ue,Se,ge),Q+=6}a.addGroup(f,Q,S),f+=Q,u+=ae}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function ds(s){let e={};for(let t in s){e[t]={};for(let n in s[t]){let i=s[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function Bt(s){let e={};for(let t=0;t<s.length;t++){let n=ds(s[t]);for(let i in n)e[i]=n[i]}return e}function w0(s){let e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function yd(s){let e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:et.workingColorSpace}var Md={clone:ds,merge:Bt},E0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,A0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Kt=class extends Et{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=E0,this.fragmentShader=A0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ds(e.uniforms),this.uniformsGroups=w0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?t.uniforms[i]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[i]={type:"m4",value:o.toArray()}:t.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},$i=class extends it{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new qe,this.projectionMatrix=new qe,this.projectionMatrixInverse=new qe,this.coordinateSystem=Zt,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},di=new F,uf=new Me,df=new Me,bt=class extends $i{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Zi*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Xi*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Zi*2*Math.atan(Math.tan(Xi*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){di.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(di.x,di.y).multiplyScalar(-e/di.z),di.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(di.x,di.y).multiplyScalar(-e/di.z)}getViewSize(e,t){return this.getViewBounds(e,uf,df),t.subVectors(df,uf)}setViewOffset(e,t,n,i,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Xi*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*i/l,t-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Rs=-90,Ps=1,ro=class extends it{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new bt(Rs,Ps,e,t);i.layers=this.layers,this.add(i);let r=new bt(Rs,Ps,e,t);r.layers=this.layers,this.add(r);let o=new bt(Rs,Ps,e,t);o.layers=this.layers,this.add(o);let a=new bt(Rs,Ps,e,t);a.layers=this.layers,this.add(a);let l=new bt(Rs,Ps,e,t);l.layers=this.layers,this.add(l);let c=new bt(Rs,Ps,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===Zt)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Yi)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,d=e.getRenderTarget(),u=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,r),e.setRenderTarget(n,1,i),e.render(t,o),e.setRenderTarget(n,2,i),e.render(t,a),e.setRenderTarget(n,3,i),e.render(t,l),e.setRenderTarget(n,4,i),e.render(t,c),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,i),e.render(t,h),e.setRenderTarget(d,u,f),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},bi=class extends mt{constructor(e=[],t=zn,n,i,r,o,a,l,c,h){super(e,t,n,i,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},oo=class extends ln{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new bi(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},i=new Mi(5,5,5),r=new Kt({name:"CubemapFromEquirect",uniforms:ds(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ot,blending:On});r.uniforms.tEquirect.value=t;let o=new gt(i,r),a=t.minFilter;return t.minFilter===hn&&(t.minFilter=_t),new ro(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,i);e.setRenderTarget(r)}},Kn=class extends it{constructor(){super(),this.isGroup=!0,this.type="Group"}},T0={type:"move"},ji=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Kn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Kn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Kn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let x of e.hand.values()){let g=t.getJointPose(x,n),p=this._getHandJoint(c,x);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,m=.005;c.inputState.pinching&&u>f+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=f-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(T0)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Kn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},ao=class s{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ne(e),this.density=t}clone(){return new s(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}},lo=class s{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new Ne(e),this.near=t,this.far=n}clone(){return new s(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},co=class extends it{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Jt,this.environmentIntensity=1,this.environmentRotation=new Jt,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Qi=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Xs,this.updateRanges=[],this.version=0,this.uuid=rn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=rn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=rn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},kt=new F,Si=class s{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)kt.fromBufferAttribute(this,t),kt.applyMatrix4(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)kt.fromBufferAttribute(this,t),kt.applyNormalMatrix(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)kt.fromBufferAttribute(this,t),kt.transformDirection(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Ht(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=$e(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=$e(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=$e(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=$e(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=$e(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Ht(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Ht(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Ht(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Ht(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=$e(t,this.array),n=$e(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=$e(t,this.array),n=$e(n,this.array),i=$e(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=$e(t,this.array),n=$e(n,this.array),i=$e(i,this.array),r=$e(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new st(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new s(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},$s=class extends Et{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ne(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Is,Vr=new F,Ds=new F,Ls=new F,Us=new Me,Hr=new Me,Xp=new qe,Cl=new F,Gr=new F,Rl=new F,ff=new Me,Kh=new Me,pf=new Me,ho=class extends it{constructor(e=new $s){if(super(),this.isSprite=!0,this.type="Sprite",Is===void 0){Is=new Ke;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Qi(t,5);Is.setIndex([0,1,2,0,2,3]),Is.setAttribute("position",new Si(n,3,0,!1)),Is.setAttribute("uv",new Si(n,2,3,!1))}this.geometry=Is,this.material=e,this.center=new Me(.5,.5),this.count=1}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ds.setFromMatrixScale(this.matrixWorld),Xp.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Ls.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ds.multiplyScalar(-Ls.z);let n=this.material.rotation,i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));let o=this.center;Pl(Cl.set(-.5,-.5,0),Ls,o,Ds,i,r),Pl(Gr.set(.5,-.5,0),Ls,o,Ds,i,r),Pl(Rl.set(.5,.5,0),Ls,o,Ds,i,r),ff.set(0,0),Kh.set(1,0),pf.set(1,1);let a=e.ray.intersectTriangle(Cl,Gr,Rl,!1,Vr);if(a===null&&(Pl(Gr.set(-.5,.5,0),Ls,o,Ds,i,r),Kh.set(0,1),a=e.ray.intersectTriangle(Cl,Rl,Gr,!1,Vr),a===null))return;let l=e.ray.origin.distanceTo(Vr);l<e.near||l>e.far||t.push({distance:l,point:Vr.clone(),uv:Mn.getInterpolation(Vr,Cl,Gr,Rl,ff,Kh,pf,new Me),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function Pl(s,e,t,n,i,r){Us.subVectors(s,t).addScalar(.5).multiply(n),i!==void 0?(Hr.x=r*Us.x-i*Us.y,Hr.y=i*Us.x+r*Us.y):Hr.copy(Us),s.copy(e),s.x+=Hr.x,s.y+=Hr.y,s.applyMatrix4(Xp)}var Il=new F,mf=new F,uo=class extends it{constructor(){super(),this.isLOD=!0,this._currentLevel=0,this.type="LOD",Object.defineProperties(this,{levels:{enumerable:!0,value:[]}}),this.autoUpdate=!0}copy(e){super.copy(e,!1);let t=e.levels;for(let n=0,i=t.length;n<i;n++){let r=t[n];this.addLevel(r.object.clone(),r.distance,r.hysteresis)}return this.autoUpdate=e.autoUpdate,this}addLevel(e,t=0,n=0){t=Math.abs(t);let i=this.levels,r;for(r=0;r<i.length&&!(t<i[r].distance);r++);return i.splice(r,0,{distance:t,hysteresis:n,object:e}),this.add(e),this}removeLevel(e){let t=this.levels;for(let n=0;n<t.length;n++)if(t[n].distance===e){let i=t.splice(n,1);return this.remove(i[0].object),!0}return!1}getCurrentLevel(){return this._currentLevel}getObjectForDistance(e){let t=this.levels;if(t.length>0){let n,i;for(n=1,i=t.length;n<i;n++){let r=t[n].distance;if(t[n].object.visible&&(r-=r*t[n].hysteresis),e<r)break}return t[n-1].object}return null}raycast(e,t){if(this.levels.length>0){Il.setFromMatrixPosition(this.matrixWorld);let i=e.ray.origin.distanceTo(Il);this.getObjectForDistance(i).raycast(e,t)}}update(e){let t=this.levels;if(t.length>1){Il.setFromMatrixPosition(e.matrixWorld),mf.setFromMatrixPosition(this.matrixWorld);let n=Il.distanceTo(mf)/e.zoom;t[0].object.visible=!0;let i,r;for(i=1,r=t.length;i<r;i++){let o=t[i].distance;if(t[i].object.visible&&(o-=o*t[i].hysteresis),n>=o)t[i-1].object.visible=!1,t[i].object.visible=!0;else break}for(this._currentLevel=i-1;i<r;i++)t[i].object.visible=!1}}toJSON(e){let t=super.toJSON(e);this.autoUpdate===!1&&(t.object.autoUpdate=!1),t.object.levels=[];let n=this.levels;for(let i=0,r=n.length;i<r;i++){let o=n[i];t.object.levels.push({object:o.object.uuid,distance:o.distance,hysteresis:o.hysteresis})}return t}},gf=new F,xf=new tt,vf=new tt,C0=new F,_f=new qe,Dl=new F,$h=new St,yf=new qe,jh=new ei,fo=class extends gt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=ec,this.bindMatrix=new qe,this.bindMatrixInverse=new qe,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new wt),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Dl),this.boundingBox.expandByPoint(Dl)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new St),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Dl),this.boundingSphere.expandByPoint(Dl)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),$h.copy(this.boundingSphere),$h.applyMatrix4(i),e.ray.intersectsSphere($h)!==!1&&(yf.copy(i).invert(),jh.copy(e.ray).applyMatrix4(yf),!(this.boundingBox!==null&&jh.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,jh)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new tt,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===ec?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===id?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,i=this.geometry;xf.fromBufferAttribute(i.attributes.skinIndex,e),vf.fromBufferAttribute(i.attributes.skinWeight,e),gf.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let o=vf.getComponent(r);if(o!==0){let a=xf.getComponent(r);_f.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(C0.copy(gf).applyMatrix4(_f),o)}}return t.applyMatrix4(this.bindMatrixInverse)}},js=class extends it{constructor(){super(),this.isBone=!0,this.type="Bone"}},on=class extends mt{constructor(e=null,t=1,n=1,i,r,o,a,l,c=Rt,h=Rt,d,u){super(null,o,a,l,c,h,i,r,d,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Mf=new qe,R0=new qe,po=class s{constructor(e=[],t=[]){this.uuid=rn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new qe)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new qe;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:R0;Mf.multiplyMatrices(a,t[r]),Mf.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new s(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new on(t,e,e,Ft,Gt);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){let r=e.bones[n],o=t[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new js),this.bones.push(o),this.boneInverses.push(new qe().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let i=0,r=t.length;i<r;i++){let o=t[i];e.bones.push(o.uuid);let a=n[i];e.boneInverses.push(a.toArray())}return e}},ti=class extends st{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Ns=new qe,bf=new qe,Ll=[],Sf=new wt,P0=new qe,Wr=new gt,Xr=new St,mo=class extends gt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ti(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,P0)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new wt),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ns),Sf.copy(e.boundingBox).applyMatrix4(Ns),this.boundingBox.union(Sf)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new St),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ns),Xr.copy(e.boundingSphere).applyMatrix4(Ns),this.boundingSphere.union(Xr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(Wr.geometry=this.geometry,Wr.material=this.material,Wr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Xr.copy(this.boundingSphere),Xr.applyMatrix4(n),e.ray.intersectsSphere(Xr)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,Ns),bf.multiplyMatrices(n,Ns),Wr.matrixWorld=bf,Wr.raycast(e,Ll);for(let o=0,a=Ll.length;o<a;o++){let l=Ll[o];l.instanceId=r,l.object=this,t.push(l)}Ll.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new ti(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new on(new Float32Array(i*this.count),i,this.count,Ra,Gt));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=i*e;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Qh=new F,I0=new F,D0=new Ze,yn=class{constructor(e=new F(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=Qh.subVectors(n,t).cross(I0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Qh),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||D0.getNormalMatrix(e),i=this.coplanarPoint(Qh).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ni=new St,L0=new Me(.5,.5),Ul=new F,ni=class{constructor(e=new yn,t=new yn,n=new yn,i=new yn,r=new yn,o=new yn){this.planes=[e,t,n,i,r,o]}set(e,t,n,i,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Zt,n=!1){let i=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],d=r[5],u=r[6],f=r[7],m=r[8],x=r[9],g=r[10],p=r[11],M=r[12],v=r[13],_=r[14],A=r[15];if(i[0].setComponents(c-o,f-h,p-m,A-M).normalize(),i[1].setComponents(c+o,f+h,p+m,A+M).normalize(),i[2].setComponents(c+a,f+d,p+x,A+v).normalize(),i[3].setComponents(c-a,f-d,p-x,A-v).normalize(),n)i[4].setComponents(l,u,g,_).normalize(),i[5].setComponents(c-l,f-u,p-g,A-_).normalize();else if(i[4].setComponents(c-l,f-u,p-g,A-_).normalize(),t===Zt)i[5].setComponents(c+l,f+u,p+g,A+_).normalize();else if(t===Yi)i[5].setComponents(l,u,g,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ni.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ni.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ni)}intersectsSprite(e){Ni.center.set(0,0,0);let t=L0.distanceTo(e.center);return Ni.radius=.7071067811865476+t,Ni.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ni)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(Ul.x=i.normal.x>0?e.max.x:e.min.x,Ul.y=i.normal.y>0?e.max.y:e.min.y,Ul.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(Ul)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},In=new qe,Dn=new ni,go=class s{constructor(){this.coordinateSystem=Zt}intersectsObject(e,t){if(!t.isArrayCamera||t.cameras.length===0)return!1;for(let n=0;n<t.cameras.length;n++){let i=t.cameras[n];if(In.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),Dn.setFromProjectionMatrix(In,i.coordinateSystem,i.reversedDepth),Dn.intersectsObject(e))return!0}return!1}intersectsSprite(e,t){if(!t||!t.cameras||t.cameras.length===0)return!1;for(let n=0;n<t.cameras.length;n++){let i=t.cameras[n];if(In.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),Dn.setFromProjectionMatrix(In,i.coordinateSystem,i.reversedDepth),Dn.intersectsSprite(e))return!0}return!1}intersectsSphere(e,t){if(!t||!t.cameras||t.cameras.length===0)return!1;for(let n=0;n<t.cameras.length;n++){let i=t.cameras[n];if(In.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),Dn.setFromProjectionMatrix(In,i.coordinateSystem,i.reversedDepth),Dn.intersectsSphere(e))return!0}return!1}intersectsBox(e,t){if(!t||!t.cameras||t.cameras.length===0)return!1;for(let n=0;n<t.cameras.length;n++){let i=t.cameras[n];if(In.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),Dn.setFromProjectionMatrix(In,i.coordinateSystem,i.reversedDepth),Dn.intersectsBox(e))return!0}return!1}containsPoint(e,t){if(!t||!t.cameras||t.cameras.length===0)return!1;for(let n=0;n<t.cameras.length;n++){let i=t.cameras[n];if(In.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),Dn.setFromProjectionMatrix(In,i.coordinateSystem,i.reversedDepth),Dn.containsPoint(e))return!0}return!1}clone(){return new s}};function eu(s,e){return s-e}function U0(s,e){return s.z-e.z}function N0(s,e){return e.z-s.z}var pu=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,t,n,i){let r=this.pool,o=this.list;this.index>=r.length&&r.push({start:-1,count:-1,z:-1,index:-1});let a=r[this.index];o.push(a),this.index++,a.start=e,a.count=t,a.z=n,a.index=i}reset(){this.list.length=0,this.index=0}},qt=new qe,F0=new Ne(1,1,1),wf=new ni,O0=new go,Nl=new wt,Fi=new St,qr=new F,Ef=new F,B0=new F,tu=new pu,Nt=new gt,Fl=[];function z0(s,e,t=0){let n=e.itemSize;if(s.isInterleavedBufferAttribute||s.array.constructor!==e.array.constructor){let i=s.count;for(let r=0;r<i;r++)for(let o=0;o<n;o++)e.setComponent(r+t,o,s.getComponent(r,o))}else e.array.set(s.array,t*n);e.needsUpdate=!0}function Oi(s,e){if(s.constructor!==e.constructor){let t=Math.min(s.length,e.length);for(let n=0;n<t;n++)e[n]=s[n]}else{let t=Math.min(s.length,e.length);e.set(new s.constructor(s.buffer,0,t))}}var xo=class extends gt{constructor(e,t,n=t*2,i){super(new Ke,i),this.isBatchedMesh=!0,this.perObjectFrustumCulled=!0,this.sortObjects=!0,this.boundingBox=null,this.boundingSphere=null,this.customSort=null,this._instanceInfo=[],this._geometryInfo=[],this._availableInstanceIds=[],this._availableGeometryIds=[],this._nextIndexStart=0,this._nextVertexStart=0,this._geometryCount=0,this._visibilityChanged=!0,this._geometryInitialized=!1,this._maxInstanceCount=e,this._maxVertexCount=t,this._maxIndexCount=n,this._multiDrawCounts=new Int32Array(e),this._multiDrawStarts=new Int32Array(e),this._multiDrawCount=0,this._multiDrawInstances=null,this._matricesTexture=null,this._indirectTexture=null,this._colorsTexture=null,this._initMatricesTexture(),this._initIndirectTexture()}get maxInstanceCount(){return this._maxInstanceCount}get instanceCount(){return this._instanceInfo.length-this._availableInstanceIds.length}get unusedVertexCount(){return this._maxVertexCount-this._nextVertexStart}get unusedIndexCount(){return this._maxIndexCount-this._nextIndexStart}_initMatricesTexture(){let e=Math.sqrt(this._maxInstanceCount*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4),n=new on(t,e,e,Ft,Gt);this._matricesTexture=n}_initIndirectTexture(){let e=Math.sqrt(this._maxInstanceCount);e=Math.ceil(e);let t=new Uint32Array(e*e),n=new on(t,e,e,wr,kn);this._indirectTexture=n}_initColorsTexture(){let e=Math.sqrt(this._maxInstanceCount);e=Math.ceil(e);let t=new Float32Array(e*e*4).fill(1),n=new on(t,e,e,Ft,Gt);n.colorSpace=et.workingColorSpace,this._colorsTexture=n}_initializeGeometry(e){let t=this.geometry,n=this._maxVertexCount,i=this._maxIndexCount;if(this._geometryInitialized===!1){for(let r in e.attributes){let o=e.getAttribute(r),{array:a,itemSize:l,normalized:c}=o,h=new a.constructor(n*l),d=new st(h,l,c);t.setAttribute(r,d)}if(e.getIndex()!==null){let r=n>65535?new Uint32Array(i):new Uint16Array(i);t.setIndex(new st(r,1))}this._geometryInitialized=!0}}_validateGeometry(e){let t=this.geometry;if(!!e.getIndex()!=!!t.getIndex())throw new Error('THREE.BatchedMesh: All geometries must consistently have "index".');for(let n in t.attributes){if(!e.hasAttribute(n))throw new Error(`THREE.BatchedMesh: Added geometry missing "${n}". All geometries must have consistent attributes.`);let i=e.getAttribute(n),r=t.getAttribute(n);if(i.itemSize!==r.itemSize||i.normalized!==r.normalized)throw new Error("THREE.BatchedMesh: All attributes must have a consistent itemSize and normalized value.")}}validateInstanceId(e){let t=this._instanceInfo;if(e<0||e>=t.length||t[e].active===!1)throw new Error(`THREE.BatchedMesh: Invalid instanceId ${e}. Instance is either out of range or has been deleted.`)}validateGeometryId(e){let t=this._geometryInfo;if(e<0||e>=t.length||t[e].active===!1)throw new Error(`THREE.BatchedMesh: Invalid geometryId ${e}. Geometry is either out of range or has been deleted.`)}setCustomSort(e){return this.customSort=e,this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new wt);let e=this.boundingBox,t=this._instanceInfo;e.makeEmpty();for(let n=0,i=t.length;n<i;n++){if(t[n].active===!1)continue;let r=t[n].geometryIndex;this.getMatrixAt(n,qt),this.getBoundingBoxAt(r,Nl).applyMatrix4(qt),e.union(Nl)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new St);let e=this.boundingSphere,t=this._instanceInfo;e.makeEmpty();for(let n=0,i=t.length;n<i;n++){if(t[n].active===!1)continue;let r=t[n].geometryIndex;this.getMatrixAt(n,qt),this.getBoundingSphereAt(r,Fi).applyMatrix4(qt),e.union(Fi)}}addInstance(e){if(this._instanceInfo.length>=this.maxInstanceCount&&this._availableInstanceIds.length===0)throw new Error("THREE.BatchedMesh: Maximum item count reached.");let n={visible:!0,active:!0,geometryIndex:e},i=null;this._availableInstanceIds.length>0?(this._availableInstanceIds.sort(eu),i=this._availableInstanceIds.shift(),this._instanceInfo[i]=n):(i=this._instanceInfo.length,this._instanceInfo.push(n));let r=this._matricesTexture;qt.identity().toArray(r.image.data,i*16),r.needsUpdate=!0;let o=this._colorsTexture;return o&&(F0.toArray(o.image.data,i*4),o.needsUpdate=!0),this._visibilityChanged=!0,i}addGeometry(e,t=-1,n=-1){this._initializeGeometry(e),this._validateGeometry(e);let i={vertexStart:-1,vertexCount:-1,reservedVertexCount:-1,indexStart:-1,indexCount:-1,reservedIndexCount:-1,start:-1,count:-1,boundingBox:null,boundingSphere:null,active:!0},r=this._geometryInfo;i.vertexStart=this._nextVertexStart,i.reservedVertexCount=t===-1?e.getAttribute("position").count:t;let o=e.getIndex();if(o!==null&&(i.indexStart=this._nextIndexStart,i.reservedIndexCount=n===-1?o.count:n),i.indexStart!==-1&&i.indexStart+i.reservedIndexCount>this._maxIndexCount||i.vertexStart+i.reservedVertexCount>this._maxVertexCount)throw new Error("THREE.BatchedMesh: Reserved space request exceeds the maximum buffer size.");let l;return this._availableGeometryIds.length>0?(this._availableGeometryIds.sort(eu),l=this._availableGeometryIds.shift(),r[l]=i):(l=this._geometryCount,this._geometryCount++,r.push(i)),this.setGeometryAt(l,e),this._nextIndexStart=i.indexStart+i.reservedIndexCount,this._nextVertexStart=i.vertexStart+i.reservedVertexCount,l}setGeometryAt(e,t){if(e>=this._geometryCount)throw new Error("THREE.BatchedMesh: Maximum geometry count reached.");this._validateGeometry(t);let n=this.geometry,i=n.getIndex()!==null,r=n.getIndex(),o=t.getIndex(),a=this._geometryInfo[e];if(i&&o.count>a.reservedIndexCount||t.attributes.position.count>a.reservedVertexCount)throw new Error("THREE.BatchedMesh: Reserved space not large enough for provided geometry.");let l=a.vertexStart,c=a.reservedVertexCount;a.vertexCount=t.getAttribute("position").count;for(let h in n.attributes){let d=t.getAttribute(h),u=n.getAttribute(h);z0(d,u,l);let f=d.itemSize;for(let m=d.count,x=c;m<x;m++){let g=l+m;for(let p=0;p<f;p++)u.setComponent(g,p,0)}u.needsUpdate=!0,u.addUpdateRange(l*f,c*f)}if(i){let h=a.indexStart,d=a.reservedIndexCount;a.indexCount=t.getIndex().count;for(let u=0;u<o.count;u++)r.setX(h+u,l+o.getX(u));for(let u=o.count,f=d;u<f;u++)r.setX(h+u,l);r.needsUpdate=!0,r.addUpdateRange(h,a.reservedIndexCount)}return a.start=i?a.indexStart:a.vertexStart,a.count=i?a.indexCount:a.vertexCount,a.boundingBox=null,t.boundingBox!==null&&(a.boundingBox=t.boundingBox.clone()),a.boundingSphere=null,t.boundingSphere!==null&&(a.boundingSphere=t.boundingSphere.clone()),this._visibilityChanged=!0,e}deleteGeometry(e){let t=this._geometryInfo;if(e>=t.length||t[e].active===!1)return this;let n=this._instanceInfo;for(let i=0,r=n.length;i<r;i++)n[i].active&&n[i].geometryIndex===e&&this.deleteInstance(i);return t[e].active=!1,this._availableGeometryIds.push(e),this._visibilityChanged=!0,this}deleteInstance(e){return this.validateInstanceId(e),this._instanceInfo[e].active=!1,this._availableInstanceIds.push(e),this._visibilityChanged=!0,this}optimize(){let e=0,t=0,n=this._geometryInfo,i=n.map((o,a)=>a).sort((o,a)=>n[o].vertexStart-n[a].vertexStart),r=this.geometry;for(let o=0,a=n.length;o<a;o++){let l=i[o],c=n[l];if(c.active!==!1){if(r.index!==null){if(c.indexStart!==t){let{indexStart:h,vertexStart:d,reservedIndexCount:u}=c,f=r.index,m=f.array,x=e-d;for(let g=h;g<h+u;g++)m[g]=m[g]+x;f.array.copyWithin(t,h,h+u),f.addUpdateRange(t,u),c.indexStart=t}t+=c.reservedIndexCount}if(c.vertexStart!==e){let{vertexStart:h,reservedVertexCount:d}=c,u=r.attributes;for(let f in u){let m=u[f],{array:x,itemSize:g}=m;x.copyWithin(e*g,h*g,(h+d)*g),m.addUpdateRange(e*g,d*g)}c.vertexStart=e}e+=c.reservedVertexCount,c.start=r.index?c.indexStart:c.vertexStart,this._nextIndexStart=r.index?c.indexStart+c.reservedIndexCount:0,this._nextVertexStart=c.vertexStart+c.reservedVertexCount}}return this}getBoundingBoxAt(e,t){if(e>=this._geometryCount)return null;let n=this.geometry,i=this._geometryInfo[e];if(i.boundingBox===null){let r=new wt,o=n.index,a=n.attributes.position;for(let l=i.start,c=i.start+i.count;l<c;l++){let h=l;o&&(h=o.getX(h)),r.expandByPoint(qr.fromBufferAttribute(a,h))}i.boundingBox=r}return t.copy(i.boundingBox),t}getBoundingSphereAt(e,t){if(e>=this._geometryCount)return null;let n=this.geometry,i=this._geometryInfo[e];if(i.boundingSphere===null){let r=new St;this.getBoundingBoxAt(e,Nl),Nl.getCenter(r.center);let o=n.index,a=n.attributes.position,l=0;for(let c=i.start,h=i.start+i.count;c<h;c++){let d=c;o&&(d=o.getX(d)),qr.fromBufferAttribute(a,d),l=Math.max(l,r.center.distanceToSquared(qr))}r.radius=Math.sqrt(l),i.boundingSphere=r}return t.copy(i.boundingSphere),t}setMatrixAt(e,t){this.validateInstanceId(e);let n=this._matricesTexture,i=this._matricesTexture.image.data;return t.toArray(i,e*16),n.needsUpdate=!0,this}getMatrixAt(e,t){return this.validateInstanceId(e),t.fromArray(this._matricesTexture.image.data,e*16)}setColorAt(e,t){return this.validateInstanceId(e),this._colorsTexture===null&&this._initColorsTexture(),t.toArray(this._colorsTexture.image.data,e*4),this._colorsTexture.needsUpdate=!0,this}getColorAt(e,t){return this.validateInstanceId(e),t.fromArray(this._colorsTexture.image.data,e*4)}setVisibleAt(e,t){return this.validateInstanceId(e),this._instanceInfo[e].visible===t?this:(this._instanceInfo[e].visible=t,this._visibilityChanged=!0,this)}getVisibleAt(e){return this.validateInstanceId(e),this._instanceInfo[e].visible}setGeometryIdAt(e,t){return this.validateInstanceId(e),this.validateGeometryId(t),this._instanceInfo[e].geometryIndex=t,this}getGeometryIdAt(e){return this.validateInstanceId(e),this._instanceInfo[e].geometryIndex}getGeometryRangeAt(e,t={}){this.validateGeometryId(e);let n=this._geometryInfo[e];return t.vertexStart=n.vertexStart,t.vertexCount=n.vertexCount,t.reservedVertexCount=n.reservedVertexCount,t.indexStart=n.indexStart,t.indexCount=n.indexCount,t.reservedIndexCount=n.reservedIndexCount,t.start=n.start,t.count=n.count,t}setInstanceCount(e){let t=this._availableInstanceIds,n=this._instanceInfo;for(t.sort(eu);t[t.length-1]===n.length-1;)n.pop(),t.pop();if(e<n.length)throw new Error(`BatchedMesh: Instance ids outside the range ${e} are being used. Cannot shrink instance count.`);let i=new Int32Array(e),r=new Int32Array(e);Oi(this._multiDrawCounts,i),Oi(this._multiDrawStarts,r),this._multiDrawCounts=i,this._multiDrawStarts=r,this._maxInstanceCount=e;let o=this._indirectTexture,a=this._matricesTexture,l=this._colorsTexture;o.dispose(),this._initIndirectTexture(),Oi(o.image.data,this._indirectTexture.image.data),a.dispose(),this._initMatricesTexture(),Oi(a.image.data,this._matricesTexture.image.data),l&&(l.dispose(),this._initColorsTexture(),Oi(l.image.data,this._colorsTexture.image.data))}setGeometrySize(e,t){let n=[...this._geometryInfo].filter(a=>a.active);if(Math.max(...n.map(a=>a.vertexStart+a.reservedVertexCount))>e)throw new Error(`BatchedMesh: Geometry vertex values are being used outside the range ${t}. Cannot shrink further.`);if(this.geometry.index&&Math.max(...n.map(l=>l.indexStart+l.reservedIndexCount))>t)throw new Error(`BatchedMesh: Geometry index values are being used outside the range ${t}. Cannot shrink further.`);let r=this.geometry;r.dispose(),this._maxVertexCount=e,this._maxIndexCount=t,this._geometryInitialized&&(this._geometryInitialized=!1,this.geometry=new Ke,this._initializeGeometry(r));let o=this.geometry;r.index&&Oi(r.index.array,o.index.array);for(let a in r.attributes)Oi(r.attributes[a].array,o.attributes[a].array)}raycast(e,t){let n=this._instanceInfo,i=this._geometryInfo,r=this.matrixWorld,o=this.geometry;Nt.material=this.material,Nt.geometry.index=o.index,Nt.geometry.attributes=o.attributes,Nt.geometry.boundingBox===null&&(Nt.geometry.boundingBox=new wt),Nt.geometry.boundingSphere===null&&(Nt.geometry.boundingSphere=new St);for(let a=0,l=n.length;a<l;a++){if(!n[a].visible||!n[a].active)continue;let c=n[a].geometryIndex,h=i[c];Nt.geometry.setDrawRange(h.start,h.count),this.getMatrixAt(a,Nt.matrixWorld).premultiply(r),this.getBoundingBoxAt(c,Nt.geometry.boundingBox),this.getBoundingSphereAt(c,Nt.geometry.boundingSphere),Nt.raycast(e,Fl);for(let d=0,u=Fl.length;d<u;d++){let f=Fl[d];f.object=this,f.batchId=a,t.push(f)}Fl.length=0}Nt.material=null,Nt.geometry.index=null,Nt.geometry.attributes={},Nt.geometry.setDrawRange(0,1/0)}copy(e){return super.copy(e),this.geometry=e.geometry.clone(),this.perObjectFrustumCulled=e.perObjectFrustumCulled,this.sortObjects=e.sortObjects,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this._geometryInfo=e._geometryInfo.map(t=>({...t,boundingBox:t.boundingBox!==null?t.boundingBox.clone():null,boundingSphere:t.boundingSphere!==null?t.boundingSphere.clone():null})),this._instanceInfo=e._instanceInfo.map(t=>({...t})),this._availableInstanceIds=e._availableInstanceIds.slice(),this._availableGeometryIds=e._availableGeometryIds.slice(),this._nextIndexStart=e._nextIndexStart,this._nextVertexStart=e._nextVertexStart,this._geometryCount=e._geometryCount,this._maxInstanceCount=e._maxInstanceCount,this._maxVertexCount=e._maxVertexCount,this._maxIndexCount=e._maxIndexCount,this._geometryInitialized=e._geometryInitialized,this._multiDrawCounts=e._multiDrawCounts.slice(),this._multiDrawStarts=e._multiDrawStarts.slice(),this._indirectTexture=e._indirectTexture.clone(),this._indirectTexture.image.data=this._indirectTexture.image.data.slice(),this._matricesTexture=e._matricesTexture.clone(),this._matricesTexture.image.data=this._matricesTexture.image.data.slice(),this._colorsTexture!==null&&(this._colorsTexture=e._colorsTexture.clone(),this._colorsTexture.image.data=this._colorsTexture.image.data.slice()),this}dispose(){this.geometry.dispose(),this._matricesTexture.dispose(),this._matricesTexture=null,this._indirectTexture.dispose(),this._indirectTexture=null,this._colorsTexture!==null&&(this._colorsTexture.dispose(),this._colorsTexture=null)}onBeforeRender(e,t,n,i,r){if(!this._visibilityChanged&&!this.perObjectFrustumCulled&&!this.sortObjects)return;let o=i.getIndex(),a=o===null?1:o.array.BYTES_PER_ELEMENT,l=this._instanceInfo,c=this._multiDrawStarts,h=this._multiDrawCounts,d=this._geometryInfo,u=this.perObjectFrustumCulled,f=this._indirectTexture,m=f.image.data,x=n.isArrayCamera?O0:wf;u&&!n.isArrayCamera&&(qt.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse).multiply(this.matrixWorld),wf.setFromProjectionMatrix(qt,n.coordinateSystem,n.reversedDepth));let g=0;if(this.sortObjects){qt.copy(this.matrixWorld).invert(),qr.setFromMatrixPosition(n.matrixWorld).applyMatrix4(qt),Ef.set(0,0,-1).transformDirection(n.matrixWorld).transformDirection(qt);for(let v=0,_=l.length;v<_;v++)if(l[v].visible&&l[v].active){let A=l[v].geometryIndex;this.getMatrixAt(v,qt),this.getBoundingSphereAt(A,Fi).applyMatrix4(qt);let E=!1;if(u&&(E=!x.intersectsSphere(Fi,n)),!E){let P=d[A],T=B0.subVectors(Fi.center,qr).dot(Ef);tu.push(P.start,P.count,T,v)}}let p=tu.list,M=this.customSort;M===null?p.sort(r.transparent?N0:U0):M.call(this,p,n);for(let v=0,_=p.length;v<_;v++){let A=p[v];c[g]=A.start*a,h[g]=A.count,m[g]=A.index,g++}tu.reset()}else for(let p=0,M=l.length;p<M;p++)if(l[p].visible&&l[p].active){let v=l[p].geometryIndex,_=!1;if(u&&(this.getMatrixAt(p,qt),this.getBoundingSphereAt(v,Fi).applyMatrix4(qt),_=!x.intersectsSphere(Fi,n)),!_){let A=d[v];c[g]=A.start*a,h[g]=A.count,m[g]=p,g++}}f.needsUpdate=!0,this._multiDrawCount=g,this._visibilityChanged=!1}onBeforeShadow(e,t,n,i,r,o){this.onBeforeRender(e,null,i,r,o)}},Pt=class extends Et{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ne(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},uc=new F,dc=new F,Af=new qe,Yr=new ei,Ol=new St,nu=new F,Tf=new F,En=class extends it{constructor(e=new Ke,t=new Pt){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,r=t.count;i<r;i++)uc.fromBufferAttribute(t,i-1),dc.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=uc.distanceTo(dc);e.setAttribute("lineDistance",new Be(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ol.copy(n.boundingSphere),Ol.applyMatrix4(i),Ol.radius+=r,e.ray.intersectsSphere(Ol)===!1)return;Af.copy(i).invert(),Yr.copy(e.ray).applyMatrix4(Af);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){let f=Math.max(0,o.start),m=Math.min(h.count,o.start+o.count);for(let x=f,g=m-1;x<g;x+=c){let p=h.getX(x),M=h.getX(x+1),v=Bl(this,e,Yr,l,p,M,x);v&&t.push(v)}if(this.isLineLoop){let x=h.getX(m-1),g=h.getX(f),p=Bl(this,e,Yr,l,x,g,m-1);p&&t.push(p)}}else{let f=Math.max(0,o.start),m=Math.min(u.count,o.start+o.count);for(let x=f,g=m-1;x<g;x+=c){let p=Bl(this,e,Yr,l,x,x+1,x);p&&t.push(p)}if(this.isLineLoop){let x=Bl(this,e,Yr,l,m-1,f,m-1);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Bl(s,e,t,n,i,r,o){let a=s.geometry.attributes.position;if(uc.fromBufferAttribute(a,i),dc.fromBufferAttribute(a,r),t.distanceSqToSegment(uc,dc,nu,Tf)>n)return;nu.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(nu);if(!(c<e.near||c>e.far))return{distance:c,point:Tf.clone().applyMatrix4(s.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:s}}var Cf=new F,Rf=new F,cn=class extends En{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let i=0,r=t.count;i<r;i+=2)Cf.fromBufferAttribute(t,i),Rf.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Cf.distanceTo(Rf);e.setAttribute("lineDistance",new Be(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},vo=class extends En{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Qs=class extends Et{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ne(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Pf=new qe,mu=new ei,zl=new St,kl=new F,_o=class extends it{constructor(e=new Ke,t=new Qs){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),zl.copy(n.boundingSphere),zl.applyMatrix4(i),zl.radius+=r,e.ray.intersectsSphere(zl)===!1)return;Pf.copy(i).invert(),mu.copy(e.ray).applyMatrix4(Pf);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,d=n.attributes.position;if(c!==null){let u=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let m=u,x=f;m<x;m++){let g=c.getX(m);kl.fromBufferAttribute(d,g),If(kl,g,l,i,e,t,this)}}else{let u=Math.max(0,o.start),f=Math.min(d.count,o.start+o.count);for(let m=u,x=f;m<x;m++)kl.fromBufferAttribute(d,m),If(kl,m,l,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function If(s,e,t,n,i,r,o){let a=mu.distanceSqToPoint(s);if(a<t){let l=new F;mu.closestPointToPoint(s,l),l.applyMatrix4(n);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var yo=class extends mt{constructor(e,t,n,i,r=_t,o=_t,a,l,c){super(e,t,n,i,r,o,a,l,c),this.isVideoTexture=!0,this.generateMipmaps=!1,this._requestVideoFrameCallbackId=0;let h=this;function d(){h.needsUpdate=!0,h._requestVideoFrameCallbackId=e.requestVideoFrameCallback(d)}"requestVideoFrameCallback"in e&&(this._requestVideoFrameCallbackId=e.requestVideoFrameCallback(d))}clone(){return new this.constructor(this.image).copy(this)}update(){let e=this.image;"requestVideoFrameCallback"in e===!1&&e.readyState>=e.HAVE_CURRENT_DATA&&(this.needsUpdate=!0)}dispose(){this._requestVideoFrameCallbackId!==0&&this.source.data.cancelVideoFrameCallback(this._requestVideoFrameCallbackId),super.dispose()}},fc=class extends yo{constructor(e,t,n,i,r,o,a,l){super({},e,t,n,i,r,o,a,l),this.isVideoFrameTexture=!0}update(){}clone(){return new this.constructor().copy(this)}setFrame(e){this.image=e,this.needsUpdate=!0}},pc=class extends mt{constructor(e,t){super({width:e,height:t}),this.isFramebufferTexture=!0,this.magFilter=Rt,this.minFilter=Rt,this.generateMipmaps=!1,this.needsUpdate=!0}},es=class extends mt{constructor(e,t,n,i,r,o,a,l,c,h,d,u){super(null,o,a,l,c,h,i,r,d,u),this.isCompressedTexture=!0,this.image={width:t,height:n},this.mipmaps=e,this.flipY=!1,this.generateMipmaps=!1}},mc=class extends es{constructor(e,t,n,i,r,o){super(e,t,n,r,o),this.isCompressedArrayTexture=!0,this.image.depth=i,this.wrapR=sn,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},gc=class extends es{constructor(e,t,n){super(void 0,e[0].width,e[0].height,t,n,zn),this.isCompressedCubeTexture=!0,this.isCubeTexture=!0,this.image=e}},xc=class extends mt{constructor(e,t,n,i,r,o,a,l,c){super(e,t,n,i,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},er=class extends mt{constructor(e,t,n=kn,i,r,o,a=Rt,l=Rt,c,h=qi,d=1){if(h!==qi&&h!==us)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:d};super(u,i,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new bn(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},tr=class extends mt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Mo=class s extends Ke{constructor(e=1,t=1,n=4,i=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:i,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),i=Math.max(3,Math.floor(i)),r=Math.max(1,Math.floor(r));let o=[],a=[],l=[],c=[],h=t/2,d=Math.PI/2*e,u=t,f=2*d+u,m=n*2+r,x=i+1,g=new F,p=new F;for(let M=0;M<=m;M++){let v=0,_=0,A=0,E=0;if(M<=n){let S=M/n,b=S*Math.PI/2;_=-h-e*Math.cos(b),A=e*Math.sin(b),E=-e*Math.cos(b),v=S*d}else if(M<=n+r){let S=(M-n)/r;_=-h+S*t,A=e,E=0,v=d+S*u}else{let S=(M-n-r)/n,b=S*Math.PI/2;_=h+e*Math.sin(b),A=e*Math.cos(b),E=e*Math.sin(b),v=d+u+S*d}let P=Math.max(0,Math.min(1,v/f)),T=0;M===0?T=.5/i:M===m&&(T=-.5/i);for(let S=0;S<=i;S++){let b=S/i,N=b*Math.PI*2,B=Math.sin(N),W=Math.cos(N);p.x=-A*W,p.y=_,p.z=A*B,a.push(p.x,p.y,p.z),g.set(-A*W,E,A*B),g.normalize(),l.push(g.x,g.y,g.z),c.push(b+T,P)}if(M>0){let S=(M-1)*x;for(let b=0;b<i;b++){let N=S+b,B=S+b+1,W=M*x+b,j=M*x+b+1;o.push(N,B,W),o.push(B,j,W)}}}this.setIndex(o),this.setAttribute("position",new Be(a,3)),this.setAttribute("normal",new Be(l,3)),this.setAttribute("uv",new Be(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},bo=class s extends Ke{constructor(e=1,t=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);let r=[],o=[],a=[],l=[],c=new F,h=new Me;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let d=0,u=3;d<=t;d++,u+=3){let f=n+d/t*i;c.x=e*Math.cos(f),c.y=e*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[u]/e+1)/2,h.y=(o[u+1]/e+1)/2,l.push(h.x,h.y)}for(let d=1;d<=t;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new Be(o,3)),this.setAttribute("normal",new Be(a,3)),this.setAttribute("uv",new Be(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.segments,e.thetaStart,e.thetaLength)}},nr=class s extends Ke{constructor(e=1,t=1,n=1,i=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;i=Math.floor(i),r=Math.floor(r);let h=[],d=[],u=[],f=[],m=0,x=[],g=n/2,p=0;M(),o===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new Be(d,3)),this.setAttribute("normal",new Be(u,3)),this.setAttribute("uv",new Be(f,2));function M(){let _=new F,A=new F,E=0,P=(t-e)/n;for(let T=0;T<=r;T++){let S=[],b=T/r,N=b*(t-e)+e;for(let B=0;B<=i;B++){let W=B/i,j=W*l+a,te=Math.sin(j),ne=Math.cos(j);A.x=N*te,A.y=-b*n+g,A.z=N*ne,d.push(A.x,A.y,A.z),_.set(te,P,ne).normalize(),u.push(_.x,_.y,_.z),f.push(W,1-b),S.push(m++)}x.push(S)}for(let T=0;T<i;T++)for(let S=0;S<r;S++){let b=x[S][T],N=x[S+1][T],B=x[S+1][T+1],W=x[S][T+1];(e>0||S!==0)&&(h.push(b,N,W),E+=3),(t>0||S!==r-1)&&(h.push(N,B,W),E+=3)}c.addGroup(p,E,0),p+=E}function v(_){let A=m,E=new Me,P=new F,T=0,S=_===!0?e:t,b=_===!0?1:-1;for(let B=1;B<=i;B++)d.push(0,g*b,0),u.push(0,b,0),f.push(.5,.5),m++;let N=m;for(let B=0;B<=i;B++){let j=B/i*l+a,te=Math.cos(j),ne=Math.sin(j);P.x=S*ne,P.y=g*b,P.z=S*te,d.push(P.x,P.y,P.z),u.push(0,b,0),E.x=te*.5+.5,E.y=ne*.5*b+.5,f.push(E.x,E.y),m++}for(let B=0;B<i;B++){let W=A+B,j=N+B;_===!0?h.push(j,j+1,W):h.push(j+1,j,W),T+=3}c.addGroup(p,T,_===!0?1:2),p+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},ir=class s extends nr{constructor(e=1,t=1,n=32,i=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,i,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new s(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},ii=class s extends Ke{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};let r=[],o=[];a(i),c(n),h(),this.setAttribute("position",new Be(r,3)),this.setAttribute("normal",new Be(r.slice(),3)),this.setAttribute("uv",new Be(o,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(M){let v=new F,_=new F,A=new F;for(let E=0;E<t.length;E+=3)f(t[E+0],v),f(t[E+1],_),f(t[E+2],A),l(v,_,A,M)}function l(M,v,_,A){let E=A+1,P=[];for(let T=0;T<=E;T++){P[T]=[];let S=M.clone().lerp(_,T/E),b=v.clone().lerp(_,T/E),N=E-T;for(let B=0;B<=N;B++)B===0&&T===E?P[T][B]=S:P[T][B]=S.clone().lerp(b,B/N)}for(let T=0;T<E;T++)for(let S=0;S<2*(E-T)-1;S++){let b=Math.floor(S/2);S%2===0?(u(P[T][b+1]),u(P[T+1][b]),u(P[T][b])):(u(P[T][b+1]),u(P[T+1][b+1]),u(P[T+1][b]))}}function c(M){let v=new F;for(let _=0;_<r.length;_+=3)v.x=r[_+0],v.y=r[_+1],v.z=r[_+2],v.normalize().multiplyScalar(M),r[_+0]=v.x,r[_+1]=v.y,r[_+2]=v.z}function h(){let M=new F;for(let v=0;v<r.length;v+=3){M.x=r[v+0],M.y=r[v+1],M.z=r[v+2];let _=g(M)/2/Math.PI+.5,A=p(M)/Math.PI+.5;o.push(_,1-A)}m(),d()}function d(){for(let M=0;M<o.length;M+=6){let v=o[M+0],_=o[M+2],A=o[M+4],E=Math.max(v,_,A),P=Math.min(v,_,A);E>.9&&P<.1&&(v<.2&&(o[M+0]+=1),_<.2&&(o[M+2]+=1),A<.2&&(o[M+4]+=1))}}function u(M){r.push(M.x,M.y,M.z)}function f(M,v){let _=M*3;v.x=e[_+0],v.y=e[_+1],v.z=e[_+2]}function m(){let M=new F,v=new F,_=new F,A=new F,E=new Me,P=new Me,T=new Me;for(let S=0,b=0;S<r.length;S+=9,b+=6){M.set(r[S+0],r[S+1],r[S+2]),v.set(r[S+3],r[S+4],r[S+5]),_.set(r[S+6],r[S+7],r[S+8]),E.set(o[b+0],o[b+1]),P.set(o[b+2],o[b+3]),T.set(o[b+4],o[b+5]),A.copy(M).add(v).add(_).divideScalar(3);let N=g(A);x(E,b+0,M,N),x(P,b+2,v,N),x(T,b+4,_,N)}}function x(M,v,_,A){A<0&&M.x===1&&(o[v]=M.x-1),_.x===0&&_.z===0&&(o[v]=A/2/Math.PI+.5)}function g(M){return Math.atan2(M.z,-M.x)}function p(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.vertices,e.indices,e.radius,e.details)}},So=class s extends ii{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,i=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}},Vl=new F,Hl=new F,iu=new F,Gl=new Mn,wo=class extends Ke{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let i=Math.pow(10,4),r=Math.cos(Xi*t),o=e.getIndex(),a=e.getAttribute("position"),l=o?o.count:a.count,c=[0,0,0],h=["a","b","c"],d=new Array(3),u={},f=[];for(let m=0;m<l;m+=3){o?(c[0]=o.getX(m),c[1]=o.getX(m+1),c[2]=o.getX(m+2)):(c[0]=m,c[1]=m+1,c[2]=m+2);let{a:x,b:g,c:p}=Gl;if(x.fromBufferAttribute(a,c[0]),g.fromBufferAttribute(a,c[1]),p.fromBufferAttribute(a,c[2]),Gl.getNormal(iu),d[0]=`${Math.round(x.x*i)},${Math.round(x.y*i)},${Math.round(x.z*i)}`,d[1]=`${Math.round(g.x*i)},${Math.round(g.y*i)},${Math.round(g.z*i)}`,d[2]=`${Math.round(p.x*i)},${Math.round(p.y*i)},${Math.round(p.z*i)}`,!(d[0]===d[1]||d[1]===d[2]||d[2]===d[0]))for(let M=0;M<3;M++){let v=(M+1)%3,_=d[M],A=d[v],E=Gl[h[M]],P=Gl[h[v]],T=`${_}_${A}`,S=`${A}_${_}`;S in u&&u[S]?(iu.dot(u[S].normal)<=r&&(f.push(E.x,E.y,E.z),f.push(P.x,P.y,P.z)),u[S]=null):T in u||(u[T]={index0:c[M],index1:c[v],normal:iu.clone()})}}for(let m in u)if(u[m]){let{index0:x,index1:g}=u[m];Vl.fromBufferAttribute(a,x),Hl.fromBufferAttribute(a,g),f.push(Vl.x,Vl.y,Vl.z),f.push(Hl.x,Hl.y,Hl.z)}this.setAttribute("position",new Be(f,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},$t=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(i),t.push(r),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),i=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(i=Math.floor(a+(l-a)/2),c=n[i]-o,c<0)a=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===o)return i/(r-1);let h=n[i],u=n[i+1]-h,f=(o-h)/u;return(i+f)/(r-1)}getTangent(e,t){let i=e-1e-4,r=e+1e-4;i<0&&(i=0),r>1&&(r=1);let o=this.getPoint(i),a=this.getPoint(r),l=t||(o.isVector2?new Me:new F);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new F,i=[],r=[],o=[],a=new F,l=new qe;for(let f=0;f<=e;f++){let m=f/e;i[f]=this.getTangentAt(m,new F)}r[0]=new F,o[0]=new F;let c=Number.MAX_VALUE,h=Math.abs(i[0].x),d=Math.abs(i[0].y),u=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),u<=c&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),o[0].crossVectors(i[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(i[f-1],i[f]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(Xe(i[f-1].dot(i[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,m))}o[f].crossVectors(i[f],r[f])}if(t===!0){let f=Math.acos(Xe(r[0].dot(r[e]),-1,1));f/=e,i[0].dot(a.crossVectors(r[0],r[e]))>0&&(f=-f);for(let m=1;m<=e;m++)r[m].applyMatrix4(l.makeRotationAxis(i[m],f*m)),o[m].crossVectors(i[m],r[m])}return{tangents:i,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},ts=class extends $t{constructor(e=0,t=0,n=1,i=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new Me){let n=t,i=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(o?r=0:r=i),this.aClockwise===!0&&!o&&(r===i?r=-i:r=r-i);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=l-this.aX,f=c-this.aY;l=u*h-f*d+this.aX,c=u*d+f*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Eo=class extends ts{constructor(e,t,n,i,r,o){super(e,t,n,n,i,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function bd(){let s=0,e=0,t=0,n=0;function i(r,o,a,l){s=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){i(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,d){let u=(o-r)/c-(a-r)/(c+h)+(a-o)/h,f=(a-o)/h-(l-o)/(h+d)+(l-a)/d;u*=h,f*=h,i(o,a,u,f)},calc:function(r){let o=r*r,a=o*r;return s+e*r+t*o+n*a}}}var Wl=new F,su=new bd,ru=new bd,ou=new bd,Ao=class extends $t{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new F){let n=t,i=this.points,r=i.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=i[(a-1)%r]:(Wl.subVectors(i[0],i[1]).add(i[0]),c=Wl);let d=i[a%r],u=i[(a+1)%r];if(this.closed||a+2<r?h=i[(a+2)%r]:(Wl.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=Wl),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(d),f),x=Math.pow(d.distanceToSquared(u),f),g=Math.pow(u.distanceToSquared(h),f);x<1e-4&&(x=1),m<1e-4&&(m=x),g<1e-4&&(g=x),su.initNonuniformCatmullRom(c.x,d.x,u.x,h.x,m,x,g),ru.initNonuniformCatmullRom(c.y,d.y,u.y,h.y,m,x,g),ou.initNonuniformCatmullRom(c.z,d.z,u.z,h.z,m,x,g)}else this.curveType==="catmullrom"&&(su.initCatmullRom(c.x,d.x,u.x,h.x,this.tension),ru.initCatmullRom(c.y,d.y,u.y,h.y,this.tension),ou.initCatmullRom(c.z,d.z,u.z,h.z,this.tension));return n.set(su.calc(l),ru.calc(l),ou.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new F().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Df(s,e,t,n,i){let r=(n-e)*.5,o=(i-t)*.5,a=s*s,l=s*a;return(2*t-2*n+r+o)*l+(-3*t+3*n-2*r-o)*a+r*s+t}function k0(s,e){let t=1-s;return t*t*e}function V0(s,e){return 2*(1-s)*s*e}function H0(s,e){return s*s*e}function Qr(s,e,t,n){return k0(s,e)+V0(s,t)+H0(s,n)}function G0(s,e){let t=1-s;return t*t*t*e}function W0(s,e){let t=1-s;return 3*t*t*s*e}function X0(s,e){return 3*(1-s)*s*s*e}function q0(s,e){return s*s*s*e}function eo(s,e,t,n,i){return G0(s,e)+W0(s,t)+X0(s,n)+q0(s,i)}var sr=class extends $t{constructor(e=new Me,t=new Me,n=new Me,i=new Me){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new Me){let n=t,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(eo(e,i.x,r.x,o.x,a.x),eo(e,i.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},To=class extends $t{constructor(e=new F,t=new F,n=new F,i=new F){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new F){let n=t,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(eo(e,i.x,r.x,o.x,a.x),eo(e,i.y,r.y,o.y,a.y),eo(e,i.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},rr=class extends $t{constructor(e=new Me,t=new Me){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Me){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Me){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Co=class extends $t{constructor(e=new F,t=new F){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new F){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new F){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},or=class extends $t{constructor(e=new Me,t=new Me,n=new Me){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Me){let n=t,i=this.v0,r=this.v1,o=this.v2;return n.set(Qr(e,i.x,r.x,o.x),Qr(e,i.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ar=class extends $t{constructor(e=new F,t=new F,n=new F){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new F){let n=t,i=this.v0,r=this.v1,o=this.v2;return n.set(Qr(e,i.x,r.x,o.x),Qr(e,i.y,r.y,o.y),Qr(e,i.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},lr=class extends $t{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Me){let n=t,i=this.points,r=(i.length-1)*e,o=Math.floor(r),a=r-o,l=i[o===0?o:o-1],c=i[o],h=i[o>i.length-2?i.length-1:o+1],d=i[o>i.length-3?i.length-1:o+2];return n.set(Df(a,l.x,c.x,h.x,d.x),Df(a,l.y,c.y,h.y,d.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new Me().fromArray(i))}return this}},vc=Object.freeze({__proto__:null,ArcCurve:Eo,CatmullRomCurve3:Ao,CubicBezierCurve:sr,CubicBezierCurve3:To,EllipseCurve:ts,LineCurve:rr,LineCurve3:Co,QuadraticBezierCurve:or,QuadraticBezierCurve3:ar,SplineCurve:lr}),Ro=class extends $t{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new vc[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),i=this.getCurveLengths(),r=0;for(;r<i.length;){if(i[r]>=n){let o=i[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let i=0,r=this.curves;i<r.length;i++){let o=r[i],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(new vc[i.type]().fromJSON(i))}return this}},ns=class extends Ro{constructor(e){super(),this.type="Path",this.currentPoint=new Me,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new rr(this.currentPoint.clone(),new Me(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){let r=new or(this.currentPoint.clone(),new Me(e,t),new Me(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,r,o){let a=new sr(this.currentPoint.clone(),new Me(e,t),new Me(n,i),new Me(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new lr(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,i,r,o),this}absarc(e,t,n,i,r,o){return this.absellipse(e,t,n,n,i,r,o),this}ellipse(e,t,n,i,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,i,r,o,a,l),this}absellipse(e,t,n,i,r,o,a,l){let c=new ts(e,t,n,i,r,o,a,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Ln=class extends ns{constructor(e){super(e),this.uuid=rn(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(new ns().fromJSON(i))}return this}};function Y0(s,e,t=2){let n=e&&e.length,i=n?e[0]*t:s.length,r=qp(s,0,i,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=j0(s,e,r,t)),s.length>80*t){a=1/0,l=1/0;let h=-1/0,d=-1/0;for(let u=t;u<i;u+=t){let f=s[u],m=s[u+1];f<a&&(a=f),m<l&&(l=m),f>h&&(h=f),m>d&&(d=m)}c=Math.max(h-a,d-l),c=c!==0?32767/c:0}return Po(r,o,t,a,l,c,0),o}function qp(s,e,t,n,i){let r;if(i===cg(s,e,t,n)>0)for(let o=e;o<t;o+=n)r=Lf(o/n|0,s[o],s[o+1],r);else for(let o=t-n;o>=e;o-=n)r=Lf(o/n|0,s[o],s[o+1],r);return r&&cr(r,r.next)&&(Do(r),r=r.next),r}function is(s,e){if(!s)return s;e||(e=s);let t=s,n;do if(n=!1,!t.steiner&&(cr(t,t.next)||pt(t.prev,t,t.next)===0)){if(Do(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Po(s,e,t,n,i,r,o){if(!s)return;!o&&r&&ig(s,n,i,r);let a=s;for(;s.prev!==s.next;){let l=s.prev,c=s.next;if(r?J0(s,n,i,r):Z0(s)){e.push(l.i,s.i,c.i),Do(s),s=c.next,a=c.next;continue}if(s=c,s===a){o?o===1?(s=K0(is(s),e),Po(s,e,t,n,i,r,2)):o===2&&$0(s,e,t,n,i,r):Po(is(s),e,t,n,i,r,1);break}}}function Z0(s){let e=s.prev,t=s,n=s.next;if(pt(e,t,n)>=0)return!1;let i=e.x,r=t.x,o=n.x,a=e.y,l=t.y,c=n.y,h=Math.min(i,r,o),d=Math.min(a,l,c),u=Math.max(i,r,o),f=Math.max(a,l,c),m=n.next;for(;m!==e;){if(m.x>=h&&m.x<=u&&m.y>=d&&m.y<=f&&Kr(i,a,r,l,o,c,m.x,m.y)&&pt(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function J0(s,e,t,n){let i=s.prev,r=s,o=s.next;if(pt(i,r,o)>=0)return!1;let a=i.x,l=r.x,c=o.x,h=i.y,d=r.y,u=o.y,f=Math.min(a,l,c),m=Math.min(h,d,u),x=Math.max(a,l,c),g=Math.max(h,d,u),p=gu(f,m,e,t,n),M=gu(x,g,e,t,n),v=s.prevZ,_=s.nextZ;for(;v&&v.z>=p&&_&&_.z<=M;){if(v.x>=f&&v.x<=x&&v.y>=m&&v.y<=g&&v!==i&&v!==o&&Kr(a,h,l,d,c,u,v.x,v.y)&&pt(v.prev,v,v.next)>=0||(v=v.prevZ,_.x>=f&&_.x<=x&&_.y>=m&&_.y<=g&&_!==i&&_!==o&&Kr(a,h,l,d,c,u,_.x,_.y)&&pt(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;v&&v.z>=p;){if(v.x>=f&&v.x<=x&&v.y>=m&&v.y<=g&&v!==i&&v!==o&&Kr(a,h,l,d,c,u,v.x,v.y)&&pt(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;_&&_.z<=M;){if(_.x>=f&&_.x<=x&&_.y>=m&&_.y<=g&&_!==i&&_!==o&&Kr(a,h,l,d,c,u,_.x,_.y)&&pt(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function K0(s,e){let t=s;do{let n=t.prev,i=t.next.next;!cr(n,i)&&Zp(n,t,t.next,i)&&Io(n,i)&&Io(i,n)&&(e.push(n.i,t.i,i.i),Do(t),Do(t.next),t=s=i),t=t.next}while(t!==s);return is(t)}function $0(s,e,t,n,i,r){let o=s;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&og(o,a)){let l=Jp(o,a);o=is(o,o.next),l=is(l,l.next),Po(o,e,t,n,i,r,0),Po(l,e,t,n,i,r,0);return}a=a.next}o=o.next}while(o!==s)}function j0(s,e,t,n){let i=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*n,l=r<o-1?e[r+1]*n:s.length,c=qp(s,a,l,n,!1);c===c.next&&(c.steiner=!0),i.push(rg(c))}i.sort(Q0);for(let r=0;r<i.length;r++)t=eg(i[r],t);return t}function Q0(s,e){let t=s.x-e.x;if(t===0&&(t=s.y-e.y,t===0)){let n=(s.next.y-s.y)/(s.next.x-s.x),i=(e.next.y-e.y)/(e.next.x-e.x);t=n-i}return t}function eg(s,e){let t=tg(s,e);if(!t)return e;let n=Jp(t,s);return is(n,n.next),is(t,t.next)}function tg(s,e){let t=e,n=s.x,i=s.y,r=-1/0,o;if(cr(s,t))return t;do{if(cr(s,t.next))return t.next;if(i<=t.y&&i>=t.next.y&&t.next.y!==t.y){let d=t.x+(i-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=n&&d>r&&(r=d,o=t.x<t.next.x?t:t.next,d===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;t=o;do{if(n>=t.x&&t.x>=l&&n!==t.x&&Yp(i<c?n:r,i,l,c,i<c?r:n,i,t.x,t.y)){let d=Math.abs(i-t.y)/(n-t.x);Io(t,s)&&(d<h||d===h&&(t.x>o.x||t.x===o.x&&ng(o,t)))&&(o=t,h=d)}t=t.next}while(t!==a);return o}function ng(s,e){return pt(s.prev,s,e.prev)<0&&pt(e.next,s,s.next)<0}function ig(s,e,t,n){let i=s;do i.z===0&&(i.z=gu(i.x,i.y,e,t,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,sg(i)}function sg(s){let e,t=1;do{let n=s,i;s=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(i=n,n=n.nextZ,a--):(i=o,o=o.nextZ,l--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;n=o}r.nextZ=null,t*=2}while(e>1);return s}function gu(s,e,t,n,i){return s=(s-t)*i|0,e=(e-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,s|e<<1}function rg(s){let e=s,t=s;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==s);return t}function Yp(s,e,t,n,i,r,o,a){return(i-o)*(e-a)>=(s-o)*(r-a)&&(s-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(i-o)*(n-a)}function Kr(s,e,t,n,i,r,o,a){return!(s===o&&e===a)&&Yp(s,e,t,n,i,r,o,a)}function og(s,e){return s.next.i!==e.i&&s.prev.i!==e.i&&!ag(s,e)&&(Io(s,e)&&Io(e,s)&&lg(s,e)&&(pt(s.prev,s,e.prev)||pt(s,e.prev,e))||cr(s,e)&&pt(s.prev,s,s.next)>0&&pt(e.prev,e,e.next)>0)}function pt(s,e,t){return(e.y-s.y)*(t.x-e.x)-(e.x-s.x)*(t.y-e.y)}function cr(s,e){return s.x===e.x&&s.y===e.y}function Zp(s,e,t,n){let i=ql(pt(s,e,t)),r=ql(pt(s,e,n)),o=ql(pt(t,n,s)),a=ql(pt(t,n,e));return!!(i!==r&&o!==a||i===0&&Xl(s,t,e)||r===0&&Xl(s,n,e)||o===0&&Xl(t,s,n)||a===0&&Xl(t,e,n))}function Xl(s,e,t){return e.x<=Math.max(s.x,t.x)&&e.x>=Math.min(s.x,t.x)&&e.y<=Math.max(s.y,t.y)&&e.y>=Math.min(s.y,t.y)}function ql(s){return s>0?1:s<0?-1:0}function ag(s,e){let t=s;do{if(t.i!==s.i&&t.next.i!==s.i&&t.i!==e.i&&t.next.i!==e.i&&Zp(t,t.next,s,e))return!0;t=t.next}while(t!==s);return!1}function Io(s,e){return pt(s.prev,s,s.next)<0?pt(s,e,s.next)>=0&&pt(s,s.prev,e)>=0:pt(s,e,s.prev)<0||pt(s,s.next,e)<0}function lg(s,e){let t=s,n=!1,i=(s.x+e.x)/2,r=(s.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&i<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==s);return n}function Jp(s,e){let t=xu(s.i,s.x,s.y),n=xu(e.i,e.x,e.y),i=s.next,r=e.prev;return s.next=e,e.prev=s,t.next=i,i.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Lf(s,e,t,n){let i=xu(s,e,t);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function Do(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function xu(s,e,t){return{i:s,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function cg(s,e,t,n){let i=0;for(let r=e,o=t-n;r<t;r+=n)i+=(s[o]-s[r])*(s[r+1]+s[o+1]),o=r;return i}var vu=class{static triangulate(e,t,n=2){return Y0(e,t,n)}},pn=class s{static area(e){let t=e.length,n=0;for(let i=t-1,r=0;r<t;i=r++)n+=e[i].x*e[r].y-e[r].x*e[i].y;return n*.5}static isClockWise(e){return s.area(e)<0}static triangulateShape(e,t){let n=[],i=[],r=[];Uf(e),Nf(n,e);let o=e.length;t.forEach(Uf);for(let l=0;l<t.length;l++)i.push(o),o+=t[l].length,Nf(n,t[l]);let a=vu.triangulate(n,i);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Uf(s){let e=s.length;e>2&&s[e-1].equals(s[0])&&s.pop()}function Nf(s,e){for(let t=0;t<e.length;t++)s.push(e[t].x),s.push(e[t].y)}var Lo=class s extends Ke{constructor(e=new Ln([new Me(.5,.5),new Me(-.5,.5),new Me(-.5,-.5),new Me(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,i=[],r=[];for(let a=0,l=e.length;a<l;a++){let c=e[a];o(c)}this.setAttribute("position",new Be(i,3)),this.setAttribute("uv",new Be(r,2)),this.computeVertexNormals();function o(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,d=t.depth!==void 0?t.depth:1,u=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:f-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,M=t.UVGenerator!==void 0?t.UVGenerator:hg,v,_=!1,A,E,P,T;p&&(v=p.getSpacedPoints(h),_=!0,u=!1,A=p.computeFrenetFrames(h,!1),E=new F,P=new F,T=new F),u||(g=0,f=0,m=0,x=0);let S=a.extractPoints(c),b=S.shape,N=S.holes;if(!pn.isClockWise(b)){b=b.reverse();for(let D=0,U=N.length;D<U;D++){let O=N[D];pn.isClockWise(O)&&(N[D]=O.reverse())}}function W(D){let O=10000000000000001e-36,z=D[0];for(let se=1;se<=D.length;se++){let Y=se%D.length,re=D[Y],Ee=re.x-z.x,Fe=re.y-z.y,R=Ee*Ee+Fe*Fe,w=Math.max(Math.abs(re.x),Math.abs(re.y),Math.abs(z.x),Math.abs(z.y)),y=O*w*w;if(R<=y){D.splice(Y,1),se--;continue}z=re}}W(b),N.forEach(W);let j=N.length,te=b;for(let D=0;D<j;D++){let U=N[D];b=b.concat(U)}function ne(D,U,O){return U||console.error("THREE.ExtrudeGeometry: vec does not exist"),D.clone().addScaledVector(U,O)}let ae=b.length;function Q(D,U,O){let z,se,Y,re=D.x-U.x,Ee=D.y-U.y,Fe=O.x-D.x,R=O.y-D.y,w=re*re+Ee*Ee,y=re*R-Ee*Fe;if(Math.abs(y)>Number.EPSILON){let I=Math.sqrt(w),k=Math.sqrt(Fe*Fe+R*R),G=U.x-Ee/I,pe=U.y+re/I,he=O.x-R/k,Ae=O.y+Fe/k,me=((he-G)*R-(Ae-pe)*Fe)/(re*R-Ee*Fe);z=G+re*me-D.x,se=pe+Ee*me-D.y;let de=z*z+se*se;if(de<=2)return new Me(z,se);Y=Math.sqrt(de/2)}else{let I=!1;re>Number.EPSILON?Fe>Number.EPSILON&&(I=!0):re<-Number.EPSILON?Fe<-Number.EPSILON&&(I=!0):Math.sign(Ee)===Math.sign(R)&&(I=!0),I?(z=-Ee,se=re,Y=Math.sqrt(w)):(z=re,se=Ee,Y=Math.sqrt(w/2))}return new Me(z/Y,se/Y)}let ee=[];for(let D=0,U=te.length,O=U-1,z=D+1;D<U;D++,O++,z++)O===U&&(O=0),z===U&&(z=0),ee[D]=Q(te[D],te[O],te[z]);let X=[],Z,fe=ee.concat();for(let D=0,U=j;D<U;D++){let O=N[D];Z=[];for(let z=0,se=O.length,Y=se-1,re=z+1;z<se;z++,Y++,re++)Y===se&&(Y=0),re===se&&(re=0),Z[z]=Q(O[z],O[Y],O[re]);X.push(Z),fe=fe.concat(Z)}let ue;if(g===0)ue=pn.triangulateShape(te,N);else{let D=[],U=[];for(let O=0;O<g;O++){let z=O/g,se=f*Math.cos(z*Math.PI/2),Y=m*Math.sin(z*Math.PI/2)+x;for(let re=0,Ee=te.length;re<Ee;re++){let Fe=ne(te[re],ee[re],Y);ie(Fe.x,Fe.y,-se),z===0&&D.push(Fe)}for(let re=0,Ee=j;re<Ee;re++){let Fe=N[re];Z=X[re];let R=[];for(let w=0,y=Fe.length;w<y;w++){let I=ne(Fe[w],Z[w],Y);ie(I.x,I.y,-se),z===0&&R.push(I)}z===0&&U.push(R)}}ue=pn.triangulateShape(D,U)}let Se=ue.length,ge=m+x;for(let D=0;D<ae;D++){let U=u?ne(b[D],fe[D],ge):b[D];_?(P.copy(A.normals[0]).multiplyScalar(U.x),E.copy(A.binormals[0]).multiplyScalar(U.y),T.copy(v[0]).add(P).add(E),ie(T.x,T.y,T.z)):ie(U.x,U.y,0)}for(let D=1;D<=h;D++)for(let U=0;U<ae;U++){let O=u?ne(b[U],fe[U],ge):b[U];_?(P.copy(A.normals[D]).multiplyScalar(O.x),E.copy(A.binormals[D]).multiplyScalar(O.y),T.copy(v[D]).add(P).add(E),ie(T.x,T.y,T.z)):ie(O.x,O.y,d/h*D)}for(let D=g-1;D>=0;D--){let U=D/g,O=f*Math.cos(U*Math.PI/2),z=m*Math.sin(U*Math.PI/2)+x;for(let se=0,Y=te.length;se<Y;se++){let re=ne(te[se],ee[se],z);ie(re.x,re.y,d+O)}for(let se=0,Y=N.length;se<Y;se++){let re=N[se];Z=X[se];for(let Ee=0,Fe=re.length;Ee<Fe;Ee++){let R=ne(re[Ee],Z[Ee],z);_?ie(R.x,R.y+v[h-1].y,v[h-1].x+O):ie(R.x,R.y,d+O)}}}J(),H();function J(){let D=i.length/3;if(u){let U=0,O=ae*U;for(let z=0;z<Se;z++){let se=ue[z];ce(se[2]+O,se[1]+O,se[0]+O)}U=h+g*2,O=ae*U;for(let z=0;z<Se;z++){let se=ue[z];ce(se[0]+O,se[1]+O,se[2]+O)}}else{for(let U=0;U<Se;U++){let O=ue[U];ce(O[2],O[1],O[0])}for(let U=0;U<Se;U++){let O=ue[U];ce(O[0]+ae*h,O[1]+ae*h,O[2]+ae*h)}}n.addGroup(D,i.length/3-D,0)}function H(){let D=i.length/3,U=0;q(te,U),U+=te.length;for(let O=0,z=N.length;O<z;O++){let se=N[O];q(se,U),U+=se.length}n.addGroup(D,i.length/3-D,1)}function q(D,U){let O=D.length;for(;--O>=0;){let z=O,se=O-1;se<0&&(se=D.length-1);for(let Y=0,re=h+g*2;Y<re;Y++){let Ee=ae*Y,Fe=ae*(Y+1),R=U+z+Ee,w=U+se+Ee,y=U+se+Fe,I=U+z+Fe;Re(R,w,y,I)}}}function ie(D,U,O){l.push(D),l.push(U),l.push(O)}function ce(D,U,O){Pe(D),Pe(U),Pe(O);let z=i.length/3,se=M.generateTopUV(n,i,z-3,z-2,z-1);L(se[0]),L(se[1]),L(se[2])}function Re(D,U,O,z){Pe(D),Pe(U),Pe(z),Pe(U),Pe(O),Pe(z);let se=i.length/3,Y=M.generateSideWallUV(n,i,se-6,se-3,se-2,se-1);L(Y[0]),L(Y[1]),L(Y[3]),L(Y[1]),L(Y[2]),L(Y[3])}function Pe(D){i.push(l[D*3+0]),i.push(l[D*3+1]),i.push(l[D*3+2])}function L(D){r.push(D.x),r.push(D.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return ug(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let i=e.options.extrudePath;return i!==void 0&&(e.options.extrudePath=new vc[i.type]().fromJSON(i)),new s(n,e.options)}},hg={generateTopUV:function(s,e,t,n,i){let r=e[t*3],o=e[t*3+1],a=e[n*3],l=e[n*3+1],c=e[i*3],h=e[i*3+1];return[new Me(r,o),new Me(a,l),new Me(c,h)]},generateSideWallUV:function(s,e,t,n,i,r){let o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],d=e[n*3+2],u=e[i*3],f=e[i*3+1],m=e[i*3+2],x=e[r*3],g=e[r*3+1],p=e[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new Me(o,1-l),new Me(c,1-d),new Me(u,1-m),new Me(x,1-p)]:[new Me(a,1-l),new Me(h,1-d),new Me(f,1-m),new Me(g,1-p)]}};function ug(s,e,t){if(t.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){let r=s[n];t.shapes.push(r.uuid)}else t.shapes.push(s.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Uo=class s extends ii{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}},No=class s extends Ke{constructor(e=[new Me(0,-.5),new Me(.5,0),new Me(0,.5)],t=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:i},t=Math.floor(t),i=Xe(i,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/t,d=new F,u=new Me,f=new F,m=new F,x=new F,g=0,p=0;for(let M=0;M<=e.length-1;M++)switch(M){case 0:g=e[M+1].x-e[M].x,p=e[M+1].y-e[M].y,f.x=p*1,f.y=-g,f.z=p*0,x.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case e.length-1:l.push(x.x,x.y,x.z);break;default:g=e[M+1].x-e[M].x,p=e[M+1].y-e[M].y,f.x=p*1,f.y=-g,f.z=p*0,m.copy(f),f.x+=x.x,f.y+=x.y,f.z+=x.z,f.normalize(),l.push(f.x,f.y,f.z),x.copy(m)}for(let M=0;M<=t;M++){let v=n+M*h*i,_=Math.sin(v),A=Math.cos(v);for(let E=0;E<=e.length-1;E++){d.x=e[E].x*_,d.y=e[E].y,d.z=e[E].x*A,o.push(d.x,d.y,d.z),u.x=M/t,u.y=E/(e.length-1),a.push(u.x,u.y);let P=l[3*E+0]*_,T=l[3*E+1],S=l[3*E+0]*A;c.push(P,T,S)}}for(let M=0;M<t;M++)for(let v=0;v<e.length-1;v++){let _=v+M*e.length,A=_,E=_+e.length,P=_+e.length+1,T=_+1;r.push(A,E,T),r.push(P,T,E)}this.setIndex(r),this.setAttribute("position",new Be(o,3)),this.setAttribute("uv",new Be(a,2)),this.setAttribute("normal",new Be(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.points,e.segments,e.phiStart,e.phiLength)}},hr=class s extends ii{constructor(e=1,t=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}},ss=class s extends Ke{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(i),c=a+1,h=l+1,d=e/a,u=t/l,f=[],m=[],x=[],g=[];for(let p=0;p<h;p++){let M=p*u-o;for(let v=0;v<c;v++){let _=v*d-r;m.push(_,-M,0),x.push(0,0,1),g.push(v/a),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let M=0;M<a;M++){let v=M+c*p,_=M+c*(p+1),A=M+1+c*(p+1),E=M+1+c*p;f.push(v,_,E),f.push(_,A,E)}this.setIndex(f),this.setAttribute("position",new Be(m,3)),this.setAttribute("normal",new Be(x,3)),this.setAttribute("uv",new Be(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.widthSegments,e.heightSegments)}},Fo=class s extends Ke{constructor(e=.5,t=1,n=32,i=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:o},n=Math.max(3,n),i=Math.max(1,i);let a=[],l=[],c=[],h=[],d=e,u=(t-e)/i,f=new F,m=new Me;for(let x=0;x<=i;x++){for(let g=0;g<=n;g++){let p=r+g/n*o;f.x=d*Math.cos(p),f.y=d*Math.sin(p),l.push(f.x,f.y,f.z),c.push(0,0,1),m.x=(f.x/t+1)/2,m.y=(f.y/t+1)/2,h.push(m.x,m.y)}d+=u}for(let x=0;x<i;x++){let g=x*(n+1);for(let p=0;p<n;p++){let M=p+g,v=M,_=M+n+1,A=M+n+2,E=M+1;a.push(v,_,E),a.push(_,A,E)}}this.setIndex(a),this.setAttribute("position",new Be(l,3)),this.setAttribute("normal",new Be(c,3)),this.setAttribute("uv",new Be(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},Oo=class s extends Ke{constructor(e=new Ln([new Me(0,.5),new Me(-.5,-.5),new Me(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],i=[],r=[],o=[],a=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new Be(i,3)),this.setAttribute("normal",new Be(r,3)),this.setAttribute("uv",new Be(o,2));function c(h){let d=i.length/3,u=h.extractPoints(t),f=u.shape,m=u.holes;pn.isClockWise(f)===!1&&(f=f.reverse());for(let g=0,p=m.length;g<p;g++){let M=m[g];pn.isClockWise(M)===!0&&(m[g]=M.reverse())}let x=pn.triangulateShape(f,m);for(let g=0,p=m.length;g<p;g++){let M=m[g];f=f.concat(M)}for(let g=0,p=f.length;g<p;g++){let M=f[g];i.push(M.x,M.y,0),r.push(0,0,1),o.push(M.x,M.y)}for(let g=0,p=x.length;g<p;g++){let M=x[g],v=M[0]+d,_=M[1]+d,A=M[2]+d;n.push(v,_,A),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return dg(t,e)}static fromJSON(e,t){let n=[];for(let i=0,r=e.shapes.length;i<r;i++){let o=t[e.shapes[i]];n.push(o)}return new s(n,e.curveSegments)}};function dg(s,e){if(e.shapes=[],Array.isArray(s))for(let t=0,n=s.length;t<n;t++){let i=s[t];e.shapes.push(i.uuid)}else e.shapes.push(s.uuid);return e}var ur=class s extends Ke{constructor(e=1,t=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],d=new F,u=new F,f=[],m=[],x=[],g=[];for(let p=0;p<=n;p++){let M=[],v=p/n,_=0;p===0&&o===0?_=.5/t:p===n&&l===Math.PI&&(_=-.5/t);for(let A=0;A<=t;A++){let E=A/t;d.x=-e*Math.cos(i+E*r)*Math.sin(o+v*a),d.y=e*Math.cos(o+v*a),d.z=e*Math.sin(i+E*r)*Math.sin(o+v*a),m.push(d.x,d.y,d.z),u.copy(d).normalize(),x.push(u.x,u.y,u.z),g.push(E+_,1-v),M.push(c++)}h.push(M)}for(let p=0;p<n;p++)for(let M=0;M<t;M++){let v=h[p][M+1],_=h[p][M],A=h[p+1][M],E=h[p+1][M+1];(p!==0||o>0)&&f.push(v,_,E),(p!==n-1||l<Math.PI)&&f.push(_,A,E)}this.setIndex(f),this.setAttribute("position",new Be(m,3)),this.setAttribute("normal",new Be(x,3)),this.setAttribute("uv",new Be(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},Bo=class s extends ii{constructor(e=1,t=0){let n=[1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],i=[2,1,0,0,3,2,1,3,0,2,3,1];super(n,i,e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}},zo=class s extends Ke{constructor(e=1,t=.4,n=12,i=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:r},n=Math.floor(n),i=Math.floor(i);let o=[],a=[],l=[],c=[],h=new F,d=new F,u=new F;for(let f=0;f<=n;f++)for(let m=0;m<=i;m++){let x=m/i*r,g=f/n*Math.PI*2;d.x=(e+t*Math.cos(g))*Math.cos(x),d.y=(e+t*Math.cos(g))*Math.sin(x),d.z=t*Math.sin(g),a.push(d.x,d.y,d.z),h.x=e*Math.cos(x),h.y=e*Math.sin(x),u.subVectors(d,h).normalize(),l.push(u.x,u.y,u.z),c.push(m/i),c.push(f/n)}for(let f=1;f<=n;f++)for(let m=1;m<=i;m++){let x=(i+1)*f+m-1,g=(i+1)*(f-1)+m-1,p=(i+1)*(f-1)+m,M=(i+1)*f+m;o.push(x,g,M),o.push(g,p,M)}this.setIndex(o),this.setAttribute("position",new Be(a,3)),this.setAttribute("normal",new Be(l,3)),this.setAttribute("uv",new Be(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}},ko=class s extends Ke{constructor(e=1,t=.4,n=64,i=8,r=2,o=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:e,tube:t,tubularSegments:n,radialSegments:i,p:r,q:o},n=Math.floor(n),i=Math.floor(i);let a=[],l=[],c=[],h=[],d=new F,u=new F,f=new F,m=new F,x=new F,g=new F,p=new F;for(let v=0;v<=n;++v){let _=v/n*r*Math.PI*2;M(_,r,o,e,f),M(_+.01,r,o,e,m),g.subVectors(m,f),p.addVectors(m,f),x.crossVectors(g,p),p.crossVectors(x,g),x.normalize(),p.normalize();for(let A=0;A<=i;++A){let E=A/i*Math.PI*2,P=-t*Math.cos(E),T=t*Math.sin(E);d.x=f.x+(P*p.x+T*x.x),d.y=f.y+(P*p.y+T*x.y),d.z=f.z+(P*p.z+T*x.z),l.push(d.x,d.y,d.z),u.subVectors(d,f).normalize(),c.push(u.x,u.y,u.z),h.push(v/n),h.push(A/i)}}for(let v=1;v<=n;v++)for(let _=1;_<=i;_++){let A=(i+1)*(v-1)+(_-1),E=(i+1)*v+(_-1),P=(i+1)*v+_,T=(i+1)*(v-1)+_;a.push(A,E,T),a.push(E,P,T)}this.setIndex(a),this.setAttribute("position",new Be(l,3)),this.setAttribute("normal",new Be(c,3)),this.setAttribute("uv",new Be(h,2));function M(v,_,A,E,P){let T=Math.cos(v),S=Math.sin(v),b=A/_*v,N=Math.cos(b);P.x=E*(2+N)*.5*T,P.y=E*(2+N)*S*.5,P.z=E*Math.sin(b)*.5}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.tube,e.tubularSegments,e.radialSegments,e.p,e.q)}},Vo=class s extends Ke{constructor(e=new ar(new F(-1,-1,0),new F(-1,1,0),new F(1,1,0)),t=64,n=1,i=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:i,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new F,l=new F,c=new Me,h=new F,d=[],u=[],f=[],m=[];x(),this.setIndex(m),this.setAttribute("position",new Be(d,3)),this.setAttribute("normal",new Be(u,3)),this.setAttribute("uv",new Be(f,2));function x(){for(let v=0;v<t;v++)g(v);g(r===!1?t:0),M(),p()}function g(v){h=e.getPointAt(v/t,h);let _=o.normals[v],A=o.binormals[v];for(let E=0;E<=i;E++){let P=E/i*Math.PI*2,T=Math.sin(P),S=-Math.cos(P);l.x=S*_.x+T*A.x,l.y=S*_.y+T*A.y,l.z=S*_.z+T*A.z,l.normalize(),u.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,d.push(a.x,a.y,a.z)}}function p(){for(let v=1;v<=t;v++)for(let _=1;_<=i;_++){let A=(i+1)*(v-1)+(_-1),E=(i+1)*v+(_-1),P=(i+1)*v+_,T=(i+1)*(v-1)+_;m.push(A,E,T),m.push(E,P,T)}}function M(){for(let v=0;v<=t;v++)for(let _=0;_<=i;_++)c.x=v/t,c.y=_/i,f.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new s(new vc[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}},Ho=class extends Ke{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){let t=[],n=new Set,i=new F,r=new F;if(e.index!==null){let o=e.attributes.position,a=e.index,l=e.groups;l.length===0&&(l=[{start:0,count:a.count,materialIndex:0}]);for(let c=0,h=l.length;c<h;++c){let d=l[c],u=d.start,f=d.count;for(let m=u,x=u+f;m<x;m+=3)for(let g=0;g<3;g++){let p=a.getX(m+g),M=a.getX(m+(g+1)%3);i.fromBufferAttribute(o,p),r.fromBufferAttribute(o,M),Ff(i,r,n)===!0&&(t.push(i.x,i.y,i.z),t.push(r.x,r.y,r.z))}}}else{let o=e.attributes.position;for(let a=0,l=o.count/3;a<l;a++)for(let c=0;c<3;c++){let h=3*a+c,d=3*a+(c+1)%3;i.fromBufferAttribute(o,h),r.fromBufferAttribute(o,d),Ff(i,r,n)===!0&&(t.push(i.x,i.y,i.z),t.push(r.x,r.y,r.z))}}this.setAttribute("position",new Be(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};function Ff(s,e,t){let n=`${s.x},${s.y},${s.z}-${e.x},${e.y},${e.z}`,i=`${e.x},${e.y},${e.z}-${s.x},${s.y},${s.z}`;return t.has(n)===!0||t.has(i)===!0?!1:(t.add(n),t.add(i),!0)}var Of=Object.freeze({__proto__:null,BoxGeometry:Mi,CapsuleGeometry:Mo,CircleGeometry:bo,ConeGeometry:ir,CylinderGeometry:nr,DodecahedronGeometry:So,EdgesGeometry:wo,ExtrudeGeometry:Lo,IcosahedronGeometry:Uo,LatheGeometry:No,OctahedronGeometry:hr,PlaneGeometry:ss,PolyhedronGeometry:ii,RingGeometry:Fo,ShapeGeometry:Oo,SphereGeometry:ur,TetrahedronGeometry:Bo,TorusGeometry:zo,TorusKnotGeometry:ko,TubeGeometry:Vo,WireframeGeometry:Ho}),Go=class extends Et{constructor(e){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new Ne(0),this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.fog=e.fog,this}},Wo=class extends Kt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},dr=class extends Et{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ne(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ne(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ri,this.normalScale=new Me(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Jt,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Xo=class extends dr{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Me(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Xe(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ne(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ne(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ne(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},qo=class extends Et{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Ne(16777215),this.specular=new Ne(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ne(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ri,this.normalScale=new Me(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Jt,this.combine=yr,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Yo=class extends Et{constructor(e){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new Ne(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ne(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ri,this.normalScale=new Me(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.gradientMap=e.gradientMap,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Zo=class extends Et{constructor(e){super(),this.isMeshNormalMaterial=!0,this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ri,this.normalScale=new Me(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(e)}copy(e){return super.copy(e),this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.flatShading=e.flatShading,this}},Jo=class extends Et{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ne(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ne(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ri,this.normalScale=new Me(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Jt,this.combine=yr,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},fr=class extends Et{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=ad,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},pr=class extends Et{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},Ko=class extends Et{constructor(e){super(),this.isMeshMatcapMaterial=!0,this.defines={MATCAP:""},this.type="MeshMatcapMaterial",this.color=new Ne(16777215),this.matcap=null,this.map=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ri,this.normalScale=new Me(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={MATCAP:""},this.color.copy(e.color),this.matcap=e.matcap,this.map=e.map,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.flatShading=e.flatShading,this.fog=e.fog,this}},$o=class extends Pt{constructor(e){super(),this.isLineDashedMaterial=!0,this.type="LineDashedMaterial",this.scale=1,this.dashSize=3,this.gapSize=1,this.setValues(e)}copy(e){return super.copy(e),this.scale=e.scale,this.dashSize=e.dashSize,this.gapSize=e.gapSize,this}};function Wi(s,e){return!s||s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function Kp(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function $p(s){function e(i,r){return s[i]-s[r]}let t=s.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function _u(s,e,t){let n=s.length,i=new s.constructor(n);for(let r=0,o=0;o!==n;++r){let a=t[r]*e;for(let l=0;l!==e;++l)i[o++]=s[a+l]}return i}function Sd(s,e,t,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push(...o)),r=s[i++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=s[i++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=s[i++];while(r!==void 0)}function fg(s,e,t,n,i=30){let r=s.clone();r.name=e;let o=[];for(let l=0;l<r.tracks.length;++l){let c=r.tracks[l],h=c.getValueSize(),d=[],u=[];for(let f=0;f<c.times.length;++f){let m=c.times[f]*i;if(!(m<t||m>=n)){d.push(c.times[f]);for(let x=0;x<h;++x)u.push(c.values[f*h+x])}}d.length!==0&&(c.times=Wi(d,c.times.constructor),c.values=Wi(u,c.values.constructor),o.push(c))}r.tracks=o;let a=1/0;for(let l=0;l<r.tracks.length;++l)a>r.tracks[l].times[0]&&(a=r.tracks[l].times[0]);for(let l=0;l<r.tracks.length;++l)r.tracks[l].shift(-1*a);return r.resetDuration(),r}function pg(s,e=0,t=s,n=30){n<=0&&(n=30);let i=t.tracks.length,r=e/n;for(let o=0;o<i;++o){let a=t.tracks[o],l=a.ValueTypeName;if(l==="bool"||l==="string")continue;let c=s.tracks.find(function(p){return p.name===a.name&&p.ValueTypeName===l});if(c===void 0)continue;let h=0,d=a.getValueSize();a.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline&&(h=d/3);let u=0,f=c.getValueSize();c.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline&&(u=f/3);let m=a.times.length-1,x;if(r<=a.times[0]){let p=h,M=d-h;x=a.values.slice(p,M)}else if(r>=a.times[m]){let p=m*d+h,M=p+d-h;x=a.values.slice(p,M)}else{let p=a.createInterpolant(),M=h,v=d-h;p.evaluate(r),x=p.resultBuffer.slice(M,v)}l==="quaternion"&&new It().fromArray(x).normalize().conjugate().toArray(x);let g=c.times.length;for(let p=0;p<g;++p){let M=p*f+u;if(l==="quaternion")It.multiplyQuaternionsFlat(c.values,M,x,0,c.values,M);else{let v=f-u*2;for(let _=0;_<v;++_)c.values[M+_]-=x[_]}}}return s.blendMode=yh,s}var _c=class{static convertArray(e,t){return Wi(e,t)}static isTypedArray(e){return Kp(e)}static getKeyframeOrder(e){return $p(e)}static sortedArray(e,t,n){return _u(e,t,n)}static flattenJSON(e,t,n,i){Sd(e,t,n,i)}static subclip(e,t,n,i,r=30){return fg(e,t,n,i,r)}static makeClipAdditive(e,t=0,n=e,i=30){return pg(e,t,n,i)}},wi=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],r=t[n-1];e:{t:{let o;n:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=t[++n],e<i)break t}o=t.length;break n}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=t[--n-1],e>=r)break t}o=n,n=0;break n}break e}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let o=0;o!==i;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},jo=class extends wi{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:mi,endingEnd:mi}}intervalChanged_(e,t,n){let i=this.parameterPositions,r=e-2,o=e+1,a=i[r],l=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case gi:r=e,a=2*t-n;break;case Gs:r=i.length-2,a=t+i[r]-i[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case gi:o=e,l=2*n-t;break;case Gs:o=1,l=n+i[1]-i[0];break;default:o=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,m=(n-t)/(i-t),x=m*m,g=x*m,p=-u*g+2*u*x-u*m,M=(1+u)*g+(-1.5-2*u)*x+(-.5+u)*m+1,v=(-1-f)*g+(1.5+f)*x+.5*m,_=f*g-f*x;for(let A=0;A!==a;++A)r[A]=p*o[h+A]+M*o[c+A]+v*o[l+A]+_*o[d+A];return r}},mr=class extends wi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(n-t)/(i-t),d=1-h;for(let u=0;u!==a;++u)r[u]=o[c+u]*d+o[l+u]*h;return r}},Qo=class extends wi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},Wt=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Wi(t,this.TimeBufferType),this.values=Wi(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Wi(e.times,Array),values:Wi(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Qo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new mr(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new jo(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Hs:t=this.InterpolantFactoryMethodDiscrete;break;case io:t=this.InterpolantFactoryMethodLinear;break;case $r:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Hs;case this.InterpolantFactoryMethodLinear:return io;case this.InterpolantFactoryMethodSmooth:return $r}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){let n=this.times,i=n.length,r=0,o=i-1;for(;r!==i&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(i!==void 0&&Kp(i))for(let a=0,l=i.length;a!==l;++a){let c=i[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===$r,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(i)l=!0;else{let d=a*n,u=d-n,f=d+n;for(let m=0;m!==n;++m){let x=t[d+m];if(x!==t[u+m]||x!==t[f+m]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let d=a*n,u=o*n;for(let f=0;f!==n;++f)t[u+f]=t[d+f]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}};Wt.prototype.ValueTypeName="";Wt.prototype.TimeBufferType=Float32Array;Wt.prototype.ValueBufferType=Float32Array;Wt.prototype.DefaultInterpolation=io;var Nn=class extends Wt{constructor(e,t,n){super(e,t,n)}};Nn.prototype.ValueTypeName="bool";Nn.prototype.ValueBufferType=Array;Nn.prototype.DefaultInterpolation=Hs;Nn.prototype.InterpolantFactoryMethodLinear=void 0;Nn.prototype.InterpolantFactoryMethodSmooth=void 0;var gr=class extends Wt{constructor(e,t,n,i){super(e,t,n,i)}};gr.prototype.ValueTypeName="color";var Ei=class extends Wt{constructor(e,t,n,i){super(e,t,n,i)}};Ei.prototype.ValueTypeName="number";var ea=class extends wi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(i-t),c=e*a;for(let h=c+a;c!==h;c+=4)It.slerpFlat(r,0,o,c-a,o,c,l);return r}},Ai=class extends Wt{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new ea(this.times,this.values,this.getValueSize(),e)}};Ai.prototype.ValueTypeName="quaternion";Ai.prototype.InterpolantFactoryMethodSmooth=void 0;var Fn=class extends Wt{constructor(e,t,n){super(e,t,n)}};Fn.prototype.ValueTypeName="string";Fn.prototype.ValueBufferType=Array;Fn.prototype.DefaultInterpolation=Hs;Fn.prototype.InterpolantFactoryMethodLinear=void 0;Fn.prototype.InterpolantFactoryMethodSmooth=void 0;var Ti=class extends Wt{constructor(e,t,n,i){super(e,t,n,i)}};Ti.prototype.ValueTypeName="vector";var Ci=class{constructor(e="",t=-1,n=[],i=ol){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=rn(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,i=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(gg(n[o]).scale(i));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,o=n.length;r!==o;++r)t.push(Wt.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(e,t,n,i){let r=t.length,o=[];for(let a=0;a<r;a++){let l=[],c=[];l.push((a+r-1)%r,a,(a+1)%r),c.push(0,1,0);let h=$p(l);l=_u(l,1,h),c=_u(c,1,h),!i&&l[0]===0&&(l.push(r),c.push(c[0])),o.push(new Ei(".morphTargetInfluences["+t[a].name+"]",l,c).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let i={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,l=e.length;a<l;a++){let c=e[a],h=c.name.match(r);if(h&&h.length>1){let d=h[1],u=i[d];u||(i[d]=u=[]),u.push(c)}}let o=[];for(let a in i)o.push(this.CreateFromMorphTargetSequence(a,i[a],t,n));return o}static parseAnimation(e,t){if(console.warn("THREE.AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(d,u,f,m,x){if(f.length!==0){let g=[],p=[];Sd(f,g,p,m),g.length!==0&&x.push(new d(u,g,p))}},i=[],r=e.name||"default",o=e.fps||30,a=e.blendMode,l=e.length||-1,c=e.hierarchy||[];for(let d=0;d<c.length;d++){let u=c[d].keys;if(!(!u||u.length===0))if(u[0].morphTargets){let f={},m;for(m=0;m<u.length;m++)if(u[m].morphTargets)for(let x=0;x<u[m].morphTargets.length;x++)f[u[m].morphTargets[x]]=-1;for(let x in f){let g=[],p=[];for(let M=0;M!==u[m].morphTargets.length;++M){let v=u[m];g.push(v.time),p.push(v.morphTarget===x?1:0)}i.push(new Ei(".morphTargetInfluence["+x+"]",g,p))}l=f.length*o}else{let f=".bones["+t[d].name+"]";n(Ti,f+".position",u,"pos",i),n(Ai,f+".quaternion",u,"rot",i),n(Ti,f+".scale",u,"scl",i)}}return i.length===0?null:new this(r,l,i,a)}resetDuration(){let e=this.tracks,t=0;for(let n=0,i=e.length;n!==i;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function mg(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Ei;case"vector":case"vector2":case"vector3":case"vector4":return Ti;case"color":return gr;case"quaternion":return Ai;case"bool":case"boolean":return Nn;case"string":return Fn}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function gg(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=mg(s.type);if(s.times===void 0){let t=[],n=[];Sd(s.keys,t,n,"value"),s.times=t,s.values=n}return e.parse!==void 0?e.parse(s):new e(s.name,s.times,s.values,s.interpolation)}var Sn={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(this.files[s]=e)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}},xr=class{constructor(e,t,n){let i=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&i.onStart!==void 0&&i.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let f=c[d],m=c[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},wd=new xr,Dt=class{constructor(e){this.manager=e!==void 0?e:wd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Dt.DEFAULT_MATERIAL_NAME="__DEFAULT";var Zn={},yu=class extends Error{constructor(e,t){super(e),this.response=t}},mn=class extends Dt{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=Sn.get(`file:${e}`);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(Zn[e]!==void 0){Zn[e].push({onLoad:t,onProgress:n,onError:i});return}Zn[e]=[],Zn[e].push({onLoad:t,onProgress:n,onError:i});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=Zn[e],d=c.body.getReader(),u=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),f=u?parseInt(u):0,m=f!==0,x=0,g=new ReadableStream({start(p){M();function M(){d.read().then(({done:v,value:_})=>{if(v)p.close();else{x+=_.byteLength;let A=new ProgressEvent("progress",{lengthComputable:m,loaded:x,total:f});for(let E=0,P=h.length;E<P;E++){let T=h[E];T.onProgress&&T.onProgress(A)}p.enqueue(_),M()}},v=>{p.error(v)})}}});return new Response(g)}else throw new yu(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return c.json();default:if(a==="")return c.text();{let d=/charset="?([^;"\s]*)"?/i.exec(a),u=d&&d[1]?d[1].toLowerCase():void 0,f=new TextDecoder(u);return c.arrayBuffer().then(m=>f.decode(m))}}}).then(c=>{Sn.add(`file:${e}`,c);let h=Zn[e];delete Zn[e];for(let d=0,u=h.length;d<u;d++){let f=h[d];f.onLoad&&f.onLoad(c)}}).catch(c=>{let h=Zn[e];if(h===void 0)throw this.manager.itemError(e),c;delete Zn[e];for(let d=0,u=h.length;d<u;d++){let f=h[d];f.onError&&f.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},yc=class extends Dt{constructor(e){super(e)}load(e,t,n,i){let r=this,o=new mn(this.manager);o.setPath(this.path),o.setRequestHeader(this.requestHeader),o.setWithCredentials(this.withCredentials),o.load(e,function(a){try{t(r.parse(JSON.parse(a)))}catch(l){i?i(l):console.error(l),r.manager.itemError(e)}},n,i)}parse(e){let t=[];for(let n=0;n<e.length;n++){let i=Ci.parse(e[n]);t.push(i)}return t}},Mc=class extends Dt{constructor(e){super(e)}load(e,t,n,i){let r=this,o=[],a=new es,l=new mn(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(r.withCredentials);let c=0;function h(d){l.load(e[d],function(u){let f=r.parse(u,!0);o[d]={width:f.width,height:f.height,format:f.format,mipmaps:f.mipmaps},c+=1,c===6&&(f.mipmapCount===1&&(a.minFilter=_t),a.image=o,a.format=f.format,a.needsUpdate=!0,t&&t(a))},n,i)}if(Array.isArray(e))for(let d=0,u=e.length;d<u;++d)h(d);else l.load(e,function(d){let u=r.parse(d,!0);if(u.isCubemap){let f=u.mipmaps.length/u.mipmapCount;for(let m=0;m<f;m++){o[m]={mipmaps:[]};for(let x=0;x<u.mipmapCount;x++)o[m].mipmaps.push(u.mipmaps[m*u.mipmapCount+x]),o[m].format=u.format,o[m].width=u.width,o[m].height=u.height}a.image=o}else a.image.width=u.width,a.image.height=u.height,a.mipmaps=u.mipmaps;u.mipmapCount===1&&(a.minFilter=_t),a.format=u.format,a.needsUpdate=!0,t&&t(a)},n,i);return a}},Fs=new WeakMap,Ri=class extends Dt{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Sn.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let d=Fs.get(o);d===void 0&&(d=[],Fs.set(o,d)),d.push({onLoad:t,onError:i})}return o}let a=qs("img");function l(){h(),t&&t(this);let d=Fs.get(this)||[];for(let u=0;u<d.length;u++){let f=d[u];f.onLoad&&f.onLoad(this)}Fs.delete(this),r.manager.itemEnd(e)}function c(d){h(),i&&i(d),Sn.remove(`image:${e}`);let u=Fs.get(this)||[];for(let f=0;f<u.length;f++){let m=u[f];m.onError&&m.onError(d)}Fs.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Sn.add(`image:${e}`,a),r.manager.itemStart(e),a.src=e,a}},bc=class extends Dt{constructor(e){super(e)}load(e,t,n,i){let r=new bi;r.colorSpace=Vt;let o=new Ri(this.manager);o.setCrossOrigin(this.crossOrigin),o.setPath(this.path);let a=0;function l(c){o.load(e[c],function(h){r.images[c]=h,a++,a===6&&(r.needsUpdate=!0,t&&t(r))},void 0,i)}for(let c=0;c<e.length;++c)l(c);return r}},Sc=class extends Dt{constructor(e){super(e)}load(e,t,n,i){let r=this,o=new on,a=new mn(this.manager);return a.setResponseType("arraybuffer"),a.setRequestHeader(this.requestHeader),a.setPath(this.path),a.setWithCredentials(r.withCredentials),a.load(e,function(l){let c;try{c=r.parse(l)}catch(h){if(i!==void 0)i(h);else{console.error(h);return}}c.image!==void 0?o.image=c.image:c.data!==void 0&&(o.image.width=c.width,o.image.height=c.height,o.image.data=c.data),o.wrapS=c.wrapS!==void 0?c.wrapS:sn,o.wrapT=c.wrapT!==void 0?c.wrapT:sn,o.magFilter=c.magFilter!==void 0?c.magFilter:_t,o.minFilter=c.minFilter!==void 0?c.minFilter:_t,o.anisotropy=c.anisotropy!==void 0?c.anisotropy:1,c.colorSpace!==void 0&&(o.colorSpace=c.colorSpace),c.flipY!==void 0&&(o.flipY=c.flipY),c.format!==void 0&&(o.format=c.format),c.type!==void 0&&(o.type=c.type),c.mipmaps!==void 0&&(o.mipmaps=c.mipmaps,o.minFilter=hn),c.mipmapCount===1&&(o.minFilter=_t),c.generateMipmaps!==void 0&&(o.generateMipmaps=c.generateMipmaps),o.needsUpdate=!0,t&&t(o,c)},n,i),o}},wc=class extends Dt{constructor(e){super(e)}load(e,t,n,i){let r=new mt,o=new Ri(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,i),r}},An=class extends it{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ne(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},ta=class extends An{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(it.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ne(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},au=new qe,Bf=new F,zf=new F,na=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Me(512,512),this.mapType=gn,this.map=null,this.mapPass=null,this.matrix=new qe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ni,this._frameExtents=new Me(1,1),this._viewportCount=1,this._viewports=[new tt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Bf.setFromMatrixPosition(e.matrixWorld),t.position.copy(Bf),zf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(zf),t.updateMatrixWorld(),au.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(au,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(au)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Mu=class extends na{constructor(){super(new bt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=Zi*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||i!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=i,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},ia=class extends An{constructor(e,t,n=0,i=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(it.DEFAULT_UP),this.updateMatrix(),this.target=new it,this.distance=n,this.angle=i,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Mu}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},kf=new qe,Zr=new F,lu=new F,bu=class extends na{constructor(){super(new bt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Me(4,2),this._viewportCount=6,this._viewports=[new tt(2,1,1,1),new tt(0,1,1,1),new tt(3,1,1,1),new tt(1,1,1,1),new tt(3,0,1,1),new tt(1,0,1,1)],this._cubeDirections=[new F(1,0,0),new F(-1,0,0),new F(0,0,1),new F(0,0,-1),new F(0,1,0),new F(0,-1,0)],this._cubeUps=[new F(0,1,0),new F(0,1,0),new F(0,1,0),new F(0,1,0),new F(0,0,1),new F(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,i=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Zr.setFromMatrixPosition(e.matrixWorld),n.position.copy(Zr),lu.copy(n.position),lu.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(lu),n.updateMatrixWorld(),i.makeTranslation(-Zr.x,-Zr.y,-Zr.z),kf.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(kf,n.coordinateSystem,n.reversedDepth)}},sa=class extends An{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new bu}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},rs=class extends $i{constructor(e=-1,t=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-e,o=n+e,a=i+t,l=i-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Su=class extends na{constructor(){super(new rs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ra=class extends An{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(it.DEFAULT_UP),this.updateMatrix(),this.target=new it,this.shadow=new Su}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},oa=class extends An{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}},aa=class extends An{constructor(e,t,n=10,i=10){super(e,t),this.isRectAreaLight=!0,this.type="RectAreaLight",this.width=n,this.height=i}get power(){return this.intensity*this.width*this.height*Math.PI}set power(e){this.intensity=e/(this.width*this.height*Math.PI)}copy(e){return super.copy(e),this.width=e.width,this.height=e.height,this}toJSON(e){let t=super.toJSON(e);return t.object.width=this.width,t.object.height=this.height,t}},la=class{constructor(){this.isSphericalHarmonics3=!0,this.coefficients=[];for(let e=0;e<9;e++)this.coefficients.push(new F)}set(e){for(let t=0;t<9;t++)this.coefficients[t].copy(e[t]);return this}zero(){for(let e=0;e<9;e++)this.coefficients[e].set(0,0,0);return this}getAt(e,t){let n=e.x,i=e.y,r=e.z,o=this.coefficients;return t.copy(o[0]).multiplyScalar(.282095),t.addScaledVector(o[1],.488603*i),t.addScaledVector(o[2],.488603*r),t.addScaledVector(o[3],.488603*n),t.addScaledVector(o[4],1.092548*(n*i)),t.addScaledVector(o[5],1.092548*(i*r)),t.addScaledVector(o[6],.315392*(3*r*r-1)),t.addScaledVector(o[7],1.092548*(n*r)),t.addScaledVector(o[8],.546274*(n*n-i*i)),t}getIrradianceAt(e,t){let n=e.x,i=e.y,r=e.z,o=this.coefficients;return t.copy(o[0]).multiplyScalar(.886227),t.addScaledVector(o[1],2*.511664*i),t.addScaledVector(o[2],2*.511664*r),t.addScaledVector(o[3],2*.511664*n),t.addScaledVector(o[4],2*.429043*n*i),t.addScaledVector(o[5],2*.429043*i*r),t.addScaledVector(o[6],.743125*r*r-.247708),t.addScaledVector(o[7],2*.429043*n*r),t.addScaledVector(o[8],.429043*(n*n-i*i)),t}add(e){for(let t=0;t<9;t++)this.coefficients[t].add(e.coefficients[t]);return this}addScaledSH(e,t){for(let n=0;n<9;n++)this.coefficients[n].addScaledVector(e.coefficients[n],t);return this}scale(e){for(let t=0;t<9;t++)this.coefficients[t].multiplyScalar(e);return this}lerp(e,t){for(let n=0;n<9;n++)this.coefficients[n].lerp(e.coefficients[n],t);return this}equals(e){for(let t=0;t<9;t++)if(!this.coefficients[t].equals(e.coefficients[t]))return!1;return!0}copy(e){return this.set(e.coefficients)}clone(){return new this.constructor().copy(this)}fromArray(e,t=0){let n=this.coefficients;for(let i=0;i<9;i++)n[i].fromArray(e,t+i*3);return this}toArray(e=[],t=0){let n=this.coefficients;for(let i=0;i<9;i++)n[i].toArray(e,t+i*3);return e}static getBasisAt(e,t){let n=e.x,i=e.y,r=e.z;t[0]=.282095,t[1]=.488603*i,t[2]=.488603*r,t[3]=.488603*n,t[4]=1.092548*n*i,t[5]=1.092548*i*r,t[6]=.315392*(3*r*r-1),t[7]=1.092548*n*r,t[8]=.546274*(n*n-i*i)}},ca=class extends An{constructor(e=new la,t=1){super(void 0,t),this.isLightProbe=!0,this.sh=e}copy(e){return super.copy(e),this.sh.copy(e.sh),this}fromJSON(e){return this.intensity=e.intensity,this.sh.fromArray(e.sh),this}toJSON(e){let t=super.toJSON(e);return t.object.sh=this.sh.toArray(),t}},ha=class s extends Dt{constructor(e){super(e),this.textures={}}load(e,t,n,i){let r=this,o=new mn(r.manager);o.setPath(r.path),o.setRequestHeader(r.requestHeader),o.setWithCredentials(r.withCredentials),o.load(e,function(a){try{t(r.parse(JSON.parse(a)))}catch(l){i?i(l):console.error(l),r.manager.itemError(e)}},n,i)}parse(e){let t=this.textures;function n(r){return t[r]===void 0&&console.warn("THREE.MaterialLoader: Undefined texture",r),t[r]}let i=this.createMaterialFromType(e.type);if(e.uuid!==void 0&&(i.uuid=e.uuid),e.name!==void 0&&(i.name=e.name),e.color!==void 0&&i.color!==void 0&&i.color.setHex(e.color),e.roughness!==void 0&&(i.roughness=e.roughness),e.metalness!==void 0&&(i.metalness=e.metalness),e.sheen!==void 0&&(i.sheen=e.sheen),e.sheenColor!==void 0&&(i.sheenColor=new Ne().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(i.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&i.emissive!==void 0&&i.emissive.setHex(e.emissive),e.specular!==void 0&&i.specular!==void 0&&i.specular.setHex(e.specular),e.specularIntensity!==void 0&&(i.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&i.specularColor!==void 0&&i.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(i.shininess=e.shininess),e.clearcoat!==void 0&&(i.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=e.clearcoatRoughness),e.dispersion!==void 0&&(i.dispersion=e.dispersion),e.iridescence!==void 0&&(i.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(i.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=e.iridescenceThicknessRange),e.transmission!==void 0&&(i.transmission=e.transmission),e.thickness!==void 0&&(i.thickness=e.thickness),e.attenuationDistance!==void 0&&(i.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&i.attenuationColor!==void 0&&i.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(i.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(i.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(i.fog=e.fog),e.flatShading!==void 0&&(i.flatShading=e.flatShading),e.blending!==void 0&&(i.blending=e.blending),e.combine!==void 0&&(i.combine=e.combine),e.side!==void 0&&(i.side=e.side),e.shadowSide!==void 0&&(i.shadowSide=e.shadowSide),e.opacity!==void 0&&(i.opacity=e.opacity),e.transparent!==void 0&&(i.transparent=e.transparent),e.alphaTest!==void 0&&(i.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(i.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(i.depthFunc=e.depthFunc),e.depthTest!==void 0&&(i.depthTest=e.depthTest),e.depthWrite!==void 0&&(i.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(i.colorWrite=e.colorWrite),e.blendSrc!==void 0&&(i.blendSrc=e.blendSrc),e.blendDst!==void 0&&(i.blendDst=e.blendDst),e.blendEquation!==void 0&&(i.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(i.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(i.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(i.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&i.blendColor!==void 0&&i.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(i.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(i.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(i.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(i.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(i.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(i.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(i.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(i.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(i.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(i.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(i.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(i.rotation=e.rotation),e.linewidth!==void 0&&(i.linewidth=e.linewidth),e.dashSize!==void 0&&(i.dashSize=e.dashSize),e.gapSize!==void 0&&(i.gapSize=e.gapSize),e.scale!==void 0&&(i.scale=e.scale),e.polygonOffset!==void 0&&(i.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(i.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(i.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(i.dithering=e.dithering),e.alphaToCoverage!==void 0&&(i.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(i.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(i.forceSinglePass=e.forceSinglePass),e.visible!==void 0&&(i.visible=e.visible),e.toneMapped!==void 0&&(i.toneMapped=e.toneMapped),e.userData!==void 0&&(i.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?i.vertexColors=e.vertexColors>0:i.vertexColors=e.vertexColors),e.uniforms!==void 0)for(let r in e.uniforms){let o=e.uniforms[r];switch(i.uniforms[r]={},o.type){case"t":i.uniforms[r].value=n(o.value);break;case"c":i.uniforms[r].value=new Ne().setHex(o.value);break;case"v2":i.uniforms[r].value=new Me().fromArray(o.value);break;case"v3":i.uniforms[r].value=new F().fromArray(o.value);break;case"v4":i.uniforms[r].value=new tt().fromArray(o.value);break;case"m3":i.uniforms[r].value=new Ze().fromArray(o.value);break;case"m4":i.uniforms[r].value=new qe().fromArray(o.value);break;default:i.uniforms[r].value=o.value}}if(e.defines!==void 0&&(i.defines=e.defines),e.vertexShader!==void 0&&(i.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(i.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(i.glslVersion=e.glslVersion),e.extensions!==void 0)for(let r in e.extensions)i.extensions[r]=e.extensions[r];if(e.lights!==void 0&&(i.lights=e.lights),e.clipping!==void 0&&(i.clipping=e.clipping),e.size!==void 0&&(i.size=e.size),e.sizeAttenuation!==void 0&&(i.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(i.map=n(e.map)),e.matcap!==void 0&&(i.matcap=n(e.matcap)),e.alphaMap!==void 0&&(i.alphaMap=n(e.alphaMap)),e.bumpMap!==void 0&&(i.bumpMap=n(e.bumpMap)),e.bumpScale!==void 0&&(i.bumpScale=e.bumpScale),e.normalMap!==void 0&&(i.normalMap=n(e.normalMap)),e.normalMapType!==void 0&&(i.normalMapType=e.normalMapType),e.normalScale!==void 0){let r=e.normalScale;Array.isArray(r)===!1&&(r=[r,r]),i.normalScale=new Me().fromArray(r)}return e.displacementMap!==void 0&&(i.displacementMap=n(e.displacementMap)),e.displacementScale!==void 0&&(i.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(i.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(i.roughnessMap=n(e.roughnessMap)),e.metalnessMap!==void 0&&(i.metalnessMap=n(e.metalnessMap)),e.emissiveMap!==void 0&&(i.emissiveMap=n(e.emissiveMap)),e.emissiveIntensity!==void 0&&(i.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(i.specularMap=n(e.specularMap)),e.specularIntensityMap!==void 0&&(i.specularIntensityMap=n(e.specularIntensityMap)),e.specularColorMap!==void 0&&(i.specularColorMap=n(e.specularColorMap)),e.envMap!==void 0&&(i.envMap=n(e.envMap)),e.envMapRotation!==void 0&&i.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(i.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(i.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(i.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(i.lightMap=n(e.lightMap)),e.lightMapIntensity!==void 0&&(i.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(i.aoMap=n(e.aoMap)),e.aoMapIntensity!==void 0&&(i.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(i.gradientMap=n(e.gradientMap)),e.clearcoatMap!==void 0&&(i.clearcoatMap=n(e.clearcoatMap)),e.clearcoatRoughnessMap!==void 0&&(i.clearcoatRoughnessMap=n(e.clearcoatRoughnessMap)),e.clearcoatNormalMap!==void 0&&(i.clearcoatNormalMap=n(e.clearcoatNormalMap)),e.clearcoatNormalScale!==void 0&&(i.clearcoatNormalScale=new Me().fromArray(e.clearcoatNormalScale)),e.iridescenceMap!==void 0&&(i.iridescenceMap=n(e.iridescenceMap)),e.iridescenceThicknessMap!==void 0&&(i.iridescenceThicknessMap=n(e.iridescenceThicknessMap)),e.transmissionMap!==void 0&&(i.transmissionMap=n(e.transmissionMap)),e.thicknessMap!==void 0&&(i.thicknessMap=n(e.thicknessMap)),e.anisotropyMap!==void 0&&(i.anisotropyMap=n(e.anisotropyMap)),e.sheenColorMap!==void 0&&(i.sheenColorMap=n(e.sheenColorMap)),e.sheenRoughnessMap!==void 0&&(i.sheenRoughnessMap=n(e.sheenRoughnessMap)),i}setTextures(e){return this.textures=e,this}createMaterialFromType(e){return s.createMaterialFromType(e)}static createMaterialFromType(e){let t={ShadowMaterial:Go,SpriteMaterial:$s,RawShaderMaterial:Wo,ShaderMaterial:Kt,PointsMaterial:Qs,MeshPhysicalMaterial:Xo,MeshStandardMaterial:dr,MeshPhongMaterial:qo,MeshToonMaterial:Yo,MeshNormalMaterial:Zo,MeshLambertMaterial:Jo,MeshDepthMaterial:fr,MeshDistanceMaterial:pr,MeshBasicMaterial:wn,MeshMatcapMaterial:Ko,LineDashedMaterial:$o,LineBasicMaterial:Pt,Material:Et};return new t[e]}},vr=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},ua=class extends Ke{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}},da=class extends Dt{constructor(e){super(e)}load(e,t,n,i){let r=this,o=new mn(r.manager);o.setPath(r.path),o.setRequestHeader(r.requestHeader),o.setWithCredentials(r.withCredentials),o.load(e,function(a){try{t(r.parse(JSON.parse(a)))}catch(l){i?i(l):console.error(l),r.manager.itemError(e)}},n,i)}parse(e){let t={},n={};function i(f,m){if(t[m]!==void 0)return t[m];let g=f.interleavedBuffers[m],p=r(f,g.buffer),M=zs(g.type,p),v=new Qi(M,g.stride);return v.uuid=g.uuid,t[m]=v,v}function r(f,m){if(n[m]!==void 0)return n[m];let g=f.arrayBuffers[m],p=new Uint32Array(g).buffer;return n[m]=p,p}let o=e.isInstancedBufferGeometry?new ua:new Ke,a=e.data.index;if(a!==void 0){let f=zs(a.type,a.array);o.setIndex(new st(f,1))}let l=e.data.attributes;for(let f in l){let m=l[f],x;if(m.isInterleavedBufferAttribute){let g=i(e.data,m.data);x=new Si(g,m.itemSize,m.offset,m.normalized)}else{let g=zs(m.type,m.array),p=m.isInstancedBufferAttribute?ti:st;x=new p(g,m.itemSize,m.normalized)}m.name!==void 0&&(x.name=m.name),m.usage!==void 0&&x.setUsage(m.usage),o.setAttribute(f,x)}let c=e.data.morphAttributes;if(c)for(let f in c){let m=c[f],x=[];for(let g=0,p=m.length;g<p;g++){let M=m[g],v;if(M.isInterleavedBufferAttribute){let _=i(e.data,M.data);v=new Si(_,M.itemSize,M.offset,M.normalized)}else{let _=zs(M.type,M.array);v=new st(_,M.itemSize,M.normalized)}M.name!==void 0&&(v.name=M.name),x.push(v)}o.morphAttributes[f]=x}e.data.morphTargetsRelative&&(o.morphTargetsRelative=!0);let d=e.data.groups||e.data.drawcalls||e.data.offsets;if(d!==void 0)for(let f=0,m=d.length;f!==m;++f){let x=d[f];o.addGroup(x.start,x.count,x.materialIndex)}let u=e.data.boundingSphere;return u!==void 0&&(o.boundingSphere=new St().fromJSON(u)),e.name&&(o.name=e.name),e.userData&&(o.userData=e.userData),o}},Ec=class extends Dt{constructor(e){super(e)}load(e,t,n,i){let r=this,o=this.path===""?vr.extractUrlBase(e):this.path;this.resourcePath=this.resourcePath||o;let a=new mn(this.manager);a.setPath(this.path),a.setRequestHeader(this.requestHeader),a.setWithCredentials(this.withCredentials),a.load(e,function(l){let c=null;try{c=JSON.parse(l)}catch(d){i!==void 0&&i(d),console.error("THREE:ObjectLoader: Can't parse "+e+".",d.message);return}let h=c.metadata;if(h===void 0||h.type===void 0||h.type.toLowerCase()==="geometry"){i!==void 0&&i(new Error("THREE.ObjectLoader: Can't load "+e)),console.error("THREE.ObjectLoader: Can't load "+e);return}r.parse(c,t)},n,i)}async loadAsync(e,t){let n=this,i=this.path===""?vr.extractUrlBase(e):this.path;this.resourcePath=this.resourcePath||i;let r=new mn(this.manager);r.setPath(this.path),r.setRequestHeader(this.requestHeader),r.setWithCredentials(this.withCredentials);let o=await r.loadAsync(e,t),a=JSON.parse(o),l=a.metadata;if(l===void 0||l.type===void 0||l.type.toLowerCase()==="geometry")throw new Error("THREE.ObjectLoader: Can't load "+e);return await n.parseAsync(a)}parse(e,t){let n=this.parseAnimations(e.animations),i=this.parseShapes(e.shapes),r=this.parseGeometries(e.geometries,i),o=this.parseImages(e.images,function(){t!==void 0&&t(c)}),a=this.parseTextures(e.textures,o),l=this.parseMaterials(e.materials,a),c=this.parseObject(e.object,r,l,a,n),h=this.parseSkeletons(e.skeletons,c);if(this.bindSkeletons(c,h),this.bindLightTargets(c),t!==void 0){let d=!1;for(let u in o)if(o[u].data instanceof HTMLImageElement){d=!0;break}d===!1&&t(c)}return c}async parseAsync(e){let t=this.parseAnimations(e.animations),n=this.parseShapes(e.shapes),i=this.parseGeometries(e.geometries,n),r=await this.parseImagesAsync(e.images),o=this.parseTextures(e.textures,r),a=this.parseMaterials(e.materials,o),l=this.parseObject(e.object,i,a,o,t),c=this.parseSkeletons(e.skeletons,l);return this.bindSkeletons(l,c),this.bindLightTargets(l),l}parseShapes(e){let t={};if(e!==void 0)for(let n=0,i=e.length;n<i;n++){let r=new Ln().fromJSON(e[n]);t[r.uuid]=r}return t}parseSkeletons(e,t){let n={},i={};if(t.traverse(function(r){r.isBone&&(i[r.uuid]=r)}),e!==void 0)for(let r=0,o=e.length;r<o;r++){let a=new po().fromJSON(e[r],i);n[a.uuid]=a}return n}parseGeometries(e,t){let n={};if(e!==void 0){let i=new da;for(let r=0,o=e.length;r<o;r++){let a,l=e[r];switch(l.type){case"BufferGeometry":case"InstancedBufferGeometry":a=i.parse(l);break;default:l.type in Of?a=Of[l.type].fromJSON(l,t):console.warn(`THREE.ObjectLoader: Unsupported geometry type "${l.type}"`)}a.uuid=l.uuid,l.name!==void 0&&(a.name=l.name),l.userData!==void 0&&(a.userData=l.userData),n[l.uuid]=a}}return n}parseMaterials(e,t){let n={},i={};if(e!==void 0){let r=new ha;r.setTextures(t);for(let o=0,a=e.length;o<a;o++){let l=e[o];n[l.uuid]===void 0&&(n[l.uuid]=r.parse(l)),i[l.uuid]=n[l.uuid]}}return i}parseAnimations(e){let t={};if(e!==void 0)for(let n=0;n<e.length;n++){let i=e[n],r=Ci.parse(i);t[r.uuid]=r}return t}parseImages(e,t){let n=this,i={},r;function o(l){return n.manager.itemStart(l),r.load(l,function(){n.manager.itemEnd(l)},void 0,function(){n.manager.itemError(l),n.manager.itemEnd(l)})}function a(l){if(typeof l=="string"){let c=l,h=/^(\/\/)|([a-z]+:(\/\/)?)/i.test(c)?c:n.resourcePath+c;return o(h)}else return l.data?{data:zs(l.type,l.data),width:l.width,height:l.height}:null}if(e!==void 0&&e.length>0){let l=new xr(t);r=new Ri(l),r.setCrossOrigin(this.crossOrigin);for(let c=0,h=e.length;c<h;c++){let d=e[c],u=d.url;if(Array.isArray(u)){let f=[];for(let m=0,x=u.length;m<x;m++){let g=u[m],p=a(g);p!==null&&(p instanceof HTMLImageElement?f.push(p):f.push(new on(p.data,p.width,p.height)))}i[d.uuid]=new bn(f)}else{let f=a(d.url);i[d.uuid]=new bn(f)}}}return i}async parseImagesAsync(e){let t=this,n={},i;async function r(o){if(typeof o=="string"){let a=o,l=/^(\/\/)|([a-z]+:(\/\/)?)/i.test(a)?a:t.resourcePath+a;return await i.loadAsync(l)}else return o.data?{data:zs(o.type,o.data),width:o.width,height:o.height}:null}if(e!==void 0&&e.length>0){i=new Ri(this.manager),i.setCrossOrigin(this.crossOrigin);for(let o=0,a=e.length;o<a;o++){let l=e[o],c=l.url;if(Array.isArray(c)){let h=[];for(let d=0,u=c.length;d<u;d++){let f=c[d],m=await r(f);m!==null&&(m instanceof HTMLImageElement?h.push(m):h.push(new on(m.data,m.width,m.height)))}n[l.uuid]=new bn(h)}else{let h=await r(l.url);n[l.uuid]=new bn(h)}}}return n}parseTextures(e,t){function n(r,o){return typeof r=="number"?r:(console.warn("THREE.ObjectLoader.parseTexture: Constant should be in numeric form.",r),o[r])}let i={};if(e!==void 0)for(let r=0,o=e.length;r<o;r++){let a=e[r];a.image===void 0&&console.warn('THREE.ObjectLoader: No "image" specified for',a.uuid),t[a.image]===void 0&&console.warn("THREE.ObjectLoader: Undefined image",a.image);let l=t[a.image],c=l.data,h;Array.isArray(c)?(h=new bi,c.length===6&&(h.needsUpdate=!0)):(c&&c.data?h=new on:h=new mt,c&&(h.needsUpdate=!0)),h.source=l,h.uuid=a.uuid,a.name!==void 0&&(h.name=a.name),a.mapping!==void 0&&(h.mapping=n(a.mapping,xg)),a.channel!==void 0&&(h.channel=a.channel),a.offset!==void 0&&h.offset.fromArray(a.offset),a.repeat!==void 0&&h.repeat.fromArray(a.repeat),a.center!==void 0&&h.center.fromArray(a.center),a.rotation!==void 0&&(h.rotation=a.rotation),a.wrap!==void 0&&(h.wrapS=n(a.wrap[0],Vf),h.wrapT=n(a.wrap[1],Vf)),a.format!==void 0&&(h.format=a.format),a.internalFormat!==void 0&&(h.internalFormat=a.internalFormat),a.type!==void 0&&(h.type=a.type),a.colorSpace!==void 0&&(h.colorSpace=a.colorSpace),a.minFilter!==void 0&&(h.minFilter=n(a.minFilter,Hf)),a.magFilter!==void 0&&(h.magFilter=n(a.magFilter,Hf)),a.anisotropy!==void 0&&(h.anisotropy=a.anisotropy),a.flipY!==void 0&&(h.flipY=a.flipY),a.generateMipmaps!==void 0&&(h.generateMipmaps=a.generateMipmaps),a.premultiplyAlpha!==void 0&&(h.premultiplyAlpha=a.premultiplyAlpha),a.unpackAlignment!==void 0&&(h.unpackAlignment=a.unpackAlignment),a.compareFunction!==void 0&&(h.compareFunction=a.compareFunction),a.userData!==void 0&&(h.userData=a.userData),i[a.uuid]=h}return i}parseObject(e,t,n,i,r){let o;function a(u){return t[u]===void 0&&console.warn("THREE.ObjectLoader: Undefined geometry",u),t[u]}function l(u){if(u!==void 0){if(Array.isArray(u)){let f=[];for(let m=0,x=u.length;m<x;m++){let g=u[m];n[g]===void 0&&console.warn("THREE.ObjectLoader: Undefined material",g),f.push(n[g])}return f}return n[u]===void 0&&console.warn("THREE.ObjectLoader: Undefined material",u),n[u]}}function c(u){return i[u]===void 0&&console.warn("THREE.ObjectLoader: Undefined texture",u),i[u]}let h,d;switch(e.type){case"Scene":o=new co,e.background!==void 0&&(Number.isInteger(e.background)?o.background=new Ne(e.background):o.background=c(e.background)),e.environment!==void 0&&(o.environment=c(e.environment)),e.fog!==void 0&&(e.fog.type==="Fog"?o.fog=new lo(e.fog.color,e.fog.near,e.fog.far):e.fog.type==="FogExp2"&&(o.fog=new ao(e.fog.color,e.fog.density)),e.fog.name!==""&&(o.fog.name=e.fog.name)),e.backgroundBlurriness!==void 0&&(o.backgroundBlurriness=e.backgroundBlurriness),e.backgroundIntensity!==void 0&&(o.backgroundIntensity=e.backgroundIntensity),e.backgroundRotation!==void 0&&o.backgroundRotation.fromArray(e.backgroundRotation),e.environmentIntensity!==void 0&&(o.environmentIntensity=e.environmentIntensity),e.environmentRotation!==void 0&&o.environmentRotation.fromArray(e.environmentRotation);break;case"PerspectiveCamera":o=new bt(e.fov,e.aspect,e.near,e.far),e.focus!==void 0&&(o.focus=e.focus),e.zoom!==void 0&&(o.zoom=e.zoom),e.filmGauge!==void 0&&(o.filmGauge=e.filmGauge),e.filmOffset!==void 0&&(o.filmOffset=e.filmOffset),e.view!==void 0&&(o.view=Object.assign({},e.view));break;case"OrthographicCamera":o=new rs(e.left,e.right,e.top,e.bottom,e.near,e.far),e.zoom!==void 0&&(o.zoom=e.zoom),e.view!==void 0&&(o.view=Object.assign({},e.view));break;case"AmbientLight":o=new oa(e.color,e.intensity);break;case"DirectionalLight":o=new ra(e.color,e.intensity),o.target=e.target||"";break;case"PointLight":o=new sa(e.color,e.intensity,e.distance,e.decay);break;case"RectAreaLight":o=new aa(e.color,e.intensity,e.width,e.height);break;case"SpotLight":o=new ia(e.color,e.intensity,e.distance,e.angle,e.penumbra,e.decay),o.target=e.target||"";break;case"HemisphereLight":o=new ta(e.color,e.groundColor,e.intensity);break;case"LightProbe":o=new ca().fromJSON(e);break;case"SkinnedMesh":h=a(e.geometry),d=l(e.material),o=new fo(h,d),e.bindMode!==void 0&&(o.bindMode=e.bindMode),e.bindMatrix!==void 0&&o.bindMatrix.fromArray(e.bindMatrix),e.skeleton!==void 0&&(o.skeleton=e.skeleton);break;case"Mesh":h=a(e.geometry),d=l(e.material),o=new gt(h,d);break;case"InstancedMesh":h=a(e.geometry),d=l(e.material);let u=e.count,f=e.instanceMatrix,m=e.instanceColor;o=new mo(h,d,u),o.instanceMatrix=new ti(new Float32Array(f.array),16),m!==void 0&&(o.instanceColor=new ti(new Float32Array(m.array),m.itemSize));break;case"BatchedMesh":h=a(e.geometry),d=l(e.material),o=new xo(e.maxInstanceCount,e.maxVertexCount,e.maxIndexCount,d),o.geometry=h,o.perObjectFrustumCulled=e.perObjectFrustumCulled,o.sortObjects=e.sortObjects,o._drawRanges=e.drawRanges,o._reservedRanges=e.reservedRanges,o._geometryInfo=e.geometryInfo.map(x=>{let g=null,p=null;return x.boundingBox!==void 0&&(g=new wt().fromJSON(x.boundingBox)),x.boundingSphere!==void 0&&(p=new St().fromJSON(x.boundingSphere)),{...x,boundingBox:g,boundingSphere:p}}),o._instanceInfo=e.instanceInfo,o._availableInstanceIds=e._availableInstanceIds,o._availableGeometryIds=e._availableGeometryIds,o._nextIndexStart=e.nextIndexStart,o._nextVertexStart=e.nextVertexStart,o._geometryCount=e.geometryCount,o._maxInstanceCount=e.maxInstanceCount,o._maxVertexCount=e.maxVertexCount,o._maxIndexCount=e.maxIndexCount,o._geometryInitialized=e.geometryInitialized,o._matricesTexture=c(e.matricesTexture.uuid),o._indirectTexture=c(e.indirectTexture.uuid),e.colorsTexture!==void 0&&(o._colorsTexture=c(e.colorsTexture.uuid)),e.boundingSphere!==void 0&&(o.boundingSphere=new St().fromJSON(e.boundingSphere)),e.boundingBox!==void 0&&(o.boundingBox=new wt().fromJSON(e.boundingBox));break;case"LOD":o=new uo;break;case"Line":o=new En(a(e.geometry),l(e.material));break;case"LineLoop":o=new vo(a(e.geometry),l(e.material));break;case"LineSegments":o=new cn(a(e.geometry),l(e.material));break;case"PointCloud":case"Points":o=new _o(a(e.geometry),l(e.material));break;case"Sprite":o=new ho(l(e.material));break;case"Group":o=new Kn;break;case"Bone":o=new js;break;default:o=new it}if(o.uuid=e.uuid,e.name!==void 0&&(o.name=e.name),e.matrix!==void 0?(o.matrix.fromArray(e.matrix),e.matrixAutoUpdate!==void 0&&(o.matrixAutoUpdate=e.matrixAutoUpdate),o.matrixAutoUpdate&&o.matrix.decompose(o.position,o.quaternion,o.scale)):(e.position!==void 0&&o.position.fromArray(e.position),e.rotation!==void 0&&o.rotation.fromArray(e.rotation),e.quaternion!==void 0&&o.quaternion.fromArray(e.quaternion),e.scale!==void 0&&o.scale.fromArray(e.scale)),e.up!==void 0&&o.up.fromArray(e.up),e.castShadow!==void 0&&(o.castShadow=e.castShadow),e.receiveShadow!==void 0&&(o.receiveShadow=e.receiveShadow),e.shadow&&(e.shadow.intensity!==void 0&&(o.shadow.intensity=e.shadow.intensity),e.shadow.bias!==void 0&&(o.shadow.bias=e.shadow.bias),e.shadow.normalBias!==void 0&&(o.shadow.normalBias=e.shadow.normalBias),e.shadow.radius!==void 0&&(o.shadow.radius=e.shadow.radius),e.shadow.mapSize!==void 0&&o.shadow.mapSize.fromArray(e.shadow.mapSize),e.shadow.camera!==void 0&&(o.shadow.camera=this.parseObject(e.shadow.camera))),e.visible!==void 0&&(o.visible=e.visible),e.frustumCulled!==void 0&&(o.frustumCulled=e.frustumCulled),e.renderOrder!==void 0&&(o.renderOrder=e.renderOrder),e.userData!==void 0&&(o.userData=e.userData),e.layers!==void 0&&(o.layers.mask=e.layers),e.children!==void 0){let u=e.children;for(let f=0;f<u.length;f++)o.add(this.parseObject(u[f],t,n,i,r))}if(e.animations!==void 0){let u=e.animations;for(let f=0;f<u.length;f++){let m=u[f];o.animations.push(r[m])}}if(e.type==="LOD"){e.autoUpdate!==void 0&&(o.autoUpdate=e.autoUpdate);let u=e.levels;for(let f=0;f<u.length;f++){let m=u[f],x=o.getObjectByProperty("uuid",m.object);x!==void 0&&o.addLevel(x,m.distance,m.hysteresis)}}return o}bindSkeletons(e,t){Object.keys(t).length!==0&&e.traverse(function(n){if(n.isSkinnedMesh===!0&&n.skeleton!==void 0){let i=t[n.skeleton];i===void 0?console.warn("THREE.ObjectLoader: No skeleton found with UUID:",n.skeleton):n.bind(i,n.bindMatrix)}})}bindLightTargets(e){e.traverse(function(t){if(t.isDirectionalLight||t.isSpotLight){let n=t.target,i=e.getObjectByProperty("uuid",n);i!==void 0?t.target=i:t.target=new it}})}},xg={UVMapping:Ea,CubeReflectionMapping:zn,CubeRefractionMapping:si,EquirectangularReflectionMapping:Mr,EquirectangularRefractionMapping:br,CubeUVReflectionMapping:os},Vf={RepeatWrapping:_i,ClampToEdgeWrapping:sn,MirroredRepeatWrapping:Vs},Hf={NearestFilter:Rt,NearestMipmapNearestFilter:fh,NearestMipmapLinearFilter:as,LinearFilter:_t,LinearMipmapNearestFilter:Sr,LinearMipmapLinearFilter:hn},cu=new WeakMap,Ac=class extends Dt{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Sn.get(`image-bitmap:${e}`);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(c=>{if(cu.has(o)===!0)i&&i(cu.get(o)),r.manager.itemError(e),r.manager.itemEnd(e);else return t&&t(c),r.manager.itemEnd(e),c});return}return setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(e,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(c){return Sn.add(`image-bitmap:${e}`,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){i&&i(c),cu.set(l,c),Sn.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});Sn.add(`image-bitmap:${e}`,l),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},Yl,_r=class{static getContext(){return Yl===void 0&&(Yl=new(window.AudioContext||window.webkitAudioContext)),Yl}static setContext(e){Yl=e}},Tc=class extends Dt{constructor(e){super(e)}load(e,t,n,i){let r=this,o=new mn(this.manager);o.setResponseType("arraybuffer"),o.setPath(this.path),o.setRequestHeader(this.requestHeader),o.setWithCredentials(this.withCredentials),o.load(e,function(l){try{let c=l.slice(0);_r.getContext().decodeAudioData(c,function(d){t(d)}).catch(a)}catch(c){a(c)}},n,i);function a(l){i?i(l):console.error(l),r.manager.itemError(e)}}},Gf=new qe,Wf=new qe,Bi=new qe,Cc=class{constructor(){this.type="StereoCamera",this.aspect=1,this.eyeSep=.064,this.cameraL=new bt,this.cameraL.layers.enable(1),this.cameraL.matrixAutoUpdate=!1,this.cameraR=new bt,this.cameraR.layers.enable(2),this.cameraR.matrixAutoUpdate=!1,this._cache={focus:null,fov:null,aspect:null,near:null,far:null,zoom:null,eyeSep:null}}update(e){let t=this._cache;if(t.focus!==e.focus||t.fov!==e.fov||t.aspect!==e.aspect*this.aspect||t.near!==e.near||t.far!==e.far||t.zoom!==e.zoom||t.eyeSep!==this.eyeSep){t.focus=e.focus,t.fov=e.fov,t.aspect=e.aspect*this.aspect,t.near=e.near,t.far=e.far,t.zoom=e.zoom,t.eyeSep=this.eyeSep,Bi.copy(e.projectionMatrix);let i=t.eyeSep/2,r=i*t.near/t.focus,o=t.near*Math.tan(Xi*t.fov*.5)/t.zoom,a,l;Wf.elements[12]=-i,Gf.elements[12]=i,a=-o*t.aspect+r,l=o*t.aspect+r,Bi.elements[0]=2*t.near/(l-a),Bi.elements[8]=(l+a)/(l-a),this.cameraL.projectionMatrix.copy(Bi),a=-o*t.aspect-r,l=o*t.aspect-r,Bi.elements[0]=2*t.near/(l-a),Bi.elements[8]=(l+a)/(l-a),this.cameraR.projectionMatrix.copy(Bi)}this.cameraL.matrixWorld.copy(e.matrixWorld).multiply(Wf),this.cameraR.matrixWorld.copy(e.matrixWorld).multiply(Gf)}},fa=class extends bt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}},pa=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=performance.now();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}},zi=new F,hu=new It,vg=new F,ki=new F,Vi=new F,Rc=class extends it{constructor(){super(),this.type="AudioListener",this.context=_r.getContext(),this.gain=this.context.createGain(),this.gain.connect(this.context.destination),this.filter=null,this.timeDelta=0,this._clock=new pa}getInput(){return this.gain}removeFilter(){return this.filter!==null&&(this.gain.disconnect(this.filter),this.filter.disconnect(this.context.destination),this.gain.connect(this.context.destination),this.filter=null),this}getFilter(){return this.filter}setFilter(e){return this.filter!==null?(this.gain.disconnect(this.filter),this.filter.disconnect(this.context.destination)):this.gain.disconnect(this.context.destination),this.filter=e,this.gain.connect(this.filter),this.filter.connect(this.context.destination),this}getMasterVolume(){return this.gain.gain.value}setMasterVolume(e){return this.gain.gain.setTargetAtTime(e,this.context.currentTime,.01),this}updateMatrixWorld(e){super.updateMatrixWorld(e);let t=this.context.listener;if(this.timeDelta=this._clock.getDelta(),this.matrixWorld.decompose(zi,hu,vg),ki.set(0,0,-1).applyQuaternion(hu),Vi.set(0,1,0).applyQuaternion(hu),t.positionX){let n=this.context.currentTime+this.timeDelta;t.positionX.linearRampToValueAtTime(zi.x,n),t.positionY.linearRampToValueAtTime(zi.y,n),t.positionZ.linearRampToValueAtTime(zi.z,n),t.forwardX.linearRampToValueAtTime(ki.x,n),t.forwardY.linearRampToValueAtTime(ki.y,n),t.forwardZ.linearRampToValueAtTime(ki.z,n),t.upX.linearRampToValueAtTime(Vi.x,n),t.upY.linearRampToValueAtTime(Vi.y,n),t.upZ.linearRampToValueAtTime(Vi.z,n)}else t.setPosition(zi.x,zi.y,zi.z),t.setOrientation(ki.x,ki.y,ki.z,Vi.x,Vi.y,Vi.z)}},ma=class extends it{constructor(e){super(),this.type="Audio",this.listener=e,this.context=e.context,this.gain=this.context.createGain(),this.gain.connect(e.getInput()),this.autoplay=!1,this.buffer=null,this.detune=0,this.loop=!1,this.loopStart=0,this.loopEnd=0,this.offset=0,this.duration=void 0,this.playbackRate=1,this.isPlaying=!1,this.hasPlaybackControl=!0,this.source=null,this.sourceType="empty",this._startedAt=0,this._progress=0,this._connected=!1,this.filters=[]}getOutput(){return this.gain}setNodeSource(e){return this.hasPlaybackControl=!1,this.sourceType="audioNode",this.source=e,this.connect(),this}setMediaElementSource(e){return this.hasPlaybackControl=!1,this.sourceType="mediaNode",this.source=this.context.createMediaElementSource(e),this.connect(),this}setMediaStreamSource(e){return this.hasPlaybackControl=!1,this.sourceType="mediaStreamNode",this.source=this.context.createMediaStreamSource(e),this.connect(),this}setBuffer(e){return this.buffer=e,this.sourceType="buffer",this.autoplay&&this.play(),this}play(e=0){if(this.isPlaying===!0){console.warn("THREE.Audio: Audio is already playing.");return}if(this.hasPlaybackControl===!1){console.warn("THREE.Audio: this Audio has no playback control.");return}this._startedAt=this.context.currentTime+e;let t=this.context.createBufferSource();return t.buffer=this.buffer,t.loop=this.loop,t.loopStart=this.loopStart,t.loopEnd=this.loopEnd,t.onended=this.onEnded.bind(this),t.start(this._startedAt,this._progress+this.offset,this.duration),this.isPlaying=!0,this.source=t,this.setDetune(this.detune),this.setPlaybackRate(this.playbackRate),this.connect()}pause(){if(this.hasPlaybackControl===!1){console.warn("THREE.Audio: this Audio has no playback control.");return}return this.isPlaying===!0&&(this._progress+=Math.max(this.context.currentTime-this._startedAt,0)*this.playbackRate,this.loop===!0&&(this._progress=this._progress%(this.duration||this.buffer.duration)),this.source.stop(),this.source.onended=null,this.isPlaying=!1),this}stop(e=0){if(this.hasPlaybackControl===!1){console.warn("THREE.Audio: this Audio has no playback control.");return}return this._progress=0,this.source!==null&&(this.source.stop(this.context.currentTime+e),this.source.onended=null),this.isPlaying=!1,this}connect(){if(this.filters.length>0){this.source.connect(this.filters[0]);for(let e=1,t=this.filters.length;e<t;e++)this.filters[e-1].connect(this.filters[e]);this.filters[this.filters.length-1].connect(this.getOutput())}else this.source.connect(this.getOutput());return this._connected=!0,this}disconnect(){if(this._connected!==!1){if(this.filters.length>0){this.source.disconnect(this.filters[0]);for(let e=1,t=this.filters.length;e<t;e++)this.filters[e-1].disconnect(this.filters[e]);this.filters[this.filters.length-1].disconnect(this.getOutput())}else this.source.disconnect(this.getOutput());return this._connected=!1,this}}getFilters(){return this.filters}setFilters(e){return e||(e=[]),this._connected===!0?(this.disconnect(),this.filters=e.slice(),this.connect()):this.filters=e.slice(),this}setDetune(e){return this.detune=e,this.isPlaying===!0&&this.source.detune!==void 0&&this.source.detune.setTargetAtTime(this.detune,this.context.currentTime,.01),this}getDetune(){return this.detune}getFilter(){return this.getFilters()[0]}setFilter(e){return this.setFilters(e?[e]:[])}setPlaybackRate(e){if(this.hasPlaybackControl===!1){console.warn("THREE.Audio: this Audio has no playback control.");return}return this.playbackRate=e,this.isPlaying===!0&&this.source.playbackRate.setTargetAtTime(this.playbackRate,this.context.currentTime,.01),this}getPlaybackRate(){return this.playbackRate}onEnded(){this.isPlaying=!1,this._progress=0}getLoop(){return this.hasPlaybackControl===!1?(console.warn("THREE.Audio: this Audio has no playback control."),!1):this.loop}setLoop(e){if(this.hasPlaybackControl===!1){console.warn("THREE.Audio: this Audio has no playback control.");return}return this.loop=e,this.isPlaying===!0&&(this.source.loop=this.loop),this}setLoopStart(e){return this.loopStart=e,this}setLoopEnd(e){return this.loopEnd=e,this}getVolume(){return this.gain.gain.value}setVolume(e){return this.gain.gain.setTargetAtTime(e,this.context.currentTime,.01),this}copy(e,t){return super.copy(e,t),e.sourceType!=="buffer"?(console.warn("THREE.Audio: Audio source type cannot be copied."),this):(this.autoplay=e.autoplay,this.buffer=e.buffer,this.detune=e.detune,this.loop=e.loop,this.loopStart=e.loopStart,this.loopEnd=e.loopEnd,this.offset=e.offset,this.duration=e.duration,this.playbackRate=e.playbackRate,this.hasPlaybackControl=e.hasPlaybackControl,this.sourceType=e.sourceType,this.filters=e.filters.slice(),this)}clone(e){return new this.constructor(this.listener).copy(this,e)}},Hi=new F,Xf=new It,_g=new F,Gi=new F,Pc=class extends ma{constructor(e){super(e),this.panner=this.context.createPanner(),this.panner.panningModel="HRTF",this.panner.connect(this.gain)}connect(){return super.connect(),this.panner.connect(this.gain),this}disconnect(){return super.disconnect(),this.panner.disconnect(this.gain),this}getOutput(){return this.panner}getRefDistance(){return this.panner.refDistance}setRefDistance(e){return this.panner.refDistance=e,this}getRolloffFactor(){return this.panner.rolloffFactor}setRolloffFactor(e){return this.panner.rolloffFactor=e,this}getDistanceModel(){return this.panner.distanceModel}setDistanceModel(e){return this.panner.distanceModel=e,this}getMaxDistance(){return this.panner.maxDistance}setMaxDistance(e){return this.panner.maxDistance=e,this}setDirectionalCone(e,t,n){return this.panner.coneInnerAngle=e,this.panner.coneOuterAngle=t,this.panner.coneOuterGain=n,this}updateMatrixWorld(e){if(super.updateMatrixWorld(e),this.hasPlaybackControl===!0&&this.isPlaying===!1)return;this.matrixWorld.decompose(Hi,Xf,_g),Gi.set(0,0,1).applyQuaternion(Xf);let t=this.panner;if(t.positionX){let n=this.context.currentTime+this.listener.timeDelta;t.positionX.linearRampToValueAtTime(Hi.x,n),t.positionY.linearRampToValueAtTime(Hi.y,n),t.positionZ.linearRampToValueAtTime(Hi.z,n),t.orientationX.linearRampToValueAtTime(Gi.x,n),t.orientationY.linearRampToValueAtTime(Gi.y,n),t.orientationZ.linearRampToValueAtTime(Gi.z,n)}else t.setPosition(Hi.x,Hi.y,Hi.z),t.setOrientation(Gi.x,Gi.y,Gi.z)}},Ic=class{constructor(e,t=2048){this.analyser=e.context.createAnalyser(),this.analyser.fftSize=t,this.data=new Uint8Array(this.analyser.frequencyBinCount),e.getOutput().connect(this.analyser)}getFrequencyData(){return this.analyser.getByteFrequencyData(this.data),this.data}getAverageFrequency(){let e=0,t=this.getFrequencyData();for(let n=0;n<t.length;n++)e+=t[n];return e/t.length}},ga=class{constructor(e,t,n){this.binding=e,this.valueSize=n;let i,r,o;switch(t){case"quaternion":i=this._slerp,r=this._slerpAdditive,o=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":i=this._select,r=this._select,o=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:i=this._lerp,r=this._lerpAdditive,o=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=i,this._mixBufferRegionAdditive=r,this._setIdentity=o,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){let n=this.buffer,i=this.valueSize,r=e*i+i,o=this.cumulativeWeight;if(o===0){for(let a=0;a!==i;++a)n[r+a]=n[a];o=t}else{o+=t;let a=t/o;this._mixBufferRegion(n,r,0,a,i)}this.cumulativeWeight=o}accumulateAdditive(e){let t=this.buffer,n=this.valueSize,i=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,i,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){let t=this.valueSize,n=this.buffer,i=e*t+t,r=this.cumulativeWeight,o=this.cumulativeWeightAdditive,a=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){let l=t*this._origIndex;this._mixBufferRegion(n,i,l,1-r,t)}o>0&&this._mixBufferRegionAdditive(n,i,this._addIndex*t,1,t);for(let l=t,c=t+t;l!==c;++l)if(n[l]!==n[l+t]){a.setValue(n,i);break}}saveOriginalState(){let e=this.binding,t=this.buffer,n=this.valueSize,i=n*this._origIndex;e.getValue(t,i);for(let r=n,o=i;r!==o;++r)t[r]=t[i+r%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){let e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,i,r){if(i>=.5)for(let o=0;o!==r;++o)e[t+o]=e[n+o]}_slerp(e,t,n,i){It.slerpFlat(e,t,e,t,e,n,i)}_slerpAdditive(e,t,n,i,r){let o=this._workIndex*r;It.multiplyQuaternionsFlat(e,o,e,t,e,n),It.slerpFlat(e,t,e,t,e,o,i)}_lerp(e,t,n,i,r){let o=1-i;for(let a=0;a!==r;++a){let l=t+a;e[l]=e[l]*o+e[n+a]*i}}_lerpAdditive(e,t,n,i,r){for(let o=0;o!==r;++o){let a=t+o;e[a]=e[a]+e[n+o]*i}}},Ed="\\[\\]\\.:\\/",yg=new RegExp("["+Ed+"]","g"),Ad="[^"+Ed+"]",Mg="[^"+Ed.replace("\\.","")+"]",bg=/((?:WC+[\/:])*)/.source.replace("WC",Ad),Sg=/(WCOD+)?/.source.replace("WCOD",Mg),wg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ad),Eg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ad),Ag=new RegExp("^"+bg+Sg+wg+Eg+"$"),Tg=["material","materials","bones","map"],wu=class{constructor(e,t,n){let i=n||ot.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},ot=class s{constructor(e,t,n){this.path=t,this.parsedPath=n||s.parseTrackName(t),this.node=s.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new s.Composite(e,t,n):new s(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(yg,"")}static parseTrackName(e){let t=Ag.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);Tg.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,r=t.propertyIndex;if(e||(e=s.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[i];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ot.Composite=wu;ot.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ot.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ot.prototype.GetterByBindingType=[ot.prototype._getValue_direct,ot.prototype._getValue_array,ot.prototype._getValue_arrayElement,ot.prototype._getValue_toArray];ot.prototype.SetterByBindingTypeAndVersioning=[[ot.prototype._setValue_direct,ot.prototype._setValue_direct_setNeedsUpdate,ot.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ot.prototype._setValue_array,ot.prototype._setValue_array_setNeedsUpdate,ot.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ot.prototype._setValue_arrayElement,ot.prototype._setValue_arrayElement_setNeedsUpdate,ot.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ot.prototype._setValue_fromArray,ot.prototype._setValue_fromArray_setNeedsUpdate,ot.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Dc=class{constructor(){this.isAnimationObjectGroup=!0,this.uuid=rn(),this._objects=Array.prototype.slice.call(arguments),this.nCachedObjects_=0;let e={};this._indicesByUUID=e;for(let n=0,i=arguments.length;n!==i;++n)e[arguments[n].uuid]=n;this._paths=[],this._parsedPaths=[],this._bindings=[],this._bindingsIndicesByPath={};let t=this;this.stats={objects:{get total(){return t._objects.length},get inUse(){return this.total-t.nCachedObjects_}},get bindingsPerObject(){return t._bindings.length}}}add(){let e=this._objects,t=this._indicesByUUID,n=this._paths,i=this._parsedPaths,r=this._bindings,o=r.length,a,l=e.length,c=this.nCachedObjects_;for(let h=0,d=arguments.length;h!==d;++h){let u=arguments[h],f=u.uuid,m=t[f];if(m===void 0){m=l++,t[f]=m,e.push(u);for(let x=0,g=o;x!==g;++x)r[x].push(new ot(u,n[x],i[x]))}else if(m<c){a=e[m];let x=--c,g=e[x];t[g.uuid]=m,e[m]=g,t[f]=x,e[x]=u;for(let p=0,M=o;p!==M;++p){let v=r[p],_=v[x],A=v[m];v[m]=_,A===void 0&&(A=new ot(u,n[p],i[p])),v[x]=A}}else e[m]!==a&&console.error("THREE.AnimationObjectGroup: Different objects with the same UUID detected. Clean the caches or recreate your infrastructure when reloading scenes.")}this.nCachedObjects_=c}remove(){let e=this._objects,t=this._indicesByUUID,n=this._bindings,i=n.length,r=this.nCachedObjects_;for(let o=0,a=arguments.length;o!==a;++o){let l=arguments[o],c=l.uuid,h=t[c];if(h!==void 0&&h>=r){let d=r++,u=e[d];t[u.uuid]=h,e[h]=u,t[c]=d,e[d]=l;for(let f=0,m=i;f!==m;++f){let x=n[f],g=x[d],p=x[h];x[h]=g,x[d]=p}}}this.nCachedObjects_=r}uncache(){let e=this._objects,t=this._indicesByUUID,n=this._bindings,i=n.length,r=this.nCachedObjects_,o=e.length;for(let a=0,l=arguments.length;a!==l;++a){let c=arguments[a],h=c.uuid,d=t[h];if(d!==void 0)if(delete t[h],d<r){let u=--r,f=e[u],m=--o,x=e[m];t[f.uuid]=d,e[d]=f,t[x.uuid]=u,e[u]=x,e.pop();for(let g=0,p=i;g!==p;++g){let M=n[g],v=M[u],_=M[m];M[d]=v,M[u]=_,M.pop()}}else{let u=--o,f=e[u];u>0&&(t[f.uuid]=d),e[d]=f,e.pop();for(let m=0,x=i;m!==x;++m){let g=n[m];g[d]=g[u],g.pop()}}}this.nCachedObjects_=r}subscribe_(e,t){let n=this._bindingsIndicesByPath,i=n[e],r=this._bindings;if(i!==void 0)return r[i];let o=this._paths,a=this._parsedPaths,l=this._objects,c=l.length,h=this.nCachedObjects_,d=new Array(c);i=r.length,n[e]=i,o.push(e),a.push(t),r.push(d);for(let u=h,f=l.length;u!==f;++u){let m=l[u];d[u]=new ot(m,e,t)}return d}unsubscribe_(e){let t=this._bindingsIndicesByPath,n=t[e];if(n!==void 0){let i=this._paths,r=this._parsedPaths,o=this._bindings,a=o.length-1,l=o[a],c=e[a];t[c]=n,o[n]=l,o.pop(),r[n]=r[a],r.pop(),i[n]=i[a],i.pop()}}},xa=class{constructor(e,t,n=null,i=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=i;let r=t.tracks,o=r.length,a=new Array(o),l={endingStart:mi,endingEnd:mi};for(let c=0;c!==o;++c){let h=r[c].createInterpolant(null);a[c]=h,h.settings=l}this._interpolantSettings=l,this._interpolants=a,this._propertyBindings=new Array(o),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._weightInterpolant=null,this.loop=rd,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n=!1){if(e.fadeOut(t),this.fadeIn(t),n===!0){let i=this._clip.duration,r=e._clip.duration,o=r/i,a=i/r;e.warp(1,o,t),this.warp(a,1,t)}return this}crossFadeTo(e,t,n=!1){return e.crossFadeFrom(this,t,n)}stopFading(){let e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){let i=this._mixer,r=i.time,o=this.timeScale,a=this._timeScaleInterpolant;a===null&&(a=i._lendControlInterpolant(),this._timeScaleInterpolant=a);let l=a.parameterPositions,c=a.sampleValues;return l[0]=r,l[1]=r+n,c[0]=e/o,c[1]=t/o,this}stopWarping(){let e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,i){if(!this.enabled){this._updateWeight(e);return}let r=this._startTime;if(r!==null){let l=(e-r)*n;l<0||n===0?t=0:(this._startTime=null,t=n*l)}t*=this._updateTimeScale(e);let o=this._updateTime(t),a=this._updateWeight(e);if(a>0){let l=this._interpolants,c=this._propertyBindings;switch(this.blendMode){case yh:for(let h=0,d=l.length;h!==d;++h)l[h].evaluate(o),c[h].accumulateAdditive(a);break;case ol:default:for(let h=0,d=l.length;h!==d;++h)l[h].evaluate(o),c[h].accumulate(i,a)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;let n=this._weightInterpolant;if(n!==null){let i=n.evaluate(e)[0];t*=i,e>n.parameterPositions[1]&&(this.stopFading(),i===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;let n=this._timeScaleInterpolant;if(n!==null){let i=n.evaluate(e)[0];t*=i,e>n.parameterPositions[1]&&(this.stopWarping(),t===0?this.paused=!0:this.timeScale=t)}}return this._effectiveTimeScale=t,t}_updateTime(e){let t=this._clip.duration,n=this.loop,i=this.time+e,r=this._loopCount,o=n===od;if(e===0)return r===-1?i:o&&(r&1)===1?t-i:i;if(n===sd){r===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(i>=t)i=t;else if(i<0)i=0;else{this.time=i;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(r===-1&&(e>=0?(r=0,this._setEndings(!0,this.repetitions===0,o)):this._setEndings(this.repetitions===0,!0,o)),i>=t||i<0){let a=Math.floor(i/t);i-=t*a,r+=Math.abs(a);let l=this.repetitions-r;if(l<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,i=e>0?t:0,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(l===1){let c=e<0;this._setEndings(c,!c,o)}else this._setEndings(!1,!1,o);this._loopCount=r,this.time=i,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:a})}}else this.time=i;if(o&&(r&1)===1)return t-i}return i}_setEndings(e,t,n){let i=this._interpolantSettings;n?(i.endingStart=gi,i.endingEnd=gi):(e?i.endingStart=this.zeroSlopeAtStart?gi:mi:i.endingStart=Gs,t?i.endingEnd=this.zeroSlopeAtEnd?gi:mi:i.endingEnd=Gs)}_scheduleFading(e,t,n){let i=this._mixer,r=i.time,o=this._weightInterpolant;o===null&&(o=i._lendControlInterpolant(),this._weightInterpolant=o);let a=o.parameterPositions,l=o.sampleValues;return a[0]=r,l[0]=t,a[1]=r+e,l[1]=n,this}},Cg=new Float32Array(1),Lc=class extends an{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1}_bindAction(e,t){let n=e._localRoot||this._root,i=e._clip.tracks,r=i.length,o=e._propertyBindings,a=e._interpolants,l=n.uuid,c=this._bindingsByRootAndName,h=c[l];h===void 0&&(h={},c[l]=h);for(let d=0;d!==r;++d){let u=i[d],f=u.name,m=h[f];if(m!==void 0)++m.referenceCount,o[d]=m;else{if(m=o[d],m!==void 0){m._cacheIndex===null&&(++m.referenceCount,this._addInactiveBinding(m,l,f));continue}let x=t&&t._propertyBindings[d].binding.parsedPath;m=new ga(ot.create(n,f,x),u.ValueTypeName,u.getValueSize()),++m.referenceCount,this._addInactiveBinding(m,l,f),o[d]=m}a[d].resultBuffer=m.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){let n=(e._localRoot||this._root).uuid,i=e._clip.uuid,r=this._actionsByClip[i];this._bindAction(e,r&&r.knownActions[0]),this._addInactiveAction(e,i,n)}let t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){let r=t[n];r.useCount++===0&&(this._lendBinding(r),r.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){let t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){let r=t[n];--r.useCount===0&&(r.restoreOriginalState(),this._takeBackBinding(r))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;let e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){let t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){let i=this._actions,r=this._actionsByClip,o=r[t];if(o===void 0)o={knownActions:[e],actionByRoot:{}},e._byClipCacheIndex=0,r[t]=o;else{let a=o.knownActions;e._byClipCacheIndex=a.length,a.push(e)}e._cacheIndex=i.length,i.push(e),o.actionByRoot[n]=e}_removeInactiveAction(e){let t=this._actions,n=t[t.length-1],i=e._cacheIndex;n._cacheIndex=i,t[i]=n,t.pop(),e._cacheIndex=null;let r=e._clip.uuid,o=this._actionsByClip,a=o[r],l=a.knownActions,c=l[l.length-1],h=e._byClipCacheIndex;c._byClipCacheIndex=h,l[h]=c,l.pop(),e._byClipCacheIndex=null;let d=a.actionByRoot,u=(e._localRoot||this._root).uuid;delete d[u],l.length===0&&delete o[r],this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){let t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){let r=t[n];--r.referenceCount===0&&this._removeInactiveBinding(r)}}_lendAction(e){let t=this._actions,n=e._cacheIndex,i=this._nActiveActions++,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_takeBackAction(e){let t=this._actions,n=e._cacheIndex,i=--this._nActiveActions,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_addInactiveBinding(e,t,n){let i=this._bindingsByRootAndName,r=this._bindings,o=i[t];o===void 0&&(o={},i[t]=o),o[n]=e,e._cacheIndex=r.length,r.push(e)}_removeInactiveBinding(e){let t=this._bindings,n=e.binding,i=n.rootNode.uuid,r=n.path,o=this._bindingsByRootAndName,a=o[i],l=t[t.length-1],c=e._cacheIndex;l._cacheIndex=c,t[c]=l,t.pop(),delete a[r],Object.keys(a).length===0&&delete o[i]}_lendBinding(e){let t=this._bindings,n=e._cacheIndex,i=this._nActiveBindings++,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_takeBackBinding(e){let t=this._bindings,n=e._cacheIndex,i=--this._nActiveBindings,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_lendControlInterpolant(){let e=this._controlInterpolants,t=this._nActiveControlInterpolants++,n=e[t];return n===void 0&&(n=new mr(new Float32Array(2),new Float32Array(2),1,Cg),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){let t=this._controlInterpolants,n=e.__cacheIndex,i=--this._nActiveControlInterpolants,r=t[i];e.__cacheIndex=i,t[i]=e,r.__cacheIndex=n,t[n]=r}clipAction(e,t,n){let i=t||this._root,r=i.uuid,o=typeof e=="string"?Ci.findByName(i,e):e,a=o!==null?o.uuid:e,l=this._actionsByClip[a],c=null;if(n===void 0&&(o!==null?n=o.blendMode:n=ol),l!==void 0){let d=l.actionByRoot[r];if(d!==void 0&&d.blendMode===n)return d;c=l.knownActions[0],o===null&&(o=c._clip)}if(o===null)return null;let h=new xa(this,o,t,n);return this._bindAction(h,c),this._addInactiveAction(h,a,r),h}existingAction(e,t){let n=t||this._root,i=n.uuid,r=typeof e=="string"?Ci.findByName(n,e):e,o=r?r.uuid:e,a=this._actionsByClip[o];return a!==void 0&&a.actionByRoot[i]||null}stopAllAction(){let e=this._actions,t=this._nActiveActions;for(let n=t-1;n>=0;--n)e[n].stop();return this}update(e){e*=this.timeScale;let t=this._actions,n=this._nActiveActions,i=this.time+=e,r=Math.sign(e),o=this._accuIndex^=1;for(let c=0;c!==n;++c)t[c]._update(i,e,r,o);let a=this._bindings,l=this._nActiveBindings;for(let c=0;c!==l;++c)a[c].apply(o);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0;return this.update(e)}getRoot(){return this._root}uncacheClip(e){let t=this._actions,n=e.uuid,i=this._actionsByClip,r=i[n];if(r!==void 0){let o=r.knownActions;for(let a=0,l=o.length;a!==l;++a){let c=o[a];this._deactivateAction(c);let h=c._cacheIndex,d=t[t.length-1];c._cacheIndex=null,c._byClipCacheIndex=null,d._cacheIndex=h,t[h]=d,t.pop(),this._removeInactiveBindingsForAction(c)}delete i[n]}}uncacheRoot(e){let t=e.uuid,n=this._actionsByClip;for(let o in n){let a=n[o].actionByRoot,l=a[t];l!==void 0&&(this._deactivateAction(l),this._removeInactiveAction(l))}let i=this._bindingsByRootAndName,r=i[t];if(r!==void 0)for(let o in r){let a=r[o];a.restoreOriginalState(),this._removeInactiveBinding(a)}}uncacheAction(e,t){let n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}},Uc=class extends Zs{constructor(e=1,t=1,n=1,i={}){super(e,t,i),this.isRenderTarget3D=!0,this.depth=n,this.texture=new Qn(null,e,t,n),this._setTextureOptions(i),this.texture.isRenderTargetTexture=!0}},Nc=class s{constructor(e){this.value=e}clone(){return new s(this.value.clone===void 0?this.value:this.value.clone())}},Rg=0,Fc=class extends an{constructor(){super(),this.isUniformsGroup=!0,Object.defineProperty(this,"id",{value:Rg++}),this.name="",this.usage=Xs,this.uniforms=[]}add(e){return this.uniforms.push(e),this}remove(e){let t=this.uniforms.indexOf(e);return t!==-1&&this.uniforms.splice(t,1),this}setName(e){return this.name=e,this}setUsage(e){return this.usage=e,this}dispose(){this.dispatchEvent({type:"dispose"})}copy(e){this.name=e.name,this.usage=e.usage;let t=e.uniforms;this.uniforms.length=0;for(let n=0,i=t.length;n<i;n++){let r=Array.isArray(t[n])?t[n]:[t[n]];for(let o=0;o<r.length;o++)this.uniforms.push(r[o].clone())}return this}clone(){return new this.constructor().copy(this)}},Oc=class extends Qi{constructor(e,t,n=1){super(e,t),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=n}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}clone(e){let t=super.clone(e);return t.meshPerAttribute=this.meshPerAttribute,t}toJSON(e){let t=super.toJSON(e);return t.isInstancedInterleavedBuffer=!0,t.meshPerAttribute=this.meshPerAttribute,t}},Bc=class{constructor(e,t,n,i,r,o=!1){this.isGLBufferAttribute=!0,this.name="",this.buffer=e,this.type=t,this.itemSize=n,this.elementSize=i,this.count=r,this.normalized=o,this.version=0}set needsUpdate(e){e===!0&&this.version++}setBuffer(e){return this.buffer=e,this}setType(e,t){return this.type=e,this.elementSize=t,this}setItemSize(e){return this.itemSize=e,this}setCount(e){return this.count=e,this}},qf=new qe,zc=class{constructor(e,t,n=0,i=1/0){this.ray=new ei(e,t),this.near=n,this.far=i,this.camera=null,this.layers=new Ki,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return qf.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(qf),this}intersectObject(e,t=!0,n=[]){return Eu(e,this,n,t),n.sort(Yf),n}intersectObjects(e,t=!0,n=[]){for(let i=0,r=e.length;i<r;i++)Eu(e[i],this,n,t);return n.sort(Yf),n}};function Yf(s,e){return s.distance-e.distance}function Eu(s,e,t,n){let i=!0;if(s.layers.test(e.layers)&&s.raycast(e,t)===!1&&(i=!1),i===!0&&n===!0){let r=s.children;for(let o=0,a=r.length;o<a;o++)Eu(r[o],e,t,!0)}}var kc=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=Pg.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function Pg(){this._document.hidden===!1&&this.reset()}var Vc=class{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Xe(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(Xe(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}},Hc=class{constructor(e=1,t=0,n=0){this.radius=e,this.theta=t,this.y=n}set(e,t,n){return this.radius=e,this.theta=t,this.y=n,this}copy(e){return this.radius=e.radius,this.theta=e.theta,this.y=e.y,this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+n*n),this.theta=Math.atan2(e,n),this.y=t,this}clone(){return new this.constructor().copy(this)}},Gc=class s{constructor(e,t,n,i){s.prototype.isMatrix2=!0,this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,i){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=i,this}},Zf=new Me,Wc=class{constructor(e=new Me(1/0,1/0),t=new Me(-1/0,-1/0)){this.isBox2=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Zf.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=1/0,this.max.x=this.max.y=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y}getCenter(e){return this.isEmpty()?e.set(0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Zf).distanceTo(e)}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Jf=new F,Zl=new F,Os=new F,Bs=new F,uu=new F,Ig=new F,Dg=new F,Xc=class{constructor(e=new F,t=new F){this.start=e,this.end=t}set(e,t){return this.start.copy(e),this.end.copy(t),this}copy(e){return this.start.copy(e.start),this.end.copy(e.end),this}getCenter(e){return e.addVectors(this.start,this.end).multiplyScalar(.5)}delta(e){return e.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(e,t){return this.delta(t).multiplyScalar(e).add(this.start)}closestPointToPointParameter(e,t){Jf.subVectors(e,this.start),Zl.subVectors(this.end,this.start);let n=Zl.dot(Zl),r=Zl.dot(Jf)/n;return t&&(r=Xe(r,0,1)),r}closestPointToPoint(e,t,n){let i=this.closestPointToPointParameter(e,t);return this.delta(n).multiplyScalar(i).add(this.start)}distanceSqToLine3(e,t=Ig,n=Dg){let i=10000000000000001e-32,r,o,a=this.start,l=e.start,c=this.end,h=e.end;Os.subVectors(c,a),Bs.subVectors(h,l),uu.subVectors(a,l);let d=Os.dot(Os),u=Bs.dot(Bs),f=Bs.dot(uu);if(d<=i&&u<=i)return t.copy(a),n.copy(l),t.sub(n),t.dot(t);if(d<=i)r=0,o=f/u,o=Xe(o,0,1);else{let m=Os.dot(uu);if(u<=i)o=0,r=Xe(-m/d,0,1);else{let x=Os.dot(Bs),g=d*u-x*x;g!==0?r=Xe((x*f-m*u)/g,0,1):r=0,o=(x*r+f)/u,o<0?(o=0,r=Xe(-m/d,0,1)):o>1&&(o=1,r=Xe((x-m)/d,0,1))}}return t.copy(a).add(Os.multiplyScalar(r)),n.copy(l).add(Bs.multiplyScalar(o)),t.sub(n),t.dot(t)}applyMatrix4(e){return this.start.applyMatrix4(e),this.end.applyMatrix4(e),this}equals(e){return e.start.equals(this.start)&&e.end.equals(this.end)}clone(){return new this.constructor().copy(this)}},Kf=new F,qc=class extends it{constructor(e,t){super(),this.light=e,this.matrixAutoUpdate=!1,this.color=t,this.type="SpotLightHelper";let n=new Ke,i=[0,0,0,0,0,1,0,0,0,1,0,1,0,0,0,-1,0,1,0,0,0,0,1,1,0,0,0,0,-1,1];for(let o=0,a=1,l=32;o<l;o++,a++){let c=o/l*Math.PI*2,h=a/l*Math.PI*2;i.push(Math.cos(c),Math.sin(c),1,Math.cos(h),Math.sin(h),1)}n.setAttribute("position",new Be(i,3));let r=new Pt({fog:!1,toneMapped:!1});this.cone=new cn(n,r),this.add(this.cone),this.update()}dispose(){this.cone.geometry.dispose(),this.cone.material.dispose()}update(){this.light.updateWorldMatrix(!0,!1),this.light.target.updateWorldMatrix(!0,!1),this.parent?(this.parent.updateWorldMatrix(!0),this.matrix.copy(this.parent.matrixWorld).invert().multiply(this.light.matrixWorld)):this.matrix.copy(this.light.matrixWorld),this.matrixWorld.copy(this.light.matrixWorld);let e=this.light.distance?this.light.distance:1e3,t=e*Math.tan(this.light.angle);this.cone.scale.set(t,t,e),Kf.setFromMatrixPosition(this.light.target.matrixWorld),this.cone.lookAt(Kf),this.color!==void 0?this.cone.material.color.set(this.color):this.cone.material.color.copy(this.light.color)}},fi=new F,Jl=new qe,du=new qe,Yc=class extends cn{constructor(e){let t=jp(e),n=new Ke,i=[],r=[];for(let c=0;c<t.length;c++){let h=t[c];h.parent&&h.parent.isBone&&(i.push(0,0,0),i.push(0,0,0),r.push(0,0,0),r.push(0,0,0))}n.setAttribute("position",new Be(i,3)),n.setAttribute("color",new Be(r,3));let o=new Pt({vertexColors:!0,depthTest:!1,depthWrite:!1,toneMapped:!1,transparent:!0});super(n,o),this.isSkeletonHelper=!0,this.type="SkeletonHelper",this.root=e,this.bones=t,this.matrix=e.matrixWorld,this.matrixAutoUpdate=!1;let a=new Ne(255),l=new Ne(65280);this.setColors(a,l)}updateMatrixWorld(e){let t=this.bones,n=this.geometry,i=n.getAttribute("position");du.copy(this.root.matrixWorld).invert();for(let r=0,o=0;r<t.length;r++){let a=t[r];a.parent&&a.parent.isBone&&(Jl.multiplyMatrices(du,a.matrixWorld),fi.setFromMatrixPosition(Jl),i.setXYZ(o,fi.x,fi.y,fi.z),Jl.multiplyMatrices(du,a.parent.matrixWorld),fi.setFromMatrixPosition(Jl),i.setXYZ(o+1,fi.x,fi.y,fi.z),o+=2)}n.getAttribute("position").needsUpdate=!0,super.updateMatrixWorld(e)}setColors(e,t){let i=this.geometry.getAttribute("color");for(let r=0;r<i.count;r+=2)i.setXYZ(r,e.r,e.g,e.b),i.setXYZ(r+1,t.r,t.g,t.b);return i.needsUpdate=!0,this}dispose(){this.geometry.dispose(),this.material.dispose()}};function jp(s){let e=[];s.isBone===!0&&e.push(s);for(let t=0;t<s.children.length;t++)e.push(...jp(s.children[t]));return e}var Zc=class extends gt{constructor(e,t,n){let i=new ur(t,4,2),r=new wn({wireframe:!0,fog:!1,toneMapped:!1});super(i,r),this.light=e,this.color=n,this.type="PointLightHelper",this.matrix=this.light.matrixWorld,this.matrixAutoUpdate=!1,this.update()}dispose(){this.geometry.dispose(),this.material.dispose()}update(){this.light.updateWorldMatrix(!0,!1),this.color!==void 0?this.material.color.set(this.color):this.material.color.copy(this.light.color)}},Lg=new F,$f=new Ne,jf=new Ne,Jc=class extends it{constructor(e,t,n){super(),this.light=e,this.matrix=e.matrixWorld,this.matrixAutoUpdate=!1,this.color=n,this.type="HemisphereLightHelper";let i=new hr(t);i.rotateY(Math.PI*.5),this.material=new wn({wireframe:!0,fog:!1,toneMapped:!1}),this.color===void 0&&(this.material.vertexColors=!0);let r=i.getAttribute("position"),o=new Float32Array(r.count*3);i.setAttribute("color",new st(o,3)),this.add(new gt(i,this.material)),this.update()}dispose(){this.children[0].geometry.dispose(),this.children[0].material.dispose()}update(){let e=this.children[0];if(this.color!==void 0)this.material.color.set(this.color);else{let t=e.geometry.getAttribute("color");$f.copy(this.light.color),jf.copy(this.light.groundColor);for(let n=0,i=t.count;n<i;n++){let r=n<i/2?$f:jf;t.setXYZ(n,r.r,r.g,r.b)}t.needsUpdate=!0}this.light.updateWorldMatrix(!0,!1),e.lookAt(Lg.setFromMatrixPosition(this.light.matrixWorld).negate())}},Kc=class extends cn{constructor(e=10,t=10,n=4473924,i=8947848){n=new Ne(n),i=new Ne(i);let r=t/2,o=e/t,a=e/2,l=[],c=[];for(let u=0,f=0,m=-a;u<=t;u++,m+=o){l.push(-a,0,m,a,0,m),l.push(m,0,-a,m,0,a);let x=u===r?n:i;x.toArray(c,f),f+=3,x.toArray(c,f),f+=3,x.toArray(c,f),f+=3,x.toArray(c,f),f+=3}let h=new Ke;h.setAttribute("position",new Be(l,3)),h.setAttribute("color",new Be(c,3));let d=new Pt({vertexColors:!0,toneMapped:!1});super(h,d),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}},$c=class extends cn{constructor(e=10,t=16,n=8,i=64,r=4473924,o=8947848){r=new Ne(r),o=new Ne(o);let a=[],l=[];if(t>1)for(let d=0;d<t;d++){let u=d/t*(Math.PI*2),f=Math.sin(u)*e,m=Math.cos(u)*e;a.push(0,0,0),a.push(f,0,m);let x=d&1?r:o;l.push(x.r,x.g,x.b),l.push(x.r,x.g,x.b)}for(let d=0;d<n;d++){let u=d&1?r:o,f=e-e/n*d;for(let m=0;m<i;m++){let x=m/i*(Math.PI*2),g=Math.sin(x)*f,p=Math.cos(x)*f;a.push(g,0,p),l.push(u.r,u.g,u.b),x=(m+1)/i*(Math.PI*2),g=Math.sin(x)*f,p=Math.cos(x)*f,a.push(g,0,p),l.push(u.r,u.g,u.b)}}let c=new Ke;c.setAttribute("position",new Be(a,3)),c.setAttribute("color",new Be(l,3));let h=new Pt({vertexColors:!0,toneMapped:!1});super(c,h),this.type="PolarGridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}},Qf=new F,Kl=new F,ep=new F,jc=class extends it{constructor(e,t,n){super(),this.light=e,this.matrix=e.matrixWorld,this.matrixAutoUpdate=!1,this.color=n,this.type="DirectionalLightHelper",t===void 0&&(t=1);let i=new Ke;i.setAttribute("position",new Be([-t,t,0,t,t,0,t,-t,0,-t,-t,0,-t,t,0],3));let r=new Pt({fog:!1,toneMapped:!1});this.lightPlane=new En(i,r),this.add(this.lightPlane),i=new Ke,i.setAttribute("position",new Be([0,0,0,0,0,1],3)),this.targetLine=new En(i,r),this.add(this.targetLine),this.update()}dispose(){this.lightPlane.geometry.dispose(),this.lightPlane.material.dispose(),this.targetLine.geometry.dispose(),this.targetLine.material.dispose()}update(){this.light.updateWorldMatrix(!0,!1),this.light.target.updateWorldMatrix(!0,!1),Qf.setFromMatrixPosition(this.light.matrixWorld),Kl.setFromMatrixPosition(this.light.target.matrixWorld),ep.subVectors(Kl,Qf),this.lightPlane.lookAt(Kl),this.color!==void 0?(this.lightPlane.material.color.set(this.color),this.targetLine.material.color.set(this.color)):(this.lightPlane.material.color.copy(this.light.color),this.targetLine.material.color.copy(this.light.color)),this.targetLine.lookAt(Kl),this.targetLine.scale.z=ep.length()}},$l=new F,vt=new $i,Qc=class extends cn{constructor(e){let t=new Ke,n=new Pt({color:16777215,vertexColors:!0,toneMapped:!1}),i=[],r=[],o={};a("n1","n2"),a("n2","n4"),a("n4","n3"),a("n3","n1"),a("f1","f2"),a("f2","f4"),a("f4","f3"),a("f3","f1"),a("n1","f1"),a("n2","f2"),a("n3","f3"),a("n4","f4"),a("p","n1"),a("p","n2"),a("p","n3"),a("p","n4"),a("u1","u2"),a("u2","u3"),a("u3","u1"),a("c","t"),a("p","c"),a("cn1","cn2"),a("cn3","cn4"),a("cf1","cf2"),a("cf3","cf4");function a(m,x){l(m),l(x)}function l(m){i.push(0,0,0),r.push(0,0,0),o[m]===void 0&&(o[m]=[]),o[m].push(i.length/3-1)}t.setAttribute("position",new Be(i,3)),t.setAttribute("color",new Be(r,3)),super(t,n),this.type="CameraHelper",this.camera=e,this.camera.updateProjectionMatrix&&this.camera.updateProjectionMatrix(),this.matrix=e.matrixWorld,this.matrixAutoUpdate=!1,this.pointMap=o,this.update();let c=new Ne(16755200),h=new Ne(16711680),d=new Ne(43775),u=new Ne(16777215),f=new Ne(3355443);this.setColors(c,h,d,u,f)}setColors(e,t,n,i,r){let a=this.geometry.getAttribute("color");return a.setXYZ(0,e.r,e.g,e.b),a.setXYZ(1,e.r,e.g,e.b),a.setXYZ(2,e.r,e.g,e.b),a.setXYZ(3,e.r,e.g,e.b),a.setXYZ(4,e.r,e.g,e.b),a.setXYZ(5,e.r,e.g,e.b),a.setXYZ(6,e.r,e.g,e.b),a.setXYZ(7,e.r,e.g,e.b),a.setXYZ(8,e.r,e.g,e.b),a.setXYZ(9,e.r,e.g,e.b),a.setXYZ(10,e.r,e.g,e.b),a.setXYZ(11,e.r,e.g,e.b),a.setXYZ(12,e.r,e.g,e.b),a.setXYZ(13,e.r,e.g,e.b),a.setXYZ(14,e.r,e.g,e.b),a.setXYZ(15,e.r,e.g,e.b),a.setXYZ(16,e.r,e.g,e.b),a.setXYZ(17,e.r,e.g,e.b),a.setXYZ(18,e.r,e.g,e.b),a.setXYZ(19,e.r,e.g,e.b),a.setXYZ(20,e.r,e.g,e.b),a.setXYZ(21,e.r,e.g,e.b),a.setXYZ(22,e.r,e.g,e.b),a.setXYZ(23,e.r,e.g,e.b),a.setXYZ(24,t.r,t.g,t.b),a.setXYZ(25,t.r,t.g,t.b),a.setXYZ(26,t.r,t.g,t.b),a.setXYZ(27,t.r,t.g,t.b),a.setXYZ(28,t.r,t.g,t.b),a.setXYZ(29,t.r,t.g,t.b),a.setXYZ(30,t.r,t.g,t.b),a.setXYZ(31,t.r,t.g,t.b),a.setXYZ(32,n.r,n.g,n.b),a.setXYZ(33,n.r,n.g,n.b),a.setXYZ(34,n.r,n.g,n.b),a.setXYZ(35,n.r,n.g,n.b),a.setXYZ(36,n.r,n.g,n.b),a.setXYZ(37,n.r,n.g,n.b),a.setXYZ(38,i.r,i.g,i.b),a.setXYZ(39,i.r,i.g,i.b),a.setXYZ(40,r.r,r.g,r.b),a.setXYZ(41,r.r,r.g,r.b),a.setXYZ(42,r.r,r.g,r.b),a.setXYZ(43,r.r,r.g,r.b),a.setXYZ(44,r.r,r.g,r.b),a.setXYZ(45,r.r,r.g,r.b),a.setXYZ(46,r.r,r.g,r.b),a.setXYZ(47,r.r,r.g,r.b),a.setXYZ(48,r.r,r.g,r.b),a.setXYZ(49,r.r,r.g,r.b),a.needsUpdate=!0,this}update(){let e=this.geometry,t=this.pointMap,n=1,i=1,r,o;if(vt.projectionMatrixInverse.copy(this.camera.projectionMatrixInverse),this.camera.reversedDepth===!0)r=1,o=0;else if(this.camera.coordinateSystem===Zt)r=-1,o=1;else if(this.camera.coordinateSystem===Yi)r=0,o=1;else throw new Error("THREE.CameraHelper.update(): Invalid coordinate system: "+this.camera.coordinateSystem);yt("c",t,e,vt,0,0,r),yt("t",t,e,vt,0,0,o),yt("n1",t,e,vt,-n,-i,r),yt("n2",t,e,vt,n,-i,r),yt("n3",t,e,vt,-n,i,r),yt("n4",t,e,vt,n,i,r),yt("f1",t,e,vt,-n,-i,o),yt("f2",t,e,vt,n,-i,o),yt("f3",t,e,vt,-n,i,o),yt("f4",t,e,vt,n,i,o),yt("u1",t,e,vt,n*.7,i*1.1,r),yt("u2",t,e,vt,-n*.7,i*1.1,r),yt("u3",t,e,vt,0,i*2,r),yt("cf1",t,e,vt,-n,0,o),yt("cf2",t,e,vt,n,0,o),yt("cf3",t,e,vt,0,-i,o),yt("cf4",t,e,vt,0,i,o),yt("cn1",t,e,vt,-n,0,r),yt("cn2",t,e,vt,n,0,r),yt("cn3",t,e,vt,0,-i,r),yt("cn4",t,e,vt,0,i,r),e.getAttribute("position").needsUpdate=!0}dispose(){this.geometry.dispose(),this.material.dispose()}};function yt(s,e,t,n,i,r,o){$l.set(i,r,o).unproject(n);let a=e[s];if(a!==void 0){let l=t.getAttribute("position");for(let c=0,h=a.length;c<h;c++)l.setXYZ(a[c],$l.x,$l.y,$l.z)}}var jl=new wt,eh=class extends cn{constructor(e,t=16776960){let n=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),i=new Float32Array(24),r=new Ke;r.setIndex(new st(n,1)),r.setAttribute("position",new st(i,3)),super(r,new Pt({color:t,toneMapped:!1})),this.object=e,this.type="BoxHelper",this.matrixAutoUpdate=!1,this.update()}update(){if(this.object!==void 0&&jl.setFromObject(this.object),jl.isEmpty())return;let e=jl.min,t=jl.max,n=this.geometry.attributes.position,i=n.array;i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=e.x,i[4]=t.y,i[5]=t.z,i[6]=e.x,i[7]=e.y,i[8]=t.z,i[9]=t.x,i[10]=e.y,i[11]=t.z,i[12]=t.x,i[13]=t.y,i[14]=e.z,i[15]=e.x,i[16]=t.y,i[17]=e.z,i[18]=e.x,i[19]=e.y,i[20]=e.z,i[21]=t.x,i[22]=e.y,i[23]=e.z,n.needsUpdate=!0,this.geometry.computeBoundingSphere()}setFromObject(e){return this.object=e,this.update(),this}copy(e,t){return super.copy(e,t),this.object=e.object,this}dispose(){this.geometry.dispose(),this.material.dispose()}},th=class extends cn{constructor(e,t=16776960){let n=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),i=[1,1,1,-1,1,1,-1,-1,1,1,-1,1,1,1,-1,-1,1,-1,-1,-1,-1,1,-1,-1],r=new Ke;r.setIndex(new st(n,1)),r.setAttribute("position",new Be(i,3)),super(r,new Pt({color:t,toneMapped:!1})),this.box=e,this.type="Box3Helper",this.geometry.computeBoundingSphere()}updateMatrixWorld(e){let t=this.box;t.isEmpty()||(t.getCenter(this.position),t.getSize(this.scale),this.scale.multiplyScalar(.5),super.updateMatrixWorld(e))}dispose(){this.geometry.dispose(),this.material.dispose()}},nh=class extends En{constructor(e,t=1,n=16776960){let i=n,r=[1,-1,0,-1,1,0,-1,-1,0,1,1,0,-1,1,0,-1,-1,0,1,-1,0,1,1,0],o=new Ke;o.setAttribute("position",new Be(r,3)),o.computeBoundingSphere(),super(o,new Pt({color:i,toneMapped:!1})),this.type="PlaneHelper",this.plane=e,this.size=t;let a=[1,1,0,-1,1,0,-1,-1,0,1,1,0,-1,-1,0,1,-1,0],l=new Ke;l.setAttribute("position",new Be(a,3)),l.computeBoundingSphere(),this.add(new gt(l,new wn({color:i,opacity:.2,transparent:!0,depthWrite:!1,toneMapped:!1})))}updateMatrixWorld(e){this.position.set(0,0,0),this.scale.set(.5*this.size,.5*this.size,1),this.lookAt(this.plane.normal),this.translateZ(-this.plane.constant),super.updateMatrixWorld(e)}dispose(){this.geometry.dispose(),this.material.dispose(),this.children[0].geometry.dispose(),this.children[0].material.dispose()}},tp=new F,Ql,fu,ih=class extends it{constructor(e=new F(0,0,1),t=new F(0,0,0),n=1,i=16776960,r=n*.2,o=r*.2){super(),this.type="ArrowHelper",Ql===void 0&&(Ql=new Ke,Ql.setAttribute("position",new Be([0,0,0,0,1,0],3)),fu=new ir(.5,1,5,1),fu.translate(0,-.5,0)),this.position.copy(t),this.line=new En(Ql,new Pt({color:i,toneMapped:!1})),this.line.matrixAutoUpdate=!1,this.add(this.line),this.cone=new gt(fu,new wn({color:i,toneMapped:!1})),this.cone.matrixAutoUpdate=!1,this.add(this.cone),this.setDirection(e),this.setLength(n,r,o)}setDirection(e){if(e.y>.99999)this.quaternion.set(0,0,0,1);else if(e.y<-.99999)this.quaternion.set(1,0,0,0);else{tp.set(e.z,0,-e.x).normalize();let t=Math.acos(e.y);this.quaternion.setFromAxisAngle(tp,t)}}setLength(e,t=e*.2,n=t*.2){this.line.scale.set(1,Math.max(1e-4,e-t),1),this.line.updateMatrix(),this.cone.scale.set(n,t,n),this.cone.position.y=e,this.cone.updateMatrix()}setColor(e){this.line.material.color.set(e),this.cone.material.color.set(e)}copy(e){return super.copy(e,!1),this.line.copy(e.line),this.cone.copy(e.cone),this}dispose(){this.line.geometry.dispose(),this.line.material.dispose(),this.cone.geometry.dispose(),this.cone.material.dispose()}},sh=class extends cn{constructor(e=1){let t=[0,0,0,e,0,0,0,0,0,0,e,0,0,0,0,0,0,e],n=[1,0,0,1,.6,0,0,1,0,.6,1,0,0,0,1,0,.6,1],i=new Ke;i.setAttribute("position",new Be(t,3)),i.setAttribute("color",new Be(n,3));let r=new Pt({vertexColors:!0,toneMapped:!1});super(i,r),this.type="AxesHelper"}setColors(e,t,n){let i=new Ne,r=this.geometry.attributes.color.array;return i.set(e),i.toArray(r,0),i.toArray(r,3),i.set(t),i.toArray(r,6),i.toArray(r,9),i.set(n),i.toArray(r,12),i.toArray(r,15),this.geometry.attributes.color.needsUpdate=!0,this}dispose(){this.geometry.dispose(),this.material.dispose()}},rh=class{constructor(){this.type="ShapePath",this.color=new Ne,this.subPaths=[],this.currentPath=null}moveTo(e,t){return this.currentPath=new ns,this.subPaths.push(this.currentPath),this.currentPath.moveTo(e,t),this}lineTo(e,t){return this.currentPath.lineTo(e,t),this}quadraticCurveTo(e,t,n,i){return this.currentPath.quadraticCurveTo(e,t,n,i),this}bezierCurveTo(e,t,n,i,r,o){return this.currentPath.bezierCurveTo(e,t,n,i,r,o),this}splineThru(e){return this.currentPath.splineThru(e),this}toShapes(e){function t(p){let M=[];for(let v=0,_=p.length;v<_;v++){let A=p[v],E=new Ln;E.curves=A.curves,M.push(E)}return M}function n(p,M){let v=M.length,_=!1;for(let A=v-1,E=0;E<v;A=E++){let P=M[A],T=M[E],S=T.x-P.x,b=T.y-P.y;if(Math.abs(b)>Number.EPSILON){if(b<0&&(P=M[E],S=-S,T=M[A],b=-b),p.y<P.y||p.y>T.y)continue;if(p.y===P.y){if(p.x===P.x)return!0}else{let N=b*(p.x-P.x)-S*(p.y-P.y);if(N===0)return!0;if(N<0)continue;_=!_}}else{if(p.y!==P.y)continue;if(T.x<=p.x&&p.x<=P.x||P.x<=p.x&&p.x<=T.x)return!0}}return _}let i=pn.isClockWise,r=this.subPaths;if(r.length===0)return[];let o,a,l,c=[];if(r.length===1)return a=r[0],l=new Ln,l.curves=a.curves,c.push(l),c;let h=!i(r[0].getPoints());h=e?!h:h;let d=[],u=[],f=[],m=0,x;u[m]=void 0,f[m]=[];for(let p=0,M=r.length;p<M;p++)a=r[p],x=a.getPoints(),o=i(x),o=e?!o:o,o?(!h&&u[m]&&m++,u[m]={s:new Ln,p:x},u[m].s.curves=a.curves,h&&m++,f[m]=[]):f[m].push({h:a,p:x[0]});if(!u[0])return t(r);if(u.length>1){let p=!1,M=0;for(let v=0,_=u.length;v<_;v++)d[v]=[];for(let v=0,_=u.length;v<_;v++){let A=f[v];for(let E=0;E<A.length;E++){let P=A[E],T=!0;for(let S=0;S<u.length;S++)n(P.p,u[S].p)&&(v!==S&&M++,T?(T=!1,d[S].push(P)):p=!0);T&&d[v].push(P)}}M>0&&p===!1&&(f=d)}let g;for(let p=0,M=u.length;p<M;p++){l=u[p].s,c.push(l),g=f[p];for(let v=0,_=g.length;v<_;v++)l.holes.push(g[v].h)}return c}},oh=class extends an{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){if(e===void 0){console.warn("THREE.Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}};function Ug(s,e){let t=s.image&&s.image.width?s.image.width/s.image.height:1;return t>e?(s.repeat.x=1,s.repeat.y=t/e,s.offset.x=0,s.offset.y=(1-s.repeat.y)/2):(s.repeat.x=e/t,s.repeat.y=1,s.offset.x=(1-s.repeat.x)/2,s.offset.y=0),s}function Ng(s,e){let t=s.image&&s.image.width?s.image.width/s.image.height:1;return t>e?(s.repeat.x=e/t,s.repeat.y=1,s.offset.x=(1-s.repeat.x)/2,s.offset.y=0):(s.repeat.x=1,s.repeat.y=t/e,s.offset.x=0,s.offset.y=(1-s.repeat.y)/2),s}function Fg(s){return s.repeat.x=1,s.repeat.y=1,s.offset.x=0,s.offset.y=0,s}function Sh(s,e,t,n){let i=Og(n);switch(t){case vh:return s*e;case Ra:return s*e/i.components*i.byteLength;case wr:return s*e/i.components*i.byteLength;case Er:return s*e*2/i.components*i.byteLength;case Pa:return s*e*2/i.components*i.byteLength;case _h:return s*e*3/i.components*i.byteLength;case Ft:return s*e*4/i.components*i.byteLength;case Ia:return s*e*4/i.components*i.byteLength;case Ar:case Tr:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Cr:case Rr:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case La:case Na:return Math.max(s,16)*Math.max(e,8)/4;case Da:case Ua:return Math.max(s,8)*Math.max(e,8)/2;case Fa:case Oa:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Ba:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case za:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case ka:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case Va:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case Ha:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case Ga:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case Wa:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case Xa:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case qa:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case Ya:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case Za:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case Ja:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case Ka:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case $a:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case ja:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case Qa:case el:case tl:return Math.ceil(s/4)*Math.ceil(e/4)*16;case nl:case il:return Math.ceil(s/4)*Math.ceil(e/4)*8;case sl:case rl:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Og(s){switch(s){case gn:case ph:return{byteLength:1,components:1};case ls:case mh:case cs:return{byteLength:2,components:1};case Ta:case Ca:return{byteLength:2,components:4};case kn:case Aa:case Gt:return{byteLength:4,components:1};case gh:case xh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}var ah=class{static contain(e,t){return Ug(e,t)}static cover(e,t){return Ng(e,t)}static fill(e){return Fg(e)}static getByteLength(e,t,n,i){return Sh(e,t,n,i)}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function bm(){let s=null,e=!1,t=null,n=null;function i(r,o){t(r,o),n=s.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function Bg(s){let e=new WeakMap;function t(a,l){let c=a.array,h=a.usage,d=c.byteLength,u=s.createBuffer();s.bindBuffer(l,u),s.bufferData(l,c,h),a.onUploadCallback();let f;if(c instanceof Float32Array)f=s.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=s.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=s.HALF_FLOAT:f=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=s.SHORT;else if(c instanceof Uint32Array)f=s.UNSIGNED_INT;else if(c instanceof Int32Array)f=s.INT;else if(c instanceof Int8Array)f=s.BYTE;else if(c instanceof Uint8Array)f=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:d}}function n(a,l,c){let h=l.array,d=l.updateRanges;if(s.bindBuffer(c,a),d.length===0)s.bufferSubData(c,0,h);else{d.sort((f,m)=>f.start-m.start);let u=0;for(let f=1;f<d.length;f++){let m=d[u],x=d[f];x.start<=m.start+m.count+1?m.count=Math.max(m.count,x.start+x.count-m.start):(++u,d[u]=x)}d.length=u+1;for(let f=0,m=d.length;f<m;f++){let x=d[f];s.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(s.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:i,remove:r,update:o}}var zg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,kg=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Vg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Hg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Gg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Wg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Xg=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,qg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Yg=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,Zg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Jg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Kg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,$g=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,jg=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Qg=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,e1=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,t1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,n1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,i1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,s1=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,r1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,o1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,a1=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,l1=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,c1=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,h1=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,u1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,d1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,f1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,p1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,m1="gl_FragColor = linearToOutputTexel( gl_FragColor );",g1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,x1=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,v1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,_1=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,y1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,M1=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,b1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,S1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,w1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,E1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,A1=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,T1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,C1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,R1=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,P1=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,I1=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,D1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,L1=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,U1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,N1=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,F1=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,O1=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,B1=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,z1=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,k1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,V1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,H1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,G1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,W1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,X1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,q1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Y1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Z1=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,J1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,K1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,$1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,j1=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Q1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ex=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,tx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,nx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,ix=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,sx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,rx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ox=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,ax=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,lx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,cx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,hx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,ux=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,dx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,fx=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,px=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,mx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,gx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,xx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,vx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,_x=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,yx=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,Mx=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,bx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Sx=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,wx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Ex=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Ax=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Tx=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Cx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Rx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Px=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Ix=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Dx=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Lx=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Ux=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Nx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Fx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Ox=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Bx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,zx=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,kx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Vx=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Hx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Gx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Wx=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,Xx=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,qx=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Yx=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,Zx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Jx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Kx=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,$x=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,jx=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Qx=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,ev=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,tv=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,nv=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,iv=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,sv=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,rv=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,ov=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,av=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,lv=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,cv=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,hv=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,uv=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,dv=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,fv=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,pv=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,mv=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,gv=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,xv=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,je={alphahash_fragment:zg,alphahash_pars_fragment:kg,alphamap_fragment:Vg,alphamap_pars_fragment:Hg,alphatest_fragment:Gg,alphatest_pars_fragment:Wg,aomap_fragment:Xg,aomap_pars_fragment:qg,batching_pars_vertex:Yg,batching_vertex:Zg,begin_vertex:Jg,beginnormal_vertex:Kg,bsdfs:$g,iridescence_fragment:jg,bumpmap_pars_fragment:Qg,clipping_planes_fragment:e1,clipping_planes_pars_fragment:t1,clipping_planes_pars_vertex:n1,clipping_planes_vertex:i1,color_fragment:s1,color_pars_fragment:r1,color_pars_vertex:o1,color_vertex:a1,common:l1,cube_uv_reflection_fragment:c1,defaultnormal_vertex:h1,displacementmap_pars_vertex:u1,displacementmap_vertex:d1,emissivemap_fragment:f1,emissivemap_pars_fragment:p1,colorspace_fragment:m1,colorspace_pars_fragment:g1,envmap_fragment:x1,envmap_common_pars_fragment:v1,envmap_pars_fragment:_1,envmap_pars_vertex:y1,envmap_physical_pars_fragment:I1,envmap_vertex:M1,fog_vertex:b1,fog_pars_vertex:S1,fog_fragment:w1,fog_pars_fragment:E1,gradientmap_pars_fragment:A1,lightmap_pars_fragment:T1,lights_lambert_fragment:C1,lights_lambert_pars_fragment:R1,lights_pars_begin:P1,lights_toon_fragment:D1,lights_toon_pars_fragment:L1,lights_phong_fragment:U1,lights_phong_pars_fragment:N1,lights_physical_fragment:F1,lights_physical_pars_fragment:O1,lights_fragment_begin:B1,lights_fragment_maps:z1,lights_fragment_end:k1,logdepthbuf_fragment:V1,logdepthbuf_pars_fragment:H1,logdepthbuf_pars_vertex:G1,logdepthbuf_vertex:W1,map_fragment:X1,map_pars_fragment:q1,map_particle_fragment:Y1,map_particle_pars_fragment:Z1,metalnessmap_fragment:J1,metalnessmap_pars_fragment:K1,morphinstance_vertex:$1,morphcolor_vertex:j1,morphnormal_vertex:Q1,morphtarget_pars_vertex:ex,morphtarget_vertex:tx,normal_fragment_begin:nx,normal_fragment_maps:ix,normal_pars_fragment:sx,normal_pars_vertex:rx,normal_vertex:ox,normalmap_pars_fragment:ax,clearcoat_normal_fragment_begin:lx,clearcoat_normal_fragment_maps:cx,clearcoat_pars_fragment:hx,iridescence_pars_fragment:ux,opaque_fragment:dx,packing:fx,premultiplied_alpha_fragment:px,project_vertex:mx,dithering_fragment:gx,dithering_pars_fragment:xx,roughnessmap_fragment:vx,roughnessmap_pars_fragment:_x,shadowmap_pars_fragment:yx,shadowmap_pars_vertex:Mx,shadowmap_vertex:bx,shadowmask_pars_fragment:Sx,skinbase_vertex:wx,skinning_pars_vertex:Ex,skinning_vertex:Ax,skinnormal_vertex:Tx,specularmap_fragment:Cx,specularmap_pars_fragment:Rx,tonemapping_fragment:Px,tonemapping_pars_fragment:Ix,transmission_fragment:Dx,transmission_pars_fragment:Lx,uv_pars_fragment:Ux,uv_pars_vertex:Nx,uv_vertex:Fx,worldpos_vertex:Ox,background_vert:Bx,background_frag:zx,backgroundCube_vert:kx,backgroundCube_frag:Vx,cube_vert:Hx,cube_frag:Gx,depth_vert:Wx,depth_frag:Xx,distanceRGBA_vert:qx,distanceRGBA_frag:Yx,equirect_vert:Zx,equirect_frag:Jx,linedashed_vert:Kx,linedashed_frag:$x,meshbasic_vert:jx,meshbasic_frag:Qx,meshlambert_vert:ev,meshlambert_frag:tv,meshmatcap_vert:nv,meshmatcap_frag:iv,meshnormal_vert:sv,meshnormal_frag:rv,meshphong_vert:ov,meshphong_frag:av,meshphysical_vert:lv,meshphysical_frag:cv,meshtoon_vert:hv,meshtoon_frag:uv,points_vert:dv,points_frag:fv,shadow_vert:pv,shadow_frag:mv,sprite_vert:gv,sprite_frag:xv},Le={common:{diffuse:{value:new Ne(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ze},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ze}},envmap:{envMap:{value:null},envMapRotation:{value:new Ze},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ze}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ze}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ze},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ze},normalScale:{value:new Me(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ze},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ze}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ze}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ze}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ne(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ne(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0},uvTransform:{value:new Ze}},sprite:{diffuse:{value:new Ne(16777215)},opacity:{value:1},center:{value:new Me(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ze},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0}}},Rn={basic:{uniforms:Bt([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.fog]),vertexShader:je.meshbasic_vert,fragmentShader:je.meshbasic_frag},lambert:{uniforms:Bt([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,Le.lights,{emissive:{value:new Ne(0)}}]),vertexShader:je.meshlambert_vert,fragmentShader:je.meshlambert_frag},phong:{uniforms:Bt([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,Le.lights,{emissive:{value:new Ne(0)},specular:{value:new Ne(1118481)},shininess:{value:30}}]),vertexShader:je.meshphong_vert,fragmentShader:je.meshphong_frag},standard:{uniforms:Bt([Le.common,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.roughnessmap,Le.metalnessmap,Le.fog,Le.lights,{emissive:{value:new Ne(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:je.meshphysical_vert,fragmentShader:je.meshphysical_frag},toon:{uniforms:Bt([Le.common,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.gradientmap,Le.fog,Le.lights,{emissive:{value:new Ne(0)}}]),vertexShader:je.meshtoon_vert,fragmentShader:je.meshtoon_frag},matcap:{uniforms:Bt([Le.common,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,{matcap:{value:null}}]),vertexShader:je.meshmatcap_vert,fragmentShader:je.meshmatcap_frag},points:{uniforms:Bt([Le.points,Le.fog]),vertexShader:je.points_vert,fragmentShader:je.points_frag},dashed:{uniforms:Bt([Le.common,Le.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:je.linedashed_vert,fragmentShader:je.linedashed_frag},depth:{uniforms:Bt([Le.common,Le.displacementmap]),vertexShader:je.depth_vert,fragmentShader:je.depth_frag},normal:{uniforms:Bt([Le.common,Le.bumpmap,Le.normalmap,Le.displacementmap,{opacity:{value:1}}]),vertexShader:je.meshnormal_vert,fragmentShader:je.meshnormal_frag},sprite:{uniforms:Bt([Le.sprite,Le.fog]),vertexShader:je.sprite_vert,fragmentShader:je.sprite_frag},background:{uniforms:{uvTransform:{value:new Ze},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:je.background_vert,fragmentShader:je.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ze}},vertexShader:je.backgroundCube_vert,fragmentShader:je.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:je.cube_vert,fragmentShader:je.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:je.equirect_vert,fragmentShader:je.equirect_frag},distanceRGBA:{uniforms:Bt([Le.common,Le.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:je.distanceRGBA_vert,fragmentShader:je.distanceRGBA_frag},shadow:{uniforms:Bt([Le.lights,Le.fog,{color:{value:new Ne(0)},opacity:{value:1}}]),vertexShader:je.shadow_vert,fragmentShader:je.shadow_frag}};Rn.physical={uniforms:Bt([Rn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ze},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ze},clearcoatNormalScale:{value:new Me(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ze},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ze},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ze},sheen:{value:0},sheenColor:{value:new Ne(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ze},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ze},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ze},transmissionSamplerSize:{value:new Me},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ze},attenuationDistance:{value:0},attenuationColor:{value:new Ne(0)},specularColor:{value:new Ne(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ze},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ze},anisotropyVector:{value:new Me},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ze}}]),vertexShader:je.meshphysical_vert,fragmentShader:je.meshphysical_frag};var wh={r:0,b:0,g:0},fs=new Jt,vv=new qe;function _v(s,e,t,n,i,r,o){let a=new Ne(0),l=r===!0?0:1,c,h,d=null,u=0,f=null;function m(v){let _=v.isScene===!0?v.background:null;return _&&_.isTexture&&(_=(v.backgroundBlurriness>0?t:e).get(_)),_}function x(v){let _=!1,A=m(v);A===null?p(a,l):A&&A.isColor&&(p(A,1),_=!0);let E=s.xr.getEnvironmentBlendMode();E==="additive"?n.buffers.color.setClear(0,0,0,1,o):E==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(s.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function g(v,_){let A=m(_);A&&(A.isCubeTexture||A.mapping===os)?(h===void 0&&(h=new gt(new Mi(1,1,1),new Kt({name:"BackgroundCubeMaterial",uniforms:ds(Rn.backgroundCube.uniforms),vertexShader:Rn.backgroundCube.vertexShader,fragmentShader:Rn.backgroundCube.fragmentShader,side:Ot,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(E,P,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),fs.copy(_.backgroundRotation),fs.x*=-1,fs.y*=-1,fs.z*=-1,A.isCubeTexture&&A.isRenderTargetTexture===!1&&(fs.y*=-1,fs.z*=-1),h.material.uniforms.envMap.value=A,h.material.uniforms.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(vv.makeRotationFromEuler(fs)),h.material.toneMapped=et.getTransfer(A.colorSpace)!==at,(d!==A||u!==A.version||f!==s.toneMapping)&&(h.material.needsUpdate=!0,d=A,u=A.version,f=s.toneMapping),h.layers.enableAll(),v.unshift(h,h.geometry,h.material,0,0,null)):A&&A.isTexture&&(c===void 0&&(c=new gt(new ss(2,2),new Kt({name:"BackgroundMaterial",uniforms:ds(Rn.background.uniforms),vertexShader:Rn.background.vertexShader,fragmentShader:Rn.background.fragmentShader,side:Un,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=A,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.toneMapped=et.getTransfer(A.colorSpace)!==at,A.matrixAutoUpdate===!0&&A.updateMatrix(),c.material.uniforms.uvTransform.value.copy(A.matrix),(d!==A||u!==A.version||f!==s.toneMapping)&&(c.material.needsUpdate=!0,d=A,u=A.version,f=s.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null))}function p(v,_){v.getRGB(wh,yd(s)),n.buffers.color.setClear(wh.r,wh.g,wh.b,_,o)}function M(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(v,_=1){a.set(v),l=_,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(v){l=v,p(a,l)},render:x,addToRenderList:g,dispose:M}}function yv(s,e){let t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=u(null),r=i,o=!1;function a(b,N,B,W,j){let te=!1,ne=d(W,B,N);r!==ne&&(r=ne,c(r.object)),te=f(b,W,B,j),te&&m(b,W,B,j),j!==null&&e.update(j,s.ELEMENT_ARRAY_BUFFER),(te||o)&&(o=!1,_(b,N,B,W),j!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(j).buffer))}function l(){return s.createVertexArray()}function c(b){return s.bindVertexArray(b)}function h(b){return s.deleteVertexArray(b)}function d(b,N,B){let W=B.wireframe===!0,j=n[b.id];j===void 0&&(j={},n[b.id]=j);let te=j[N.id];te===void 0&&(te={},j[N.id]=te);let ne=te[W];return ne===void 0&&(ne=u(l()),te[W]=ne),ne}function u(b){let N=[],B=[],W=[];for(let j=0;j<t;j++)N[j]=0,B[j]=0,W[j]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:B,attributeDivisors:W,object:b,attributes:{},index:null}}function f(b,N,B,W){let j=r.attributes,te=N.attributes,ne=0,ae=B.getAttributes();for(let Q in ae)if(ae[Q].location>=0){let X=j[Q],Z=te[Q];if(Z===void 0&&(Q==="instanceMatrix"&&b.instanceMatrix&&(Z=b.instanceMatrix),Q==="instanceColor"&&b.instanceColor&&(Z=b.instanceColor)),X===void 0||X.attribute!==Z||Z&&X.data!==Z.data)return!0;ne++}return r.attributesNum!==ne||r.index!==W}function m(b,N,B,W){let j={},te=N.attributes,ne=0,ae=B.getAttributes();for(let Q in ae)if(ae[Q].location>=0){let X=te[Q];X===void 0&&(Q==="instanceMatrix"&&b.instanceMatrix&&(X=b.instanceMatrix),Q==="instanceColor"&&b.instanceColor&&(X=b.instanceColor));let Z={};Z.attribute=X,X&&X.data&&(Z.data=X.data),j[Q]=Z,ne++}r.attributes=j,r.attributesNum=ne,r.index=W}function x(){let b=r.newAttributes;for(let N=0,B=b.length;N<B;N++)b[N]=0}function g(b){p(b,0)}function p(b,N){let B=r.newAttributes,W=r.enabledAttributes,j=r.attributeDivisors;B[b]=1,W[b]===0&&(s.enableVertexAttribArray(b),W[b]=1),j[b]!==N&&(s.vertexAttribDivisor(b,N),j[b]=N)}function M(){let b=r.newAttributes,N=r.enabledAttributes;for(let B=0,W=N.length;B<W;B++)N[B]!==b[B]&&(s.disableVertexAttribArray(B),N[B]=0)}function v(b,N,B,W,j,te,ne){ne===!0?s.vertexAttribIPointer(b,N,B,j,te):s.vertexAttribPointer(b,N,B,W,j,te)}function _(b,N,B,W){x();let j=W.attributes,te=B.getAttributes(),ne=N.defaultAttributeValues;for(let ae in te){let Q=te[ae];if(Q.location>=0){let ee=j[ae];if(ee===void 0&&(ae==="instanceMatrix"&&b.instanceMatrix&&(ee=b.instanceMatrix),ae==="instanceColor"&&b.instanceColor&&(ee=b.instanceColor)),ee!==void 0){let X=ee.normalized,Z=ee.itemSize,fe=e.get(ee);if(fe===void 0)continue;let ue=fe.buffer,Se=fe.type,ge=fe.bytesPerElement,J=Se===s.INT||Se===s.UNSIGNED_INT||ee.gpuType===Aa;if(ee.isInterleavedBufferAttribute){let H=ee.data,q=H.stride,ie=ee.offset;if(H.isInstancedInterleavedBuffer){for(let ce=0;ce<Q.locationSize;ce++)p(Q.location+ce,H.meshPerAttribute);b.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=H.meshPerAttribute*H.count)}else for(let ce=0;ce<Q.locationSize;ce++)g(Q.location+ce);s.bindBuffer(s.ARRAY_BUFFER,ue);for(let ce=0;ce<Q.locationSize;ce++)v(Q.location+ce,Z/Q.locationSize,Se,X,q*ge,(ie+Z/Q.locationSize*ce)*ge,J)}else{if(ee.isInstancedBufferAttribute){for(let H=0;H<Q.locationSize;H++)p(Q.location+H,ee.meshPerAttribute);b.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=ee.meshPerAttribute*ee.count)}else for(let H=0;H<Q.locationSize;H++)g(Q.location+H);s.bindBuffer(s.ARRAY_BUFFER,ue);for(let H=0;H<Q.locationSize;H++)v(Q.location+H,Z/Q.locationSize,Se,X,Z*ge,Z/Q.locationSize*H*ge,J)}}else if(ne!==void 0){let X=ne[ae];if(X!==void 0)switch(X.length){case 2:s.vertexAttrib2fv(Q.location,X);break;case 3:s.vertexAttrib3fv(Q.location,X);break;case 4:s.vertexAttrib4fv(Q.location,X);break;default:s.vertexAttrib1fv(Q.location,X)}}}}M()}function A(){T();for(let b in n){let N=n[b];for(let B in N){let W=N[B];for(let j in W)h(W[j].object),delete W[j];delete N[B]}delete n[b]}}function E(b){if(n[b.id]===void 0)return;let N=n[b.id];for(let B in N){let W=N[B];for(let j in W)h(W[j].object),delete W[j];delete N[B]}delete n[b.id]}function P(b){for(let N in n){let B=n[N];if(B[b.id]===void 0)continue;let W=B[b.id];for(let j in W)h(W[j].object),delete W[j];delete B[b.id]}}function T(){S(),o=!0,r!==i&&(r=i,c(r.object))}function S(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:T,resetDefaultState:S,dispose:A,releaseStatesOfGeometry:E,releaseStatesOfProgram:P,initAttributes:x,enableAttribute:g,disableUnusedAttributes:M}}function Mv(s,e,t){let n;function i(c){n=c}function r(c,h){s.drawArrays(n,c,h),t.update(h,n,1)}function o(c,h,d){d!==0&&(s.drawArraysInstanced(n,c,h,d),t.update(h,n,d))}function a(c,h,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,d);let f=0;for(let m=0;m<d;m++)f+=h[m];t.update(f,n,1)}function l(c,h,d,u){if(d===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let m=0;m<c.length;m++)o(c[m],h[m],u[m]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,h,0,u,0,d);let m=0;for(let x=0;x<d;x++)m+=h[x]*u[x];t.update(m,n,1)}}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function bv(s,e,t,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let P=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(P.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(P){return!(P!==Ft&&n.convert(P)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(P){let T=P===cs&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(P!==gn&&n.convert(P)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&P!==Gt&&!T)}function l(P){if(P==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";P="mediump"}return P==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=t.logarithmicDepthBuffer===!0,u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),m=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_TEXTURE_SIZE),g=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),p=s.getParameter(s.MAX_VERTEX_ATTRIBS),M=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),v=s.getParameter(s.MAX_VARYING_VECTORS),_=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),A=m>0,E=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:M,maxVaryings:v,maxFragmentUniforms:_,vertexTextures:A,maxSamples:E}}function Sv(s){let e=this,t=null,n=0,i=!1,r=!1,o=new yn,a=new Ze,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let f=d.length!==0||u||n!==0||i;return i=u,n=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){t=h(d,u,0)},this.setState=function(d,u,f){let m=d.clippingPlanes,x=d.clipIntersection,g=d.clipShadows,p=s.get(d);if(!i||m===null||m.length===0||r&&!g)r?h(null):c();else{let M=r?0:n,v=M*4,_=p.clippingState||null;l.value=_,_=h(m,u,v,f);for(let A=0;A!==v;++A)_[A]=t[A];p.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(d,u,f,m){let x=d!==null?d.length:0,g=null;if(x!==0){if(g=l.value,m!==!0||g===null){let p=f+x*4,M=u.matrixWorldInverse;a.getNormalMatrix(M),(g===null||g.length<p)&&(g=new Float32Array(p));for(let v=0,_=f;v!==x;++v,_+=4)o.copy(d[v]).applyMatrix4(M,a),o.normal.toArray(g,_),g[_+3]=o.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,g}}function wv(s){let e=new WeakMap;function t(o,a){return a===Mr?o.mapping=zn:a===br&&(o.mapping=si),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Mr||a===br)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new oo(l.height);return c.fromEquirectangularTexture(s,o),e.set(o,c),o.addEventListener("dispose",i),t(c.texture,o.mapping)}else return null}}return o}function i(o){let a=o.target;a.removeEventListener("dispose",i);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var Ir=4,Qp=[.125,.215,.35,.446,.526,.582],gs=20,Td=new rs,em=new Ne,Cd=null,Rd=0,Pd=0,Id=!1,ms=(1+Math.sqrt(5))/2,Pr=1/ms,tm=[new F(-ms,Pr,0),new F(ms,Pr,0),new F(-Pr,0,ms),new F(Pr,0,ms),new F(0,ms,-Pr),new F(0,ms,Pr),new F(-1,1,-1),new F(1,1,-1),new F(-1,1,1),new F(1,1,1)],Ev=new F,ll=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100,r={}){let{size:o=256,position:a=Ev}=r;Cd=this._renderer.getRenderTarget(),Rd=this._renderer.getActiveCubeFace(),Pd=this._renderer.getActiveMipmapLevel(),Id=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,i,l,a),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=sm(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=im(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Cd,Rd,Pd),this._renderer.xr.enabled=Id,e.scissorTest=!1,Eh(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===zn||e.mapping===si?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Cd=this._renderer.getRenderTarget(),Rd=this._renderer.getActiveCubeFace(),Pd=this._renderer.getActiveMipmapLevel(),Id=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:_t,minFilter:_t,generateMipmaps:!1,type:cs,format:Ft,colorSpace:yi,depthBuffer:!1},i=nm(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=nm(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Av(r)),this._blurMaterial=Tv(r,e,t)}return i}_compileMaterial(e){let t=new gt(this._lodPlanes[0],e);this._renderer.compile(t,Td)}_sceneToCubeUV(e,t,n,i,r){let l=new bt(90,1,t,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],d=this._renderer,u=d.autoClear,f=d.toneMapping;d.getClearColor(em),d.toneMapping=Bn,d.autoClear=!1,d.state.buffers.depth.getReversed()&&(d.setRenderTarget(i),d.clearDepth(),d.setRenderTarget(null));let x=new wn({name:"PMREM.Background",side:Ot,depthWrite:!1,depthTest:!1}),g=new gt(new Mi,x),p=!1,M=e.background;M?M.isColor&&(x.color.copy(M),e.background=null,p=!0):(x.color.copy(em),p=!0);for(let v=0;v<6;v++){let _=v%3;_===0?(l.up.set(0,c[v],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[v],r.y,r.z)):_===1?(l.up.set(0,0,c[v]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[v],r.z)):(l.up.set(0,c[v],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[v]));let A=this._cubeSize;Eh(i,_*A,v>2?A:0,A,A),d.setRenderTarget(i),p&&d.render(g,l),d.render(e,l)}g.geometry.dispose(),g.material.dispose(),d.toneMapping=f,d.autoClear=u,e.background=M}_textureToCubeUV(e,t){let n=this._renderer,i=e.mapping===zn||e.mapping===si;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=sm()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=im());let r=i?this._cubemapMaterial:this._equirectMaterial,o=new gt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let l=this._cubeSize;Eh(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(o,Td)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let i=this._lodPlanes.length;for(let r=1;r<i;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=tm[(i-r-1)%tm.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,i,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,i,"latitudinal",r),this._halfBlur(o,e,n,n,i,"longitudinal",r)}_halfBlur(e,t,n,i,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,d=new gt(this._lodPlanes[i],c),u=c.uniforms,f=this._sizeLods[n]-1,m=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*gs-1),x=r/m,g=isFinite(r)?1+Math.floor(h*x):gs;g>gs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${gs}`);let p=[],M=0;for(let P=0;P<gs;++P){let T=P/x,S=Math.exp(-T*T/2);p.push(S),P===0?M+=S:P<g&&(M+=2*S)}for(let P=0;P<p.length;P++)p[P]=p[P]/M;u.envMap.value=e.texture,u.samples.value=g,u.weights.value=p,u.latitudinal.value=o==="latitudinal",a&&(u.poleAxis.value=a);let{_lodMax:v}=this;u.dTheta.value=m,u.mipInt.value=v-n;let _=this._sizeLods[i],A=3*_*(i>v-Ir?i-v+Ir:0),E=4*(this._cubeSize-_);Eh(t,A,E,3*_,2*_),l.setRenderTarget(t),l.render(d,Td)}};function Av(s){let e=[],t=[],n=[],i=s,r=s-Ir+1+Qp.length;for(let o=0;o<r;o++){let a=Math.pow(2,i);t.push(a);let l=1/a;o>s-Ir?l=Qp[o-s+Ir-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),h=-c,d=1+c,u=[h,h,d,h,d,d,h,h,d,d,h,d],f=6,m=6,x=3,g=2,p=1,M=new Float32Array(x*m*f),v=new Float32Array(g*m*f),_=new Float32Array(p*m*f);for(let E=0;E<f;E++){let P=E%3*2/3-1,T=E>2?0:-1,S=[P,T,0,P+2/3,T,0,P+2/3,T+1,0,P,T,0,P+2/3,T+1,0,P,T+1,0];M.set(S,x*m*E),v.set(u,g*m*E);let b=[E,E,E,E,E,E];_.set(b,p*m*E)}let A=new Ke;A.setAttribute("position",new st(M,x)),A.setAttribute("uv",new st(v,g)),A.setAttribute("faceIndex",new st(_,p)),e.push(A),i>Ir&&i--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function nm(s,e,t){let n=new ln(s,e,t);return n.texture.mapping=os,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Eh(s,e,t,n,i){s.viewport.set(e,t,n,i),s.scissor.set(e,t,n,i)}function Tv(s,e,t){let n=new Float32Array(gs),i=new F(0,1,0);return new Kt({name:"SphericalGaussianBlur",defines:{n:gs,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Vd(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:On,depthTest:!1,depthWrite:!1})}function im(){return new Kt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Vd(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:On,depthTest:!1,depthWrite:!1})}function sm(){return new Kt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Vd(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:On,depthTest:!1,depthWrite:!1})}function Vd(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function Cv(s){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===Mr||l===br,h=l===zn||l===si;if(c||h){let d=e.get(a),u=d!==void 0?d.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==u)return t===null&&(t=new ll(s)),d=c?t.fromEquirectangular(a,d):t.fromCubemap(a,d),d.texture.pmremVersion=a.pmremVersion,e.set(a,d),d.texture;if(d!==void 0)return d.texture;{let f=a.image;return c&&f&&f.height>0||h&&f&&i(f)?(t===null&&(t=new ll(s)),d=c?t.fromEquirectangular(a):t.fromCubemap(a),d.texture.pmremVersion=a.pmremVersion,e.set(a,d),a.addEventListener("dispose",r),d.texture):null}}}return a}function i(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function Rv(s){let e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let i=t(n);return i===null&&Ys("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function Pv(s,e,t,n){let i={},r=new WeakMap;function o(d){let u=d.target;u.index!==null&&e.remove(u.index);for(let m in u.attributes)e.remove(u.attributes[m]);u.removeEventListener("dispose",o),delete i[u.id];let f=r.get(u);f&&(e.remove(f),r.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,t.memory.geometries--}function a(d,u){return i[u.id]===!0||(u.addEventListener("dispose",o),i[u.id]=!0,t.memory.geometries++),u}function l(d){let u=d.attributes;for(let f in u)e.update(u[f],s.ARRAY_BUFFER)}function c(d){let u=[],f=d.index,m=d.attributes.position,x=0;if(f!==null){let M=f.array;x=f.version;for(let v=0,_=M.length;v<_;v+=3){let A=M[v+0],E=M[v+1],P=M[v+2];u.push(A,E,E,P,P,A)}}else if(m!==void 0){let M=m.array;x=m.version;for(let v=0,_=M.length/3-1;v<_;v+=3){let A=v+0,E=v+1,P=v+2;u.push(A,E,E,P,P,A)}}else return;let g=new(vd(u)?Ks:Js)(u,1);g.version=x;let p=r.get(d);p&&e.remove(p),r.set(d,g)}function h(d){let u=r.get(d);if(u){let f=d.index;f!==null&&u.version<f.version&&c(d)}else c(d);return r.get(d)}return{get:a,update:l,getWireframeAttribute:h}}function Iv(s,e,t){let n;function i(u){n=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function l(u,f){s.drawElements(n,f,r,u*o),t.update(f,n,1)}function c(u,f,m){m!==0&&(s.drawElementsInstanced(n,f,r,u*o,m),t.update(f,n,m))}function h(u,f,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,u,0,m);let g=0;for(let p=0;p<m;p++)g+=f[p];t.update(g,n,1)}function d(u,f,m,x){if(m===0)return;let g=e.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<u.length;p++)c(u[p]/o,f[p],x[p]);else{g.multiDrawElementsInstancedWEBGL(n,f,0,r,u,0,x,0,m);let p=0;for(let M=0;M<m;M++)p+=f[M]*x[M];t.update(p,n,1)}}this.setMode=i,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=d}function Dv(s){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case s.TRIANGLES:t.triangles+=a*(r/3);break;case s.LINES:t.lines+=a*(r/2);break;case s.LINE_STRIP:t.lines+=a*(r-1);break;case s.LINE_LOOP:t.lines+=a*r;break;case s.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function Lv(s,e,t){let n=new WeakMap,i=new tt;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=h!==void 0?h.length:0,u=n.get(a);if(u===void 0||u.count!==d){let S=function(){P.dispose(),n.delete(a),a.removeEventListener("dispose",S)};u!==void 0&&u.texture.dispose();let f=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],M=a.morphAttributes.color||[],v=0;f===!0&&(v=1),m===!0&&(v=2),x===!0&&(v=3);let _=a.attributes.position.count*v,A=1;_>e.maxTextureSize&&(A=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let E=new Float32Array(_*A*4*d),P=new Ji(E,_,A,d);P.type=Gt,P.needsUpdate=!0;let T=v*4;for(let b=0;b<d;b++){let N=g[b],B=p[b],W=M[b],j=_*A*4*b;for(let te=0;te<N.count;te++){let ne=te*T;f===!0&&(i.fromBufferAttribute(N,te),E[j+ne+0]=i.x,E[j+ne+1]=i.y,E[j+ne+2]=i.z,E[j+ne+3]=0),m===!0&&(i.fromBufferAttribute(B,te),E[j+ne+4]=i.x,E[j+ne+5]=i.y,E[j+ne+6]=i.z,E[j+ne+7]=0),x===!0&&(i.fromBufferAttribute(W,te),E[j+ne+8]=i.x,E[j+ne+9]=i.y,E[j+ne+10]=i.z,E[j+ne+11]=W.itemSize===4?i.w:1)}}u={count:d,texture:P,size:new Me(_,A)},n.set(a,u),a.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",o.morphTexture,t);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];let m=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(s,"morphTargetBaseInfluence",m),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(s,"morphTargetsTextureSize",u.size)}return{update:r}}function Uv(s,e,t,n){let i=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,d=e.get(l,h);if(i.get(d)!==c&&(e.update(d),i.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),i.get(l)!==c&&(t.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,s.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){let u=l.skeleton;i.get(u)!==c&&(u.update(),i.set(u,c))}return d}function o(){i=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:o}}var Sm=new mt,rm=new er(1,1),wm=new Ji,Em=new Qn,Am=new bi,om=[],am=[],lm=new Float32Array(16),cm=new Float32Array(9),hm=new Float32Array(4);function Lr(s,e,t){let n=s[0];if(n<=0||n>0)return s;let i=e*t,r=om[i];if(r===void 0&&(r=new Float32Array(i),om[i]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,s[o].toArray(r,a)}return r}function At(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function Tt(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function Th(s,e){let t=am[e];t===void 0&&(t=new Int32Array(e),am[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function Nv(s,e){let t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function Fv(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(At(t,e))return;s.uniform2fv(this.addr,e),Tt(t,e)}}function Ov(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(At(t,e))return;s.uniform3fv(this.addr,e),Tt(t,e)}}function Bv(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(At(t,e))return;s.uniform4fv(this.addr,e),Tt(t,e)}}function zv(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(At(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),Tt(t,e)}else{if(At(t,n))return;hm.set(n),s.uniformMatrix2fv(this.addr,!1,hm),Tt(t,n)}}function kv(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(At(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),Tt(t,e)}else{if(At(t,n))return;cm.set(n),s.uniformMatrix3fv(this.addr,!1,cm),Tt(t,n)}}function Vv(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(At(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),Tt(t,e)}else{if(At(t,n))return;lm.set(n),s.uniformMatrix4fv(this.addr,!1,lm),Tt(t,n)}}function Hv(s,e){let t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function Gv(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(At(t,e))return;s.uniform2iv(this.addr,e),Tt(t,e)}}function Wv(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(At(t,e))return;s.uniform3iv(this.addr,e),Tt(t,e)}}function Xv(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(At(t,e))return;s.uniform4iv(this.addr,e),Tt(t,e)}}function qv(s,e){let t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function Yv(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(At(t,e))return;s.uniform2uiv(this.addr,e),Tt(t,e)}}function Zv(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(At(t,e))return;s.uniform3uiv(this.addr,e),Tt(t,e)}}function Jv(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(At(t,e))return;s.uniform4uiv(this.addr,e),Tt(t,e)}}function Kv(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(rm.compareFunction=Mh,r=rm):r=Sm,t.setTexture2D(e||r,i)}function $v(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||Em,i)}function jv(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||Am,i)}function Qv(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||wm,i)}function e_(s){switch(s){case 5126:return Nv;case 35664:return Fv;case 35665:return Ov;case 35666:return Bv;case 35674:return zv;case 35675:return kv;case 35676:return Vv;case 5124:case 35670:return Hv;case 35667:case 35671:return Gv;case 35668:case 35672:return Wv;case 35669:case 35673:return Xv;case 5125:return qv;case 36294:return Yv;case 36295:return Zv;case 36296:return Jv;case 35678:case 36198:case 36298:case 36306:case 35682:return Kv;case 35679:case 36299:case 36307:return $v;case 35680:case 36300:case 36308:case 36293:return jv;case 36289:case 36303:case 36311:case 36292:return Qv}}function t_(s,e){s.uniform1fv(this.addr,e)}function n_(s,e){let t=Lr(e,this.size,2);s.uniform2fv(this.addr,t)}function i_(s,e){let t=Lr(e,this.size,3);s.uniform3fv(this.addr,t)}function s_(s,e){let t=Lr(e,this.size,4);s.uniform4fv(this.addr,t)}function r_(s,e){let t=Lr(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function o_(s,e){let t=Lr(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function a_(s,e){let t=Lr(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function l_(s,e){s.uniform1iv(this.addr,e)}function c_(s,e){s.uniform2iv(this.addr,e)}function h_(s,e){s.uniform3iv(this.addr,e)}function u_(s,e){s.uniform4iv(this.addr,e)}function d_(s,e){s.uniform1uiv(this.addr,e)}function f_(s,e){s.uniform2uiv(this.addr,e)}function p_(s,e){s.uniform3uiv(this.addr,e)}function m_(s,e){s.uniform4uiv(this.addr,e)}function g_(s,e,t){let n=this.cache,i=e.length,r=Th(t,i);At(n,r)||(s.uniform1iv(this.addr,r),Tt(n,r));for(let o=0;o!==i;++o)t.setTexture2D(e[o]||Sm,r[o])}function x_(s,e,t){let n=this.cache,i=e.length,r=Th(t,i);At(n,r)||(s.uniform1iv(this.addr,r),Tt(n,r));for(let o=0;o!==i;++o)t.setTexture3D(e[o]||Em,r[o])}function v_(s,e,t){let n=this.cache,i=e.length,r=Th(t,i);At(n,r)||(s.uniform1iv(this.addr,r),Tt(n,r));for(let o=0;o!==i;++o)t.setTextureCube(e[o]||Am,r[o])}function __(s,e,t){let n=this.cache,i=e.length,r=Th(t,i);At(n,r)||(s.uniform1iv(this.addr,r),Tt(n,r));for(let o=0;o!==i;++o)t.setTexture2DArray(e[o]||wm,r[o])}function y_(s){switch(s){case 5126:return t_;case 35664:return n_;case 35665:return i_;case 35666:return s_;case 35674:return r_;case 35675:return o_;case 35676:return a_;case 5124:case 35670:return l_;case 35667:case 35671:return c_;case 35668:case 35672:return h_;case 35669:case 35673:return u_;case 5125:return d_;case 36294:return f_;case 36295:return p_;case 36296:return m_;case 35678:case 36198:case 36298:case 36306:case 35682:return g_;case 35679:case 36299:case 36307:return x_;case 35680:case 36300:case 36308:case 36293:return v_;case 36289:case 36303:case 36311:case 36292:return __}}var Ld=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=e_(t.type)}},Ud=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=y_(t.type)}},Nd=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let r=0,o=i.length;r!==o;++r){let a=i[r];a.setValue(e,t[a.id],n)}}},Dd=/(\w+)(\])?(\[|\.)?/g;function um(s,e){s.seq.push(e),s.map[e.id]=e}function M_(s,e,t){let n=s.name,i=n.length;for(Dd.lastIndex=0;;){let r=Dd.exec(n),o=Dd.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===i){um(t,c===void 0?new Ld(a,s,e):new Ud(a,s,e));break}else{let d=t.map[a];d===void 0&&(d=new Nd(a),um(t,d)),t=d}}}var Dr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let r=e.getActiveUniform(t,i),o=e.getUniformLocation(t,r.name);M_(r,o,this)}}setValue(e,t,n,i){let r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,r=e.length;i!==r;++i){let o=e[i];o.id in t&&n.push(o)}return n}};function dm(s,e,t){let n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}var b_=37297,S_=0;function w_(s,e){let t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=i;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var fm=new Ze;function E_(s){et._getMatrix(fm,et.workingColorSpace,s);let e=`mat3( ${fm.elements.map(t=>t.toFixed(4))} )`;switch(et.getTransfer(s)){case Ws:return[e,"LinearTransferOETF"];case at:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function pm(s,e,t){let n=s.getShaderParameter(e,s.COMPILE_STATUS),r=(s.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+w_(s.getShaderSource(e),a)}else return r}function A_(s,e){let t=E_(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function T_(s,e){let t;switch(e){case Ku:t="Linear";break;case $u:t="Reinhard";break;case ju:t="Cineon";break;case Qu:t="ACESFilmic";break;case td:t="AgX";break;case nd:t="Neutral";break;case ed:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Ah=new F;function C_(){et.getLuminanceCoefficients(Ah);let s=Ah.x.toFixed(4),e=Ah.y.toFixed(4),t=Ah.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function R_(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(al).join(`
`)}function P_(s){let e=[];for(let t in s){let n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function I_(s,e){let t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(e,i),o=r.name,a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:s.getAttribLocation(e,o),locationSize:a}}return t}function al(s){return s!==""}function mm(s,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function gm(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var D_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Fd(s){return s.replace(D_,U_)}var L_=new Map;function U_(s,e){let t=je[e];if(t===void 0){let n=L_.get(e);if(n!==void 0)t=je[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Fd(t)}var N_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function xm(s){return s.replace(N_,F_)}function F_(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function vm(s){let e=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?e+=`
#define HIGH_PRECISION`:s.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function O_(s){let e="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===ch?e="SHADOWMAP_TYPE_PCF":s.shadowMapType===Ru?e="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===Tn&&(e="SHADOWMAP_TYPE_VSM"),e}function B_(s){let e="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case zn:case si:e="ENVMAP_TYPE_CUBE";break;case os:e="ENVMAP_TYPE_CUBE_UV";break}return e}function z_(s){let e="ENVMAP_MODE_REFLECTION";return s.envMap&&s.envMapMode===si&&(e="ENVMAP_MODE_REFRACTION"),e}function k_(s){let e="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case yr:e="ENVMAP_BLENDING_MULTIPLY";break;case Zu:e="ENVMAP_BLENDING_MIX";break;case Ju:e="ENVMAP_BLENDING_ADD";break}return e}function V_(s){let e=s.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function H_(s,e,t,n){let i=s.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=O_(t),c=B_(t),h=z_(t),d=k_(t),u=V_(t),f=R_(t),m=P_(r),x=i.createProgram(),g,p,M=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(al).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(al).join(`
`),p.length>0&&(p+=`
`)):(g=[vm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(al).join(`
`),p=[vm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Bn?"#define TONE_MAPPING":"",t.toneMapping!==Bn?je.tonemapping_pars_fragment:"",t.toneMapping!==Bn?T_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",je.colorspace_pars_fragment,A_("linearToOutputTexel",t.outputColorSpace),C_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(al).join(`
`)),o=Fd(o),o=mm(o,t),o=gm(o,t),a=Fd(a),a=mm(a,t),a=gm(a,t),o=xm(o),a=xm(a),t.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,g=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",t.glslVersion===bh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===bh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let v=M+g+o,_=M+p+a,A=dm(i,i.VERTEX_SHADER,v),E=dm(i,i.FRAGMENT_SHADER,_);i.attachShader(x,A),i.attachShader(x,E),t.index0AttributeName!==void 0?i.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(x,0,"position"),i.linkProgram(x);function P(N){if(s.debug.checkShaderErrors){let B=i.getProgramInfoLog(x)||"",W=i.getShaderInfoLog(A)||"",j=i.getShaderInfoLog(E)||"",te=B.trim(),ne=W.trim(),ae=j.trim(),Q=!0,ee=!0;if(i.getProgramParameter(x,i.LINK_STATUS)===!1)if(Q=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,x,A,E);else{let X=pm(i,A,"vertex"),Z=pm(i,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(x,i.VALIDATE_STATUS)+`

Material Name: `+N.name+`
Material Type: `+N.type+`

Program Info Log: `+te+`
`+X+`
`+Z)}else te!==""?console.warn("THREE.WebGLProgram: Program Info Log:",te):(ne===""||ae==="")&&(ee=!1);ee&&(N.diagnostics={runnable:Q,programLog:te,vertexShader:{log:ne,prefix:g},fragmentShader:{log:ae,prefix:p}})}i.deleteShader(A),i.deleteShader(E),T=new Dr(i,x),S=I_(i,x)}let T;this.getUniforms=function(){return T===void 0&&P(this),T};let S;this.getAttributes=function(){return S===void 0&&P(this),S};let b=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=i.getProgramParameter(x,b_)),b},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=S_++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=A,this.fragmentShader=E,this}var G_=0,Od=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Bd(e),t.set(e,n)),n}},Bd=class{constructor(e){this.id=G_++,this.code=e,this.usedTimes=0}};function W_(s,e,t,n,i,r,o){let a=new Ki,l=new Od,c=new Set,h=[],d=i.logarithmicDepthBuffer,u=i.vertexTextures,f=i.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(S){return c.add(S),S===0?"uv":`uv${S}`}function g(S,b,N,B,W){let j=B.fog,te=W.geometry,ne=S.isMeshStandardMaterial?B.environment:null,ae=(S.isMeshStandardMaterial?t:e).get(S.envMap||ne),Q=ae&&ae.mapping===os?ae.image.height:null,ee=m[S.type];S.precision!==null&&(f=i.getMaxPrecision(S.precision),f!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",f,"instead."));let X=te.morphAttributes.position||te.morphAttributes.normal||te.morphAttributes.color,Z=X!==void 0?X.length:0,fe=0;te.morphAttributes.position!==void 0&&(fe=1),te.morphAttributes.normal!==void 0&&(fe=2),te.morphAttributes.color!==void 0&&(fe=3);let ue,Se,ge,J;if(ee){let rt=Rn[ee];ue=rt.vertexShader,Se=rt.fragmentShader}else ue=S.vertexShader,Se=S.fragmentShader,l.update(S),ge=l.getVertexShaderID(S),J=l.getFragmentShaderID(S);let H=s.getRenderTarget(),q=s.state.buffers.depth.getReversed(),ie=W.isInstancedMesh===!0,ce=W.isBatchedMesh===!0,Re=!!S.map,Pe=!!S.matcap,L=!!ae,D=!!S.aoMap,U=!!S.lightMap,O=!!S.bumpMap,z=!!S.normalMap,se=!!S.displacementMap,Y=!!S.emissiveMap,re=!!S.metalnessMap,Ee=!!S.roughnessMap,Fe=S.anisotropy>0,R=S.clearcoat>0,w=S.dispersion>0,y=S.iridescence>0,I=S.sheen>0,k=S.transmission>0,G=Fe&&!!S.anisotropyMap,pe=R&&!!S.clearcoatMap,he=R&&!!S.clearcoatNormalMap,Ae=R&&!!S.clearcoatRoughnessMap,me=y&&!!S.iridescenceMap,de=y&&!!S.iridescenceThicknessMap,ve=I&&!!S.sheenColorMap,_e=I&&!!S.sheenRoughnessMap,Te=!!S.specularMap,Ce=!!S.specularColorMap,ke=!!S.specularIntensityMap,V=k&&!!S.transmissionMap,ye=k&&!!S.thicknessMap,we=!!S.gradientMap,De=!!S.alphaMap,be=S.alphaTest>0,xe=!!S.alphaHash,Oe=!!S.extensions,Je=Bn;S.toneMapped&&(H===null||H.isXRRenderTarget===!0)&&(Je=s.toneMapping);let ht={shaderID:ee,shaderType:S.type,shaderName:S.name,vertexShader:ue,fragmentShader:Se,defines:S.defines,customVertexShaderID:ge,customFragmentShaderID:J,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:f,batching:ce,batchingColor:ce&&W._colorsTexture!==null,instancing:ie,instancingColor:ie&&W.instanceColor!==null,instancingMorph:ie&&W.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:H===null?s.outputColorSpace:H.isXRRenderTarget===!0?H.texture.colorSpace:yi,alphaToCoverage:!!S.alphaToCoverage,map:Re,matcap:Pe,envMap:L,envMapMode:L&&ae.mapping,envMapCubeUVHeight:Q,aoMap:D,lightMap:U,bumpMap:O,normalMap:z,displacementMap:u&&se,emissiveMap:Y,normalMapObjectSpace:z&&S.normalMapType===cd,normalMapTangentSpace:z&&S.normalMapType===ri,metalnessMap:re,roughnessMap:Ee,anisotropy:Fe,anisotropyMap:G,clearcoat:R,clearcoatMap:pe,clearcoatNormalMap:he,clearcoatRoughnessMap:Ae,dispersion:w,iridescence:y,iridescenceMap:me,iridescenceThicknessMap:de,sheen:I,sheenColorMap:ve,sheenRoughnessMap:_e,specularMap:Te,specularColorMap:Ce,specularIntensityMap:ke,transmission:k,transmissionMap:V,thicknessMap:ye,gradientMap:we,opaque:S.transparent===!1&&S.blending===xi&&S.alphaToCoverage===!1,alphaMap:De,alphaTest:be,alphaHash:xe,combine:S.combine,mapUv:Re&&x(S.map.channel),aoMapUv:D&&x(S.aoMap.channel),lightMapUv:U&&x(S.lightMap.channel),bumpMapUv:O&&x(S.bumpMap.channel),normalMapUv:z&&x(S.normalMap.channel),displacementMapUv:se&&x(S.displacementMap.channel),emissiveMapUv:Y&&x(S.emissiveMap.channel),metalnessMapUv:re&&x(S.metalnessMap.channel),roughnessMapUv:Ee&&x(S.roughnessMap.channel),anisotropyMapUv:G&&x(S.anisotropyMap.channel),clearcoatMapUv:pe&&x(S.clearcoatMap.channel),clearcoatNormalMapUv:he&&x(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ae&&x(S.clearcoatRoughnessMap.channel),iridescenceMapUv:me&&x(S.iridescenceMap.channel),iridescenceThicknessMapUv:de&&x(S.iridescenceThicknessMap.channel),sheenColorMapUv:ve&&x(S.sheenColorMap.channel),sheenRoughnessMapUv:_e&&x(S.sheenRoughnessMap.channel),specularMapUv:Te&&x(S.specularMap.channel),specularColorMapUv:Ce&&x(S.specularColorMap.channel),specularIntensityMapUv:ke&&x(S.specularIntensityMap.channel),transmissionMapUv:V&&x(S.transmissionMap.channel),thicknessMapUv:ye&&x(S.thicknessMap.channel),alphaMapUv:De&&x(S.alphaMap.channel),vertexTangents:!!te.attributes.tangent&&(z||Fe),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!te.attributes.color&&te.attributes.color.itemSize===4,pointsUvs:W.isPoints===!0&&!!te.attributes.uv&&(Re||De),fog:!!j,useFog:S.fog===!0,fogExp2:!!j&&j.isFogExp2,flatShading:S.flatShading===!0&&S.wireframe===!1,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:q,skinning:W.isSkinnedMesh===!0,morphTargets:te.morphAttributes.position!==void 0,morphNormals:te.morphAttributes.normal!==void 0,morphColors:te.morphAttributes.color!==void 0,morphTargetsCount:Z,morphTextureStride:fe,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:s.shadowMap.enabled&&N.length>0,shadowMapType:s.shadowMap.type,toneMapping:Je,decodeVideoTexture:Re&&S.map.isVideoTexture===!0&&et.getTransfer(S.map.colorSpace)===at,decodeVideoTextureEmissive:Y&&S.emissiveMap.isVideoTexture===!0&&et.getTransfer(S.emissiveMap.colorSpace)===at,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===Cn,flipSided:S.side===Ot,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:Oe&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Oe&&S.extensions.multiDraw===!0||ce)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return ht.vertexUv1s=c.has(1),ht.vertexUv2s=c.has(2),ht.vertexUv3s=c.has(3),c.clear(),ht}function p(S){let b=[];if(S.shaderID?b.push(S.shaderID):(b.push(S.customVertexShaderID),b.push(S.customFragmentShaderID)),S.defines!==void 0)for(let N in S.defines)b.push(N),b.push(S.defines[N]);return S.isRawShaderMaterial===!1&&(M(b,S),v(b,S),b.push(s.outputColorSpace)),b.push(S.customProgramCacheKey),b.join()}function M(S,b){S.push(b.precision),S.push(b.outputColorSpace),S.push(b.envMapMode),S.push(b.envMapCubeUVHeight),S.push(b.mapUv),S.push(b.alphaMapUv),S.push(b.lightMapUv),S.push(b.aoMapUv),S.push(b.bumpMapUv),S.push(b.normalMapUv),S.push(b.displacementMapUv),S.push(b.emissiveMapUv),S.push(b.metalnessMapUv),S.push(b.roughnessMapUv),S.push(b.anisotropyMapUv),S.push(b.clearcoatMapUv),S.push(b.clearcoatNormalMapUv),S.push(b.clearcoatRoughnessMapUv),S.push(b.iridescenceMapUv),S.push(b.iridescenceThicknessMapUv),S.push(b.sheenColorMapUv),S.push(b.sheenRoughnessMapUv),S.push(b.specularMapUv),S.push(b.specularColorMapUv),S.push(b.specularIntensityMapUv),S.push(b.transmissionMapUv),S.push(b.thicknessMapUv),S.push(b.combine),S.push(b.fogExp2),S.push(b.sizeAttenuation),S.push(b.morphTargetsCount),S.push(b.morphAttributeCount),S.push(b.numDirLights),S.push(b.numPointLights),S.push(b.numSpotLights),S.push(b.numSpotLightMaps),S.push(b.numHemiLights),S.push(b.numRectAreaLights),S.push(b.numDirLightShadows),S.push(b.numPointLightShadows),S.push(b.numSpotLightShadows),S.push(b.numSpotLightShadowsWithMaps),S.push(b.numLightProbes),S.push(b.shadowMapType),S.push(b.toneMapping),S.push(b.numClippingPlanes),S.push(b.numClipIntersection),S.push(b.depthPacking)}function v(S,b){a.disableAll(),b.supportsVertexTextures&&a.enable(0),b.instancing&&a.enable(1),b.instancingColor&&a.enable(2),b.instancingMorph&&a.enable(3),b.matcap&&a.enable(4),b.envMap&&a.enable(5),b.normalMapObjectSpace&&a.enable(6),b.normalMapTangentSpace&&a.enable(7),b.clearcoat&&a.enable(8),b.iridescence&&a.enable(9),b.alphaTest&&a.enable(10),b.vertexColors&&a.enable(11),b.vertexAlphas&&a.enable(12),b.vertexUv1s&&a.enable(13),b.vertexUv2s&&a.enable(14),b.vertexUv3s&&a.enable(15),b.vertexTangents&&a.enable(16),b.anisotropy&&a.enable(17),b.alphaHash&&a.enable(18),b.batching&&a.enable(19),b.dispersion&&a.enable(20),b.batchingColor&&a.enable(21),b.gradientMap&&a.enable(22),S.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),S.push(a.mask)}function _(S){let b=m[S.type],N;if(b){let B=Rn[b];N=Md.clone(B.uniforms)}else N=S.uniforms;return N}function A(S,b){let N;for(let B=0,W=h.length;B<W;B++){let j=h[B];if(j.cacheKey===b){N=j,++N.usedTimes;break}}return N===void 0&&(N=new H_(s,b,S,r),h.push(N)),N}function E(S){if(--S.usedTimes===0){let b=h.indexOf(S);h[b]=h[h.length-1],h.pop(),S.destroy()}}function P(S){l.remove(S)}function T(){l.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:_,acquireProgram:A,releaseProgram:E,releaseShaderCache:P,programs:h,dispose:T}}function X_(){let s=new WeakMap;function e(o){return s.has(o)}function t(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,l){s.get(o)[a]=l}function r(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:r}}function q_(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function _m(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function ym(){let s=[],e=0,t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function o(d,u,f,m,x,g){let p=s[e];return p===void 0?(p={id:d.id,object:d,geometry:u,material:f,groupOrder:m,renderOrder:d.renderOrder,z:x,group:g},s[e]=p):(p.id=d.id,p.object=d,p.geometry=u,p.material=f,p.groupOrder=m,p.renderOrder=d.renderOrder,p.z=x,p.group=g),e++,p}function a(d,u,f,m,x,g){let p=o(d,u,f,m,x,g);f.transmission>0?n.push(p):f.transparent===!0?i.push(p):t.push(p)}function l(d,u,f,m,x,g){let p=o(d,u,f,m,x,g);f.transmission>0?n.unshift(p):f.transparent===!0?i.unshift(p):t.unshift(p)}function c(d,u){t.length>1&&t.sort(d||q_),n.length>1&&n.sort(u||_m),i.length>1&&i.sort(u||_m)}function h(){for(let d=e,u=s.length;d<u;d++){let f=s[d];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:a,unshift:l,finish:h,sort:c}}function Y_(){let s=new WeakMap;function e(n,i){let r=s.get(n),o;return r===void 0?(o=new ym,s.set(n,[o])):i>=r.length?(o=new ym,r.push(o)):o=r[i],o}function t(){s=new WeakMap}return{get:e,dispose:t}}function Z_(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new F,color:new Ne};break;case"SpotLight":t={position:new F,direction:new F,color:new Ne,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new F,color:new Ne,distance:0,decay:0};break;case"HemisphereLight":t={direction:new F,skyColor:new Ne,groundColor:new Ne};break;case"RectAreaLight":t={color:new Ne,position:new F,halfWidth:new F,halfHeight:new F};break}return s[e.id]=t,t}}}function J_(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Me};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Me};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Me,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}var K_=0;function $_(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function j_(s){let e=new Z_,t=J_(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new F);let i=new F,r=new qe,o=new qe;function a(c){let h=0,d=0,u=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let f=0,m=0,x=0,g=0,p=0,M=0,v=0,_=0,A=0,E=0,P=0;c.sort($_);for(let S=0,b=c.length;S<b;S++){let N=c[S],B=N.color,W=N.intensity,j=N.distance,te=N.shadow&&N.shadow.map?N.shadow.map.texture:null;if(N.isAmbientLight)h+=B.r*W,d+=B.g*W,u+=B.b*W;else if(N.isLightProbe){for(let ne=0;ne<9;ne++)n.probe[ne].addScaledVector(N.sh.coefficients[ne],W);P++}else if(N.isDirectionalLight){let ne=e.get(N);if(ne.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let ae=N.shadow,Q=t.get(N);Q.shadowIntensity=ae.intensity,Q.shadowBias=ae.bias,Q.shadowNormalBias=ae.normalBias,Q.shadowRadius=ae.radius,Q.shadowMapSize=ae.mapSize,n.directionalShadow[f]=Q,n.directionalShadowMap[f]=te,n.directionalShadowMatrix[f]=N.shadow.matrix,M++}n.directional[f]=ne,f++}else if(N.isSpotLight){let ne=e.get(N);ne.position.setFromMatrixPosition(N.matrixWorld),ne.color.copy(B).multiplyScalar(W),ne.distance=j,ne.coneCos=Math.cos(N.angle),ne.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),ne.decay=N.decay,n.spot[x]=ne;let ae=N.shadow;if(N.map&&(n.spotLightMap[A]=N.map,A++,ae.updateMatrices(N),N.castShadow&&E++),n.spotLightMatrix[x]=ae.matrix,N.castShadow){let Q=t.get(N);Q.shadowIntensity=ae.intensity,Q.shadowBias=ae.bias,Q.shadowNormalBias=ae.normalBias,Q.shadowRadius=ae.radius,Q.shadowMapSize=ae.mapSize,n.spotShadow[x]=Q,n.spotShadowMap[x]=te,_++}x++}else if(N.isRectAreaLight){let ne=e.get(N);ne.color.copy(B).multiplyScalar(W),ne.halfWidth.set(N.width*.5,0,0),ne.halfHeight.set(0,N.height*.5,0),n.rectArea[g]=ne,g++}else if(N.isPointLight){let ne=e.get(N);if(ne.color.copy(N.color).multiplyScalar(N.intensity),ne.distance=N.distance,ne.decay=N.decay,N.castShadow){let ae=N.shadow,Q=t.get(N);Q.shadowIntensity=ae.intensity,Q.shadowBias=ae.bias,Q.shadowNormalBias=ae.normalBias,Q.shadowRadius=ae.radius,Q.shadowMapSize=ae.mapSize,Q.shadowCameraNear=ae.camera.near,Q.shadowCameraFar=ae.camera.far,n.pointShadow[m]=Q,n.pointShadowMap[m]=te,n.pointShadowMatrix[m]=N.shadow.matrix,v++}n.point[m]=ne,m++}else if(N.isHemisphereLight){let ne=e.get(N);ne.skyColor.copy(N.color).multiplyScalar(W),ne.groundColor.copy(N.groundColor).multiplyScalar(W),n.hemi[p]=ne,p++}}g>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Le.LTC_FLOAT_1,n.rectAreaLTC2=Le.LTC_FLOAT_2):(n.rectAreaLTC1=Le.LTC_HALF_1,n.rectAreaLTC2=Le.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;let T=n.hash;(T.directionalLength!==f||T.pointLength!==m||T.spotLength!==x||T.rectAreaLength!==g||T.hemiLength!==p||T.numDirectionalShadows!==M||T.numPointShadows!==v||T.numSpotShadows!==_||T.numSpotMaps!==A||T.numLightProbes!==P)&&(n.directional.length=f,n.spot.length=x,n.rectArea.length=g,n.point.length=m,n.hemi.length=p,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.pointShadow.length=v,n.pointShadowMap.length=v,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=M,n.pointShadowMatrix.length=v,n.spotLightMatrix.length=_+A-E,n.spotLightMap.length=A,n.numSpotLightShadowsWithMaps=E,n.numLightProbes=P,T.directionalLength=f,T.pointLength=m,T.spotLength=x,T.rectAreaLength=g,T.hemiLength=p,T.numDirectionalShadows=M,T.numPointShadows=v,T.numSpotShadows=_,T.numSpotMaps=A,T.numLightProbes=P,n.version=K_++)}function l(c,h){let d=0,u=0,f=0,m=0,x=0,g=h.matrixWorldInverse;for(let p=0,M=c.length;p<M;p++){let v=c[p];if(v.isDirectionalLight){let _=n.directional[d];_.direction.setFromMatrixPosition(v.matrixWorld),i.setFromMatrixPosition(v.target.matrixWorld),_.direction.sub(i),_.direction.transformDirection(g),d++}else if(v.isSpotLight){let _=n.spot[f];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(g),_.direction.setFromMatrixPosition(v.matrixWorld),i.setFromMatrixPosition(v.target.matrixWorld),_.direction.sub(i),_.direction.transformDirection(g),f++}else if(v.isRectAreaLight){let _=n.rectArea[m];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(g),o.identity(),r.copy(v.matrixWorld),r.premultiply(g),o.extractRotation(r),_.halfWidth.set(v.width*.5,0,0),_.halfHeight.set(0,v.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),m++}else if(v.isPointLight){let _=n.point[u];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(g),u++}else if(v.isHemisphereLight){let _=n.hemi[x];_.direction.setFromMatrixPosition(v.matrixWorld),_.direction.transformDirection(g),x++}}}return{setup:a,setupView:l,state:n}}function Mm(s){let e=new j_(s),t=[],n=[];function i(h){c.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function o(h){n.push(h)}function a(){e.setup(t)}function l(h){e.setupView(t,h)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function Q_(s){let e=new WeakMap;function t(i,r=0){let o=e.get(i),a;return o===void 0?(a=new Mm(s),e.set(i,[a])):r>=o.length?(a=new Mm(s),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var ey=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ty=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function ny(s,e,t){let n=new ni,i=new Me,r=new Me,o=new tt,a=new fr({depthPacking:ld}),l=new pr,c={},h=t.maxTextureSize,d={[Un]:Ot,[Ot]:Un,[Cn]:Cn},u=new Kt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Me},radius:{value:4}},vertexShader:ey,fragmentShader:ty}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let m=new Ke;m.setAttribute("position",new st(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new gt(m,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ch;let p=this.type;this.render=function(E,P,T){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||E.length===0)return;let S=s.getRenderTarget(),b=s.getActiveCubeFace(),N=s.getActiveMipmapLevel(),B=s.state;B.setBlending(On),B.buffers.depth.getReversed()===!0?B.buffers.color.setClear(0,0,0,0):B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);let W=p!==Tn&&this.type===Tn,j=p===Tn&&this.type!==Tn;for(let te=0,ne=E.length;te<ne;te++){let ae=E[te],Q=ae.shadow;if(Q===void 0){console.warn("THREE.WebGLShadowMap:",ae,"has no shadow.");continue}if(Q.autoUpdate===!1&&Q.needsUpdate===!1)continue;i.copy(Q.mapSize);let ee=Q.getFrameExtents();if(i.multiply(ee),r.copy(Q.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/ee.x),i.x=r.x*ee.x,Q.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/ee.y),i.y=r.y*ee.y,Q.mapSize.y=r.y)),Q.map===null||W===!0||j===!0){let Z=this.type!==Tn?{minFilter:Rt,magFilter:Rt}:{};Q.map!==null&&Q.map.dispose(),Q.map=new ln(i.x,i.y,Z),Q.map.texture.name=ae.name+".shadowMap",Q.camera.updateProjectionMatrix()}s.setRenderTarget(Q.map),s.clear();let X=Q.getViewportCount();for(let Z=0;Z<X;Z++){let fe=Q.getViewport(Z);o.set(r.x*fe.x,r.y*fe.y,r.x*fe.z,r.y*fe.w),B.viewport(o),Q.updateMatrices(ae,Z),n=Q.getFrustum(),_(P,T,Q.camera,ae,this.type)}Q.isPointLightShadow!==!0&&this.type===Tn&&M(Q,T),Q.needsUpdate=!1}p=this.type,g.needsUpdate=!1,s.setRenderTarget(S,b,N)};function M(E,P){let T=e.update(x);u.defines.VSM_SAMPLES!==E.blurSamples&&(u.defines.VSM_SAMPLES=E.blurSamples,f.defines.VSM_SAMPLES=E.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new ln(i.x,i.y)),u.uniforms.shadow_pass.value=E.map.texture,u.uniforms.resolution.value=E.mapSize,u.uniforms.radius.value=E.radius,s.setRenderTarget(E.mapPass),s.clear(),s.renderBufferDirect(P,null,T,u,x,null),f.uniforms.shadow_pass.value=E.mapPass.texture,f.uniforms.resolution.value=E.mapSize,f.uniforms.radius.value=E.radius,s.setRenderTarget(E.map),s.clear(),s.renderBufferDirect(P,null,T,f,x,null)}function v(E,P,T,S){let b=null,N=T.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(N!==void 0)b=N;else if(b=T.isPointLight===!0?l:a,s.localClippingEnabled&&P.clipShadows===!0&&Array.isArray(P.clippingPlanes)&&P.clippingPlanes.length!==0||P.displacementMap&&P.displacementScale!==0||P.alphaMap&&P.alphaTest>0||P.map&&P.alphaTest>0||P.alphaToCoverage===!0){let B=b.uuid,W=P.uuid,j=c[B];j===void 0&&(j={},c[B]=j);let te=j[W];te===void 0&&(te=b.clone(),j[W]=te,P.addEventListener("dispose",A)),b=te}if(b.visible=P.visible,b.wireframe=P.wireframe,S===Tn?b.side=P.shadowSide!==null?P.shadowSide:P.side:b.side=P.shadowSide!==null?P.shadowSide:d[P.side],b.alphaMap=P.alphaMap,b.alphaTest=P.alphaToCoverage===!0?.5:P.alphaTest,b.map=P.map,b.clipShadows=P.clipShadows,b.clippingPlanes=P.clippingPlanes,b.clipIntersection=P.clipIntersection,b.displacementMap=P.displacementMap,b.displacementScale=P.displacementScale,b.displacementBias=P.displacementBias,b.wireframeLinewidth=P.wireframeLinewidth,b.linewidth=P.linewidth,T.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let B=s.properties.get(b);B.light=T}return b}function _(E,P,T,S,b){if(E.visible===!1)return;if(E.layers.test(P.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&b===Tn)&&(!E.frustumCulled||n.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,E.matrixWorld);let W=e.update(E),j=E.material;if(Array.isArray(j)){let te=W.groups;for(let ne=0,ae=te.length;ne<ae;ne++){let Q=te[ne],ee=j[Q.materialIndex];if(ee&&ee.visible){let X=v(E,ee,S,b);E.onBeforeShadow(s,E,P,T,W,X,Q),s.renderBufferDirect(T,null,W,X,E,Q),E.onAfterShadow(s,E,P,T,W,X,Q)}}}else if(j.visible){let te=v(E,j,S,b);E.onBeforeShadow(s,E,P,T,W,te,null),s.renderBufferDirect(T,null,W,te,E,null),E.onAfterShadow(s,E,P,T,W,te,null)}}let B=E.children;for(let W=0,j=B.length;W<j;W++)_(B[W],P,T,S,b)}function A(E){E.target.removeEventListener("dispose",A);for(let T in c){let S=c[T],b=E.target.uuid;b in S&&(S[b].dispose(),delete S[b])}}}var iy={[va]:_a,[ya]:Sa,[Ma]:wa,[vi]:ba,[_a]:va,[Sa]:ya,[wa]:Ma,[ba]:vi};function sy(s,e){function t(){let V=!1,ye=new tt,we=null,De=new tt(0,0,0,0);return{setMask:function(be){we!==be&&!V&&(s.colorMask(be,be,be,be),we=be)},setLocked:function(be){V=be},setClear:function(be,xe,Oe,Je,ht){ht===!0&&(be*=Je,xe*=Je,Oe*=Je),ye.set(be,xe,Oe,Je),De.equals(ye)===!1&&(s.clearColor(be,xe,Oe,Je),De.copy(ye))},reset:function(){V=!1,we=null,De.set(-1,0,0,0)}}}function n(){let V=!1,ye=!1,we=null,De=null,be=null;return{setReversed:function(xe){if(ye!==xe){let Oe=e.get("EXT_clip_control");xe?Oe.clipControlEXT(Oe.LOWER_LEFT_EXT,Oe.ZERO_TO_ONE_EXT):Oe.clipControlEXT(Oe.LOWER_LEFT_EXT,Oe.NEGATIVE_ONE_TO_ONE_EXT),ye=xe;let Je=be;be=null,this.setClear(Je)}},getReversed:function(){return ye},setTest:function(xe){xe?H(s.DEPTH_TEST):q(s.DEPTH_TEST)},setMask:function(xe){we!==xe&&!V&&(s.depthMask(xe),we=xe)},setFunc:function(xe){if(ye&&(xe=iy[xe]),De!==xe){switch(xe){case va:s.depthFunc(s.NEVER);break;case _a:s.depthFunc(s.ALWAYS);break;case ya:s.depthFunc(s.LESS);break;case vi:s.depthFunc(s.LEQUAL);break;case Ma:s.depthFunc(s.EQUAL);break;case ba:s.depthFunc(s.GEQUAL);break;case Sa:s.depthFunc(s.GREATER);break;case wa:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}De=xe}},setLocked:function(xe){V=xe},setClear:function(xe){be!==xe&&(ye&&(xe=1-xe),s.clearDepth(xe),be=xe)},reset:function(){V=!1,we=null,De=null,be=null,ye=!1}}}function i(){let V=!1,ye=null,we=null,De=null,be=null,xe=null,Oe=null,Je=null,ht=null;return{setTest:function(rt){V||(rt?H(s.STENCIL_TEST):q(s.STENCIL_TEST))},setMask:function(rt){ye!==rt&&!V&&(s.stencilMask(rt),ye=rt)},setFunc:function(rt,Hn,Pn){(we!==rt||De!==Hn||be!==Pn)&&(s.stencilFunc(rt,Hn,Pn),we=rt,De=Hn,be=Pn)},setOp:function(rt,Hn,Pn){(xe!==rt||Oe!==Hn||Je!==Pn)&&(s.stencilOp(rt,Hn,Pn),xe=rt,Oe=Hn,Je=Pn)},setLocked:function(rt){V=rt},setClear:function(rt){ht!==rt&&(s.clearStencil(rt),ht=rt)},reset:function(){V=!1,ye=null,we=null,De=null,be=null,xe=null,Oe=null,Je=null,ht=null}}}let r=new t,o=new n,a=new i,l=new WeakMap,c=new WeakMap,h={},d={},u=new WeakMap,f=[],m=null,x=!1,g=null,p=null,M=null,v=null,_=null,A=null,E=null,P=new Ne(0,0,0),T=0,S=!1,b=null,N=null,B=null,W=null,j=null,te=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),ne=!1,ae=0,Q=s.getParameter(s.VERSION);Q.indexOf("WebGL")!==-1?(ae=parseFloat(/^WebGL (\d)/.exec(Q)[1]),ne=ae>=1):Q.indexOf("OpenGL ES")!==-1&&(ae=parseFloat(/^OpenGL ES (\d)/.exec(Q)[1]),ne=ae>=2);let ee=null,X={},Z=s.getParameter(s.SCISSOR_BOX),fe=s.getParameter(s.VIEWPORT),ue=new tt().fromArray(Z),Se=new tt().fromArray(fe);function ge(V,ye,we,De){let be=new Uint8Array(4),xe=s.createTexture();s.bindTexture(V,xe),s.texParameteri(V,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(V,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Oe=0;Oe<we;Oe++)V===s.TEXTURE_3D||V===s.TEXTURE_2D_ARRAY?s.texImage3D(ye,0,s.RGBA,1,1,De,0,s.RGBA,s.UNSIGNED_BYTE,be):s.texImage2D(ye+Oe,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,be);return xe}let J={};J[s.TEXTURE_2D]=ge(s.TEXTURE_2D,s.TEXTURE_2D,1),J[s.TEXTURE_CUBE_MAP]=ge(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),J[s.TEXTURE_2D_ARRAY]=ge(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),J[s.TEXTURE_3D]=ge(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),H(s.DEPTH_TEST),o.setFunc(vi),O(!1),z(lh),H(s.CULL_FACE),D(On);function H(V){h[V]!==!0&&(s.enable(V),h[V]=!0)}function q(V){h[V]!==!1&&(s.disable(V),h[V]=!1)}function ie(V,ye){return d[V]!==ye?(s.bindFramebuffer(V,ye),d[V]=ye,V===s.DRAW_FRAMEBUFFER&&(d[s.FRAMEBUFFER]=ye),V===s.FRAMEBUFFER&&(d[s.DRAW_FRAMEBUFFER]=ye),!0):!1}function ce(V,ye){let we=f,De=!1;if(V){we=u.get(ye),we===void 0&&(we=[],u.set(ye,we));let be=V.textures;if(we.length!==be.length||we[0]!==s.COLOR_ATTACHMENT0){for(let xe=0,Oe=be.length;xe<Oe;xe++)we[xe]=s.COLOR_ATTACHMENT0+xe;we.length=be.length,De=!0}}else we[0]!==s.BACK&&(we[0]=s.BACK,De=!0);De&&s.drawBuffers(we)}function Re(V){return m!==V?(s.useProgram(V),m=V,!0):!1}let Pe={[jn]:s.FUNC_ADD,[Iu]:s.FUNC_SUBTRACT,[Du]:s.FUNC_REVERSE_SUBTRACT};Pe[Lu]=s.MIN,Pe[Uu]=s.MAX;let L={[Nu]:s.ZERO,[Fu]:s.ONE,[Ou]:s.SRC_COLOR,[to]:s.SRC_ALPHA,[Gu]:s.SRC_ALPHA_SATURATE,[Vu]:s.DST_COLOR,[zu]:s.DST_ALPHA,[Bu]:s.ONE_MINUS_SRC_COLOR,[no]:s.ONE_MINUS_SRC_ALPHA,[Hu]:s.ONE_MINUS_DST_COLOR,[ku]:s.ONE_MINUS_DST_ALPHA,[Wu]:s.CONSTANT_COLOR,[Xu]:s.ONE_MINUS_CONSTANT_COLOR,[qu]:s.CONSTANT_ALPHA,[Yu]:s.ONE_MINUS_CONSTANT_ALPHA};function D(V,ye,we,De,be,xe,Oe,Je,ht,rt){if(V===On){x===!0&&(q(s.BLEND),x=!1);return}if(x===!1&&(H(s.BLEND),x=!0),V!==Pu){if(V!==g||rt!==S){if((p!==jn||_!==jn)&&(s.blendEquation(s.FUNC_ADD),p=jn,_=jn),rt)switch(V){case xi:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case hh:s.blendFunc(s.ONE,s.ONE);break;case uh:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case dh:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}else switch(V){case xi:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case hh:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case uh:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case dh:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}M=null,v=null,A=null,E=null,P.set(0,0,0),T=0,g=V,S=rt}return}be=be||ye,xe=xe||we,Oe=Oe||De,(ye!==p||be!==_)&&(s.blendEquationSeparate(Pe[ye],Pe[be]),p=ye,_=be),(we!==M||De!==v||xe!==A||Oe!==E)&&(s.blendFuncSeparate(L[we],L[De],L[xe],L[Oe]),M=we,v=De,A=xe,E=Oe),(Je.equals(P)===!1||ht!==T)&&(s.blendColor(Je.r,Je.g,Je.b,ht),P.copy(Je),T=ht),g=V,S=!1}function U(V,ye){V.side===Cn?q(s.CULL_FACE):H(s.CULL_FACE);let we=V.side===Ot;ye&&(we=!we),O(we),V.blending===xi&&V.transparent===!1?D(On):D(V.blending,V.blendEquation,V.blendSrc,V.blendDst,V.blendEquationAlpha,V.blendSrcAlpha,V.blendDstAlpha,V.blendColor,V.blendAlpha,V.premultipliedAlpha),o.setFunc(V.depthFunc),o.setTest(V.depthTest),o.setMask(V.depthWrite),r.setMask(V.colorWrite);let De=V.stencilWrite;a.setTest(De),De&&(a.setMask(V.stencilWriteMask),a.setFunc(V.stencilFunc,V.stencilRef,V.stencilFuncMask),a.setOp(V.stencilFail,V.stencilZFail,V.stencilZPass)),Y(V.polygonOffset,V.polygonOffsetFactor,V.polygonOffsetUnits),V.alphaToCoverage===!0?H(s.SAMPLE_ALPHA_TO_COVERAGE):q(s.SAMPLE_ALPHA_TO_COVERAGE)}function O(V){b!==V&&(V?s.frontFace(s.CW):s.frontFace(s.CCW),b=V)}function z(V){V!==Tu?(H(s.CULL_FACE),V!==N&&(V===lh?s.cullFace(s.BACK):V===Cu?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):q(s.CULL_FACE),N=V}function se(V){V!==B&&(ne&&s.lineWidth(V),B=V)}function Y(V,ye,we){V?(H(s.POLYGON_OFFSET_FILL),(W!==ye||j!==we)&&(s.polygonOffset(ye,we),W=ye,j=we)):q(s.POLYGON_OFFSET_FILL)}function re(V){V?H(s.SCISSOR_TEST):q(s.SCISSOR_TEST)}function Ee(V){V===void 0&&(V=s.TEXTURE0+te-1),ee!==V&&(s.activeTexture(V),ee=V)}function Fe(V,ye,we){we===void 0&&(ee===null?we=s.TEXTURE0+te-1:we=ee);let De=X[we];De===void 0&&(De={type:void 0,texture:void 0},X[we]=De),(De.type!==V||De.texture!==ye)&&(ee!==we&&(s.activeTexture(we),ee=we),s.bindTexture(V,ye||J[V]),De.type=V,De.texture=ye)}function R(){let V=X[ee];V!==void 0&&V.type!==void 0&&(s.bindTexture(V.type,null),V.type=void 0,V.texture=void 0)}function w(){try{s.compressedTexImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function y(){try{s.compressedTexImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function I(){try{s.texSubImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function k(){try{s.texSubImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function G(){try{s.compressedTexSubImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function pe(){try{s.compressedTexSubImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function he(){try{s.texStorage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Ae(){try{s.texStorage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function me(){try{s.texImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function de(){try{s.texImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function ve(V){ue.equals(V)===!1&&(s.scissor(V.x,V.y,V.z,V.w),ue.copy(V))}function _e(V){Se.equals(V)===!1&&(s.viewport(V.x,V.y,V.z,V.w),Se.copy(V))}function Te(V,ye){let we=c.get(ye);we===void 0&&(we=new WeakMap,c.set(ye,we));let De=we.get(V);De===void 0&&(De=s.getUniformBlockIndex(ye,V.name),we.set(V,De))}function Ce(V,ye){let De=c.get(ye).get(V);l.get(ye)!==De&&(s.uniformBlockBinding(ye,De,V.__bindingPointIndex),l.set(ye,De))}function ke(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),h={},ee=null,X={},d={},u=new WeakMap,f=[],m=null,x=!1,g=null,p=null,M=null,v=null,_=null,A=null,E=null,P=new Ne(0,0,0),T=0,S=!1,b=null,N=null,B=null,W=null,j=null,ue.set(0,0,s.canvas.width,s.canvas.height),Se.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:H,disable:q,bindFramebuffer:ie,drawBuffers:ce,useProgram:Re,setBlending:D,setMaterial:U,setFlipSided:O,setCullFace:z,setLineWidth:se,setPolygonOffset:Y,setScissorTest:re,activeTexture:Ee,bindTexture:Fe,unbindTexture:R,compressedTexImage2D:w,compressedTexImage3D:y,texImage2D:me,texImage3D:de,updateUBOMapping:Te,uniformBlockBinding:Ce,texStorage2D:he,texStorage3D:Ae,texSubImage2D:I,texSubImage3D:k,compressedTexSubImage2D:G,compressedTexSubImage3D:pe,scissor:ve,viewport:_e,reset:ke}}function ry(s,e,t,n,i,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Me,h=new WeakMap,d,u=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(R,w){return f?new OffscreenCanvas(R,w):qs("canvas")}function x(R,w,y){let I=1,k=Fe(R);if((k.width>y||k.height>y)&&(I=y/Math.max(k.width,k.height)),I<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let G=Math.floor(I*k.width),pe=Math.floor(I*k.height);d===void 0&&(d=m(G,pe));let he=w?m(G,pe):d;return he.width=G,he.height=pe,he.getContext("2d").drawImage(R,0,0,G,pe),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+k.width+"x"+k.height+") to ("+G+"x"+pe+")."),he}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+k.width+"x"+k.height+")."),R;return R}function g(R){return R.generateMipmaps}function p(R){s.generateMipmap(R)}function M(R){return R.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?s.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function v(R,w,y,I,k=!1){if(R!==null){if(s[R]!==void 0)return s[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let G=w;if(w===s.RED&&(y===s.FLOAT&&(G=s.R32F),y===s.HALF_FLOAT&&(G=s.R16F),y===s.UNSIGNED_BYTE&&(G=s.R8)),w===s.RED_INTEGER&&(y===s.UNSIGNED_BYTE&&(G=s.R8UI),y===s.UNSIGNED_SHORT&&(G=s.R16UI),y===s.UNSIGNED_INT&&(G=s.R32UI),y===s.BYTE&&(G=s.R8I),y===s.SHORT&&(G=s.R16I),y===s.INT&&(G=s.R32I)),w===s.RG&&(y===s.FLOAT&&(G=s.RG32F),y===s.HALF_FLOAT&&(G=s.RG16F),y===s.UNSIGNED_BYTE&&(G=s.RG8)),w===s.RG_INTEGER&&(y===s.UNSIGNED_BYTE&&(G=s.RG8UI),y===s.UNSIGNED_SHORT&&(G=s.RG16UI),y===s.UNSIGNED_INT&&(G=s.RG32UI),y===s.BYTE&&(G=s.RG8I),y===s.SHORT&&(G=s.RG16I),y===s.INT&&(G=s.RG32I)),w===s.RGB_INTEGER&&(y===s.UNSIGNED_BYTE&&(G=s.RGB8UI),y===s.UNSIGNED_SHORT&&(G=s.RGB16UI),y===s.UNSIGNED_INT&&(G=s.RGB32UI),y===s.BYTE&&(G=s.RGB8I),y===s.SHORT&&(G=s.RGB16I),y===s.INT&&(G=s.RGB32I)),w===s.RGBA_INTEGER&&(y===s.UNSIGNED_BYTE&&(G=s.RGBA8UI),y===s.UNSIGNED_SHORT&&(G=s.RGBA16UI),y===s.UNSIGNED_INT&&(G=s.RGBA32UI),y===s.BYTE&&(G=s.RGBA8I),y===s.SHORT&&(G=s.RGBA16I),y===s.INT&&(G=s.RGBA32I)),w===s.RGB&&(y===s.UNSIGNED_INT_5_9_9_9_REV&&(G=s.RGB9_E5),y===s.UNSIGNED_INT_10F_11F_11F_REV&&(G=s.R11F_G11F_B10F)),w===s.RGBA){let pe=k?Ws:et.getTransfer(I);y===s.FLOAT&&(G=s.RGBA32F),y===s.HALF_FLOAT&&(G=s.RGBA16F),y===s.UNSIGNED_BYTE&&(G=pe===at?s.SRGB8_ALPHA8:s.RGBA8),y===s.UNSIGNED_SHORT_4_4_4_4&&(G=s.RGBA4),y===s.UNSIGNED_SHORT_5_5_5_1&&(G=s.RGB5_A1)}return(G===s.R16F||G===s.R32F||G===s.RG16F||G===s.RG32F||G===s.RGBA16F||G===s.RGBA32F)&&e.get("EXT_color_buffer_float"),G}function _(R,w){let y;return R?w===null||w===kn||w===hs?y=s.DEPTH24_STENCIL8:w===Gt?y=s.DEPTH32F_STENCIL8:w===ls&&(y=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===kn||w===hs?y=s.DEPTH_COMPONENT24:w===Gt?y=s.DEPTH_COMPONENT32F:w===ls&&(y=s.DEPTH_COMPONENT16),y}function A(R,w){return g(R)===!0||R.isFramebufferTexture&&R.minFilter!==Rt&&R.minFilter!==_t?Math.log2(Math.max(w.width,w.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?w.mipmaps.length:1}function E(R){let w=R.target;w.removeEventListener("dispose",E),T(w),w.isVideoTexture&&h.delete(w)}function P(R){let w=R.target;w.removeEventListener("dispose",P),b(w)}function T(R){let w=n.get(R);if(w.__webglInit===void 0)return;let y=R.source,I=u.get(y);if(I){let k=I[w.__cacheKey];k.usedTimes--,k.usedTimes===0&&S(R),Object.keys(I).length===0&&u.delete(y)}n.remove(R)}function S(R){let w=n.get(R);s.deleteTexture(w.__webglTexture);let y=R.source,I=u.get(y);delete I[w.__cacheKey],o.memory.textures--}function b(R){let w=n.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),n.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let I=0;I<6;I++){if(Array.isArray(w.__webglFramebuffer[I]))for(let k=0;k<w.__webglFramebuffer[I].length;k++)s.deleteFramebuffer(w.__webglFramebuffer[I][k]);else s.deleteFramebuffer(w.__webglFramebuffer[I]);w.__webglDepthbuffer&&s.deleteRenderbuffer(w.__webglDepthbuffer[I])}else{if(Array.isArray(w.__webglFramebuffer))for(let I=0;I<w.__webglFramebuffer.length;I++)s.deleteFramebuffer(w.__webglFramebuffer[I]);else s.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&s.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&s.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let I=0;I<w.__webglColorRenderbuffer.length;I++)w.__webglColorRenderbuffer[I]&&s.deleteRenderbuffer(w.__webglColorRenderbuffer[I]);w.__webglDepthRenderbuffer&&s.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let y=R.textures;for(let I=0,k=y.length;I<k;I++){let G=n.get(y[I]);G.__webglTexture&&(s.deleteTexture(G.__webglTexture),o.memory.textures--),n.remove(y[I])}n.remove(R)}let N=0;function B(){N=0}function W(){let R=N;return R>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+i.maxTextures),N+=1,R}function j(R){let w=[];return w.push(R.wrapS),w.push(R.wrapT),w.push(R.wrapR||0),w.push(R.magFilter),w.push(R.minFilter),w.push(R.anisotropy),w.push(R.internalFormat),w.push(R.format),w.push(R.type),w.push(R.generateMipmaps),w.push(R.premultiplyAlpha),w.push(R.flipY),w.push(R.unpackAlignment),w.push(R.colorSpace),w.join()}function te(R,w){let y=n.get(R);if(R.isVideoTexture&&re(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&y.__version!==R.version){let I=R.image;if(I===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(I.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{J(y,R,w);return}}else R.isExternalTexture&&(y.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(s.TEXTURE_2D,y.__webglTexture,s.TEXTURE0+w)}function ne(R,w){let y=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&y.__version!==R.version){J(y,R,w);return}t.bindTexture(s.TEXTURE_2D_ARRAY,y.__webglTexture,s.TEXTURE0+w)}function ae(R,w){let y=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&y.__version!==R.version){J(y,R,w);return}t.bindTexture(s.TEXTURE_3D,y.__webglTexture,s.TEXTURE0+w)}function Q(R,w){let y=n.get(R);if(R.version>0&&y.__version!==R.version){H(y,R,w);return}t.bindTexture(s.TEXTURE_CUBE_MAP,y.__webglTexture,s.TEXTURE0+w)}let ee={[_i]:s.REPEAT,[sn]:s.CLAMP_TO_EDGE,[Vs]:s.MIRRORED_REPEAT},X={[Rt]:s.NEAREST,[fh]:s.NEAREST_MIPMAP_NEAREST,[as]:s.NEAREST_MIPMAP_LINEAR,[_t]:s.LINEAR,[Sr]:s.LINEAR_MIPMAP_NEAREST,[hn]:s.LINEAR_MIPMAP_LINEAR},Z={[hd]:s.NEVER,[gd]:s.ALWAYS,[ud]:s.LESS,[Mh]:s.LEQUAL,[dd]:s.EQUAL,[md]:s.GEQUAL,[fd]:s.GREATER,[pd]:s.NOTEQUAL};function fe(R,w){if(w.type===Gt&&e.has("OES_texture_float_linear")===!1&&(w.magFilter===_t||w.magFilter===Sr||w.magFilter===as||w.magFilter===hn||w.minFilter===_t||w.minFilter===Sr||w.minFilter===as||w.minFilter===hn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(R,s.TEXTURE_WRAP_S,ee[w.wrapS]),s.texParameteri(R,s.TEXTURE_WRAP_T,ee[w.wrapT]),(R===s.TEXTURE_3D||R===s.TEXTURE_2D_ARRAY)&&s.texParameteri(R,s.TEXTURE_WRAP_R,ee[w.wrapR]),s.texParameteri(R,s.TEXTURE_MAG_FILTER,X[w.magFilter]),s.texParameteri(R,s.TEXTURE_MIN_FILTER,X[w.minFilter]),w.compareFunction&&(s.texParameteri(R,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(R,s.TEXTURE_COMPARE_FUNC,Z[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===Rt||w.minFilter!==as&&w.minFilter!==hn||w.type===Gt&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){let y=e.get("EXT_texture_filter_anisotropic");s.texParameterf(R,y.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,i.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function ue(R,w){let y=!1;R.__webglInit===void 0&&(R.__webglInit=!0,w.addEventListener("dispose",E));let I=w.source,k=u.get(I);k===void 0&&(k={},u.set(I,k));let G=j(w);if(G!==R.__cacheKey){k[G]===void 0&&(k[G]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,y=!0),k[G].usedTimes++;let pe=k[R.__cacheKey];pe!==void 0&&(k[R.__cacheKey].usedTimes--,pe.usedTimes===0&&S(w)),R.__cacheKey=G,R.__webglTexture=k[G].texture}return y}function Se(R,w,y){return Math.floor(Math.floor(R/y)/w)}function ge(R,w,y,I){let G=R.updateRanges;if(G.length===0)t.texSubImage2D(s.TEXTURE_2D,0,0,0,w.width,w.height,y,I,w.data);else{G.sort((de,ve)=>de.start-ve.start);let pe=0;for(let de=1;de<G.length;de++){let ve=G[pe],_e=G[de],Te=ve.start+ve.count,Ce=Se(_e.start,w.width,4),ke=Se(ve.start,w.width,4);_e.start<=Te+1&&Ce===ke&&Se(_e.start+_e.count-1,w.width,4)===Ce?ve.count=Math.max(ve.count,_e.start+_e.count-ve.start):(++pe,G[pe]=_e)}G.length=pe+1;let he=s.getParameter(s.UNPACK_ROW_LENGTH),Ae=s.getParameter(s.UNPACK_SKIP_PIXELS),me=s.getParameter(s.UNPACK_SKIP_ROWS);s.pixelStorei(s.UNPACK_ROW_LENGTH,w.width);for(let de=0,ve=G.length;de<ve;de++){let _e=G[de],Te=Math.floor(_e.start/4),Ce=Math.ceil(_e.count/4),ke=Te%w.width,V=Math.floor(Te/w.width),ye=Ce,we=1;s.pixelStorei(s.UNPACK_SKIP_PIXELS,ke),s.pixelStorei(s.UNPACK_SKIP_ROWS,V),t.texSubImage2D(s.TEXTURE_2D,0,ke,V,ye,we,y,I,w.data)}R.clearUpdateRanges(),s.pixelStorei(s.UNPACK_ROW_LENGTH,he),s.pixelStorei(s.UNPACK_SKIP_PIXELS,Ae),s.pixelStorei(s.UNPACK_SKIP_ROWS,me)}}function J(R,w,y){let I=s.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(I=s.TEXTURE_2D_ARRAY),w.isData3DTexture&&(I=s.TEXTURE_3D);let k=ue(R,w),G=w.source;t.bindTexture(I,R.__webglTexture,s.TEXTURE0+y);let pe=n.get(G);if(G.version!==pe.__version||k===!0){t.activeTexture(s.TEXTURE0+y);let he=et.getPrimaries(et.workingColorSpace),Ae=w.colorSpace===Vn?null:et.getPrimaries(w.colorSpace),me=w.colorSpace===Vn||he===Ae?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,w.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,w.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,me);let de=x(w.image,!1,i.maxTextureSize);de=Ee(w,de);let ve=r.convert(w.format,w.colorSpace),_e=r.convert(w.type),Te=v(w.internalFormat,ve,_e,w.colorSpace,w.isVideoTexture);fe(I,w);let Ce,ke=w.mipmaps,V=w.isVideoTexture!==!0,ye=pe.__version===void 0||k===!0,we=G.dataReady,De=A(w,de);if(w.isDepthTexture)Te=_(w.format===us,w.type),ye&&(V?t.texStorage2D(s.TEXTURE_2D,1,Te,de.width,de.height):t.texImage2D(s.TEXTURE_2D,0,Te,de.width,de.height,0,ve,_e,null));else if(w.isDataTexture)if(ke.length>0){V&&ye&&t.texStorage2D(s.TEXTURE_2D,De,Te,ke[0].width,ke[0].height);for(let be=0,xe=ke.length;be<xe;be++)Ce=ke[be],V?we&&t.texSubImage2D(s.TEXTURE_2D,be,0,0,Ce.width,Ce.height,ve,_e,Ce.data):t.texImage2D(s.TEXTURE_2D,be,Te,Ce.width,Ce.height,0,ve,_e,Ce.data);w.generateMipmaps=!1}else V?(ye&&t.texStorage2D(s.TEXTURE_2D,De,Te,de.width,de.height),we&&ge(w,de,ve,_e)):t.texImage2D(s.TEXTURE_2D,0,Te,de.width,de.height,0,ve,_e,de.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){V&&ye&&t.texStorage3D(s.TEXTURE_2D_ARRAY,De,Te,ke[0].width,ke[0].height,de.depth);for(let be=0,xe=ke.length;be<xe;be++)if(Ce=ke[be],w.format!==Ft)if(ve!==null)if(V){if(we)if(w.layerUpdates.size>0){let Oe=Sh(Ce.width,Ce.height,w.format,w.type);for(let Je of w.layerUpdates){let ht=Ce.data.subarray(Je*Oe/Ce.data.BYTES_PER_ELEMENT,(Je+1)*Oe/Ce.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,be,0,0,Je,Ce.width,Ce.height,1,ve,ht)}w.clearLayerUpdates()}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,be,0,0,0,Ce.width,Ce.height,de.depth,ve,Ce.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,be,Te,Ce.width,Ce.height,de.depth,0,Ce.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else V?we&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,be,0,0,0,Ce.width,Ce.height,de.depth,ve,_e,Ce.data):t.texImage3D(s.TEXTURE_2D_ARRAY,be,Te,Ce.width,Ce.height,de.depth,0,ve,_e,Ce.data)}else{V&&ye&&t.texStorage2D(s.TEXTURE_2D,De,Te,ke[0].width,ke[0].height);for(let be=0,xe=ke.length;be<xe;be++)Ce=ke[be],w.format!==Ft?ve!==null?V?we&&t.compressedTexSubImage2D(s.TEXTURE_2D,be,0,0,Ce.width,Ce.height,ve,Ce.data):t.compressedTexImage2D(s.TEXTURE_2D,be,Te,Ce.width,Ce.height,0,Ce.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):V?we&&t.texSubImage2D(s.TEXTURE_2D,be,0,0,Ce.width,Ce.height,ve,_e,Ce.data):t.texImage2D(s.TEXTURE_2D,be,Te,Ce.width,Ce.height,0,ve,_e,Ce.data)}else if(w.isDataArrayTexture)if(V){if(ye&&t.texStorage3D(s.TEXTURE_2D_ARRAY,De,Te,de.width,de.height,de.depth),we)if(w.layerUpdates.size>0){let be=Sh(de.width,de.height,w.format,w.type);for(let xe of w.layerUpdates){let Oe=de.data.subarray(xe*be/de.data.BYTES_PER_ELEMENT,(xe+1)*be/de.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,xe,de.width,de.height,1,ve,_e,Oe)}w.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,de.width,de.height,de.depth,ve,_e,de.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,Te,de.width,de.height,de.depth,0,ve,_e,de.data);else if(w.isData3DTexture)V?(ye&&t.texStorage3D(s.TEXTURE_3D,De,Te,de.width,de.height,de.depth),we&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,de.width,de.height,de.depth,ve,_e,de.data)):t.texImage3D(s.TEXTURE_3D,0,Te,de.width,de.height,de.depth,0,ve,_e,de.data);else if(w.isFramebufferTexture){if(ye)if(V)t.texStorage2D(s.TEXTURE_2D,De,Te,de.width,de.height);else{let be=de.width,xe=de.height;for(let Oe=0;Oe<De;Oe++)t.texImage2D(s.TEXTURE_2D,Oe,Te,be,xe,0,ve,_e,null),be>>=1,xe>>=1}}else if(ke.length>0){if(V&&ye){let be=Fe(ke[0]);t.texStorage2D(s.TEXTURE_2D,De,Te,be.width,be.height)}for(let be=0,xe=ke.length;be<xe;be++)Ce=ke[be],V?we&&t.texSubImage2D(s.TEXTURE_2D,be,0,0,ve,_e,Ce):t.texImage2D(s.TEXTURE_2D,be,Te,ve,_e,Ce);w.generateMipmaps=!1}else if(V){if(ye){let be=Fe(de);t.texStorage2D(s.TEXTURE_2D,De,Te,be.width,be.height)}we&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,ve,_e,de)}else t.texImage2D(s.TEXTURE_2D,0,Te,ve,_e,de);g(w)&&p(I),pe.__version=G.version,w.onUpdate&&w.onUpdate(w)}R.__version=w.version}function H(R,w,y){if(w.image.length!==6)return;let I=ue(R,w),k=w.source;t.bindTexture(s.TEXTURE_CUBE_MAP,R.__webglTexture,s.TEXTURE0+y);let G=n.get(k);if(k.version!==G.__version||I===!0){t.activeTexture(s.TEXTURE0+y);let pe=et.getPrimaries(et.workingColorSpace),he=w.colorSpace===Vn?null:et.getPrimaries(w.colorSpace),Ae=w.colorSpace===Vn||pe===he?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,w.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,w.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ae);let me=w.isCompressedTexture||w.image[0].isCompressedTexture,de=w.image[0]&&w.image[0].isDataTexture,ve=[];for(let xe=0;xe<6;xe++)!me&&!de?ve[xe]=x(w.image[xe],!0,i.maxCubemapSize):ve[xe]=de?w.image[xe].image:w.image[xe],ve[xe]=Ee(w,ve[xe]);let _e=ve[0],Te=r.convert(w.format,w.colorSpace),Ce=r.convert(w.type),ke=v(w.internalFormat,Te,Ce,w.colorSpace),V=w.isVideoTexture!==!0,ye=G.__version===void 0||I===!0,we=k.dataReady,De=A(w,_e);fe(s.TEXTURE_CUBE_MAP,w);let be;if(me){V&&ye&&t.texStorage2D(s.TEXTURE_CUBE_MAP,De,ke,_e.width,_e.height);for(let xe=0;xe<6;xe++){be=ve[xe].mipmaps;for(let Oe=0;Oe<be.length;Oe++){let Je=be[Oe];w.format!==Ft?Te!==null?V?we&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Oe,0,0,Je.width,Je.height,Te,Je.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Oe,ke,Je.width,Je.height,0,Je.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):V?we&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Oe,0,0,Je.width,Je.height,Te,Ce,Je.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Oe,ke,Je.width,Je.height,0,Te,Ce,Je.data)}}}else{if(be=w.mipmaps,V&&ye){be.length>0&&De++;let xe=Fe(ve[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,De,ke,xe.width,xe.height)}for(let xe=0;xe<6;xe++)if(de){V?we&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,0,0,ve[xe].width,ve[xe].height,Te,Ce,ve[xe].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,ke,ve[xe].width,ve[xe].height,0,Te,Ce,ve[xe].data);for(let Oe=0;Oe<be.length;Oe++){let ht=be[Oe].image[xe].image;V?we&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Oe+1,0,0,ht.width,ht.height,Te,Ce,ht.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Oe+1,ke,ht.width,ht.height,0,Te,Ce,ht.data)}}else{V?we&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,0,0,Te,Ce,ve[xe]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,ke,Te,Ce,ve[xe]);for(let Oe=0;Oe<be.length;Oe++){let Je=be[Oe];V?we&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Oe+1,0,0,Te,Ce,Je.image[xe]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Oe+1,ke,Te,Ce,Je.image[xe])}}}g(w)&&p(s.TEXTURE_CUBE_MAP),G.__version=k.version,w.onUpdate&&w.onUpdate(w)}R.__version=w.version}function q(R,w,y,I,k,G){let pe=r.convert(y.format,y.colorSpace),he=r.convert(y.type),Ae=v(y.internalFormat,pe,he,y.colorSpace),me=n.get(w),de=n.get(y);if(de.__renderTarget=w,!me.__hasExternalTextures){let ve=Math.max(1,w.width>>G),_e=Math.max(1,w.height>>G);k===s.TEXTURE_3D||k===s.TEXTURE_2D_ARRAY?t.texImage3D(k,G,Ae,ve,_e,w.depth,0,pe,he,null):t.texImage2D(k,G,Ae,ve,_e,0,pe,he,null)}t.bindFramebuffer(s.FRAMEBUFFER,R),Y(w)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,I,k,de.__webglTexture,0,se(w)):(k===s.TEXTURE_2D||k>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&k<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,I,k,de.__webglTexture,G),t.bindFramebuffer(s.FRAMEBUFFER,null)}function ie(R,w,y){if(s.bindRenderbuffer(s.RENDERBUFFER,R),w.depthBuffer){let I=w.depthTexture,k=I&&I.isDepthTexture?I.type:null,G=_(w.stencilBuffer,k),pe=w.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,he=se(w);Y(w)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,he,G,w.width,w.height):y?s.renderbufferStorageMultisample(s.RENDERBUFFER,he,G,w.width,w.height):s.renderbufferStorage(s.RENDERBUFFER,G,w.width,w.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,pe,s.RENDERBUFFER,R)}else{let I=w.textures;for(let k=0;k<I.length;k++){let G=I[k],pe=r.convert(G.format,G.colorSpace),he=r.convert(G.type),Ae=v(G.internalFormat,pe,he,G.colorSpace),me=se(w);y&&Y(w)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,me,Ae,w.width,w.height):Y(w)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,me,Ae,w.width,w.height):s.renderbufferStorage(s.RENDERBUFFER,Ae,w.width,w.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function ce(R,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(s.FRAMEBUFFER,R),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let I=n.get(w.depthTexture);I.__renderTarget=w,(!I.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),te(w.depthTexture,0);let k=I.__webglTexture,G=se(w);if(w.depthTexture.format===qi)Y(w)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,k,0,G):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,k,0);else if(w.depthTexture.format===us)Y(w)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,k,0,G):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,k,0);else throw new Error("Unknown depthTexture format")}function Re(R){let w=n.get(R),y=R.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==R.depthTexture){let I=R.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),I){let k=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,I.removeEventListener("dispose",k)};I.addEventListener("dispose",k),w.__depthDisposeCallback=k}w.__boundDepthTexture=I}if(R.depthTexture&&!w.__autoAllocateDepthBuffer){if(y)throw new Error("target.depthTexture not supported in Cube render targets");let I=R.texture.mipmaps;I&&I.length>0?ce(w.__webglFramebuffer[0],R):ce(w.__webglFramebuffer,R)}else if(y){w.__webglDepthbuffer=[];for(let I=0;I<6;I++)if(t.bindFramebuffer(s.FRAMEBUFFER,w.__webglFramebuffer[I]),w.__webglDepthbuffer[I]===void 0)w.__webglDepthbuffer[I]=s.createRenderbuffer(),ie(w.__webglDepthbuffer[I],R,!1);else{let k=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,G=w.__webglDepthbuffer[I];s.bindRenderbuffer(s.RENDERBUFFER,G),s.framebufferRenderbuffer(s.FRAMEBUFFER,k,s.RENDERBUFFER,G)}}else{let I=R.texture.mipmaps;if(I&&I.length>0?t.bindFramebuffer(s.FRAMEBUFFER,w.__webglFramebuffer[0]):t.bindFramebuffer(s.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=s.createRenderbuffer(),ie(w.__webglDepthbuffer,R,!1);else{let k=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,G=w.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,G),s.framebufferRenderbuffer(s.FRAMEBUFFER,k,s.RENDERBUFFER,G)}}t.bindFramebuffer(s.FRAMEBUFFER,null)}function Pe(R,w,y){let I=n.get(R);w!==void 0&&q(I.__webglFramebuffer,R,R.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),y!==void 0&&Re(R)}function L(R){let w=R.texture,y=n.get(R),I=n.get(w);R.addEventListener("dispose",P);let k=R.textures,G=R.isWebGLCubeRenderTarget===!0,pe=k.length>1;if(pe||(I.__webglTexture===void 0&&(I.__webglTexture=s.createTexture()),I.__version=w.version,o.memory.textures++),G){y.__webglFramebuffer=[];for(let he=0;he<6;he++)if(w.mipmaps&&w.mipmaps.length>0){y.__webglFramebuffer[he]=[];for(let Ae=0;Ae<w.mipmaps.length;Ae++)y.__webglFramebuffer[he][Ae]=s.createFramebuffer()}else y.__webglFramebuffer[he]=s.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){y.__webglFramebuffer=[];for(let he=0;he<w.mipmaps.length;he++)y.__webglFramebuffer[he]=s.createFramebuffer()}else y.__webglFramebuffer=s.createFramebuffer();if(pe)for(let he=0,Ae=k.length;he<Ae;he++){let me=n.get(k[he]);me.__webglTexture===void 0&&(me.__webglTexture=s.createTexture(),o.memory.textures++)}if(R.samples>0&&Y(R)===!1){y.__webglMultisampledFramebuffer=s.createFramebuffer(),y.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,y.__webglMultisampledFramebuffer);for(let he=0;he<k.length;he++){let Ae=k[he];y.__webglColorRenderbuffer[he]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,y.__webglColorRenderbuffer[he]);let me=r.convert(Ae.format,Ae.colorSpace),de=r.convert(Ae.type),ve=v(Ae.internalFormat,me,de,Ae.colorSpace,R.isXRRenderTarget===!0),_e=se(R);s.renderbufferStorageMultisample(s.RENDERBUFFER,_e,ve,R.width,R.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+he,s.RENDERBUFFER,y.__webglColorRenderbuffer[he])}s.bindRenderbuffer(s.RENDERBUFFER,null),R.depthBuffer&&(y.__webglDepthRenderbuffer=s.createRenderbuffer(),ie(y.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(G){t.bindTexture(s.TEXTURE_CUBE_MAP,I.__webglTexture),fe(s.TEXTURE_CUBE_MAP,w);for(let he=0;he<6;he++)if(w.mipmaps&&w.mipmaps.length>0)for(let Ae=0;Ae<w.mipmaps.length;Ae++)q(y.__webglFramebuffer[he][Ae],R,w,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+he,Ae);else q(y.__webglFramebuffer[he],R,w,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+he,0);g(w)&&p(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(pe){for(let he=0,Ae=k.length;he<Ae;he++){let me=k[he],de=n.get(me),ve=s.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(ve=R.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(ve,de.__webglTexture),fe(ve,me),q(y.__webglFramebuffer,R,me,s.COLOR_ATTACHMENT0+he,ve,0),g(me)&&p(ve)}t.unbindTexture()}else{let he=s.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(he=R.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(he,I.__webglTexture),fe(he,w),w.mipmaps&&w.mipmaps.length>0)for(let Ae=0;Ae<w.mipmaps.length;Ae++)q(y.__webglFramebuffer[Ae],R,w,s.COLOR_ATTACHMENT0,he,Ae);else q(y.__webglFramebuffer,R,w,s.COLOR_ATTACHMENT0,he,0);g(w)&&p(he),t.unbindTexture()}R.depthBuffer&&Re(R)}function D(R){let w=R.textures;for(let y=0,I=w.length;y<I;y++){let k=w[y];if(g(k)){let G=M(R),pe=n.get(k).__webglTexture;t.bindTexture(G,pe),p(G),t.unbindTexture()}}}let U=[],O=[];function z(R){if(R.samples>0){if(Y(R)===!1){let w=R.textures,y=R.width,I=R.height,k=s.COLOR_BUFFER_BIT,G=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,pe=n.get(R),he=w.length>1;if(he)for(let me=0;me<w.length;me++)t.bindFramebuffer(s.FRAMEBUFFER,pe.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+me,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,pe.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+me,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,pe.__webglMultisampledFramebuffer);let Ae=R.texture.mipmaps;Ae&&Ae.length>0?t.bindFramebuffer(s.DRAW_FRAMEBUFFER,pe.__webglFramebuffer[0]):t.bindFramebuffer(s.DRAW_FRAMEBUFFER,pe.__webglFramebuffer);for(let me=0;me<w.length;me++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(k|=s.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(k|=s.STENCIL_BUFFER_BIT)),he){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,pe.__webglColorRenderbuffer[me]);let de=n.get(w[me]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,de,0)}s.blitFramebuffer(0,0,y,I,0,0,y,I,k,s.NEAREST),l===!0&&(U.length=0,O.length=0,U.push(s.COLOR_ATTACHMENT0+me),R.depthBuffer&&R.resolveDepthBuffer===!1&&(U.push(G),O.push(G),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,O)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,U))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),he)for(let me=0;me<w.length;me++){t.bindFramebuffer(s.FRAMEBUFFER,pe.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+me,s.RENDERBUFFER,pe.__webglColorRenderbuffer[me]);let de=n.get(w[me]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,pe.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+me,s.TEXTURE_2D,de,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,pe.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&l){let w=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[w])}}}function se(R){return Math.min(i.maxSamples,R.samples)}function Y(R){let w=n.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function re(R){let w=o.render.frame;h.get(R)!==w&&(h.set(R,w),R.update())}function Ee(R,w){let y=R.colorSpace,I=R.format,k=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||y!==yi&&y!==Vn&&(et.getTransfer(y)===at?(I!==Ft||k!==gn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",y)),w}function Fe(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=W,this.resetTextureUnits=B,this.setTexture2D=te,this.setTexture2DArray=ne,this.setTexture3D=ae,this.setTextureCube=Q,this.rebindTextures=Pe,this.setupRenderTarget=L,this.updateRenderTargetMipmap=D,this.updateMultisampleRenderTarget=z,this.setupDepthRenderbuffer=Re,this.setupFrameBufferTexture=q,this.useMultisampledRTT=Y}function Tm(s,e){function t(n,i=Vn){let r,o=et.getTransfer(i);if(n===gn)return s.UNSIGNED_BYTE;if(n===Ta)return s.UNSIGNED_SHORT_4_4_4_4;if(n===Ca)return s.UNSIGNED_SHORT_5_5_5_1;if(n===gh)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===xh)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===ph)return s.BYTE;if(n===mh)return s.SHORT;if(n===ls)return s.UNSIGNED_SHORT;if(n===Aa)return s.INT;if(n===kn)return s.UNSIGNED_INT;if(n===Gt)return s.FLOAT;if(n===cs)return s.HALF_FLOAT;if(n===vh)return s.ALPHA;if(n===_h)return s.RGB;if(n===Ft)return s.RGBA;if(n===qi)return s.DEPTH_COMPONENT;if(n===us)return s.DEPTH_STENCIL;if(n===Ra)return s.RED;if(n===wr)return s.RED_INTEGER;if(n===Er)return s.RG;if(n===Pa)return s.RG_INTEGER;if(n===Ia)return s.RGBA_INTEGER;if(n===Ar||n===Tr||n===Cr||n===Rr)if(o===at)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ar)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Tr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Cr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Rr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ar)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Tr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Cr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Rr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Da||n===La||n===Ua||n===Na)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Da)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===La)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ua)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Na)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Fa||n===Oa||n===Ba)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Fa||n===Oa)return o===at?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ba)return o===at?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===za||n===ka||n===Va||n===Ha||n===Ga||n===Wa||n===Xa||n===qa||n===Ya||n===Za||n===Ja||n===Ka||n===$a||n===ja)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===za)return o===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ka)return o===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Va)return o===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ha)return o===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ga)return o===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Wa)return o===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Xa)return o===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===qa)return o===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ya)return o===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Za)return o===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ja)return o===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ka)return o===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===$a)return o===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ja)return o===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Qa||n===el||n===tl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Qa)return o===at?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===el)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===tl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===nl||n===il||n===sl||n===rl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===nl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===il)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===sl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===rl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===hs?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}var oy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ay=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,zd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new tr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Kt({vertexShader:oy,fragmentShader:ay,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new gt(new ss(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},kd=class extends an{constructor(e,t){super();let n=this,i=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,d=null,u=null,f=null,m=null,x=typeof XRWebGLBinding<"u",g=new zd,p={},M=t.getContextAttributes(),v=null,_=null,A=[],E=[],P=new Me,T=null,S=new bt;S.viewport=new tt;let b=new bt;b.viewport=new tt;let N=[S,b],B=new fa,W=null,j=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let H=A[J];return H===void 0&&(H=new ji,A[J]=H),H.getTargetRaySpace()},this.getControllerGrip=function(J){let H=A[J];return H===void 0&&(H=new ji,A[J]=H),H.getGripSpace()},this.getHand=function(J){let H=A[J];return H===void 0&&(H=new ji,A[J]=H),H.getHandSpace()};function te(J){let H=E.indexOf(J.inputSource);if(H===-1)return;let q=A[H];q!==void 0&&(q.update(J.inputSource,J.frame,c||o),q.dispatchEvent({type:J.type,data:J.inputSource}))}function ne(){i.removeEventListener("select",te),i.removeEventListener("selectstart",te),i.removeEventListener("selectend",te),i.removeEventListener("squeeze",te),i.removeEventListener("squeezestart",te),i.removeEventListener("squeezeend",te),i.removeEventListener("end",ne),i.removeEventListener("inputsourceschange",ae);for(let J=0;J<A.length;J++){let H=E[J];H!==null&&(E[J]=null,A[J].disconnect(H))}W=null,j=null,g.reset();for(let J in p)delete p[J];e.setRenderTarget(v),f=null,u=null,d=null,i=null,_=null,ge.stop(),n.isPresenting=!1,e.setPixelRatio(T),e.setSize(P.width,P.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){r=J,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){a=J,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(J){c=J},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d===null&&x&&(d=new XRWebGLBinding(i,t)),d},this.getFrame=function(){return m},this.getSession=function(){return i},this.setSession=async function(J){if(i=J,i!==null){if(v=e.getRenderTarget(),i.addEventListener("select",te),i.addEventListener("selectstart",te),i.addEventListener("selectend",te),i.addEventListener("squeeze",te),i.addEventListener("squeezestart",te),i.addEventListener("squeezeend",te),i.addEventListener("end",ne),i.addEventListener("inputsourceschange",ae),M.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(P),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let q=null,ie=null,ce=null;M.depth&&(ce=M.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,q=M.stencil?us:qi,ie=M.stencil?hs:kn);let Re={colorFormat:t.RGBA8,depthFormat:ce,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(Re),i.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),_=new ln(u.textureWidth,u.textureHeight,{format:Ft,type:gn,depthTexture:new er(u.textureWidth,u.textureHeight,ie,void 0,void 0,void 0,void 0,void 0,void 0,q),stencilBuffer:M.stencil,colorSpace:e.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}else{let q={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(i,t,q),i.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),_=new ln(f.framebufferWidth,f.framebufferHeight,{format:Ft,type:gn,colorSpace:e.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await i.requestReferenceSpace(a),ge.setContext(i),ge.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function ae(J){for(let H=0;H<J.removed.length;H++){let q=J.removed[H],ie=E.indexOf(q);ie>=0&&(E[ie]=null,A[ie].disconnect(q))}for(let H=0;H<J.added.length;H++){let q=J.added[H],ie=E.indexOf(q);if(ie===-1){for(let Re=0;Re<A.length;Re++)if(Re>=E.length){E.push(q),ie=Re;break}else if(E[Re]===null){E[Re]=q,ie=Re;break}if(ie===-1)break}let ce=A[ie];ce&&ce.connect(q)}}let Q=new F,ee=new F;function X(J,H,q){Q.setFromMatrixPosition(H.matrixWorld),ee.setFromMatrixPosition(q.matrixWorld);let ie=Q.distanceTo(ee),ce=H.projectionMatrix.elements,Re=q.projectionMatrix.elements,Pe=ce[14]/(ce[10]-1),L=ce[14]/(ce[10]+1),D=(ce[9]+1)/ce[5],U=(ce[9]-1)/ce[5],O=(ce[8]-1)/ce[0],z=(Re[8]+1)/Re[0],se=Pe*O,Y=Pe*z,re=ie/(-O+z),Ee=re*-O;if(H.matrixWorld.decompose(J.position,J.quaternion,J.scale),J.translateX(Ee),J.translateZ(re),J.matrixWorld.compose(J.position,J.quaternion,J.scale),J.matrixWorldInverse.copy(J.matrixWorld).invert(),ce[10]===-1)J.projectionMatrix.copy(H.projectionMatrix),J.projectionMatrixInverse.copy(H.projectionMatrixInverse);else{let Fe=Pe+re,R=L+re,w=se-Ee,y=Y+(ie-Ee),I=D*L/R*Fe,k=U*L/R*Fe;J.projectionMatrix.makePerspective(w,y,I,k,Fe,R),J.projectionMatrixInverse.copy(J.projectionMatrix).invert()}}function Z(J,H){H===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(H.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(i===null)return;let H=J.near,q=J.far;g.texture!==null&&(g.depthNear>0&&(H=g.depthNear),g.depthFar>0&&(q=g.depthFar)),B.near=b.near=S.near=H,B.far=b.far=S.far=q,(W!==B.near||j!==B.far)&&(i.updateRenderState({depthNear:B.near,depthFar:B.far}),W=B.near,j=B.far),B.layers.mask=J.layers.mask|6,S.layers.mask=B.layers.mask&3,b.layers.mask=B.layers.mask&5;let ie=J.parent,ce=B.cameras;Z(B,ie);for(let Re=0;Re<ce.length;Re++)Z(ce[Re],ie);ce.length===2?X(B,S,b):B.projectionMatrix.copy(S.projectionMatrix),fe(J,B,ie)};function fe(J,H,q){q===null?J.matrix.copy(H.matrixWorld):(J.matrix.copy(q.matrixWorld),J.matrix.invert(),J.matrix.multiply(H.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(H.projectionMatrix),J.projectionMatrixInverse.copy(H.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=Zi*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return B},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(J){l=J,u!==null&&(u.fixedFoveation=J),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=J)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(B)},this.getCameraTexture=function(J){return p[J]};let ue=null;function Se(J,H){if(h=H.getViewerPose(c||o),m=H,h!==null){let q=h.views;f!==null&&(e.setRenderTargetFramebuffer(_,f.framebuffer),e.setRenderTarget(_));let ie=!1;q.length!==B.cameras.length&&(B.cameras.length=0,ie=!0);for(let L=0;L<q.length;L++){let D=q[L],U=null;if(f!==null)U=f.getViewport(D);else{let z=d.getViewSubImage(u,D);U=z.viewport,L===0&&(e.setRenderTargetTextures(_,z.colorTexture,z.depthStencilTexture),e.setRenderTarget(_))}let O=N[L];O===void 0&&(O=new bt,O.layers.enable(L),O.viewport=new tt,N[L]=O),O.matrix.fromArray(D.transform.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale),O.projectionMatrix.fromArray(D.projectionMatrix),O.projectionMatrixInverse.copy(O.projectionMatrix).invert(),O.viewport.set(U.x,U.y,U.width,U.height),L===0&&(B.matrix.copy(O.matrix),B.matrix.decompose(B.position,B.quaternion,B.scale)),ie===!0&&B.cameras.push(O)}let ce=i.enabledFeatures;if(ce&&ce.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&x){d=n.getBinding();let L=d.getDepthInformation(q[0]);L&&L.isValid&&L.texture&&g.init(L,i.renderState)}if(ce&&ce.includes("camera-access")&&x){e.state.unbindTexture(),d=n.getBinding();for(let L=0;L<q.length;L++){let D=q[L].camera;if(D){let U=p[D];U||(U=new tr,p[D]=U);let O=d.getCameraImage(D);U.sourceTexture=O}}}}for(let q=0;q<A.length;q++){let ie=E[q],ce=A[q];ie!==null&&ce!==void 0&&ce.update(ie,H,c||o)}ue&&ue(J,H),H.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:H}),m=null}let ge=new bm;ge.setAnimationLoop(Se),this.setAnimationLoop=function(J){ue=J},this.dispose=function(){}}},ps=new Jt,ly=new qe;function cy(s,e){function t(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,yd(s)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function i(g,p,M,v,_){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),d(g,p)):p.isMeshPhongMaterial?(r(g,p),h(g,p)):p.isMeshStandardMaterial?(r(g,p),u(g,p),p.isMeshPhysicalMaterial&&f(g,p,_)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),x(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?l(g,p,M,v):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,t(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===Ot&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,t(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===Ot&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,t(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,t(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let M=e.get(p),v=M.envMap,_=M.envMapRotation;v&&(g.envMap.value=v,ps.copy(_),ps.x*=-1,ps.y*=-1,ps.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(ps.y*=-1,ps.z*=-1),g.envMapRotation.value.setFromMatrix4(ly.makeRotationFromEuler(ps)),g.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,M,v){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*M,g.scale.value=v*.5,p.map&&(g.map.value=p.map,t(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function d(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function u(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function f(g,p,M){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Ot&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=M.texture,g.transmissionSamplerSize.value.set(M.width,M.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function x(g,p){let M=e.get(p).light;g.referencePosition.value.setFromMatrixPosition(M.matrixWorld),g.nearDistance.value=M.shadow.camera.near,g.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function hy(s,e,t,n){let i={},r={},o=[],a=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function l(M,v){let _=v.program;n.uniformBlockBinding(M,_)}function c(M,v){let _=i[M.id];_===void 0&&(m(M),_=h(M),i[M.id]=_,M.addEventListener("dispose",g));let A=v.program;n.updateUBOMapping(M,A);let E=e.render.frame;r[M.id]!==E&&(u(M),r[M.id]=E)}function h(M){let v=d();M.__bindingPointIndex=v;let _=s.createBuffer(),A=M.__size,E=M.usage;return s.bindBuffer(s.UNIFORM_BUFFER,_),s.bufferData(s.UNIFORM_BUFFER,A,E),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,v,_),_}function d(){for(let M=0;M<a;M++)if(o.indexOf(M)===-1)return o.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(M){let v=i[M.id],_=M.uniforms,A=M.__cache;s.bindBuffer(s.UNIFORM_BUFFER,v);for(let E=0,P=_.length;E<P;E++){let T=Array.isArray(_[E])?_[E]:[_[E]];for(let S=0,b=T.length;S<b;S++){let N=T[S];if(f(N,E,S,A)===!0){let B=N.__offset,W=Array.isArray(N.value)?N.value:[N.value],j=0;for(let te=0;te<W.length;te++){let ne=W[te],ae=x(ne);typeof ne=="number"||typeof ne=="boolean"?(N.__data[0]=ne,s.bufferSubData(s.UNIFORM_BUFFER,B+j,N.__data)):ne.isMatrix3?(N.__data[0]=ne.elements[0],N.__data[1]=ne.elements[1],N.__data[2]=ne.elements[2],N.__data[3]=0,N.__data[4]=ne.elements[3],N.__data[5]=ne.elements[4],N.__data[6]=ne.elements[5],N.__data[7]=0,N.__data[8]=ne.elements[6],N.__data[9]=ne.elements[7],N.__data[10]=ne.elements[8],N.__data[11]=0):(ne.toArray(N.__data,j),j+=ae.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,B,N.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function f(M,v,_,A){let E=M.value,P=v+"_"+_;if(A[P]===void 0)return typeof E=="number"||typeof E=="boolean"?A[P]=E:A[P]=E.clone(),!0;{let T=A[P];if(typeof E=="number"||typeof E=="boolean"){if(T!==E)return A[P]=E,!0}else if(T.equals(E)===!1)return T.copy(E),!0}return!1}function m(M){let v=M.uniforms,_=0,A=16;for(let P=0,T=v.length;P<T;P++){let S=Array.isArray(v[P])?v[P]:[v[P]];for(let b=0,N=S.length;b<N;b++){let B=S[b],W=Array.isArray(B.value)?B.value:[B.value];for(let j=0,te=W.length;j<te;j++){let ne=W[j],ae=x(ne),Q=_%A,ee=Q%ae.boundary,X=Q+ee;_+=ee,X!==0&&A-X<ae.storage&&(_+=A-X),B.__data=new Float32Array(ae.storage/Float32Array.BYTES_PER_ELEMENT),B.__offset=_,_+=ae.storage}}}let E=_%A;return E>0&&(_+=A-E),M.__size=_,M.__cache={},this}function x(M){let v={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(v.boundary=4,v.storage=4):M.isVector2?(v.boundary=8,v.storage=8):M.isVector3||M.isColor?(v.boundary=16,v.storage=12):M.isVector4?(v.boundary=16,v.storage=16):M.isMatrix3?(v.boundary=48,v.storage=48):M.isMatrix4?(v.boundary=64,v.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),v}function g(M){let v=M.target;v.removeEventListener("dispose",g);let _=o.indexOf(v.__bindingPointIndex);o.splice(_,1),s.deleteBuffer(i[v.id]),delete i[v.id],delete r[v.id]}function p(){for(let M in i)s.deleteBuffer(i[M]);o=[],i={},r={}}return{bind:l,update:c,dispose:p}}var cl=class{constructor(e={}){let{canvas:t=_d(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;let m=new Uint32Array(4),x=new Int32Array(4),g=null,p=null,M=[],v=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Bn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let _=this,A=!1;this._outputColorSpace=Vt;let E=0,P=0,T=null,S=-1,b=null,N=new tt,B=new tt,W=null,j=new Ne(0),te=0,ne=t.width,ae=t.height,Q=1,ee=null,X=null,Z=new tt(0,0,ne,ae),fe=new tt(0,0,ne,ae),ue=!1,Se=new ni,ge=!1,J=!1,H=new qe,q=new F,ie=new tt,ce={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Re=!1;function Pe(){return T===null?Q:1}let L=n;function D(C,K){return t.getContext(C,K)}try{let C={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",we,!1),t.addEventListener("webglcontextrestored",De,!1),t.addEventListener("webglcontextcreationerror",be,!1),L===null){let K="webgl2";if(L=D(K,C),L===null)throw D(K)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let U,O,z,se,Y,re,Ee,Fe,R,w,y,I,k,G,pe,he,Ae,me,de,ve,_e,Te,Ce,ke;function V(){U=new Rv(L),U.init(),Te=new Tm(L,U),O=new bv(L,U,e,Te),z=new sy(L,U),O.reversedDepthBuffer&&u&&z.buffers.depth.setReversed(!0),se=new Dv(L),Y=new X_,re=new ry(L,U,z,Y,O,Te,se),Ee=new wv(_),Fe=new Cv(_),R=new Bg(L),Ce=new yv(L,R),w=new Pv(L,R,se,Ce),y=new Uv(L,w,R,se),de=new Lv(L,O,re),he=new Sv(Y),I=new W_(_,Ee,Fe,U,O,Ce,he),k=new cy(_,Y),G=new Y_,pe=new Q_(U),me=new _v(_,Ee,Fe,z,y,f,l),Ae=new ny(_,y,O),ke=new hy(L,se,O,z),ve=new Mv(L,U,se),_e=new Iv(L,U,se),se.programs=I.programs,_.capabilities=O,_.extensions=U,_.properties=Y,_.renderLists=G,_.shadowMap=Ae,_.state=z,_.info=se}V();let ye=new kd(_,L);this.xr=ye,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let C=U.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=U.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return Q},this.setPixelRatio=function(C){C!==void 0&&(Q=C,this.setSize(ne,ae,!1))},this.getSize=function(C){return C.set(ne,ae)},this.setSize=function(C,K,oe=!0){if(ye.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}ne=C,ae=K,t.width=Math.floor(C*Q),t.height=Math.floor(K*Q),oe===!0&&(t.style.width=C+"px",t.style.height=K+"px"),this.setViewport(0,0,C,K)},this.getDrawingBufferSize=function(C){return C.set(ne*Q,ae*Q).floor()},this.setDrawingBufferSize=function(C,K,oe){ne=C,ae=K,Q=oe,t.width=Math.floor(C*oe),t.height=Math.floor(K*oe),this.setViewport(0,0,C,K)},this.getCurrentViewport=function(C){return C.copy(N)},this.getViewport=function(C){return C.copy(Z)},this.setViewport=function(C,K,oe,le){C.isVector4?Z.set(C.x,C.y,C.z,C.w):Z.set(C,K,oe,le),z.viewport(N.copy(Z).multiplyScalar(Q).round())},this.getScissor=function(C){return C.copy(fe)},this.setScissor=function(C,K,oe,le){C.isVector4?fe.set(C.x,C.y,C.z,C.w):fe.set(C,K,oe,le),z.scissor(B.copy(fe).multiplyScalar(Q).round())},this.getScissorTest=function(){return ue},this.setScissorTest=function(C){z.setScissorTest(ue=C)},this.setOpaqueSort=function(C){ee=C},this.setTransparentSort=function(C){X=C},this.getClearColor=function(C){return C.copy(me.getClearColor())},this.setClearColor=function(){me.setClearColor(...arguments)},this.getClearAlpha=function(){return me.getClearAlpha()},this.setClearAlpha=function(){me.setClearAlpha(...arguments)},this.clear=function(C=!0,K=!0,oe=!0){let le=0;if(C){let $=!1;if(T!==null){let Ie=T.texture.format;$=Ie===Ia||Ie===Pa||Ie===wr}if($){let Ie=T.texture.type,Ue=Ie===gn||Ie===kn||Ie===ls||Ie===hs||Ie===Ta||Ie===Ca,Ve=me.getClearColor(),ze=me.getClearAlpha(),We=Ve.r,Ye=Ve.g,He=Ve.b;Ue?(m[0]=We,m[1]=Ye,m[2]=He,m[3]=ze,L.clearBufferuiv(L.COLOR,0,m)):(x[0]=We,x[1]=Ye,x[2]=He,x[3]=ze,L.clearBufferiv(L.COLOR,0,x))}else le|=L.COLOR_BUFFER_BIT}K&&(le|=L.DEPTH_BUFFER_BIT),oe&&(le|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear(le)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",we,!1),t.removeEventListener("webglcontextrestored",De,!1),t.removeEventListener("webglcontextcreationerror",be,!1),me.dispose(),G.dispose(),pe.dispose(),Y.dispose(),Ee.dispose(),Fe.dispose(),y.dispose(),Ce.dispose(),ke.dispose(),I.dispose(),ye.dispose(),ye.removeEventListener("sessionstart",Pn),ye.removeEventListener("sessionend",Hd),Pi.stop()};function we(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),A=!0}function De(){console.log("THREE.WebGLRenderer: Context Restored."),A=!1;let C=se.autoReset,K=Ae.enabled,oe=Ae.autoUpdate,le=Ae.needsUpdate,$=Ae.type;V(),se.autoReset=C,Ae.enabled=K,Ae.autoUpdate=oe,Ae.needsUpdate=le,Ae.type=$}function be(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function xe(C){let K=C.target;K.removeEventListener("dispose",xe),Oe(K)}function Oe(C){Je(C),Y.remove(C)}function Je(C){let K=Y.get(C).programs;K!==void 0&&(K.forEach(function(oe){I.releaseProgram(oe)}),C.isShaderMaterial&&I.releaseShaderCache(C))}this.renderBufferDirect=function(C,K,oe,le,$,Ie){K===null&&(K=ce);let Ue=$.isMesh&&$.matrixWorld.determinant()<0,Ve=Bm(C,K,oe,le,$);z.setMaterial(le,Ue);let ze=oe.index,We=1;if(le.wireframe===!0){if(ze=w.getWireframeAttribute(oe),ze===void 0)return;We=2}let Ye=oe.drawRange,He=oe.attributes.position,Qe=Ye.start*We,lt=(Ye.start+Ye.count)*We;Ie!==null&&(Qe=Math.max(Qe,Ie.start*We),lt=Math.min(lt,(Ie.start+Ie.count)*We)),ze!==null?(Qe=Math.max(Qe,0),lt=Math.min(lt,ze.count)):He!=null&&(Qe=Math.max(Qe,0),lt=Math.min(lt,He.count));let xt=lt-Qe;if(xt<0||xt===1/0)return;Ce.setup($,le,Ve,oe,ze);let ut,ct=ve;if(ze!==null&&(ut=R.get(ze),ct=_e,ct.setIndex(ut)),$.isMesh)le.wireframe===!0?(z.setLineWidth(le.wireframeLinewidth*Pe()),ct.setMode(L.LINES)):ct.setMode(L.TRIANGLES);else if($.isLine){let Ge=le.linewidth;Ge===void 0&&(Ge=1),z.setLineWidth(Ge*Pe()),$.isLineSegments?ct.setMode(L.LINES):$.isLineLoop?ct.setMode(L.LINE_LOOP):ct.setMode(L.LINE_STRIP)}else $.isPoints?ct.setMode(L.POINTS):$.isSprite&&ct.setMode(L.TRIANGLES);if($.isBatchedMesh)if($._multiDrawInstances!==null)Ys("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ct.renderMultiDrawInstances($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount,$._multiDrawInstances);else if(U.get("WEBGL_multi_draw"))ct.renderMultiDraw($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount);else{let Ge=$._multiDrawStarts,dt=$._multiDrawCounts,nt=$._multiDrawCount,Qt=ze?R.get(ze).bytesPerElement:1,vs=Y.get(le).currentProgram.getUniforms();for(let en=0;en<nt;en++)vs.setValue(L,"_gl_DrawID",en),ct.render(Ge[en]/Qt,dt[en])}else if($.isInstancedMesh)ct.renderInstances(Qe,xt,$.count);else if(oe.isInstancedBufferGeometry){let Ge=oe._maxInstanceCount!==void 0?oe._maxInstanceCount:1/0,dt=Math.min(oe.instanceCount,Ge);ct.renderInstances(Qe,xt,dt)}else ct.render(Qe,xt)};function ht(C,K,oe){C.transparent===!0&&C.side===Cn&&C.forceSinglePass===!1?(C.side=Ot,C.needsUpdate=!0,ul(C,K,oe),C.side=Un,C.needsUpdate=!0,ul(C,K,oe),C.side=Cn):ul(C,K,oe)}this.compile=function(C,K,oe=null){oe===null&&(oe=C),p=pe.get(oe),p.init(K),v.push(p),oe.traverseVisible(function($){$.isLight&&$.layers.test(K.layers)&&(p.pushLight($),$.castShadow&&p.pushShadow($))}),C!==oe&&C.traverseVisible(function($){$.isLight&&$.layers.test(K.layers)&&(p.pushLight($),$.castShadow&&p.pushShadow($))}),p.setupLights();let le=new Set;return C.traverse(function($){if(!($.isMesh||$.isPoints||$.isLine||$.isSprite))return;let Ie=$.material;if(Ie)if(Array.isArray(Ie))for(let Ue=0;Ue<Ie.length;Ue++){let Ve=Ie[Ue];ht(Ve,oe,$),le.add(Ve)}else ht(Ie,oe,$),le.add(Ie)}),p=v.pop(),le},this.compileAsync=function(C,K,oe=null){let le=this.compile(C,K,oe);return new Promise($=>{function Ie(){if(le.forEach(function(Ue){Y.get(Ue).currentProgram.isReady()&&le.delete(Ue)}),le.size===0){$(C);return}setTimeout(Ie,10)}U.get("KHR_parallel_shader_compile")!==null?Ie():setTimeout(Ie,10)})};let rt=null;function Hn(C){rt&&rt(C)}function Pn(){Pi.stop()}function Hd(){Pi.start()}let Pi=new bm;Pi.setAnimationLoop(Hn),typeof self<"u"&&Pi.setContext(self),this.setAnimationLoop=function(C){rt=C,ye.setAnimationLoop(C),C===null?Pi.stop():Pi.start()},ye.addEventListener("sessionstart",Pn),ye.addEventListener("sessionend",Hd),this.render=function(C,K){if(K!==void 0&&K.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),K.parent===null&&K.matrixWorldAutoUpdate===!0&&K.updateMatrixWorld(),ye.enabled===!0&&ye.isPresenting===!0&&(ye.cameraAutoUpdate===!0&&ye.updateCamera(K),K=ye.getCamera()),C.isScene===!0&&C.onBeforeRender(_,C,K,T),p=pe.get(C,v.length),p.init(K),v.push(p),H.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),Se.setFromProjectionMatrix(H,Zt,K.reversedDepth),J=this.localClippingEnabled,ge=he.init(this.clippingPlanes,J),g=G.get(C,M.length),g.init(),M.push(g),ye.enabled===!0&&ye.isPresenting===!0){let Ie=_.xr.getDepthSensingMesh();Ie!==null&&Ch(Ie,K,-1/0,_.sortObjects)}Ch(C,K,0,_.sortObjects),g.finish(),_.sortObjects===!0&&g.sort(ee,X),Re=ye.enabled===!1||ye.isPresenting===!1||ye.hasDepthSensing()===!1,Re&&me.addToRenderList(g,C),this.info.render.frame++,ge===!0&&he.beginShadows();let oe=p.state.shadowsArray;Ae.render(oe,C,K),ge===!0&&he.endShadows(),this.info.autoReset===!0&&this.info.reset();let le=g.opaque,$=g.transmissive;if(p.setupLights(),K.isArrayCamera){let Ie=K.cameras;if($.length>0)for(let Ue=0,Ve=Ie.length;Ue<Ve;Ue++){let ze=Ie[Ue];Wd(le,$,C,ze)}Re&&me.render(C);for(let Ue=0,Ve=Ie.length;Ue<Ve;Ue++){let ze=Ie[Ue];Gd(g,C,ze,ze.viewport)}}else $.length>0&&Wd(le,$,C,K),Re&&me.render(C),Gd(g,C,K);T!==null&&P===0&&(re.updateMultisampleRenderTarget(T),re.updateRenderTargetMipmap(T)),C.isScene===!0&&C.onAfterRender(_,C,K),Ce.resetDefaultState(),S=-1,b=null,v.pop(),v.length>0?(p=v[v.length-1],ge===!0&&he.setGlobalState(_.clippingPlanes,p.state.camera)):p=null,M.pop(),M.length>0?g=M[M.length-1]:g=null};function Ch(C,K,oe,le){if(C.visible===!1)return;if(C.layers.test(K.layers)){if(C.isGroup)oe=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(K);else if(C.isLight)p.pushLight(C),C.castShadow&&p.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||Se.intersectsSprite(C)){le&&ie.setFromMatrixPosition(C.matrixWorld).applyMatrix4(H);let Ue=y.update(C),Ve=C.material;Ve.visible&&g.push(C,Ue,Ve,oe,ie.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||Se.intersectsObject(C))){let Ue=y.update(C),Ve=C.material;if(le&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),ie.copy(C.boundingSphere.center)):(Ue.boundingSphere===null&&Ue.computeBoundingSphere(),ie.copy(Ue.boundingSphere.center)),ie.applyMatrix4(C.matrixWorld).applyMatrix4(H)),Array.isArray(Ve)){let ze=Ue.groups;for(let We=0,Ye=ze.length;We<Ye;We++){let He=ze[We],Qe=Ve[He.materialIndex];Qe&&Qe.visible&&g.push(C,Ue,Qe,oe,ie.z,He)}}else Ve.visible&&g.push(C,Ue,Ve,oe,ie.z,null)}}let Ie=C.children;for(let Ue=0,Ve=Ie.length;Ue<Ve;Ue++)Ch(Ie[Ue],K,oe,le)}function Gd(C,K,oe,le){let $=C.opaque,Ie=C.transmissive,Ue=C.transparent;p.setupLightsView(oe),ge===!0&&he.setGlobalState(_.clippingPlanes,oe),le&&z.viewport(N.copy(le)),$.length>0&&hl($,K,oe),Ie.length>0&&hl(Ie,K,oe),Ue.length>0&&hl(Ue,K,oe),z.buffers.depth.setTest(!0),z.buffers.depth.setMask(!0),z.buffers.color.setMask(!0),z.setPolygonOffset(!1)}function Wd(C,K,oe,le){if((oe.isScene===!0?oe.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[le.id]===void 0&&(p.state.transmissionRenderTarget[le.id]=new ln(1,1,{generateMipmaps:!0,type:U.has("EXT_color_buffer_half_float")||U.has("EXT_color_buffer_float")?cs:gn,minFilter:hn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:et.workingColorSpace}));let Ie=p.state.transmissionRenderTarget[le.id],Ue=le.viewport||N;Ie.setSize(Ue.z*_.transmissionResolutionScale,Ue.w*_.transmissionResolutionScale);let Ve=_.getRenderTarget(),ze=_.getActiveCubeFace(),We=_.getActiveMipmapLevel();_.setRenderTarget(Ie),_.getClearColor(j),te=_.getClearAlpha(),te<1&&_.setClearColor(16777215,.5),_.clear(),Re&&me.render(oe);let Ye=_.toneMapping;_.toneMapping=Bn;let He=le.viewport;if(le.viewport!==void 0&&(le.viewport=void 0),p.setupLightsView(le),ge===!0&&he.setGlobalState(_.clippingPlanes,le),hl(C,oe,le),re.updateMultisampleRenderTarget(Ie),re.updateRenderTargetMipmap(Ie),U.has("WEBGL_multisampled_render_to_texture")===!1){let Qe=!1;for(let lt=0,xt=K.length;lt<xt;lt++){let ut=K[lt],ct=ut.object,Ge=ut.geometry,dt=ut.material,nt=ut.group;if(dt.side===Cn&&ct.layers.test(le.layers)){let Qt=dt.side;dt.side=Ot,dt.needsUpdate=!0,Xd(ct,oe,le,Ge,dt,nt),dt.side=Qt,dt.needsUpdate=!0,Qe=!0}}Qe===!0&&(re.updateMultisampleRenderTarget(Ie),re.updateRenderTargetMipmap(Ie))}_.setRenderTarget(Ve,ze,We),_.setClearColor(j,te),He!==void 0&&(le.viewport=He),_.toneMapping=Ye}function hl(C,K,oe){let le=K.isScene===!0?K.overrideMaterial:null;for(let $=0,Ie=C.length;$<Ie;$++){let Ue=C[$],Ve=Ue.object,ze=Ue.geometry,We=Ue.group,Ye=Ue.material;Ye.allowOverride===!0&&le!==null&&(Ye=le),Ve.layers.test(oe.layers)&&Xd(Ve,K,oe,ze,Ye,We)}}function Xd(C,K,oe,le,$,Ie){C.onBeforeRender(_,K,oe,le,$,Ie),C.modelViewMatrix.multiplyMatrices(oe.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),$.onBeforeRender(_,K,oe,le,C,Ie),$.transparent===!0&&$.side===Cn&&$.forceSinglePass===!1?($.side=Ot,$.needsUpdate=!0,_.renderBufferDirect(oe,K,le,$,C,Ie),$.side=Un,$.needsUpdate=!0,_.renderBufferDirect(oe,K,le,$,C,Ie),$.side=Cn):_.renderBufferDirect(oe,K,le,$,C,Ie),C.onAfterRender(_,K,oe,le,$,Ie)}function ul(C,K,oe){K.isScene!==!0&&(K=ce);let le=Y.get(C),$=p.state.lights,Ie=p.state.shadowsArray,Ue=$.state.version,Ve=I.getParameters(C,$.state,Ie,K,oe),ze=I.getProgramCacheKey(Ve),We=le.programs;le.environment=C.isMeshStandardMaterial?K.environment:null,le.fog=K.fog,le.envMap=(C.isMeshStandardMaterial?Fe:Ee).get(C.envMap||le.environment),le.envMapRotation=le.environment!==null&&C.envMap===null?K.environmentRotation:C.envMapRotation,We===void 0&&(C.addEventListener("dispose",xe),We=new Map,le.programs=We);let Ye=We.get(ze);if(Ye!==void 0){if(le.currentProgram===Ye&&le.lightsStateVersion===Ue)return Yd(C,Ve),Ye}else Ve.uniforms=I.getUniforms(C),C.onBeforeCompile(Ve,_),Ye=I.acquireProgram(Ve,ze),We.set(ze,Ye),le.uniforms=Ve.uniforms;let He=le.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(He.clippingPlanes=he.uniform),Yd(C,Ve),le.needsLights=km(C),le.lightsStateVersion=Ue,le.needsLights&&(He.ambientLightColor.value=$.state.ambient,He.lightProbe.value=$.state.probe,He.directionalLights.value=$.state.directional,He.directionalLightShadows.value=$.state.directionalShadow,He.spotLights.value=$.state.spot,He.spotLightShadows.value=$.state.spotShadow,He.rectAreaLights.value=$.state.rectArea,He.ltc_1.value=$.state.rectAreaLTC1,He.ltc_2.value=$.state.rectAreaLTC2,He.pointLights.value=$.state.point,He.pointLightShadows.value=$.state.pointShadow,He.hemisphereLights.value=$.state.hemi,He.directionalShadowMap.value=$.state.directionalShadowMap,He.directionalShadowMatrix.value=$.state.directionalShadowMatrix,He.spotShadowMap.value=$.state.spotShadowMap,He.spotLightMatrix.value=$.state.spotLightMatrix,He.spotLightMap.value=$.state.spotLightMap,He.pointShadowMap.value=$.state.pointShadowMap,He.pointShadowMatrix.value=$.state.pointShadowMatrix),le.currentProgram=Ye,le.uniformsList=null,Ye}function qd(C){if(C.uniformsList===null){let K=C.currentProgram.getUniforms();C.uniformsList=Dr.seqWithValue(K.seq,C.uniforms)}return C.uniformsList}function Yd(C,K){let oe=Y.get(C);oe.outputColorSpace=K.outputColorSpace,oe.batching=K.batching,oe.batchingColor=K.batchingColor,oe.instancing=K.instancing,oe.instancingColor=K.instancingColor,oe.instancingMorph=K.instancingMorph,oe.skinning=K.skinning,oe.morphTargets=K.morphTargets,oe.morphNormals=K.morphNormals,oe.morphColors=K.morphColors,oe.morphTargetsCount=K.morphTargetsCount,oe.numClippingPlanes=K.numClippingPlanes,oe.numIntersection=K.numClipIntersection,oe.vertexAlphas=K.vertexAlphas,oe.vertexTangents=K.vertexTangents,oe.toneMapping=K.toneMapping}function Bm(C,K,oe,le,$){K.isScene!==!0&&(K=ce),re.resetTextureUnits();let Ie=K.fog,Ue=le.isMeshStandardMaterial?K.environment:null,Ve=T===null?_.outputColorSpace:T.isXRRenderTarget===!0?T.texture.colorSpace:yi,ze=(le.isMeshStandardMaterial?Fe:Ee).get(le.envMap||Ue),We=le.vertexColors===!0&&!!oe.attributes.color&&oe.attributes.color.itemSize===4,Ye=!!oe.attributes.tangent&&(!!le.normalMap||le.anisotropy>0),He=!!oe.morphAttributes.position,Qe=!!oe.morphAttributes.normal,lt=!!oe.morphAttributes.color,xt=Bn;le.toneMapped&&(T===null||T.isXRRenderTarget===!0)&&(xt=_.toneMapping);let ut=oe.morphAttributes.position||oe.morphAttributes.normal||oe.morphAttributes.color,ct=ut!==void 0?ut.length:0,Ge=Y.get(le),dt=p.state.lights;if(ge===!0&&(J===!0||C!==b)){let zt=C===b&&le.id===S;he.setState(le,C,zt)}let nt=!1;le.version===Ge.__version?(Ge.needsLights&&Ge.lightsStateVersion!==dt.state.version||Ge.outputColorSpace!==Ve||$.isBatchedMesh&&Ge.batching===!1||!$.isBatchedMesh&&Ge.batching===!0||$.isBatchedMesh&&Ge.batchingColor===!0&&$.colorTexture===null||$.isBatchedMesh&&Ge.batchingColor===!1&&$.colorTexture!==null||$.isInstancedMesh&&Ge.instancing===!1||!$.isInstancedMesh&&Ge.instancing===!0||$.isSkinnedMesh&&Ge.skinning===!1||!$.isSkinnedMesh&&Ge.skinning===!0||$.isInstancedMesh&&Ge.instancingColor===!0&&$.instanceColor===null||$.isInstancedMesh&&Ge.instancingColor===!1&&$.instanceColor!==null||$.isInstancedMesh&&Ge.instancingMorph===!0&&$.morphTexture===null||$.isInstancedMesh&&Ge.instancingMorph===!1&&$.morphTexture!==null||Ge.envMap!==ze||le.fog===!0&&Ge.fog!==Ie||Ge.numClippingPlanes!==void 0&&(Ge.numClippingPlanes!==he.numPlanes||Ge.numIntersection!==he.numIntersection)||Ge.vertexAlphas!==We||Ge.vertexTangents!==Ye||Ge.morphTargets!==He||Ge.morphNormals!==Qe||Ge.morphColors!==lt||Ge.toneMapping!==xt||Ge.morphTargetsCount!==ct)&&(nt=!0):(nt=!0,Ge.__version=le.version);let Qt=Ge.currentProgram;nt===!0&&(Qt=ul(le,K,$));let vs=!1,en=!1,Fr=!1,ft=Qt.getUniforms(),un=Ge.uniforms;if(z.useProgram(Qt.program)&&(vs=!0,en=!0,Fr=!0),le.id!==S&&(S=le.id,en=!0),vs||b!==C){z.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),ft.setValue(L,"projectionMatrix",C.projectionMatrix),ft.setValue(L,"viewMatrix",C.matrixWorldInverse);let Xt=ft.map.cameraPosition;Xt!==void 0&&Xt.setValue(L,q.setFromMatrixPosition(C.matrixWorld)),O.logarithmicDepthBuffer&&ft.setValue(L,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(le.isMeshPhongMaterial||le.isMeshToonMaterial||le.isMeshLambertMaterial||le.isMeshBasicMaterial||le.isMeshStandardMaterial||le.isShaderMaterial)&&ft.setValue(L,"isOrthographic",C.isOrthographicCamera===!0),b!==C&&(b=C,en=!0,Fr=!0)}if($.isSkinnedMesh){ft.setOptional(L,$,"bindMatrix"),ft.setOptional(L,$,"bindMatrixInverse");let zt=$.skeleton;zt&&(zt.boneTexture===null&&zt.computeBoneTexture(),ft.setValue(L,"boneTexture",zt.boneTexture,re))}$.isBatchedMesh&&(ft.setOptional(L,$,"batchingTexture"),ft.setValue(L,"batchingTexture",$._matricesTexture,re),ft.setOptional(L,$,"batchingIdTexture"),ft.setValue(L,"batchingIdTexture",$._indirectTexture,re),ft.setOptional(L,$,"batchingColorTexture"),$._colorsTexture!==null&&ft.setValue(L,"batchingColorTexture",$._colorsTexture,re));let dn=oe.morphAttributes;if((dn.position!==void 0||dn.normal!==void 0||dn.color!==void 0)&&de.update($,oe,Qt),(en||Ge.receiveShadow!==$.receiveShadow)&&(Ge.receiveShadow=$.receiveShadow,ft.setValue(L,"receiveShadow",$.receiveShadow)),le.isMeshGouraudMaterial&&le.envMap!==null&&(un.envMap.value=ze,un.flipEnvMap.value=ze.isCubeTexture&&ze.isRenderTargetTexture===!1?-1:1),le.isMeshStandardMaterial&&le.envMap===null&&K.environment!==null&&(un.envMapIntensity.value=K.environmentIntensity),en&&(ft.setValue(L,"toneMappingExposure",_.toneMappingExposure),Ge.needsLights&&zm(un,Fr),Ie&&le.fog===!0&&k.refreshFogUniforms(un,Ie),k.refreshMaterialUniforms(un,le,Q,ae,p.state.transmissionRenderTarget[C.id]),Dr.upload(L,qd(Ge),un,re)),le.isShaderMaterial&&le.uniformsNeedUpdate===!0&&(Dr.upload(L,qd(Ge),un,re),le.uniformsNeedUpdate=!1),le.isSpriteMaterial&&ft.setValue(L,"center",$.center),ft.setValue(L,"modelViewMatrix",$.modelViewMatrix),ft.setValue(L,"normalMatrix",$.normalMatrix),ft.setValue(L,"modelMatrix",$.matrixWorld),le.isShaderMaterial||le.isRawShaderMaterial){let zt=le.uniformsGroups;for(let Xt=0,Rh=zt.length;Xt<Rh;Xt++){let Ii=zt[Xt];ke.update(Ii,Qt),ke.bind(Ii,Qt)}}return Qt}function zm(C,K){C.ambientLightColor.needsUpdate=K,C.lightProbe.needsUpdate=K,C.directionalLights.needsUpdate=K,C.directionalLightShadows.needsUpdate=K,C.pointLights.needsUpdate=K,C.pointLightShadows.needsUpdate=K,C.spotLights.needsUpdate=K,C.spotLightShadows.needsUpdate=K,C.rectAreaLights.needsUpdate=K,C.hemisphereLights.needsUpdate=K}function km(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return P},this.getRenderTarget=function(){return T},this.setRenderTargetTextures=function(C,K,oe){let le=Y.get(C);le.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,le.__autoAllocateDepthBuffer===!1&&(le.__useRenderToTexture=!1),Y.get(C.texture).__webglTexture=K,Y.get(C.depthTexture).__webglTexture=le.__autoAllocateDepthBuffer?void 0:oe,le.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,K){let oe=Y.get(C);oe.__webglFramebuffer=K,oe.__useDefaultFramebuffer=K===void 0};let Vm=L.createFramebuffer();this.setRenderTarget=function(C,K=0,oe=0){T=C,E=K,P=oe;let le=!0,$=null,Ie=!1,Ue=!1;if(C){let ze=Y.get(C);if(ze.__useDefaultFramebuffer!==void 0)z.bindFramebuffer(L.FRAMEBUFFER,null),le=!1;else if(ze.__webglFramebuffer===void 0)re.setupRenderTarget(C);else if(ze.__hasExternalTextures)re.rebindTextures(C,Y.get(C.texture).__webglTexture,Y.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let He=C.depthTexture;if(ze.__boundDepthTexture!==He){if(He!==null&&Y.has(He)&&(C.width!==He.image.width||C.height!==He.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");re.setupDepthRenderbuffer(C)}}let We=C.texture;(We.isData3DTexture||We.isDataArrayTexture||We.isCompressedArrayTexture)&&(Ue=!0);let Ye=Y.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(Ye[K])?$=Ye[K][oe]:$=Ye[K],Ie=!0):C.samples>0&&re.useMultisampledRTT(C)===!1?$=Y.get(C).__webglMultisampledFramebuffer:Array.isArray(Ye)?$=Ye[oe]:$=Ye,N.copy(C.viewport),B.copy(C.scissor),W=C.scissorTest}else N.copy(Z).multiplyScalar(Q).floor(),B.copy(fe).multiplyScalar(Q).floor(),W=ue;if(oe!==0&&($=Vm),z.bindFramebuffer(L.FRAMEBUFFER,$)&&le&&z.drawBuffers(C,$),z.viewport(N),z.scissor(B),z.setScissorTest(W),Ie){let ze=Y.get(C.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+K,ze.__webglTexture,oe)}else if(Ue){let ze=K;for(let We=0;We<C.textures.length;We++){let Ye=Y.get(C.textures[We]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+We,Ye.__webglTexture,oe,ze)}}else if(C!==null&&oe!==0){let ze=Y.get(C.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,ze.__webglTexture,oe)}S=-1},this.readRenderTargetPixels=function(C,K,oe,le,$,Ie,Ue,Ve=0){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ze=Y.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Ue!==void 0&&(ze=ze[Ue]),ze){z.bindFramebuffer(L.FRAMEBUFFER,ze);try{let We=C.textures[Ve],Ye=We.format,He=We.type;if(!O.textureFormatReadable(Ye)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!O.textureTypeReadable(He)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}K>=0&&K<=C.width-le&&oe>=0&&oe<=C.height-$&&(C.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+Ve),L.readPixels(K,oe,le,$,Te.convert(Ye),Te.convert(He),Ie))}finally{let We=T!==null?Y.get(T).__webglFramebuffer:null;z.bindFramebuffer(L.FRAMEBUFFER,We)}}},this.readRenderTargetPixelsAsync=async function(C,K,oe,le,$,Ie,Ue,Ve=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ze=Y.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Ue!==void 0&&(ze=ze[Ue]),ze)if(K>=0&&K<=C.width-le&&oe>=0&&oe<=C.height-$){z.bindFramebuffer(L.FRAMEBUFFER,ze);let We=C.textures[Ve],Ye=We.format,He=We.type;if(!O.textureFormatReadable(Ye))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!O.textureTypeReadable(He))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Qe=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,Qe),L.bufferData(L.PIXEL_PACK_BUFFER,Ie.byteLength,L.STREAM_READ),C.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+Ve),L.readPixels(K,oe,le,$,Te.convert(Ye),Te.convert(He),0);let lt=T!==null?Y.get(T).__webglFramebuffer:null;z.bindFramebuffer(L.FRAMEBUFFER,lt);let xt=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await Gp(L,xt,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,Qe),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,Ie),L.deleteBuffer(Qe),L.deleteSync(xt),Ie}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,K=null,oe=0){let le=Math.pow(2,-oe),$=Math.floor(C.image.width*le),Ie=Math.floor(C.image.height*le),Ue=K!==null?K.x:0,Ve=K!==null?K.y:0;re.setTexture2D(C,0),L.copyTexSubImage2D(L.TEXTURE_2D,oe,0,0,Ue,Ve,$,Ie),z.unbindTexture()};let Hm=L.createFramebuffer(),Gm=L.createFramebuffer();this.copyTextureToTexture=function(C,K,oe=null,le=null,$=0,Ie=null){Ie===null&&($!==0?(Ys("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Ie=$,$=0):Ie=0);let Ue,Ve,ze,We,Ye,He,Qe,lt,xt,ut=C.isCompressedTexture?C.mipmaps[Ie]:C.image;if(oe!==null)Ue=oe.max.x-oe.min.x,Ve=oe.max.y-oe.min.y,ze=oe.isBox3?oe.max.z-oe.min.z:1,We=oe.min.x,Ye=oe.min.y,He=oe.isBox3?oe.min.z:0;else{let dn=Math.pow(2,-$);Ue=Math.floor(ut.width*dn),Ve=Math.floor(ut.height*dn),C.isDataArrayTexture?ze=ut.depth:C.isData3DTexture?ze=Math.floor(ut.depth*dn):ze=1,We=0,Ye=0,He=0}le!==null?(Qe=le.x,lt=le.y,xt=le.z):(Qe=0,lt=0,xt=0);let ct=Te.convert(K.format),Ge=Te.convert(K.type),dt;K.isData3DTexture?(re.setTexture3D(K,0),dt=L.TEXTURE_3D):K.isDataArrayTexture||K.isCompressedArrayTexture?(re.setTexture2DArray(K,0),dt=L.TEXTURE_2D_ARRAY):(re.setTexture2D(K,0),dt=L.TEXTURE_2D),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,K.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,K.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,K.unpackAlignment);let nt=L.getParameter(L.UNPACK_ROW_LENGTH),Qt=L.getParameter(L.UNPACK_IMAGE_HEIGHT),vs=L.getParameter(L.UNPACK_SKIP_PIXELS),en=L.getParameter(L.UNPACK_SKIP_ROWS),Fr=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,ut.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,ut.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,We),L.pixelStorei(L.UNPACK_SKIP_ROWS,Ye),L.pixelStorei(L.UNPACK_SKIP_IMAGES,He);let ft=C.isDataArrayTexture||C.isData3DTexture,un=K.isDataArrayTexture||K.isData3DTexture;if(C.isDepthTexture){let dn=Y.get(C),zt=Y.get(K),Xt=Y.get(dn.__renderTarget),Rh=Y.get(zt.__renderTarget);z.bindFramebuffer(L.READ_FRAMEBUFFER,Xt.__webglFramebuffer),z.bindFramebuffer(L.DRAW_FRAMEBUFFER,Rh.__webglFramebuffer);for(let Ii=0;Ii<ze;Ii++)ft&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Y.get(C).__webglTexture,$,He+Ii),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Y.get(K).__webglTexture,Ie,xt+Ii)),L.blitFramebuffer(We,Ye,Ue,Ve,Qe,lt,Ue,Ve,L.DEPTH_BUFFER_BIT,L.NEAREST);z.bindFramebuffer(L.READ_FRAMEBUFFER,null),z.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if($!==0||C.isRenderTargetTexture||Y.has(C)){let dn=Y.get(C),zt=Y.get(K);z.bindFramebuffer(L.READ_FRAMEBUFFER,Hm),z.bindFramebuffer(L.DRAW_FRAMEBUFFER,Gm);for(let Xt=0;Xt<ze;Xt++)ft?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,dn.__webglTexture,$,He+Xt):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,dn.__webglTexture,$),un?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,zt.__webglTexture,Ie,xt+Xt):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,zt.__webglTexture,Ie),$!==0?L.blitFramebuffer(We,Ye,Ue,Ve,Qe,lt,Ue,Ve,L.COLOR_BUFFER_BIT,L.NEAREST):un?L.copyTexSubImage3D(dt,Ie,Qe,lt,xt+Xt,We,Ye,Ue,Ve):L.copyTexSubImage2D(dt,Ie,Qe,lt,We,Ye,Ue,Ve);z.bindFramebuffer(L.READ_FRAMEBUFFER,null),z.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else un?C.isDataTexture||C.isData3DTexture?L.texSubImage3D(dt,Ie,Qe,lt,xt,Ue,Ve,ze,ct,Ge,ut.data):K.isCompressedArrayTexture?L.compressedTexSubImage3D(dt,Ie,Qe,lt,xt,Ue,Ve,ze,ct,ut.data):L.texSubImage3D(dt,Ie,Qe,lt,xt,Ue,Ve,ze,ct,Ge,ut):C.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,Ie,Qe,lt,Ue,Ve,ct,Ge,ut.data):C.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,Ie,Qe,lt,ut.width,ut.height,ct,ut.data):L.texSubImage2D(L.TEXTURE_2D,Ie,Qe,lt,Ue,Ve,ct,Ge,ut);L.pixelStorei(L.UNPACK_ROW_LENGTH,nt),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Qt),L.pixelStorei(L.UNPACK_SKIP_PIXELS,vs),L.pixelStorei(L.UNPACK_SKIP_ROWS,en),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Fr),Ie===0&&K.generateMipmaps&&L.generateMipmap(dt),z.unbindTexture()},this.initRenderTarget=function(C){Y.get(C).__webglFramebuffer===void 0&&re.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?re.setTextureCube(C,0):C.isData3DTexture?re.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?re.setTexture2DArray(C,0):re.setTexture2D(C,0),z.unbindTexture()},this.resetState=function(){E=0,P=0,T=null,z.reset(),Ce.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Zt}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=et._getDrawingBufferColorSpace(e),t.unpackColorSpace=et._getUnpackColorSpace()}};function Cm(s,e,t){let{heights:n,cliff:i,moss:r,shade:o,noise:a,river:l}=t,c=1921,h=1201,d=new s.Group;d.name="群峰 · 冰川谷地与陆架",e.add(d);let u=X=>Math.min(1,Math.max(0,X));function f(X,Z,fe){let ue=new s.DataTexture(X,Z,fe,s.RGBAFormat);return ue.magFilter=ue.minFilter=s.LinearFilter,ue.needsUpdate=!0,ue}let m=new Uint8Array(c*h*4);for(let X=0,Z=0;X<h;X++)for(let fe=0;fe<c;fe++,Z++){let ue=0,Se=0;for(let H=1;H<=3;H++){let q=H===1?.69:H===2?.23:.08;ue+=q*(n[Z-Math.min(fe,H)]-n[Z+Math.min(c-fe-1,H)])/(100*H),Se+=q*(n[Z-c*Math.min(X,H)]-n[Z+c*Math.min(h-X-1,H)])/(100*H)}let ge=127/Math.sqrt(1+ue*ue+Se*Se),J=n[Z]+1024;m[4*Z]=J>>>8,m[4*Z+1]=J&255,m[4*Z+2]=Math.round(128+ge*ue),m[4*Z+3]=Math.round(128+ge*Se)}let x=2401,g=1441,p=new Uint8Array(x*g*4);for(let X=0;X<l.length-1;X++){let[Z,fe,ue,Se]=l[X],[ge,J,H,q]=l[X+1],ie=ge-Z,ce=J-fe,Re=1/Math.max(1e-9,ie*ie+ce*ce),Pe=Math.max(Se,q)*.0027+.06,L=Math.max(0,Math.floor((Math.min(Z,ge)-Pe-34)*80)),D=Math.min(x-1,Math.ceil((Math.max(Z,ge)+Pe-34)*80)),U=Math.max(0,Math.floor((Math.min(fe,J)-Pe)*80)),O=Math.min(g-1,Math.ceil((Math.max(fe,J)+Pe)*80));for(let z=U;z<=O;z++)for(let se=L;se<=D;se++){let Y=se/80+34-Z,re=z/80-fe,Ee=u((Y*ie+re*ce)*Re),R=Math.sqrt((Y-Ee*ie)**2+(re-Ee*ce)**2)*1e3/Math.max(23,Se+(q-Se)*Ee),w=Math.round(255*u(1-R/2.75)),y=4*(z*x+se);if(w<=p[y])continue;let I=Math.round((ue+(H-ue)*Ee)*16);p[y]=w,p[y+1]=Y*ce-re*ie>0?255:0,p[y+2]=I>>>8,p[y+3]=I&255}}let M=f(m,c,h),v=f(p,x,g);function _(){let X=new Float32Array(262144),Z=new Uint8Array(X.length*4),fe=17639,ue=Float32Array.from({length:65536},()=>(fe=Math.imul(fe,1664525)+1013904223>>>0,fe/4294967296-.5)),Se=(ie,ce)=>(ie&511)+(ce&511)*512,ge=(ie,ce)=>ue[ie*181+ce*197&65535],J=(ie,ce,Re,Pe)=>{let L=ie*Re,D=ce*Pe,U=Math.floor(L),O=Math.floor(D),z=L-U,se=D-O,Y=(U+Re)%Re,re=(O+Pe)%Pe,Ee=(Y+1)%Re,Fe=(re+1)%Pe;return(ge(Y,re)*(1-z)+ge(Ee,re)*z)*(1-se)+(ge(Y,Fe)*(1-z)+ge(Ee,Fe)*z)*se};for(let ie=0;ie<512;ie++)for(let ce=0;ce<512;ce++){let Re=ce/512,Pe=ie/512,L=Se(ce,ie),D=J(Re,Pe,41,24)*.021+J(Re,Pe,146,125)*.006,U=Re+.034*J(Re,Pe,6,7)+D,O=Pe+.061*J(Re,Pe,9,8)+D*.6,z=Math.abs(J(U,O,53,17)+.24*J(U,O,91,29));X[L]=.81*J(U,O,16,52)+.39*J(U,O,47,89)+.29*J(U,O,12,191)+.21*J(U,O,143,273)+.58*J(U,O,68,13)+.28*J(U,O,134,33)+.34*Math.min(1,13*z)+.11*ue[L&65535]-.26}let H=ie=>Math.round(255*u(.5+.5*ie/(.86+Math.abs(ie))));for(let ie=0;ie<512;ie++)for(let ce=0;ce<512;ce++){let Re=Se(ce,ie),Pe=0,L=0,D=0;for(let U=1;U<=8;U*=2){let O=X[Se(ce-U,ie)],z=X[Se(ce,ie-U)],se=X[Se(ce+U,ie)],Y=X[Se(ce,ie+U)];Pe+=(O-se)/U,L+=(z-Y)/U,D+=(X[Re]-.25*(O+se+z+Y))/Math.sqrt(U)}Z[4*Re]=H(Pe*3.8),Z[4*Re+1]=H(L*3.8),Z[4*Re+2]=H(D*5.1),Z[4*Re+3]=H(X[Re]*3.15+L)}let q=f(Z,512,512);return q.wrapS=q.wrapT=s.RepeatWrapping,q.minFilter=s.LinearMipmapLinearFilter,q.generateMipmaps=!0,q.needsUpdate=!0,q}let A=_();for(let X of[i,r])X.wrapS=X.wrapT=s.RepeatWrapping,X.minFilter=s.LinearMipmapLinearFilter,X.generateMipmaps=!0,X.anisotropy=2,X.needsUpdate=!0;let E=Object.fromEntries(Object.entries({dem:M,channel:v,shade:o,cliff:i,moss:r,veins:A,noise:a,t:0,dusk:0,L:new s.Vector3(-.64,.52,-.57).normalize()}).map(([X,Z])=>[X,{value:Z}])),P=`
    precision highp sampler3D;
    uniform sampler2D dem,channel,shade,cliff,moss,veins;
    uniform sampler3D noise;
    uniform float t,dusk;
    varying vec3 p;
    float sat(float x){return clamp(x,0.,1.);}
    uniform vec3 L;
    float bake(){return smoothstep(.921,.997,dot(L,vec3(-.648,.527,-.578)));}
    vec2 grid(vec2 x){return 1.-abs(mod((x+12.)/vec2(96.,60.),2.)-1.);}
    vec2 tc(vec2 x){return (grid(x)*vec2(1920.,1200.)+.5)/vec2(1921.,1201.);}
    float H(vec4 e){return dot(e.rg,vec2(65.28,.255))-1.024;}
    vec4 riverAt(vec2 x){return texture2D(channel,((x-vec2(34.,0.))*80.+.5)/vec2(2401.,1441.));}
    vec2 N(vec3 x){return textureLod(noise,x,0.).rg-.5;}
    float lum(vec3 a){return dot(a,vec3(.25,.62,.13));}
  `,T=P+`
    varying float blocked;
    float elev(vec2 x){ return H(texture2D(dem,tc(x))); }
    float coarse(vec2 x,float g){
      vec2 cell=floor((x+12.)/g)*g-12.,f=clamp((x-cell)/g,0.,1.);
      float a=elev(cell),b=elev(cell+vec2(g,0.));
      float c=elev(cell+vec2(0.,g)),d=elev(cell+g);
      return mix(mix(a,b,f.x),mix(c,d,f.x),f.y);
    }
    void main(){
      vec2 x=(modelMatrix*vec4(position,1.)).xz;
      float dist=length(cameraPosition.xz-x);
      float alpine=1.-smoothstep(4.,10.,abs(x.y));
      float lod=clamp(log2(max(1.,dist/mix(6.4,17.1,alpine))),0.,3.);
      float g=.05*exp2(floor(lod));
      float z=mix(coarse(x,g),coarse(x,g*2.),smoothstep(.03,.97,fract(lod)));
      float falloff=smoothstep(0.,14.,max(max(-12.-x.x,x.x-84.),-12.-x.y));
      z*=1.-.29*falloff;
      if(z>.01&&dist<5.9){
        vec2 n=texture2D(dem,tc(x)).ba*2.-1.;
        vec2 sh=N(vec3(x*.59,z*.49));
        vec2 chip=N(vec3(x*1.76,z*.53));
        z+=dot(n,n)*mix(1.,.21,smoothstep(1.65,2.12,z))*(.123*sh.x+.072*chip.y)*(1.-smoothstep(2.6,5.9,dist));
      }
      vec4 stream=riverAt(x);
      float stage=dot(stream.ba,vec2(4.08,.0159375));
      z=mix(z,stage,smoothstep(.35,.68,stream.r));
      blocked=0.;
      if(L.y>-.03&&bake()<.999&&z>-.02){
        float ds=.085;
        for(int i=0;i<10;i++){
          float dz=elev(x+ds*L.xz)-z-ds*max(.013,L.y);
          blocked=max(blocked,smoothstep(.009,.041+.083*ds,dz));
          ds*=1.81;
        }
      }
      p=vec3(x.x,z+position.y,x.y);
      gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
    }`,S=P+`
    varying float blocked;
    void main(){
      vec2 x=p.xz,uv=tc(x);
      vec4 e=texture2D(dem,uv);
      vec3 occ=texture2D(shade,vec2(uv.x,1.-uv.y)).rgb;
      vec2 slope=(e.ba*255.-128.)/127.;
      vec2 parity=sign(vec2(96.,60.)-mod(x+12.,vec2(192.,120.)));
      slope*=parity;
      vec3 norm=normalize(vec3(slope.x,sqrt(max(.008,1.-dot(slope,slope))),slope.y));
      vec3 eye=cameraPosition-p;
      float d=length(eye),alt=p.y;
      float face=dot(norm,L);
      float cranny=occ.b-.5;
      float ao=smoothstep(.03,.98,occ.g);
      float low=1.-smoothstep(.015,.67,L.y),day=smoothstep(-.044,.143,L.y);
      float sun=mix(1.-.93*blocked,smoothstep(.1,.89,occ.r),bake())*day;
      vec3 strata=vec3(p.x+.22*p.z,p.y+.14*p.x-.17*p.z,p.z-.23*p.x);
      vec2 drift=N(strata*vec3(.043,.042,.05));
      vec2 ridge=N(strata*vec3(.142,.059,.117)+.035*drift.x);
      vec2 rift=N(strata*vec3(.511,.156,.592)+.021*ridge.y);
      vec2 grain=texture(noise,strata*vec3(2.8,.84,2.56)+.069*rift.x).rg-.5;
      vec2 skew=drift*.14+ridge*.06+rift*.013;
      vec3 rockUV=strata+vec3(skew.x,.83*skew.y,skew.x+skew.y);
      vec3 coeff=pow(abs(norm),vec3(4.));coeff/=dot(coeff,vec3(1.));
      vec3 slab=rockUV*vec3(.91,1.29,.83);
      vec4 X=texture2D(veins,slab.zy)*2.-1.,Y=texture2D(veins,slab.xz)*2.-1.,Z=texture2D(veins,slab.xy)*2.-1.;
      vec4 facet=coeff.x*X+coeff.y*Y+coeff.z*Z;
      vec3 fault=vec3(0.,X.g,X.r)*coeff.x+vec3(Y.r,0.,Y.g)*coeff.y+vec3(Z.r,Z.g,0.)*coeff.z;
      vec4 flakes=texture2D(veins,vec2(slab.x-.69*slab.z,slab.y+.29*slab.z)*3.1)*2.-1.;
      float rock=smoothstep(.09,.91,1.-norm.y+.42*sat(alt-1.));
      float stone=lum(texture2D(cliff,rockUV.zy*2.48).rgb)*coeff.x+
                  lum(texture2D(cliff,rockUV.xz*2.31).rgb)*coeff.y+
                  lum(texture2D(cliff,rockUV.xy*2.78).rgb)*coeff.z;
      float seam=lum(texture2D(cliff,(rockUV.xy+vec2(.55*rockUV.z,.05*rockUV.z))*7.74).rgb);
      float heath=lum(texture2D(moss,(x+skew)*2.36).rgb);
      float grit=lum(texture2D(moss,mat2(.78,.626,-.626,.78)*(x+.36*skew)*11.).rgb);
      float flake=mix(stone,seam,.35)-.43;
      float structure=.45*rift.x+.35*grain.y+.43*ridge.x+.16*drift.x+flake*1.51+.23*facet.a;
      float fine=grain.x*.43+.4*rift.y+1.6*flake+.29*(seam-stone)+.32*facet.b+.13*flakes.b;
      vec3 bump=vec3(.56*grain.x+rift.x,.41*ridge.y,.52*grain.y+rift.y)*.56+(fault+.37*flakes.rgb)*mix(.32,.91,rock);
      float inc=dot(L,normalize(norm+bump-dot(bump,norm)*norm));
      float diffuse=smoothstep(-.22,.4,face)*pow(sat(.052+inc),.76)*sun;
      float relief=sat(.44+.52*structure-.28*cranny+.18*fine);
      // Wet basalt and ochre scree. Seasonal snow gathers in hollows.
      vec3 basalt=mix(vec3(.065,.079,.115),vec3(.483,.444,.413),relief);
      basalt*=1.+.33*fine+.39*flake+.28*facet.b+.095*flakes.b;
      float regolith=smoothstep(.55,.975,norm.y+.125*structure)*(1.-.81*rock);
      float atShore=smoothstep(.002,.068,alt+.016*fine);
      float landCover=(1.-smoothstep(.40,1.36,alt+.53*drift.y+.29*structure))*atShore;
      float growth=landCover*smoothstep(.51,.93,norm.y+.36*ridge.x+.34*grain.y+.17*facet.a+.21*structure);
      float bog=sat(.41+.86*drift.y+.49*ridge.x+.48*fine+.73*(heath-.41));
      vec3 grass=mix(vec3(.157,.204,.131),vec3(.629,.61,.334),bog);
      grass*=.42+.79*heath+.45*grit+.36*fine+.071*facet.b;
      vec3 moraine=mix(basalt,vec3(.47,.388,.307)*(.89+.62*structure),regolith*.49);
      vec3 ground=mix(moraine,grass,growth);
      float line=smoothstep(1.77,2.73,alt+.68*drift.x+.48*ridge.y+.31*structure);
      float pack=norm.y+.149*(alt-2.82)+.35*cranny+.33*structure+.155*fine-.06*dot(norm,vec3(-.58,.2,-.64))+.135*facet.g+.083*flakes.g;
      float iceCut=abs(rift.x+.47*grain.y+.075*facet.a+.163*ridge.y);
      float fissure=1.-smoothstep(.004,.043+fwidth(iceCut)*.61,iceCut);
      float snow=line*smoothstep(.265,.483,pack-.069*fissure);
      float direct=diffuse*(.84+.16*ao);
      vec3 ambient=mix(vec3(.59,.682,.802),vec3(.405,.453,.616),low)*(.64+.36*ao);
      float mica=smoothstep(.44,.69,facet.a+.47*grain.r)*pow(sat(dot(normalize(eye/d+L),normalize(norm+bump))),8.);
      ground+=vec3(.28,.202,.126)*mica*direct;
      ground*=mix(vec3(1.),vec3(.69,.78,.88),line*.52);
      vec3 color=ground*(ambient+direct*mix(vec3(.825,.762,.651),vec3(1.12,.568,.23),low));
      vec3 blue=mix(vec3(.193,.301,.42),vec3(.55,.666,.786),.18+.82*ao)*mix(1.,.669,low);
      vec3 sunSnow=mix(vec3(.937,.931,.898),vec3(.993,.668,.456),low);
      vec3 white=mix(blue,sunSnow,sqrt(direct)*.978);
      white*=1.-.11*fissure*sat(.69+cranny);
      white=mix(white,vec3(.24,.50,.596),sat(.41*cranny+.08*rift.g)*sat(3.95-alt));
      color=mix(color,white*(.964+.1*fine+.076*structure+.036*facet.b),snow);
      color*=.94+.11*ao-.132*cranny;
      if(alt>1.65){
        // Retain broad lee-side snowfields and dark rock ribs. Project the
        // fractures along the slope, leaving the lit planes of snow smooth.
        vec2 lateral=normalize(vec2(-norm.z,norm.x)+vec2(.00001));
        vec2 q=N(strata*vec3(.41,.137,.38)+.035*ridge.r);
        float fluting=.54*q.y+.42*ridge.r+.24*drift.x+.22*grain.g;
        float cover=smoothstep(.444,.718,norm.y+.043*(alt-2.7)-.13*cranny+.81*fluting+.078*facet.b+.149*fine+.09*dot(norm,vec3(-.41,.0,.77)));
        vec3 srf=normalize(norm+mix(.275,.093,cover)*bump+vec3(lateral.x,.23,lateral.y)*fluting*.48);
        float ib=sat(dot(srf,L));
        float lit=smoothstep(-.093,.129,face)*sun*pow(ib,.64);
        float bounce=sat(.089+srf.y*.95-.17*cranny+.09*structure);
        vec3 chalk=mix(vec3(.238,.318,.487),vec3(.766,.819,.961),bounce)*(.73+.27*ao);
        vec3 shadowRock=mix(vec3(.084,.098,.168),vec3(.424,.453,.551),sat(.39+structure+.27*fine));
        vec3 shadeIce=mix(shadowRock,chalk,cover);
        vec3 gold=mix(vec3(.981,.451,.219),vec3(1.108,.915,.742),sat(.83*ib+.134*bounce));
        vec3 lightIce=mix(vec3(.997,.987,.961),gold,low);
        vec3 lightRock=(.59+.47*relief)*mix(vec3(.65,.595,.56),vec3(.667,.425,.348),low);
        float dust=sat(.36*ridge.g+.61*rift.g+.45*fluting+.1);
        float alpineLight=smoothstep(.0,1.,lit+.08*dust);
        vec3 crest=mix(shadeIce,mix(lightRock,lightIce,cover),alpineLight);
        crest+=vec3(.087,.029,-.024)*alpineLight*low*smoothstep(3.18,4.,alt);
        crest*=1.+mix(.273,.066,cover)*(fine+.44*facet.b+.15*flakes.b);
        color=mix(color,crest,smoothstep(1.65,2.51,alt));
      }
      // Below the alpine belt, separate the scale of the lava beds from the
      // wind-weathered moss. Persistent drainage keeps the gullies darker.
      float coastMix=1.-smoothstep(1.08,1.8,alt);
      if(coastMix>.0){
        vec2 basin=N(vec3(.0083*x.x,.0095*x.y,.287));
        vec2 folded=N(vec3(x*.049+.014*basin,alt*.026));
        vec2 joints=N(vec3(x*.29+folded*.018,alt*.063));
        vec2 scars=N(vec3(x*1.36+joints*.044,alt*.27));
        float strataY=alt+.094*x.x-.061*x.y+.081*folded.x+.024*joints.y+.008*scars.x;
        vec2 bed=N(vec3(x*.042,strataY*.59));
        float layer=.61*bed.x+.29*bed.y+.24*joints.x;
        float ravine=1.-smoothstep(.015,.088,abs(joints.x+.062*scars.y+.046*grain.x));
        float wear=sat(.32+cranny*.86+ravine*.43+.18*scars.y-.39*folded.y);
        float exposure=sat(.48+.98*basin.x+.96*folded.x-.32*norm.z+.18*layer+.14*rift.y);
        float steep=1.-smoothstep(.64,.91,norm.y+.095*layer-.11*wear);
        vec3 cliffBed=mix(vec3(.097,.116,.148),vec3(.368,.313,.272),
                          sat(.47+.94*layer+.49*basin.x-.24*wear+.51*flake));
        cliffBed*=1.+.64*layer+.33*facet.b+.24*flakes.b+.31*fine-.28*wear;
        float shelf=smoothstep(-.11,.19,layer+.15*scars.x);
        vec3 turf=mix(vec3(.116,.181,.119),vec3(.423,.394,.176),exposure);
        turf=mix(turf,vec3(.38,.305,.221),.52*smoothstep(.49,.87,alt+.33*folded.y));
        turf*=.932+1.12*(heath-.39)+.87*(grit-.39)+.25*scars.y+.265*folded.y+.18*grain.g;
        float scrub=smoothstep(.014,.23,.36*folded.g+.38*rift.g+.3*grain.y+.44*fine+.16*facet.a);
        turf*=1.-.37*scrub;
        turf=mix(turf,vec3(.271,.219,.139)*(.633+.67*grit+.47*scars.x),.56*wear);
        float vegetation=smoothstep(.685,.842,norm.y+.124*folded.y+.092*scars.x+
                       .086*joints.y+.054*grain.y-.13*wear+.056*shelf)*
                       smoothstep(.009,.057,alt+.018*layer)*(1.-smoothstep(.67,1.27,alt-.48*basin.y));
        vec3 stoneBank=mix(cliffBed,vec3(.358,.294,.231)*(.81+.56*layer+.44*fine),
                             (1.-steep)*(.37+.32*wear));
        vec3 soil=mix(stoneBank,turf,vegetation*(1.-.39*wear));
        vec3 micro=normalize(norm+(.13+.21*steep)*bump+.17*steep*vec3(joints.x,layer,joints.y));
        float beam=pow(sat(dot(micro,L)+.024),.86)*sun*smoothstep(-.17,.27,face);
        vec3 skyFill=mix(vec3(.322,.419,.58),vec3(.493,.588,.706),day)*(.39+.61*ao);
        vec3 key=mix(vec3(1.31,1.116,.826),vec3(1.48,.707,.328),low);
        vec3 lowland=soil*(skyFill+key*beam)*clamp(.93+.16*ao-.28*cranny,.61,1.12);
        float wet=1.-smoothstep(.001,.013,alt+.004*scars.y);
        lowland=mix(lowland,lowland*vec3(.56,.64,.72)+vec3(.07,.083,.107)*
                     pow(1.-sat(dot(micro,eye/d)),3.),wet);
        color=mix(color,lowland,coastMix);
      }
      // The gravel apron and braided channels share the same sub-grid
      // distance field as the displacement in the vertex stage.
      vec4 r=riverAt(x);
      if(r.r>.065){
        float crossStream=(1.-r.r)*2.75*(2.*r.g-1.);
        vec2 chips=N(vec3(x*.37,3.1));
        vec2 bar=N(vec3(.16*x.x,.23*x.y,crossStream*.084)+.025*chips.y);
        float apron=smoothstep(.079,.42,r.r+.14*chips.x);
        vec2 strand=N(vec3(.74*x.x,1.82*x.y,crossStream*.32)+.037*bar.x);
        float cut=crossStream+.76*bar.x+.35*chips.x+.11*grain.y+.075*strand.x;
        cut+=.16*sin(x.x*3.18+x.y*6.16+chips.g*2.9);
        float wide=max(.003,fwidth(cut)*.52);
        float slush=abs(cut+.43+1.41*chips.y+.27*strand.y);
        float stream=1.-smoothstep(.47-wide,.56+wide,abs(cut)+.49*bar.y);
        float part=(1.-smoothstep(.04,.18+wide,slush+.037*fine))*smoothstep(-.16,.27,bar.x);
        float extra=(1.-smoothstep(.034,.165+wide,abs(cut-.73+2.6*bar.y+.26*strand.y)))*smoothstep(-.07,.19,chips.y);
        stream=sat(stream*(1.-.81*part)+extra);
        vec3 gravel=mix(vec3(.111,.12,.141),vec3(.49,.43,.359),sat(.45+.82*fine+.42*bar.y));
        vec3 water=mix(vec3(.052,.171,.218),vec3(.593,.687,.678),sat(.39+.22*chips.y+.46*bar.y+.31*abs(cut)+.17*strand.y));
        float sky=pow(1.-sat(eye.y/d),3.);
        water=mix(water,vec3(.722,.796,.863),sky*(.19+.47*ao));
        float eddy=N(vec3(x*4.3+.041*strand,t*.043)).g+strand.y*.42+grain.r*.22;
        float swift=smoothstep(.064,.81,abs(cut)+.36*part+.24*bar.x);
        water+=vec3(.32,.329,.324)*smoothstep(.25,.44,eddy)*(.17+.83*swift);
        color=mix(color,mix(gravel,water,stream)*(.66+.38*sun),apron);
      }
      float light=smoothstep(-.17,.31,N(vec3(.0085*x.x-t*.00026,.0097*x.y,.343)).x+.12*drift.y);
      color*=mix(vec3(1.),mix(vec3(.79,.848,.934),vec3(.61,.72,.843),coastMix),light*(1.-snow*.72));
      float nocturnal=sat(dot(-L,norm));
      color=mix(color,color*vec3(.28,.419,.576)*(.42+.58*nocturnal)+vec3(.005,.012,.025),dusk);
      gl_FragColor=vec4(color,1.);
    }`,b=P+`
    // Wave number in radians/metre and the deep-water dispersion relation.
    // The two horizontal components store analytic wave slopes.
    vec3 roll(vec2 x,vec2 dir,float k,float amplitude,float phase){
      float th=dot(x,dir)*k-t*sqrt(9.81*k)+phase;
      float s=sin(th),c=cos(th);
      return vec3(amplitude*k*dir*c*(1.+.29*s),amplitude*(s+.145*s*s));
    }
    vec3 gravity(vec2 x){
      // Slowly refract the swell trains instead of repeating a lattice
      // of perfectly straight crests across the entire continental shelf.
      x+=19.*N(vec3(x*.000071,t*.0021))+.85*N(vec3(x*.00091,t*.0048));
      vec3 wave=roll(x,vec2(.932,.362),.049,.62,.4);
      wave+=roll(x,vec2(.537,.844),.083,.391,1.57);
      wave+=roll(x,vec2(.991,-.134),.144,.233,5.4);
      wave+=roll(x,vec2(-.21,.978),.239,.116,3.1);
      wave+=roll(x,vec2(.74,.673),.311,.09,1.1);
      return wave;
    }
  `,N=b+`
    void main(){
      vec2 a=position.xz;
      float r=max(.0001,max(abs(a.x),abs(a.y)));
      float dist=.018*(exp(9.176*r)-1.);
      vec2 x=cameraPosition.xz+a*(dist/r);
      float h=gravity(x*1000.).z*(1.-smoothstep(.18,.75,dist));
      p=vec3(x.x,h*.001,x.y);
      gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
    }`,B=b+`
    void main(){
      vec2 x=p.xz;vec3 v=cameraPosition-p;float dist=length(v);v/=dist;
      float height=H(texture2D(dem,tc(x)));
      height=mix(height,-.64,smoothstep(0.,1.6,max(max(-12.-x.x,x.x-84.),x.y-48.)));
      vec2 shelf=N(vec3(x*vec2(.023,.041),.615));
      vec2 swell=N(vec3(x*vec2(.037,.083),t*.005));
      vec2 wind=mat2(.81,.58,-.58,.81)*x;
      vec2 longWave=N(vec3(wind*vec2(.28,.77)+swell*.027,t*.014));
      vec2 crest=texture(noise,vec3(wind*vec2(2.71,6.37)+longWave*.041,t*.037)).rg-.5;
      vec2 meters=1000.*x;
      float footprint=max(.0001,length(fwidth(meters)));
      vec3 wave=gravity(meters)*(1.-smoothstep(4.,26.,footprint));
      vec3 rip=roll(meters,vec2(.47,.883),.747,.046,1.02);
      rip+=roll(meters,vec2(.845,-.534),1.631,.0215,4.178);
      rip+=roll(meters,vec2(.902,.432),2.78,.011,2.2);
      wave+=rip*(1.-smoothstep(.31,1.71,footprint));
      vec2 capillary=texture(noise,vec3(wind*vec2(11.1,34.4)+.05*crest-t*vec2(.008,.042),t*.073)).rg-.5;
      vec2 grain=textureLod(noise,vec3(wind*vec2(51.2,104.7)-t*vec2(.063,.081),t*.081),clamp(log2(footprint*2.9),0.,6.)).rg-.5;
      vec2 slopes=wave.xy+.072*longWave+.124*crest+.23*capillary+.18*grain;
      slopes+=swell*.032;
      vec3 n=normalize(vec3(-slopes.x,1.,-slopes.y));
      float fres=.037+.91*pow(1.-sat(dot(n,v)),4.2);
      // Glacial flour near the outfalls, then turquoise shoals, oceanic blue.
      float depth=max(0.,-height)*(1.+.48*shelf.x+.34*shelf.y);
      float shoal=1.-smoothstep(.004,.158,depth);
      vec3 bottom=mix(vec3(.016,.073,.142),vec3(.023,.178,.238),exp(-4.38*depth));
      bottom=mix(bottom,vec3(.051,.276,.291),exp(-depth*14.7));
      bottom=mix(bottom,vec3(.18,.466,.411),exp(-max(.0,depth+.007*longWave.x)*41.));
      vec2 silt=(x-vec2(34.9,17.1))*mat2(.61,-.79,.79,.61);
      float plume=exp(-length(silt*vec2(.21,.69)))*(.77+.55*shelf.x+.41*swell.y);
      bottom=mix(bottom,vec3(.21,.534,.522),sat(plume));
      bottom*=.94+.28*swell.x+.12*swell.y+.14*longWave.x;
      // A flooded sinkhole surrounded by an irregular, broken carbonate rim.
      vec2 basin=x-vec2(24.,35.5);
      vec2 coral=N(vec3(x*.109,3.))
                +.38*N(vec3(x*.519,7.4))+.133*N(vec3(x*2.61,2.));
      float radius=length(basin*vec2(.971,1.018))+.108*coral.x+.042*coral.y;
      float lagoon=1.-smoothstep(.735,.868,radius);
      float reef=1.-smoothstep(1.26,2.14,radius+.57*shelf.x+.27*coral.y);
      float ledge=smoothstep(.15,.55,.22+coral.y+.27*coral.x+.49*shelf.y);
      float sand=ledge*(1.-smoothstep(.035,.33,abs(radius-1.174+.13*coral.x)));
      vec3 turquoise=mix(vec3(.028,.403,.49),vec3(.237,.84,.751),sat(.52+coral.y+.39*coral.x+.17*crest.y));
      turquoise=mix(turquoise,vec3(.87,.861,.632),sand*.95);
      turquoise=mix(turquoise,vec3(.05,.254,.372),1.-smoothstep(.77,.971,radius));
      vec3 abyss=mix(vec3(.008,.033,.101),vec3(.013,.099,.193),sat(radius*radius+.16*coral.y));
      bottom=mix(bottom,mix(turquoise,abyss,lagoon),reef);
      float morning=smoothstep(-.076,.097,L.y),high=smoothstep(.023,.59,L.y);
      vec3 lightRay=reflect(-v,n);
      vec3 sky=mix(vec3(.276,.464,.691),vec3(.829,.837,.881),pow(1.-sat(lightRay.y),4.1));
      vec3 hot=mix(vec3(1.,.476,.164),vec3(1.,.936,.718),high);
      float sunset=(1.-high)*pow(sat(.5+.5*dot(lightRay,L)),3.);
      sky=mix(sky,vec3(1.,.671,.49),.84*sunset);
      sky+=vec3(.097,.053,.045)*sunset*(swell.x+.72*longWave.y);
      // Estimate the mountain skyline reflected by the long waves. Use the
      // elevation field rather than the current viewport for offscreen cliffs.
      float landMask=0.;
      if(x.y<34.&&v.y<.84){
        vec3 meanRay=reflect(-v,normalize(vec3(-slopes.x*.57,1.,-slopes.y*.57)));
        float run=.061;
        for(int j=0;j<13;j++){
          float bankHeight=H(texture2D(dem,tc(x+run*meanRay.xz)));
          float rise=bankHeight-run*max(.004,meanRay.y);
          landMask=max(landMask,smoothstep(.004,.016+.115*run,rise)*
                      (1.-smoothstep(3.1,10.,run)));
          run*=1.52;
        }
        landMask*=1.-smoothstep(.56,.84,v.y);
        landMask*=1.-smoothstep(29.,34.,x.y);
      }
      sky=mix(sky,vec3(.116,.17,.212)+.059*high+.059*swell.y,.88*landMask);
      vec3 color=mix(bottom,sky,sat(fres*(1.-reef*.27)+.061));
      color+=vec3(.053,.127,.125)*sat(wave.z*.64+.62*crest.y)*(.9-.63*reef)*(1.-smoothstep(.63,2.52,dist));
      float foamDepth=depth+.021*slopes.x+.008*swell.y+.006*longWave.y;
      float foam=1.-smoothstep(.0009,.0063,abs(foamDepth-.0035));
      float broken=smoothstep(.096,.41,crest.x+longWave.y+.76*swell.y+.82*capillary.y);
      float foamLine=(1.-smoothstep(.01,.044,abs(radius-1.361+.171*coral.y)))*broken;
      float whitecap=smoothstep(.79,1.12,.51*wave.z+.76*capillary.y+crest.x+.14*grain.y);
      float surge=sin(foamDepth*463.+.85*t+7.*swell.y+crest.y);
      float wash=smoothstep(.36,.96,surge)*(1.-smoothstep(.0,.035,depth))*
                  (.25+.75*broken)*(1.-smoothstep(2.,16.,footprint));
      color=mix(color,vec3(.842,.891,.851),sat(foam*(.19+.62*broken)+.49*wash+.14*broken*shoal+.83*foamLine+.59*whitecap));
      float shadeAt=texture2D(shade,vec2(tc(x).x,1.-tc(x).y)).r;
      color*=mix(1.,.76+.26*shadeAt,bake())*(.72+.28*high);
      vec3 moon=normalize(-L);
      vec3 after=mix(color*vec3(.087,.173,.324),vec3(.08,.146,.25),fres*.42);
      color=mix(color,after,dusk);
      // Roughness varies continuously with pixel footprint to prevent sparkle aliasing.
      float blur=smoothstep(.1,15.,footprint);
      float glow=sat(dot(lightRay,L)),nightGlow=sat(dot(lightRay,moon));
      float broad=pow(glow,56.)*.197+pow(glow,286.)*.318;
      float glint=pow(glow,mix(1712.,420.,blur))*(1.39-.6*blur);
      color+=hot*(broad+glint)*morning*(1.-dusk)*mix(1.,shadeAt,bake())*(1.-.94*landMask);
      color+=vec3(.52,.758,1.)*dusk*(.19*pow(nightGlow,67.)+.33*pow(nightGlow,417.)+.96*pow(nightGlow,1570.));
      gl_FragColor=vec4(color,1.);
    }`,W=new s.ShaderMaterial({uniforms:E,vertexShader:T,fragmentShader:S}),j=new s.ShaderMaterial({uniforms:E,vertexShader:N,fragmentShader:B}),te=2.4,ne=[],ae=[96,48,24,12,6].map(X=>{let Z=new s.PlaneGeometry(te,te,X,X);return Z.rotateX(-Math.PI/2),Z.boundingSphere=new s.Sphere(new s.Vector3(0,2,0),3.45),Z});for(let X=-7;X<25;X++)for(let Z=-7;Z<47;Z++){let fe=(Z+.5)*te-12,ue=(X+.5)*te-12;if(X>11&&Z>=0&&Z<40){let ge=-1;for(let J=48*X;J<=48*(X+1)&&ge<=0;J++)for(let H=48*Z;H<=48*(Z+1);H++)ge=Math.max(ge,n[J*c+H]);if(ge<=0)continue}let Se=new s.Mesh(ae[4],W);Se.position.set(fe,0,ue),Se.updateMatrix(),Se.matrixAutoUpdate=!1,ne.push(Se),d.add(Se)}let Q=new s.PlaneGeometry(2,2,192,192);Q.rotateX(-Math.PI*.5);let ee=new s.Mesh(Q,j);return ee.frustumCulled=!1,ee.renderOrder=1,d.add(ee),{update(X,Z,fe=0,ue=9){E.t.value=X,E.dusk.value=fe;let Se=(ue-6)*Math.PI/12;E.L.value.set(-.88*Math.cos(Se),.76*Math.sin(Se),-.49).normalize();let ge=Z.position;for(let J of ne){let H=Math.max(0,Math.abs(ge.x-J.position.x)-te*.5),q=Math.max(0,Math.abs(ge.z-J.position.z)-te*.5),ie=Math.sqrt(H*H+q*q);J.visible=ie<87;let ce=Math.abs(J.position.z)<11.4?17.1:6.4;J.geometry=ae[ie<2.5?0:ie<2*ce?1:ie<4*ce?2:ie<8*ce?3:4]}},dispose(){e.remove(d);for(let X of[...ae,Q,W,j,M,v,A])X.dispose()}}}function Rm(s,e,t){let r=(D,U)=>1e3*t(17.41+D*.001,20.897+U*.001),o=5;for(let D=-21;D<=21;D+=1.5)for(let U=-10;U<=12;U++)o=Math.max(o,r(D,U)+2.45);let a=new s.Group,l=(...D)=>new s.Vector3(...D);a.name="数学难民营 · 01B 报告厅",a.scale.setScalar(.001),a.position.set(17.41,o*.001,20.897),e.add(a);let c=a.position.clone().add(l(0,.0044,0)),h={value:0},d={value:l(-.622,.537,-.49).normalize()},u=[0,1,2].map(()=>({p:[],n:[],c:[],q:[],i:[]})),f=new s.BoxGeometry,m=new s.CylinderGeometry(1,1,1,8),x=new s.Matrix4,g=new s.Matrix3,p=l(),M=new s.Quaternion,v=0;function _(D,U,O,z,se,Y,re,Ee,Fe=0,R=0){let w=u[Fe===4?2:v],y=w.p.length/3,I=D.attributes;typeof R=="number"?M.setFromAxisAngle(l(0,1,0),R):M.copy(R),x.compose(l(U,O,z),M,l(se,Y,re)),g.getNormalMatrix(x);for(let k=0;k<I.position.count;k++)p.fromBufferAttribute(I.position,k).applyMatrix4(x),w.p.push(p.x,p.y,p.z),p.fromBufferAttribute(I.normal,k).applyMatrix3(g).normalize(),w.n.push(p.x,p.y,p.z),w.c.push((Ee>>16&255)/255,(Ee>>8&255)/255,(Ee&255)/255),w.q.push(Fe);for(let k of D.index.array)w.i.push(y+k)}let A=(...D)=>_(f,...D);function E(D,U,O,z,se=0){let Y=l(...D),re=l(...U),Ee=re.clone().sub(Y),Fe=Ee.length();if(Fe<.001)return;let R=Y.add(re).multiplyScalar(.5);_(m,R.x,R.y,R.z,O,Fe,O,z,se,new s.Quaternion().setFromUnitVectors(l(0,1,0),Ee.normalize()))}let P=2636096,T=12818264,S=5988961,b=11763280,N=13223346,B=2569524,W=16771253,j=9022394,te=new s.CylinderGeometry(.87,1.13,1,6,3),ne=87362,ae=()=>(ne=Math.imul(ne,1664525)+1013904223>>>0)/4294967296,Q=[4343882,3554883,5198930,5002065,5264722,5791837];function ee(D,U,O,z){let se=Math.min(r(D,U)-o-4,-o-2),Y=.45+ae()*.45;_(te,D,(z+se)/2,U,O,z-se,O*.89,Q[Math.floor(ae()*6)],5,Y),ae()<.72&&_(te,D,z+.023,U,O*.865,.111,O*.761,7041865,5,Y)}for(let D=0;D<6;D++)for(let U=-9;U<=9;U++){let O=(U+.5*(D%2))*2.73+(ae()-.5)*.91,z=5+D*2.38+ae(),se=-1.78-D*1.49-ae()*2.42-Math.max(0,Math.abs(O)-16)*.67+Math.sin(O*.67)*.95;ee(O,z,1.79+ae()*.71,Math.min(-1.45,se))}for(let D of[-1,1])for(let U=0;U<18;U++){let O=D*(17.8+ae()*6),z=-6+U*.72;ee(O,z,1.84+ae(),-2.1-ae()*3.45-Math.max(0,Math.abs(O)-19)*.65)}te.dispose();for(let D=-3;D<=3;D++)for(let U of[-8,-1,6,11]){let O=D*6.28,z=Math.min(-1.25,r(O,U)-o-6);A(O,(z-.7)/2,U,1.22,-z-.7,1.45,S,2),A(O,-1.07,U,2,.6,1.96,P),U===11&&D<3&&(E([O,-1.35,U],[O+6.28,-5.6,U],.15,P),E([O+6.28,-1.35,U],[O,-5.6,U],.15,P))}for(let D of[-8,-1,6,11])A(0,-.83,D,40.7,.42,.67,P);A(0,-.39,1,42,.72,22,S,2),A(0,-.11,1,42.18,.19,22.18,N,2),A(0,-.265,12.01,41.8,.055,.06,W,3);for(let D=0;D<18;D++){let U=-10.32-D*.63;if(A(-4,-.165,U,3.56,.287,.619,b,1),D%4===0)for(let O of[-5.55,-2.45])A(O,-3,U,.18,5.88,.18,P)}let X=11.5*Math.SQRT2,Z=5.5*Math.SQRT2,fe=5.58;function ue(D,U,O,z,se,Y){A(D,se+.01,U,O*2,.08,z*2,9535597,2),A(D,se+Y+.26,U,2*O+1.5,.54,2*z+1.5,N,2),A(D,se+Y+.12,U,2*O+1.57,.21,2*z+1.57,P),A(D,se+Y+.525,U,O*2+.39,.04,z*2+.36,5859174,2);for(let re of[-1,1]){A(D,se+Y*.5,U+re*z,O*2-.1,Y-.07,.024,j,4),A(D+re*O,se+Y*.5,U,.024,Y-.07,2*z-.1,j,4);for(let Ee=-4;Ee<=4;Ee++)A(D+O*Ee/4,se+Y/2,U+re*z,.125,Y,.15,P);for(let Ee=-1;Ee<=1;Ee++)A(D+re*O,se+Y/2,U+Ee*z/2,.16,Y,.129,P);A(D,se+Y-.09,U+re*(z+.145),2*O+.6,.087,.12,W,3),A(D+re*(O+.125),se+Y-.09,U,.094,.087,2*z+.25,W,3);for(let Ee=0;Ee<7;Ee++)A(D+re*(O+.26),se+Y*.5,U-z+.3+Ee*.432,.33,Y,.092,b,1)}for(let re=-1;re<=1;re++)A(D+re*O*.53,se+Y*.5,U-z+.22,O*.43,Y,.21,9855806,1);for(let re of[-1,1])A(D+re*O*.257,se+Y*.5,U-z+.38,.085,Y,.05,W,3)}ue(0,0,X,Z,0,4.9);for(let D of[-1,1])A(D*1.78,2.42,Z+.19,.135,4.84,.215,T),A(D*.11,1.19,Z+.146,.051,.775,.08,T),A(D*1.716,2.47,Z+.3,.031,4.5,.04,W,3);A(0,3.07,Z+.16,3.49,.111,.315,P),A(0,4.637,Z+.73,6.04,.704,.32,P);for(let D of[4.301,4.973])A(0,D,Z+.9,6.04,.026,.035,T);ue(1.16,-1,6.5*Math.SQRT2,3.5*Math.SQRT2,fe,2.8),A(0,5.49,0,2*X+.92,.18,2*Z+.92,11113336,1);let Se=(D,U,O)=>{let z=-.23+D/32*Math.PI*1.5;return[-18.64+Math.sin(z)*U+.87*D/32,fe*D/32+O,5.92+Math.cos(z)*U]};for(let D=1;D<=32;D++){let[U,O,z]=Se(D-.5,2.08,.087),se=-.23+(D-.5)/32*Math.PI*1.5;A(U,O-.073,z,.467,.145,1.68,b,1,se),A(U,O-.143,z,.48,.053,1.7,P,0,se);for(let Y of[1.28,2.9])E(Se(D-1,Y,.99),Se(D,Y,.99),.042,T),E(Se(D-1,Y,-.14),Se(D,Y,-.14),.09,P),D%2===0&&E(Se(D,Y,0),Se(D,Y,.99),.025,P)}A(-18.43,fe-.136,6.5,3.98,.27,2.29,b,1);for(let D of[-19.7,-17.45])A(D,fe/2,6.45,.18,fe,.18,P);A(0,2.44,-6.85,16.74,4.58,.38,B);for(let D of[-1,0,1])for(let U of[0,1])A(D*5.46,1.47+U*2.01,-6.625,5.38,1.948,.113,1525057),A(D*5.46,.475+U*2.01,-6.58,5.44,.065,.22,10069663),A(D*5.46,4.773,-5.85,4.6,.125,.29,W,3);for(let D=0;D<72;D++){let U=(O,z)=>[7.78*Math.cos(O*Math.PI/36),z,.42+2.19*Math.sin(O*Math.PI/36)];E(U(D,4.31),U(D+1,4.31),.076,T),E(U(D,4.235),U(D+1,4.235),.034,W,3),D%18===9&&E(U(D,4.31),U(D,4.91),.014,P)}v=1;for(let D=-16;D<16.1;D+=.45)A(D,4.846,0,.113,.094,Z*2-.45,7951931,1);for(let D=-20;D<=20;D+=.63)A(D,-.008,9.96,.612,.023,4.03,b,1);for(let D=0;D<3;D++){let U=(D-1)*2.76,O=D*.18;for(let z of[-1,1]){D&&A(5.59*z,O/2+.05,U,8.93,O,2.749,8549216,2),A(5.59*z,O+.08,U-1.31,8.78,.033,.037,W,3);for(let se of[1.4,2.6,3.8,5,6.2]){let Y=se*z*Math.SQRT2,re=O+.05;_(m,Y,re+.038,U,.36,.074,.36,P),_(m,Y,re+.27,U,.086,.41,.086,P),A(Y,re+.478,U,.73,.14,.62,9200711,1),A(Y,re+.571,U,.67,.113,.586,13811614,2),A(Y,re+.84,U+.273,.76,.64,.118,8804152,1),A(Y,re+.86,U+.194,.67,.548,.07,4678241,2);for(let Ee of[-1,1])A(Y+Ee*.386,re+.753,U,.066,.065,.54,T);A(Y,re+.785,U-.82,1.47,.081,.495,b,1);for(let Ee of[-1,1])A(Y+Ee*.53,re+.388,U-.82,.056,.761,.068,P)}}}A(9.27,.57,-4.95,1.42,1.04,.8,b,1),A(9.27,1.13,-4.95,1.55,.101,.93,P),E([9.47,1.12,-4.98],[9.37,1.43,-4.82],.022,B);for(let D of[-6.65,-1.67,4.2,8.21]){for(let U of[-1.8,1.05])A(D,fe+.32,U,2.91,.54,.974,14732202,2),A(D,fe+.596,U+Math.sign(U)*.441,2.93,.8,.176,6321517,2);_(m,D,fe+.49,-.36,.75,.079,.75,b,1),_(m,D,fe+.248,-.36,.115,.45,.115,P),_(m,D,fe+2.37,-.36,.4,.177,.4,W,3),E([D,fe+2.4,-.36],[D,fe+2.8,-.36],.014,P)}function ge(D,U,O,z,se){let Y=Math.ceil(Math.hypot(D-O,U-z)/2);for(let re of[.36,1])E([D,se+re,U],[O,se+re,z],.026,T);for(let re=0;re<=Y;re++){let Ee=D+(O-D)*re/Y,Fe=U+(z-U)*re/Y;E([Ee,se,Fe],[Ee,se+1,Fe],.027,P)}}for(let[D,U,O]of[[16.51,8.1,fe],[20.78,11.68,0]])ge(-D,U,D,U,O),ge(D,-U*.78,D,U,O),ge(-D,-U*.78,-D,O?5.78:2,O);for(let D=-4;D<=4;D++){let U=D*4.87;_(m,U,.391,11.39,.083,.77,.083,P),_(m,U,.753,11.39,.101,.115,.101,W,3),_(m,U,.83,11.39,.156,.061,.156,T)}for(let D of[-9.74,9.74]){for(let U of[-1,1])A(D+U*1.32,.23,9.53,.103,.45,.55,P);for(let U=0;U<5;U++)A(D,.495,9.26+U*.135,3.45,.09,.125,b,1);for(let U of[-1,1])A(D+U*1.32,.67,9.21,.09,.71,.082,P);for(let U=0;U<3;U++)A(D,.7+U*.142,9.23,3.45,.128,.063,b,1)}f.dispose(),m.dispose();let J=[],H=[],q=[],ie=`
    attribute vec3 tint;attribute float kind;
    varying vec3 P,N,C,V;varying float K;
    void main(){P=position;N=normal;C=tint;K=kind;
      V=cameraPosition-(modelMatrix*vec4(P,1.)).xyz;
      if(K>4.5){
        vec2 delta=sin(P.xz*vec2(2.67,1.65)+P.zx*.79);
        P.y+=.38*delta.x-.27*delta.y;
        P.xz+=vec2(.32,-.38)*sin(P.y*.53+P.xz*.86);
      }
      gl_Position=projectionMatrix*modelViewMatrix*vec4(P,1.);
    }`,ce=`
    varying vec3 P,N,C,V;varying float K;uniform float night;uniform vec3 sun;
    float rand(vec3 p){p=fract(p*.1031);p+=dot(p,p.yzx+33.33);return fract((p.x+p.y)*p.z);}
    void main(){
      vec3 n=normalize(N),v=normalize(V);
      float facing=abs(dot(v,n)),light=max(0.,dot(n,sun));
      float day=smoothstep(-.075,.23,sun.y),gold=1.-smoothstep(.025,.53,abs(sun.y));
      float lamps=max(night,1.-smoothstep(-.11,.25,sun.y));
      vec3 sunlight=mix(vec3(1.,.963,.88),vec3(1.3,.686,.353),gold);
      if(K>3.5&&K<4.5){
        vec3 r=reflect(-v,n);
        float horizon=smoothstep(-.13,.21,r.y);
        vec3 c=mix(vec3(.24,.43,.49),vec3(.78,.91,.98),horizon);
        c+=vec3(.23,.17,.11)*pow(max(0.,1.-abs(r.y-.075)),12.);
        c+=sunlight*(.36*gold+1.44*pow(max(0.,dot(r,sun)),56.))*day;
        gl_FragColor=vec4(mix(c,c*vec3(.28,.36,.51),night),.164+.51*pow(1.-facing,3.));
        return;
      }
      vec3 c=C;
      if(K>4.5){
        n=normalize(cross(dFdx(P),dFdy(P)));
        light=max(0.,dot(n,sun));
        float chips=rand(floor(P*7.))-.5;
        float seam=sin(P.y*19.+P.x*1.82+P.z*1.36+sin(P.z*5.)*.22);
        c*=.88+.22*chips+.062*seam+.11*sin(P.x*5.+sin(P.z*3.)+P.y*.45);
        c*=.84+.16*smoothstep(-14.,-3.,P.y);
      }
      float detail=1.-smoothstep(.005,.049,length(V));
      float noise=rand(floor(P*62.))-.5;
      if(K>.5&&K<1.5)c*=1.+detail*(.052*noise+.026*sin(P.x*57.+P.z*24.+sin(P.y*7.)));
      if(K>1.5&&K<2.5)c*=1.+detail*.053*noise;
      float inside=(1.-smoothstep(7.55,7.82,abs(P.z)))*(1.-smoothstep(15.94,16.32,abs(P.x)))*step(.01,P.y)*step(P.y,4.93);
      inside=max(inside,step(5.6,P.y)*step(P.y,8.36)*step(abs(P.x-1.16),9.16)*step(abs(P.z+1.),4.93));
      vec3 lit=c*(vec3(.582,.633,.68)+.49*light*day*sunlight+.096*n.y);
      vec3 room=vec3(1.,.833,.64)*c*(.874+.26*light+.061*n.y);
      float edge=min(7.78-abs(P.z),16.26-abs(P.x));
      room*=.77+.23*smoothstep(0.,1.1,edge);
      if(P.y<.45&&n.y>.9&&abs(P.x)>1.16&&abs(P.x)<9.67&&abs(P.z)<4.13){
        vec2 seat=vec2(mod(abs(P.x)-1.98+.849,1.697)-.849,mod(P.z+1.38,2.76)-1.38);
        room*=.635+.365*smoothstep(0.,.9,length(seat));
      }
      lit=mix(lit,room,inside*.68);
      lit=mix(lit,mix(c*vec3(.267,.329,.411),room,inside),night);
      if(lamps>.001){
        float dx=abs(P.x-4.87*clamp(floor(P.x/4.87+.5),-4.,4.));
        vec3 b=vec3(dx,P.y-.74,P.z-11.39);
        float path=.52/(.84+dot(b,b)*1.73);
        float wall=.21*exp(-.35*abs(P.z-7.78)-.26*abs(P.y-1.8))*step(abs(P.x),16.5);
        float lip=.32*exp(-1.6*abs(P.z-12.)-1.08*abs(P.y+.265));
        lit+=vec3(1.,.594,.232)*lamps*(path+wall+lip+inside*.095);
      }
      if(K>2.5&&K<3.5)lit=mix(C*.63,vec3(1.,.869,.555),lamps);
      float haze=smoothstep(.16,4.4,length(V));
      gl_FragColor=vec4(mix(lit,mix(vec3(.69,.776,.805),vec3(.093,.143,.232),night),haze),1.);
    }`;for(let[D,U]of u.entries()){let O=new s.BufferGeometry;for(let[Y,re]of[["position",U.p],["normal",U.n],["tint",U.c],["kind",U.q]])O.setAttribute(Y,new s.Float32BufferAttribute(re,Y==="kind"?1:3));O.setIndex(U.i),O.computeBoundingSphere();let z=new s.ShaderMaterial({uniforms:{night:h,sun:d},vertexShader:ie,fragmentShader:ce,transparent:D===2,depthWrite:D!==2}),se=new s.Mesh(O,z);q.push(z),a.add(se),D===1&&J.push(se)}function Re(D,U,O,z,se,Y,re,Ee){let Fe=document.createElement("canvas");Fe.width=1024,Fe.height=128;let R=Fe.getContext("2d");Ee||(R.fillStyle="#202d2e",R.fillRect(0,0,1024,128)),R.font='600 79px "KaiTi", "Songti SC", serif',R.fillStyle=re,R.textAlign="center",R.textBaseline="middle",R.fillText(D,512,68,980);let w=new s.CanvasTexture(Fe);H.push(w),w.anisotropy=4;let y=new s.MeshBasicMaterial({map:w,transparent:Ee,depthWrite:!Ee,toneMapped:!1}),I=new s.Mesh(new s.PlaneGeometry(se,Y),y);I.position.set(U,O,z),a.add(I),q.push(y),Ee&&J.push(I)}Re("数 学 难 民 营   ·   报 告 厅",0,4.637,Z+.912,5.94,.639,"#ffdfa0",!1);for(let[D,U]of["R ⊆ K = Q(R)","离 散 赋 值 环","v(xy) = v(x) + v(y)","v(0) = +∞","R = {x ∈ K ∣ v(x) ≥ 0}","v(x+y) ≥ min{v(x),v(y)}"].entries())Re(U,(D%3-1)*5.46,D<3?3.46:1.49,-6.561,4.89,.63,D===1?"#ffe199":"#d3ebe1",!0);function Pe(D,U,O=0,z=9){let se=U.position.distanceTo(c);a.visible=se<4.4;let Y=(z-6)*Math.PI/12;d.value.set(-.88*Math.cos(Y),.76*Math.sin(Y),-.49).normalize();let re=Math.min(1,Math.max(0,(.128-d.value.y)/.36));h.value=Math.max(re*re*(3-2*re),Math.min(1,Math.max(0,+O||0)));for(let Ee of J)Ee.visible=se<.205}function L(){e.remove(a),a.children.forEach(D=>D.geometry.dispose());for(let D of q)D.dispose();for(let D of H)D.dispose()}return{center:c,update:Pe,dispose:L}}var Pm=`uniform sampler2D reliefLight, history;
  uniform mat4 oldView;
  uniform float phase,delta;
  float densityAt(vec3 p,float lod,bool fine){
    float opening=smoothstep(5.,16.,p.z-12.*(1.-smoothstep(3.,18.,p.x)));vec3 q=p*vec3(1.15,1.06,1.15)+vec3(-.011*tm,0.,.0037*tm);
    vec2 w=N(q*vec3(.046,.019,.057)+vec3(.16,.23,.33));
    float lift=smoothstep(-.22,.41,w.x+.62*w.y);
    float column=dot(w,vec2(.93,.42))+.275*lift;
    float cap=q.y-column*.63;
    q.xz-=vec2(.19,-.074)*smoothstep(-.17,.62,cap)*lift;
    vec3 stream=q;
    stream.y-=.004*tm;
    vec2 b=N(stream*vec3(.122,.133,.149)+vec3(.04,.266,.041));
    vec2 cell=N(stream*vec3(.205,.134,.186)+.084*w.x+vec3(.316,.73,.626));
    float height=.57*column-.034+dot(b,vec2(.477,.463))*(.87+lift*.57);
    height+=.176*(.258-length(b-.072))+.208*(.253-length(w-.097))+.146*(.328-length(cell-.081))+.251*cell.x+.174*cell.y;
    // Clear channels between higher banks reveal a cooler lower layer.
    float clear=smoothstep(.13,.52,-w.y-.41*b.x);
    float d=min(.69*height-p.y,p.y+.71-.64*clear+.21*w.x);
    d-=opening*.98;
    float gap=1.-smoothstep(.5,1.63,length((p.xz-vec2(61.5,4.4))*vec2(1.,.55)));
    gap+=1.-smoothstep(.25,2.23,length((p.xz-vec2(37.3,10.3))*vec2(1.,.54)));
    d-=gap*.82;d=min(d,p.y+.58+.31*w.y);
    if(d<-.32)return d;
    vec3 r=stream.zxy*vec3(.357,.295,.405)+vec3(.13,.7,0.);
    r+=vec3(w.y+b.x,b.y-.4*w.x,b.x-b.y)*.069;
    vec2 roll=N(r);
    d+=mix(.072*roll.g+.161*roll.r,.108*roll.g+.206*roll.r,lift)+.086*(.231-length(roll));
    if(d<-.168)return d;
    vec3 swirl=vec3(roll.y,-roll.x,roll.x-roll.y)*.064;
    stream.y-=.003*tm;
    vec2 cotton=textureLod(volume,stream*vec3(1.22,1.31,1.16)+swirl+vec3(.32,0.,.43),lod).rg-.5;
    d+=dot(cotton,vec2(.069,.052))*mix(.74,1.14,lift);
    if(fine&&d>-.108){
      vec2 tuft=textureLod(volume,stream.yzx*vec3(3.75,2.72,2.6)-vec3(.0,.003*tm,.2)+1.64*swirl.yzx,lod).rg-.5;
      d+=.031*tuft.g+.037*tuft.r+.014*(.232-length(tuft));
      if(lod<1.6){
        vec2 tip=N(stream*vec3(9.7,13.7,10.6)+vec3(.0,.0,.43));
        d+=(.014*tip.r+.012*tip.g)*(1.-smoothstep(.42,1.6,lod));
        if(lod<.6)d+=.007*N(stream.zxy*32.1+swirl.zxy*3.).r*(1.-smoothstep(0.,.6,lod));
      }
    }
    return d;
  }
  float lighting(vec3 p,float random){
    float path=.010, tau=0.;
    for(int j=0;j<8;j++){
      float d=densityAt(p+sun*path*(1.27+.46*random),.36,j<2);
      tau+=sat(d*14.+.18)*path;
      path*=2.02;
      if(tau>1.15||p.y+path*.33>1.25)break;
    }
    return 36.*tau;
  }
  void main(){
    vec3 dir=ray();
    float rand=fract(jitter(gl_FragCoord.xy)+phase);
    float end=min(lengthToPeak(),33.);
    vec3 origin=eye-vec3(0.,2.703,0.);float start=0.;
    if(origin.y>1.26)start=dir.y<0.?(1.26-origin.y)/dir.y:100.;
    if(dir.y>0.)end=min(end,(1.26-origin.y)/dir.y);
    if(dir.y<0.)end=min(end,(-1.32-origin.y)/dir.y);
    if(origin.y< -1.32)start=dir.y>0.?(-1.32-origin.y)/dir.y:100.;if(start>=end){gl_FragColor=vec4(0.);return;}
    float forward=length(dir-sun);
    float beam=.52+1.39*exp(-forward*1.88)+1.68*exp(-forward*7.);
    vec3 solar=mix(vec3(1.68,.802,.305),vec3(.797,.811,.852),smoothstep(.015,.54,noon));
    vec3 haze=tint(dir);
    float t=start+(.008+.004*start)*rand;
    vec3 L=vec3(0.);
    float T=1.,depth=0.,tau=0.,open=0.,litT=-5.;
    for(int i=0;i<118;i++){
      if(t>=end||T<.006)break;
      vec3 p=origin+t*dir;
      float lod=max(0.,log2(max(.001,t)*.144));
      float d=densityAt(p,lod,true);
      float ds=(.0038+.0036*t)*level;
      float skip=clamp((-d-.022)*.355,0.,.192+.046*t);
      float stepLen=(ds+skip)*(.91+.18*fract(rand+float(i)*.75487766));
      float ro=smoothstep(-.019,.081,d);
      if(ro>.0007){
        float thickness=min(stepLen,end-t)*ro*mix(13.,55.,smoothstep(.02,.38,t));
        float weight=T*(1.-exp(-thickness));
        if(t-litT>.012){
          tau=lighting(p,fract(rand+float(i)*.38197));
          float cover=smoothstep(-.074,.139,densityAt(p+vec3(-.004,.048,.006),.66,false));
          cover+=.72*smoothstep(-.106,.162,densityAt(p+vec3(.043,.394,-.062),1.,false));
          open=exp(-cover*.86);
          litT=t;
        }
        float rockShade=0.;
        float high=sat(.357+.89*p.y);
        vec3 ambient=mix(vec3(.39,.409,.593),vec3(.798,.757,.865),high);
        vec3 indirect=ambient*ambient*(.315+.482*open);
        float bounce=.31*exp(-.36*tau)+.109*exp(-.076*tau);
        float direct=.76*beam*exp(-tau*1.07)*(1.-.46*exp(-ro*5.1));
        vec3 radiance=indirect+solar*(direct*(1.-rockShade)+bounce*(.404+.596*open)*(1.-rockShade*.65));
        L+=radiance*weight;
        depth+=t*weight;
        T-=weight;
      }
      t+=stepLen;
    }
    if(T>.999){gl_FragColor=vec4(0.);return;}
    float dist=depth/(1.-T);
    vec3 color=L/(1.-T);
    haze=mix(haze,vec3(.953,.773,.76),.26*smoothstep(3.,21.,dist));
    color=mix(color,haze*haze,1.-exp(-.033*dist-.0029*dist*dist));
    color=sqrt(color);
    color=min(color,vec3(.777))+.211*(1.-exp(-max(color-.777,vec3(0.))*4.64));
    vec4 f=vec4(color,1.)*(1.-T)*(1.-smoothstep(17.,32.7,dist));
    // Track advected droplets across frames. Reject disocclusions, cuts and
    // silhouettes, where the old light sample belongs to a different column.
    if(delta>0.&&delta<.080){
      vec3 prev=eye+dir*dist-delta*vec3(.0141,.0068,-.00474);
      vec4 old=oldView*vec4(prev,1.);
      vec2 uv=old.xy/old.w*.5+.5;
      if(old.w>0.&&all(lessThan(abs(uv-.5),vec2(.499)))){
        vec4 last=texture2D(history,uv);
        float prior=(1.-smoothstep(.035,.19,abs(f.a-last.a)))*(1.-smoothstep(.17,.42,length(f.rgb-last.rgb)));
        f=mix(f,last,.715*prior);
      }
    }
    gl_FragColor=f;
  }`;function Im(s,e,t,n,i,r,o){let a=new s.WebGLRenderTarget(4,4,{depthTexture:new s.DepthTexture(4,4,s.UnsignedIntType)}),l={},c=new s.WebGLRenderTarget(4,4,{depthBuffer:!1}),h=c.clone(),d=-5,u=0,f=new s.PlaneGeometry(2,2),m=new s.OrthographicCamera(-1,1,1,-1,0,1);r.wrapS=s.MirroredRepeatWrapping;let x={eye:n.position,tm:0,orient:n.matrixWorld,lens:new s.Vector2,nearFar:new s.Vector2,sun:new s.Vector3(-.64,.52,-.57).normalize(),volume:i,sky:r,picture:a.texture,depthTex:a.depthTexture,mist:c.texture,oldView:new s.Matrix4,pixel:new s.Vector2,history:h.texture,phase:0,delta:0,level:1,dusk:0,noon:0,stars:o};for(let _ in x)l[_]={value:x[_]};let g=_=>new s.Mesh(f,new s.ShaderMaterial({depthTest:!1,depthWrite:!1,uniforms:l,vertexShader:"varying vec2 uv0;void main(){uv0=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`
 precision highp sampler3D;
 varying vec2 uv0;
 uniform mat4 orient;
 uniform vec3 eye,sun;
 uniform sampler3D volume;
 uniform sampler2D sky,stars,picture,depthTex,mist;
 uniform float tm,level,dusk,noon;
 uniform vec2 nearFar,lens,pixel;
 vec2 N(vec3 p){return textureLod(volume,p,0.).rg-.5;}
 float sat(float x){return clamp(x,0.,1.);}
 vec3 dawnHaze(vec3 d){
    float west=sat(.5+.59*dot(d,normalize(vec3(-.685,0.,-.73))));
    return mix(vec3(.769,.695,.773),vec3(1.,.705,.485),west);
 }
 vec3 tint(vec3 d){
    float edge=pow(sat(dot(d,sun)*.5+.5),2.5);
    return mix(dawnHaze(d),mix(vec3(.647,.741,.858),vec3(.921,.938,.978),edge),smoothstep(.005,.56,noon));
 }
 vec3 ray(){return mat3(orient)*normalize(vec3((uv0*2.-1.)*lens,-1.));}
 float jitter(vec2 p){return fract(52.982*fract(dot(p,vec2(.06711056,.00583715))));}
 float lengthToPeak(){
   float depth=texture2D(depthTex,uv0).x;
   return nearFar.x*nearFar.y/(nearFar.y-depth*(nearFar.y-nearFar.x))*length(vec3((uv0*2.-1.)*lens,-1.));
 }
 `+_})),p=g(Pm),M=g(`
 vec3 skyDome(vec3 d){
   float a=asin(clamp(d.y,-1.,1.));
   // Only the cirrus sky: no mountain or bank from the sky plate.
   float lon=atan(d.x,-d.z)-.828;
   float az=atan(sin(lon),cos(lon));
   float u=.50+az*.636619772+.05*sin(az*2.);
   float q=abs(mod(u,2.)-1.);
   float v=.49+1.045*max(a,0.)+.077*(1.-smoothstep(.0,.22,abs(q-.5)))*exp(-max(a,0.)*10.4);
   v+=.089*smoothstep(.67,1.83,abs(az))*(.59+.41*sin(3.*az+2.*a));
   vec3 cirrus=textureLod(sky,vec2(u,clamp(v,.497,.998)),.06).rgb;
   float seam=1.-smoothstep(.0,.085,min(q,1.-q));
   vec3 skew=textureLod(sky,vec2(u+.213,v+.04),0.).rgb;
   cirrus=mix(cirrus,skew,.82*seam);
   vec3 duskColor=mix(dawnHaze(d),cirrus,smoothstep(-.015,.095,a));
   float hilite=pow(sat(dot(d,sun)),4.);
   vec3 daylight=mix(vec3(.324,.542,.838),vec3(.135,.334,.64),smoothstep(.02,.62,a));
   vec3 veil=textureLod(sky,vec2(u,.647+.32*sat(a*1.97)),.3).rgb;
   daylight+=vec3(.14,.124,.12)*smoothstep(.048,.34,veil.r-veil.b*.62)*(1.-seam*.52);
   daylight=mix(tint(d),daylight,1.-exp(-max(a,0.)*9.));
   vec3 col=mix(duskColor,daylight,smoothstep(.021,.67,noon));
   col=mix(col,mix(vec3(.29,.44,.731),vec3(.114,.266,.503),noon),smoothstep(.315,.53,a));
   float sunDist=distance(d,sun);
   float edge=sat(dot(d,normalize(vec3(-.675,.046,-.737))));
   col+=vec3(.49,.295,.058)*exp(-abs(a)*7.9)*pow(edge,1.65)*(1.-smoothstep(.005,.25,noon));
   return col+vec3(1.,.621,.343)*(.017/(sunDist*sunDist+.021)+1.-smoothstep(.009,.019,sunDist));
 }
 void main(){
   vec3 d=ray();float r=lengthToPeak();vec4 rock=texture2D(picture,uv0);
   vec3 hz=tint(d);
   float up=smoothstep(1.76,3.44,eye.y);
   float h=(eye+d*r).y;
   float slopeAir=1.-smoothstep(2.93,4.12,h);
   vec3 peakAir=mix(vec3(.615,.6,.776),vec3(.963,.737,.711),.36+.34*dot(d,sun));
   hz=mix(hz,mix(peakAir,tint(d),smoothstep(.01,.51,noon)),up);
   float air=1.-exp(-r*mix(.041,.004+.028*slopeAir,up)-mix(.00093,.00034,up)*r*r);
   air=mix(air,1.,up*smoothstep(14.,31.,r)*.85);
   float low=1.-smoothstep(.02,1.7,eye.y);
   air+=.12*low*(1.-air)*smoothstep(.06,3.,r);
   vec3 c=mix(rock.rgb,hz,air);
   c=mix(skyDome(d),c,rock.a*(1.-smoothstep(42.,63.,r)));
   float horizon=up*(1.-smoothstep(-.04,.006,d.y))*(1.-smoothstep(2.74,3.29,h))*(1.-smoothstep(-.15,-.025,d.y)*.36);
   c=mix(c,hz,horizon*smoothstep(12.,26.,r));
   vec4 f=texture2D(mist,uv0);
   vec2 ofs=pixel*.6;
   f=mix(f,.25*(texture2D(mist,uv0+ofs)+texture2D(mist,uv0-ofs)+texture2D(mist,uv0+vec2(ofs.x,-ofs.y))+texture2D(mist,uv0+vec2(-ofs.x,ofs.y))),.18);
   c=f.rgb+(1.-f.a)*c;
   float glow=(1.-smoothstep(.01,.45,noon))*up;
   c+=vec3(.17,.096,.016)*glow*pow(sat(.19+dot(d,sun)),2.)*f.a;
   c=mix(c,vec3(.494,.51,.684),glow*.46*smoothstep(.23,.6,-d.y)*f.a);
   c+=vec3(.048,.007,-.034)*glow*f.a*(smoothstep(.687,.87,c.g));
   if(dusk>.001){
     vec3 moonDir=normalize(mix(vec3(.79,.045,.49),-sun,smoothstep(.02,.84,dusk)));
     float lon=atan(d.x,-d.z)-atan(moonDir.x,-moonDir.z);
     float turn=atan(sin(lon),cos(lon));
     vec2 xy=vec2(turn,asin(d.y)-asin(moonDir.y));
     vec2 coord=vec2(.5,.544)+xy/vec2(2.14,.713);
     vec3 deep=texture2D(stars,vec2(.028+.26*abs(sin(lon*1.5)),.33+.645*abs(sin(asin(d.y)*1.35+.33)))).rgb;
     vec3 galaxy=mix(deep,texture2D(stars,clamp(coord,.002,.998)).rgb,1.-smoothstep(.16,.35,length(xy)));
     galaxy=mix(vec3(.119,.178,.30),galaxy,smoothstep(-.01,.14,d.y));
     float blend=air*(1.-smoothstep(21.,48.,r));
     vec3 terrain=mix(rock.rgb,vec3(.145,.215,.34),blend);
     vec3 night=mix(galaxy,terrain,rock.a*(1.-smoothstep(29.,51.,r)));
     night=f.rgb*vec3(.17,.229,.36)+(1.-f.a)*night;
     c=mix(c,night,dusk);
   }
   c*=1.035-.21*dot(uv0-.5,uv0-.5);
   c=(c-.50)*1.073+.47;
   gl_FragColor=vec4(c+(jitter(gl_FragCoord.xy)-.5)*.006,1.);
 }`),v=new s.Vector2;return function(A,E,P){let T=(P-6)*Math.PI/12;l.sun.value.set(-.88*Math.cos(T),.76*Math.sin(T),-.49).normalize(),l.noon.value=Math.max(0,Math.sin(T))**2,e.getDrawingBufferSize(v);let S=v.x,b=v.y;if(S!==a.width||b!==a.height){a.setSize(S,b);let W=Math.min(.87,Math.sqrt(74e4/(S*b)));c.setSize(Math.ceil(S*W),Math.ceil(b*W)),h.setSize(c.width,c.height),l.pixel.value.set(1/c.width,1/c.height),d=-5}let N=A-d;d=A,n.updateProjectionMatrix(),n.updateMatrixWorld();let B=Math.tan(n.fov*Math.PI/360);l.lens.value.set(n.aspect*B,B),l.nearFar.value.set(n.near,n.far),l.dusk.value=E,l.tm.value=A,l.delta.value=N,l.phase.value=++u*.618033989%1,l.history.value=h.texture,l.level.value=S<960?1.7:1.22,e.setRenderTarget(a),e.setClearColor(0,0),e.render(t,n),e.setRenderTarget(c),n.position.z<25?e.render(p,m):e.clear(),l.mist.value=c.texture,l.oldView.value.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),e.setRenderTarget(null),e.render(M,m),[c,h]=[h,c]}}var Nr={river:[[61.7,.7,1670,31],[61.72455,.912,1635,33.60175],[61.75778,1.20584,1600,36.47837],[61.92174,1.52614,1565,36.87245],[62.08763,1.87296,1530,35.03192],[62.11495,2.24895,1495,34.04587],[62.12,2.6,1460,36],[62.15232,2.93685,1411.66667,38.31368],[62.11707,3.27773,1363.33333,37.60136],[61.98464,3.61086,1315,35.08131],[61.94498,3.95409,1266.66667,34.34647],[61.94892,4.29299,1218.33333,36.85586],[61.85,4.6,1170,40],[61.68081,4.87645,1132.5,40.13341],[61.50673,5.1766,1095,38.94399],[61.27677,5.43898,1057.5,40.49532],[60.95409,5.6139,1020,45.69692],[60.71136,5.82629,982.5,50.81462],[60.6,6.1,945,52],[60.55261,6.38952,908.16667,49.87939],[60.55327,6.70002,871.33333,51.75616],[60.70753,6.99653,834.5,57.07297],[60.90443,7.28858,797.66667,60.85905],[60.96741,7.5992,760.83333,59.93075],[60.97,7.9,724,57],[60.97247,8.20102,701.5,59.26033],[60.91695,8.49906,679,64.15406],[60.75844,8.77024,656.5,66.18359],[60.65806,9.04941,634,63.2881],[60.61352,9.32486,611.5,59.51681],[60.5,9.55,589,60],[60.33825,9.7201,575.16667,63.98619],[60.16856,9.89295,561.33333,64.06448],[59.97516,10.03341,547.5,59.60911],[59.72788,10.08426,533.66667,55.69888],[59.5068,10.15731,519.83333,56.76076],[59.35,10.3,506,61],[59.22466,10.45771,498.33333,61.40373],[59.11023,10.61863,490.66667,57.88515],[59.07487,10.81699,483,56.22595],[59.07286,11.03531,475.33333,60.16881],[58.98686,11.22353,467.66667,66.52714],[58.85,11.4,460,69],[58.69787,11.60462,451.5,63.8988],[58.49704,11.80017,443,62.26747],[58.2171,11.92497,434.5,66.24044],[57.96914,12.08575,426,70.94641],[57.78628,12.29644,417.5,70.67495],[57.6,12.45,409,66],[57.42219,12.55185,403,65.38866],[57.27182,12.66047,397,69.54733],[57.13356,12.75841,391,72.90888],[56.9709,12.78502,385,70.88004],[56.81398,12.81584,379,65.55536],[56.68,12.9,373,63],[56.53979,12.99941,366.655,66.6719],[56.38142,13.09579,360.31,68.29949],[56.26202,13.23107,353.965,64.63063],[56.18361,13.39123,347.62,59.02886],[56.08716,13.50032,341.275,57.18607],[56,13.57,334.93,60],[55.94989,13.61989,334.29583,63.59463],[55.92222,13.6458,333.66167,62.0046],[55.9059,13.64926,333.0275,59.43692],[55.9008,13.64566,332.39333,61.76456],[55.90312,13.64577,331.75917,68.96759],[55.9,13.64884,331.125,74.744],[55.85,13.66586,329.2225,75.84022],[55.8,13.68651,327.36405,90.05158],[55.75,13.70753,325.65,112.45669],[55.7,13.72193,323.98,127.21896],[55.65,13.72818,322.31,121.58538],[55.6,13.73252,320.591,103.31137],[55.55,13.74486,318.6375,85.99528],[55.5,13.75471,316.635,79.09999],[55.45,13.75886,314.6325,77.29474],[55.4,13.75951,312.63,73.42299],[55.35,13.72022,311.35,64.12328],[55.3,13.68895,310.07,55.16223],[55.25,13.66589,308.79,53.46926],[55.2,13.64936,307.51,65.87005],[55.15,13.63772,306.23,87.80034],[55.1,13.63319,304.93605,108.82042],[55.05,13.6413,303.475,116.21711],[55,13.65617,302,110.0208],[54.95,13.67144,300.525,101.59528],[54.9,13.6824,299.05,101.43475],[54.85,13.68921,297.575,105.64024],[54.8,13.69767,296.1169,101.03798],[54.75,13.7222,294.75875,81.42206],[54.7,13.74581,293.4175,57.85139],[54.65,13.76414,292.07625,46.82436],[54.6,13.7793,290.735,53.46717],[54.55,13.79722,289.39375,69.19589],[54.5,13.82096,288.0525,80.98309],[54.45,13.84923,286.71125,86.06211],[54.4,13.87556,285.40017,89.2923],[54.35,13.88923,284.2125,96.74349],[54.3,13.90167,283.055,108.86247],[54.25,13.91756,281.8975,119.85256],[54.2,13.93312,280.74,120.83793],[54.15,13.94305,279.5825,107.52598],[54.1,13.94319,278.425,84.26157],[54.05,13.93604,277.2675,66.15306],[54,13.92491,276.15704,61.97922],[53.95,13.90592,275.418,67.89408],[53.9,13.88198,274.726,69.79142],[53.85,13.85383,274.034,63.34947],[53.8,13.82536,273.342,58.37969],[53.75,13.80356,272.65,69.00247],[53.7,13.79086,271.958,92.38637],[53.65,13.78586,271.266,114.87133],[53.6,13.78578,270.574,121.35438],[53.55,13.78954,269.882,114.40363],[53.5,13.7991,269.19,102.91947],[53.45,13.83243,268.44929,95.43583],[53.4,13.86801,267.70857,92.36951],[53.35,13.89945,266.96786,88.35446],[53.3,13.92385,266.22714,78.22443],[53.25,13.94359,265.48643,62.25475],[53.2,13.96193,264.74571,48.41811],[53.15,13.9787,264.005,48.0302],[53.1,13.99101,263.26429,64.97353],[53.05,13.99823,262.52357,88.52263],[53,14.00448,261.78286,102.4597],[52.95,14.01526,261.04214,102.03314],[52.9,14.03211,260.30143,98.40952],[52.85,14.05148,259.56071,103.98928],[52.8,14.06919,258.82532,115.91925],[52.75,14.08198,258.18714,118.97547],[52.7,14.09512,257.55429,103.99723],[52.65,14.10861,256.92143,78.89275],[52.6,14.11771,256.28857,59.60941],[52.55,14.11703,255.65569,54.68423],[52.5,14.1056,255.01878,60.47818],[52.45,14.08756,254.37456,68.11302],[52.4,14.06709,253.72407,72.12451],[52.35,14.04467,253.06838,73.49565],[52.3,14.01864,252.40843,78.06046],[52.25,13.99024,251.74516,91.34114],[52.2,13.96509,251.07943,111.33363],[52.15,13.94909,250.41207,126.18133],[52.1,13.9427,249.74357,123.56673],[52.05,13.93065,249.06944,104.5148],[52,13.92111,248.39622,84.3462],[51.95,13.91512,247.72483,76.77935],[51.9,13.9148,247.05587,79.00194],[51.85,13.91905,246.38986,76.85152],[51.8,13.92241,245.72723,63.93752],[51.75,13.91961,245.06838,50.40744],[51.7,13.91036,244.41363,51.05301],[51.65,13.89863,243.76323,68.6935],[51.6,13.88755,243.11737,92.12648],[51.55,13.87615,242.47617,108.17137],[51.5,13.86207,241.83976,112.26814],[51.45,13.84758,241.2095,108.62743],[51.4,13.83635,240.58335,104.44107],[51.35,13.83258,239.96117,104.01575],[51.3,13.83526,239.34283,105.03983],[51.25,13.8395,238.72817,99.5142],[51.2,13.8417,238.11695,81.89068],[51.15,13.84252,237.50889,58.44585],[51.1,13.84381,236.90365,45.04329],[51.05,13.84392,236.30083,51.60151],[51,13.83755,235.7,70.47935],[50.95,13.82085,235.1,84.39077],[50.9,13.7955,234.5,86.07203],[50.85,13.76689,233.9,85.14809],[50.8,13.73722,233.3,94.22013],[50.75,13.7053,232.7,112.07069],[50.7,13.67096,232.1,124.72718],[50.65,13.63852,231.5,121.0174],[50.6,13.61359,230.9,103.14461],[50.55,13.60118,230.3,83.23444],[50.5,13.60216,229.7,74.85206],[50.45,13.61451,229.1,85.37535],[50.4,13.63076,228.5,102.30374],[50.35,13.64248,227.9,99.50649],[50.3,13.65924,227.3,74.81734],[50.25,13.68208,226.7,53.66119],[50.2,13.70196,226.1,44.94945],[50.15,13.71179,225.5,40.06226],[50.1,13.71398,224.9,32.60531],[50.05,13.71561,224.3,26.23351],[50,13.72,223.7,24],[49.95,13.72439,223.1,22.24287],[49.9,13.72602,222.5,29.40515],[49.85,13.72823,221.9,43.75044],[49.8,13.73848,221.3,57.32157],[49.75,13.76193,220.7,60.89472],[49.7,13.79539,220.1,53.32139],[49.65,13.82842,219.5,46.36391],[49.6,13.8515,218.9,51.75173],[49.55,13.87182,218.3,68.58116],[49.5,13.89155,217.7,87.0765],[49.45,13.91334,217.1,98.76197],[49.4,13.92842,216.5,101.56788],[49.35,13.93452,215.9,100.99776],[49.3,13.93475,215.3,105.04111],[49.25,13.93382,214.7,114.33264],[49.2,13.93282,214.1,118.33226],[49.15,13.92874,213.5,105.74728],[49.1,13.922,212.9,79.5255],[49.05,13.91853,212.3,57.14839],[49,13.9237,211.7,52.85991],[48.95,13.93921,211.10276,62.91703],[48.9,13.96158,210.51248,71.73189],[48.85,13.99936,209.92531,71.21459],[48.8,14.03705,209.33999,68.80762],[48.75,14.07613,208.75495,76.3318],[48.7,14.11724,208.16871,95.20826],[48.65,14.1568,207.57989,115.15999],[48.6,14.1899,206.98732,124.60747],[48.55,14.21555,206.3899,119.28493],[48.5,14.23798,205.78672,103.75823],[48.45,14.26218,205.17696,87.47369],[48.4,14.28801,204.56223,78.5923],[48.35,14.28787,203.99943,77.34253],[48.3,14.28598,203.44672,75.29995],[48.25,14.28655,202.90202,65.0587],[48.2,14.29359,202.36527,51.52622],[48.15,14.30679,201.83629,49.50355],[48.1,14.32086,201.31476,67.03317],[48.05,14.33038,200.80022,93.9397],[48,14.33422,200.2921,111.29995],[47.95,14.33452,199.78968,111.50958],[47.9,14.33171,199.29212,104.34777],[47.85,14.32241,198.79844,102.86439],[47.8,14.30291,198.30754,107.84377],[47.75,14.27426,197.81818,108.89092],[47.7,14.24236,197.32898,97.78312],[47.65,14.21283,196.83846,77.21679],[47.6,14.18691,196.34497,57.56824],[47.55,14.16294,195.84677,48.68894],[47.5,14.1414,195.34192,54.09092],[47.45,14.12647,194.82847,68.68609],[47.4,14.12198,194.31273,81.95293],[47.35,14.12139,193.84833,86.70989],[47.3,14.12488,193.38667,86.87866],[47.25,14.12802,192.925,93.55355],[47.2,14.13063,192.46333,110.42622],[47.15,14.13495,192.00167,125.74588],[47.1,14.14075,191.54,123.55065],[47.05,14.14403,191.07833,102.56776],[47,14.14124,190.61667,78.47738],[46.95,14.13391,190.155,67.03387],[46.9,14.12756,189.69333,68.38759],[46.85,14.1263,189.23167,70.5381],[46.8,14.1289,188.76888,65.70377],[46.75,14.1226,188.28667,58.50846],[46.7,14.1171,187.80333,59.1033],[46.65,14.11626,187.32,72.17961],[46.6,14.12246,186.83667,93.59031],[46.55,14.13281,186.35333,113.2806],[46.5,14.1409,185.87,121.49482],[46.45,14.1418,185.38667,114.89013],[46.4,14.13688,184.90333,102.36251],[46.35,14.12814,184.42,93.74595],[46.3,14.11448,183.93667,93.46956],[46.25,14.0931,183.45333,91.66874],[46.2,14.06186,182.96979,79.07064],[46.15,14.01467,182.48375,57.88203],[46.1,13.96702,181.9975,45.07998],[46.05,13.92358,181.51125,51.05714],[46,13.88441,181.025,71.60294],[45.95,13.84771,180.53875,89.62151],[45.9,13.81431,180.0525,96.63614],[45.85,13.7882,179.56625,96.90119],[45.8,13.7728,179.07722,100.48167],[45.75,13.76619,178.57875,109.29252],[45.7,13.76083,178.0775,117.39497],[45.65,13.75202,177.57625,115.29634],[45.6,13.74136,177.075,101.34631],[45.55,13.73077,176.57375,79.53483],[45.5,13.71904,176.0725,60.94366],[45.45,13.70278,175.57125,54.76409],[45.4,13.68064,175.0732,61.2017],[45.35,13.65419,174.65333,70.52868],[45.3,13.63085,174.23667,72.39025],[45.25,13.6128,173.82,69.41266],[45.2,13.5985,173.40333,74.73772],[45.15,13.58496,172.98667,94.22282],[45.1,13.5726,172.57,117.4545],[45.05,13.56439,172.15333,127.06599],[45,13.5605,171.73667,117.1613],[44.95,13.5562,171.32,99.40954],[44.9,13.54539,170.90333,86.74794],[44.85,13.52478,170.48667,82.94808],[44.8,13.49728,170.05993,80.39564],[44.75,13.46473,169.585,72.98135],[44.7,13.42564,169.1,60.99868],[44.65,13.37832,168.615,51.9859],[44.6,13.32299,168.13,52.89003],[44.55,13.26427,167.645,69.00799],[44.5,13.20904,167.16,91.65643],[44.45,13.15951,166.675,109.62251],[44.4,13.11469,166.19,112.2475],[44.35,13.07245,165.705,105.61687],[44.3,13.03432,165.22,101.56813],[44.25,13.00434,164.735,106.34474],[44.2,12.98194,164.25,109.80265],[44.15,12.96226,163.765,99.94425],[44.1,12.93991,163.28,76.14259],[44.09653,12.94168,163.11833,76.9211],[44.09778,12.9501,162.95667,71.6556],[44.09626,12.96006,162.795,63.2023],[44.08445,12.95993,162.63333,58.18924],[44.05486,12.95259,162.47167,58.6749],[44,12.94,162.31,60],[43.91833,12.90889,160.75833,60.67229],[43.82095,12.84184,159.20667,59.08169],[43.69656,12.79972,157.655,61.42779],[43.54825,12.795,156.10333,69.45271],[43.40267,12.76103,154.55167,77.67937],[43.26,12.72,153,80],[43.1091,12.71185,150.5,78.84587],[42.9495,12.70654,148,83.77258],[42.78704,12.64315,145.5,94.75284],[42.61787,12.59899,143,103.8406],[42.43995,12.62576,140.5,104.95316],[42.26,12.65,138,102],[42.07039,12.66054,134.83333,107.91538],[41.87952,12.71931,131.66667,119.19858],[41.69166,12.81951,128.5,125.72525],[41.48701,12.85108,125.33333,122.76497],[41.28241,12.86122,122.16667,117.4026],[41.1,12.92,119,120],[40.92341,12.98194,115.66667,127.56095],[40.73118,13.01594,112.33333,127.61464],[40.56043,13.08502,109,118.49268],[40.42966,13.21611,105.66667,110.03826],[40.29698,13.31914,102.33333,111.24575],[40.17,13.4,99,119],[40.08988,13.50507,97.66667,117.92326],[40.0457,13.62157,96.33333,109.22412],[39.97576,13.71833,95,103.83063],[39.90443,13.81584,93.66667,108.76322],[39.85922,13.93647,92.33333,118.26772],[39.78,14.05,91,121],[39.65363,14.1455,88.16667,114.24242],[39.52592,14.2687,85.33333,113.08795],[39.40662,14.42599,82.5,122.37545],[39.24009,14.52348,79.66667,133.87209],[39.04287,14.57798,76.83333,136.40945],[38.86,14.65,74,130],[38.66098,14.70071,70.66667,131.8566],[38.43033,14.67896,67.33333,143.84231],[38.19407,14.6713,64,155.18072],[37.97602,14.75079,60.66667,155.33472],[37.77074,14.81363,57.33333,147.50238],[37.59,14.86,54,145],[37.46261,14.9592,51.33333,156.55485],[37.3796,15.09201,48.66667,164.15774],[37.27203,15.20032,46,159.03336],[37.15557,15.3022,43.33333,148.21726],[37.07054,15.43786,40.66667,146.0159],[36.96,15.56,38,156],[36.80005,15.63704,35.33333,161.18429],[36.63104,15.72198,32.66667,153.32359],[36.47527,15.85223,30,142.99799],[36.2904,15.93463,27.33333,144.3513],[36.08607,15.98098,24.66667,157.20884],[35.91,16.08,22,167],[35.74192,16.22303,18.33333,160.73289],[35.53091,16.35977,14.66667,155.34083],[35.33022,16.51399,11,164.23624],[35.20961,16.72577,7.33333,183.35011],[35.10379,16.90161,3.66667,195.52575],[35,17,0,192]],fjord:[[35,17,0,0],[34.1,17.83,.46,56],[33.5,19.65,.74,121],[32,22,.98,210],[29.35,22.6,1.18,271],[25,22,1.53,296],[21.1,22.65,1.21,291],[18.5,22.05,1.34,249],[16,23,1.71,203],[13.55,25,2.03,170],[12,28,2.59,139],[12.7,31.1,3.6,116],[11.9,35.4,4.15,127]],summits:[[0,2.36,4402.91667],[6.5,-2.61,4077.41667],[13,2.76625,4141.08333],[19.5,-2.65,4687.58333],[26,2.43,4234.58333],[32.5,-2.42,4130.33333],[39,2.54,4346.25],[45.5,-2.82,4704.75],[52,2.57,4361.58333],[58.5,-2.46,4371.66667],[65,2.68,4248.58333],[71.5,-2.52,4437.66667]]};var jt=(s,e,t)=>Math.min(t,Math.max(e,s));function Dm(s,e,t){let n=(...ee)=>new s.Vector3(...ee),i=new s.Scene,r=new s.PerspectiveCamera(52,1,.003,135),o=(ee,X)=>{let Z=jt((ee+12)*20,0,1919.999),fe=jt((X+12)*20,0,1199.999),ue=Z|0,Se=fe|0,ge=ue+Se*1921,J=Z-ue,H=fe-Se,q=t.heights;return .001*((q[ge]*(1-J)+q[ge+1]*J)*(1-H)+(q[ge+1921]*(1-J)+q[ge+1922]*J)*H)},a=Cm(s,i,{...t,river:Nr.river}),l=Rm(s,i,o),c=l.center,h=Im(s,e,i,r,t.noise,t.dawn,t.stars),d=[[-5.9,4.63,.1],[2.3,4.02,-.16],[9,4.55,.85],[15,3.94,-.63],[22.5,4.92,.2],[27.9,4.29,-.53],[34,4.64,.35],[40.95,4.1,-.63],[47.2,4.85,.15],[54.3,4.05,-.84],[59,4.58,.2],[61.6,3.72,2.4],[61.7,2.72,4.83],[60.81,1.87,7.8],[60.1,1.39,9.73],[58.9,1.05,11.23],[56,.763,13.57],[53.5,.56,13.8],[51.9,.44,13.93],[50,.345,13.72],[48.6,.32,14.15],[46.9,.356,14.23],[44.6,.411,13.18],[43,.54,12.66],[41.1,.523,12.9],[39.5,.392,14.22],[37.7,.331,14.89],[35,.251,17],...Nr.fjord.slice(1).map(([ee,X],Z)=>[ee,[.19,.132,.152,.115,.124,.134,.128,.087,.047,.03,.022,.012][Z],X])],u={flight:d,dive:[[37,4.68,4.3],[37.5,4.22,7],[37.39,3.44,10.12],[36.4,2.52,13.7],[35.16,1.616,16.79],[34.1,.811,17.83],[33.5,.321,19.65],[32,.054,22],[29.35,.021,22.6],[25,.019,22],[21,.056,22.65],[18.5,.15,22.05],[16,.21,23],[13.55,.178,25],[12,.046,28],[12.7,.018,31.1],[11.9,.012,35.4]]};function f(ee){let Z=new s.CatmullRomCurve3(ee.map(fe=>n(...fe)),!1,"catmullrom",.39).getPoints(40*(ee.length-1));for(let fe=0;fe<Z.length;fe++){let ue=Z[fe],Se=o(ue.x,ue.z);for(let ge of[-.075,.075])Se=Math.max(Se,o(ue.x+ge,ue.z),o(ue.x,ue.z+ge));ue.y=Math.max(ue.y,Se+(Se>0?.076:.009))}for(let fe of[1,-1])for(let ue=fe>0?1:Z.length-2;ue>=0&&ue<Z.length;ue+=fe){let Se=Z[ue],ge=Z[ue-fe];Se.y=Math.max(Se.y,ge.y-.42*Math.hypot(Se.x-ge.x,Se.z-ge.z))}for(let fe=0;fe<14;fe++)for(let ue=1;ue<Z.length-1;ue++)Z[ue].y=Math.max(Z[ue].y,.25*Z[ue-1].y+.5*Z[ue].y+.25*Z[ue+1].y);return fe=>{let ue=jt(fe*40,0,Z.length-1.00001);return Z[ue|0].clone().lerp(Z[(ue|0)+1],ue%1)}}let m={flight:f(u.flight),dive:f(u.dive)},x=d.length-1,g=.118,p=new s.CatmullRomCurve3([n(-10.7,4.087,12.18),n(-10.1,4.068,11.59),n(-8.9,4.06,10.34),n(-7.17,4.09,8.53),n(-5.22,4.14,6.21),n(-3.59,4.43,3.64),n(-2.13,4.81,1.26),n(-.22,4.67,.02),n(2.3,4.02,-.16),n(5.07,4.03,.03)],!1,"catmullrom",.46),M=ee=>g+(ee-1)*(1-g)/(x-1),v=0,_=0,A=!1,E="flight",P=!1,T=n(),S=new s.Vector2,b=n(),N=0,B="",W=(ee,X,Z)=>c.clone().add(n(ee,X,Z));function j(ee){return E=ee,A=!1,P=!1,T.set(0,0,0),ee==="valley"?M(16.5):ee==="estuary"?M(26):ee==="fjord"?M(30):0}function te(ee,X){let Z=jt((10.5-ee)/2,0,1),fe=Z*Z*(3-2*Z),ue=jt(Math.floor(ee),0,10),Se=.5-.5*Math.cos((ee-ue)*Math.PI),ge=Nr.summits[ue][1]*(1-Se)+Nr.summits[ue+1][1]*Se;return X.z+=(ge*.49-X.z)*fe,X.y+=(3.1-X.y)*fe,X}function ne(ee){if(E==="blue"){r.position.set(24+Math.sin(ee*4-2)*2.8,3.82-ee,35.5+Math.cos(ee*4-2)*2.8),r.lookAt(24,0,35.5),B="蓝洞 · 外海";return}if(E==="hall"){let ge=ee*1.55-.53;r.position.copy(P?W(0,-.0025,.0065):W(.054*Math.sin(ge),.0095-.007*ee,.053*Math.cos(ge))),r.lookAt(P?W(0,-.0024,-.007):W(0,-.002,0)),B="数学难民营 · 报告厅";return}if(/^p\d/.test(E)){let ge=+E.slice(1),[J,H,q]=Nr.summits[ge],ie=ee*1.34-1.1;r.position.set(J+5.25*Math.sin(ie),q*.001+.6-.69*ee,H+Math.sign(-H)*5.25*Math.cos(ie)),r.lookAt(J,q*.001-.74,H),B=window.RINGS[ge].name;return}let X=E==="dive",Z=X?m.dive:m.flight,fe=X?u.dive.length-1:x,ue=X?ee*fe:Math.max(0,1+(ee-g)*(x-1)/(1-g));if(!X&&ee<g){let ge=ee/g;r.position.copy(p.getPoint(ge*8/9));let J=jt((ge-.595)/.405,0,1),H=J*J*(3-2*J),q=n(0,3.753-.42*ge,2.36),ie=te(ue,m.flight(ue+1.12));r.lookAt(q.lerp(ie,H)),r.rotateZ(H*.029*Math.sin(ue*1.65)),B="十二峰 · "+window.RINGS[ge<.96?0:1].name;return}r.position.copy(Z(ue));let Se=Z(ue+1.12);if(ue>fe-1.12&&Se.copy(Z(fe)).add(Z(fe).sub(Z(fe-.8)).multiplyScalar((ue+1.12-fe)/.8)),!X&&ue<10.5)te(ue,Se);else if(ue>fe-4){let ge=jt((ue-fe+4)*.57,0,1);Se.y+=(r.position.y-.16-Se.y)*ge*ge*(3-2*ge)}r.lookAt(Se),r.rotateZ(.029*Math.sin(ue*1.65)),X?B=ue<4.8?"穿云俯冲":ue<13?"贴海穿峡":"外海":B=ue<10.5?"十二峰 · "+window.RINGS[Math.round(ue)].name:ue<16?"冰川山口":ue<23?"克罗萨河谷":ue<27?"冲积河口":ue<36?"峡湾":"外海"}function ae(){if(A)return;A=!0;let ee=r.getWorldDirection(n());v=Math.atan2(ee.x,-ee.z),_=Math.asin(ee.y),T.set(0,0,0)}function Q(ee,X,Z){let{keys:fe,dx:ue,dy:Se,dt:ge}=Z;if(e.getDrawingBufferSize(S),r.aspect=S.x/S.y,r.fov=P?69:E==="hall"?46:r.aspect<1?67:E==="flight"?47+5*jt(X/g,0,1):52,A||ne(X),A){let ie=z=>fe.has(z)?1:0;v+=ue+(ie("ArrowRight")-ie("ArrowLeft"))*ge,_=jt(_+Se+(ie("ArrowUp")-ie("ArrowDown"))*.85*ge,-1.55,1.55),r.rotation.set(_,-v,0,"YXZ");let ce=r.position,Re=ce.distanceTo(c),Pe=jt(Re<.4?.013+Re*.67:.42+Math.max(.02,ce.y)*.385,.013,3),L=r.getWorldDirection(n()),D=n(Math.cos(v),0,Math.sin(v)),U=L.multiplyScalar(ie("KeyW")-ie("KeyS")+Z.pulse).addScaledVector(D,ie("KeyD")-ie("KeyA"));U.y+=ie("KeyE")-ie("KeyQ"),T.lerp(U.multiplyScalar(Pe*(ie("ShiftLeft")||ie("ShiftRight")?3:1)),1-Math.exp(-ge*5.66)),ce.addScaledVector(T,ge),ce.x=jt(ce.x,-11,83),ce.z=jt(ce.z,-11,46);let O=o(ce.x,ce.z);ce.y=jt(ce.y,Math.max(.004,O+(Re<.15?.0019:.027)),9),B="自由飞行　"+Math.round(ce.y*1e3)+" m"}let J=r.position.distanceTo(c)<.35;r.near=J?9e-5:Math.min(.004,r.position.y*.05),r.far=J?46:135;let H=Z.hour,q=jt((.12-Math.sin((H-6)*Math.PI/12))/.36,0,1);return a.update(ee,r,q,H),l.update(ee,r,q,H),h(ee,q,H),B}return{draw:Q,select:j,take:ae,cam:r,ground:o,get manual(){return A},get inside(){return P},toggle(){A=!1,P=!P},resume(){A=!1}}}function Lm(s,e,t,n){let i=new s.Scene,r=new s.PerspectiveCamera(50,2,.12,7e3),o=(T,S,b)=>new s.Vector3(T,S,b),a=new s.Vector2,l=20060715,c=()=>(l=1664525*l+1013904223>>>0)/4294967296,h=T=>Math.max(0,Math.min(1,T)),d=T=>h(T)**2*(3-2*h(T)),u={tm:{value:0},zoomMoon:{value:1},pano:{value:t},lens:{value:new s.Vector2},solar:{value:new s.Vector3},axis:{value:r.matrixWorld},pixels:{value:960}},f=(T,S,b,N=0)=>{let B=new T(S,new s.ShaderMaterial({uniforms:u,...b}));return B.renderOrder=N,B.frustumCulled=!1,i.add(B),B};f(s.Mesh,new s.PlaneGeometry(2,2),{depthWrite:!1,depthTest:!1,vertexShader:"varying vec2 plane;void main(){plane=position.xy;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`
    uniform float tm, zoomMoon;
    uniform vec3 solar;
    uniform vec2 lens;
    uniform sampler2D pano;
    uniform mat4 axis;
    varying vec2 plane;
    #define lunar solar
    vec3 heavens(vec3 d) {
      float az=atan(d.x,-d.z), a=asin(clamp(d.y,-1.,1.));
      vec2 q=vec2(az,.0);
      q.y = a-.31;
      q*=zoomMoon;
      float side=abs(q.x);
      float inside = 1.-smoothstep(.73,.98,side);
      vec2 st=vec2(.5,.544)+q/vec2(2.07,.69);
      vec2 margin = vec2(fract(az*.35+.21),fract(.15+a*.74));
      float skirt=1.-smoothstep(.953,1.013,st.y);
      vec3 c=texture2D(pano,clamp(st,.002,.998)).rgb;
      vec3 stars=texture2D(pano,vec2(.065+margin.x*.23,.44+.5*margin.y)).rgb*.64;
      c=mix(stars,c,inside*skirt);
      vec3 haze=texture2D(pano,vec2(.31+.27*sin(az*2.),.031+max(a,.0)*.84)).rgb;
      float halo=exp(-dot(q,q)*14.);
      c += vec3(.078,.049,.012)*halo;
      vec3 mist = vec3(.128,.204,.326)+vec3(.235,.16,.083)*exp(-6.*az*az);
      c=mix(mist,c,smoothstep(.0,.12,a))+haze*.60*smoothstep(.0,.018,a)*exp(-19.*abs(a-.021));
      return c;
    }
    `+n+`
      void main(){
        vec3 rd=normalize(mat3(axis)*vec3(lens*plane,-1.));
        float t=0.;
        vec3 rgb;
        if(rd.y<-.00001){
          rgb=ocean(cameraPosition,rd,t);
          vec3 p=cameraPosition+t*rd;
          // Low, broken patches of violet light on the water below the star stream.
          float z=max(.0,-p.z);
          float path=-.8*z*smoothstep(4.,52.,z)*(1.-smoothstep(52.,193.,z))-.14*z;
          float ed=(p.x-path)/(5.+.11*z);
          float sparkle=dot(rgb,vec3(.2,.4,.4));
          rgb+=vec3(.046,.060,.17)*exp(-ed*ed-.009*z)*(.3+3.*sparkle);
          rgb=mix(rgb,heavens(vec3(rd.x,0.,rd.z)),1.-smoothstep(.0,.008,-rd.y));
        }else rgb=heavens(rd);
        gl_FragColor=vec4(rgb*(1.-.102*dot(plane,plane)),1.);
      }
    `},-500);let x=[[-111,-51,42,30,30],[-144,-100,52,74,48],[-242,-201,77,99,52],[-277,-250,89,94,66],[-388,-377,160,175,85],[-590,-632,225,245,102],[-877,-931,453,247,142],[-71,-50,7,11,5],[-89,-74,10,17,13],[-173,-182,8,12,23],[-192,-235,9,13,18],[44,-30,13,14,3],[66,-40,20,27,10],[140,-98,50,37,23],[221,-157,88,60,63],[339,-280,144,90,90],[420,-449,178,110,70],[540,-671,228,199,105],[88,-124,8,10,23],[106,-128,14,18,11],[143,-239,11,9,19],[167,-249,8,10,31],[216,-344,36,34,11],[270,-490,29,28,26],[332,-817,62,89,44],[-383,-801,165,100,59]],g=[],p=[];for(let[T,S,b,N,B]of x){let W=c()*8,j=74,te=24,ne=g.length/3;for(let ae=0;ae<=te;ae++)for(let Q=0;Q<j;Q++){let ee=Q/j*6.283185,X=ae/te,Z=1.03-.24*X-.18*X*X-.61*X**7,fe=(1+.127*Math.cos(3*ee+W)+.059*Math.sin(7*ee+5*X+W)+.061*Math.cos(13*ee+W)+.045*Math.sin(25*ee-X+W)+.044*c())*Z,ue=(X-.066+.14*Math.cos(3*ee+W+X)*Z+.17*Math.sin(ee+W)*Z+.03*c())*B;if(g.push(T+b*(fe*Math.cos(ee)+.12*X),ue,S+N*(fe*Math.sin(ee)-.06*X)),ae<te){let Se=ne+ae*j+Q,ge=ne+ae*j+(Q+1)%j;p.push(Se,Se+j,ge,ge,Se+j,ge+j)}}}let M=new s.BufferGeometry;M.setAttribute("position",new s.Float32BufferAttribute(g,3)),M.setIndex(p),M.computeVertexNormals(),f(s.Mesh,M,{side:s.DoubleSide,vertexShader:`varying vec3 p, n; void main(){
      p=position;n=normal;gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
    }`,fragmentShader:`varying vec3 p,n; uniform float tm; uniform vec3 solar;
      float hash(vec2 i){
        vec3 f=fract(i.xyx*vec3(.1051,.1057,.1099));
        f+=dot(f,f.zxy+32.7);
        return fract((f.x+f.y)*f.z);
      }
      float stone(vec2 q){
        vec2 i=floor(q),f=fract(q);f=f*f*(3.-2.*f);
        return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);
      }
      void main(){
        vec2 q=vec2(.64*p.x+p.z,.3*p.y+.046*p.z);
        q+=.18*stone(q*1.4);
        float col=stone(q)+.56*stone(q*3.1)+.4*stone(q*9.)+.36*stone(q*20.)-1.;
        float foot=sin(p.z*2.1+tm*2.)*.15+sin(p.x*2.+tm)*.27;
        if(p.y<foot)discard;
        vec3 norm=normalize(n);
        float l=clamp(dot(norm,solar)+col*.52,0.,1.);
        float rim=pow(1.-abs(dot(norm,normalize(cameraPosition-p))),4.);
        float top=smoothstep(.4,.84,norm.y+col*.5);
        vec3 c=mix(vec3(.025,.048,.087),vec3(.114,.16,.136),top);
        c+=vec3(.143,.148,.156)*l+vec3(.082,.094,.121)*rim;
        c*=max(.35,.83+col*.65);
        c+=vec3(.24,.34,.49)*exp(-1.25*abs(p.y-foot))*(.67+col);
        c=mix(c,vec3(.166,.228,.358),1.-exp(-.00152*length(cameraPosition-p)));
        gl_FragColor=vec4(c,1.);
      }`});let v=new s.CatmullRomCurve3([[0,4.6,0],[-1.7,4.7,-9],[-7,4.8,-23],[-32,5,-49],[-51,5.8,-78],[-47,8,-110],[-13,14.5,-154],[44,26,-209],[78,45,-284],[89,74,-380],[70,110,-513],[24,155,-703],[-14,208,-914],[-14,268,-1138],[0,417,-1410]].map(T=>o(...T)));v.arcLengthDivisions=1200;function _(T,S){let b=[],N=[],B=[];for(let j=0;j<S;j++){let te=c(),ne=.075*te+.925*te**2.75,ae=v.getPointAt(ne),Q=v.getTangentAt(ne),ee=2.65+.012*-ae.z,X=c()*6.28318,Z=c(),fe=(T===2?.47:T===1?.63:1.04)*Math.sqrt(-Math.log(Math.max(1e-4,c()))),ue=j%6,ge=(ae.z*.028+Math.sin(.023*ae.z))*(1+.04*ue)+ue*1.0472,J=T===2?.31:T===1?.62:.88,H=ee*(fe*Math.cos(X)+J*Math.cos(ge)),q=(fe*Math.sin(X)+J*Math.sin(ge))*.31*ee;b.push(ae.x-H*Q.z,ae.y+q,ae.z+H*Q.x),N.push(ee,Z,ne,Math.cos(ge+.4)*.32+.35*c()+.325),B.push(Q.x,Q.y,Q.z)}let W=new s.BufferGeometry;W.setAttribute("position",new s.Float32BufferAttribute(b,3)),W.setAttribute("bits",new s.Float32BufferAttribute(N,4)),W.setAttribute("dir",new s.Float32BufferAttribute(B,3)),f(s.Points,W,{transparent:!0,blending:s.AdditiveBlending,depthWrite:!1,defines:{BAND:T},vertexShader:`attribute vec4 bits; attribute vec3 dir;
        varying vec3 col; varying float strength;
        uniform float tm,pixels;
        void main(){
          float seed=bits.y, seg=bits.z, rad=bits.x;
          float ph=tm*(.35+seed*.09)+.044*position.z+seed*10.;
          vec3 side=vec3(-dir.z,0.,dir.x);
          vec3 p=position+rad*(side*cos(ph)+vec3(0.,.57*sin(ph),0.))*.22;
          p+=dir*rad*.29*sin(ph+tm*.24);
          vec4 pos=modelViewMatrix*vec4(p,1.);
          gl_Position=projectionMatrix*pos;
          float d=max(.01,-pos.z);
          float size=pixels*rad/d;
          float shine=.55+.45*sin(seed*426.+tm*(.8+seed*2.8));
          float reach=smoothstep(.069,.293,seg);
          vec3 ice=mix(vec3(.13,.8,1.),vec3(.408,.25,1.),smoothstep(.14,.72,bits.w));
          ice=mix(ice,vec3(1.,.32,.76),smoothstep(.64,.93,bits.w));
          vec3 gold=mix(vec3(1.,.39,.11),vec3(1.,.81,.41),bits.w);
          col=mix(ice,gold,reach);
          float fade=smoothstep(1.5,4.6,d)*smoothstep(.003,.009,seg);
          float density=mix(.64,.57,smoothstep(.04,.24,seg));
          #if BAND == 2
            gl_PointSize=clamp(size*(.48+.6*seed),1.,500.);
            strength=.078*density*(.78+.22*shine);
          #elif BAND == 1
            gl_PointSize=clamp(size*(.063+.135*seed),1.,114.);
            strength=.32*density*(.38+.62*shine);
          #else
            float star=pow(seed,12.);
            gl_PointSize=clamp((size*.014+pixels*.00065)*(.51+star*2.7),1.,21.);
            strength=(.38+shine)*(.35+2.*star)*clamp(size*.026,.14,1.);
            col=mix(col,vec3(1.,.96,.87),.18+star*.34);
          #endif
          strength*=fade;
        }`,fragmentShader:`varying vec3 col;varying float strength;
        void main(){
          vec2 p=gl_PointCoord*2.-1.;
          float d=dot(p,p);
          #if BAND == 0
            float a=exp(-d*6.)+.31*exp(-d*1.7);
            a+=.2*exp(-24.*abs(p.x*p.y))*max(0.,1.-d);
          #else
            float a=exp(-d*4.5);
          #endif
          gl_FragColor=vec4(col,a*strength);
        }`},T+1)}_(2,2700),_(1,7400),_(0,36e3);let A=o();function E(T,S,b=0,N=0){let B=h(S);e.getDrawingBufferSize(a),r.aspect=a.x/Math.max(1,a.y),r.fov=50+Math.max(0,1.3-r.aspect)*29,r.updateProjectionMatrix();let W=.807*(.052*B+.948*B*B);v.getPointAt(W,r.position),r.position.y+=4.1+B*17,v.getPointAt(Math.min(W+.033+.127*B,1),A);let j=Math.atan2(A.x-r.position.x,r.position.z-A.z);r.rotation.set(.085+.14*d(B*1.48)+N,-(j*.44*d(B*12)*(1-d((B-.61)*3))-.124*(1-d(B*3))+b),0,"YXZ"),r.updateMatrixWorld();let te=Math.tan(r.fov*Math.PI/360);u.lens.value.set(te*r.aspect,te),u.tm.value=T,u.pixels.value=a.y*.5/te,u.zoomMoon.value=1-.565*d((B-.34)/.68),u.solar.value.set(0,Math.sin(.31),-Math.cos(.31)),e.render(i,r)}function P(){for(let T of i.children)T.geometry.dispose(),T.material.dispose();i.clear()}return{draw:E,dispose:P}}function Um(s,e){let t=(...H)=>new s.Vector3(...H),n=new s.Scene,i=new s.PerspectiveCamera(51,2,.35,42e3),r=new s.Vector2,o=H=>Math.max(0,Math.min(1,H)),a=(H,q,ie)=>H+(q-H)*ie,l=H=>o(H)**2*(3-2*o(H)),c=(H,q,ie)=>l((ie-H)/(q-H)),{sin:h,cos:d,sqrt:u,hypot:f,exp:m,abs:x}=Math,g=57381,p=()=>(g=Math.imul(1664525,g)+1013904223>>>0)/4294967296,M=new Uint8Array(256*256*4);for(let H=0;H<M.length;H++)M[H]=Math.floor(256*p());let v=new s.DataTexture(M,256,256,s.RGBAFormat);v.magFilter=s.LinearFilter,v.minFilter=s.LinearMipmapLinearFilter,v.wrapS=v.wrapT=s.RepeatWrapping,v.generateMipmaps=!0,v.needsUpdate=!0;function _(H,q){let ie=Math.floor(H),ce=Math.floor(q),Re=(ie&255)*4,Pe=(ie+1&255)*4,L=(ce&255)*1024,D=(ce+1&255)*1024,U=H-ie,O=q-ce,z=U*U*(3-2*U),se=O*O*(3-2*O);return a(a(M[Re+L],M[Pe+L],z),a(M[Re+D],M[Pe+D],z),se)/127.5-1}function A(H,q){let ie=_(H*.009+6,q*.009),ce=_(q*.023,H*.023+3),Re=_(H*.061,q*.061),Pe=_(H*.167,q*.167),L=29*ie+14*ce+6*Re+2.5*Pe,D=f(H-63,q+1e3),U=D+.38*L+2.7*h(H*.093+q*.033)+2*Re,O=Math.abs(H+32*h(q*.016)+L*.95+8),z=-5+3*ie+2*ce+2*Re+Pe;z-=8.6*c(200,62,f(H-26,q+248)+L),z+=3.9*c(170,47,f(H,q)+L)-1.98*c(235,60,f(H,q)),z-=36*c(-302,-473,q)*c(-838,-638,q)*c(119,31,O);let se=x(H-23+35*h(.012*q)+L);if(z-=36*c(230,470,se),z+=c(155,32,x(se-174))*(4.4+5.8*ie+2.46*ce+1.4*Re),z-=c(-603,-790,q)*36,z+=12*c(-420,-482,q)*c(-755,-616,q)*c(110,36,x(se-175)),z+=26*c(61,18,x(se-152))*c(-393,-441,q)*c(-727,-601,q),D<563){let Ee=-14.8+3*ie+3*ce+3*Re+1.1*Pe;Ee+=c(70,12,x(U-181))*(11.61+1.28*ie+1.13*ce+1.18*Re+.63*Pe),Ee-=30*c(294,432,U+2*L),Ee+=c(56,9,x(U-358+L))*(23+8*ie+6*ce),Ee=a(Ee,-43+5*ce,c(151,132,U)),Ee=a(Ee,-139+6*Re,c(133,85,U)),z=a(z,Ee,c(563,346,D))}let Y=x(H-29*h(q*.014)+L*1.8)-308-65*h(.008*q);Y-=c(-488,-938,q)*440;let re=c(0,144,Y)*c(370,193,Y);return Y>0&&(z=Math.max(z,-12+re*(115+39*ie+23*ce+12*Re+5*Pe))),q<-1340&&(z+=c(-1340,-1550,q)*Math.max(0,67+75*ie+26*ce+11*Re)),z-=33*c(213,314,q),z>-.43&&D<307?z*.19-.35:z}let E=720,P=950,T=new s.BufferGeometry,S=new Float32Array((E+1)*(P+1)*3),b=new Float32Array((E+1)*(P+1)*2),N=new Uint32Array(E*P*6);function B(H){let q=x(H);return Math.sign(H)*(q*1.68+Math.max(q-228,0)**2*.026)}for(let H=0,q=0;H<=P;H++)for(let ie=0;ie<=E;ie++){let ce=ie===0||H===0||ie===E||H===P,Re=B(ie-E/2),Pe=305-2.14*H,L=ce?-95:A(Re,Pe),D=ie+(E+1)*H;if(S[3*D]=Re*(ce?17:1),S[3*D+1]=Math.max(0,L),S[3*D+2]=(Pe+700)*(ce?17:1)-700,b[D*2]=L,b[D*2+1]=0,ie&&H){let U=D-E-2;N[q++]=U,N[q++]=U+1,N[q++]=D,N[q++]=U,N[q++]=D,N[q++]=D-1}}for(let H=9;H<P-9;H++)for(let q=9;q<E-9;q++){let ie=0,ce=q+(E+1)*H;for(let Re of[1,3,8]){let Pe=2*Re,L=Pe*(E+1),D=ce*2,U=b[D+Pe]+b[D-Pe]+b[D+L]+b[D-L]-4*b[D];ie+=o(U/(Pe*5))*(Re===1?.43:.285)}b[ce*2+1]=ie}T.setAttribute("position",new s.BufferAttribute(S,3)),T.setAttribute("bath",new s.BufferAttribute(b,2)),T.setIndex(new s.BufferAttribute(N,1)),T.computeVertexNormals();let W={tex:{value:v},tm:{value:0},day:{value:1},dusk:{value:0},L:{value:t()}},j=`
    uniform sampler2D tex;
    uniform float tm,day,dusk;
    uniform vec3 L;
    float sat(float x){return clamp(x,0.,1.);}
    vec4 N(vec2 x){return texture2D(tex,(x+.5)/256.);}
    float fb(vec2 p){
      return .49*N(p).x+.26*N(p*2.39).y+.16*N(p*5.83).z+.09*N(p*14.1).w;
    }
    vec3 skyColor(vec3 d){
      float a=max(d.y,0.);
      vec3 sky=mix(vec3(.82,.889,.915),vec3(.136,.456,.699),pow(a,.47));
      vec2 q=d.xz/(.115+a);
      float cl=smoothstep(.466,.71,fb(q*1.97+tm*.007)+.14*(fb(q*10.)-.5));
      sky=mix(sky,vec3(.957,.967,.969),cl*.76);
      sky=mix(sky,mix(vec3(1.,.58,.37),vec3(.31,.29,.54),pow(a,.5)),dusk*.83);
      float s=sat(dot(d,L));
      sky=mix(mix(vec3(.127,.232,.336),vec3(.019,.051,.155),sqrt(a)),sky,day);
      sky+=vec3(1.,.828,.554)*(.43*pow(s,27.)+pow(s,670.));
      return sky;
    }
    // Three crossing ripple fields and the bright caustic strands between them.
    vec3 ripples(vec2 p,float t){
      vec3 u=N(p*.18+vec2(.12,-.2)*t).rgb;
      vec3 v=N(p.yx*.49+vec2(.18,.26)*t+u.xy*.56).rgb;
      vec3 w=N(p*1.66+vec2(-.56,.48)*t+v.xy).rgb;
      return .48*u+.31*v+.21*w-.5;
    }
  `,te=new s.ShaderMaterial({uniforms:W,vertexShader:`attribute vec2 bath; varying float depth,shade;varying vec3 P,A;uniform float tm;
      void main(){
        depth=-bath.x;shade=bath.y;P=position;A=normal;
        if(depth>0.){
          vec3 a=vec3(.128,.053,-.29)*P.x+vec3(.225,.416,.17)*P.z-vec3(1.61,2.04,1.81)*tm;
          P.y+=smoothstep(.0,1.77,depth)*dot(vec3(.13,.081,.072),sin(a));
        }
        gl_Position=projectionMatrix*viewMatrix*vec4(P,1.);
      }`,fragmentShader:j+`
    varying float depth,shade; varying vec3 P,A;
    void main(){
      vec3 V=normalize(cameraPosition-P);
      float dist=length(cameraPosition-P);
      float nd=clamp(V.y,.0,1.);
      vec2 p=P.xz;
      vec3 w=ripples(p,tm);
      float shoal=smoothstep(4.,21.,depth);
      float surf=depth+1.68*w.z+1.16*(N(p*.97).r-.5);
      vec3 col;
      if(surf>0.||depth>0.){
        vec2 bent=p-w.xy*min(1.,depth*.33);
        float f=fb(.193*bent)+.26*(fb(.766*p)-.49);
        float beds=fb(.071*bent);
        float reef=smoothstep(.433,.64,f+.061*sin(.385*p.x+.13*p.y)+.34*(beds-.5));
        float D=max(.0,depth+4.41*(f-.52)*(1.-shoal)+1.63*w.x);
        vec3 sand=mix(vec3(.813,.82,.668),vec3(.105,.254,.192),reef);
        sand+=vec3(.55,.43,.32)*(.43*(N(bent*2.2).r-.5)+.83*(N(bent*.39).g-.5));
        col=mix(sand,vec3(.083,.788,.697),1.-exp(-D*.286));
        col=mix(col,vec3(.029,.562,.628),smoothstep(2.,15.,D)*.96);
        col=mix(col,vec3(.017,.294,.529),smoothstep(9.,33.,D));
        col=mix(col,vec3(.013,.168,.349),smoothstep(31.,52.,D));
        col=mix(col,vec3(.006,.034,.128),smoothstep(42.,116.,D));
        col*=1.+.32*(f-.49)+w.x*.28+.27*(beds-.5);
        col*=1.-.55*exp(-.25*D)*reef;
        float caustic=pow(1.-sat(2.*abs(w.x+w.z)),14.)+pow(1.-sat(1.7*abs(w.y-w.x)),16.);
        col+=vec3(.239,.19,.131)*caustic*exp(-D*.216);
        vec2 wave=vec2(cos(.128*p.x+.225*p.y-1.61*tm),cos(.053*p.x+.416*p.y-2.04*tm));
        vec3 norm=normalize(vec3(.19*w.x-.019*wave.x,1.,.24*w.y-dot(wave,vec2(.035,.03))));
        vec3 R=reflect(-V,norm);
        float fres=.029+.93*pow(1.-nd,4.);
        vec3 refl=mix(vec3(.765,.877,.932),vec3(.168,.489,.7),nd);
        float sp=pow(sat(dot(L,R)),580.);
        col=mix(col,refl,fres)+vec3(1.,.889,.72)*sp*.76;
        col+=vec3(.75,.91,1.)*smoothstep(.455,.745,w.y+w.x*.74)*(.36+.64*sp);
        float foam=smoothstep(.49,.71,fb(.41*p+vec2(tm*.34,.21*tm))+w.y*.72+.09*cos(surf*3.-tm*1.6));
        col=mix(col,vec3(.94,.995,.973),sat(.77*foam*exp(-.263*max(.0,surf))+.343*exp(-abs(surf)*1.41)));
        col=mix(col,col*vec3(1.34,.83,.76)+vec3(.07,.026,.026),dusk*.78);
        vec3 glow=vec3(0.,.16,.28)*exp(-.23*abs(D-6.))*foam;
        col=mix(col*vec3(.16,.31,.475)+vec3(.0,.094,.121)*foam*exp(-D*.14)+glow,col,day);
        col*=mix(.89,1.05,smoothstep(.29,.83,N(p*.007+tm*.002).r));
      }else{
        vec3 a=normalize(A);
        float scrub=smoothstep(.54,.93,a.y+.55*(fb(p*.52)-.48))*smoothstep(.28,1.69,P.y+.66*(fb(p)-.5));
        float f=fb(p*.3);
        col=mix(vec3(.234,.213,.19),vec3(.364,.436,.183),scrub);
        vec2 cliffs=vec2(P.x+.67*P.z+.4*P.y,.24*P.y+.015*P.x);
        col*=.28+.69*f+.32*N(p*2.).g+.53*fb(cliffs*.55);
        col=mix(col,vec3(.739,.69,.553),.78*exp(-P.y*2.47));
        col*=vec3(.39,.49,.64)+max(.0,dot(a,L))*vec3(.935,.838,.698);
        col*=mix(vec3(.174,.26,.394),vec3(1.),day);
      }
      col*=1.-.40*shade;
      vec3 mist=mix(vec3(.107,.193,.294),mix(vec3(.786,.874,.915),vec3(.987,.644,.44),dusk),day);
      float fog=1.-exp(-.00072*max(.0,dist-91.)*(1.-.92*nd));
      gl_FragColor=vec4(mix(col,mist,fog),1.);
    }`});n.add(new s.Mesh(T,te));let ne=new s.Mesh(new s.SphereGeometry(27e3,48,24),new s.ShaderMaterial({uniforms:W,side:s.BackSide,depthWrite:!1,vertexShader:"varying vec3 rd;void main(){rd=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:j+"varying vec3 rd;void main(){gl_FragColor=vec4(skyColor(normalize(rd)),1.);}"}));ne.renderOrder=5,n.add(ne);let ae=["two","four","eight","sixtyfour"],Q=[t(0,0,0),t(26,0,-248),t(-32,0,-538),t(63,0,-1e3)],ee=ae.map(H=>({id:H,x:.5,y:.5,visible:!1})),X=[[0,.203],[.19,.42],[.41,.661],[.625,1.05]],Z=[[0,-46,33,141,10,0,29],[.1,-19,49,79,0,0,0],[.215,18,83,-22,46,0,-144],[.34,54,109,-161,26,0,-248],[.425,29,89,-277,-24,0,-417],[.56,-34,97,-428,-32,0,-538],[.677,-84,183,-586,10,0,-857],[.76,-50,284,-692,58,0,-959],[.89,31,465,-912,63,0,-1e3],[1,84,524,-993,61,0,-1007]],fe=H=>new s.CatmullRomCurve3(Z.map(q=>t(...q.slice(H,H+3))),!1,"catmullrom",.438),ue=fe(1),Se=fe(4),ge=t();function J(H,q,ie=0,ce=0,Re=12){let Pe=d((Re-12)*Math.PI/12);W.day.value=c(-.22,.12,Pe),W.dusk.value=1-c(0,.45,x(Pe)),W.L.value.set(.57*h((Re-10)*Math.PI/12),.19+.67*x(Pe),-.65).normalize(),W.tm.value=H,e.getDrawingBufferSize(r),i.aspect=r.x/Math.max(1,r.y),i.fov=51+Math.max(0,1.18-i.aspect)*58,i.updateProjectionMatrix();let L=0;for(;L<Z.length-2&&q>Z[L+1][0];)L++;let D=(L+o((q-Z[L][0])/(Z[L+1][0]-Z[L][0])))/(Z.length-1);ue.getPoint(D,i.position),Se.getPoint(D,ge),ge.sub(i.position);let U=Math.atan2(ge.x,-ge.z),O=Math.atan2(ge.y,f(ge.x,ge.z));i.rotation.set(O+ce,-U*(1-c(.76,1,q))-ie,0,"YXZ"),i.updateMatrixWorld(),ne.position.copy(i.position);for(let z=0;z<ee.length;z++)ge.copy(Q[z]).project(i),ee[z].x=ge.x*.5+.5,ee[z].y=.5-ge.y*.5,ee[z].visible=q>=X[z][0]&&q<X[z][1]&&Math.abs(ge.z)<1&&Math.abs(ge.x)<.91&&Math.abs(ge.y)<.91;e.render(n,i)}return{draw:J,markers:ee,dispose(){for(let H of n.children)H.geometry.dispose(),H.material.dispose();v.dispose(),n.clear()}}}function Nm(s,e){let t=new s.Scene,n=new s.PerspectiveCamera(53,2,.018,110),i=new s.Vector2,r=(...y)=>new s.Vector3(...y),o=Math.PI,a=2*o,l=Math.sin,c=Math.cos,h=421633,d=()=>(h=Math.imul(1664525,h)+1013904223>>>0)/4294967296,u=(y,I)=>y+(I-y)*d(),f=y=>y*y,m=y=>Math.min(1,Math.max(0,y)),x=(y,I,k)=>y+k*(I-y),g=y=>f(m(y))*(3-2*m(y)),p=y=>-2.42+.42*l(y*.73+1.2)+.34*c(y*.23),M=(y,I)=>.07*l(I*.94+y)+.036*c(I*2.78-y*1.56)+.019*l(y*4.4+I*3.68)+Math.max(0,Math.abs(y)-1.1)*(.27+.09*c(I*.52))+.038*c(9*y+6*I)*l(2.2*I)-(.78+.2*l(-I*.543))*Math.exp(-f((y-p(I))/.81)),v=(y,I,k=0)=>r(y,M(y,I)+k,I),_=r(0,1,0),A=["stem","bud","branch","bark","grove","seed"].map(y=>({id:y,x:0,y:0,visible:!1})),E=[],P=[[0,.202],[.014,.221],[.242,.424],[.435,.598],[.626,.824],[.838,1.02]],T={tm:{value:0},px:{value:750},sprout:{value:1},rise:{value:1},baseY:{value:new s.Vector2(M(.51,1.16),M(.43,-15.35))}};t.background=new s.Color(7903635),T.solar={value:r()},T.day={value:1},T.gold={value:0},T.flight={value:0};let S=new s.Color(.33,.5,.49),b=new s.Color(.81,.482,.268),N=new s.Color(.045,.098,.173),B=Array.from({length:7},()=>({pos:[],rgb:[],uv:[],ix:[],grow:[]})),W=0,j=(y,I=1)=>[(y>>16)*I/255,(y>>8&255)*I/255,(y&255)*I/255],te=(y,I)=>[y[0]*I,y[1]*I,y[2]*I];function ne(y,I,k,G=0,pe=0){return y.pos.push(I.x,I.y,I.z),y.rgb.push(k[0],k[1],k[2]),y.uv.push(G,pe),(y===B[3]||y===B[5])&&y.grow.push(W),y.pos.length/3-1}function ae(y,I,k,G,pe){y.ix.push(I,k,G,I,G,pe)}function Q(y,I,k=8544834,G=12,pe=1){let he=B[pe],Ae=j(k),me=u(0,15),de=r(),ve=r(1,0,0),_e=r(),Te=0,Ce;for(let ke=0;ke<y.length;ke++){let V=y[ke],ye=de.copy(y[Math.min(ke+1,y.length-1)]).sub(y[Math.max(0,ke-1)]).normalize();Math.abs(ve.dot(ye))>.96&&(ve=r(0,0,1)),_e.crossVectors(ye,ve).normalize(),ve.crossVectors(_e,ye).normalize(),ke&&(Te+=V.distanceTo(y[ke-1]));let we=he.pos.length/3;for(let De=0;De<=G;De++){let be=De*a/G,xe=I[ke]*(1+(pe===1?.086:.015)*(l(5*be+me+Te*.36)+.65*c(9*be-.44*Te+me)+.4*c(16*be))),Oe=V.clone().addScaledVector(ve,xe*c(be)).addScaledVector(_e,xe*l(be));ne(he,Oe,te(Ae,pe===1?.76+.13*l(be*9+Te*.28)+.14*c(be*3):1),be*I[0]+me,Te),ke&&De&&ae(he,Ce+De-1,Ce+De,we+De,we+De-1)}Ce=we}}function ee(y,I,k,G,pe,he=8,Ae=B[3],me=0){let de=Ae.pos.length/3,ve=j(pe),_e=Math.max(4,Math.floor(he*.7));for(let Te=0;Te<=_e;Te++)for(let Ce=0;Ce<=he;Ce++){let ke=a*Ce/he,V=o*(Te/_e-.5),ye=c(V),we=I*c(ke)*ye,De=G*l(ke)*ye,be=ne(Ae,r(y.x+we+me*l(V),y.y+k*l(V),y.z+De),te(ve,.72+.28*l(V)),Ce/he,Te/_e);Te&&Ce&&ae(Ae,be-he-2,be-1,be,be-he-1)}}function X(y,I,k,G,pe,he,Ae,me=4,de=2){let ve=B[de],_e=j(Ae),Te=c(I),Ce=l(I),ke=u(-.18,.18);for(let V=0;V<=me;V++){let ye=V/me,we=l(o*ye),De=G*(de===6?1:Math.pow(Math.max(0,we),.68)),be=y.y+pe*ye+he*we;for(let xe=-1;xe<=1;xe++){let Oe=ne(ve,r(y.x+Te*k*ye-xe*Ce*De,be+Math.abs(xe)*De*.26+xe*ke*De,y.z+Ce*k*ye+xe*Te*De),te(_e,(.48+.56*ye)*(xe===0?1.14:1)),xe,ye);V&&xe!==-1&&ae(ve,Oe-4,Oe-3,Oe,Oe-1)}}}let[Z,fe,ue,Se,ge,J]=B;for(let y=0;y<=400;y++)for(let I=0;I<=200;I++){let k=(I-100)*.124,G=7-y*.13,pe=ne(Z,v(k,G),j(7108928,.66+.15*l(k+G)+.19*d()),k,G);y&&I&&ae(Z,pe-202,pe-201,pe,pe-1)}for(let y=0;y<=480;y++)for(let I=0;I<=18;I++){let k=6-y*.071,G=p(k)+1.44*(I/9-1),pe=ne(ge,r(G,-.145,k),j(4884099),G,k);y&&I&&ae(ge,pe-20,pe-19,pe,pe-1)}function H(y,I,k,G,pe=0){let he=v(y,I,-.22),Ae=Math.abs(y)<5&&I>-22,me=u(-1,1),de=_e=>he.clone().add(r(me*_e*_e+.16*l(_e*5)*_e,G*_e,.32*c(I+_e*8)*_e)),ve=[0,.032,.083,.19,.33,.58,.81,1];if(Q(ve.map(de),ve.map(_e=>k*(_e===0?2.4:_e<.05?1.4:1.09-.68*_e)),pe?9464653:7560009,pe?36:Ae?18:9),Ae)for(let _e=0;_e<(pe?11:5);_e++){let Te=_e*2.4,Ce=u(2,4)*k,ke=(V,ye)=>v(y+c(Te+V*.21)*Ce*V,I+l(Te+V*.21)*Ce*V,ye);Q([he.clone().add(r(0,k*2.5,0)),ke(.24,k*.56),ke(.52,k*.17),ke(.87,0),ke(1.16,-.06)],[k*.55,k*.6,k*.38,k*.21,.02],7558718,8)}for(let _e=0;_e<(pe?7:Ae?5:3);_e++){let Te=_e*2.4+I,Ce=u(.44,.89),ke=de(Ce),V=u(1.35,3.4),ye=we=>ke.clone().add(r(V*we*c(Te+.2*we),V*(we*.45+we*we*.33),V*we*l(Te+.2*we)));Q([ke,ye(.27),ye(.61),ye(1)],[k*.52,k*.27,k*.118,.019],6901821,6);for(let we=0;we<(Ae?22:8);we++){let De=ye(u(.42,1.28));De.y+=u(-.43,.6),De.x+=u(-.56,.56),X(De,u(0,a),u(.72,1.78),u(.38,.72),u(-.61,.76),u(.08,.29),d()>.6?11781461:7508539,2,6)}}}for(let y=0;y<260;y++){let I=u(-16,16),k=u(-43,8);Math.abs(I)<3.22&&k>-19||Math.abs(I-p(k))<1.4||H(I,k,u(.14,.55),u(7,19))}let q=v(-1.03,-4.15,2.3);H(-1.03,-4.15,.287,12,1),Q([q.clone().add(r(.04,-.54,0)),q.clone().add(r(-.093,-.18,0)),q.clone().add(r(-.24,.06,0)),q.clone().add(r(-.64,.52,-.17)),r(-2.3,4.1,-4.5),r(-2.66,6.6,-4.28)],[.12,.237,.198,.18,.162,.071],8873548,24),E[2]=q.clone().add(r(-.21,.15,.21)),H(1.18,-6.86,.52,12.7,2),E[3]=v(.93,-6.47,1.16);for(let y=0;y<11;y++)H(1.3+d()*3.4,-16-d()*4,.079+d()*.13,4.2+4.8*d());E[4]=v(2.15,-16.91,1.92);for(let y=0;y<20200;y++){let I=u(-6.5,6.5),k=u(-22,5),G=v(I,k,-.035),pe=d()*a;if(G.y<-.105)continue;let he=u(.074,.38)*(.36+.7*Math.min(1,Math.abs(I)*1.5))*x(.12,1,m((Math.hypot(I-.43,k+15.35)-.14)*4)),Ae=[7774266,10467912,6913329,7835183,11640386][y%5];for(let me=0;me<3;me++){let de=pe+me*2.2,ve=he*u(.3,1);X(G,de,ve,.004+ve*.039,he*u(.4,1.18),he*.21,Ae,Math.abs(I-.43)<.55&&Math.abs(k+15)<1.8?6:2)}}for(let y=0;y<128;y++){let I=u(-3.2,4.4),k=u(-19,4),G=v(I,k,-.02);if(G.y<-.11||Math.abs(I)<.65)continue;let pe=u(.28,.74);for(let he=0;he<6;he++){let Ae=he*2.4+y,me=pe*u(.51,1.1),de=pe*u(.1,.61);X(G,Ae,me,.008,de,.42*me,10266676,6);for(let ve=2;ve<=11;ve++){let _e=ve/12,Te=G.clone().add(r(me*c(Ae)*_e,de*_e+.42*me*l(_e*o),me*l(Ae)*_e));for(let Ce of[-1,1])X(Te,Ae+Ce*1.06,me*(.32-.265*_e),.016*me+.007,de*.06,.018,y%2?8761157:10144337,2)}}}for(let y=0;y<630;y++){let I=u(-19,6),k=p(I)+u(-1.42,1.42),G=u(.039,.26);ee(v(k,I),G,G*u(.62,1.2),G*1.29,y%4?6841434:8749900,7,Z)}for(let y=0;y<359;y++){let I=u(-4.6,4.6),k=u(-19,4),G=v(I,k),pe=u(.16,.48);if(G.y<-.09||Math.abs(I)<.44)continue;let he=G.clone().add(r(.037,pe,0));Q([G,he],[.008,.003],9416527,4,3);let Ae=[16770996,16307059,11583487,15121633][y%4];for(let me=0;me<6;me++)X(he,me*a/6,.037,.019,.014,-.006,Ae,3,3);ee(he,.018,.018,.018,16755789,5)}for(let y=0;y<59;y++){let I=u(-1.46,1.82),k=u(-18,3),G=v(I,k),pe=u(.052,.184);if(G.y<-.11||Math.abs(I)<.29)continue;let he=G.clone().add(r(.012,pe,0));Q([G.clone().add(r(0,-.045,0)),he],[pe*.17,pe*.08],15251333,7,3),ee(he,pe*.56,pe*.34,pe*.55,y%2?12997930:14652985,11)}let ie=[];function ce(y,I,k,G){let pe=v(y,I),he=me=>pe.clone().add(r(l(me*o)*k*.085,me*k,.06*k*l(me*a))),Ae=Array.from({length:19},(me,de)=>de/18);Q(Ae.map(he),Ae.map(me=>k*(.016-.008*me)),11522130,12,3);for(let me=0;me<9;me++){let de=he(.08+me*.082),ve=me*2.4,_e=(.39-me*.022)*k;if(X(de,ve,_e,_e*.26,_e*.48,_e*.159,me%2?10148688:8108872,12,3),!G&&me%3!==1){let Te=.49+.25*l(me*4),Ce=de.clone().add(r(_e*c(ve)*Te,_e*.48*Te+_e*.159*l(o*Te)+.01,_e*l(ve)*Te));Ce.y+=.005,ee(Ce,.017,.015,.016,14547711,12,J)}}if(G)E[5]=he(.35),ee(pe.clone().add(r(-.045,.041,.061)),.084,.047,.058,11823403,16),ee(pe.clone().add(r(-.102,.039,.061)),.033,.048,.056,8540466,16),ie.push([he(.73),.39,.65]);else{let me=he(1);E[0]=he(.44),E[1]=me.clone().add(r(0,.05,0));for(let de=0;de<9;de++){let ve=de*2.4;X(me,ve,.073,.06,.156,-.043,de%2?16751765:16763281,12,3)}ee(E[1],.064,.112,.068,16762485,19),ie.push([E[1],.95,1])}}W=1,ce(.51,1.16,1.38,!1),W=2,ce(.43,-15.35,.286,!0),W=0;let Re=document.createElement("canvas");Re.width=Re.height=512;let Pe=Re.getContext("2d");function L(y,I,k,G,pe){let he=y+c(k)*G,Ae=I+l(k)*G;if(Pe.lineWidth=1+pe*1.8,Pe.beginPath(),Pe.moveTo(y,I),Pe.lineTo(he,Ae),Pe.strokeStyle="#483f31",Pe.stroke(),pe>0){L(he,Ae,k+u(-.28,.28),G*.84,pe-1);for(let me of[-1,1])L(x(y,he,.67),x(I,Ae,.67),k+u(.48,1)*me,G*.8,pe-1)}else for(let me=0;me<8;me++){let de=k+u(-2,2),ve=u(11,25),_e=u(.2,1);Pe.save(),Pe.translate(x(y,he,_e),x(I,Ae,_e)),Pe.rotate(de),Pe.beginPath(),Pe.moveTo(0,0),Pe.quadraticCurveTo(ve*.24,ve*.43,ve,0),Pe.quadraticCurveTo(ve*.46,-ve*.48,0,0);let Te=Pe.createLinearGradient(0,0,ve,0);Te.addColorStop(0,"#627055"),Te.addColorStop(1,me%2?"#fffec6":"#cee5ae"),Pe.fillStyle=Te,Pe.fill(),Pe.restore()}}L(256,0,o*.5,123,4),L(256,30,o*.364,116,4),L(256,36,o*.68,105,4);let D=new s.CanvasTexture(Re);D.flipY=!1,T.canopy={value:D};for(let y=0;y<168;y++){let I=u(-20,20),k=u(-46,-22);H(I,k,u(.14,.49),u(6,18))}for(let y=0;y<178;y++){let I=u(-10,10),k=u(-27,4);if(Math.abs(I)<3.4&&k>-21)continue;let G=v(I,k,-.09);for(let pe=0;pe<7;pe++)X(G,pe*2.4,u(.75,1.74),.55,u(.62,1.84),.32,8495427,2,6)}for(let y=0;y<7;y++){let I=.67+y*.043+c(y*2.4)*.027,k=.91+c(y*2.7)*.083,G=-6.47+.018*l(y),pe=u(.043,.107);ee(r(k,I,G),pe,.019,.115+y*.002,y%2?11565387:12359789,12)}for(let y=0;y<1390;y++){let I=.43+u(-.85,.85),k=-15.35+u(-.53,.14),G=u(.0024,.018);y%3?ee(v(I,k,-.001),G*1.25,G*.64,G,y%2?6841162:10385481,5,Z):X(v(I,k,.008),d()*a,G*3,.006,.002,.004,y%2?9071144:13472562,4)}let U=`
    float hash(vec2 a){
      vec3 p=fract(a.xyx*vec3(.1093,.1037,.0973));
      p+=dot(p,p.yzx+36.11);
      return fract((p.x+p.y)*p.z);
    }
    float N(vec2 a){
      vec2 f=fract(a),i=floor(a);f=f*f*(3.-2.*f);
      return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);
    }
    float sun(vec2 a){
      return smoothstep(.44,.76,N(a*.75)*.55+N(a*2.)*.27+N(a*6.)*.18);
    }`,O=`
    attribute vec3 tint;
    attribute float growth;
    uniform float rise,sprout;uniform vec2 baseY;
    varying vec3 col,P,n; varying vec2 st;
    uniform float tm;
    void main(){
      col=tint;P=position;n=normal;st=uv;
      #if KIND==3 || KIND==5
        if(growth==1.)P.y=mix(baseY.x,P.y,rise);
        if(growth==2.)P.y=mix(baseY.y,P.y,sprout);
      #endif
      #if KIND==2 || KIND==6
        P.x+=.026*uv.y*sin(1.34*tm+position.x*.67+position.z*.76);
      #endif
      gl_Position=projectionMatrix*viewMatrix*vec4(P,1.);
    }`,z=U+`
    varying vec3 col,P,n; varying vec2 st;
    uniform float tm,day,gold;
    uniform vec3 solar;
    uniform sampler2D canopy;
    void main(){
      #if KIND==6
      vec4 mask=texture2D(canopy,vec2(.5+.5*st.x,st.y));
      if(mask.a<.39)discard;
      #endif
      vec3 V=normalize(cameraPosition-P),L=solar;
      vec3 warm=mix(vec3(1.,.725,.42),vec3(1.,.521,.254),smoothstep(-.1,.1,L.x));
      vec3 sunTint=mix(vec3(1.,.878,.657),warm,gold);
      vec3 A=normalize(n); A*=dot(A,V)<0.?-1.:1.;
      vec2 slope=L.xz/max(.34,L.y);
      vec2 domain=P.xz-P.y*slope;
      float sunlight=sun(domain+vec2(sin(tm*.61)*.063,.0)+slope*1.24)*day;
      vec3 c=col;
      float ndl=clamp(dot(A,L),0.,1.);
      #if KIND==0
        vec2 q=P.xz*9.;
        c*=.22+.47*N(q*.23)+.39*N(q)+.46*N(q*6.)+.32*N(q.yx*17.);
        c=mix(c,vec3(.22,.167,.115),smoothstep(.01,.16,.57-abs(P.x))*.56);
        c*=1.-.77*exp(-52.*length(P.xz-vec2(.39,-15.30)));
      #elif KIND==1
        vec2 q=st*vec2(12.,4.2);
        q.x+=2.2*N(q.yx*.35)+.95*N(q*.83)+.35*N(q*3.);
        q.y+=.6*N(q.xy*2.);
        float v=abs(N(q)-.41)+.28*abs(N(q*3.2)-.42)+.26*N(q*8.);
        float scratch=N(q*vec2(8.,2.))*.33+N(q*vec2(23.,8.))*.31;
        float moss=smoothstep(.43,.83,N(P.xz*4.+P.y*.94)+.40*N(q*2.)-.14*P.y);
        c=mix(c,vec3(.26,.375,.094),moss);
        c*=.08+1.12*v+scratch+.41*N(st*vec2(270.,170.));
        c*=.44+.56*smoothstep(.16,.34,v);
        ndl+=.66*smoothstep(.31,.53,v);
      #elif KIND==2 || KIND==3 || KIND==6
        ndl=.16+.84*abs(dot(A,L));
        float lines=sin(78.*st.y-16.*abs(st.x));
        c*=.96+.03*lines+.15*exp(-45.*abs(st.x));
        #if KIND==6
          c*=mask.rgb*1.35;
        #endif
      #endif
      c*=vec3(.31,.42,.472)+vec3(.27,.26,.248)*max(.0,A.y)+1.32*sunTint*sunlight*(.35+.82*ndl);
      #if KIND==3
        c+=col*.31;
        c+=sunTint*.45*day*pow(max(0.,dot(reflect(-V,A),L)),29.);
        if(P.z< -15.11 && P.z> -15.48 && P.y<.16 && P.x>.23 && P.x<.56) {
          float seam=sin(st.x*88.+.64*N(P.xy*180.));
          c*=.63+.071*seam+.34*N(P.xy*242.);
        }
      #elif KIND==4
        vec2 a=P.xz*6.;
        float r=N(a+vec2(0.,tm*.94))+.51*N(a*3.1+vec2(tm*.42,tm))+.24*N(a*9.3+tm);
        c=mix(vec3(.034,.125,.134),vec3(.35,.54,.46),smoothstep(.51,1.26,r));
        c+=mix(vec3(.41,.57,1.),sunTint,day)*pow(smoothstep(.79,1.65,r),3.)*(.5+sunlight);
      #elif KIND==5
        c=vec3(.16,.36,.21)+vec3(.79,.94,1.)*(pow(1.-abs(dot(A,V)),2.)+.86*smoothstep(.49,.81,A.y)+pow(max(0.,dot(A,L)),6.)+.94*smoothstep(.48,.81,-A.y));
      #endif
      vec3 moonlit=c*vec3(.18,.326,.58)+vec3(.007,.022,.046)*max(.0,A.y);
      #if KIND==3
        // Keep the studied specimen legible in the cool ambient fill.
        moonlit+=col*vec3(.176,.15,.16)*exp(-.31*length(P-cameraPosition));
      #endif
      c=mix(moonlit,c*mix(vec3(1.),vec3(1.18,.858,.788),gold),day);
      float d=length(P-cameraPosition),fr=pow(max(.0,dot(L,-V)),4.);
      float rays=.61+.21*sin(domain.x*2.+domain.y*2.1)+.11*sin(domain.x*7.+domain.y*7.4);
      vec3 haze=mix(mix(vec3(.29,.47,.468),warm,gold*.65),sunTint,clamp(fr*1.2,0.,1.));
      haze=mix(vec3(.045,.098,.173),haze,day);
      c=mix(c,haze,1.-exp(-d*(.066+fr*.083*rays)));
      c+=sunTint*day*fr*rays*.23*smoothstep(.0,7.,d);
      // Closed-form integration of thin shafts through mist, at three
      // different depths along the stream. The beam cores fade near the eye.
      float shaft=0.;
      for(int i=0;i<3;i++){
        float z=3.3+float(i)*5.6;
        vec3 B=cameraPosition-V*z;
        float u=dot(B.xz-B.y*slope,vec2(1.,.18));
        float s=abs(sin(1.24*u+float(i)*.79));
        shaft+=smoothstep(z-.78,z+1.24,d)*(.05*exp(-12.*s)+.093*exp(-3.7*s));
      }
      c+=sunTint*day*shaft*(.48+.52*max(.0,V.z));
      gl_FragColor=vec4(c,1.);
    }`;for(let y=0;y<B.length;y++){let I=B[y],k=new s.BufferGeometry;k.setAttribute("position",new s.Float32BufferAttribute(I.pos,3)),k.setAttribute("tint",new s.Float32BufferAttribute(I.rgb,3)),k.setAttribute("uv",new s.Float32BufferAttribute(I.uv,2)),k.setIndex(I.ix),k.computeVertexNormals(),I.grow.length&&k.setAttribute("growth",new s.Float32BufferAttribute(I.grow,1));let G=new s.ShaderMaterial({side:s.DoubleSide,uniforms:T,vertexShader:O,fragmentShader:z,defines:{KIND:y}});t.add(new s.Mesh(k,G)),I.pos=I.rgb=I.uv=I.ix=I.grow=null}for(let y=0;y<479;y++)ie.push([r(u(-5,5),u(.16,4.8),u(-21,3)),u(.035,.18),d()]);let se=new s.BufferGeometry;se.setAttribute("position",new s.Float32BufferAttribute(ie.flatMap(([y])=>y.toArray()),3)),se.setAttribute("size",new s.Float32BufferAttribute(ie.map(y=>y[1]),1)),se.setAttribute("seed",new s.Float32BufferAttribute(ie.map(y=>y[2]),1)),t.add(new s.Points(se,new s.ShaderMaterial({blending:s.AdditiveBlending,depthWrite:!1,transparent:!0,uniforms:T,vertexShader:`attribute float size,seed;varying float power;uniform float tm,px,rise,sprout,flight;uniform vec2 baseY;
      void main(){
        vec3 p=position;
        if(size>.9)p.y=mix(baseY.x,p.y,rise);else if(size>.3)p.y=mix(baseY.y,p.y,sprout);
        float a=seed*57.+tm*.72;
        if(size<.3)p+=vec3(.18*cos(a),.15*sin(a*1.27),.11*cos(a*1.36));
        vec4 q=modelViewMatrix*vec4(p,1.);
        float pulse=pow(.5+.5*sin(a*(1.81+1.96*seed)+sin(1.1*a)),2.);
        float insect=mix(.036,1.19,flight)*(.10+.90*pulse)*(1.-smoothstep(7.,18.,-q.z));
        power=(size>.3?.44+.13*sin(a*1.7):insect)*smoothstep(.1,.4,-q.z);
        gl_Position=projectionMatrix*q;gl_PointSize=clamp(size*px/max(.1,-q.z),1.,350.);
      }`,fragmentShader:`varying float power;uniform float flight;
      void main(){vec2 q=gl_PointCoord*2.-1.;float d=dot(q,q); gl_FragColor=vec4(1.-.17*flight,.83+.17*flight,.36,power*(.47*exp(-d*5.)+1.98*exp(-d*102.)));}`})));let Y=[[0,-.24,1.31,4.4,.34,.88,1.14],[.07,0,1.1,3.42,.46,.91,1.18],[.16,-.1,1.27,2.81,.46,1.19,1.16],[.23,-.21,1.33,1.64,-.11,1.52,-1.57],[.34,.015,1.45,-.72,-1,2.11,-4.04],[.435,.26,1.33,-3,.33,1.57,-5.7],[.52,.135,1.32,-5.12,1,1.22,-6.81],[.61,-.09,1.32,-7.24,.58,1.61,-11],[.72,0,1.56,-9.9,1.89,2.36,-16.73],[.825,.14,1.13,-12.28,.56,.91,-15.25],[.93,.04,.58,-13.89,.44,.23,-15.33],[1,.11,.38,-14.57,.43,.215,-15.35]],re=y=>new s.CatmullRomCurve3(Y.map(I=>r(...I.slice(y,y+3))),!1,"catmullrom",.46),Ee=re(1),Fe=re(4),R=r();function w(y,I,k=0,G=0,pe=9){let he=(pe-6)*o/12;T.solar.value.set(-.88*c(he),.76*l(he),-.49).normalize();let Ae=T.solar.value.y;T.day.value=g((Ae+.23)/.45),T.gold.value=1-g(Math.abs(Ae)/.53),T.flight.value=(1-g((Ae+.04)/.35))*(.64+.36*T.gold.value),t.background.copy(S).lerp(b,T.gold.value*.65).lerp(N,1-T.day.value),T.rise.value=.72+.28*g(I/.13),T.sprout.value=.43+.57*g((I-.841)/.135),T.tm.value=y,e.getDrawingBufferSize(i),T.px.value=i.y,n.aspect=i.x/Math.max(1,i.y),n.fov=52+Math.max(0,1.25-n.aspect)*30,n.updateProjectionMatrix();let me=0;for(;me<Y.length-2&&I>Y[me+1][0];)me++;let de=(me+m((I-Y[me][0])/(Y[me+1][0]-Y[me][0])))/(Y.length-1);Ee.getPoint(de,n.position),n.lookAt(Fe.getPoint(de,R)),n.rotation.reorder("YXZ"),n.rotation.y-=k,n.rotation.x+=G,n.updateMatrixWorld();for(let ve=0;ve<A.length;ve++){let _e=A[ve];R.copy(E[ve]),ve<2&&(R.y=x(T.baseY.value.x,R.y,T.rise.value)),ve===5&&(R.y=x(T.baseY.value.y,R.y,T.sprout.value)),R.project(n),_e.x=.5*R.x+.5,_e.y=.5-.5*R.y,_e.visible=I>=P[ve][0]&&I<=P[ve][1]&&Math.abs(R.z)<1&&Math.abs(R.x)<.91&&Math.abs(R.y)<.91}e.render(t,n)}return{draw:w,markers:A,dispose(){D.dispose();for(let y of t.children)y.geometry.dispose(),y.material.dispose();t.clear()}}}var oi={stem:["茎","Stalk",.07,"只看茎秆上的一点，想想这个点附近能读到哪些函数。","设 ℱ 是空间 X 上的层。把点 x 的所有开邻域 U 上的截面取来，若两截面限制到某个更小的共同邻域后相等，就视为同一个元素。所得集合称为 ℱ 在 x 处的茎，记作 ℱₓ。","在仿射概型 X = Spec A 上，素理想 𝔭 对应点的结构层茎是局部环 A<sub>𝔭</sub>。分母可以取任何不在 𝔭 中的元素。"],bud:["芽","Germ",.16,"这颗芽对应茎里的一个元素。","若 x ∈ U 且 s ∈ ℱ(U)，则 (U, s) 在上述局部相等关系下的等价类 sₓ 称为 s 在 x 处的芽。判断两个芽是否相等，要看它们能否在某个共同邻域上一致。","在仿射直线原点，t 与 0 的函数值都是 0，但它们的芽不同。局部环 k[t]₍ₜ₎ 中的 t 仍然非零。"],branch:["局部分支","Local branches",.34,"树杈的两条枝在同一处分开。","看平面曲线 xy = 0。它由直线 x = 0 与 y = 0 组成，两条直线交于原点。原点附近有两条分支。","两条分支的并是可约曲线。按本图采用的约定，整条曲线不称为不可约代数簇。"],bark:["结构层","Structure sheaf",.52,"想象把一整片树皮分为局部重叠的小块。","结构层 𝒪<sub>X</sub> 给每个开集 U 指定函数环 𝒪<sub>X</sub>(U)，还给出从大开集到小开集的限制映射。各块上相容的局部函数，能唯一粘合为整体函数。","在 X = Spec A 中，基本开集 D(f) 由不包含 f 的素理想组成。其上的截面环是 A[1/f]。"],grove:["代数簇","Algebraic variety",.72,"枝叶聚成一簇，借这个字记住术语。","这里取代数闭域 k。仿射代数簇是仿射空间里非空、不可约的代数集，即由多项式的公共零点组成，且不能写成两个真闭子集之并。","抛物线 y = x² 的坐标环 k[x,y]/(y−x²) 同构于 k[x]，是整环，因此这条曲线不可约。"],seed:["概型","Scheme",.93,"一颗种子占据一个位置，内部却有更多结构。","仿射概型 Spec A 以交换环 A 的素理想为点，带有扎里斯基拓扑和结构层。概型是局部同构于仿射概型的局部环化空间。","Spec k 与 Spec(k[ε]/(ε²)) 的底空间都只有一个点。后者的函数环里有非零的 ε 满足 ε² = 0，这个非约化结构单看点集无法发现。"]};function Fm(s){let[e,t,n,i,r,o]=oi[s];return`<small>${t}</small><h2>${e}</h2><p>${i}</p><p>${r}</p><p>${o}</p><button class="action" id="nextPlant">前往${Object.values(oi)[(Object.keys(oi).indexOf(s)+1)%6][0]}　→</button>`}var Om=`// Incident rays are in metres. Each band has four crossing wave trains.
// Phase velocity follows the deep water dispersion relation, omega^2 = g k.
vec4 tdPhase(vec2 p, vec4 k, vec4 u, vec4 v) {
    return k * (u*p.x + v*p.y) - sqrt(9.81*k)*tm + vec4(.3, 4.7, 2.3, 1.2);
}
const vec4 tdK = vec4(.194,.315,.51,.728);
const vec4 tdX = vec4(-.338,.713,.124,-.830);
const vec4 tdZ = vec4(.941,.701,.992,.558);
const vec4 tdA = vec4(.256,.183,.118,.067);

float tdSwell(vec2 p) {
    return dot(sin(tdPhase(p,tdK,tdX,tdZ)),tdA);
}

// The horizontal orbital motion of the long waves carries the ripples.
// Filtering takes place in world space before the final normal is assembled.
void tdBand(inout vec2 p, inout vec2 grad, inout float crest, float foot,
            vec4 k, vec4 u, vec4 v, vec4 slope) {
    vec4 phase = tdPhase(p,k,u,v);
    vec4 visible = slope / (1.0 + .108*foot*foot*k*k);
    vec4 d = cos(phase)*visible;
    grad += vec2(dot(d,u),dot(d,v));
    crest += dot(sin(phase),visible);
    d /= k;
    p -= .76*vec2(dot(d,u),dot(d,v));
}

vec3 ocean(vec3 ro, vec3 rd, out float dist) {
    float g = max(.00001,-rd.y);
    float h = max(.075,ro.y);
    float t = h/g;
    // Two corrections on the long-wave surface. Flatten the displacement at
    // grazing incidence to keep the intersected facet temporally continuous.
    float weight = smoothstep(.018,.18,g)*(1.-smoothstep(330.,1330.,t));
    if (weight > .001) {
        float s = tdSwell(ro.xz+rd.xz*t);
        t = max(.05,(h-weight*s)/g);
        s = mix(s,tdSwell(ro.xz+rd.xz*t),.78);
        t = max(.05,(h-weight*s)/g);
    }
    dist = t;
    vec2 p = ro.xz + rd.xz*min(t,18000.);
    float foot = .0012*t/max(.015,g);
    float crest = .0;
    vec2 grad = vec2(0.);
    tdBand(p,grad,crest,foot,tdK,tdX,tdZ,tdK*tdA);
    tdBand(p,grad,crest,foot,vec4(.95,1.38,1.79,2.66),
           vec4(.918,-.198,.475,-.688),vec4(.397,.980,.880,.726),
           vec4(.052,.059,.045,.049));
    tdBand(p,grad,crest,foot,vec4(3.72,4.63,6.27,8.86),
           vec4(.279,.847,-.559,-.942),vec4(.960,.532,.829,.336),
           vec4(.048,.036,.039,.033));
    if (foot < 3.) {
        tdBand(p,grad,crest,foot,vec4(11.83,16.8,21.6,26.3),
               vec4(.542,-.375,.974,-.242),vec4(.840,.927,-.227,.970),
               vec4(.035,.041,.026,.025));
        tdBand(p,grad,crest,foot,vec4(35.,49.,65.,91.),
               vec4(-.806,.486,.094,.919),vec4(.592,.874,.996,.394),
               vec4(.023,.029,.023,.019));
    }
    // Compress the normals on the crests. Hide the far faces of steep waves.
    float chop = 1./max(.58,1.-1.06*crest);
    vec3 n = normalize(vec3(-grad.x*chop,1.,-grad.y*chop));
    float nv = dot(n,-rd);
    float vis = smoothstep(-.025,.074,nv);
    float nf = clamp(nv,0.,1.);
    float f = .02037+.97963*pow(1.-nf,5.);
    vec3 r = reflect(rd,n);
    vec3 sky = heavens(normalize(vec3(r.x,max(.001,r.y),r.z)));
    // Subpixel roughness broadens the reflected lunar disc as the field recedes.
    float rough = clamp(.024+.048*log2(1.+foot*4.),.024,.264);
    float angle2 = max(0.,2.-2.*dot(lunar,r));
    float glint = exp(-angle2/(.007+rough*rough));
    float halo = exp(-angle2/(.053+rough*rough));
    float sharpDisc = 1.-smoothstep(.084,.121,sqrt(angle2));
    float lobe = mix(sharpDisc,glint,.42+.58*smoothstep(.025,.12,rough));
    float energy = .012/(.012+rough*rough);
    float scatter = smoothstep(.0,.34,crest)*smoothstep(-.18,.28,dot(lunar,n));
    vec3 water = vec3(.019,.068,.125) + vec3(.027,.071,.081)*nf;
    water += vec3(.016,.12,.14)*scatter;
    // Linear radiance throughout the blend, then a soft shoulder for bright
    // fragments. The cap avoids counting the moon twice in the sky reflection.
    sky = min(sky,vec3(.53,.52,.63));
    vec3 c = mix(water*water,sky*sky*vec3(.47,.60,.72),.68*f*vis);
    vec3 silver = vec3(1.,.772,.564);
    float beam = energy*(lobe*5.4 + .055*halo);
    c += silver*vis*(.12+f)*beam;
    // Very sparse plankton and the white rim of a folding cap.
    float foam = smoothstep(.33,.55,crest)*smoothstep(.12,.36,length(grad)*chop);
    c += vec3(.022,.158,.221)*foam + vec3(.002,.013,.021)*scatter;
    c = 1.-exp(-max(vec3(0.),c));
    vec3 outColor = sqrt(c);
    float veil = 1.-exp(-.00039*dist);
    float stripe = exp(-11.*max(0.,1.-dot(rd.xz/max(.001,length(rd.xz)),normalize(lunar.xz))));
    vec3 mist = vec3(.128,.204,.326)+vec3(.21,.148,.079)*stripe;
    // At the horizon most wave trains are smaller than the projected pixel
    // footprint. Integrate a smooth reflected sky instead of undersampling.
    float horizon=smoothstep(.018,.159,g);
    float distant=smoothstep(.0,.086,g);
    vec3 ambient=mix(mist,vec3(.085,.15,.243),distant);
    ambient+=vec3(.255,.181,.111)*pow(stripe,4.);
    outColor=mix(ambient,outColor,horizon);
    return clamp(mix(outColor,mist,veil*.94),0.,1.);
}
`;var xs=(s,e,t)=>Math.max(e,Math.min(t,s));function fy(s,e,t,n,i,r){let o=matchMedia("(pointer:coarse)").matches,a=matchMedia("(prefers-reduced-motion: reduce)").matches,l=new cl({antialias:!0,powerPreference:"high-performance",alpha:!1}),c=s("stage"),h=s("play"),d=l.domElement,u=s("timeline"),f=s("subtitle"),m=new Set;c.appendChild(d);let x=document.createElement("div");x.id="marks",h.append(x);let g=async y=>{let I=new Image;I.src=i[y],await I.decode();let k=new mt(I);return k.needsUpdate=!0,k},p={};function M(y,I){return p[y]??(p[y]=I().catch(k=>{throw delete p[y],k}))}let v=()=>M("stars",()=>g("milky")),_=()=>M("moon",async()=>Lm(Ur,l,await v(),Om)),A=()=>M("world",async()=>{let[y,I,k,G,pe,he,Ae]=await Promise.all([r("altitude"),r("air"),g("cliff"),g("moss"),g("shade"),g("dawn"),v()]),me=new Uint8Array(await new Response(new Blob([y]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()),de=1921*1201;if(me.length!==2*de)throw Error("terrain data");let ve=new Int16Array(de);for(let Te=0;Te<de;Te++)ve[Te]=me[Te]+me[Te+de]*256+(Te%1921?ve[Te-1]:0);let _e=new Qn(new Uint8Array(I),64,64,64);return _e.format=Er,_e.magFilter=_t,_e.generateMipmaps=!0,_e.minFilter=hn,_e.wrapS=_e.wrapT=_e.wrapR=_i,_e.needsUpdate=!0,Dm(Ur,l,{heights:ve,cliff:k,moss:G,shade:pe,dawn:he,noise:_e,stars:Ae})}),E="",P=!1,T=!0,S,b=!1,N=0,B=0,W=1,j=0,te=null,ne=0,ae=0,Q=0,ee=0,X=0,Z=0,fe=0,ue=o?825e3:165e4,Se=0,ge=0,J={keys:m},H={two:["素域",1],four:["数域",3],eight:["函数域",7],sixtyfour:["有限域",5]},q=8,ie=-1,ce=s("hours"),Re=performance.now();function Pe(){Re=performance.now(),h.classList.contains("idle")&&h.classList.remove("idle")}for(let y of["pointerdown","pointermove","keydown","wheel","focusin"])addEventListener(y,Pe,{passive:!0});s("clock").onclick=()=>ce.hidden=!ce.hidden;function L(y){q=+y,ie=0,s("speed").value="0"}s("dial").oninput=y=>L(y.target.value/60),s("speed").onchange=y=>ie=+y.target.value;for(let y of ce.querySelectorAll("[data-hr]"))y.onclick=()=>L(y.dataset.hr);function D(y){let I=E==="moon";ie<0&&!I&&!S.manual&&(E==="hall"?q=16.2+N*3.6:E==="forest"?q=8+N*10.5:E==="lagoon"||E==="blue"?q=10.75+N*3.3:E.startsWith("p")?q=6.83+N*1.78:E==="flight"?q=6.52+1.57*N+9.96*Math.pow(Math.max(0,(N-.128)/.872),1.17):q=7.6+N*10.45),!I&&ie>0&&!s("detail").open&&(q=(q+y*ie/3600)%24);let k=I?1320:Math.round(q*60)%1440,G=[Math.floor(k/60),k%60].map(pe=>String(pe).padStart(2,"0")).join(":");(s("clock").textContent!==G||!s("sunLabel").textContent)&&(s("clock").textContent=G,s("dial").value=k,s("sunLabel").textContent=q<5.5||q>18.5?"夜晚":q<7?"晨曦":q<16.8?"白昼":"黄昏"),J.hour=q}function U(){let y=Math.min(devicePixelRatio,Math.sqrt(ue/(innerWidth*innerHeight)));l.setSize(Math.round(innerWidth*y),Math.round(innerHeight*y),!1)}U(),addEventListener("resize",U);function O(){let y=b&&S?.manual;s("pause").textContent=y?"回航":T?"暂停":N>=1?"重播":"继续",s("free").hidden=!b||E==="hall",s("free").textContent=y?"返回航线":"自由飞行",s("pad").hidden=!o||!y,f.hidden=!1,E==="hall"?f.textContent=S.inside?"返回露台":"走进报告厅":E==="forest"?f.textContent="林间词条":E==="lagoon"?f.textContent="域论海图":E==="blue"?f.textContent="飞入环礁":E==="moon"?f.textContent="月夜 · 终章":E==="valley"||b&&E==="flight"&&N>.464&&N<.68?f.textContent="冰岛徒步 ↗":f.hidden=!0;for(let I of s("jumps").children)I.classList.toggle("here",I.dataset.go===E)}function z(y){T=!1,O(),n(Fm(y)),s("nextPlant").onclick=()=>{let I=Object.keys(oi),k=I[(I.indexOf(y)+1)%I.length];s("detail").close(),N=oi[k][2],ee=X=0,O()}}function se(){if(!(E!=="forest"&&E!=="lagoon"))for(let y of S.markers){let I=s("f-"+y.id);I||(I=document.createElement("button"),I.id="f-"+y.id,I.textContent=(E==="lagoon"?H:oi)[y.id][0],I.onclick=()=>{E==="lagoon"?(T=!1,O(),window.lesson(H[y.id][1])):z(y.id)},x.appendChild(I)),I.hidden=!y.visible,I.style.transform=`translate(${xs(y.x*innerWidth,18,innerWidth-112)}px,${xs(y.y*innerHeight,72,innerHeight-120)}px)`}}function Y(y){if(D(y),T&&!s("detail").open&&(N=xs(N+y/W,0,1)),b&&N>.86&&E!=="hall"&&E!=="blue"&&!E.startsWith("p")&&!p.moon&&!navigator.connection?.saveData&&_().catch(()=>{}),N>=1&&T&&(T=!1,O(),b&&!/^p|hall|blue/.test(E)&&(ge=1,_().then(()=>{P&&b&&N===1&&ge&&s("jumps").querySelector("[data-go=moon]").click()}).catch(()=>{ge=0,e("星河未能加载，请重试")}))),b){Object.assign(J,{dx:ae,dy:Q,pulse:ne,dt:y}),s("place").textContent=S.draw(B,N,J);let I=!/^p|hall|blue/.test(E)&&N>.981&&!S.manual;c.style.opacity=I?String(.14+.86*xs((1-N)/.019,0,1)):"1",Z%20===0&&O()}else ee+=ae,X=xs(X+Q,-1.24,1.24),S.draw(B,N,ee,X,q),se();u.value=N,ae=Q=0,ne*=Math.exp(-4*y)}function re(y){if(!P)return;if(document.hidden){j=0,Se=requestAnimationFrame(re);return}let I=j?Math.min(.1,(y-j)/1e3):0;j=y,B+=I,Z++,Z%10===0&&h.classList.toggle("idle",b&&E!=="hall"&&T&&!S.manual&&ce.hidden&&!s("detail").open&&y-Re>4400),I>.045?fe++:fe=Math.max(0,fe-1),fe>19&&ue>51e4&&(ue*=.73,U(),fe=0),Y(I),Se=requestAnimationFrame(re)}function Ee(){P=!1,cancelAnimationFrame(Se),m.clear(),te=null,ge=0}async function Fe(y,I,k,G,pe){Ee();let he=!["moon","forest","lagoon"].includes(y);he&&I("正在载入群峰、河谷与峡湾");let Ae=await(he?A():y==="moon"?_():y==="lagoon"?M("lagoon",async()=>Um(Ur,l)):M("forest",async()=>Nm(Ur,l)));k()&&(S=Ae,E=y,b=he,ce.hidden=!0,s("clock").hidden=y==="moon",c.style.opacity="1",h.classList.remove("clean"),x.innerHTML="",N=b?S.select(y):0,T=!a,(G!=null||pe)&&(G!=null&&(N=G),pe&&S.toggle(),T=!1),y==="hall"||y==="blue"||/^p/.test(y)?W=24:W=y==="moon"?63:y==="forest"?78:y==="lagoon"?58:y==="dive"?43:y==="flight"?156:132,ee=X=ae=Q=ne=B=j=Z=fe=0,s("place").textContent=y==="moon"?"月下星河":y==="lagoon"?"域论 · 环礁与蓝洞":"山麓森林",I("正在准备第一帧"),await new Promise(requestAnimationFrame),k()&&(Pe(),U(),O(),Y(0),P=!0,Se=requestAnimationFrame(re)))}function R(){b&&!S.manual&&(S.take(),T=!1,ge=0,O())}function w(){S.manual?(S.resume(),T=!0):(N>=1&&(N=0),T=!T),O()}s("pause").onclick=w,s("free").onclick=()=>S.manual?w():R(),u.oninput=()=>{b&&S.resume(),N=+u.value,T=!1,ge=0,ee=X=0,O()},f.onclick=()=>{if(E==="moon")T=!1,O(),window.lesson(13);else if(E==="lagoon")T=!1,O(),window.fieldBook();else if(E==="blue")s("jumps").querySelector("[data-go=lagoon]").click();else if(E==="hall")S.toggle(),T=!1,O();else if(E==="forest"){T=!1,O(),n("<small>BOTANY　/　ALGEBRAIC GEOMETRY</small><h2>林间词条</h2>"+Object.entries(oi).map(([y,I])=>`<button class="botany" data-plant="${y}">${I[0]}　<small>${I[1]}</small></button>`).join(""));for(let y of s("story").children)y.dataset.plant&&(y.onclick=()=>{N=oi[y.dataset.plant][2],ee=X=0,s("detail").close(),z(y.dataset.plant)})}else location.href=s("walk").href+(location.protocol==="file:"?"#tour":"#fromsky")},s("help").onclick=()=>{T=!1,O(),n("<h2>漫游</h2><p>拖动环顾，滚轮进退，空格暂停或回到航线。按 H 隐藏或显示界面，Esc 回到地图。</p><p>在群峰和峡湾中，W / S 前后，A / D 横移，E / Q 升降，Shift 加速。将视线转向海面，按住 W 即可俯冲。触屏可使用自由飞行按钮。</p><p>在森林与星河沿路径游览，拖动底部滑杆可停在任意位置。在森林点击植物旁的词条即可阅读。</p>")},c.onpointerdown=y=>{c.setPointerCapture(y.pointerId),te=[y.clientX,y.clientY]},c.onpointermove=y=>{if(!te)return;let I=y.clientX-te[0],k=y.clientY-te[1];!I&&!k||(R(),ae-=I*.003,Q+=k*.003,te=[y.clientX,y.clientY])},c.onpointercancel=c.onpointerup=()=>te=null,c.addEventListener("wheel",y=>{y.preventDefault(),b?(R(),ne=xs(ne-y.deltaY*.012,-5,5)):N=xs(N+y.deltaY*19e-5,0,1)},{passive:!1}),addEventListener("keydown",y=>{!P||s("detail").open||y.altKey||y.ctrlKey||y.metaKey||(y.code==="Space"&&(y.preventDefault(),y.repeat||w()),y.code==="KeyH"&&!y.repeat&&h.classList.toggle("clean"),b&&["KeyW","KeyA","KeyS","KeyD","KeyQ","KeyE","ShiftLeft","ShiftRight","ArrowLeft","ArrowRight","ArrowUp","ArrowDown"].includes(y.code)&&(y.preventDefault(),R(),m.add(y.code)))}),addEventListener("keyup",y=>m.delete(y.code)),addEventListener("blur",()=>{m.clear(),te=null});for(let y of s("pad").children)y.onpointerdown=I=>{I.preventDefault(),y.setPointerCapture(I.pointerId),m.add(y.dataset.key)},y.onpointercancel=y.onpointerup=()=>m.delete(y.dataset.key);return{open:Fe,stop:Ee,pause(){T=!1,O()}}}export{fy as create};
