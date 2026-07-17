import * as THREE from 'three';
import Bentzen from './firebase-config.js';

/* ══════════════════════════════════════════════════════════════════
   BENTZEN — Premium Enterprise Website
   Preserves original animation architecture (Three.js scene, camera
   path, custom cursor, temperature gradient, particles, glass shader,
   burst effect, scroll‑aware color grading) and layers on top of it a
   full multi‑page content system, chatbot, ad manager, admin panel
   with live sync via localStorage.
   ══════════════════════════════════════════════════════════════════ */

/* ═══════════ 1. DATA STORE (with live‑sync via localStorage) ═════ */
const LS_KEY = 'bentzen_cms_v1';
const DEFAULTS = {
  meta:{
    title:'Bentzen — Build • Design • Elevate',
    description:'Bentzen — Premium app, web, software development & performance marketing agency based in Ahmedabad, India.',
    keywords:'Bentzen, app development, website development, custom software, Facebook ads, Google ads, Instagram ads, WhatsApp automation, UGC ads'
  },
  hero:{
    label:'Bentzen — Est. 2020',
    title:'We <em>build, design</em> and elevate ambitious digital brands',
    sub:'A full‑stack creative technology studio crafting apps, websites, custom software and data‑driven ad campaigns for founders, enterprises and challenger brands worldwide.',
    stats:[
      {n:150,l:'Projects Delivered'},
      {n:98,l:'Client Retention %'},
      {n:12,l:'Industries Served'},
      {n:24,l:'Hour Response'}
    ],
    slides:[
      'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1920&q=80',
      'https://images.unsplash.com/photo-1531403009284-440f080d1e12?w=1920&q=80',
      'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1920&q=80',
      'https://images.unsplash.com/photo-1553877522-43269d4ea984?w=1920&q=80',
      'https://images.unsplash.com/photo-1533750349088-cd871a92f312?w=1920&q=80',
      'https://images.unsplash.com/photo-1522542550221-31fd19575a2d?w=1920&q=80',
      'https://images.unsplash.com/photo-1559526324-4b87b5e36e44?w=1920&q=80',
      'https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=1920&q=80'
    ]
  },
  about:{
    text:`Bentzen is a creative technology studio headquartered in Ahmedabad, Gujarat. We partner with founders, enterprises and challenger brands to build the digital products, websites and marketing systems that move real business metrics — installs, signups, revenue.

Our team blends senior engineers, product designers and performance‑marketing strategists into a single unit. That means fewer handoffs, faster iteration, and end‑to‑end accountability from first sketch to launch and beyond.

We believe premium execution should feel obvious. Interfaces that respond. Code that scales. Campaigns that convert. That is the Bentzen standard.`
  },
  services:[
    {icon:'fa-mobile-screen-button',title:'App Development',desc:'Native iOS & Android and cross‑platform mobile apps engineered for scale and store approval.',img:'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=800&q=80',long:`We build production‑grade native iOS (Swift) & Android (Kotlin) apps and cross‑platform experiences in Flutter and React Native. From consumer social apps to fintech, on‑demand delivery and enterprise SaaS — Bentzen handles product strategy, UX, engineering, App Store submission and post‑launch analytics.`,features:['Native iOS & Android','Flutter / React Native','App Store & Play submission','Push, analytics & crash reporting','Offline‑first architecture','API & backend integration']},
    {icon:'fa-code',title:'Website Development',desc:'Blazing‑fast, SEO‑ready websites and web apps — from marketing sites to headless commerce.',img:'https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=800&q=80',long:`From high‑converting marketing sites to complex web apps and headless e‑commerce. We ship on Next.js, React, Astro or WordPress — whichever suits the brief. Every site is responsive, accessible, Core Web Vitals green, and optimised for SEO from day one.`,features:['Next.js, React, Astro, WordPress','Core Web Vitals green','Full SEO on‑page','Responsive & accessible','CMS integration','Analytics & tracking']},
    {icon:'fa-laptop-code',title:'Custom Software Development',desc:'Bespoke internal tools, dashboards, ERPs and SaaS platforms tailored to your workflow.',img:'https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&q=80',long:`Internal tools, admin dashboards, ERPs, CRMs and full SaaS platforms — architected to your workflow, not off‑the‑shelf. We use TypeScript, Node.js, Python, PostgreSQL, and cloud‑native infrastructure on AWS, GCP or Azure.`,features:['TypeScript / Node / Python','PostgreSQL, MongoDB, Redis','AWS, GCP, Azure','Role‑based auth & audit logs','Automated CI/CD','SLA & maintenance']},
    {icon:'fa-facebook',title:'Facebook Ads',desc:'Data‑driven Meta ad campaigns that lower CAC and scale winning creative predictably.',img:'https://images.unsplash.com/photo-1611926653458-09294b3142bf?w=800&q=80',long:`Full‑funnel Meta / Facebook ad strategy — from pixel setup and Conversion API to creative testing, audience segmentation, and scaling frameworks. We report every rupee spent and the metric it moved.`,features:['Meta Pixel + CAPI setup','Creative testing frameworks','Lookalike & interest targeting','Retargeting & DPA','Weekly reporting','Scaling playbooks']},
    {icon:'fa-google',title:'Google Ads',desc:'Search, Performance Max, YouTube and Shopping campaigns tuned for profitable ROAS.',img:'https://images.unsplash.com/photo-1573167507387-6b4b98cb7c13?w=800&q=80',long:`Search, Performance Max, YouTube and Shopping — we build Google Ads accounts that scale profitably. Keyword architecture, negative lists, offline conversion imports, and bidding strategies calibrated to your margins.`,features:['Search & PMax','YouTube video ads','Google Shopping','Offline conversions','Keyword & bidding audits','GA4 + Looker reporting']},
    {icon:'fa-instagram',title:'Instagram Ads',desc:'Scroll‑stopping Reel & Story ads that build brand and drive purchases in one pass.',img:'https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?w=800&q=80',long:`Instagram‑first ad strategy focused on Reels, Stories and Explore. We produce native‑feel creative, run rapid A/B tests, and build creator‑style ad libraries that scale without fatigue.`,features:['Reels & Stories creative','Creator‑style native ads','Influencer whitelisting','Shopping tags','A/B test frameworks','Full attribution reporting']},
    {icon:'fa-whatsapp',title:'WhatsApp Automation',desc:'WhatsApp Business API flows, chatbots and CRM sync for 24/7 lead & support automation.',img:'https://images.unsplash.com/photo-1611746872915-64382b5c76da?w=800&q=80',long:`Verified WhatsApp Business API setup, chatbot flows, broadcast campaigns and CRM sync. Handle leads, orders, appointments and support 24/7 — with human handoff when needed.`,features:['WhatsApp Business API','Chatbot flow builder','CRM & Zapier sync','Broadcast campaigns','Order & appointment bots','Green tick verification']},
    {icon:'fa-video',title:'UGC Ads',desc:'Authentic user‑generated‑style video ads that outperform polished creative on paid social.',img:'https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?w=800&q=80',long:`User‑generated‑style video ads produced with vetted creators. Native, authentic, and consistently outperform polished agency creative on TikTok, Reels and Shorts. Scripts, casting, editing and rights included.`,features:['Vetted creator roster','Script & hook writing','Native editing (TikTok/Reels)','Whitelisting rights','Rapid iteration','Performance guarantee']}
  ],
  portfolio:[
    {title:'Case Study — Product Launch',tag:'App · Marketing',img:'https://images.unsplash.com/photo-1551434678-e076c223a692?w=800&q=80',pdf:'https://pdflink.to/5c486145/'},
    {title:'Case Study — Web Platform',tag:'Website · UX',img:'https://images.unsplash.com/photo-1499750310107-5fef28a66643?w=800&q=80',pdf:'https://pdflink.to/b35e1a88/'},
    {title:'Case Study — Ad Campaign',tag:'Meta · Google',img:'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80',pdf:'https://pdflink.to/9d753cf7/'},
    {title:'Case Study — Custom Software',tag:'SaaS · Dashboard',img:'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=800&q=80',pdf:'https://pdflink.to/049c57fb/'}
  ],
  reviews:[
    {name:'Technozone Computer Class',role:'Education · Ahmedabad',stars:5,body:'Bentzen rebuilt our institute website and ran our lead campaigns. Enrollment inquiries tripled within the first quarter. Highly professional team.'},
    {name:'Adinath Equipments Pvt. Ltd.',role:'Manufacturing · B2B',stars:4,body:'A serious, detail‑oriented studio. They delivered our corporate site, product catalogue and Google Ads setup on schedule and on budget.'},
    {name:'Divya Estate Management',role:'Real Estate',stars:5,body:'Our new brand system, website and WhatsApp automation from Bentzen changed how we handle inquiries. Response time is now under a minute.'},
    {name:'Industrial Thermal Engineers',role:'Industrial · Engineering',stars:4,body:'Bentzen understands manufacturing clients. Our lead generation funnel through Google Ads and landing pages has been consistent for months.'}
  ],
  blog:[
    {title:'Why premium execution is the last real moat',tag:'Craft · 6 min',img:'https://images.unsplash.com/photo-1499750310107-5fef28a66643?w=800&q=80',body:`<p>In a market where every founder has access to the same frameworks, the same tooling, and the same playbooks, the last real moat left is <em>execution quality</em>. Premium execution is not a garnish on top of a product — it is the product.</p><h3>Craft compounds</h3><p>A single well‑designed onboarding screen earns you a percentage point of retention. That percentage point, compounded over months of user cohorts, becomes the difference between a viable business and a beloved one. At Bentzen we obsess over these details because we've seen the math play out — many times.</p><h3>Speed is a feature</h3><p>Users don't complain about a slow interface — they simply leave. Every 100ms of latency shaved off first paint improves conversion measurably. Our engineering team treats performance as a first‑class product requirement, not an afterthought.</p><h3>Motion earns attention</h3><p>Movement, when purposeful, is the fastest way to guide a user through an interface. Micro‑interactions that respond to intent make products feel alive. When motion is used to communicate, not decorate, it becomes indistinguishable from good UX.</p><h3>The Bentzen standard</h3><p>Every project we ship has to pass three tests: does it feel premium in the hand, does it move the metric it was hired to move, and would we be proud to put it in our portfolio? If the answer to any of these is no, we keep working.</p>`}
  ],
  faq:[
    {q:'What services does Bentzen offer?',a:'App Development, Website Development, Custom Software, Facebook Ads, Google Ads, Instagram Ads, WhatsApp Automation and UGC Ads — all delivered under one roof by a senior in‑house team.'},
    {q:'Where is Bentzen located and do you work remotely?',a:'Our studio is in Ahmedabad, Gujarat, India. We work with clients across India, the Middle East, Europe and North America — fully remote engagements are standard.'},
    {q:'How long does a typical project take?',a:'A marketing site usually ships in 2–4 weeks. A production mobile app or SaaS platform is typically 8–16 weeks depending on scope. Ad campaigns can go live within 5–7 days of onboarding.'},
    {q:'What is the pricing model?',a:'Fixed‑scope quotes for websites and apps, monthly retainers for ad management and ongoing support. You always get a detailed proposal with milestones and no hidden line items.'},
    {q:'Who owns the code, designs and ad accounts?',a:'You do. 100%. Bentzen never holds your code, design files or ad accounts hostage. Everything is transferred to your ownership at the end of the engagement.'},
    {q:'Do you sign NDAs?',a:'Yes — a mutual NDA is signed before any project discussion involving confidential information.'},
    {q:'Do you offer post‑launch support?',a:'Yes. Every project ships with a warranty period and optional monthly retainers for updates, hosting, security and campaign management.'},
    {q:'Can you take over an existing project?',a:'Absolutely. We routinely inherit codebases, ad accounts and design systems. A quick audit is offered free of charge to scope the takeover.'},
    {q:'How do we start?',a:'Send an inquiry through the contact form or WhatsApp us at +91 99980 26204. We respond within 24 hours with a discovery call slot.'},
    {q:'Do you offer refunds?',a:'Our engagements are milestone‑based. Un‑started milestones are always refundable. Details are in each project agreement.'}
  ],
  privacy:`<h3>1. Introduction</h3><p>Bentzen ("we", "our", "us") respects the privacy of every visitor and client. This Privacy Policy explains what information we collect, how we use it, and the choices you have regarding your data.</p><h3>2. Information we collect</h3><ul><li>Contact information you submit through inquiry forms (name, email, phone, message).</li><li>Anonymous usage analytics (pages visited, device, browser, country, session length).</li><li>Cookies used strictly to maintain session state and remember preferences.</li></ul><h3>3. How we use information</h3><ul><li>To respond to inquiries and deliver requested services.</li><li>To improve the website experience and diagnose technical issues.</li><li>To send occasional service updates — never spam, always unsubscribable.</li></ul><h3>4. Sharing</h3><p>We never sell your data. We share it only with trusted infrastructure providers (email, analytics, hosting) strictly to operate the service, under confidentiality agreements.</p><h3>5. Security</h3><p>Reasonable technical and organisational measures are in place to protect your data — encryption in transit, restricted internal access, and periodic reviews.</p><h3>6. Your rights</h3><p>You may request access, correction or deletion of your personal data at any time by emailing <strong>Buildwithbentzen1@gmail.com</strong>.</p><h3>7. Cookies</h3><p>The site uses cookies for essential functionality. You can disable cookies in your browser without breaking core features.</p><h3>8. Updates</h3><p>This policy may be updated periodically. The current version is always available on this page.</p><h3>9. Contact</h3><p>Questions about privacy? Email <strong>Buildwithbentzen1@gmail.com</strong> or call <strong>+91 99980 26204</strong>.</p>`,
  terms:`<h3>1. Agreement</h3><p>By accessing this website or engaging Bentzen for services, you agree to these Terms & Conditions in full.</p><h3>2. Services</h3><p>Bentzen provides app development, website development, custom software, and digital marketing services. Scope, timeline and price for each engagement are documented in a separate written proposal.</p><h3>3. Intellectual property</h3><p>All content on this website — text, graphics, logos, code — is owned by Bentzen or its licensors. Client deliverables become the property of the client upon full payment.</p><h3>4. Payments</h3><p>Payments are milestone‑based. Invoices are due within 7 days. Overdue invoices may pause work on the engagement.</p><h3>5. Confidentiality</h3><p>Both parties agree to keep confidential information exchanged during an engagement strictly private. NDAs are signed on request.</p><h3>6. Warranty & support</h3><p>Every project ships with a 30‑day warranty covering defects. Ongoing support is available via retainer.</p><h3>7. Limitation of liability</h3><p>Bentzen's total liability for any claim relating to a project is limited to the fees paid for that project.</p><h3>8. Cancellation</h3><p>Either party may terminate an engagement with written notice. Fees for completed milestones are non‑refundable; un‑started milestones are refundable in full.</p><h3>9. Governing law</h3><p>These terms are governed by the laws of India, with jurisdiction in the courts of Ahmedabad, Gujarat.</p><h3>10. Contact</h3><p>For questions about these terms, email <strong>Buildwithbentzen1@gmail.com</strong>.</p>`,
  contact:{
    email:'Buildwithbentzen1@gmail.com',
    p1:'+91 99980 26204',
    p2:'+91 97253 14629',
    addr:'Ahmedabad, Gujarat, India',
    fb:'https://www.facebook.com/share/183HH4hJPS/',
    ig:'https://www.instagram.com/buildwithbentzen',
    x:'https://x.com/withbentzen',
    wa:'https://wa.me/919998026204'
  },
  chatbot:{
    greetings:['Hi! I\'m Bentzen\'s assistant 👋','How can I help you today? Ask me about our services, pricing or timeline — or just say hi.'],
    replies:{
      'app':'We build native iOS/Android and Flutter apps. Typical timeline is 8–16 weeks. Want to share your idea? Drop your email and I\'ll have our team reach out.',
      'website':'Websites usually ship in 2–4 weeks. We build on Next.js, Astro or WordPress depending on your needs. What kind of site do you need?',
      'software':'Our custom software team builds SaaS platforms, dashboards and internal tools. Would you like to book a discovery call?',
      'ads':'We run Facebook, Google, Instagram and UGC ad campaigns. Most clients see improved ROAS within the first 4 weeks. Which platform are you focusing on?',
      'facebook':'Meta Ads are one of our specialities — pixel setup, CAPI, creative testing and scaling. Want a free audit of your current account?',
      'google':'Google Ads — Search, PMax, YouTube and Shopping. We\'d be glad to run a free 30‑minute audit of your account. Share your email?',
      'instagram':'Instagram Ads with Reels‑first creative. Are you looking for lead‑gen, brand or e‑commerce campaigns?',
      'whatsapp':'We set up WhatsApp Business API, chatbots and CRM sync. Great for high‑volume lead handling. What\'s your use case?',
      'ugc':'UGC Ads with vetted creators — great for TikTok, Reels and Shorts. Typical package includes 6–12 creator videos. Interested?',
      'price':'Pricing depends on scope. Websites start around ₹40k, apps from ₹1.5L, ad management from ₹25k/month. Want a custom quote?',
      'cost':'Pricing depends on scope. Websites start around ₹40k, apps from ₹1.5L, ad management from ₹25k/month. Want a custom quote?',
      'contact':'You can reach us at Buildwithbentzen1@gmail.com or WhatsApp +91 99980 26204. Or share your email here and I\'ll pass your details to the team.',
      'email':'Email us at Buildwithbentzen1@gmail.com — usual reply time is under 24 hours.',
      'phone':'You can call +91 99980 26204 or +91 97253 14629. WhatsApp works too.',
      'location':'Our studio is in Ahmedabad, Gujarat. We work with clients globally though — most engagements are remote.',
      'time':'Websites: 2–4 weeks. Apps / custom software: 8–16 weeks. Ad campaigns: live within 5–7 days.',
      'hi':'Hi there! 👋 What are you working on?',
      'hello':'Hello! What can I help you with today?',
      'thanks':'You\'re welcome! Anything else I can help with?'
    }
  },
  nav:[
    {label:'Services',href:'#services'},
    {label:'About',href:'#about'},
    {label:'Portfolio',href:'#portfolio'},
    {label:'Blog',href:'#blog'},
    {label:'FAQ',href:'#faq'},
    {label:'Contact',href:'#contact'}
  ],
  footer:{
    about:'A creative technology studio in Ahmedabad, India. We build apps, websites, custom software and run performance ad campaigns for ambitious brands.',
    copyright:'© 2026 Bentzen. All Rights Reserved.'
  },
  ads:{enabled:false,type:'image',url:'',delay:30,duration:8,closable:true},
  analytics:{visits:0,sessions:0,formSubmissions:0,chatInteractions:0,downloads:0,pages:{},services:{},devices:{},browsers:{},countries:{},lastReset:Date.now()},

  /* Admin-controlled Design tokens. Every value is applied to the DOM by
     applyDesign(); changing any of them in the admin panel updates the
     LIVE site instantly on every connected device. */
  design:{
    colors:{
      bg:'#0a0a0a', bg2:'#111014', fg:'#f0ece4', muted:'#8a8078',
      accent:'#c8956c', accent2:'#e0b088', accentDeep:'#8b5e3c',
      border:'rgba(200,149,108,0.18)', borderStrong:'rgba(200,149,108,0.42)',
      success:'#8fd4a5', danger:'#d45c8f', warn:'#e8a54c'
    },
    fonts:{
      body:"'DM Sans', sans-serif",
      heading:"'Cormorant Garamond', serif",
      mono:"'JetBrains Mono', monospace"
    },
    motion:{
      globalSpeed:1,      /* 1 = normal, 0.5 = 2x faster, 2 = half speed */
      heroSliderSec:3,    /* hero background auto-rotate interval */
      revMarqueeSec:42    /* reviews marquee full-cycle duration    */
    }
  },

  /* Global service-card logo image URL. When set (and enabled), replaces
     the Font Awesome icon on every service card with this image. */
  serviceLogo:{ enabled:false, url:'' },

  /* Enable / disable individual site features. Applied by applyFeatures(). */
  features:{
    customCursor:true,
    vfx3D:true,
    animations:true,
    transitions:true,
    particles:true,
    heroSlider:true,
    loader:true,
    chatbot:true,
    grain:true,
    glowSpots:true
  }
};

/* Deep merge so newly-added nested defaults (design.colors, features…)
   appear in a legacy store without wiping the user's own edits. */
function deepMerge(base, over){
  if(over === undefined || over === null) return base;
  if(typeof base !== 'object' || Array.isArray(base) || base === null) return over;
  const out = Array.isArray(base) ? base.slice() : {...base};
  for(const k of Object.keys(over)){
    if(over[k] && typeof over[k] === 'object' && !Array.isArray(over[k])
        && base[k] && typeof base[k] === 'object' && !Array.isArray(base[k])){
      out[k] = deepMerge(base[k], over[k]);
    } else {
      out[k] = over[k];
    }
  }
  return out;
}

function loadStore(){
  try{
    const raw = localStorage.getItem(LS_KEY);
    if(!raw) return structuredClone(DEFAULTS);
    const parsed = JSON.parse(raw);
    return deepMerge(structuredClone(DEFAULTS), parsed);
  }catch(e){return structuredClone(DEFAULTS)}
}

/* saveStore writes to localStorage (offline cache) AND to Firebase
   Realtime Database (live cross-device sync). */
let _remoteEcho = false;
let _syncPillTmr = null;
function flashSyncPill(msg, err){
  const el = document.getElementById('syncPill');
  if(!el) return;
  const txt = el.querySelector('#syncTxt');
  if(txt) txt.textContent = msg || (err ? 'Sync error' : 'Live · Synced');
  el.classList.toggle('err', !!err);
  el.classList.add('show');
  clearTimeout(_syncPillTmr);
  _syncPillTmr = setTimeout(()=>el.classList.remove('show'), 1800);
}

function saveStore(opts){
  const silent = opts && opts.silent;
  try{ localStorage.setItem(LS_KEY, JSON.stringify(store)); }catch(e){}
  if(_remoteEcho) return;
  if(Bentzen.isConnected()){
    Bentzen.write(store).then(ok => {
      if(!silent) flashSyncPill(ok ? 'Live · Synced' : 'Local only', !ok);
    });
  } else if(!silent){
    flashSyncPill('Local only', true);
  }
}
let store = loadStore();

/* Cross-tab live sync (same browser). */
window.addEventListener('storage', e => {
  if(e.key === LS_KEY){
    store = loadStore();
    renderAllContent();
    applyDesign();
    applyFeatures();
  }
});

/* Firebase live sync across every visitor on every device. */
function subscribeFirebase(){
  if(!Bentzen.isConnected()) return;
  Bentzen.subscribe(remote => {
    if(!remote) return;
    _remoteEcho = true;
    store = deepMerge(structuredClone(DEFAULTS), remote);
    try{ localStorage.setItem(LS_KEY, JSON.stringify(store)); }catch(e){}
    renderAllContent();
    applyDesign();
    applyFeatures();
    const panel = document.getElementById('adminPanel');
    if(panel && panel.classList.contains('show')){
      const active = document.querySelector('.admin-side a.active');
      if(active && typeof renderAdminPanel === 'function') renderAdminPanel(active.dataset.ap);
    }
    flashSyncPill('Updated live');
    _remoteEcho = false;
  });
}

/* ═══════════ 2. ORIGINAL GLOBALS (kept exactly) ══════════════════ */
let scene, camera, renderer, clock;
let glassObjs = [], wireObjs = [], particles;
let scrollProg = 0, targetScroll = 0;
let mx = 0, my = 0, smx = 0, smy = 0;
let idle = false, idleTmr = null;
let curSec = 0, eggDone = false, loaded = false;

/* Section metadata (Bentzen sections) */
const tCols = ['#c8956c','#e0b088','#5c8fd4','#d45c8f','#8fd4a5','#e8a54c','#c8956c','#c8956c'].map(c=>new THREE.Color(c));
const tNames = ['Hero','Services','About','Portfolio','Reviews','Blog','FAQ','Contact'];
const tTemps = [3200,2800,6500,4000,5500,4200,3500,3200];
let secs = [], N = 0;
function refreshSections(){ secs = document.querySelectorAll('.sec'); N = secs.length; }

/* ═══════════ 3. CURSOR + TRAIL (from original) ═══════════════════ */
const cur = document.getElementById('cur'), curD = document.getElementById('curDot');
let cx = 0, cy = 0, dx = 0, dy = 0;
document.addEventListener('mousemove', e => {
  cx = e.clientX; cy = e.clientY;
  mx = (e.clientX/innerWidth)*2 - 1;
  my = -(e.clientY/innerHeight)*2 + 1;
  clearTimeout(idleTmr); idle = false;
  idleTmr = setTimeout(()=>{ idle = true }, 2200);
});
const TC = 10, trs = [];
for(let i=0;i<TC;i++){
  const d = document.createElement('div'); d.className='trail';
  document.body.appendChild(d);
  trs.push({el:d,x:0,y:0});
}
function updCur(){
  dx += (cx-dx)*.32; dy += (cy-dy)*.32;
  cur.style.left = dx-11+'px'; cur.style.top = dy-11+'px';
  curD.style.left = cx-2+'px'; curD.style.top = cy-2+'px';
  for(let i=0;i<TC;i++){
    const p = i===0 ? {x:dx,y:dy} : trs[i-1];
    trs[i].x += (p.x-trs[i].x)*(.28-i*.025);
    trs[i].y += (p.y-trs[i].y)*(.28-i*.025);
    trs[i].el.style.left = trs[i].x-1.5+'px';
    trs[i].el.style.top = trs[i].y-1.5+'px';
    trs[i].el.style.opacity = (1-i/TC)*.25;
  }
}
function attachCursorHovers(){
  document.querySelectorAll('a,button,.tag,.svc-card,.port-card,.faq-item,.rev-card,input,select,textarea').forEach(el=>{
    if(el.dataset.chAttached) return;
    el.dataset.chAttached='1';
    el.addEventListener('mouseenter', ()=> cur.classList.add('active'));
    el.addEventListener('mouseleave', ()=> cur.classList.remove('active'));
  });
}

/* ═══════════ 4. LOADER (upgraded with code rain + logo) ══════════ */
const lTitle = document.getElementById('lTitle');
const lLine = document.getElementById('lLine');
const lPct = document.getElementById('lPct');
const loader = document.getElementById('loader');
const lTag = document.getElementById('lTag');
const lBde = document.getElementById('lBde');
const lCode = document.getElementById('lCode');

'BENTZEN'.split('').forEach((c,i)=>{
  const s = document.createElement('span');
  s.textContent = c;
  s.style.animationDelay = (i*.09)+'s';
  lTitle.appendChild(s);
});

/* Animated pseudo‑code rain in loader background */
const codeSnippets = [
  ['<span class="cm">// initializing Bentzen runtime</span>'],
  ['<span class="kw">import</span> { <span class="fn">Studio</span> } <span class="kw">from</span> <span class="st">"@bentzen/core"</span>;'],
  ['<span class="kw">const</span> studio = <span class="kw">new</span> <span class="fn">Studio</span>({ mode: <span class="st">"premium"</span> });'],
  ['<span class="kw">await</span> studio.<span class="fn">load</span>(<span class="st">"assets"</span>);'],
  ['<span class="cm">// compiling shaders</span>'],
  ['<span class="fn">compile</span>(<span class="st">"glass.frag"</span>) → <span class="st">"ok"</span>'],
  ['<span class="fn">compile</span>(<span class="st">"particles.vert"</span>) → <span class="st">"ok"</span>'],
  ['<span class="cm">// building scene graph</span>'],
  ['scene.<span class="fn">add</span>(cameraPath);'],
  ['scene.<span class="fn">add</span>(lightRig);'],
  ['<span class="cm">// warming up shaders</span>'],
  ['renderer.<span class="fn">setPixelRatio</span>(<span class="st">2</span>);'],
  ['<span class="cm">// loading services</span>'],
  ['<span class="fn">registerService</span>(<span class="st">"app-dev"</span>);'],
  ['<span class="fn">registerService</span>(<span class="st">"web-dev"</span>);'],
  ['<span class="fn">registerService</span>(<span class="st">"ads"</span>);'],
  ['<span class="cm">// injecting analytics</span>'],
  ['analytics.<span class="fn">boot</span>();'],
  ['<span class="cm">// finalizing UI</span>'],
  ['ui.<span class="fn">mount</span>(<span class="st">"#root"</span>);'],
  ['<span class="kw">return</span> <span class="fn">launch</span>();']
];
let codeIdx = 0;
function addCodeLine(){
  const line = document.createElement('span');
  line.className='cline';
  line.innerHTML = codeSnippets[codeIdx % codeSnippets.length][0];
  line.style.animationDelay = (Math.random()*.15)+'s';
  lCode.appendChild(line);
  codeIdx++;
  // keep only ~40 lines
  while(lCode.children.length > 40){ lCode.removeChild(lCode.firstChild); }
  lCode.scrollTop = lCode.scrollHeight;
}
const codeInt = setInterval(addCodeLine, 120);

let lp = 0;
const lInt = setInterval(()=>{
  lp += Math.random()*6 + 2.4;
  if(lp >= 100){
    lp = 100;
    clearInterval(lInt);
    setTimeout(()=>{
      lTag.classList.add('show');
      lBde.classList.add('show');
      setTimeout(()=>{
        clearInterval(codeInt);
        loaded = true;
        loader.classList.add('hidden');
        setTimeout(()=>{
          document.getElementById('h0').classList.add('vis');
          animateCounters();
        }, 350);
      }, 1400);
    }, 400);
  }
  lLine.style.width = lp+'%';
  lPct.textContent = String(Math.floor(lp)).padStart(3,'0');
}, 55);

/* ═══════════ 5. CONTENT RENDERING ═══════════════════════════════ */
function el(html){
  const t = document.createElement('template');
  t.innerHTML = html.trim();
  return t.content.firstChild;
}
function esc(s){ return String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])); }

function renderHero(){
  document.getElementById('heroLbl').textContent = store.hero.label;
  document.getElementById('heroTitle').innerHTML = store.hero.title;
  document.getElementById('heroSub').textContent = store.hero.sub;
  // stats
  const hs = document.getElementById('heroStats');
  hs.innerHTML = store.hero.stats.map(s => `<div class="hero-stat"><div class="n" data-count="${s.n}">0</div><div class="l">${esc(s.l)}</div></div>`).join('');
  // slider
  const slider = document.getElementById('heroSlider');
  slider.innerHTML = store.hero.slides.map((u,i)=>`<div class="hero-slide${i===0?' active':''}" style="background-image:url('${u}')"></div>`).join('');
  const nav = document.getElementById('heroSlideNav');
  nav.innerHTML = store.hero.slides.map((_,i)=>`<span class="${i===0?'active':''}" data-i="${i}"></span>`).join('');
  nav.querySelectorAll('span').forEach(s => s.onclick = ()=> setHeroSlide(+s.dataset.i));
  startHeroSlider();
}
let heroSlideIdx = 0, heroSlideTmr = null;
function setHeroSlide(i){
  const slides = document.querySelectorAll('#heroSlider .hero-slide');
  const dots = document.querySelectorAll('#heroSlideNav span');
  if(!slides.length) return;
  slides.forEach((s,j) => s.classList.toggle('active', j===i));
  dots.forEach((d,j) => d.classList.toggle('active', j===i));
  heroSlideIdx = i;
}
function startHeroSlider(){
  if(heroSlideTmr) clearInterval(heroSlideTmr);
  heroSlideTmr = setInterval(()=>{
    const n = store.hero.slides.length;
    setHeroSlide((heroSlideIdx + 1) % n);
  }, 3000);
}

function renderServices(){
  const g = document.getElementById('svcGrid');
  const gl = store.serviceLogo || {enabled:false,url:''};
  // Build the icon HTML for a service: global-logo image (if enabled+set)
  // takes precedence over the per-service Font Awesome icon.
  const iconHTML = s => {
    if(gl.enabled && gl.url && gl.url.trim()){
      return `<div class="svc-icon has-img" title="${esc(s.title)}"><img src="${esc(gl.url)}" alt="logo"><i class="fas ${esc(s.icon)}"></i></div>`;
    }
    return `<div class="svc-icon"><i class="fas ${esc(s.icon)}"></i></div>`;
  };
  // ONLY render services whose `enabled` flag is NOT explicitly false.
  // Every service is treated as enabled by default (legacy data compat).
  const items = store.services
    .map((s,i)=>({s,i}))
    .filter(x => x.s && x.s.enabled !== false);
  g.innerHTML = items.map(({s,i},vi)=>`
    <article class="svc-card" data-svc="${i}" style="transition-delay:${vi*.05}s">
      ${iconHTML(s)}
      <div class="svc-img"><img loading="lazy" src="${esc(s.img)}" alt="${esc(s.title)}"></div>
      <h3>${esc(s.title)}</h3>
      <p>${esc(s.desc)}</p>
      <a href="#" class="svc-learn" data-svc-open="${i}">Learn More <i class="fas fa-arrow-right"></i></a>
    </article>`).join('');
  g.querySelectorAll('[data-svc-open]').forEach(a => {
    a.onclick = e => { e.preventDefault(); openServiceModal(+a.dataset.svcOpen); };
  });
  g.querySelectorAll('.svc-card').forEach(c => {
    c.addEventListener('mousemove', e => {
      const r = c.getBoundingClientRect();
      c.style.setProperty('--mx', ((e.clientX-r.left)/r.width*100)+'%');
      c.style.setProperty('--my', ((e.clientY-r.top)/r.height*100)+'%');
    });
  });
  // Also filter the "Services" links in the footer so disabled services
  // disappear from footer navigation too.
  document.querySelectorAll('[data-svc-link]').forEach(a=>{
    const idx = +a.dataset.svcLink;
    const s = store.services[idx];
    a.style.display = (s && s.enabled !== false) ? '' : 'none';
  });
  // And filter the service <select> options in the inquiry form so users
  // can't request a disabled service.
  const sel = document.getElementById('frmService');
  if(sel){
    const cur = sel.value;
    const opts = ['<option value="">Select a service</option>'];
    store.services.forEach(s=>{
      if(s && s.enabled !== false) opts.push(`<option>${esc(s.title)}</option>`);
    });
    opts.push('<option>Other / Not sure</option>');
    sel.innerHTML = opts.join('');
    if([...sel.options].some(o=>o.value===cur)) sel.value = cur;
  }
}

function renderPortfolio(){
  const g = document.getElementById('portGrid');
  g.innerHTML = store.portfolio.map((p,i)=>`
    <article class="port-card" style="transition-delay:${i*.06}s">
      <div class="port-img" style="background-image:url('${esc(p.img)}')"></div>
      <div class="port-info">
        <div class="port-tag">${esc(p.tag)}</div>
        <h4>${esc(p.title)}</h4>
        <div class="port-actions">
          <a class="port-btn" href="${esc(p.pdf)}" target="_blank" rel="noopener" data-port-view="${i}"><i class="fas fa-eye"></i>&nbsp;&nbsp;View</a>
          <a class="port-btn" href="${esc(p.pdf)}" target="_blank" rel="noopener" download data-port-dl="${i}"><i class="fas fa-download"></i>&nbsp;&nbsp;Download</a>
        </div>
      </div>
    </article>`).join('');
  g.querySelectorAll('[data-port-dl]').forEach(a => a.addEventListener('click', ()=> {
    trackEvent('downloads');
    toast('Opening PDF for download…','ok');
  }));
  g.querySelectorAll('[data-port-view]').forEach(a => a.addEventListener('click', ()=> {
    trackEvent('downloads');
  }));
}

function renderReviews(){
  const t = document.getElementById('revTrack');
  const card = r => `
    <div class="rev-card">
      <div class="rev-stars">${'★'.repeat(r.stars)}<span class="off">${'★'.repeat(5-r.stars)}</span></div>
      <div class="rev-body">"${esc(r.body)}"</div>
      <div class="rev-name">${esc(r.name)}</div>
      <div class="rev-role">${esc(r.role)}</div>
    </div>`;
  const html = store.reviews.map(card).join('');
  t.innerHTML = html + html; // duplicate for seamless marquee
}

function renderBlog(){
  const g = document.getElementById('blogGrid');
  g.innerHTML = store.blog.map((b,i)=>`
    <article class="port-card" style="transition-delay:${i*.06}s">
      <div class="port-img" style="background-image:url('${esc(b.img)}')"></div>
      <div class="port-info">
        <div class="port-tag">${esc(b.tag)}</div>
        <h4>${esc(b.title)}</h4>
        <div class="port-actions">
          <a class="port-btn" href="#" data-blog-open="${i}"><i class="fas fa-book-open"></i>&nbsp;&nbsp;Read Article</a>
        </div>
      </div>
    </article>`).join('');
  g.querySelectorAll('[data-blog-open]').forEach(a => {
    a.onclick = e => { e.preventDefault(); openBlogModal(+a.dataset.blogOpen); };
  });
}

function renderFAQ(){
  const l = document.getElementById('faqList');
  l.innerHTML = store.faq.map((f,i)=>`
    <div class="faq-item" data-faq="${i}">
      <div class="faq-q">${esc(f.q)}<div class="plus"></div></div>
      <div class="faq-a"><p>${esc(f.a)}</p></div>
    </div>`).join('');
  l.querySelectorAll('.faq-item').forEach(item => {
    item.querySelector('.faq-q').onclick = ()=>{
      const wasOpen = item.classList.contains('open');
      l.querySelectorAll('.faq-item.open').forEach(o => o.classList.remove('open'));
      if(!wasOpen) item.classList.add('open');
    };
  });
}

function renderAbout(){
  const paras = store.about.text.split(/\n\n+/).map(p => `<p>${esc(p)}</p>`).join('');
  const txt = document.getElementById('aboutTxt');
  // preserve heading/values, only replace paragraphs
  const heading = txt.querySelector('.sec-eyebrow');
  const h2 = txt.querySelector('h2');
  const values = txt.querySelector('.about-values');
  const existing = txt.querySelectorAll('p');
  existing.forEach(p => p.remove());
  const tmp = el('<div>'+paras+'</div>');
  while(tmp.firstChild) txt.insertBefore(tmp.firstChild, values);
}

function renderContact(){
  document.getElementById('ciAddr').textContent = store.contact.addr;
  document.getElementById('ciEmail').textContent = store.contact.email;
  document.getElementById('ciEmail').href = 'mailto:'+store.contact.email;
  document.getElementById('ciP1').textContent = store.contact.p1;
  document.getElementById('ciP1').href = 'tel:'+store.contact.p1.replace(/\s/g,'');
  document.getElementById('ciP2').textContent = store.contact.p2;
  document.getElementById('ciP2').href = 'tel:'+store.contact.p2.replace(/\s/g,'');
  document.getElementById('waBtn').href = store.contact.wa;
  document.querySelectorAll('.social-row').forEach(r => {
    const [fb,ig,x,wa] = r.querySelectorAll('a');
    if(fb) fb.href = store.contact.fb;
    if(ig) ig.href = store.contact.ig;
    if(x) x.href = store.contact.x;
    if(wa) wa.href = store.contact.wa;
  });
}

function renderFooter(){
  document.getElementById('footerAbout').textContent = store.footer.about;
  document.getElementById('copyright').textContent = store.footer.copyright;
}
function renderNav(){
  const wrap = document.getElementById('navLinks');
  const mob = document.getElementById('mobDrawer');
  wrap.innerHTML = store.nav.map(n => `<a href="${esc(n.href)}" data-nav>${esc(n.label)}</a>`).join('');
  mob.innerHTML = store.nav.map(n => `<a href="${esc(n.href)}" data-nav>${esc(n.label)}</a>`).join('');
  bindNavLinks();
}
function renderMeta(){
  document.title = store.meta.title;
  document.querySelector('meta[name="description"]').setAttribute('content', store.meta.description);
  const kw = document.querySelector('meta[name="keywords"]');
  if(kw) kw.setAttribute('content', store.meta.keywords);
}

function renderAllContent(){
  renderMeta();
  renderNav();
  renderHero();
  renderServices();
  renderAbout();
  renderPortfolio();
  renderReviews();
  renderBlog();
  renderFAQ();
  renderContact();
  renderFooter();
  refreshSections();
  attachCursorHovers();
  observeAll();
  applyDesign();
  applyFeatures();
}

/* ═══════════ 5.b  ADMIN-CONTROLLED DESIGN + FEATURES ══════════════
   applyDesign() writes the store.design tokens into a runtime <style>
   tag so every :root variable, font-family and motion timing on the
   live site reflects whatever the admin last saved.

   applyFeatures() toggles top-level feature classes on <body> — CSS
   in style.css does the actual show/hide, and the JS hooks below
   also gate the heavier subsystems (Three.js render loop, hero
   slider interval, etc). Both are idempotent — safe to call any
   time the store changes.
   ═══════════════════════════════════════════════════════════════ */
function applyDesign(){
  const d = store.design || {};
  const c = d.colors || {};
  const f = d.fonts || {};
  const m = d.motion || {};
  let styleEl = document.getElementById('bentzen-design-vars');
  if(!styleEl){
    styleEl = document.createElement('style');
    styleEl.id = 'bentzen-design-vars';
    document.head.appendChild(styleEl);
  }
  const speed = Math.max(.1, Math.min(4, +m.globalSpeed || 1));
  styleEl.textContent = `
    :root{
      ${c.bg?`--bg:${c.bg};`:''}
      ${c.bg2?`--bg2:${c.bg2};`:''}
      ${c.fg?`--fg:${c.fg};`:''}
      ${c.muted?`--muted:${c.muted};`:''}
      ${c.accent?`--accent:${c.accent};`:''}
      ${c.accent2?`--accent2:${c.accent2};`:''}
      ${c.accentDeep?`--accent-deep:${c.accentDeep};`:''}
      ${c.border?`--border:${c.border};`:''}
      ${c.borderStrong?`--border-strong:${c.borderStrong};`:''}
      ${c.success?`--success:${c.success};`:''}
      ${c.danger?`--danger:${c.danger};`:''}
      ${c.warn?`--warn:${c.warn};`:''}
    }
    body{ ${f.body?`font-family:${f.body};`:''} }
    h1,h2,h3,h4,.sec-title,.svc-card h3,.loader-bde,.mobile-drawer a,.about-visual{ ${f.heading?`font-family:${f.heading};`:''} }
    .loader-code,.temp-ind,.sec-lbl,.hero-lbl,.sec-eyebrow,.nav-cta,.btn,.form-submit,.svc-learn,.port-btn,.form-note,.footer,.sync-pill,.admin-top-brand span{ ${f.mono?'':''} }
    ${f.mono?`.loader-code,.sync-pill,pre,code{font-family:${f.mono};}`:''}
    :root{ --_speed:${speed}; }
    /* Scale every animation & transition duration by --_speed. */
    *,*::before,*::after{
      animation-duration: calc(var(--_dur, 1s) * ${speed});
    }
  `;
  // Motion timings that live in JS (not CSS) get applied directly:
  const revEl = document.getElementById('revTrack');
  if(revEl && m.revMarqueeSec) revEl.style.animationDuration = m.revMarqueeSec + 's';
}

function applyFeatures(){
  const f = store.features || {};
  const b = document.body;
  b.classList.toggle('feat-no-cursor',      !f.customCursor);
  b.classList.toggle('feat-no-vfx',         !f.vfx3D);
  b.classList.toggle('feat-no-anim',        !f.animations);
  b.classList.toggle('feat-no-transitions', !f.transitions);
  b.classList.toggle('feat-no-particles',   !f.particles);
  b.classList.toggle('feat-no-hero-slider', !f.heroSlider);
  b.classList.toggle('feat-no-loader',      !f.loader);
  b.classList.toggle('feat-no-chatbot',     !f.chatbot);
  b.classList.toggle('feat-no-grain',       !f.grain);
  b.classList.toggle('feat-no-glow',        !f.glowSpots);
  // Hero slider interval can be started / stopped based on the toggle.
  if(typeof heroSlideTmr !== 'undefined'){
    if(!f.heroSlider){ if(heroSlideTmr){ clearInterval(heroSlideTmr); heroSlideTmr=null; } }
    else if(typeof startHeroSlider === 'function' && !heroSlideTmr){ startHeroSlider(); }
  }
  // Pause the 3D render loop when VFX is off (saves battery).
  window.__vfxEnabled = !!f.vfx3D;
}

/* ═══════════ 6. NAV / SMOOTH SCROLL ══════════════════════════════ */
function bindNavLinks(){
  document.querySelectorAll('[data-nav]').forEach(a => {
    a.onclick = e => {
      const href = a.getAttribute('href');
      if(!href || !href.startsWith('#')) return;
      const t = document.querySelector(href);
      if(t){
        e.preventDefault();
        window.scrollTo({ top: t.offsetTop - 20, behavior:'smooth' });
        document.getElementById('mobDrawer').classList.remove('open');
        document.getElementById('navBurger').classList.remove('open');
      }
    };
  });
  document.querySelectorAll('[data-svc-link]').forEach(a => {
    a.onclick = e => { e.preventDefault(); openServiceModal(+a.dataset.svcLink); };
  });
}

/* Nav scrolled state */
addEventListener('scroll', ()=>{
  document.getElementById('nav').classList.toggle('scrolled', scrollY > 40);
}, {passive:true});

document.getElementById('navBurger').addEventListener('click', ()=>{
  const b = document.getElementById('navBurger');
  const d = document.getElementById('mobDrawer');
  b.classList.toggle('open');
  d.classList.toggle('open');
});

/* ═══════════ 7. MODAL ════════════════════════════════════════════ */
const modal = document.getElementById('modal');
const modalContent = document.getElementById('modalContent');
document.getElementById('modalClose').onclick = closeModal;
modal.onclick = e => { if(e.target === modal) closeModal(); };
addEventListener('keydown', e => { if(e.key === 'Escape') closeModal(); });

function openModal(html){
  modalContent.innerHTML = html;
  modal.classList.add('show');
  document.body.style.overflow='hidden';
  attachCursorHovers();
}
function closeModal(){
  modal.classList.remove('show');
  document.body.style.overflow='';
}
function openServiceModal(i){
  const s = store.services[i];
  if(!s) return;
  trackServiceView(s.title);
  openModal(`
    <div class="modal-tag">Service · ${esc(String(i+1).padStart(2,'0'))}</div>
    <h2><i class="fas ${esc(s.icon)}" style="color:var(--accent);margin-right:.7rem"></i>${esc(s.title)}</h2>
    <p>${esc(s.long)}</p>
    <h3>What's included</h3>
    <div class="feat-grid">
      ${s.features.map(f=>`<div><i class="fas fa-check"></i>${esc(f)}</div>`).join('')}
    </div>
    <div class="cta-row">
      <a href="#contact" class="btn btn-solid" data-nav onclick="document.getElementById('modalClose').click();document.getElementById('frmService').value='${esc(s.title)}';">Request Quote <i class="fas fa-paper-plane"></i></a>
      <a href="${store.contact.wa}" target="_blank" rel="noopener" class="btn btn-ghost"><i class="fab fa-whatsapp"></i> WhatsApp</a>
    </div>
  `);
  bindNavLinks();
}
function openBlogModal(i){
  const b = store.blog[i];
  if(!b) return;
  openModal(`
    <div class="modal-tag">Blog · ${esc(b.tag)}</div>
    <h2>${esc(b.title)}</h2>
    <div>${b.body}</div>
  `);
}
document.getElementById('footerPrivacy').onclick = document.getElementById('footerPrivacy2').onclick = e => {
  e.preventDefault();
  openModal(`<div class="modal-tag">Legal</div><h2>Privacy Policy</h2>${store.privacy}`);
};
document.getElementById('footerTerms').onclick = document.getElementById('footerTerms2').onclick = e => {
  e.preventDefault();
  openModal(`<div class="modal-tag">Legal</div><h2>Terms & Conditions</h2>${store.terms}`);
};

/* ═══════════ 8. FORM SUBMIT (via mailto + FormSubmit fallback) ═══ */
document.getElementById('inquiryForm').onsubmit = async (e) => {
  e.preventDefault();
  const form = e.target;
  const status = document.getElementById('formStatus');
  const data = Object.fromEntries(new FormData(form));
  if(!data.name || !data.email || !data.service || !data.message){
    status.className='form-status show err';
    status.textContent='Please fill in all required fields.';
    return;
  }
  status.className='form-status show';
  status.textContent='Sending…';
  // Try FormSubmit.co (public relay) — actually delivers email
  try{
    const resp = await fetch('https://formsubmit.co/ajax/'+encodeURIComponent(store.contact.email), {
      method:'POST',
      headers:{'Content-Type':'application/json','Accept':'application/json'},
      body: JSON.stringify({
        _subject: `New Bentzen inquiry — ${data.service}`,
        Name: data.name,
        Email: data.email,
        Phone: data.phone || 'Not provided',
        Service: data.service,
        Message: data.message,
        _template: 'table'
      })
    });
    if(resp.ok){
      status.className='form-status show ok';
      status.textContent='✓ Message sent — we\'ll reply within 24 hours.';
      form.reset();
      trackEvent('formSubmissions');
      saveFormSubmission(data);
      return;
    }
    throw new Error('form service failed');
  }catch(err){
    // fallback — save locally + open mail client
    saveFormSubmission(data);
    trackEvent('formSubmissions');
    const body = `Name: ${data.name}%0D%0AEmail: ${data.email}%0D%0APhone: ${data.phone||'—'}%0D%0AService: ${data.service}%0D%0A%0D%0A${data.message}`;
    const mailto = `mailto:${store.contact.email}?subject=${encodeURIComponent('New Bentzen inquiry — '+data.service)}&body=${body}`;
    window.location.href = mailto;
    status.className='form-status show ok';
    status.textContent='✓ Message stored. Your mail client should open — otherwise email us directly at '+store.contact.email;
    form.reset();
  }
};

function saveFormSubmission(data){
  const key = 'bentzen_submissions';
  const list = JSON.parse(localStorage.getItem(key) || '[]');
  list.unshift({...data, ts: Date.now()});
  localStorage.setItem(key, JSON.stringify(list.slice(0,200)));
}

/* ═══════════ 9. ANALYTICS ═══════════════════════════════════════ */
function trackEvent(key, amount=1){
  const a = store.analytics;
  a[key] = (a[key]||0) + amount;
  saveStore();
}
function trackServiceView(name){
  const a = store.analytics;
  a.services[name] = (a.services[name]||0) + 1;
  saveStore();
}
function trackPageView(page){
  const a = store.analytics;
  a.pages[page] = (a.pages[page]||0) + 1;
  saveStore();
}
function detectDeviceBrowser(){
  const ua = navigator.userAgent;
  let dev='Desktop';
  if(/Mobi|Android|iPhone/i.test(ua)) dev='Mobile';
  else if(/iPad|Tablet/i.test(ua)) dev='Tablet';
  let br='Other';
  if(/Firefox/i.test(ua)) br='Firefox';
  else if(/Edg/i.test(ua)) br='Edge';
  else if(/Chrome/i.test(ua)) br='Chrome';
  else if(/Safari/i.test(ua)) br='Safari';
  const country = (navigator.language||'').split('-')[1] || 'Unknown';
  const a = store.analytics;
  a.devices[dev] = (a.devices[dev]||0) + 1;
  a.browsers[br] = (a.browsers[br]||0) + 1;
  a.countries[country] = (a.countries[country]||0) + 1;
  a.visits = (a.visits||0) + 1;
  a.sessions = (a.sessions||0) + 1;
  saveStore();
}
detectDeviceBrowser();

/* ═══════════ 10. HERO STAT COUNTERS ═════════════════════════════ */
function animateCounters(){
  document.querySelectorAll('.hero-stat .n').forEach(n => {
    const target = +n.dataset.count;
    let cur = 0;
    const dur = 1600;
    const start = performance.now();
    (function tick(t){
      const p = Math.min(1, (t-start)/dur);
      const eased = 1 - Math.pow(1-p, 3);
      n.textContent = Math.floor(eased * target);
      if(p < 1) requestAnimationFrame(tick);
      else n.textContent = target;
    })(start);
  });
}

/* ═══════════ 11. INTERSECTION OBSERVER ══════════════════════════ */
let obs;
function observeAll(){
  if(obs) obs.disconnect();
  obs = new IntersectionObserver(es => {
    es.forEach(e => e.target.classList.toggle('vis', e.isIntersecting));
  }, {threshold:.16});
  document.querySelectorAll('.hero,.svc-card,.port-card,.about-txt,.about-visual,.contact-info,.form-wrap').forEach(el => obs.observe(el));
}

/* ═══════════ 12. TOAST ══════════════════════════════════════════ */
let toastTmr = null;
function toast(msg, type='ok'){
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.className = 'toast '+type+' show';
  clearTimeout(toastTmr);
  toastTmr = setTimeout(()=> t.classList.remove('show'), 3200);
}

/* ═══════════ 13. CHATBOT ════════════════════════════════════════ */
const cbBtn = document.getElementById('cbBtn');
const cbPanel = document.getElementById('cbPanel');
const cbClose = document.getElementById('cbClose');
const cbBody = document.getElementById('cbBody');
const cbInput = document.getElementById('cbInput');
const cbSend = document.getElementById('cbSend');
const cbQuick = document.getElementById('cbQuick');
const cbBadge = document.getElementById('cbBadge');
let cbOpened = false;

cbBtn.onclick = () => {
  cbPanel.classList.toggle('open');
  if(cbPanel.classList.contains('open')){
    cbBadge.style.display='none';
    if(!cbOpened){ cbOpened = true; startChat(); }
    cbInput.focus();
  }
};
cbClose.onclick = () => cbPanel.classList.remove('open');
cbSend.onclick = () => sendUserMsg();
cbInput.onkeydown = e => { if(e.key==='Enter') sendUserMsg(); };

function cbAddMsg(txt, who='bot'){
  const m = document.createElement('div');
  m.className = 'cb-msg '+who;
  m.innerHTML = txt;
  cbBody.appendChild(m);
  cbBody.scrollTop = cbBody.scrollHeight;
}
function cbAddTyping(){
  const t = document.createElement('div');
  t.className='cb-typing';
  t.innerHTML='<span></span><span></span><span></span>';
  cbBody.appendChild(t);
  cbBody.scrollTop = cbBody.scrollHeight;
  return t;
}
function cbBotSay(txt, delay=700){
  return new Promise(res=>{
    const t = cbAddTyping();
    setTimeout(()=>{
      t.remove();
      cbAddMsg(txt,'bot');
      res();
    }, delay);
  });
}
async function startChat(){
  cbQuick.innerHTML='';
  for(const g of store.chatbot.greetings){ await cbBotSay(g, 900); }
  const quicks = ['App Development','Website','Google Ads','Pricing','Contact us'];
  cbQuick.innerHTML = quicks.map(q => `<button data-q="${esc(q)}">${esc(q)}</button>`).join('');
  cbQuick.querySelectorAll('button').forEach(b => b.onclick = ()=> {
    cbInput.value = b.dataset.q;
    sendUserMsg();
  });
}
async function sendUserMsg(){
  const v = cbInput.value.trim();
  if(!v) return;
  cbAddMsg(esc(v),'user');
  cbInput.value='';
  cbQuick.innerHTML='';
  trackEvent('chatInteractions');
  await cbRespond(v);
}
async function cbRespond(msg){
  const low = msg.toLowerCase();
  const map = store.chatbot.replies;
  // email capture
  const emailMatch = msg.match(/[\w.+-]+@[\w-]+\.[\w.-]+/);
  if(emailMatch){
    saveFormSubmission({name:'Chat Lead', email:emailMatch[0], phone:'', service:'Chatbot Inquiry', message:msg});
    await cbBotSay(`Thanks! I've captured <strong>${esc(emailMatch[0])}</strong> and our team will reach out shortly. Anything else I can help with?`);
    return;
  }
  // find matching key
  let reply = null;
  for(const key in map){
    if(low.includes(key)){ reply = map[key]; break; }
  }
  if(!reply){
    // fallback intelligent response
    if(/what|which|how|why|when|where|who/.test(low)){
      reply = 'Great question! I can help with our services, pricing and timelines. Could you tell me a bit more, or would you like to speak with our team directly? Drop your email here or WhatsApp <a href="'+store.contact.wa+'" target="_blank" style="color:var(--bg);text-decoration:underline">+91 99980 26204</a>.';
    } else {
      reply = 'Got it — thanks for sharing. Would you like me to have someone from Bentzen reach out? Share your email or WhatsApp us at <a href="'+store.contact.wa+'" target="_blank" style="color:var(--bg);text-decoration:underline">+91 99980 26204</a>.';
    }
  }
  await cbBotSay(reply);
}

/* Show the badge initially */
setTimeout(()=>{ if(!cbOpened) cbBadge.style.display='flex'; }, 3500);

/* ═══════════ 14. AD MANAGER ═════════════════════════════════════ */
let adTmr = null;
function scheduleAd(){
  if(adTmr) clearTimeout(adTmr);
  const a = store.ads;
  if(!a.enabled || !a.url) return;
  adTmr = setTimeout(showAd, Math.max(2, a.delay) * 1000);
}
function showAd(){
  const a = store.ads;
  if(!a.enabled || !a.url) return;
  const overlay = document.getElementById('adOverlay');
  const media = document.getElementById('adMedia');
  const closeBtn = document.getElementById('adClose');
  const timerEl = document.getElementById('adTimer');
  media.innerHTML = a.type === 'video'
    ? `<video src="${esc(a.url)}" autoplay muted playsinline></video>`
    : `<img src="${esc(a.url)}" alt="Advertisement">`;
  overlay.classList.add('show');
  document.body.style.overflow='hidden';
  trackEvent('adImpressions',1);
  let left = Math.max(1, a.duration);
  timerEl.textContent = 'Ad · '+left+'s';
  closeBtn.style.display = a.closable ? 'flex' : 'none';
  const int = setInterval(()=>{
    left--;
    timerEl.textContent = 'Ad · '+Math.max(0,left)+'s';
    if(left<=0){ clearInterval(int); hideAd(); }
  },1000);
  closeBtn.onclick = ()=>{ clearInterval(int); hideAd(); };
  function hideAd(){
    overlay.classList.remove('show');
    document.body.style.overflow='';
    media.innerHTML='';
    scheduleAd(); // re‑arm for the next window
  }
}
scheduleAd();

/* ═══════════ 15. THREE.JS SCENE (all original animations kept) ══
   Now: floating device / service icons instead of glass shapes.
   All shader effects, camera path, lighting, particles, burst,
   scroll‑aware color grading, idle mouse offset — retained. */

function initScene(){
  const canvas = document.getElementById('scene-canvas');
  renderer = new THREE.WebGLRenderer({canvas, antialias:true, alpha:true, powerPreference:'high-performance'});
  renderer.setSize(innerWidth, innerHeight);
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.15;

  scene = new THREE.Scene();
  scene.fog = new THREE.FogExp2(0x0a0a0a, 0.028);
  camera = new THREE.PerspectiveCamera(42, innerWidth/innerHeight, 0.1, 120);
  camera.position.set(0,0,14);
  clock = new THREE.Clock();

  /* Environment (original) */
  const pmrem = new THREE.PMREMGenerator(renderer);
  const envSc = new THREE.Scene();
  const envGeo = new THREE.SphereGeometry(25,32,32);
  const envMat = new THREE.ShaderMaterial({
    side: THREE.BackSide,
    uniforms:{
      uC1:{value:new THREE.Color('#1a1510')},
      uC2:{value:new THREE.Color('#0a0a0a')},
      uC3:{value:new THREE.Color('#c8956c')}
    },
    vertexShader:`varying vec3 vW;void main(){vW=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
    fragmentShader:`uniform vec3 uC1,uC2,uC3;varying vec3 vW;void main(){float y=normalize(vW).y;vec3 c=mix(uC2,uC1,smoothstep(-1.,0.,y));c=mix(c,uC3,smoothstep(.3,1.,y)*.35);gl_FragColor=vec4(c,1.);}`
  });
  envSc.add(new THREE.Mesh(envGeo, envMat));
  for(let i=0;i<6;i++){
    const pl = new THREE.PointLight(0xffffff, 60, 35);
    pl.position.set(Math.sin(i*1.1)*10, Math.cos(i*.7)*6+3, Math.sin(i*.4)*10);
    envSc.add(pl);
  }
  const envMap = pmrem.fromScene(envSc, .04).texture;
  scene.environment = envMap; pmrem.dispose();

  /* Glass shader (original) — used as fill for the icon extrusions */
  const gVS = `varying vec3 vN,vV,vW;varying vec2 vUv;void main(){vUv=uv;vN=normalize(normalMatrix*normal);vec4 mv=modelViewMatrix*vec4(position,1.);vV=-mv.xyz;vW=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*mv;}`;
  const gFS = `uniform vec3 uCol,uLC;uniform float uOp,uT,uFP,uRef;varying vec3 vN,vV,vW;varying vec2 vUv;
void main(){
  vec3 vd=normalize(vV),n=normalize(vN);
  float fr=pow(1.-abs(dot(vd,n)),uFP);
  vec3 rf=reflect(-vd,n);float er=rf.y*.5+.5;
  vec3 env=mix(vec3(.015),uLC,er*.7);
  float irA=dot(vd,n);
  vec3 iri=vec3(sin(irA*6.28+uT*.18)*.5+.5,sin(irA*6.28+uT*.18+2.09)*.5+.5,sin(irA*6.28+uT*.18+4.18)*.5+.5)*.18;
  vec3 rc=refract(-vd,n,uRef);
  float rp=sin(vW.x*12.+uT*.45)*cos(vW.y*12.+uT*.28)*.5+.5;
  vec3 col=uCol*.14+env*fr*.9+iri*fr+rp*uCol*.05;
  gl_FragColor=vec4(col,uOp+fr*.7);
}`;
  function mkGlass(col, op=.22, fp=3.2, ref=.92){
    return new THREE.ShaderMaterial({
      vertexShader:gVS, fragmentShader:gFS,
      uniforms:{
        uCol:{value:new THREE.Color(col)},
        uOp:{value:op},
        uT:{value:0},
        uLC:{value:new THREE.Color('#c8956c')},
        uFP:{value:fp}, uRef:{value:ref}
      },
      transparent:true, side:THREE.DoubleSide, depthWrite:false
    });
  }

  /* ── Floating DEVICE / SERVICE MESHES (replacement for glass) ── */
  const deviceCfgs = buildDeviceCfgs();
  deviceCfgs.forEach((cfg,i)=>{
    const group = new THREE.Group();
    cfg.parts.forEach(part=>{
      const mat = mkGlass(part.c || cfg.c, part.op ?? .22, part.fp ?? 3.2);
      const mesh = new THREE.Mesh(part.g, mat);
      mesh.position.set(...(part.p||[0,0,0]));
      if(part.r) mesh.rotation.set(...part.r);
      if(part.s) mesh.scale.set(...part.s);
      group.add(mesh);
      // wireframe overlay per part
      const wMat = new THREE.MeshBasicMaterial({color:new THREE.Color(part.c || cfg.c), wireframe:true, transparent:true, opacity:.06});
      const w = new THREE.Mesh(part.g, wMat);
      w.position.copy(mesh.position); w.rotation.copy(mesh.rotation);
      w.scale.copy(mesh.scale).multiplyScalar(1.015);
      group.add(w);
    });
    group.position.set(...cfg.p);
    if(cfg.rot) group.rotation.set(...cfg.rot);
    group.userData = {
      bp: new THREE.Vector3(...cfg.p),
      rs: cfg.rs || [0.001, 0.0022, 0.0008],
      fo: Math.random()*Math.PI*2,
      fs: .25 + Math.random()*.35,
      fa: .16 + Math.random()*.26,
      idx: i
    };
    scene.add(group);
    glassObjs.push(group);
  });

  /* ── Particles (original) ── */
  const PC = 2500;
  const pGeo = new THREE.BufferGeometry();
  const pPos = new Float32Array(PC*3);
  const pSz = new Float32Array(PC);
  const pAl = new Float32Array(PC);
  for(let i=0;i<PC;i++){
    pPos[i*3] = (Math.random()-.5)*35;
    pPos[i*3+1] = (Math.random()-.5)*22;
    pPos[i*3+2] = (Math.random()-.5)*25 - 3;
    pSz[i] = Math.random()*3.5 + .4;
    pAl[i] = Math.random();
  }
  pGeo.setAttribute('position', new THREE.BufferAttribute(pPos,3));
  pGeo.setAttribute('aSize', new THREE.BufferAttribute(pSz,1));
  pGeo.setAttribute('aAlpha', new THREE.BufferAttribute(pAl,1));
  const pMat = new THREE.ShaderMaterial({
    vertexShader:`attribute float aSize,aAlpha;varying float vA;uniform float uT;void main(){vA=aAlpha;vec3 p=position;p.y+=sin(uT*.08+position.x*.4)*.35;p.x+=cos(uT*.06+position.z*.25)*.25;vec4 mv=modelViewMatrix*vec4(p,1.);gl_PointSize=aSize*(220./-mv.z);gl_Position=projectionMatrix*mv;}`,
    fragmentShader:`varying float vA;uniform vec3 uPC;void main(){float d=length(gl_PointCoord-.5);if(d>.5)discard;float a=smoothstep(.5,.0,d)*vA*.38;gl_FragColor=vec4(uPC,a);}`,
    uniforms:{uT:{value:0}, uPC:{value:new THREE.Color('#c8956c')}},
    transparent:true, depthWrite:false, blending:THREE.AdditiveBlending
  });
  particles = new THREE.Points(pGeo, pMat);
  scene.add(particles);

  /* Lights (original) */
  scene.add(new THREE.AmbientLight(0x1a1510, .6));
  const mLight = new THREE.PointLight(0xc8956c, 38, 28);
  mLight.position.set(5,5,9);
  mLight.userData.main = true;
  scene.add(mLight);
  const fLight = new THREE.PointLight(0x334466, 12, 22);
  fLight.position.set(-6,-3,6);
  scene.add(fLight);
  const rLight = new THREE.PointLight(0xffffff, 18, 22);
  rLight.position.set(0,4,-6);
  scene.add(rLight);

  /* Camera path — 8 sections now */
  const pp = [
    new THREE.Vector3(0, 0, 14),      // hero
    new THREE.Vector3(-4.5, 1.8, 11), // services
    new THREE.Vector3(3.5, -1.2, 8),  // about
    new THREE.Vector3(-3.5, 2.2, 5.8),// portfolio
    new THREE.Vector3(4.5, -.6, 3.8), // reviews
    new THREE.Vector3(-2, 1.4, 2.2),  // blog
    new THREE.Vector3(2.6, -.4, 0.4), // faq
    new THREE.Vector3(0, .6, -1.6)    // contact
  ];
  const camPath = new THREE.CatmullRomCurve3(pp, false, 'catmullrom', .5);
  window._cp = camPath;
  window._ml = mLight;

  /* Scroll handler (original, extended to 8 sections) */
  addEventListener('scroll', ()=>{
    const maxS = document.documentElement.scrollHeight - innerHeight;
    targetScroll = Math.max(0, Math.min(1, scrollY/maxS));
    document.getElementById('prog').style.width = (targetScroll*100)+'%';
    const sp = targetScroll * (N-1);
    const ci = Math.min(Math.floor(sp), N-1);
    const fr = sp - ci;
    const ni = Math.min(ci+1, N-1);
    const cc = tCols[ci].clone().lerp(tCols[ni], fr);
    mLight.color.copy(cc);
    const hex = '#'+cc.getHexString();
    const dot = document.getElementById('tDot');
    dot.style.background = hex; dot.style.boxShadow = '0 0 14px '+hex;
    document.getElementById('tLbl').textContent = Math.round(tTemps[ci] + (tTemps[ni]-tTemps[ci])*fr)+'K';
    document.getElementById('sLbl').textContent = tNames[ci];
    document.getElementById('prog').style.background = hex;
    document.getElementById('gw1').style.background = hex;
    document.getElementById('gw2').style.background = hex;
    glassObjs.forEach(g => g.traverse(o => { if(o.material && o.material.uniforms && o.material.uniforms.uLC) o.material.uniforms.uLC.value.copy(cc); }));
    particles.material.uniforms.uPC.value.copy(cc);
    document.getElementById('sInd').classList.toggle('hide', targetScroll > .04);
  }, {passive:true});

  addEventListener('resize', ()=>{
    camera.aspect = innerWidth/innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(innerWidth, innerHeight);
  });

  /* Double‑click burst (original) */
  let lastClk = 0;
  document.addEventListener('click', e => {
    if(e.target.closest('.modal-overlay, .admin-overlay, .admin-login, .chatbot-panel, .ad-overlay, .cb-btn')) return;
    const now = Date.now();
    if(now - lastClk < 320) burstAt(e.clientX, e.clientY);
    lastClk = now;
  });
  function burstAt(sx, sy){
    const v = new THREE.Vector3((sx/innerWidth)*2-1, -(sy/innerHeight)*2+1, .5).unproject(camera);
    const d = v.sub(camera.position).normalize();
    const wp = camera.position.clone().add(d.multiplyScalar(9));
    const BC = 60;
    const bg = new THREE.BufferGeometry();
    const bp = new Float32Array(BC*3);
    const bv = [];
    for(let i=0;i<BC;i++){
      bp[i*3]=wp.x; bp[i*3+1]=wp.y; bp[i*3+2]=wp.z;
      bv.push(new THREE.Vector3((Math.random()-.5)*.14, (Math.random()-.5)*.14, (Math.random()-.5)*.14));
    }
    bg.setAttribute('position', new THREE.BufferAttribute(bp, 3));
    const bm = new THREE.PointsMaterial({color: tCols[curSec], size:.08, transparent:true, opacity:1, blending:THREE.AdditiveBlending, depthWrite:false});
    const b = new THREE.Points(bg, bm);
    scene.add(b);
    let life = 1;
    (function anim(){
      life -= .018;
      if(life <= 0){ scene.remove(b); bg.dispose(); bm.dispose(); return; }
      const a = bg.attributes.position.array;
      for(let i=0;i<BC;i++){
        a[i*3] += bv[i].x; a[i*3+1] += bv[i].y; a[i*3+2] += bv[i].z;
        bv[i].multiplyScalar(.955);
      }
      bg.attributes.position.needsUpdate = true;
      bm.opacity = life;
      requestAnimationFrame(anim);
    })();
  }
}

/* ── Build floating device / service configurations ─────────────
   Each cfg = { p: position, c: base color, parts: [{g: geometry, p, r, s, c}] }
*/
function buildDeviceCfgs(){
  // Reusable rounded box helper
  const rbox = (w,h,d,r=.06,seg=3)=> new THREE.BoxGeometry(w,h,d,seg,seg,seg);
  const cfgs = [];

  // 1) Phone
  cfgs.push({p:[3.6,.6,9], c:'#c8956c', rot:[0,-.3,.1], rs:[.001,.002,.0008], parts:[
    {g:rbox(1.1,2.1,.14), c:'#c8956c', op:.28},
    {g:rbox(.98,1.85,.05,0,1), p:[0,0,.09], c:'#e0b088', op:.18},
    {g:new THREE.CircleGeometry(.05,20), p:[0,.9,.075], c:'#f0ece4', op:.6}
  ]});

  // 2) Laptop
  cfgs.push({p:[-3.2,1.6,10.5], c:'#e0b088', rot:[.2,.4,0], rs:[.001,.0018,.0006], parts:[
    {g:rbox(2.4,1.6,.08), p:[0,.5,-.6], r:[-.35,0,0], c:'#e0b088', op:.28},
    {g:rbox(2.3,1.5,.03), p:[0,.5,-.6], r:[-.35,0,0], c:'#c8956c', op:.16},
    {g:rbox(2.6,.1,1.6), p:[0,-.3,0], c:'#c8956c', op:.32}
  ]});

  // 3) Small floating cube (custom software)
  cfgs.push({p:[4.6,-1.8,11], c:'#8fd4a5', rot:[0,.4,0], rs:[.004,.002,.003], parts:[
    {g:rbox(.9,.9,.9,.05), c:'#8fd4a5', op:.24}
  ]});

  // 4) Torus knot (kept from original — motion service)
  cfgs.push({p:[4.4,.4,6.4], c:'#e8a54c', rs:[.002,.003,.001], parts:[
    {g:new THREE.TorusKnotGeometry(1.1,.24,90,18,2,3), c:'#e8a54c', op:.22}
  ]});

  // 5) Tablet
  cfgs.push({p:[-2.4,2.6,7.6], c:'#5c8fd4', rot:[.15,-.35,.08], rs:[.001,.0018,.0006], parts:[
    {g:rbox(1.6,2.1,.1), c:'#5c8fd4', op:.26},
    {g:rbox(1.44,1.9,.03), p:[0,0,.06], c:'#d4e5ff', op:.16}
  ]});

  // 6) Torus (kept — ad-ring, like a search / target)
  cfgs.push({p:[-3.6,.4,4.2], c:'#5c8fd4', rs:[.002,.001,.003], parts:[
    {g:new THREE.TorusGeometry(1.4,.12,36,120), c:'#5c8fd4', op:.24}
  ]});

  // 7) Chart bars group (analytics / ads)
  cfgs.push({p:[1.2,-2.2,5.8], c:'#d45c8f', rot:[0,.3,0], rs:[.001,.002,.001], parts:[
    {g:rbox(.22,.45,.22), p:[-.36,-.1,0], c:'#d45c8f', op:.28},
    {g:rbox(.22,.75,.22), p:[-.12,.05,0], c:'#d45c8f', op:.28},
    {g:rbox(.22,1.1,.22), p:[.12,.22,0], c:'#e0b088', op:.3},
    {g:rbox(.22,1.55,.22), p:[.36,.45,0], c:'#c8956c', op:.32}
  ]});

  // 8) Speech bubble (chatbot / whatsapp)
  cfgs.push({p:[2.2,1.9,5], c:'#8fd4a5', rot:[0,-.2,.1], rs:[.001,.0015,.0006], parts:[
    {g:rbox(1.1,.8,.16,.15,4), c:'#8fd4a5', op:.28},
    {g:new THREE.ConeGeometry(.14,.28,4), p:[-.35,-.5,0], r:[0,0,Math.PI], c:'#8fd4a5', op:.28},
    {g:new THREE.SphereGeometry(.05,16,16), p:[-.28,0,.09], c:'#f0ece4', op:.7},
    {g:new THREE.SphereGeometry(.05,16,16), p:[0,0,.09], c:'#f0ece4', op:.7},
    {g:new THREE.SphereGeometry(.05,16,16), p:[.28,0,.09], c:'#f0ece4', op:.7}
  ]});

  // 9) Camera / UGC ads — cone lens
  cfgs.push({p:[2.6,1.3,2.4], c:'#d45c8f', rot:[.2,-.3,0], rs:[.003,.001,.002], parts:[
    {g:rbox(1.2,.7,.7,.05), c:'#d45c8f', op:.28},
    {g:new THREE.CylinderGeometry(.28,.24,.5,32), p:[0,0,.5], r:[Math.PI/2,0,0], c:'#e0b088', op:.28},
    {g:new THREE.CylinderGeometry(.18,.18,.06,32), p:[.35,.28,.05], r:[Math.PI/2,0,0], c:'#f0ece4', op:.6}
  ]});

  // 10) Rocket (elevate — brand motion)
  cfgs.push({p:[-2.5,-1.2,3.2], c:'#c8956c', rot:[0,0,.15], rs:[.002,.003,.001], parts:[
    {g:new THREE.CylinderGeometry(.22,.3,1.2,20), c:'#c8956c', op:.28},
    {g:new THREE.ConeGeometry(.22,.5,20), p:[0,.85,0], c:'#e0b088', op:.3},
    {g:new THREE.ConeGeometry(.34,.4,20), p:[0,-.8,0], r:[Math.PI,0,0], c:'#e8a54c', op:.32}
  ]});

  // 11) Sphere (globe / cross-browser)
  cfgs.push({p:[3.4,-.5,.6], c:'#8fd4a5', rs:[.001,.002,.001], parts:[
    {g:new THREE.IcosahedronGeometry(.8,1), c:'#8fd4a5', op:.22},
    {g:new THREE.TorusGeometry(.85,.02,10,60), c:'#c8956c', op:.4},
    {g:new THREE.TorusGeometry(.85,.02,10,60), r:[Math.PI/2,0,0], c:'#c8956c', op:.4}
  ]});

  // 12) Gear (custom software)
  cfgs.push({p:[-1.2,1.4,.4], c:'#e0b088', rs:[.002,.001,.003], parts:[
    {g:new THREE.TorusGeometry(.7,.22,8,8), c:'#e0b088', op:.28},
    {g:new THREE.CylinderGeometry(.24,.24,.3,20), r:[Math.PI/2,0,0], c:'#c8956c', op:.32}
  ]});

  // fix stray brace above (safety): none — but sanitize
  return cfgs.filter(Boolean);
}

/* ═══════════ 16. RENDER LOOP (original animation preserved) ══════ */
function loop(){
  requestAnimationFrame(loop);
  if(!clock) return;
  const t = clock.getElapsedTime();
  scrollProg += (targetScroll - scrollProg)*.055;
  smx += (mx - smx)*.045;
  smy += (my - smy)*.045;

  /* Camera */
  if(window._cp){
    const pt = window._cp.getPointAt(Math.max(0, Math.min(1, scrollProg)));
    const lk = window._cp.getPointAt(Math.max(0, Math.min(1, scrollProg+.04)));
    const px = idle ? smx*.55 : smx*.14;
    const py = idle ? smy*.4  : smy*.1;
    camera.position.set(pt.x + px, pt.y + py, pt.z);
    camera.lookAt(lk.x + px*.4, lk.y + py*.4, lk.z);
  }

  /* Floating device groups (replaces glass shapes but same motion) */
  glassObjs.forEach(o => {
    const u = o.userData;
    o.rotation.x += u.rs[0];
    o.rotation.y += u.rs[1];
    o.rotation.z += u.rs[2];
    o.position.y = u.bp.y + Math.sin(t*u.fs + u.fo) * u.fa;
    o.position.x = u.bp.x + Math.cos(t*u.fs*.7 + u.fo) * u.fa*.55;
    o.traverse(c => { if(c.material && c.material.uniforms && c.material.uniforms.uT) c.material.uniforms.uT.value = t; });
    const d = camera.position.distanceTo(o.position);
    const sc = d < 5.5 ? 1.10 : 1;
    o.scale.setScalar(o.scale.x + (sc - o.scale.x)*.04);
  });

  if(particles){
    particles.material.uniforms.uT.value = t;
    particles.rotation.y = t*.008;
  }
  if(window._ml){
    window._ml.position.set(camera.position.x+3.5, camera.position.y+4.5, camera.position.z+2.5);
  }
  const sp = scrollProg*(N-1);
  curSec = Math.min(Math.floor(sp), N-1);

  updCur();
  if(window.__vfxEnabled === false){ /* VFX off — skip GPU render */ } else { renderer.render(scene, camera); }
}

/* ═══════════ 17. ADMIN PANEL ════════════════════════════════════ */
const AUTH = { u:'bentzen', p:'2026' };
const AUTH_KEY = 'bentzen_admin_auth';
const adminLogin = document.getElementById('adminLogin');
const adminPanel = document.getElementById('adminPanel');
const adminMain = document.getElementById('adminMain');

function checkAdminRoute(){
  const hash = location.hash;
  const path = location.pathname;
  if(hash === '#admin' || path.endsWith('/admin')){
    if(sessionStorage.getItem(AUTH_KEY) === '1'){
      showAdminPanel();
    } else {
      adminLogin.classList.add('show');
    }
  }
}
window.addEventListener('hashchange', checkAdminRoute);

document.getElementById('alLogin').onclick = doLogin;
document.getElementById('alPass').addEventListener('keydown', e => { if(e.key==='Enter') doLogin(); });
document.getElementById('alBack').onclick = e => {
  e.preventDefault();
  adminLogin.classList.remove('show');
  history.replaceState(null,'',location.pathname);
};
function doLogin(){
  const u = document.getElementById('alUser').value.trim();
  const p = document.getElementById('alPass').value;
  const err = document.getElementById('alErr');
  if(u === AUTH.u && p === AUTH.p){
    sessionStorage.setItem(AUTH_KEY,'1');
    adminLogin.classList.remove('show');
    showAdminPanel();
  } else {
    err.style.display='block';
    err.textContent='Invalid credentials. Try again.';
  }
}
document.getElementById('apExit').onclick = ()=>{
  sessionStorage.removeItem(AUTH_KEY);
  adminPanel.classList.remove('show');
  location.hash = '';
};
document.getElementById('apView').onclick = ()=>{
  adminPanel.classList.remove('show');
  location.hash = '';
};
document.getElementById('apPublish').onclick = ()=>{
  saveStore();
  renderAllContent();
  toast('✓ Changes published to live site','ok');
};

function showAdminPanel(){
  adminPanel.classList.add('show');
  document.body.style.overflow='hidden';
  adminSideBind();
  renderAdminPanel('dash');
}
function adminSideBind(){
  document.querySelectorAll('.admin-side a').forEach(a => {
    a.onclick = e => {
      e.preventDefault();
      document.querySelectorAll('.admin-side a').forEach(x => x.classList.remove('active'));
      a.classList.add('active');
      renderAdminPanel(a.dataset.ap);
    };
  });
}

function renderAdminPanel(panel){
  const fns = {
    dash: adminDash,
    analytics: adminAnalytics,
    hero: adminHero,
    services: adminServices,
    serviceLogo: adminServiceLogo,
    portfolio: adminPortfolio,
    reviews: adminReviews,
    blog: adminBlog,
    faq: adminFAQ,
    about: adminAbout,
    design: adminDesign,
    features: adminFeatures,
    ads: adminAds,
    chatbot: adminChatbot,
    contact: adminContact,
    seo: adminSEO,
    nav: adminNav,
    footer: adminFooter,
    forms: adminForms,
    danger: adminDanger
  };
  adminMain.innerHTML = '';
  (fns[panel] || adminDash)();
}

/* ── Dashboard ── */
function adminDash(){
  const a = store.analytics;
  const topSvc = Object.entries(a.services).sort((x,y)=>y[1]-x[1]).slice(0,5);
  const topPages = Object.entries(a.pages||{}).sort((x,y)=>y[1]-x[1]).slice(0,5);
  const submissions = JSON.parse(localStorage.getItem('bentzen_submissions')||'[]').length;
  adminMain.innerHTML = `
    <div class="admin-panel active">
      <h2>Dashboard</h2>
      <p class="desc">Real‑time overview of your Bentzen website.</p>
      <div class="stat-grid">
        <div class="stat-box"><div class="lbl">Total Visits</div><div class="val">${a.visits||0}</div><div class="delta">↑ Live tracking</div></div>
        <div class="stat-box"><div class="lbl">Sessions</div><div class="val">${a.sessions||0}</div><div class="delta">↑ +${Math.max(1,a.sessions||0)}</div></div>
        <div class="stat-box"><div class="lbl">Form Submissions</div><div class="val">${submissions}</div><div class="delta">${submissions?'↑ New leads':'—'}</div></div>
        <div class="stat-box"><div class="lbl">Chat Interactions</div><div class="val">${a.chatInteractions||0}</div><div class="delta">↑ Bot active</div></div>
        <div class="stat-box"><div class="lbl">Downloads</div><div class="val">${a.downloads||0}</div><div class="delta">Portfolio PDFs</div></div>
        <div class="stat-box"><div class="lbl">Services Live</div><div class="val">${store.services.length}</div><div class="delta">Portfolio: ${store.portfolio.length}</div></div>
      </div>
      <div class="chart-canvas">
        <h3>Top Services (by modal views)</h3>
        ${topSvc.length ? renderBarChart(topSvc) : '<p style="color:#7a7a80;font-size:.85rem">No data yet — service modal views will appear here.</p>'}
      </div>
      <div class="chart-canvas">
        <h3>Device Breakdown</h3>
        ${Object.keys(a.devices).length ? renderBarChart(Object.entries(a.devices)) : '<p style="color:#7a7a80;font-size:.85rem">Collecting device data…</p>'}
      </div>
      <div class="admin-card">
        <h3>Quick Actions</h3>
        <div style="display:flex;gap:.6rem;flex-wrap:wrap">
          <button class="admin-btn" onclick="document.querySelector('[data-ap=hero]').click()">Edit Hero</button>
          <button class="admin-btn ghost" onclick="document.querySelector('[data-ap=services]').click()">Manage Services</button>
          <button class="admin-btn ghost" onclick="document.querySelector('[data-ap=ads]').click()">Ad Manager</button>
          <button class="admin-btn ghost" onclick="document.querySelector('[data-ap=forms]').click()">View Submissions</button>
        </div>
      </div>
    </div>`;
}
function renderBarChart(entries){
  const max = Math.max(...entries.map(e=>e[1]),1);
  return `<div class="bar-chart" style="padding-bottom:22px">
    ${entries.map(([k,v])=>`
      <div class="bar-wrap">
        <div class="bar" data-val="${v}" style="height:${(v/max)*100}%">
          <span class="bar-lbl">${esc(k.length>12?k.slice(0,12)+'…':k)}</span>
        </div>
      </div>`).join('')}
  </div>`;
}

/* ── Analytics ── */
function adminAnalytics(){
  const a = store.analytics;
  const dataSets = [
    ['Devices', a.devices],
    ['Browsers', a.browsers],
    ['Countries', a.countries],
    ['Popular Services', a.services],
    ['Popular Pages', a.pages]
  ];
  adminMain.innerHTML = `
    <div class="admin-panel active">
      <h2>Analytics</h2>
      <p class="desc">Real user click, session and device data — reset any time.</p>
      <div class="stat-grid">
        <div class="stat-box"><div class="lbl">Visits</div><div class="val">${a.visits||0}</div></div>
        <div class="stat-box"><div class="lbl">Sessions</div><div class="val">${a.sessions||0}</div></div>
        <div class="stat-box"><div class="lbl">Form Submits</div><div class="val">${a.formSubmissions||0}</div></div>
        <div class="stat-box"><div class="lbl">Chat Messages</div><div class="val">${a.chatInteractions||0}</div></div>
      </div>
      ${dataSets.map(([title,obj])=>{
        const entries = Object.entries(obj||{}).sort((x,y)=>y[1]-x[1]).slice(0,8);
        return `<div class="chart-canvas"><h3>${esc(title)}</h3>${entries.length?renderBarChart(entries):'<p style="color:#7a7a80;font-size:.85rem">No data yet.</p>'}</div>`;
      }).join('')}
      <button class="admin-btn danger" id="resetAnalytics">Reset Analytics</button>
    </div>`;
  document.getElementById('resetAnalytics').onclick = ()=>{
    if(confirm('Reset all analytics data?')){
      store.analytics = structuredClone(DEFAULTS.analytics);
      saveStore(); adminAnalytics();
      toast('Analytics reset','ok');
    }
  };
}

/* ── Hero ── */
function adminHero(){
  adminMain.innerHTML = `
    <div class="admin-panel active">
      <h2>Hero & Sliders</h2>
      <p class="desc">Edit the hero label, title, subtitle, stats and background slider images.</p>
      <div class="admin-card">
        <h3>Hero Content</h3>
        <div class="admin-field"><label>Label</label><input id="hLabel" value="${esc(store.hero.label)}"></div>
        <div class="admin-field"><label>Title (HTML allowed — wrap accent in &lt;em&gt;)</label><textarea id="hTitle">${esc(store.hero.title)}</textarea></div>
        <div class="admin-field"><label>Subtitle</label><textarea id="hSub">${esc(store.hero.sub)}</textarea></div>
      </div>
      <div class="admin-card">
        <h3>Hero Stats</h3>
        ${store.hero.stats.map((s,i)=>`
          <div class="admin-field-row" style="margin-bottom:.7rem;position:relative;padding-right:2.2rem">
            <input class="hs-n" data-i="${i}" type="number" value="${s.n}" placeholder="Number">
            <input class="hs-l" data-i="${i}" value="${esc(s.l)}" placeholder="Label">
            <button class="admin-btn danger sm" style="position:absolute;right:0;top:0;padding:.5rem .7rem" onclick="__delHeroStat(${i})"><i class="fas fa-xmark"></i></button>
          </div>`).join('')}
        <button class="admin-add-btn" id="addStat"><i class="fas fa-plus"></i> Add Stat</button>
      </div>
      <div class="admin-card">
        <h3>Background Slider Images (auto‑rotate every 3s)</h3>
        ${store.hero.slides.map((u,i)=>`
          <div class="admin-list-item">
            <img src="${esc(u)}" style="width:80px;height:50px;object-fit:cover;border:1px solid #2a2a32">
            <div class="li-info"><div class="li-title">Slide ${i+1}</div><div class="li-sub">${esc(u)}</div></div>
            <div class="admin-row-actions"><button class="admin-btn danger sm" onclick="__delSlide(${i})">Delete</button></div>
          </div>`).join('')}
        <div class="admin-field" style="margin-top:.7rem"><label>Add New Slide URL</label><input id="newSlideUrl" placeholder="https://example.com/image.jpg"></div>
        <button class="admin-btn" id="addSlide">Add Slide</button>
      </div>
      <button class="admin-btn" id="saveHero" style="margin-top:1rem">Save Hero</button>
    </div>`;
  document.getElementById('saveHero').onclick = ()=>{
    store.hero.label = document.getElementById('hLabel').value;
    store.hero.title = document.getElementById('hTitle').value;
    store.hero.sub = document.getElementById('hSub').value;
    store.hero.stats = store.hero.stats.map((_,i)=>({
      n: +document.querySelector(`.hs-n[data-i="${i}"]`).value || 0,
      l: document.querySelector(`.hs-l[data-i="${i}"]`).value
    }));
    saveStore(); renderHero(); toast('Hero saved','ok');
  };
  document.getElementById('addStat').onclick = ()=>{
    store.hero.stats.push({n:0,l:'New Stat'}); saveStore(); adminHero();
  };
  document.getElementById('addSlide').onclick = ()=>{
    const u = document.getElementById('newSlideUrl').value.trim();
    if(!u) return;
    store.hero.slides.push(u); saveStore(); renderHero(); adminHero(); toast('Slide added','ok');
  };
  window.__delHeroStat = i => { store.hero.stats.splice(i,1); saveStore(); adminHero(); };
  window.__delSlide = i => { store.hero.slides.splice(i,1); saveStore(); renderHero(); adminHero(); };
}

/* ── Services ── */
function adminServices(){
  adminMain.innerHTML = `
    <div class="admin-panel active">
      <h2>Services</h2>
      <p class="desc">Add, edit, delete and reorder the services shown on the site.</p>
      ${store.services.map((s,i)=>`
        <div class="admin-card">
          <h3><span><i class="fas ${esc(s.icon)}" style="color:var(--accent);margin-right:.5rem"></i>${esc(s.title)}
            <span class="svc-toggle-badge ${s.enabled===false?'off':'on'}">${s.enabled===false?'Disabled':'Live'}</span></span>
            <span class="admin-row-actions">
              <button class="admin-btn ${s.enabled===false?'':'ghost'} sm" onclick="__toggleSvc(${i})" title="${s.enabled===false?'Enable':'Disable'} on live site">${s.enabled===false?'<i class="fas fa-eye"></i> Enable':'<i class="fas fa-eye-slash"></i> Disable'}</button>
              <button class="admin-btn ghost sm" onclick="__mvSvc(${i},-1)"><i class="fas fa-arrow-up"></i></button>
              <button class="admin-btn ghost sm" onclick="__mvSvc(${i},1)"><i class="fas fa-arrow-down"></i></button>
              <button class="admin-btn danger sm" onclick="__delSvc(${i})">Delete</button>
            </span>
          </h3>
          <div class="admin-field-row">
            <div class="admin-field"><label>Title</label><input data-svc-f="title" data-i="${i}" value="${esc(s.title)}"></div>
            <div class="admin-field"><label>Icon (Font Awesome class)</label><input data-svc-f="icon" data-i="${i}" value="${esc(s.icon)}"></div>
          </div>
          <div class="admin-field"><label>Short Description</label><textarea data-svc-f="desc" data-i="${i}">${esc(s.desc)}</textarea></div>
          <div class="admin-field"><label>Image URL</label><input data-svc-f="img" data-i="${i}" value="${esc(s.img)}"></div>
          <div class="admin-field"><label>Long Description (modal)</label><textarea data-svc-f="long" data-i="${i}" style="min-height:120px">${esc(s.long)}</textarea></div>
          <div class="admin-field"><label>Features (one per line)</label><textarea data-svc-f="features" data-i="${i}" style="min-height:110px">${esc(s.features.join('\n'))}</textarea></div>
        </div>`).join('')}
      <button class="admin-add-btn" id="addSvc"><i class="fas fa-plus"></i> Add Service</button>
      <button class="admin-btn" id="saveSvc" style="display:block;margin-top:1rem">Save Services</button>
    </div>`;
  document.getElementById('saveSvc').onclick = ()=>{
    document.querySelectorAll('[data-svc-f]').forEach(el => {
      const i = +el.dataset.i; const f = el.dataset.svcF;
      if(f === 'features') store.services[i].features = el.value.split('\n').filter(x=>x.trim());
      else store.services[i][f] = el.value;
    });
    saveStore(); renderServices(); toast('Services saved','ok');
  };
  document.getElementById('addSvc').onclick = ()=>{
    store.services.push({icon:'fa-star',title:'New Service',desc:'Short description.',img:'https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&q=80',long:'Long description of the service.',features:['Feature 1','Feature 2']});
    saveStore(); adminServices();
  };
  window.__delSvc = i => { if(confirm('Delete this service?')){ store.services.splice(i,1); saveStore(); renderServices(); adminServices(); }};
  window.__mvSvc = (i,d)=>{ const j=i+d; if(j<0||j>=store.services.length) return; const [x]=store.services.splice(i,1); store.services.splice(j,0,x); saveStore(); renderServices(); adminServices(); };
  window.__toggleSvc = i => {
    const s = store.services[i];
    if(!s) return;
    s.enabled = (s.enabled === false);           // flip: absent/true -> false, false -> true
    if(s.enabled === true) delete s.enabled;     // keep the store tidy — true is the default
    saveStore();
    renderServices();
    adminServices();
    toast(s.enabled === false ? 'Service disabled — hidden from live site' : 'Service enabled — live on site','ok');
  };
}

/* ── Portfolio ── */
function adminPortfolio(){
  adminMain.innerHTML = `
    <div class="admin-panel active">
      <h2>Portfolio</h2>
      <p class="desc">Portfolio cards linked to case‑study PDFs.</p>
      ${store.portfolio.map((p,i)=>`
        <div class="admin-card">
          <h3><span>${esc(p.title)}</span>
            <span class="admin-row-actions">
              <button class="admin-btn ghost sm" onclick="__mvPort(${i},-1)"><i class="fas fa-arrow-up"></i></button>
              <button class="admin-btn ghost sm" onclick="__mvPort(${i},1)"><i class="fas fa-arrow-down"></i></button>
              <button class="admin-btn danger sm" onclick="__delPort(${i})">Delete</button>
            </span>
          </h3>
          <div class="admin-field-row">
            <div class="admin-field"><label>Title</label><input data-port-f="title" data-i="${i}" value="${esc(p.title)}"></div>
            <div class="admin-field"><label>Tag</label><input data-port-f="tag" data-i="${i}" value="${esc(p.tag)}"></div>
          </div>
          <div class="admin-field"><label>Image URL</label><input data-port-f="img" data-i="${i}" value="${esc(p.img)}"></div>
          <div class="admin-field"><label>PDF URL</label><input data-port-f="pdf" data-i="${i}" value="${esc(p.pdf)}"></div>
        </div>`).join('')}
      <button class="admin-add-btn" id="addPort"><i class="fas fa-plus"></i> Add Portfolio Item</button>
      <button class="admin-btn" id="savePort" style="display:block;margin-top:1rem">Save Portfolio</button>
    </div>`;
  document.getElementById('savePort').onclick = ()=>{
    document.querySelectorAll('[data-port-f]').forEach(el => {
      const i = +el.dataset.i; const f = el.dataset.portF;
      store.portfolio[i][f] = el.value;
    });
    saveStore(); renderPortfolio(); toast('Portfolio saved','ok');
  };
  document.getElementById('addPort').onclick = ()=>{
    store.portfolio.push({title:'New Case Study',tag:'Category',img:'https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&q=80',pdf:'https://pdflink.to/'});
    saveStore(); adminPortfolio();
  };
  window.__delPort = i => { if(confirm('Delete?')){ store.portfolio.splice(i,1); saveStore(); renderPortfolio(); adminPortfolio(); }};
  window.__mvPort = (i,d)=>{ const j=i+d; if(j<0||j>=store.portfolio.length) return; const [x]=store.portfolio.splice(i,1); store.portfolio.splice(j,0,x); saveStore(); renderPortfolio(); adminPortfolio(); };
}

/* ── Reviews ── */
function adminReviews(){
  adminMain.innerHTML = `
    <div class="admin-panel active">
      <h2>Customer Reviews</h2>
      <p class="desc">Manage the auto‑sliding review marquee.</p>
      ${store.reviews.map((r,i)=>`
        <div class="admin-card">
          <h3><span>${esc(r.name)}</span>
            <span class="admin-row-actions">
              <button class="admin-btn ghost sm" onclick="__mvRev(${i},-1)"><i class="fas fa-arrow-up"></i></button>
              <button class="admin-btn ghost sm" onclick="__mvRev(${i},1)"><i class="fas fa-arrow-down"></i></button>
              <button class="admin-btn danger sm" onclick="__delRev(${i})">Delete</button>
            </span>
          </h3>
          <div class="admin-field-row">
            <div class="admin-field"><label>Name</label><input data-rev-f="name" data-i="${i}" value="${esc(r.name)}"></div>
            <div class="admin-field"><label>Role/Industry</label><input data-rev-f="role" data-i="${i}" value="${esc(r.role)}"></div>
          </div>
          <div class="admin-field"><label>Stars (1–5)</label><input data-rev-f="stars" data-i="${i}" type="number" min="1" max="5" value="${r.stars}"></div>
          <div class="admin-field"><label>Review Body</label><textarea data-rev-f="body" data-i="${i}">${esc(r.body)}</textarea></div>
        </div>`).join('')}
      <button class="admin-add-btn" id="addRev"><i class="fas fa-plus"></i> Add Review</button>
      <button class="admin-btn" id="saveRev" style="display:block;margin-top:1rem">Save Reviews</button>
    </div>`;
  document.getElementById('saveRev').onclick = ()=>{
    document.querySelectorAll('[data-rev-f]').forEach(el => {
      const i = +el.dataset.i; const f = el.dataset.revF;
      store.reviews[i][f] = f==='stars' ? Math.max(1,Math.min(5,+el.value)) : el.value;
    });
    saveStore(); renderReviews(); toast('Reviews saved','ok');
  };
  document.getElementById('addRev').onclick = ()=>{
    store.reviews.push({name:'New Client',role:'Industry',stars:5,body:'Great work.'});
    saveStore(); adminReviews();
  };
  window.__delRev = i => { if(confirm('Delete?')){ store.reviews.splice(i,1); saveStore(); renderReviews(); adminReviews(); }};
  window.__mvRev = (i,d)=>{ const j=i+d; if(j<0||j>=store.reviews.length) return; const [x]=store.reviews.splice(i,1); store.reviews.splice(j,0,x); saveStore(); renderReviews(); adminReviews(); };
}

/* ── Blog ── */
function adminBlog(){
  adminMain.innerHTML = `
    <div class="admin-panel active">
      <h2>Blog</h2>
      <p class="desc">Manage blog articles (HTML supported in body).</p>
      ${store.blog.map((b,i)=>`
        <div class="admin-card">
          <h3><span>${esc(b.title)}</span>
            <span class="admin-row-actions">
              <button class="admin-btn danger sm" onclick="__delBlog(${i})">Delete</button>
            </span>
          </h3>
          <div class="admin-field-row">
            <div class="admin-field"><label>Title</label><input data-blog-f="title" data-i="${i}" value="${esc(b.title)}"></div>
            <div class="admin-field"><label>Tag / Read Time</label><input data-blog-f="tag" data-i="${i}" value="${esc(b.tag)}"></div>
          </div>
          <div class="admin-field"><label>Cover Image URL</label><input data-blog-f="img" data-i="${i}" value="${esc(b.img)}"></div>
          <div class="admin-field"><label>Body (HTML)</label><textarea data-blog-f="body" data-i="${i}" style="min-height:180px">${esc(b.body)}</textarea></div>
        </div>`).join('')}
      <button class="admin-add-btn" id="addBlog"><i class="fas fa-plus"></i> Add Article</button>
      <button class="admin-btn" id="saveBlog" style="display:block;margin-top:1rem">Save Blog</button>
    </div>`;
  document.getElementById('saveBlog').onclick = ()=>{
    document.querySelectorAll('[data-blog-f]').forEach(el => {
      const i = +el.dataset.i; const f = el.dataset.blogF;
      store.blog[i][f] = el.value;
    });
    saveStore(); renderBlog(); toast('Blog saved','ok');
  };
  document.getElementById('addBlog').onclick = ()=>{
    store.blog.push({title:'New Article',tag:'Category · 5 min',img:'https://images.unsplash.com/photo-1499750310107-5fef28a66643?w=800&q=80',body:'<p>Article content goes here.</p>'});
    saveStore(); adminBlog();
  };
  window.__delBlog = i => { if(confirm('Delete?')){ store.blog.splice(i,1); saveStore(); renderBlog(); adminBlog(); }};
}

/* ── FAQ ── */
function adminFAQ(){
  adminMain.innerHTML = `
    <div class="admin-panel active">
      <h2>FAQ</h2>
      <p class="desc">Manage the FAQ list.</p>
      ${store.faq.map((f,i)=>`
        <div class="admin-card">
          <h3><span>${esc(f.q).slice(0,60)}</span>
            <span class="admin-row-actions">
              <button class="admin-btn ghost sm" onclick="__mvFaq(${i},-1)"><i class="fas fa-arrow-up"></i></button>
              <button class="admin-btn ghost sm" onclick="__mvFaq(${i},1)"><i class="fas fa-arrow-down"></i></button>
              <button class="admin-btn danger sm" onclick="__delFaq(${i})">Delete</button>
            </span>
          </h3>
          <div class="admin-field"><label>Question</label><input data-faq-f="q" data-i="${i}" value="${esc(f.q)}"></div>
          <div class="admin-field"><label>Answer</label><textarea data-faq-f="a" data-i="${i}">${esc(f.a)}</textarea></div>
        </div>`).join('')}
      <button class="admin-add-btn" id="addFaq"><i class="fas fa-plus"></i> Add FAQ</button>
      <button class="admin-btn" id="saveFaq" style="display:block;margin-top:1rem">Save FAQ</button>
    </div>`;
  document.getElementById('saveFaq').onclick = ()=>{
    document.querySelectorAll('[data-faq-f]').forEach(el => {
      const i = +el.dataset.i; const f = el.dataset.faqF;
      store.faq[i][f] = el.value;
    });
    saveStore(); renderFAQ(); toast('FAQ saved','ok');
  };
  document.getElementById('addFaq').onclick = ()=>{
    store.faq.push({q:'New Question',a:'Answer.'}); saveStore(); adminFAQ();
  };
  window.__delFaq = i => { store.faq.splice(i,1); saveStore(); renderFAQ(); adminFAQ(); };
  window.__mvFaq = (i,d)=>{ const j=i+d; if(j<0||j>=store.faq.length) return; const [x]=store.faq.splice(i,1); store.faq.splice(j,0,x); saveStore(); renderFAQ(); adminFAQ(); };
}

/* ── About ── */
function adminAbout(){
  adminMain.innerHTML = `
    <div class="admin-panel active">
      <h2>About Us</h2>
      <p class="desc">Edit the About section content.</p>
      <div class="admin-card">
        <div class="admin-field"><label>About Text (separate paragraphs with blank line)</label><textarea id="aboutTxtI" style="min-height:260px">${esc(store.about.text)}</textarea></div>
        <button class="admin-btn" id="saveAbout">Save About</button>
      </div>
      <div class="admin-card">
        <h3>Legal — Privacy Policy (HTML)</h3>
        <textarea id="privacyI" style="min-height:220px">${esc(store.privacy)}</textarea>
        <button class="admin-btn" id="savePrivacy" style="margin-top:.7rem">Save Privacy Policy</button>
      </div>
      <div class="admin-card">
        <h3>Legal — Terms & Conditions (HTML)</h3>
        <textarea id="termsI" style="min-height:220px">${esc(store.terms)}</textarea>
        <button class="admin-btn" id="saveTerms" style="margin-top:.7rem">Save Terms</button>
      </div>`;
  document.getElementById('saveAbout').onclick = ()=>{ store.about.text = document.getElementById('aboutTxtI').value; saveStore(); renderAbout(); toast('About saved','ok'); };
  document.getElementById('savePrivacy').onclick = ()=>{ store.privacy = document.getElementById('privacyI').value; saveStore(); toast('Privacy saved','ok'); };
  document.getElementById('saveTerms').onclick = ()=>{ store.terms = document.getElementById('termsI').value; saveStore(); toast('Terms saved','ok'); };
}

/* ── Ad Manager ── */
function adminAds(){
  const a = store.ads;
  adminMain.innerHTML = `
    <div class="admin-panel active">
      <h2>Advertisement Manager</h2>
      <p class="desc">Upload an image or video ad, schedule display timing, and enable it live.</p>
      <div class="admin-card">
        <div class="admin-field-row">
          <div class="admin-field"><label>Enabled</label>
            <select id="adEn"><option value="true" ${a.enabled?'selected':''}>Yes — display on site</option><option value="false" ${!a.enabled?'selected':''}>No — disabled</option></select>
          </div>
          <div class="admin-field"><label>Type</label>
            <select id="adType"><option value="image" ${a.type==='image'?'selected':''}>Image</option><option value="video" ${a.type==='video'?'selected':''}>Video</option></select>
          </div>
        </div>
        <div class="admin-field"><label>Ad URL (image or video URL)</label><input id="adUrl" value="${esc(a.url)}" placeholder="https://example.com/ad.jpg"></div>
        <p style="font-size:.75rem;color:#7a7a80;margin:-.4rem 0 .9rem">Or upload from device (converts to embedded data URL, stored locally):</p>
        <div class="upload-drop" id="adDrop"><i class="fas fa-cloud-arrow-up"></i><p>Drop image/video here or click to browse</p><small>Max ~5 MB — larger files, host externally and paste URL above</small></div>
        <input type="file" id="adFile" accept="image/*,video/*" style="display:none">
        <div class="admin-field-row">
          <div class="admin-field"><label>Display Delay (seconds after page load)</label><input id="adDelay" type="number" min="2" value="${a.delay}"></div>
          <div class="admin-field"><label>Display Duration (seconds)</label><input id="adDuration" type="number" min="1" value="${a.duration}"></div>
        </div>
        <div class="admin-field-row">
          <div class="admin-field"><label>Closable by User</label>
            <select id="adClose"><option value="true" ${a.closable?'selected':''}>Yes</option><option value="false" ${!a.closable?'selected':''}>No</option></select>
          </div>
          <div class="admin-field"><label>Test Now</label>
            <button class="admin-btn ghost" id="adTest" style="width:100%">Preview Ad Now</button>
          </div>
        </div>
        <button class="admin-btn" id="adSave">Save & Publish</button>
      </div>`;
  const drop = document.getElementById('adDrop');
  const fileI = document.getElementById('adFile');
  drop.onclick = ()=> fileI.click();
  ['dragenter','dragover'].forEach(e => drop.addEventListener(e, ev => { ev.preventDefault(); drop.classList.add('drag'); }));
  ['dragleave','drop'].forEach(e => drop.addEventListener(e, ev => { ev.preventDefault(); drop.classList.remove('drag'); }));
  drop.addEventListener('drop', ev => { if(ev.dataTransfer.files[0]) handleAdFile(ev.dataTransfer.files[0]); });
  fileI.onchange = () => { if(fileI.files[0]) handleAdFile(fileI.files[0]); };
  function handleAdFile(f){
    if(f.size > 5*1024*1024){ toast('File too large — max 5 MB','err'); return; }
    const r = new FileReader();
    r.onload = () => { document.getElementById('adUrl').value = r.result; document.getElementById('adType').value = f.type.startsWith('video')?'video':'image'; };
    r.readAsDataURL(f);
  }
  document.getElementById('adTest').onclick = ()=>{
    const preview = {
      enabled:true,
      type: document.getElementById('adType').value,
      url: document.getElementById('adUrl').value,
      delay:0,
      duration:+document.getElementById('adDuration').value||5,
      closable: document.getElementById('adClose').value==='true'
    };
    const backup = store.ads;
    store.ads = preview;
    showAd();
    setTimeout(()=>{ store.ads = backup; }, 500);
  };
  document.getElementById('adSave').onclick = ()=>{
    store.ads = {
      enabled: document.getElementById('adEn').value === 'true',
      type: document.getElementById('adType').value,
      url: document.getElementById('adUrl').value.trim(),
      delay: +document.getElementById('adDelay').value || 30,
      duration: +document.getElementById('adDuration').value || 8,
      closable: document.getElementById('adClose').value === 'true'
    };
    saveStore(); scheduleAd(); toast('Ad settings saved','ok');
  };
}

/* ── Chatbot ── */
function adminChatbot(){
  adminMain.innerHTML = `
    <div class="admin-panel active">
      <h2>Chatbot Content</h2>
      <p class="desc">Edit greetings and keyword‑based auto replies.</p>
      <div class="admin-card">
        <div class="admin-field"><label>Greetings (one per line, shown in order at chat start)</label><textarea id="cbG" style="min-height:110px">${esc(store.chatbot.greetings.join('\n'))}</textarea></div>
      </div>
      <div class="admin-card">
        <h3>Auto Replies (keyword → reply)</h3>
        ${Object.entries(store.chatbot.replies).map(([k,v],i)=>`
          <div class="admin-field-row" style="align-items:start">
            <input class="cbk" data-k="${esc(k)}" value="${esc(k)}" placeholder="Keyword">
            <textarea class="cbv" data-k="${esc(k)}" style="min-height:60px">${esc(v)}</textarea>
          </div>`).join('')}
        <div class="admin-field-row" style="margin-top:.6rem">
          <input id="newCbK" placeholder="New keyword">
          <input id="newCbV" placeholder="New reply">
        </div>
        <button class="admin-btn ghost" id="addCb">Add Reply</button>
      </div>
      <button class="admin-btn" id="saveCb" style="margin-top:1rem">Save Chatbot</button>`;
  document.getElementById('saveCb').onclick = ()=>{
    store.chatbot.greetings = document.getElementById('cbG').value.split('\n').filter(x=>x.trim());
    const map = {};
    document.querySelectorAll('.cbk').forEach(el => {
      const oldK = el.dataset.k;
      const newK = el.value.trim();
      const v = document.querySelector('.cbv[data-k="'+oldK+'"]').value;
      if(newK) map[newK] = v;
    });
    store.chatbot.replies = map;
    saveStore(); toast('Chatbot saved','ok');
  };
  document.getElementById('addCb').onclick = ()=>{
    const k = document.getElementById('newCbK').value.trim();
    const v = document.getElementById('newCbV').value.trim();
    if(!k || !v) return;
    store.chatbot.replies[k] = v;
    saveStore(); adminChatbot();
  };
}

/* ── Contact & Social ── */
function adminContact(){
  const c = store.contact;
  adminMain.innerHTML = `
    <div class="admin-panel active">
      <h2>Contact & Social</h2>
      <p class="desc">Contact details and social links. Form submissions are always delivered to the Email address below.</p>
      <div class="admin-card">
        <div class="admin-field"><label>Email (all form submissions go here)</label><input id="cEmail" value="${esc(c.email)}"></div>
        <div class="admin-field-row">
          <div class="admin-field"><label>Phone 1</label><input id="cP1" value="${esc(c.p1)}"></div>
          <div class="admin-field"><label>Phone 2</label><input id="cP2" value="${esc(c.p2)}"></div>
        </div>
        <div class="admin-field"><label>Address</label><input id="cAddr" value="${esc(c.addr)}"></div>
      </div>
      <div class="admin-card">
        <h3>Social Links</h3>
        <div class="admin-field"><label>Facebook URL</label><input id="cFb" value="${esc(c.fb)}"></div>
        <div class="admin-field"><label>Instagram URL</label><input id="cIg" value="${esc(c.ig)}"></div>
        <div class="admin-field"><label>X (Twitter) URL</label><input id="cX" value="${esc(c.x)}"></div>
        <div class="admin-field"><label>WhatsApp URL</label><input id="cWa" value="${esc(c.wa)}"></div>
      </div>
      <button class="admin-btn" id="saveContact">Save Contact</button>`;
  document.getElementById('saveContact').onclick = ()=>{
    store.contact = {
      email: document.getElementById('cEmail').value,
      p1: document.getElementById('cP1').value,
      p2: document.getElementById('cP2').value,
      addr: document.getElementById('cAddr').value,
      fb: document.getElementById('cFb').value,
      ig: document.getElementById('cIg').value,
      x: document.getElementById('cX').value,
      wa: document.getElementById('cWa').value
    };
    saveStore(); renderContact(); toast('Contact saved','ok');
  };
}

/* ── SEO ── */
function adminSEO(){
  adminMain.innerHTML = `
    <div class="admin-panel active">
      <h2>SEO / Metadata</h2>
      <p class="desc">Search engine visibility and shareable metadata.</p>
      <div class="admin-card">
        <div class="admin-field"><label>Page Title</label><input id="mTitle" value="${esc(store.meta.title)}"></div>
        <div class="admin-field"><label>Meta Description</label><textarea id="mDesc">${esc(store.meta.description)}</textarea></div>
        <div class="admin-field"><label>Keywords (comma‑separated)</label><input id="mKw" value="${esc(store.meta.keywords)}"></div>
        <button class="admin-btn" id="saveMeta">Save SEO</button>
      </div>`;
  document.getElementById('saveMeta').onclick = ()=>{
    store.meta.title = document.getElementById('mTitle').value;
    store.meta.description = document.getElementById('mDesc').value;
    store.meta.keywords = document.getElementById('mKw').value;
    saveStore(); renderMeta(); toast('SEO saved','ok');
  };
}

/* ── Navigation ── */
function adminNav(){
  adminMain.innerHTML = `
    <div class="admin-panel active">
      <h2>Navigation</h2>
      <p class="desc">Add, edit, delete or reorder navigation links.</p>
      ${store.nav.map((n,i)=>`
        <div class="admin-list-item">
          <span class="li-drag"><i class="fas fa-grip-vertical"></i></span>
          <div class="li-info">
            <input class="nav-l" data-i="${i}" value="${esc(n.label)}" placeholder="Label" style="margin-bottom:.35rem">
            <input class="nav-h" data-i="${i}" value="${esc(n.href)}" placeholder="Href (#section)">
          </div>
          <div class="admin-row-actions">
            <button class="admin-btn ghost sm" onclick="__mvNav(${i},-1)"><i class="fas fa-arrow-up"></i></button>
            <button class="admin-btn ghost sm" onclick="__mvNav(${i},1)"><i class="fas fa-arrow-down"></i></button>
            <button class="admin-btn danger sm" onclick="__delNav(${i})">Delete</button>
          </div>
        </div>`).join('')}
      <button class="admin-add-btn" id="addNav"><i class="fas fa-plus"></i> Add Link</button>
      <button class="admin-btn" id="saveNav" style="display:block;margin-top:1rem">Save Navigation</button>`;
  document.getElementById('saveNav').onclick = ()=>{
    document.querySelectorAll('.nav-l').forEach((el,i)=>{
      store.nav[i].label = el.value;
      store.nav[i].href = document.querySelector(`.nav-h[data-i="${i}"]`).value;
    });
    saveStore(); renderNav(); toast('Nav saved','ok');
  };
  document.getElementById('addNav').onclick = ()=>{
    store.nav.push({label:'New', href:'#'}); saveStore(); adminNav();
  };
  window.__delNav = i => { store.nav.splice(i,1); saveStore(); renderNav(); adminNav(); };
  window.__mvNav = (i,d)=>{ const j=i+d; if(j<0||j>=store.nav.length) return; const [x]=store.nav.splice(i,1); store.nav.splice(j,0,x); saveStore(); renderNav(); adminNav(); };
}

/* ── Footer ── */
function adminFooter(){
  adminMain.innerHTML = `
    <div class="admin-panel active">
      <h2>Footer & Copyright</h2>
      <div class="admin-card">
        <div class="admin-field"><label>Footer Description</label><textarea id="fAbout">${esc(store.footer.about)}</textarea></div>
        <div class="admin-field"><label>Copyright Line</label><input id="fCopy" value="${esc(store.footer.copyright)}"></div>
        <button class="admin-btn" id="saveFtr">Save Footer</button>
      </div>`;
  document.getElementById('saveFtr').onclick = ()=>{
    store.footer.about = document.getElementById('fAbout').value;
    store.footer.copyright = document.getElementById('fCopy').value;
    saveStore(); renderFooter(); toast('Footer saved','ok');
  };
}

/* ── Form submissions ── */
function adminForms(){
  const subs = JSON.parse(localStorage.getItem('bentzen_submissions')||'[]');
  adminMain.innerHTML = `
    <div class="admin-panel active">
      <h2>Form Submissions</h2>
      <p class="desc">All inquiries submitted through the site's contact form (also delivered to your inbox in real time).</p>
      ${subs.length ? subs.map((s,i)=>`
        <div class="admin-card">
          <h3><span>${esc(s.name)} — ${esc(s.service)}</span>
            <span class="admin-row-actions">
              <span style="font-size:.7rem;color:#7a7a80">${new Date(s.ts).toLocaleString()}</span>
              <button class="admin-btn danger sm" onclick="__delSub(${i})">Delete</button>
            </span>
          </h3>
          <div style="font-size:.85rem;color:#c8c8ce;line-height:1.75">
            <div><strong style="color:#fff">Email:</strong> <a href="mailto:${esc(s.email)}" style="color:var(--accent)">${esc(s.email)}</a></div>
            <div><strong style="color:#fff">Phone:</strong> ${esc(s.phone||'—')}</div>
            <div style="margin-top:.7rem"><strong style="color:#fff">Message:</strong><br>${esc(s.message)}</div>
          </div>
        </div>`).join('') : '<div class="admin-card"><p style="color:#7a7a80">No submissions yet.</p></div>'}
      ${subs.length ? '<button class="admin-btn danger" id="clearSubs">Clear All Submissions</button>' : ''}`;
  window.__delSub = i => {
    const s = JSON.parse(localStorage.getItem('bentzen_submissions')||'[]');
    s.splice(i,1);
    localStorage.setItem('bentzen_submissions', JSON.stringify(s));
    adminForms();
  };
  const cs = document.getElementById('clearSubs');
  if(cs) cs.onclick = ()=>{ if(confirm('Clear all?')){ localStorage.setItem('bentzen_submissions','[]'); adminForms(); }};
}


/* ── Service Logo (global icon replacing per-service Font Awesome icon) ── */
function adminServiceLogo(){
  const gl = store.serviceLogo || {enabled:false,url:''};
  adminMain.innerHTML = `
    <div class="admin-panel active">
      <h2>Service Logo</h2>
      <p class="desc">Set a single global logo image that will be shown on the small circular badge of <strong>every</strong> service card, replacing the per-service Font Awesome icon. Paste an image URL <em>or</em> upload a file (stored as a data URL and synced live).</p>
      <div class="admin-card">
        <h3>Preview</h3>
        <div style="display:flex;gap:1.2rem;align-items:center;padding:1rem;background:#08080a;border:1px solid #1e1e24;border-radius:2px">
          <div class="svc-icon has-img" style="position:static;width:64px;height:64px;border:1px solid var(--border-strong);border-radius:50%;overflow:hidden;background:rgba(10,10,10,.9);display:flex;align-items:center;justify-content:center">
            ${gl.url ? `<img src="${esc(gl.url)}" style="width:100%;height:100%;object-fit:cover">` : '<i class="fas fa-image" style="color:var(--accent);font-size:1.4rem"></i>'}
          </div>
          <div>
            <div style="font-size:.85rem;color:#f0ece4">${gl.enabled ? 'Enabled — live on every service card' : 'Disabled — service cards use per-service Font Awesome icons'}</div>
            <div style="font-size:.7rem;color:#7a7a80;margin-top:.3rem">${gl.url ? 'Image set' : 'No image set yet'}</div>
          </div>
        </div>
      </div>
      <div class="admin-card">
        <div class="toggle-row">
          <div class="t-info">
            <div class="t-name">Enable global service logo</div>
            <div class="t-desc">When ON, the image below replaces the small icon on every service card. When OFF, each service uses its own Font Awesome icon.</div>
          </div>
          <div class="toggle-switch ${gl.enabled?'on':''}" id="slEnabled"></div>
        </div>
      </div>
      <div class="admin-card">
        <h3>Image URL</h3>
        <div class="admin-field"><label>Paste image link (https://…)</label><input id="slUrl" value="${esc(gl.url||'')}" placeholder="https://example.com/logo.png"></div>
        <label class="upload-drop" for="slFile">
          <i class="fas fa-cloud-arrow-up" style="margin-right:.4rem"></i>
          or click here to upload from your device (PNG / JPG / SVG · &lt; 500 KB recommended)
          <input type="file" id="slFile" accept="image/*">
        </label>
        <div id="slFileMsg" style="font-size:.7rem;color:#7a7a80;margin-top:.5rem"></div>
      </div>
      <button class="admin-btn" id="slSave">Save & Publish</button>
      <button class="admin-btn ghost" id="slClear" style="margin-left:.5rem">Clear Image</button>
    </div>`;
  const tog = document.getElementById('slEnabled');
  tog.onclick = ()=> tog.classList.toggle('on');
  document.getElementById('slFile').onchange = e => {
    const file = e.target.files[0];
    if(!file) return;
    if(file.size > 700 * 1024){
      document.getElementById('slFileMsg').textContent = '⚠ File larger than 700 KB — Firebase Realtime DB imposes a per-record size limit. Prefer hosting the image and pasting its URL.';
    }
    const r = new FileReader();
    r.onload = ()=>{
      document.getElementById('slUrl').value = r.result;
      document.getElementById('slFileMsg').textContent = '✓ Loaded ' + file.name + ' (' + Math.round(file.size/1024) + ' KB) — click Save & Publish to apply.';
    };
    r.readAsDataURL(file);
  };
  document.getElementById('slSave').onclick = ()=>{
    store.serviceLogo = {
      enabled: document.getElementById('slEnabled').classList.contains('on'),
      url: document.getElementById('slUrl').value.trim()
    };
    saveStore(); renderServices(); toast('Service logo saved — live on every device','ok');
  };
  document.getElementById('slClear').onclick = ()=>{
    if(!confirm('Clear the service logo image?')) return;
    store.serviceLogo = {enabled:false, url:''};
    saveStore(); renderServices(); adminServiceLogo();
  };
}

/* ── Design (colors / fonts / motion / VFX / animations) ── */
function adminDesign(){
  const d = store.design || {};
  const c = d.colors || {}, ft = d.fonts || {}, m = d.motion || {};
  const colorFields = [
    ['bg','Background'],['bg2','Background 2'],['fg','Foreground / Text'],
    ['muted','Muted Text'],['accent','Accent (Primary)'],['accent2','Accent Highlight'],
    ['accentDeep','Accent Deep'],['border','Border'],['borderStrong','Border Strong'],
    ['success','Success'],['danger','Danger'],['warn','Warning']
  ];
  const fontChoices = [
    "'DM Sans', sans-serif","'Inter', sans-serif","'Cormorant Garamond', serif",
    "'Playfair Display', serif","'Space Grotesk', sans-serif","'JetBrains Mono', monospace",
    "'Poppins', sans-serif","'Montserrat', sans-serif","system-ui, sans-serif"
  ];
  const fSel = (name, val) =>
    `<select id="${name}">${fontChoices.map(o=>`<option ${o===val?'selected':''} value="${esc(o)}">${esc(o)}</option>`).join('')}</select>`;
  adminMain.innerHTML = `
    <div class="admin-panel active">
      <h2>Design · Colors · VFX · Motion</h2>
      <p class="desc">Everything below is applied instantly to the live site on every visitor's device the moment you click Save.</p>

      <div class="admin-card">
        <h3>Color Palette</h3>
        <div class="color-grid">
          ${colorFields.map(([k,label])=>{
            const v = c[k]||'';
            // input[type=color] only accepts #rrggbb — sniff & fall back to text-only.
            const hex = /^#([0-9a-f]{3}|[0-9a-f]{6})$/i.test(v) ? v : '';
            return `<div class="color-cell">
              <label>${label}</label>
              <div class="cc-row">
                <input type="color" data-color-k="${k}-c" value="${hex||'#000000'}" ${hex?'':'disabled'} title="${hex?'':'RGBA / non-hex — edit as text →'}">
                <input type="text" data-color-k="${k}" value="${esc(v)}" placeholder="#hex or rgba()">
              </div>
            </div>`;
          }).join('')}
        </div>
      </div>

      <div class="admin-card">
        <h3>Typography</h3>
        <div class="admin-field-row">
          <div class="admin-field"><label>Body font</label>${fSel('fBody', ft.body||"'DM Sans', sans-serif")}</div>
          <div class="admin-field"><label>Heading font</label>${fSel('fHead', ft.heading||"'Cormorant Garamond', serif")}</div>
        </div>
        <div class="admin-field"><label>Monospace font</label>${fSel('fMono', ft.mono||"'JetBrains Mono', monospace")}</div>
      </div>

      <div class="admin-card">
        <h3>Motion & Timing</h3>
        <div class="admin-field-row">
          <div class="admin-field">
            <label>Global animation speed (× · lower = faster)</label>
            <input id="mSpeed" type="number" step="0.05" min="0.1" max="4" value="${m.globalSpeed||1}">
          </div>
          <div class="admin-field">
            <label>Hero slider interval (seconds)</label>
            <input id="mHero" type="number" step="0.5" min="1" max="30" value="${m.heroSliderSec||3}">
          </div>
          <div class="admin-field">
            <label>Reviews marquee cycle (seconds)</label>
            <input id="mRev" type="number" step="1" min="5" max="180" value="${m.revMarqueeSec||42}">
          </div>
        </div>
      </div>

      <div class="admin-card">
        <h3>Live preview swatches</h3>
        <div style="display:flex;gap:.5rem;flex-wrap:wrap">
          ${colorFields.map(([k])=>`<div style="width:38px;height:38px;border-radius:50%;background:${esc(c[k]||'#000')};border:1px solid #1e1e24" title="${esc(k)}: ${esc(c[k]||'')}"></div>`).join('')}
        </div>
      </div>

      <div style="display:flex;gap:.6rem;margin-top:1rem">
        <button class="admin-btn" id="dSave">Save & Publish</button>
        <button class="admin-btn ghost" id="dReset">Reset colors to default</button>
      </div>
    </div>`;
  // sync color picker → hex text field
  document.querySelectorAll('input[type=color][data-color-k]').forEach(el=>{
    el.oninput = ()=>{
      const k = el.dataset.colorK.replace(/-c$/,'');
      const t = document.querySelector(`input[type=text][data-color-k="${k}"]`);
      if(t) t.value = el.value;
    };
  });
  // sync hex text → color picker (only when a valid #hex)
  document.querySelectorAll('input[type=text][data-color-k]').forEach(el=>{
    el.oninput = ()=>{
      const c2 = document.querySelector(`input[type=color][data-color-k="${el.dataset.colorK}-c"]`);
      if(c2 && /^#([0-9a-f]{3}|[0-9a-f]{6})$/i.test(el.value)){ c2.disabled = false; c2.value = el.value; }
    };
  });
  document.getElementById('dSave').onclick = ()=>{
    const cols = {};
    colorFields.forEach(([k])=>{
      const t = document.querySelector(`input[type=text][data-color-k="${k}"]`);
      if(t) cols[k] = t.value.trim();
    });
    store.design = {
      colors: cols,
      fonts: {
        body:    document.getElementById('fBody').value,
        heading: document.getElementById('fHead').value,
        mono:    document.getElementById('fMono').value
      },
      motion: {
        globalSpeed:   +document.getElementById('mSpeed').value || 1,
        heroSliderSec: +document.getElementById('mHero').value  || 3,
        revMarqueeSec: +document.getElementById('mRev').value   || 42
      }
    };
    saveStore(); applyDesign();
    // restart hero slider to pick up the new interval
    if(typeof heroSlideTmr !== 'undefined' && heroSlideTmr){ clearInterval(heroSlideTmr); heroSlideTmr = null; }
    if(typeof startHeroSlider === 'function' && (store.features||{}).heroSlider !== false) startHeroSlider();
    toast('Design saved — live on every device','ok');
  };
  document.getElementById('dReset').onclick = ()=>{
    if(!confirm('Reset colors to Bentzen defaults?')) return;
    store.design = structuredClone(DEFAULTS.design);
    saveStore(); applyDesign(); adminDesign();
  };
}

/* ── Feature toggles (chatbot / cursor / VFX / animations …) ── */
function adminFeatures(){
  const f = store.features || {};
  const toggles = [
    ['customCursor','Custom cursor',    'The rose-gold ring + dot cursor that follows the pointer.'],
    ['vfx3D',       '3D VFX (Three.js)','The glass shards / wire mesh background scene.'],
    ['particles',   'Particle field',   'The floating 3D particle field.'],
    ['animations',  'CSS animations',   'All keyframe animations (loader, marquee, hover pulses…).'],
    ['transitions', 'CSS transitions',  'All hover / focus transitions across the site.'],
    ['heroSlider',  'Hero background slider','Auto-rotating hero background photos.'],
    ['loader',      'Intro loader',     'The animated intro loader screen that plays on page load.'],
    ['chatbot',     'Chatbot',          'The floating chat button + panel in the bottom-right.'],
    ['grain',       'Film grain overlay','Subtle grain texture layered over the page.'],
    ['glowSpots',   'Ambient glow blobs','Soft coloured glow spots in the corners.']
  ];
  adminMain.innerHTML = `
    <div class="admin-panel active">
      <h2>Feature Toggles</h2>
      <p class="desc">Turn top-level effects on or off. Changes are pushed live to every visitor on every device the moment you save.</p>
      <div class="admin-card">
        ${toggles.map(([k,name,desc])=>`
          <div class="toggle-row">
            <div class="t-info"><div class="t-name">${name}</div><div class="t-desc">${desc}</div></div>
            <div class="toggle-switch ${f[k]!==false?'on':''}" data-feat="${k}"></div>
          </div>`).join('')}
      </div>
      <button class="admin-btn" id="fSave">Save & Publish</button>
      <button class="admin-btn ghost" id="fAllOn" style="margin-left:.4rem">All On</button>
      <button class="admin-btn ghost" id="fAllOff" style="margin-left:.4rem">All Off</button>
    </div>`;
  adminMain.querySelectorAll('[data-feat]').forEach(el=>{
    el.onclick = ()=> el.classList.toggle('on');
  });
  document.getElementById('fSave').onclick = ()=>{
    const next = {};
    adminMain.querySelectorAll('[data-feat]').forEach(el=>{
      next[el.dataset.feat] = el.classList.contains('on');
    });
    store.features = next;
    saveStore(); applyFeatures();
    toast('Feature toggles saved — live on every device','ok');
  };
  document.getElementById('fAllOn').onclick  = ()=> adminMain.querySelectorAll('[data-feat]').forEach(el=>el.classList.add('on'));
  document.getElementById('fAllOff').onclick = ()=> adminMain.querySelectorAll('[data-feat]').forEach(el=>el.classList.remove('on'));
}

/* ── Danger zone ── */
function adminDanger(){
  adminMain.innerHTML = `
    <div class="admin-panel active">
      <h2>Reset / Danger Zone</h2>
      <div class="admin-card">
        <h3>Reset Website Content</h3>
        <p style="color:#7a7a80;font-size:.85rem;margin-bottom:1rem">Restore all content, services, portfolio, blog, FAQ and settings to Bentzen defaults. This does <strong>not</strong> touch form submissions.</p>
        <button class="admin-btn danger" id="resetAll">Reset to Defaults</button>
      </div>
      <div class="admin-card" style="margin-top:1rem">
        <h3>Export / Import Data</h3>
        <p style="color:#7a7a80;font-size:.85rem;margin-bottom:1rem">Download all site content as JSON, or paste a JSON backup below to restore.</p>
        <div style="display:flex;gap:.6rem;flex-wrap:wrap;margin-bottom:1rem">
          <button class="admin-btn ghost" id="exportBtn">Download JSON</button>
        </div>
        <textarea id="importJson" placeholder="Paste JSON here to import…" style="min-height:120px;width:100%;padding:.7rem;background:#08080a;border:1px solid #1e1e24;color:#f0ece4;font-family:'JetBrains Mono',monospace;font-size:.75rem"></textarea>
        <button class="admin-btn" id="importBtn" style="margin-top:.7rem">Import JSON</button>
      </div>`;
  document.getElementById('resetAll').onclick = ()=>{
    if(confirm('Reset ALL content to defaults? This cannot be undone.')){
      store = structuredClone(DEFAULTS);
      saveStore(); renderAllContent(); toast('Reset complete','ok');
    }
  };
  document.getElementById('exportBtn').onclick = ()=>{
    const blob = new Blob([JSON.stringify(store,null,2)], {type:'application/json'});
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'bentzen-backup-'+new Date().toISOString().slice(0,10)+'.json';
    a.click();
    URL.revokeObjectURL(a.href);
  };
  document.getElementById('importBtn').onclick = ()=>{
    try{
      const j = JSON.parse(document.getElementById('importJson').value);
      store = {...structuredClone(DEFAULTS), ...j};
      saveStore(); renderAllContent(); toast('Imported','ok');
    }catch(e){ toast('Invalid JSON','err'); }
  };
}

/* ═══════════ 18. BOOT ═══════════════════════════════════════════ */
async function boot(){
  // 1) Hydrate from Firebase if we have a network + configured project.
  if(Bentzen.isConnected()){
    try{
      const remote = await Bentzen.fetchOnce();
      if(remote){
        _remoteEcho = true;
        store = deepMerge(structuredClone(DEFAULTS), remote);
        try{ localStorage.setItem(LS_KEY, JSON.stringify(store)); }catch(e){}
        _remoteEcho = false;
      } else {
        // First-time boot on a brand-new Firebase project: seed the DB with defaults.
        Bentzen.write(store);
      }
    }catch(e){ console.warn('[Bentzen] initial fetch failed:', e); }
  }
  // 2) Paint everything with the (possibly-remote) store.
  applyDesign();
  applyFeatures();
  renderAllContent();
  initScene();
  loop();
  checkAdminRoute();
  // 3) Listen for every future change from every other device.
  subscribeFirebase();
  // 4) Small heads-up in the sync pill so the admin knows sync is on.
  if(Bentzen.isConnected()) flashSyncPill('Live sync ON');
  else                      flashSyncPill('Local mode — configure Firebase', true);
}
boot();
// If URL path ends /admin without hash — normalise
if(location.pathname.endsWith('/admin') && location.hash !== '#admin'){
  location.hash = '#admin';
}
