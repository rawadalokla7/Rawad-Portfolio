'use strict';
const profileData={email:"rawadalo777@gmail.com"};
let isAr=true;
const lang=document.querySelector('#lang');
const labels=Array.from(document.querySelectorAll('[data-en]'),node=>[node,node.textContent]);
function toggleLanguage(ar){
 isAr=ar;
 document.documentElement.lang=ar?'ar':'en';
 document.documentElement.dir=ar?'rtl':'ltr';
 lang.textContent=ar?'EN':'عربي';
 for(const [node,original] of labels) node.textContent=ar?original:node.dataset.en;
}
lang.onclick=()=>toggleLanguage(!isAr);
if(new URLSearchParams(location.search).get('lang')==='en')toggleLanguage(false);
for(const film of document.querySelectorAll('video'))film.addEventListener('play',()=>{
 for(const other of document.querySelectorAll('video'))if(other!==film)other.pause();
});
const canvas=document.querySelector('canvas'),ctx=canvas.getContext('2d'),control=document.querySelector('#pause');
let motion=!matchMedia('(prefers-reduced-motion: reduce)').matches,visible=true,frame=0,last=0,phase=.18;
const {sin,cos,PI}=Math;
function render(t){
 ctx.clearRect(0,0,920,980);
 const shadow=ctx.createRadialGradient(465,819,0,465,819,175);
 shadow.addColorStop(0,'#2d160c70');shadow.addColorStop(1,'#321a0c00');
 ctx.save();ctx.translate(0,819);ctx.scale(1.7,.21);ctx.translate(-190,-819);ctx.fillStyle=shadow;ctx.fillRect(0,610,920,420);ctx.restore();
 const rings=[];
 for(let i=0;i<206;i++){
  const u=i*PI/103,angle=u*2+t*.25,r=216+83*cos(3*u+t);
  const x=r*cos(angle),y=r*sin(angle),z=147*sin(3*u+t);
  rings.push({x:460+x,y:446+y*.9-z*.435,z:z*.9+y*.435,u});
 }
 rings.sort((a,b)=>a.z-b.z);
 for(const q of rings){
  const r=93+q.z*.088+13*cos(q.u*3+t),d=(q.z+275)/550;
  const g=ctx.createLinearGradient(q.x-r,q.y-r,q.x+r,q.y+r);
  const light=0.36+0.12*cos(q.u*4+t);
  for(const [p,c] of [[0,'#210f0a'],[light-.2,'#954629'],[light,'#fce5b8'],[light+.14,'#b56337'],[.76,'#52210d'],[1,'#190e09']])g.addColorStop(p,c);
  ctx.beginPath();ctx.arc(q.x,q.y,r,0,PI*2);ctx.fillStyle=g;ctx.fill();
  ctx.fillStyle='rgba(35,12,4,'+Math.max(0,.65-d*.72)+')';ctx.fill();
  ctx.lineWidth=2;ctx.strokeStyle='#351a1166';ctx.stroke();
 }
}
function tick(now){
 if(!motion||!visible)return;
 if(now-last>40){phase+=Math.min(.075,(now-last)/1000)*.33;render(phase);last=now}
 frame=requestAnimationFrame(tick);
}
function resume(){
 cancelAnimationFrame(frame);
 control.textContent=motion?'Ⅱ':'▶';
 control.setAttribute('aria-label',motion?'Pause motion':'Play motion');
 if(motion&&visible)frame=requestAnimationFrame(tick);
}
control.onclick=()=>{motion=!motion;resume()};
render(phase);resume();
if('IntersectionObserver' in window)new IntersectionObserver(items=>{visible=items[0].isIntersecting;resume()}).observe(canvas);
initContactForm();
document.querySelector('#btn-copy-mail').onclick=()=>window.copyEmailAddress();
function initContactForm() {
  const form = document.getElementById("contact-webform");
  const successBadge = document.getElementById("form-msg-success");
  const errorBadge = document.getElementById("form-msg-error");
  const read = part => document.getElementById("contact-input-" + part).value.trim();
  function draft() {
    const subject = read("subject").replace(/[\r\n]+/g," ") || (isAr ? "استفسار عن مشروع" : "Project enquiry");
    const body = read("text") + "\n\n" + read("name") + "\n" + read("email");
    return {subject, body};
  }
  function copyText(value, button) {
    const manual = () => window.prompt(isAr ? "انسخ النص" : "Copy this text", value);
    if (!navigator.clipboard) return manual();
    navigator.clipboard.writeText(value).then(() => {
      const old = button.innerHTML;
      button.disabled = true;
      button.textContent = isAr ? "تم النسخ" : "Copied";
      setTimeout(() => {button.innerHTML = old;button.disabled = false;}, 1700);
    },manual);
  }
  window.copyEmailAddress = () => copyText(profileData.email, document.getElementById("btn-copy-mail"));
  document.getElementById("copy-draft")?.addEventListener("click", e => {
    const {subject,body}=draft();
    copyText(subject + "\n\n" + body, e.currentTarget);
  });
  if (!form) return;

    async function saveInquiry(payload) {
      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), 14000);
      try {
        const response = await fetch("https://rawad-project-brief.radiantislet129.chatgpt.site/inquiries", {
          method: "POST", headers: {"Content-Type":"application/json"}, credentials: "omit",
          body: JSON.stringify(payload), signal: controller.signal, referrerPolicy: "no-referrer"
        });
        if (response.status !== 201) throw new Error("Unconfirmed");
        const data = await response.json();
        if (!data.ok || !/^[a-f0-9-]{36}$/i.test(data.receipt)) throw new Error("No receipt");
        return data.receipt.slice(0,8).toUpperCase();
      } finally { clearTimeout(timeout); }
    }

    const button = document.getElementById("btn-contact-submit");
    const fallback = document.getElementById("contact-fallback");
    function clearStatus() {
      successBadge.classList.add("hidden");
      errorBadge.classList.add("hidden");
      fallback.classList.add("hidden");
    }
    form.addEventListener("input",clearStatus);
    form.addEventListener("submit", async e => {
      e.preventDefault();
      if(button.disabled || read("website")) return;
      clearStatus();
      if(!(read("name") && read("email") && read("text") && form.checkValidity())) {
        errorBadge.classList.remove("hidden");
        return;
      }
      const {subject,body} = draft();
      const data = {source:"portfolio",name:read("name"),email:read("email"),subject,message:read("text")};
      button.disabled=true;
      form.setAttribute("aria-busy","true");
      try {
        const receipt=await saveInquiry(data);
        if(draft().body===body && draft().subject===subject) form.reset();
        document.getElementById("receipt").textContent=receipt;
        successBadge.classList.remove("hidden");
      } catch {
        fallback.textContent = isAr ? "تعذر تأكيد الاستلام. انسخ الرسالة أو اضغط هنا لإرسالها بالبريد." : "Receipt unconfirmed. Copy your message or email it here.";
        const link="mailto:"+profileData.email+"?subject="+encodeURIComponent(subject)+"&body="+encodeURIComponent(body);
        fallback.href=link.length<1900?link:"mailto:"+profileData.email;
        fallback.classList.remove("hidden");
      } finally {
        button.disabled=false;
        form.removeAttribute("aria-busy");
      }
    });
}

// Showroom live applications
