(() => {
'use strict';
const pages=[],r=String.raw;
const s=(id,ch,min,zh,en,...steps)=>pages.push({id,ch,min,title:[zh,en],steps});
const b=(type,z,e,eq='',txt='',en='',ref='',style='')=>({type,title:[z,e],eq,body:[txt,en],ref,style});
const q=(cards,view='',opts={})=>({cards,view,...opts});
window.cqData={pages,r,b,q,s};
window.cqMotions={};
})();
