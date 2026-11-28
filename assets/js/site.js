// Muhammad Nazim – portfolio interactions
(function(){
const reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- 3D AI brain + moving web background ---------- */
const cv=document.getElementById('bg3d');
if(cv){
  const x=cv.getContext('2d');let W,H,DPR=Math.min(window.devicePixelRatio||1,2);
  const size=()=>{W=innerWidth;H=innerHeight;cv.width=W*DPR;cv.height=H*DPR;x.setTransform(DPR,0,0,DPR,0,0);};
  size();addEventListener('resize',size);
  let s=7;const R=()=>{s=(s*16807)%2147483647;return s/2147483647};
  const P=[];
  for(let i=0;i<460;i++){const side=i%2?1:-1,u=R()*Math.PI*2,v=Math.acos(2*R()-1);
    const fold=1+0.09*Math.sin(7*u+4*v)+0.05*Math.sin(13*v);
    let px=Math.abs(Math.sin(v)*Math.cos(u))*0.62*fold,py=Math.cos(v)*0.72*fold,pz=Math.sin(v)*Math.sin(u)*1.08*fold;
    if(py>0.45)py=0.45+(py-0.45)*0.5; px=px*side+side*0.11; P.push([px,py,pz]);}
  const E=[];for(let i=0;i<P.length;i++)for(let j=i+1;j<P.length;j++){const d=Math.hypot(P[i][0]-P[j][0],P[i][1]-P[j][1],P[i][2]-P[j][2]);if(d<0.24&&Math.sign(P[i][0])==Math.sign(P[j][0]))E.push([i,j]);}
  let mx=0,my=0;addEventListener('mousemove',e=>{mx=e.clientX/W-.5;my=e.clientY/H-.5;});
  const isHome=document.body.classList.contains('home');
  function frame(ts){
    const t=ts/1000; x.clearRect(0,0,W,H);
    const mob=W<900;const scrollFade=(isHome?Math.max(.25,1-scrollY/(H*1.2)):.35)*(mob?.35:1);
    const CX=mob?W*0.55:W*0.72, CY=mob?H*0.8:H*0.45, SC=Math.min(W,H)*(W>900?0.27:0.3);
    // spider-web wires
    const SP=18,RG=11,RMAX=Math.max(W,H)*0.75;
    const wp=(k,r)=>{const b=k/SP*Math.PI*2+0.06*Math.sin(t*.5);const rr=r+6*Math.sin(r/55-t*1.2)+4*Math.sin(k*1.7+t*.6);return [CX+Math.cos(b)*rr*1.25,CY+Math.sin(b)*rr*0.8];};
    x.lineWidth=1;
    for(let k=0;k<SP;k++){x.strokeStyle=`rgba(122,168,255,${.16*scrollFade})`;x.beginPath();for(let r=0;r<=RMAX;r+=40){const p=wp(k,r);r?x.lineTo(p[0],p[1]):x.moveTo(p[0],p[1]);}x.stroke();}
    for(let g=1;g<=RG;g++){const r=Math.pow(g/RG,1.35)*RMAX;x.strokeStyle=`rgba(95,211,198,${(0.2-0.012*g)*scrollFade})`;x.beginPath();
      for(let k=0;k<=SP;k++){const p=wp(k%SP,r);if(!k){x.moveTo(p[0],p[1]);continue;}const m=wp((k-.5)%SP,r*.9);x.quadraticCurveTo(m[0],m[1],p[0],p[1]);}x.stroke();}
    for(let k=0;k<SP;k++){const ph=(t*.35+k*.29)%1;const p=wp(k,ph*RMAX);x.fillStyle=`rgba(242,184,75,${.8*(1-ph)*scrollFade})`;x.beginPath();x.arc(p[0],p[1],2,0,7);x.fill();}
    // rotating brain
    const a=0.5+0.5*Math.sin(t*.35)+mx*.6, tilt=-0.28+my*.3;
    const Q=P.map(p=>{const ca=Math.cos(a),sa=Math.sin(a);let X=p[0]*ca+p[2]*sa,Z=-p[0]*sa+p[2]*ca,Y=p[1];
      const ct=Math.cos(tilt),st=Math.sin(tilt);const Y2=Y*ct-Z*st,Z2=Y*st+Z*ct;const f=3.2/(3.2+Z2);return [CX+X*SC*f,CY+Y2*SC*f,Z2,f];});
    for(const [i,j] of E){const p=Q[i],q=Q[j];const al=(0.1+0.32*(1-((p[2]+q[2])/2+1.3)/2.6))*scrollFade;x.strokeStyle=`rgba(110,190,255,${al})`;x.beginPath();x.moveTo(p[0],p[1]);x.lineTo(q[0],q[1]);x.stroke();}
    for(let k=0;k<50;k++){const e=E[(k*37)%E.length];const ph=(t*.9+k*.137)%1;const p=Q[e[0]],q=Q[e[1]];x.fillStyle=`rgba(242,184,75,${.9*scrollFade})`;x.beginPath();x.arc(p[0]+(q[0]-p[0])*ph,p[1]+(q[1]-p[1])*ph,1.7,0,7);x.fill();}
    for(const q of Q){const d=1-(q[2]+1.3)/2.6;x.fillStyle=`rgba(${95+80*d|0},211,${198+57*d|0},${(.3+.6*d)*scrollFade})`;x.beginPath();x.arc(q[0],q[1],1.1+2*d*q[3],0,7);x.fill();}
    // orbiting agents
    [['AI Agent',1.3,1,.3,-.62],['RAG',1.45,-1,2.4,.05],['Copilot',1.35,1,4.4,.55]].forEach(([n,r,sp,o,y])=>{
      const an=o+t*.5*sp;const X=Math.cos(an)*r,Z=Math.sin(an)*r;const f=3.2/(3.2+Z*Math.cos(tilt));const px=CX+X*SC*f,py=CY+(y)*SC*f;
      x.strokeStyle=`rgba(242,184,75,${.9*scrollFade})`;x.fillStyle='#0b1f3a';x.lineWidth=2;x.beginPath();x.arc(px,py,6*f,0,7);x.fill();x.stroke();x.lineWidth=1;
      x.fillStyle=`rgba(246,210,143,${scrollFade})`;x.font='600 12px Inter,Arial';x.fillText(n,px+10,py+4);});
    if(!reduce)requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
}

/* ---------- nav ---------- */
const bg=document.querySelector('.burger'),lk=document.querySelector('.links');if(bg){bg.addEventListener('click',e=>{e.stopPropagation();lk.classList.toggle('open');});lk.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>lk.classList.remove('open')));document.addEventListener('click',e=>{if(!lk.contains(e.target))lk.classList.remove('open');});}

/* ---------- ripple + press feel on all buttons ---------- */
document.addEventListener('pointerdown',e=>{const b=e.target.closest('.btn,.fbtn,.sugg button');if(!b)return;
  const r=b.getBoundingClientRect(),d=Math.max(r.width,r.height),sp=document.createElement('span');sp.className='ripple';
  sp.style.cssText=`width:${d}px;height:${d}px;left:${e.clientX-r.left-d/2}px;top:${e.clientY-r.top-d/2}px`;b.appendChild(sp);setTimeout(()=>sp.remove(),650);
  if(navigator.vibrate)navigator.vibrate(8);});

/* ---------- 3D tilt cards ---------- */
document.querySelectorAll('.card').forEach(c=>{if(!c.querySelector('.glow')){const g=document.createElement('div');g.className='glow';c.prepend(g);}
  c.addEventListener('mousemove',e=>{const r=c.getBoundingClientRect(),px=(e.clientX-r.left)/r.width,py=(e.clientY-r.top)/r.height;
    c.style.transform=`perspective(900px) rotateX(${(.5-py)*8}deg) rotateY(${(px-.5)*10}deg) translateY(-4px)`;c.style.setProperty('--mx',px*100+'%');c.style.setProperty('--my',py*100+'%');});
  c.addEventListener('mouseleave',()=>c.style.transform='');});

/* ---------- reveal, counters, skill bars ---------- */
const io=new IntersectionObserver(es=>es.forEach(en=>{if(!en.isIntersecting)return;const el=en.target;el.classList.add('in');
  el.querySelectorAll('[data-count]').forEach(n=>{const end=+n.dataset.count,suf=n.dataset.suffix||'';let st=null;const step=ts=>{st=st||ts;const p=Math.min(1,(ts-st)/1400);n.textContent=Math.round(end*(1-Math.pow(1-p,3)))+suf;if(p<1)requestAnimationFrame(step);};requestAnimationFrame(step);});
  el.querySelectorAll('.bar i').forEach(b=>b.style.width=b.dataset.w);io.unobserve(el);}),{threshold:.15});
document.querySelectorAll('.rv').forEach(el=>io.observe(el));

/* ---------- typed roles ---------- */
const ty=document.querySelector('[data-typed]');
if(ty){const words=JSON.parse(ty.dataset.typed);let wi=0,ci=0,del=false;const b=ty.querySelector('b');
  (function tick(){const w=words[wi];b.textContent=w.slice(0,ci);if(!del&&ci<w.length)ci++;else if(del&&ci>0)ci--;else if(!del){del=true;return setTimeout(tick,1600);}else{del=false;wi=(wi+1)%words.length;}
    setTimeout(tick,del?35:70);})();}

/* ---------- project filters ---------- */
document.querySelectorAll('.fbtn').forEach(btn=>btn.addEventListener('click',()=>{document.querySelectorAll('.fbtn').forEach(b=>b.classList.remove('active'));btn.classList.add('active');
  const f=btn.dataset.filter;document.querySelectorAll('[data-filters]').forEach(c=>{c.style.display=(f==='all'||c.dataset.filters.split(',').includes(f))?'':'none';});}));

/* ---------- "Ask about my work" quick answers ---------- */
const log=document.getElementById('chatlog');
if(log){
  const KB=[
    [/fabric|onelake|lakehouse/,'I design enterprise platforms on Microsoft Fabric: OneLake lakehouses, medallion (Bronze/Silver/Gold) architecture, Eventhouse/KQL for real-time data, Fabric pipelines and CI/CD across Dev, Test and Prod. I hold the DP-600 Fabric Analytics Engineer certification.'],
    [/coca|coke|freestyle|migrat|aws/,'For Coca-Cola North America (Freestyle) I worked on migrating the data platform and Alteryx workflows from AWS to Microsoft Fabric, together with Cognizant, on a metadata-driven ControlDB framework. I also built the real-time IoT platform processing 5.28M files a day from 55,000 dispensers.'],
    [/mowasalat|karwa|transport|qatar|current/,'At Mowasalat (Karwa), Qatar\'s national transport company, I work as Data Architect & Governance Specialist: auditing and redesigning the Fabric platform (11 workspaces across 4 tiers), medallion governance, CI/CD, workspace security and Microsoft Purview governance.'],
    [/govern|purview|quality|lineage|catalog/,'Data governance with Microsoft Purview: cataloguing, automated lineage, PII/PCI classification, data quality standards and RBAC/ABAC security, including AML/KYC compliance reporting for a US banking client.'],
    [/\bai\b|openai|rag|agent|llm|copilot|genai/,'I build AI-ready data foundations: RAG pipelines on Azure OpenAI, agentic AI workflows over Fabric data products, and Copilot / data agents that answer questions from governed Power BI semantic models.'],
    [/experience|year|career|background/,'9+ years in data engineering and architecture, from Oracle data warehousing to leading a team of 25+ data engineers on Fabric, Azure, Databricks, Snowflake, AWS and GCP projects.'],
    [/cert|dp-|microsoft certified/,'Microsoft Certified: Fabric Analytics Engineer (DP-600), Azure Data Engineer (DP-203) and Azure Data Fundamentals (DP-900).'],
    [/contact|hire|email|available|relocat/,'I am based in Doha, Qatar and open to Data Architect, Data & AI Architect and Data Governance roles in the GCC and internationally. Email: nazimch77@gmail.com.'],
    [/starlink|supply|logistic/,'For Starlinks (KSA) I led onsite discovery and delivered a supply chain data platform with 6 data products: 85% faster billing and 30% lower inventory.'],
    [/databricks|snowflake|spark/,'I use Databricks (Delta Lake, PySpark) and Snowflake alongside Fabric; for example the TeamSignal fintech analytics platform on Databricks and Snowflake, and PayActiv\'s Snowflake data warehouse.'],
  ];
  const add=(t,who)=>{const m=document.createElement('div');m.className='msg '+who;m.textContent=t;log.appendChild(m);log.scrollTop=log.scrollHeight;};
  const answer=q=>{const l=q.toLowerCase();const hit=KB.find(([r])=>r.test(l));
    setTimeout(()=>add(hit?hit[1]:'Good question. Try asking about Microsoft Fabric, Coca-Cola, Mowasalat, AI/RAG, governance, certifications or how to contact me.','bot'),450);};
  add('Hi, I\'m Nazim\'s portfolio assistant. Ask me about his projects, Microsoft Fabric, AI or data governance.','bot');
  document.getElementById('chatform').addEventListener('submit',e=>{e.preventDefault();const i=document.getElementById('chatin');if(!i.value.trim())return;add(i.value,'me');answer(i.value);i.value='';});
  document.querySelectorAll('.sugg button').forEach(b=>b.addEventListener('click',()=>{add(b.textContent,'me');answer(b.textContent);}));
}
})();
