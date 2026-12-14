'use strict';
const products = [
 {name:"علبة الضيافة",detail:"تشكيلة شامية",size:"كيلو",price:3400,pic:0},
 {name:"بقلاوة بالفستق",detail:"رقائق بالسمن",size:"نصف كيلو",price:1850,pic:1},
 {name:"معمول التمر",detail:"تمر وسميد",size:"نصف كيلو",price:850,pic:2},
 {name:"عشّ البلبل",detail:"كنافة وفستق",size:"نصف كيلو",price:1650,pic:3}
];
const $=id=>document.getElementById(id);
const counts=products.map(()=>0);
const money=n=>n.toLocaleString('en-US')+' ل.س';
const total=()=>products.reduce((n,p,i)=>n+p.price*counts[i],0);
const photo=p=>'<div class="photo p'+p.pic+'"><img alt="'+p.name+'" src="pastries.jpg"></div>';
const controls=i=>counts[i]===0?'<button class="add" data-op="1" data-i="'+i+'" aria-label="أضف '+products[i].name+'">إضافة +</button>':
'<div class="step"><button data-op="-1" data-i="'+i+'" aria-label="تقليل '+products[i].name+'">−</button><b>'+counts[i]+'</b><button data-op="1" data-i="'+i+'" aria-label="زيادة '+products[i].name+'" '+(counts[i]>=99?'disabled':'')+'>+</button></div>';
$('box').textContent+='  ·  '+money(products[0].price);
$('products').innerHTML=products.map((p,i)=>'<article class="card">'+photo(p)+'<h3>'+p.name+'</h3><p class="desc">'+p.detail+' · '+p.size+'</p><div class="line bottom"><span class="price">'+money(p.price)+'</span><div id="q'+i+'"></div></div></article>').join('');
function draw(){
 const n=counts.reduce((a,b)=>a+b,0);
 $('count').textContent=n;
 $('float').hidden=!n;
 $('amount').textContent=money(total());
 $('sum').textContent=money(total());
 $('box').disabled=counts[0]>=99;
 products.forEach((p,i)=>$('q'+i).innerHTML=controls(i));
 $('rows').innerHTML=n?products.map((p,i)=>counts[i]?'<div class="line row">'+photo(p)+'<div class="info"><b>'+p.name+'</b><small>'+p.size+' · '+money(p.price*counts[i])+'</small></div>'+controls(i)+'</div>':'').join(''):'<p class="empty">سلّتك فاضية. اختار أول صنف من القائمة.</p>';
 $('details').hidden=!n;
}
function dateInDamascus(){
 const f=new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Damascus',year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(new Date());
 const parts=Object.fromEntries(f.map(o=>[o.type,o.value]));
 return [parts.year,parts.month,parts.day].join('-');
}
function cart(){
 $('heading').textContent='سلّة الضيافة';$('preview').hidden=true;$('order').hidden=false;
 $('day').min=dateInDamascus();
 if(!$('day').value||$('day').value<$('day').min){
  const tomorrow=new Date($('day').min+'T00:00:00Z');
  tomorrow.setUTCDate(tomorrow.getUTCDate()+1);
  $('day').value=tomorrow.toISOString().slice(0,10);
 }
 $('notice').textContent='للتجربة فقط. ما رح ينبعت أي طلب.';
 draw();if(!$('modal').open)$('modal').showModal();
}
document.addEventListener('click',e=>{
 const btn=e.target.closest('[data-op]');if(!btn)return;
 const {i,op}=btn.dataset;
 const scope=$('modal').open?$('rows'):$('products');
 counts[i]=Math.max(0,Math.min(99,counts[i]+Number(op)));draw();
 const next=scope.querySelector('[data-i="'+i+'"][data-op="'+op+'"]')||scope.querySelector('[data-i="'+i+'"]')||$('exit');
 if(e.detail===0)next.focus({preventScroll:true});
});
$('box').onclick=()=>{counts[0]=Math.min(99,counts[0]+1);cart()};
$('cart').onclick=$('float').onclick=$('edit').onclick=cart;
$('exit').onclick=()=> $('modal').close();
$('back').onclick=()=>{$('modal').close();$('products').scrollIntoView({block:'center'})};
$('details').onsubmit=e=>{
 e.preventDefault();if(!total())return;
 if($('day').value<dateInDamascus()){$('day').min=dateInDamascus();$('day').reportValidity();return}
 const lines=products.map((p,i)=>counts[i]?'• '+p.name+' ('+p.size+') × '+counts[i]+' — '+money(p.price*counts[i]):'').filter(Boolean);
 $('text').textContent=['طلب تجريبي · لوز وورد','يعطيكن العافية، بدي أطلب',...lines,'المجموع التقريبي '+money(total()),'الاستلام من المحل يوم '+$('day').value.split('-').reverse().join('/')+' '+new FormData(e.currentTarget).get('slot'),'ممكن تأكيد التوفّر والسعر النهائي؟'].join('\n');
 $('order').hidden=true;$('preview').hidden=false;$('heading').textContent='رسالتك جاهزة';$('copy').focus();$('modal').scrollTop=0;
};
$('copy').onclick=async()=>{
 try{await navigator.clipboard.writeText($('text').textContent);$('notice').textContent='تمّ النسخ. ما انبعت شي للمحل.'}
 catch{const r=document.createRange();r.selectNodeContents($('text'));const s=window.getSelection();s.removeAllRanges();s.addRange(r);$('notice').textContent='حدّدنا الرسالة، انسخها يدوياً.'}
};
draw();
