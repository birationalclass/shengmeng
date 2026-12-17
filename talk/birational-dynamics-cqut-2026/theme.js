(() => {
'use strict';
// Each palette has dedicated foreground, interactive, line and surface tones.
// The same values are passed to CSS, SVG and canvas.
const palettes={
 ink:{name:['宣纸靛金','Indigo & gold'],paper:'#fbf8f1',ink:'#142745',accent:'#334f94',contrast:'#a2411e',gold:'#895315',dim:'#50617a',rule:'#d4c9b5',wash:'#ede8de',bright:'#4e76c0',third:'#814776',metal:'#b78036',surface:['#1b305b','#355593','#6e90c9','#aac1e8','#e3eafa']},
 plum:{name:['霜白绛红','Porcelain & claret'],paper:'#f9f9fd',ink:'#281d33',accent:'#962845',contrast:'#2d519f',gold:'#744687',dim:'#625770',rule:'#d6cada',wash:'#efe8f3',bright:'#b8466b',third:'#715391',metal:'#996193',surface:['#581e3b','#913056','#c76b8c','#e7b2c5','#f7e1ea']},
 night:{name:['夜蓝琥珀','Midnight & amber'],paper:'#10182b',ink:'#f4f2eb',accent:'#a5bdff',contrast:'#ffb76e',gold:'#f2cf91',dim:'#b5c0d8',rule:'#394966',wash:'#243251',bright:'#82a2fb',third:'#edaddb',metal:'#e5b269',surface:['#182953','#344f91','#668bda','#abbfee','#dce6ff']}
};
const key='cqut-2026-palette';
let pref='ink';
try{pref=localStorage.getItem(key)||pref}catch{}
let id;
function apply(value,remember=false){
 id=Object.hasOwn(palettes,value)?value:'ink';
 const root=document.documentElement;
 root.dataset.theme=id;
 for(const [name,val] of Object.entries(palettes[id]))if(typeof val==='string')root.style.setProperty('--'+name,val);
 if(remember)try{localStorage.setItem(key,id)}catch{}
}
apply(new URL(location.href).searchParams.get('theme')||pref);
window.cqTheme={get id(){return id},get active(){return palettes[id]},palettes,apply};
})();
