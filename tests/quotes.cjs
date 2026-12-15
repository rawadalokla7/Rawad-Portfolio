const {JSDOM,VirtualConsole}=require('jsdom'),a=require('assert/strict'),files=['showcase/gifts/index.html','showcase/quotes/index.html','index.html'].map(path=>({path,content:require('node:fs').readFileSync(path,'utf8')}))
function page(i,init){const vc=new VirtualConsole();vc.on('jsdomError',e=>{if(!e.message.includes('navigation'))throw e});return new JSDOM(files[i].content,{url:'https://example.org/'+files[i].path,runScripts:'dangerously',virtualConsole:vc,beforeParse:init}).window}
let g=page(0),d=g.document,q=s=>d.querySelector(s)
q('.qty').value='١٢٠';q('#add').click();d.querySelectorAll('.city')[2].value=' الرياض ';d.querySelectorAll('.qty')[2].value='٥';q('#preview').click()
let data=g.sessionStorage.getItem('ra-new-gift');a.equal(JSON.parse(data).cities[0][1],125)
let w=page(1,w=>w.sessionStorage.setItem('ra-new-gift',data));d=w.document
a.equal(q('#cities').children.length,2);a.match(q('#total').textContent,/7,295/);q('#orders').children[1].click();a.match(q('#total').textContent,/7,120/)
q('#price').value='35.25';q('#price').oninput();a.match(q('#reply').value,/7,170/);q('#stage').selectedIndex=2;q('#stage').onchange();a.equal(JSON.parse(w.sessionStorage.getItem('ra-quotes-v1'))[1].stage,2)
q('#price').value='-1';q('#price').oninput();a(q('#copy').disabled);a.equal(q('#reply').value,'')
a.equal(new JSDOM(files[2].content).window.document.querySelectorAll('#projects article').length,4)
console.log('PASS Arabic digits, grouping, handoff, price, rounding, status, invalid input, portfolio')