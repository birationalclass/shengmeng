/* The two oriented triangles share AC with opposite induced directions. */
(()=>{
'use strict';
let step=0;
function picture(label){
 const pts={A:[165,195],B:[480,195],C:[535,43],D:[220,43]};
 const seg=(a,b,inner)=>{
   const [x,y]=pts[a],[u,v]=pts[b];
   const angle=Math.atan2(v-y,u-x)*180/Math.PI;
   return '<g class="'+(inner?'common':'outer')+'"><path d="M'+x+' '+y+'L'+u+' '+v+'" stroke="currentColor" fill="none" stroke-width="3"/>'+
    '<path d="M-8 -5L8 0L-8 5L-5 0Z" transform="translate('+(x+u)/2+' '+(y+v)/2+') rotate('+angle+')" fill="currentColor"/></g>'
 };
 function node(id,dx,dy,duplicate=false){
   const [x,y]=pts[id];
   return '<g class="'+(duplicate?'duplicate':'mark')+'"><circle cx="'+x+'" cy="'+y+'" r="4" fill="#234c42"/>'+
   '<text x="'+(x+dx)+'" y="'+(y+dy)+'">'+id+'</text></g>'
 }
 return '<svg viewBox="0 0 700 238" role="img" aria-label="'+label+'">'+
   '<g class="piece acd"><path d="M165 195L535 43L220 43Z" fill="#d3e3db"/>'+
   seg('C','D')+seg('D','A')+seg('A','C',true)+
   '<text class="face-id" x="302" y="95">ACD</text>'+
   node('A',-17,17)+node('C',8,-13,true)+node('D',-13,-13)+'</g>'+
   '<g class="piece abc"><path d="M165 195L480 195L535 43Z" fill="#e0e6cd"/>'+
   seg('A','B')+seg('B','C')+seg('C','A',true)+
   '<text class="face-id" x="400" y="163">ABC</text>'+
   node('A',-13,24,true)+node('B',11,25)+node('C',15,-11)+'</g>'+
   '<g class="shared-tags"><text x="319" y="100">A → C</text><text x="383" y="153">C → A</text></g>'+
   '<text class="whole" x="350" y="127">ABCD</text></svg>'
}
window.mountAssembly=(root,p,{l,rich,block,fit})=>{
 const labels=l(['逐片取边界','拼合两面','抵消内边'],['Take boundaries','Join faces','Cancel edges']);
 const descriptions=l(['两片沿公共边的方向相反。','相邻两面在公共边上给出相反的系数。',p.end],['The two faces induce opposite directions on the shared edge.','The two incident faces give opposite coefficients on the shared edge.',p.end]);
 const formulas=[
  ['\\partial[ABC]=[AB]+[BC]+\\textcolor{#a34c1e}{[CA]}', '\\partial[ACD]=\\textcolor{#a34c1e}{[AC]}+[CD]+[DA]'],
  ['\\partial([ABC]+[ACD])=[AB]+[BC]+[CD]+[DA]', '\\hspace{6em}{}+\\underbrace{[CA]+[AC]}_{0}'],
  ['\\partial([ABC]+[ACD])=[AB]+[BC]+[CD]+[DA]',p.eq[0]]
 ];
 root.innerHTML='<div class="aff-title"><h1><span>'+p.ch+'.</span> '+p.title+'</h1><div class="chain-steps">'+labels.map((s,i)=>'<button data-glue="'+i+'">'+s+'</button>').join('')+'</div></div>'+
 '<p class="chain-lead">'+rich(p.lead)+'</p>'+picture(l('两个定向三角形 ABC 与 ACD 沿 AC 拼合。','Oriented triangles ABC and ACD glued along AC.'))+
 '<section class="statement glue-result" aria-live="polite"><div class="glue-eq"></div><p class="glue-note"></p></section>';
 function paint(){
   root.dataset.stage=step;
   for(const b of root.querySelectorAll('[data-glue]'))b.setAttribute('aria-pressed',String(+b.dataset.glue===step));
   root.querySelector('.glue-eq').innerHTML=formulas[step].map(block).join('');
   root.querySelector('.glue-note').innerHTML=rich(descriptions[step]);
   fit()
 }
 for(const el of root.querySelectorAll('[data-glue]'))el.onclick=()=>{step=+el.dataset.glue;paint()};
 paint()
};
})();
