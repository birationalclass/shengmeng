(() => {
'use strict';
// The shared paper and ink colours are also used by the drawings.
const active={paper:'#fbf8f1',ink:'#142745',accent:'#334f94',contrast:'#a2411e',gold:'#895315',dim:'#50617a',rule:'#d4c9b5',wash:'#ede8de',bright:'#4e76c0',third:'#814776',metal:'#b78036',surface:['#1b305b','#355593','#6e90c9','#aac1e8','#e3eafa']};
const root=document.documentElement;
root.dataset.theme='ink';
for(const [name,value] of Object.entries(active)){
 if(typeof value==='string')root.style.setProperty('--'+name,value);
}
window.cqTheme={id:'ink',active};
})();
