(function(){
const $=(s,e=document)=>e.querySelector(s),$$=(s,e=document)=>[...e.querySelectorAll(s)];
const get=k=>{try{return localStorage.getItem(k)}catch(e){return null}},set=(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}};
const root=document.documentElement,tb=$('#theme');
const icon=()=>tb.textContent=root.dataset.theme==='dark'?'☀️':'🌙';icon();
tb.onclick=()=>{root.dataset.theme=root.dataset.theme==='dark'?'light':'dark';set('theme',root.dataset.theme);icon()};
const menu=$('#menu'),nav=$('#nav');
const toggle=o=>{nav.classList.toggle('open',o);menu.setAttribute('aria-expanded',o)};
menu.onclick=()=>toggle(!nav.classList.contains('open'));
nav.onclick=e=>{if(e.target.closest('a'))toggle(false)};
addEventListener('scroll',()=>{$('#progress').style.width=scrollY/Math.max(1,root.scrollHeight-innerHeight)*100+'%'},{passive:true});
if('IntersectionObserver'in window){
 const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{rootMargin:'0px 0px -30px'});
 $$('.reveal').forEach(e=>io.observe(e));
}else $$('.reveal').forEach(e=>e.classList.add('in'));
const s=$('#search');
if(s)s.oninput=()=>{const v=s.value.trim().toLowerCase();let n=0;$$('.card').forEach(c=>{const ok=c.dataset.s.toLowerCase().includes(v);c.hidden=!ok;if(ok){n++;c.classList.add('in')}});$('#none').hidden=n>0};
const toc=$('#toc');
if(toc){
 if(innerWidth>900)toc.open=true;
 $$('a',toc).forEach(a=>a.onclick=()=>{if(innerWidth<=900)toc.open=false});
 addEventListener('scroll',()=>{let cur;$$('.lesson').forEach(l=>{if(l.getBoundingClientRect().top<160)cur=l.id});$$('a',toc).forEach(a=>a.classList.toggle('on',a.hash==='#'+cur))},{passive:true});
}
$$('.copy').forEach(b=>b.onclick=()=>{const t=$('code',b.closest('.code')).textContent;if(navigator.clipboard)navigator.clipboard.writeText(t).then(()=>{b.textContent='Copied ✔';setTimeout(()=>b.textContent='Copy',1500)})});
// تجارب تفاعلية
let seed=3;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;
const gauss=()=>Math.sqrt(-2*Math.log(rnd()))*Math.cos(6.283*rnd());
const cir=(x,y,c,r=5)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
$$('[data-demo]').forEach(d=>{
 const k=d.dataset.demo,inp=$('input',d),out=$('.out',d),sv=$('svg',d);let run;
 if(k==='mean')run=()=>{const a=[5,6,7,8,+inp.value],m=a.reduce((x,y)=>x+y)/5,md=[...a].sort((x,y)=>x-y)[2];$('.data',d).textContent=a.join(' , ');out.textContent=`المتوسط: ${m.toFixed(1)}  |  الوسيط: ${md}`};
 if(k==='hist'){const data=Array.from({length:300},(_,i)=>i%3?65+gauss()*8:40+gauss()*6);
  run=()=>{const n=+inp.value,h=Array(n).fill(0);data.forEach(v=>h[Math.max(0,Math.min(n-1,Math.floor((v-20)/80*n)))]++);const m=Math.max(...h);out.textContent='عدد الفترات: '+n;sv.innerHTML=h.map((c,i)=>`<rect x="${i*600/n}" y="${180-c/m*170}" width="${600/n-2}" height="${c/m*170}" fill="#0a84ff" rx="3"/>`).join('')}}
 if(k==='corr'){const p=Array.from({length:90},()=>[gauss(),gauss()]);
  run=()=>{const r=inp.value/100;out.textContent='r = '+r.toFixed(2);sv.innerHTML=p.map(([a,b])=>cir(300+a*95,130-(r*a+Math.sqrt(1-r*r)*b)*45,r<0?'#f43f5e':'#0a84ff')).join('')}}
 if(k==='km'){const col=['#0a84ff','#ff9500','#10b981'];let pts,cs,lab,st;
  const init=()=>{seed=11;pts=[];[[130,90],[450,100],[300,230]].forEach(([x,y])=>{for(let i=0;i<25;i++)pts.push([x+gauss()*40,y+gauss()*28])});cs=[[60,250],[120,270],[540,260]];lab=pts.map(()=>-1);st=0;draw('البداية: ثلاثة مراكز ابتدائية')};
  const draw=m=>{out.textContent=m;sv.innerHTML=pts.map((p,i)=>cir(p[0],p[1],col[lab[i]]||'#8a97b8')).join('')+cs.map((c,i)=>`<rect x="${c[0]-9}" y="${c[1]-9}" width="18" height="18" fill="${col[i]}" stroke="#fff" stroke-width="3" transform="rotate(45 ${c[0]} ${c[1]})"/>`).join('')};
  $('.step',d).onclick=()=>{if(st++%2===0){const old=lab.join();lab=pts.map(p=>{const q=cs.map(c=>Math.hypot(p[0]-c[0],p[1]-c[1]));return q.indexOf(Math.min(...q))});draw(old===lab.join()?'استقرت المجموعات ✔':'إلحاق كل نقطة بأقرب مركز')}
   else{cs=cs.map((c,j)=>{const g=pts.filter((_,i)=>lab[i]===j);return g.length?[0,1].map(a=>g.reduce((s,p)=>s+p[a],0)/g.length):c});draw('تحديث المراكز إلى متوسط نقاطها')}};
  $('.reset',d).onclick=init;init()}
 if(run){inp.oninput=run;run()}
});
})();
