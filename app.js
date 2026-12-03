const $=s=>document.querySelector(s),A=$('#app');
const I={user:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>',
lock:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>',
login:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4"/><polyline points="10 17 15 12 10 7"/><line x1="15" y1="12" x2="3" y2="12"/></svg>',
plus:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="8.5" cy="7" r="4"/><line x1="20" y1="8" x2="20" y2="14"/><line x1="23" y1="11" x2="17" y2="11"/></svg>',
shield:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>',
home:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9.5 12 3l9 6.5V20a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z"/></svg>',
search:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="7"/><line x1="21" y1="21" x2="16.5" y2="16.5"/></svg>',
add:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="5"/><line x1="12" y1="8" x2="12" y2="16"/><line x1="8" y1="12" x2="16" y2="12"/></svg>',
bell:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 8a6 6 0 1 0-12 0c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.7 21a2 2 0 0 1-3.4 0"/></svg>',
img:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="3"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="m21 15-5-5L5 21"/></svg>',
vid:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="5" width="20" height="14" rx="3"/><path d="m10 9 5 3-5 3z" fill="currentColor"/></svg>',
chat:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 11.5a8.4 8.4 0 0 1-9 8.4 9 9 0 0 1-3.9-.9L3 21l1.9-4.6A8.4 8.4 0 0 1 12 3.1a8.4 8.4 0 0 1 9 8.4z"/></svg>',
poll:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="6" y1="20" x2="6" y2="12"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="18" y1="20" x2="18" y2="15"/></svg>',
cal:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="17" rx="3"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>',
star:'<svg viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="1" stroke-linejoin="round" style="color:var(--cy);width:18px;height:18px"><path d="m12 2 3 6.6 7 .8-5.2 4.8 1.4 7L12 17.7 5.8 21.2l1.4-7L2 9.4l7-.8z"/></svg>',
menu:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>',
g:'<svg viewBox="0 0 24 24"><path fill="#4285F4" d="M23.5 12.3c0-.9-.1-1.5-.3-2.2H12v4.1h6.5c-.1 1.1-.8 2.7-2.4 3.8l3.7 2.9c2.3-2.1 3.7-5.2 3.7-8.6z"/><path fill="#34A853" d="M12 24c3.2 0 5.9-1.1 7.9-2.9l-3.7-2.9c-1 .7-2.4 1.2-4.2 1.2-3.2 0-5.9-2.1-6.8-5z"/><path fill="#FBBC05" d="M5.2 14.4c-.2-.7-.4-1.5-.4-2.4s.1-1.7.4-2.4L1.4 6.6C.5 8.4 0 10.1 0 12s.5 3.6 1.4 5.4z"/><path fill="#EA4335" d="M12 4.7c1.8 0 3 .8 3.7 1.4l3.3-3.2C17.9 1.1 15.2 0 12 0 7.3 0 3.1 2.7 1.4 6.6l3.8 3c.9-2.8 3.6-4.9 6.8-4.9z"/></svg>'};
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const BAD=/(porn|sex|xxx|Ø³ÙØ³|Ø§Ø¨Ø§Ø­|Ø¥Ø¨Ø§Ø­|ÙÙÙ)/i;
let me=null,tab=new URLSearchParams(location.search).get('tab')||'home',uview=null,busy=false,OL=new Set(),chatPeer=null,typingCh=null;
const av=(n,a,big)=>`<div class="av ${big?'big':''}">${a?`<img src="${esc(a)}">`:esc((n||'?')[0].toUpperCase())}</div>`;
const ago=t=>{const m=(Date.now()-new Date(t))/6e4;return m<1?'Ø§ÙØ¢Ù':m<60?`ÙÙØ° ${m|0} Ø¯`:m<1440?`ÙÙØ° ${m/60|0} Ø³`:`ÙÙØ° ${m/1440|0} ÙÙÙ`};
const toast=m=>{const d=document.createElement('div');d.className='toast';d.textContent=m;document.body.append(d);setTimeout(()=>d.remove(),2500)};
const guard=f=>async(...a)=>{try{await f(...a)}catch(e){toast(e.message||'Ø­ØµÙ Ø®Ø·Ø£')}};
const mtxt=s=>esc(s).replace(/@([\w\u0600-\u06FF]{3,20})/g,'<a href="#" class="mn">\u2066@$1\u2069</a>').replace(/#([\w\u0600-\u06FF_]{2,30})/g,'<a href="#" class="ht">\u2066#$1\u2069</a>');
const at=n=>'\u2066@'+esc(n)+'\u2069';
function splash(){A.innerHTML=`<div class="splash"><img class="logo-img" src="logo-header.webp" alt="ØªÙÙÙ 2"><p style="margin-top:4px;font-weight:700">ØªÙØ§ØµÙ .. Ø´Ø§Ø±Ù .. Ø§ÙØªØ´Ù</p><div class="spin"></div><p class="mut small">Ø¬Ø§Ø±Ù Ø§ÙØªØ­ÙÙÙ...</p></div>`}
function offbar(on){let b=document.getElementById('offbar');if(!on){if(b)b.remove();return}if(b)return;b=document.createElement('div');b.id='offbar';b.className='offbar';b.textContent='ÙÙÙØ´ Ø¥ÙØªØ±ÙØª â Ø§ÙØªØ·Ø¨ÙÙ ÙÙØ­Ø¯ÙØ« Ø£ÙÙ ÙØ§ Ø§ÙØ§ØªØµØ§Ù ÙØ±Ø¬Ø¹';document.body.appendChild(b)}
addEventListener('offline',()=>offbar(true));
addEventListener('online',()=>{offbar(false);toast('Ø±Ø¬Ø¹ Ø§ÙØ§ØªØµØ§Ù â')});
addEventListener('unhandledrejection',e=>{const m=e&&e.reason&&e.reason.message;if(m&&!/AbortError|Failed to fetch/i.test(m))toast(m)});
async function boot(){if(!navigator.onLine)offbar(true);if(new URLSearchParams(location.search).get('theme')=='light'||localStorage.getItem('t2_theme')=='light')document.documentElement.dataset.theme='light';
 splash();me=await DB.me();if(me){DB.online(me,s=>{OL=s});DB.touch(me);setInterval(()=>DB.touch(me),6e4);await shell();const h=location.hash.slice(1);if(h=='friends')friendsPage();else if(h=='requests')friendsPage('req');else if(h=='settings')settingsPage();else if(h=='privacy')privacyPage();else if(h=='me'){uview=null;userPage(me.id,1)}else if(h=='chats')chatsPage();else if(h.startsWith('chat='))chatPage(h.slice(5));else if(h.startsWith('story='))storyViewer(h.slice(6))}else auth();DB.onRecovery(()=>newpw());DB.onChange(()=>{if(me&&!busy){if(chatPeer&&$('#msgs'))chatPage(chatPeer);else if(['home','notif'].includes(tab)&&!uview)shell(true)}})}
function head(t,back){return`<header>${back?'<button class="btn ghost sm" id="bk">â</button>':''}<div class="logo">${t||'ØªÙÙÙ 2'}</div><div class="mut">${me?'@'+esc(me.username):''}</div></header>`}
function auth(mode='login',err=''){A.innerHTML=`<div class="hero"><img class="logo-img" src="logo-header.webp" alt="ØªÙÙÙ 2"></div>
<div class="card"><div class="tabs"><button class="btn ${mode=='login'?'':'ghost'} sm" id="m1">${I.login}Ø¯Ø®ÙÙ</button><button class="btn ${mode=='signup'?'':'ghost'} sm" id="m2">${I.plus}Ø­Ø³Ø§Ø¨ Ø¬Ø¯ÙØ¯</button></div>
${mode=='signup'?`<div class="field">${I.user}<input id="fn" placeholder="Ø§ÙØ§Ø³Ù Ø§ÙÙØ§ÙÙ" maxlength="60"></div><div class="field">${I.user}<input id="u" placeholder="Ø§Ø³Ù Ø§ÙÙØ³ØªØ®Ø¯Ù" maxlength="20"></div>`:''}<div class="field">${I.user}<input id="e" type="email" placeholder="Ø§ÙØ¥ÙÙÙÙ" dir="ltr"></div>${mode=='reset'?'':`<div class="field">${I.lock}<input id="p" type="password" placeholder="ÙÙÙØ© Ø§ÙØ³Ø± (6 Ø­Ø±ÙÙ Ø¹ÙÙ Ø§ÙØ£ÙÙ)" dir="ltr"></div>`}
${mode=='login'?`<label class="row small" style="margin-top:10px;gap:6px;justify-content:flex-start;cursor:pointer"><input type="checkbox" id="rm" checked style="width:18px;margin:0">ØªØ°ÙØ±ÙÙ</label>`:''}
<p style="color:var(--red);margin-top:8px">${esc(err)}</p><button class="btn" id="go" style="width:100%;margin-top:12px">${mode=='login'?I.login+'Ø¯Ø®ÙÙ':mode=='signup'?I.plus+'Ø¥ÙØ´Ø§Ø¡ Ø­Ø³Ø§Ø¨':'Ø¥Ø±Ø³Ø§Ù Ø±Ø§Ø¨Ø· Ø§ÙØ§Ø³ØªØ¹Ø§Ø¯Ø©'}</button>
${mode!='reset'?`<div class="or"><span>Ø£Ù</span></div><button class="btn ggl" id="gg" disabled>${I.g}<span>Ø§ÙØ¯Ø®ÙÙ Ø¨ÙØ§Ø³Ø·Ø© Ø¬ÙØ¬Ù â ÙØ±ÙØ¨Ø§Ù</span></button>`:''}
${mode=='login'?'<p class="center" style="margin-top:14px"><a href="#" id="fg">ÙØ³ÙØª ÙÙÙØ© Ø§ÙØ³Ø±Ø</a></p>':''}
<p class="small legal" style="margin-top:14px">${I.shield}<span>Ø¨Ø§ÙØªØ³Ø¬ÙÙ Ø£ÙØª ØªÙØ§ÙÙ Ø¹ÙÙ <a href="#" id="tm">Ø§ÙØ´Ø±ÙØ·</a> Ù<a href="#" id="pv">Ø§ÙØ®ØµÙØµÙØ©</a>. Ø¹ÙØ±Ù 13 Ø³ÙØ© Ø£Ù Ø£ÙØªØ±.</span></p></div>`;
 $('#m1').onclick=()=>auth('login');$('#m2').onclick=()=>auth('signup');$('#pv').onclick=e=>{e.preventDefault();legal('privacy')};$('#tm').onclick=e=>{e.preventDefault();legal('terms')};
 if($('#fg'))$('#fg').onclick=e=>{e.preventDefault();auth('reset')};
 $('#go').onclick=async()=>{try{const e=$('#e').value.trim();
  if(mode=='reset'){await DB.reset(e);return auth('login','ØªÙ Ø¥Ø±Ø³Ø§Ù Ø±Ø§Ø¨Ø· Ø§ÙØ§Ø³ØªØ¹Ø§Ø¯Ø© Ø¹ÙÙ Ø¥ÙÙÙÙÙ')}
  const p=$('#p').value;if(p.length<6)throw Error('ÙÙÙØ© Ø§ÙØ³Ø± ÙØµÙØ±Ø©');
  if(mode=='signup'){const u=$('#u').value.trim();if(!/^[\w\u0600-\u06FF]{3,20}$/.test(u))throw Error('Ø§Ø³Ù Ø§ÙÙØ³ØªØ®Ø¯Ù 3-20 Ø­Ø±Ù Ø¨Ø¯ÙÙ ÙØ³Ø§ÙØ§Øª');await DB.signup(u,e,p,$('#fn').value.trim())}else await DB.login(e,p);
  if(mode=='login'&&$('#rm')&&!$('#rm').checked)addEventListener('pagehide',()=>DB.logout(),{once:true});
  me=await DB.me();if(!me){if(mode=='signup')return auth('login','ØªÙ Ø§ÙØªØ³Ø¬ÙÙ. Ø§ÙØªØ­ Ø¥ÙÙÙÙÙ ÙØ§Ø¶ØºØ· Ø±Ø§Ø¨Ø· Ø§ÙØªØ£ÙÙØ¯ Ø«Ù Ø§Ø¯Ø®Ù');throw Error('Ø¨ÙØ§ÙØ§Øª ØºÙØ· Ø£Ù Ø§ÙØ¥ÙÙÙÙ ÙÙ ÙØ¤ÙØ¯ Ø¨Ø¹Ø¯')}tab='home';shell()}catch(x){auth(mode,x.message)}}}
function newpw(){A.innerHTML=`${head('ÙÙÙØ© Ø³Ø± Ø¬Ø¯ÙØ¯Ø©')}<div class="card"><input id="p" type="password" placeholder="ÙÙÙØ© Ø§ÙØ³Ø± Ø§ÙØ¬Ø¯ÙØ¯Ø©" dir="ltr"><button class="btn" id="go" style="width:100%;margin-top:10px">Ø­ÙØ¸</button></div>`;
 $('#go').onclick=guard(async()=>{const p=$('#p').value;if(p.length<6)throw Error('ÙÙÙØ© Ø§ÙØ³Ø± ÙØµÙØ±Ø©');await DB.setPw(p);toast('ØªÙ Ø§ÙØªØºÙÙØ±');boot()})}
const LEGAL={privacy:['Ø³ÙØ§Ø³Ø© Ø§ÙØ®ØµÙØµÙØ©',`ÙØ¬ÙØ¹: Ø§ÙØ¥ÙÙÙÙØ Ø§Ø³Ù Ø§ÙÙØ³ØªØ®Ø¯ÙØ Ø§ÙØµÙØ±Ø©Ø ÙØ¨Ø°ØªÙØ ÙÙØ´ÙØ±Ø§ØªÙ ÙØªØ¹ÙÙÙØ§ØªÙ ÙØµÙØ±ÙØ ÙØªØ´ØºÙÙ Ø§ÙØªØ·Ø¨ÙÙ ÙÙØ·.
ÙØ§ ÙØ¨ÙØ¹ Ø¨ÙØ§ÙØ§ØªÙ ÙÙØ§ ÙØ´Ø§Ø±ÙÙØ§ ÙØ¹ Ø¥Ø¹ÙØ§ÙØ§Øª.
Ø§ÙØ¨ÙØ§ÙØ§Øª ÙØ­ÙÙØ¸Ø© Ø¹ÙÙ Ø®ÙØ§Ø¯Ù Supabase.
ØªÙØ¯Ø± ØªØ¹Ø¯Ù Ø¨ÙØ§ÙØ§ØªÙ ÙØªØ­Ø°Ù ÙÙØ´ÙØ±Ø§ØªÙ ÙÙ Ø£Ù ÙÙØªØ ÙØªØ·ÙØ¨ Ø­Ø°Ù Ø­Ø³Ø§Ø¨Ù Ø¨Ø§ÙØªÙØ§ØµÙ ÙØ¹ Ø§ÙØ¥Ø¯Ø§Ø±Ø©.
Ø§ÙØµÙØ± ÙØ§ÙÙÙØ´ÙØ±Ø§Øª Ø¸Ø§ÙØ±Ø© ÙÙÙ ÙØ³ØªØ®Ø¯ÙÙ Ø§ÙÙÙØµØ©.
Ø§ÙØªØ·Ø¨ÙÙ ÙÙØ£Ø¹ÙØ§Ø± 13 Ø³ÙØ© ÙØ£ÙØ«Ø±.`],terms:['Ø§ÙØ´Ø±ÙØ· ÙØ§ÙØ£Ø­ÙØ§Ù',`Ø¨Ø§Ø³ØªØ®Ø¯Ø§ÙÙ ØªÙÙÙ 2 ØªÙØ§ÙÙ Ø¹ÙÙ Ø§ÙØ¢ØªÙ:
â¢ ÙÙÙÙØ¹ Ø§ÙÙØ­ØªÙÙ Ø§ÙØ¥Ø¨Ø§Ø­Ù Ø£Ù Ø§ÙØ¹ÙÙÙ Ø£Ù Ø§ÙÙØ³ÙØ¡ Ø£Ù Ø§ÙØªØ­Ø±ÙØ¶ Ø£Ù Ø§ÙØªÙÙØ±.
â¢ ÙÙÙÙØ¹ Ø§ÙØªØ­Ø§Ù Ø´Ø®ØµÙØ© Ø£Ù ÙØ´Ø± Ø¨ÙØ§ÙØ§Øª Ø§ÙØºÙØ± Ø£Ù ØµÙØ±ÙÙ Ø¨Ø¯ÙÙ Ø¥Ø°ÙÙÙ.
â¢ ÙÙÙÙØ¹ Ø§ÙØ§Ø­ØªÙØ§Ù ÙØ§ÙØ³Ø¨Ø§Ù ÙØ§ÙØ±ÙØ§Ø¨Ø· Ø§ÙØ¶Ø§Ø±Ø©.
â¢ Ø£ÙØª ÙØ³Ø¤ÙÙ Ø¹Ù ÙØ­ØªÙØ§Ù.
â¢ ÙÙØ¥Ø¯Ø§Ø±Ø© Ø­Ù Ø­Ø°Ù Ø£Ù ÙØ­ØªÙÙ ÙØ¥ÙÙØ§Ù Ø£Ù Ø­Ø³Ø§Ø¨ ÙØ®Ø§ÙÙ Ø¨Ø¯ÙÙ Ø¥ÙØ°Ø§Ø±.
â¢ Ø§ÙÙÙØµØ© ØªÙÙØ¯ÙÙÙ ÙÙØ§ ÙÙ Ø¨Ø¯ÙÙ Ø¶ÙØ§Ù.`]};
function legal(k){A.innerHTML=`${head(LEGAL[k][0],1)}<div class="card post-txt">${esc(LEGAL[k][1])}</div>`;$('#bk').onclick=()=>me?shell():auth()}
let meP=null,pq='';
 async function shell(keep){const ns=(await DB.notifs(me)).filter(n=>!n.seen).length,y=scrollY;const UN=await DB.unread(me).catch(()=>0);
 if(!meP)meP=await DB.profile(me,me.id).catch(()=>null);
 A.innerHTML=`<header><button class="wbtn wide" id="hb">${I.menu}</button><div class="logo">ØªÙÙÙ 2</div><div class="wsearch wide">${I.search}<input id="wq" placeholder="Ø§Ø¨Ø­Ø« Ø¨Ø§Ø³Ù Ø§ÙÙØ³ØªØ®Ø¯Ù..." value="${esc(pq)}"></div><div class="wacts wide"><button class="wbtn" id="wb">${I.bell}${ns?`<b class="badge">${ns}</b>`:''}</button><button class="wbtn avb" id="wa">${me.avatar?`<img src="${esc(me.avatar)}">`:esc((me.username||'?')[0].toUpperCase())}<i class="dot"></i></button></div><div class="mut ph">${at(me.username)}</div><button class="wbtn ph" id="ws" style="margin-inline-start:auto">${I.search}</button></header>
<div class="wrap"><aside class="rgt wide"><div class="card side" style="padding:0;overflow:hidden"><div class="mcover"></div><div class="sideb"><div class="av big" style="position:relative">${me.avatar?`<img src="${esc(me.avatar)}">`:esc((me.username||'?')[0].toUpperCase())}<i class="dot"></i></div>
 <div class="name" style="margin-top:6px;font-size:17px">${at(me.username)}</div><div class="mut" style="margin:4px 0">${esc(me.bio||'')}</div>
 <div class="stats"><div><b>${meP?meP.posts:0}</b>ÙÙØ´ÙØ±</div><div><b>${meP?meP.followers:0}</b>ÙØªØ§Ø¨Ø¹</div><div><b>${meP?meP.following:0}</b>ÙØªØ§Ø¨Ø¹</div></div>
 <div class="row" style="margin-top:10px;flex-wrap:wrap;gap:6px"><button class="btn sm" id="se">ØªØ¹Ø¯ÙÙ Ø§ÙØ¨ÙØ§ÙØ§Øª</button><button class="btn ghost sm" id="st">Ø§ÙØ´Ø±ÙØ·</button><button class="btn ghost sm" id="sp2">Ø§ÙØ®ØµÙØµÙØ©</button><button class="btn ghost sm" id="so">Ø®Ø±ÙØ¬</button></div></div></div>
 <div class="card side"><div class="name" style="display:flex;gap:6px;align-items:center">Ø§ÙÙÙØ´ÙØ±Ø§Øª Ø§ÙÙÙÙØ²Ø© ${I.star}</div><div class="mut center" style="padding:16px 0">ÙØ§ ØªÙØ¬Ø¯ ÙÙØ´ÙØ±Ø§Øª Ø¨Ø¹Ø¯.</div></div></aside>
<main id="main"></main>
<aside class="lft wide"><div class="card side center"><img class="logo-img" src="logo-header.webp" alt="ØªÙÙÙ 2" style="width:100%"><p class="mut" style="margin-top:2px">Ø´Ø§Ø±Ù ÙØ­Ø¸Ø§ØªÙ ÙØ¹ Ø£ØµØ­Ø§Ø¨Ù</p><div class="row" style="margin-top:10px;justify-content:center"><button class="btn sm" id="q1">${I.add}ÙØ´Ø±</button><button class="btn ghost sm" id="q2">Ø­Ø³Ø§Ø¨Ù</button></div><p class="small" style="margin-top:10px"><a href="#" id="q3">Ø§ÙØ´Ø±ÙØ·</a> Â· <a href="#" id="q4">Ø§ÙØ®ØµÙØµÙØ©</a></p></div></aside></div>
<nav>${[['home',I.home,'Ø§ÙØ±Ø¦ÙØ³ÙØ©'],['videos',I.vid,'ÙÙØ¯ÙÙÙØ§Øª'],['add',I.add,'ÙØ´Ø±'],['chats',I.chat,'ÙØ­Ø§Ø¯Ø«Ø§Øª'],['notif',I.bell,'Ø¥Ø´Ø¹Ø§Ø±Ø§Øª'],['me',I.user,'Ø­Ø³Ø§Ø¨Ù']].map(([k,i,l])=>`<button data-t="${k}" class="${tab==k?'on':''}"><span>${i}</span>${l}${k=='notif'&&ns?`<b class="badge">${ns}</b>`:''}${k=='chats'&&UN?`<b class="badge">${UN}</b>`:''}</button>`).join('')}</nav>`;
 document.querySelectorAll('nav button').forEach(b=>b.onclick=()=>{tab=b.dataset.t;uview=null;shell()});
 const go=t=>{tab=t;uview=null;shell()};
 $('#wb').onclick=()=>go('notif');$('#wa').onclick=()=>go('me');$('#hb').onclick=()=>document.body.classList.toggle('hideL');if($('#ws'))$('#ws').onclick=()=>go('people');
 $('#wq').onkeydown=e=>{if(e.key=='Enter'){pq=e.target.value.trim();go('people')}};
 $('#se').onclick=()=>go('me');$('#st').onclick=()=>legal('terms');$('#sp2').onclick=()=>legal('privacy');
 $('#so').onclick=async()=>{await DB.logout();me=null;meP=null;auth()};
 $('#q1').onclick=()=>go('add');$('#q2').onclick=()=>go('me');$('#q3').onclick=e=>{e.preventDefault();legal('terms')};$('#q4').onclick=e=>{e.preventDefault();legal('privacy')};
 if(uview)await userPage(uview);else await({home:()=>feed(),people:people,videos:videosPage,chats:chatsPage,add:compose,notif:notifs,me:()=>userPage(me.id,1),settings:settingsPage,privacy:privacyPage})[tab]();if(location.hash=='#nset'){location.hash='';await notifPage()}if(keep)scrollTo(0,y)}
function cmHTML(p){const top=p.comments.filter(c=>!c.parent);const one=(c,r)=>`<div class="cm ${r?'rep':''}"><b>${esc(c.u)}</b> ${esc(c.t)} <span class="mut">${c.uid===me.id?'<a href="#" data-a="dc" data-c="'+c.id+'">Ø­Ø°Ù</a>':''} ${r?'':'<a href="#" data-a="rp" data-c="'+c.id+'">Ø±Ø¯</a>'}</span></div>`;
 return top.map(c=>one(c)+p.comments.filter(r=>r.parent===c.id).map(r=>one(r,1)).join('')).join('')}
function postHTML(p){const lk=p.likes.includes(me.id);return`<div class="card" data-id="${p.id}"><div class="row" data-a="user" data-u="${p.user_id}" style="cursor:pointer">${av(p.username,p.avatar)}<div class="sp"><div class="name">${esc(p.username)}</div><div class="mut">${ago(p.at)}${p.edited?' Â· ÙØ¹Ø¯ÙÙ':''}</div></div></div>
${p.body?`<div class="post-txt">${mtxt(p.body)}</div>`:''}${p.image?`<img class="post-img" src="${esc(p.image)}">`:''}
<div class="acts"><button data-a="like" class="${lk?'on':''}">${lk?'â¤ï¸':'ð¤'} ${p.likes.length}</button><button data-a="cm">ð¬ ${p.comments.length}</button><button data-a="share">â ÙØ´Ø§Ø±ÙØ©</button><div class="sp"></div><button data-a="more">â¯</button></div>
<div class="cmw" style="display:none">${cmHTML(p)}<div class="row" style="margin-top:8px"><input placeholder="Ø§ÙØªØ¨ ØªØ¹ÙÙÙ" maxlength="500"><button class="btn sm" data-a="send">Ø¥Ø±Ø³Ø§Ù</button></div></div></div>`}
async function storyBar(){const gs=await DB.stories(me),mine=await DB.myStories(me);
 const others=gs.filter(g=>g.user_id!==me.id);
 return `<div class="storybar"><div class="stItem" id="stAdd"><div class="stRing ${mine.length?'has':'add'}"><div class="av">${me.avatar?`<img src="${esc(me.avatar)}">`:esc((me.username||'?')[0].toUpperCase())}</div>${mine.length?'':'<i class="plus">+</i>'}</div><div class="stName">ÙØµØªÙ</div></div>
 ${others.map(g=>`<div class="stItem" data-u="${g.user_id}"><div class="stRing ${g.allSeen?'seen':'has'}"><div class="av">${g.avatar?`<img src="${esc(g.avatar)}">`:esc((g.username||'?')[0].toUpperCase())}</div></div><div class="stName">${esc(g.username)}</div></div>`).join('')}</div>`}

function wireStories(){const add=$('#stAdd');if(add)add.onclick=()=>{$('#stFile').click()};
 const f=$('#stFile');if(f)f.onchange=guard(async()=>{const file=f.files[0];if(!file)return;toast('Ø¬Ø§Ø±Ù Ø§ÙØ±ÙØ¹...');const url=await DB.upload(me,file);await DB.addStory(me,url,'');toast('ÙÙØ´Ø±Øª ÙØµØªÙ â');tab='home';shell()});
 document.querySelectorAll('.stItem[data-u]').forEach(el=>el.onclick=()=>storyViewer(el.dataset.u))}

async function storyViewer(uid){const gs=await DB.stories(me);const g=gs.find(x=>x.user_id===uid);if(!g)return;let i=0;
 const ov=document.createElement('div');ov.className='stOverlay';document.body.append(ov);
 let timer=null;
 const close=()=>{if(timer)clearInterval(timer);ov.remove()};
 const draw=()=>{const s=g.items[i];if(!s)return close();
  ov.innerHTML=`<div class="stProg">${g.items.map((_,k)=>`<i class="${k<=i?'on':''}"></i>`).join('')}</div>
  <div class="stHead">${av(g.username,g.avatar)}<div class="sp"><div class="name">${esc(g.username)}</div><div class="mut">${ago(s.at)}</div></div><button class="wbtn" id="stx">â</button></div>
  <img class="stImg" src="${esc(s.image)}">${s.caption?`<div class="stCap">${esc(s.caption)}</div>`:''}`;
  ov.querySelector('#stx').onclick=e=>{e.stopPropagation();close()};
  DB.viewStory(me,s.id).catch(()=>{})};
 const next=()=>{i++;if(i>=g.items.length)return close();draw();if(timer)clearInterval(timer);timer=setInterval(next,5000)};
 ov.onclick=e=>{if(e.target.closest('#stx'))return;const r=ov.getBoundingClientRect();if(e.clientX<r.width/2){if(i>0){i--;draw()}}else next()};
 draw();timer=setInterval(next,5000)}

async function feed(uid,into){const ps=await DB.feed(me,uid);const m=into||$('#main');
 if(!uid&&!into){m.insertAdjacentHTML('beforeend',await storyBar()+`<input type="file" id="stFile" accept="image/*" style="display:none"><div class="card"><div class="row">${av(me.username,me.avatar)}<input id="ct" placeholder="Ø§ÙØªØ¨ Ø¨Ø§Ø³ÙÙ ÙÙØ´ÙØ±ÙØ§..." readonly style="cursor:pointer"></div><div class="chips"><button class="chip ci" data-c="i">${I.img}ØµÙØ±Ø©</button><button class="chip cv" data-c="v">${I.vid}ÙÙØ¯ÙÙ</button><button class="chip cp" data-c="p">${I.poll}Ø§Ø³ØªÙØªØ§Ø¡</button><button class="chip ce" data-c="e">${I.cal}ÙÙØ§Ø³Ø¨Ø©</button></div></div>`);
  $('#ct').onclick=()=>{tab='add';shell()};m.querySelectorAll('.chip').forEach(b=>b.onclick=()=>{if(b.dataset.c=='i'){tab='add';shell()}else if(b.dataset.c=='v'){tab='videos';shell()}else toast('ÙØ±ÙØ¨Ø§Ù')});wireStories()}
 m.insertAdjacentHTML('beforeend',ps.length?ps.map(postHTML).join(''):'<div class="card center mut">ÙØ§ ØªÙØ¬Ø¯ ÙÙØ´ÙØ±Ø§Øª Ø¨Ø¹Ø¯.</div>');
 let reply=null;m.addEventListener('click',guard(async e=>{const b=e.target.closest('[data-a]');if(!b)return;e.preventDefault();const c=b.closest('.card'),p=c&&ps.find(x=>x.id==c.dataset.id),a=b.dataset.a;
  if(a=='user'){uview=b.dataset.u;return shell()}
  const ht=e.target.closest('.ht');if(ht){stab='posts';sq=ht.textContent.trim().replace(/\u2066|\u2069/g,'');tab='people';return shell()}
  const mn=e.target.closest('.mn');if(mn){const n=mn.textContent.slice(1);const us=await DB.users(me,n);const u=us.find(x=>x.username===n);if(u){uview=u.id;shell()}return}
  if(a=='like'){await DB.like(me,p);shell(1)}
  else if(a=='cm')c.querySelector('.cmw').style.display='block';
  else if(a=='rp'){reply=+b.dataset.c;const i=c.querySelector('input');i.placeholder='Ø§ÙØªØ¨ Ø±Ø¯Ù...';i.focus()}
  else if(a=='dc'){if(confirm('Ø­Ø°Ù Ø§ÙØªØ¹ÙÙÙØ')){await DB.delComment({id:+b.dataset.c});shell(1)}}
  else if(a=='send'){const t=c.querySelector('input').value.trim();if(!t)return;if(BAD.test(t))throw Error('Ø§ÙÙØµ ÙØ®Ø§ÙÙ ÙÙÙÙØ§Ø¹Ø¯');await DB.comment(me,p,t,reply);DB.mentions(me,t).catch(()=>{});shell(1)}
  else if(a=='share'){const u=location.origin+location.pathname;try{navigator.share?await navigator.share({title:'ØªÙÙÙ 2',text:(p.body||'').slice(0,100),url:u}):(await navigator.clipboard.writeText(u),toast('ØªÙ ÙØ³Ø® Ø§ÙØ±Ø§Ø¨Ø·'))}catch{}}
  else if(a=='more'){if(p.user_id===me.id){const ch=prompt('1 = ØªØ¹Ø¯ÙÙ Ø§ÙÙÙØ´ÙØ±\n2 = Ø­Ø°Ù Ø§ÙÙÙØ´ÙØ±');if(ch=='1'){const t=prompt('Ø¹Ø¯ÙÙ Ø§ÙÙØµ',p.body);if(t!==null&&t.trim()&&!BAD.test(t)){await DB.edit(p,t.trim());shell(1)}}else if(ch=='2'&&confirm('ÙØªØ£ÙØ¯Ø')){await DB.del(p);shell(1)}}
   else{const ch=prompt('1 = ØªØ¨ÙÙØº Ø¹Ù Ø§ÙÙÙØ´ÙØ±\n2 = Ø­Ø¸Ø± '+p.username);if(ch=='1'){await DB.report(me,p,'ÙØ®Ø§ÙÙ');toast('ØªÙ Ø§ÙØªØ¨ÙÙØºØ Ø´ÙØ±Ø§Ù')}else if(ch=='2'&&confirm('Ø­Ø¸Ø±Ø')){await DB.block(me,p.user_id);shell()}}}}))}
const vidMeta=f=>new Promise((res,rej)=>{const v=document.createElement('video');v.preload='metadata';v.onloadedmetadata=()=>res(v.duration);v.onerror=()=>rej(Error('Ø§ÙÙÙÙ ÙØ´ ÙÙØ¯ÙÙ ÙØ¯Ø¹ÙÙ'));v.src=URL.createObjectURL(f)});
function vidThumb(f,t){return new Promise((res,rej)=>{const v=document.createElement('video');v.muted=true;v.playsInline=true;v.preload='auto';const u=URL.createObjectURL(f);v.src=u;v.onloadeddata=()=>{try{v.currentTime=Math.min(0.4,Math.max(0.1,(t||2)/2))}catch(e){}};v.onseeked=()=>{try{const vw=v.videoWidth||480,vh=v.videoHeight||480,w=Math.min(480,vw),c=document.createElement('canvas');c.width=w;c.height=Math.round(w*vh/vw);c.getContext('2d').drawImage(v,0,0,c.width,c.height);c.toBlob(b=>{URL.revokeObjectURL(u);b?res(b):rej(Error('thumb'))},'image/jpeg',.72)}catch(e){rej(e)}};v.onerror=()=>{URL.revokeObjectURL(u);rej(Error('ØªØ¹Ø°Ø± ÙØ±Ø§Ø¡Ø© Ø§ÙÙÙØ¯ÙÙ'))}})}
async function pickVideo(f){const d=await vidMeta(f);if(!isFinite(d)||d<=0)throw Error('Ø§ÙÙÙÙ ÙØ´ ÙÙØ¯ÙÙ ØµØ§ÙØ­');if(d>60.5)throw Error('Ø£ÙØµÙ Ø·ÙÙ ÙÙÙÙØ¯ÙÙ Ø¯ÙÙÙØ© ÙØ§Ø­Ø¯Ø© â Ø§ÙÙÙØ¯ÙÙ Ø¯Ù '+Math.round(d)+' Ø«Ø§ÙÙØ©');if(f.size>26214400)throw Error('Ø­Ø¬Ù Ø§ÙÙÙØ¯ÙÙ Ø£ÙØ¨Ø± ÙÙ 25 ÙÙØ¬Ø§ â ØµÙÙØ±Ù Ø¨Ø¬ÙØ¯Ø© Ø£ÙÙ');return Math.max(1,Math.round(d))}
function compose(){let img=null,vid=null,vdur=0,vthumb=null;$('#main').innerHTML=`<div class="card"><textarea id="t" maxlength="2000" placeholder="Ø§ÙØªØ¨ ÙØµÙ Ø§ÙÙÙØ¯ÙÙ Ø£Ù Ø§ÙÙÙØ´ÙØ±..."></textarea><div id="pv"></div><div class="row" style="margin-top:10px;flex-wrap:wrap"><label class="btn ghost sm">ð· ØµÙØ±Ø©<input id="f" type="file" accept="image/*" hidden></label><label class="btn ghost sm">ð¬ ÙÙØ¯ÙÙ (Ø¯ÙÙÙØ© ÙØ­Ø¯ Ø£ÙØµÙ)<input id="fv" type="file" accept="video/*" hidden></label><div class="sp"></div><button class="btn" id="pub">ÙØ´Ø±</button></div><p id="er" style="color:var(--red);margin-top:8px"></p><p class="small">ÙÙÙÙØ¹ Ø§ÙÙØ­ØªÙÙ Ø§ÙØ¥Ø¨Ø§Ø­Ù ÙØ§ÙÙØ³ÙØ¡. Ø£ÙØµÙ Ø­Ø¬Ù ÙÙÙÙØ¯ÙÙ 25 ÙÙØ¬Ø§.</p></div>`;
 $('#f').onchange=guard(async e=>{const f=e.target.files[0];if(!f)return;vid=null;vdur=0;img=await DB.upload(me,f);$('#pv').innerHTML=`<img class="post-img" src="${img}">`});
 $('#fv').onchange=guard(async e=>{const f=e.target.files[0];if(!f)return;toast('Ø¨ÙØªØ£ÙØ¯ ÙÙ Ø§ÙÙÙØ¯ÙÙ...');vdur=await pickVideo(f);toast('Ø¬Ø§Ø±Ù Ø±ÙØ¹ Ø§ÙÙÙØ¯ÙÙ...');vid=await DB.uploadVideo(me,f,vdur);img=null;vthumb=await vidThumb(f,vdur).then(b=>DB.upload(me,new File([b],'thumb.jpg',{type:'image/jpeg'}))).catch(()=>null);$('#pv').innerHTML=`<video src="${esc(vid)}" controls playsinline style="width:100%;border-radius:14px;display:block"></video><div class="mut small" style="margin-top:6px">Ø§ÙÙØ¯Ø©: ${vdur} Ø«Ø§ÙÙØ©</div>`});
 $('#pub').onclick=guard(async()=>{const t=$('#t').value.trim();if(!t&&!img&&!vid)return;if(BAD.test(t))return $('#er').textContent='Ø§ÙÙØµ ÙØ®Ø§ÙÙ ÙÙÙØ§Ø¹Ø¯ Ø§ÙØªØ·Ø¨ÙÙ';if(vid){if(t.length>300)return $('#er').textContent='ÙØµÙ Ø§ÙÙÙØ¯ÙÙ 300 Ø­Ø±Ù ÙØ­Ø¯ Ø£ÙØµÙ';await DB.addVideo(me,vid,t,vdur,vthumb);toast('ØªÙ ÙØ´Ø± Ø§ÙÙÙØ¯ÙÙ â');tab='videos';return shell()}await DB.post(me,t,img);DB.mentions(me,t).catch(()=>{});tab='home';shell()})}
async function videosPage(){const vs=await DB.videos(me);const m=$('#main');
 m.innerHTML=`<div class="reels"><button class="btn" id="vadd" style="width:100%">ï¼ ÙÙØ¯ÙÙ Ø¬Ø¯ÙØ¯ (Ø¯ÙÙÙØ© ÙØ­Ø¯ Ø£ÙØµÙ)</button>${vs.length?vs.map(v=>`<div class="reel" data-v="${v.id}"><video class="reelVid" src="${esc(v.video)}${v.thumb?'':'#t=0.2'}" poster="${esc(v.thumb||'')}" controls playsinline preload="metadata"></video>
  <div class="reelInfo"><div class="row" data-a="u" data-u="${v.user_id}" style="cursor:pointer">${av(v.username,v.avatar)}<div class="sp"><div class="name">${esc(v.username)}</div><div class="mut">${ago(v.at)} Â· ${v.duration} Ø«Ø§ÙÙØ©</div></div></div>
  ${v.caption?`<div class="reelCap">${mtxt(v.caption)}</div>`:''}
  <div class="row" style="gap:8px;margin-top:8px"><button class="btn ghost sm" data-a="like">${v.likes.includes(me.id)?'â¤ï¸':'ð¤'} ${v.likes.length}</button><button class="btn ghost sm" data-a="cm">ð¬ ${v.comments.length}</button>${v.user_id===me.id?'<div class="sp"></div><button class="btn ghost sm" data-a="del">ð Ø­Ø°Ù</button>':''}</div>
  <div class="vcw" style="display:none">${v.comments.length?v.comments.map(c=>`<div class="cm"><b>${esc(c.u)}</b> ${esc(c.t)}</div>`).join(''):'<div class="mut small">ÙØ§ ØªØ¹ÙÙÙØ§Øª ÙØ³Ù</div>'}<div class="row" style="margin-top:6px"><input placeholder="Ø§ÙØªØ¨ ØªØ¹ÙÙÙ" maxlength="500" style="margin:0"><button class="btn sm" data-a="send">Ø¥Ø±Ø³Ø§Ù</button></div></div></div>`).join(''):'<div class="card center mut" style="margin:12px">ÙÙÙØ´ ÙÙØ¯ÙÙÙØ§Øª ÙØ³Ù â ÙÙ â Ø§ÙØ´Ø± Ø£ÙÙ ÙÙØ¯ÙÙ</div>'}</div>`;
 $('#vadd').onclick=()=>{tab='add';shell()};
 m.addEventListener('click',guard(async e=>{const b=e.target.closest('[data-a]');if(!b)return;const r=b.closest('.reel'),v=r&&vs.find(x=>x.id==r.dataset.v),a=b.dataset.a;
  if(a=='u'){uview=b.dataset.u;return shell()}
  if(a=='like'){await DB.likeVideo(me,v);return videosPage()}
  if(a=='cm'){const w=r.querySelector('.vcw');w.style.display=w.style.display=='none'?'block':'none';return}
  if(a=='send'){const t=r.querySelector('.vcw input').value.trim();if(!t)return;if(BAD.test(t))throw Error('Ø§ÙÙØµ ÙØ®Ø§ÙÙ ÙÙÙÙØ§Ø¹Ø¯');await DB.commentVideo(me,v,t);return videosPage()}
  if(a=='del'){if(confirm('ØªØ­Ø°Ù Ø§ÙÙÙØ¯ÙÙØ')){await DB.delVideo(v);toast('ØªÙ Ø­Ø°Ù Ø§ÙÙÙØ¯ÙÙ');videosPage()}}}))}
let sq='',stab='all';
async function people(){const uq=new URLSearchParams(location.search).get('q');if(uq)sq=uq;const m=$('#main');
 m.innerHTML=`<div style="margin:12px 12px 0"><div class="field" style="margin-top:0">${I.search}<input id="q" placeholder="Ø§Ø¨Ø­Ø« Ø¹Ù Ø£Ø´Ø®Ø§Øµ Ø£Ù ÙÙÙØ§Øª Ø£Ù #ÙØ§Ø´ØªØ§Ø¬" value="${esc(sq)}"></div>
 <div class="tabs" style="margin-top:10px"><button class="btn ${stab=='all'?'':'ghost'} sm" data-s="all">Ø§ÙÙÙ</button><button class="btn ${stab=='people'?'':'ghost'} sm" data-s="people">Ø£Ø´Ø®Ø§Øµ</button><button class="btn ${stab=='posts'?'':'ghost'} sm" data-s="posts">ÙÙØ´ÙØ±Ø§Øª</button></div></div><div id="res"></div>`;
 let found=[];
 const load=async()=>{const q=$('#q').value.trim();sq=q;const res=$('#res');if(!q){found=[];res.innerHTML='<div class="card center mut">Ø§ÙØªØ¨ Ø§Ø³Ù Ø£Ù ÙÙÙØ© Ø£Ù #ÙØ§Ø´ØªØ§Ø¬</div>';return}
  const tag=q.startsWith('#');found=[];
  const us=(stab=='posts')?[]:await DB.users(me,tag?'':q).catch(()=>[]);
  const ps=(stab=='people')?[]:await DB.searchPosts(me,q).catch(()=>[]);
  let html='';
  if(us.length&&stab!='posts')html+=`<div class="card"><div class="name" style="margin-bottom:4px">Ø£Ø´Ø®Ø§Øµ (${us.length})</div>${us.map(u=>`<div class="row" style="margin-top:10px" data-id="${u.id}"><div class="row sp" data-a="user" style="cursor:pointer">${av(u.username,u.avatar)}<div><div class="name">${esc(u.username)}</div><div class="mut">${esc(u.bio||'')}</div></div></div><button class="btn sm ${u.following?'ghost':''}" data-a="f">${u.following?'Ø¥ÙØºØ§Ø¡ Ø§ÙÙØªØ§Ø¨Ø¹Ø©':'ÙØªØ§Ø¨Ø¹Ø©'}</button></div>`).join('')}</div>`;
  if(stab!='people'){html+=`<div style="position:relative;z-index:2;margin:16px 6px 0;font-weight:800;font-size:13px;color:var(--cy)">ÙÙØ´ÙØ±Ø§Øª ${tag?'ÙÙ '+esc(q):'ÙÙÙØ§ "'+esc(q)+'"'} (${ps.length})</div>`;html+=ps.length?ps.map(postHTML).join(''):'<div class="card center mut">ÙÙÙØ´ ÙÙØ´ÙØ±Ø§Øª ÙØ·Ø§Ø¨ÙØ©</div>';}
  found=ps;res.innerHTML=html||'<div class="card center mut">ÙÙÙØ´ ÙØªØ§ÙØ¬</div>';
  res.onclick=guard(async e=>{const b=e.target.closest('[data-a]');if(!b)return;e.preventDefault();
   const card=b.closest('.card[data-id]'),p=card&&found.find(x=>x.id==card.dataset.id),a=b.dataset.a;
   if(a=='user'){uview=b.dataset.u||(card&&card.dataset.id);return shell()}
   if(a=='f'){await DB.follow(me,us.find(u=>u.id==b.closest('.card').dataset.id||u.id==card.dataset.id));return load()}
   if(!p)return;
   if(a=='like'){await DB.like(me,p);return load()}
   if(a=='cm'){const w=card.querySelector('.cmw');w.style.display=w.style.display=='none'?'block':'none';return}
   if(a=='send'){const t=card.querySelector('.cmw input').value.trim();if(!t)return;if(BAD.test(t))throw Error('Ø§ÙÙØµ ÙØ®Ø§ÙÙ ÙÙÙÙØ§Ø¹Ø¯');await DB.comment(me,p,t);return load()}
   if(a=='more'){if(p.user_id===me.id){if(confirm('ØªØ­Ø°Ù Ø§ÙÙÙØ´ÙØ±Ø')){await DB.del(p);load()}}else if(confirm('ØªØ¨ÙÙØº Ø¹Ù Ø§ÙÙÙØ´ÙØ±Ø')){await DB.report(me,p,'ÙØ®Ø§ÙÙ');toast('ØªÙ Ø§ÙØªØ¨ÙÙØºØ Ø´ÙØ±Ø§Ù')}}
   else if(a=='share'){const u=location.origin+location.pathname;try{navigator.share?await navigator.share({title:'ØªÙÙÙ 2',url:u}):(await navigator.clipboard.writeText(u),toast('ØªÙ ÙØ³Ø® Ø§ÙØ±Ø§Ø¨Ø·'))}catch{}}})};
 m.querySelectorAll('[data-s]').forEach(b=>b.onclick=()=>{stab=b.dataset.s;people()});
 let t;$('#q').oninput=()=>{clearTimeout(t);t=setTimeout(load,350)};
 $('#q').onkeydown=e=>{if(e.key=='Enter'){clearTimeout(t);load()}};
 load()}
async function notifs(){const ns=await DB.notifs(me);const T={like:'Ø£Ø¹Ø¬Ø¨ Ø¨ÙÙØ´ÙØ±Ù â¤ï¸',comment:'Ø¹ÙÙÙ Ø¹ÙÙ ÙÙØ´ÙØ±Ù ð¬',reply:'Ø±Ø¯ Ø¹ÙÙ ØªØ¹ÙÙÙÙ â©ï¸',follow:'Ø¨Ø¯Ø£ ÙØªØ§Ø¨Ø¹Ù ð¤',follow_req:'Ø·ÙØ¨ ÙØªØ§Ø¨Ø¹Ù ð©',follow_accept:'ÙØ¨Ù Ø·ÙØ¨ ÙØªØ§Ø¨Ø¹ØªÙ â',mention:'Ø°ÙØ±Ù ÙÙ ÙÙØ´ÙØ± ð·ï¸',vlike:'Ø£Ø¹Ø¬Ø¨ Ø¨ÙÙØ¯ÙÙÙ ð¬',vcomment:'Ø¹ÙÙÙ Ø¹ÙÙ ÙÙØ¯ÙÙÙ ð¬'};
 $('#main').innerHTML=`<div class="card row" style="padding:10px 14px"><div class="sp name">Ø§ÙØ¥Ø´Ø¹Ø§Ø±Ø§Øª (${ns.length})</div>${ns.length?'<button class="btn ghost sm" id="ncl">ÙØ³Ø­ Ø§ÙÙÙ</button>':''}</div>`+(ns.length?ns.map(n=>`<div class="card row" style="${n.seen?'':'border-color:var(--ac)'}">${av(n.u)}<div class="sp"><b>${esc(n.u)}</b> ${T[n.kind]||''}<div class="mut">${ago(n.at)}</div></div></div>`).join(''):'<div class="card center mut">ÙÙÙØ´ Ø¥Ø´Ø¹Ø§Ø±Ø§Øª</div>');if($('#ncl'))$('#ncl').onclick=guard(async()=>{if(confirm('ØªÙØ³Ø­ ÙÙ Ø§ÙØ¥Ø´Ø¹Ø§Ø±Ø§ØªØ')){await DB.clearNotifs(me);toast('Ø§ØªÙØ³Ø­Øª');notifs()}});await DB.seen(me)}
async function userPage(id,mine){const u=await DB.profile(me,id),m=$('#main');const locked=u.is_private&&!u.iFollow&&!mine;
 m.innerHTML=`${uview?'<div style="margin:12px 12px 0"><button class="btn ghost sm" id="bk">â Ø±Ø¬ÙØ¹</button></div>':''}<div class="card" style="padding:0;overflow:hidden"><div class="cover" style="${u.cover?`background-image:url(${esc(u.cover)})`:''}"></div><div style="padding:0 14px 14px;margin-top:-42px"><div style="position:relative;display:inline-block">${av(u.username,u.avatar,1)}${OL.has(id)?'<i class="dot"></i>':''}</div>
 <div class="name" style="margin-top:8px;font-size:18px">${esc(u.full_name||u.username)}${u.is_verified?' <span class="vb">â</span>':''}</div><div class="mut">${at(u.username)}</div>
 <div style="margin:4px 0">${OL.has(id)?'<span class="onl">â ÙØªØµÙ Ø§ÙØ¢Ù</span>':u.last_seen?`<span class="mut">Ø¢Ø®Ø± Ø¸ÙÙØ± ${ago(u.last_seen)}</span>`:''}</div><div class="mut" style="margin:6px 0">${esc(u.bio||'')}</div>
 <div class="stats"><div><b>${u.posts}</b>ÙÙØ´ÙØ±</div><div><b>${u.followers}</b>ÙØªØ§Ø¨Ø¹</div><div><b>${u.following}</b>ÙØªØ§Ø¨Ø¹</div></div>
 ${mine?'<div class="row" style="margin-top:12px;flex-wrap:wrap;gap:6px"><button class="btn sm" id="ed">ØªØ¹Ø¯ÙÙ Ø§ÙØ­Ø³Ø§Ø¨</button><button class="btn ghost sm" id="fr2">Ø£ØµØ¯ÙØ§Ø¡</button><button class="btn ghost sm" id="stg">Ø§ÙØ¥Ø¹Ø¯Ø§Ø¯Ø§Øª</button><button class="btn ghost sm" id="tm">Ø§ÙØ´Ø±ÙØ·</button><button class="btn ghost sm" id="pr">Ø§ÙØ®ØµÙØµÙØ©</button><div class="sp"></div><button class="btn ghost sm" id="lo">Ø®Ø±ÙØ¬</button></div>':`<div class="row" style="margin-top:12px;gap:6px"><button class="btn sm ${u.iFollow||u.requested?'ghost':''}" id="fl">${u.iFollow?'Ø¥ÙØºØ§Ø¡ Ø§ÙÙØªØ§Ø¨Ø¹Ø©':u.requested?'ØªÙ Ø¥Ø±Ø³Ø§Ù Ø§ÙØ·ÙØ¨':'ÙØªØ§Ø¨Ø¹Ø©'}</button><button class="btn ghost sm" id="rp2">ØªØ¨ÙÙØº</button><button class="btn ghost sm" id="msg2">ÙØ±Ø§Ø³ÙØ©</button></div>`}</div></div><div class="mut" style="margin:0 16px">Ø§ÙÙÙØ´ÙØ±Ø§Øª</div><div id="ps"></div>`;
 if($('#bk'))$('#bk').onclick=()=>{uview=null;shell()};
 if(mine){$('#lo').onclick=async()=>{await DB.logout();me=null;meP=null;auth()};$('#pr').onclick=()=>legal('privacy');$('#tm').onclick=()=>legal('terms');$('#ed').onclick=()=>editPage(u);$('#fr2').onclick=()=>friendsPage();$('#stg').onclick=()=>settingsPage()}
 else{$('#fl').onclick=guard(async()=>{await DB.follow(me,{id,following:u.iFollow,requested:u.requested,is_private:u.is_private});meP=null;shell()});$('#rp2').onclick=guard(async()=>{if(confirm('ØªØ¨ÙÙØº Ø¹Ù ÙØ°Ø§ Ø§ÙØ­Ø³Ø§Ø¨Ø')){await DB.reportUser(me,id);toast('ØªÙ Ø§ÙØªØ¨ÙÙØºØ Ø´ÙØ±Ø§Ù')}});$('#msg2').onclick=()=>chatPage(id)}
 if(locked){$('#ps').innerHTML='<div class="card center mut">ð Ø­Ø³Ø§Ø¨ Ø®Ø§Øµ â ØªØ§Ø¨Ø¹ Ø§ÙØ­Ø³Ø§Ø¨ Ø¹Ø´Ø§Ù ØªØ´ÙÙ Ø§ÙÙÙØ´ÙØ±Ø§Øª</div>';return}
 await feed(id,$('#ps'))}
async function chatsPage(){const list=await DB.chatList(me);const m=$('#main');
 m.innerHTML=`<div style="margin:12px 12px 0"><button class="btn ghost sm" id="bk">â Ø±Ø¬ÙØ¹</button></div><div class="card"><div class="name" style="margin-bottom:4px">Ø§ÙÙØ­Ø§Ø¯Ø«Ø§Øª</div>${list.length?list.map(c=>`<div class="row chatrow" data-p="${c.peer}" style="margin-top:10px;cursor:pointer"><div style="position:relative">${av(c.username,c.avatar)}${OL.has(c.peer)?'<i class="dot"></i>':''}</div><div class="sp"><div class="name">${esc(c.username)} ${c.muted?'ð':''}</div><div class="mut">${c.mine?'Ø£ÙØª: ':''}${esc(c.last||'')}</div></div><div class="mut small">${ago(c.at)}</div></div>`).join(''):'<div class="mut center" style="padding:16px">ÙØ§ ÙØ­Ø§Ø¯Ø«Ø§Øª Ø¨Ø¹Ø¯ â Ø§Ø¨Ø¯Ø£ ÙÙ ØµÙØ­Ø© ØµØ§Ø­Ø¨Ù</div>'}</div>`;
 $('#bk').onclick=()=>shell();
 m.querySelectorAll('.chatrow').forEach(r=>r.onclick=()=>{chatPeer=r.dataset.p;chatPage(r.dataset.p)})}

async function chatPage(peer){chatPeer=peer;const u=await DB.profile(me,peer);const ms=await DB.chat(me,peer);await DB.markRead(me,peer);const muted=await DB.muted(me,peer);const m=$('#main');
 m.innerHTML=`<div class="card" style="padding:10px 14px"><div class="row"><button class="btn ghost sm" id="bk">â</button><div style="position:relative">${av(u.username,u.avatar)}${OL.has(peer)?'<i class="dot"></i>':''}</div><div class="sp"><div class="name">${esc(u.full_name||u.username)}</div><div class="mut" id="tstate">${OL.has(peer)?'<span class="onl">â ÙØªØµÙ Ø§ÙØ¢Ù</span>':at(u.username)}</div></div><button class="btn ghost sm" id="msr">ð</button><button class="btn ghost sm" id="mute">${muted?'ð':'ð'}</button></div>
 <div id="srch" style="display:none;margin-top:8px"><input id="sq" placeholder="Ø§Ø¨Ø­Ø« ÙÙ Ø§ÙÙØ­Ø§Ø¯Ø«Ø©"></div></div>
 <div class="msgs" id="msgs">${ms.length?ms.map(bubble).join(''):'<div class="mut center" style="padding:16px">Ø§Ø¨Ø¯Ø£ Ø§ÙÙØ­Ø§Ø¯Ø«Ø© ð</div>'}</div>
 <div class="card row" style="padding:8px 10px;position:sticky;bottom:74px"><button class="btn ghost sm" id="pic">ð·</button><button class="btn ghost sm" id="mic">ð¤</button><input id="tx" placeholder="Ø§ÙØªØ¨ Ø±Ø³Ø§ÙØ©..." style="margin:0"><button class="btn sm" id="snd">â¤</button></div>
 <input type="file" id="fi" accept="image/*" style="display:none">`;
 const sc=()=>{const el=$('#msgs');if(el)el.scrollTop=el.scrollHeight};
 $('#bk').onclick=()=>{chatPeer=null;chatsPage()};
 $('#msr').onclick=()=>{const s=$('#srch');s.style.display=s.style.display=='none'?'block':'none';if(s.style.display=='block')$('#sq').focus()};
 $('#sq').oninput=guard(async()=>{const q=$('#sq').value.trim();if(!q){$('#msgs').innerHTML=ms.map(bubble).join('');return}const r=await DB.searchMsgs(me,peer,q);$('#msgs').innerHTML=r.length?r.map(x=>`<div class="b ${x.mine?'mine':'them'}">${esc(x.body)}<div class="bt">${ago(x.at)}</div></div>`).join(''):'<div class="mut center" style="padding:14px">ÙÙÙØ´ ÙØªØ§ÙØ¬</div>'});
 $('#mute').onclick=guard(async()=>{const on=!muted;await DB.mute(me,peer,on);toast(on?'ØªÙ ÙØªÙ Ø§ÙÙØ­Ø§Ø¯Ø«Ø©':'ØªÙ Ø¥ÙØºØ§Ø¡ Ø§ÙÙØªÙ');chatPage(peer)});
 $('#pic').onclick=()=>$('#fi').click();
 let rec=null,chunks=[],t0=0;
 $('#mic').onclick=guard(async()=>{
  if(rec&&rec.state=='recording'){rec.stop();return}
  if(!navigator.mediaDevices||!window.MediaRecorder)throw Error('Ø§ÙØªØ³Ø¬ÙÙ Ø§ÙØµÙØªÙ ÙØ´ ÙØ¯Ø¹ÙÙ ÙÙ Ø§ÙÙØªØµÙØ­ Ø¯Ù');
  const st=await navigator.mediaDevices.getUserMedia({audio:true});
  chunks=[];rec=new MediaRecorder(st);
  rec.ondataavailable=e=>{if(e.data&&e.data.size)chunks.push(e.data)};
  rec.onstop=guard(async()=>{try{st.getTracks().forEach(t=>t.stop())}catch(e){}const dur=(Date.now()-t0)/1000;const b=new Blob(chunks,{type:(rec&&rec.mimeType)||'audio/webm'});rec=null;const mb=$('#mic');if(mb)mb.textContent='ð¤';toast('Ø¬Ø§Ø±Ù Ø±ÙØ¹ Ø§ÙØ±Ø³Ø§ÙØ© Ø§ÙØµÙØªÙØ©...');await DB.sendVoice(me,peer,b,dur);chatPage(peer)});
  rec.start();t0=Date.now();$('#mic').textContent='â¹';toast('Ø¨ÙØ³Ø¬Ù... Ø¯ÙØ³ â¹ Ø¹Ø´Ø§Ù ØªÙÙÙ ÙØªØ¨Ø¹Øª')});
 $('#fi').onchange=guard(async()=>{const f=$('#fi').files[0];if(!f)return;toast('Ø¬Ø§Ø±Ù Ø§ÙØ±ÙØ¹...');const url=await DB.upload(me,f);await DB.send(me,peer,'',url);chatPage(peer)});
 const snd=guard(async()=>{const t=$('#tx').value.trim();if(!t)return;if(BAD.test(t))throw Error('Ø§ÙÙØµ ÙØ®Ø§ÙÙ ÙÙÙÙØ§Ø¹Ø¯');$('#tx').value='';await DB.send(me,peer,t);chatPage(peer)});
 $('#snd').onclick=snd;$('#tx').onkeydown=e=>{if(e.key=='Enter')snd()};
 $('#msgs').onclick=guard(async e=>{const d=e.target.closest('[data-del]');if(!d)return;if(confirm('ØªØ­Ø°Ù Ø§ÙØ±Ø³Ø§ÙØ©Ø')){await DB.delMsg({id:d.dataset.del});chatPage(peer)}});
 if(DB.mode=='live'){try{if(typingCh&&typingCh.unsubscribe)typingCh.unsubscribe();const{data,ch}=await DB.typingChannel(me,peer,()=>{const t=$('#tstate');if(t)t.innerHTML='<span class="onl">Ø¨ÙÙØªØ¨...</span>';setTimeout(()=>{const t2=$('#tstate');if(t2)t2.innerHTML=OL.has(peer)?'<span class="onl">â ÙØªØµÙ Ø§ÙØ¢Ù</span>':at(u.username)},2500)});typingCh=ch;$('#tx').oninput=()=>DB.typingSend(me,peer)}catch(e){}}
 sc()}
function bubble(x){return `<div class="b ${x.mine?'mine':'them'}">${x.deleted?'<i class="mut">Ø±Ø³Ø§ÙØ© ÙØ­Ø°ÙÙØ©</i>':(x.audio?`<audio controls preload="metadata" src="${esc(x.audio)}" style="width:210px;max-width:100%;display:block"></audio>${x.adur?`<div class="mut small" style="margin-top:4px">ð¤ ${x.adur} Ø«Ø§ÙÙØ©</div>`:''}`:(x.image?`<img src="${esc(x.image)}" style="width:100%;border-radius:12px;display:block">`:'')+(x.body?esc(x.body):''))}<div class="bt">${ago(x.at)}${x.mine?(x.read_at?' ââ':' â'):''}${x.mine&&!x.deleted?` <span data-del="${x.id}" style="cursor:pointer;opacity:.6">â</span>`:''}</div></div>`}

async function friendsPage(view){view=view||'all';const m=$('#main');m.innerHTML=`<div style="margin:12px 12px 0"><button class="btn ghost sm" id="bk">â Ø±Ø¬ÙØ¹</button></div><div class="card"><div class="tabs"><button class="btn ${view=='all'?'':'ghost'} sm" id="fa">ÙÙ Ø§ÙØ£ØµØ¯ÙØ§Ø¡</button><button class="btn ${view=='req'?'':'ghost'} sm" id="frq">Ø·ÙØ¨Ø§Øª Ø§ÙØµØ¯Ø§ÙØ©</button></div><div id="fl2"></div></div>`;
 $('#bk').onclick=()=>shell();$('#fa').onclick=()=>friendsPage('all');$('#frq').onclick=()=>friendsPage('req');
 if(view=='all'){const fs=await DB.friends(me);$('#fl2').innerHTML=fs.length?fs.map(u=>`<div class="row" style="margin-top:10px"><div class="row sp" data-a="u" data-u="${u.id}" style="cursor:pointer"><div style="position:relative">${av(u.username,u.avatar)}${OL.has(u.id)?'<i class="dot"></i>':''}</div><div><div class="name">${esc(u.full_name||u.username)}</div><div class="mut">${at(u.username)}</div></div></div><button class="btn sm" data-a="m" data-u="${u.id}">ÙØ±Ø§Ø³ÙØ©</button></div>`).join(''):'<div class="mut center" style="padding:14px">ÙØ§ Ø£ØµØ¯ÙØ§Ø¡ Ø¨Ø¹Ø¯ â Ø§ÙØ£ØµØ¯ÙØ§Ø¡ ÙÙ Ø§ÙÙÙ Ø¨ØªØ§Ø¨Ø¹ÙÙ ÙØ¨ØªØ§Ø¨Ø¹ÙÙ</div>';
  $('#fl2').onclick=e=>{const b=e.target.closest('[data-a]');if(!b)return;if(b.dataset.a=='u'){uview=b.dataset.u;shell()}else {chatPage(b.dataset.u)}}}
 else{const rs=await DB.requests(me);$('#fl2').innerHTML=rs.length?rs.map(u=>`<div class="row" style="margin-top:10px"><div class="row sp">${av(u.username,u.avatar)}<div><div class="name">${esc(u.full_name||u.username)}</div><div class="mut">${at(u.username)} Â· ${ago(u.at)}</div></div></div><button class="btn sm" data-a="ok" data-u="${u.id}">ÙØ¨ÙÙ</button><button class="btn ghost sm" data-a="no" data-u="${u.id}">Ø±ÙØ¶</button></div>`).join(''):'<div class="mut center" style="padding:14px">ÙØ§ Ø·ÙØ¨Ø§Øª Ø¬Ø¯ÙØ¯Ø©</div>';
  $('#fl2').onclick=guard(async e=>{const b=e.target.closest('[data-a]');if(!b)return;if(b.dataset.a=='ok')await DB.acceptReq(me,b.dataset.u);else await DB.declineReq(me,b.dataset.u);friendsPage('req')})}}
async function adminPage(){const m=$('#main');const rs=await DB.reports(me).catch(()=>[]);
 m.innerHTML=`<div style="margin:12px 12px 0"><button class="btn ghost sm" id="bk">â Ø±Ø¬ÙØ¹</button></div>
 <div class="card"><div class="name center" style="margin-bottom:6px">ÙÙØ­Ø© Ø§ÙØ£Ø¯ÙÙ</div>
 <div class="pr"><span>ØªØ¨ÙÙØºØ§Øª ÙÙØªÙØ­Ø©</span><b>${rs.length}</b></div>
 <button class="btn ghost" id="cln" style="width:100%;margin-top:10px">ØªÙØ¶ÙÙ ØµÙØ± Ø§ÙØ³ØªÙØ±Ù Ø§ÙÙÙØªÙÙØ©</button>
 <p class="small" style="margin-top:8px">Ø¨ÙÙØ³Ø­ Ø§ÙØµÙØ± Ø§ÙÙÙØªÙÙØ© ÙÙ Ø§ÙØªØ®Ø²ÙÙ ÙØ¹ ØµÙÙÙÙØ§.</p></div>
 <div class="card"><div class="name" style="margin-bottom:4px">Ø§ÙØªØ¨ÙÙØºØ§Øª</div>
 ${rs.length?rs.map(r=>`<div class="row" style="margin-top:10px;flex-wrap:wrap;gap:6px"><div class="sp"><div class="name">${r.post_id?'ÙÙØ´ÙØ± #'+r.post_id:'Ø­Ø³Ø§Ø¨'}</div><div class="mut small">${esc(r.reason||'ÙØ®Ø§ÙÙ')} Â· ${ago(r.created_at)}</div></div>
  ${r.reported_user?`<button class="btn ghost sm" data-a="ban" data-u="${r.reported_user}">Ø­Ø¸Ø±</button>`:''}
  ${r.post_id?`<button class="btn ghost sm" data-a="delp" data-p="${r.post_id}">Ø­Ø°Ù Ø§ÙÙÙØ´ÙØ±</button>`:''}
  <button class="btn ghost sm" data-a="ign" data-r="${r.id}">ØªØ¬Ø§ÙÙ</button></div>`).join(''):'<div class="mut" style="margin-top:8px">ÙÙÙØ´ ØªØ¨ÙÙØºØ§Øª</div>'}</div>`;
 $('#bk').onclick=()=>settingsPage();
 $('#cln').onclick=guard(async()=>{toast('Ø¬Ø§Ø±Ù Ø§ÙØªÙØ¶ÙÙ...');const n=await DB.cleanupStories(me);toast(n?('Ø§ØªÙØ¶Ù '+n+' Ø³ØªÙØ±Ù'):'ÙÙÙØ´ Ø³ØªÙØ±Ù ÙÙØªÙÙØ©');adminPage()});
 m.querySelectorAll('[data-a]').forEach(b=>b.onclick=guard(async()=>{const a=b.dataset.a;
  if(a=='ban'){if(!confirm('ØªØ­Ø¸Ø± Ø§ÙØ­Ø³Ø§Ø¨Ø'))return;await DB.ban(me,b.dataset.u,true);toast('ØªÙ Ø§ÙØ­Ø¸Ø±');adminPage()}
  else if(a=='delp'){if(!confirm('ØªØ­Ø°Ù Ø§ÙÙÙØ´ÙØ±Ø'))return;await DB.adminDelPost(me,b.dataset.p);toast('Ø§ØªØ­Ø°Ù');adminPage()}
  else if(a=='ign'){await DB.adminDelReport(me,b.dataset.r);adminPage()}}))}
async function notifPage(){const m=$('#main');const pr=await DB.notifPrefs(me);
 m.innerHTML=`<div style="margin:12px 12px 0"><button class="btn ghost sm" id="bk">â Ø±Ø¬ÙØ¹</button></div><div class="card"><div class="name center" style="margin-bottom:6px">Ø¥Ø¹Ø¯Ø§Ø¯Ø§Øª Ø§ÙØ¥Ø´Ø¹Ø§Ø±Ø§Øª</div>
 ${[['likes','Ø§ÙØ¥Ø¹Ø¬Ø§Ø¨Ø§Øª'],['comments','Ø§ÙØªØ¹ÙÙÙØ§Øª ÙØ§ÙØ±Ø¯ÙØ¯'],['follows','Ø§ÙÙØªØ§Ø¨Ø¹Ø§Øª ÙØ·ÙØ¨Ø§Øª Ø§ÙØµØ¯Ø§ÙØ©'],['mentions','Ø§ÙÙÙØ´Ù']].map(([k,l])=>`<div class="pr"><span>${l}</span><input type="checkbox" data-k="${k}" style="width:22px;margin:0" ${pr[k]!==false?'checked':''}></div>`).join('')}
 <button class="btn" id="sv3" style="width:100%;margin-top:12px">Ø­ÙØ¸</button><p class="small" style="margin-top:8px">ÙÙ ÙÙÙØª ÙÙØ¹Ø ÙØ´ ÙÙÙØµÙÙ Ø¥Ø´Ø¹Ø§Ø± ÙÙÙ.</p></div>`;
 $('#bk').onclick=()=>settingsPage();
 $('#sv3').onclick=guard(async()=>{const d={};m.querySelectorAll('[data-k]').forEach(c=>d[c.dataset.k]=c.checked);await DB.saveNotifPrefs(me,d);toast('ØªÙ Ø§ÙØ­ÙØ¸')})}
function settingsPage(){const m=$('#main');m.innerHTML=`<div style="margin:12px 12px 0"><button class="btn ghost sm" id="bk">â Ø±Ø¬ÙØ¹</button></div><div class="card" style="padding:6px 14px">
 ${[['ÙØ¹ÙÙÙØ§Øª Ø§ÙØ­Ø³Ø§Ø¨','edit'],['Ø§ÙØ®ØµÙØµÙØ© ÙØ§ÙØ£ÙØ§Ù','priv'],['Ø§ÙØ¥Ø´Ø¹Ø§Ø±Ø§Øª','not'],['Ø§ÙÙØ¸ÙØ±','look'],['Ø§ÙÙØºØ©','lang'],['Ø§ÙØ¯Ø¹Ù ÙØ§ÙÙØ³Ø§Ø¹Ø¯Ø©','help']].concat(me.is_admin?[['ÙÙØ­Ø© Ø§ÙØ£Ø¯ÙÙ','adm']]:[]).map(([l,k])=>`<div class="srow" data-k="${k}"><span>${l}</span><span class="mut">â¹</span></div>`).join('')}</div>
 <div class="card center"><button class="btn ghost" id="lo2">ØªØ³Ø¬ÙÙ Ø§ÙØ®Ø±ÙØ¬</button></div><div class="card"><div class="name" style="color:var(--red)">Ø­Ø°Ù Ø§ÙØ­Ø³Ø§Ø¨</div><p class="small">Ø¯Ù Ø¨ÙÙØ³Ø­ Ø­Ø³Ø§Ø¨Ù ÙÙÙØ´ÙØ±Ø§ØªÙ ÙØ±Ø³Ø§Ø¦ÙÙ ÙØµÙØ±Ù ÙÙØ§Ø¦ÙÙØ§. ÙÙÙØ´ Ø±Ø¬ÙØ¹.</p><button class="btn ghost" id="delacc" style="width:100%;color:var(--red);border-color:var(--red)">Ø­Ø°Ù Ø§ÙØ­Ø³Ø§Ø¨ ÙÙØ§Ø¦ÙÙØ§</button></div>`;
 $('#bk').onclick=()=>shell();$('#lo2').onclick=async()=>{await DB.logout();me=null;meP=null;auth()};
 $('#delacc').onclick=guard(async()=>{const w=prompt('Ø§ÙØªØ¨ ÙÙÙØ©: Ø­Ø°Ù');if(w!=='Ø­Ø°Ù')return;toast('Ø¬Ø§Ø±Ù Ø­Ø°Ù Ø§ÙØ­Ø³Ø§Ø¨...');await DB.deleteAccount(me);me=null;meP=null;toast('Ø§ØªØ­Ø°Ù Ø§ÙØ­Ø³Ø§Ø¨');auth()});
 m.querySelectorAll('.srow').forEach(r=>r.onclick=guard(async()=>{const k=r.dataset.k;
  if(k=='edit'){const u=await DB.profile(me,me.id);editPage(u)}
  else if(k=='priv')privacyPage();
  else if(k=='adm')adminPage();
  else if(k=='not')notifPage();
  else if(k=='look'){const on=document.documentElement.dataset.theme=='light';document.documentElement.dataset.theme=on?'':'light';localStorage.setItem('t2_theme',on?'':'light');toast(on?'Ø§ÙÙØ¶Ø¹ Ø§ÙÙÙÙÙ Ø§ØªÙÙÙ':'Ø§ÙÙØ¶Ø¹ Ø§ÙÙÙØ§Ø±Ù Ø§ØªÙØ¹Ù')}
  else if(k=='lang')toast('Ø§ÙØ¹Ø±Ø¨ÙØ©');
  else toast('ÙØ±ÙØ¨Ø§Ù')}))}
async function privacyPage(){const m=$('#main');const bl=await DB.blockedList(me);
 m.innerHTML=`<div style="margin:12px 12px 0"><button class="btn ghost sm" id="bk">â Ø±Ø¬ÙØ¹</button></div><div class="card"><div class="name center" style="margin-bottom:6px">Ø§ÙØ®ØµÙØµÙØ© ÙØ§ÙØ£ÙØ§Ù</div>
 <div class="pr"><span>ÙÙ ÙÙÙÙÙ Ø±Ø¤ÙØ© ÙÙØ´ÙØ±Ø§ØªÙØ</span><select id="pp"><option value="all">Ø§ÙØ¬ÙÙØ¹</option><option value="friends">Ø£ØµØ¯ÙØ§Ø¦Ù</option></select></div>
 <div class="pr"><span>ÙÙ ÙÙÙÙÙ ÙØ±Ø§Ø³ÙØªÙØ</span><select id="mp"><option value="all">Ø§ÙØ¬ÙÙØ¹</option><option value="friends">Ø£ØµØ¯ÙØ§Ø¦Ù</option></select></div>
 <div class="pr"><span>Ø­Ø³Ø§Ø¨ Ø®Ø§Øµ (ÙÙØ§ÙÙØ© Ø¹ÙÙ Ø·ÙØ¨Ø§Øª Ø§ÙÙØªØ§Ø¨Ø¹Ø©)</span><input type="checkbox" id="pv2" style="width:22px;margin:0"></div>
 <div class="pr"><span>Ø¥Ø®ÙØ§Ø¡ Ø­Ø§ÙØ© Ø§ÙØ§ØªØµØ§Ù (ÙØªØµÙ Ø§ÙØ¢Ù)</span><input type="checkbox" id="so2" style="width:22px;margin:0"></div>
 <button class="btn" id="sv2" style="width:100%;margin-top:12px">Ø­ÙØ¸</button></div>
 <div class="card"><div class="name">ØªØºÙÙØ± ÙÙÙØ© Ø§ÙØ³Ø±</div><div class="field">${I.lock}<input id="np" type="password" placeholder="ÙÙÙØ© Ø³Ø± Ø¬Ø¯ÙØ¯Ø© (6 Ø­Ø±ÙÙ Ø¹ÙÙ Ø§ÙØ£ÙÙ)" dir="ltr"></div><button class="btn sm" id="cpw" style="margin-top:10px">ØªØºÙÙØ±</button></div>
 <div class="card"><div class="name">Ø§ÙÙØ­Ø¸ÙØ±ÙÙ</div>${bl.length?bl.map(u=>`<div class="row" style="margin-top:8px">${av(u.username,u.avatar)}<div class="sp name">${esc(u.username)}</div><button class="btn ghost sm" data-u="${u.id}">Ø¥ÙØºØ§Ø¡ Ø§ÙØ­Ø¸Ø±</button></div>`).join(''):'<div class="mut" style="margin-top:8px">ÙØ§ ÙØ­Ø¸ÙØ±ÙÙ</div>'}</div>`;
 $('#bk').onclick=()=>settingsPage();$('#pp').value=me.posts_privacy||'all';$('#mp').value=me.msg_privacy||'all';$('#pv2').checked=!!me.is_private;$('#so2').checked=me.show_online!==false;
 $('#sv2').onclick=guard(async()=>{const d={is_private:$('#pv2').checked,show_online:$('#so2').checked,posts_privacy:$('#pp').value,msg_privacy:$('#mp').value};await DB.saveSettings(me,d);Object.assign(me,d);toast('ØªÙ Ø§ÙØ­ÙØ¸')});
 $('#cpw').onclick=guard(async()=>{const p=$('#np').value;if(p.length<6)throw Error('ÙÙÙØ© Ø§ÙØ³Ø± ÙØµÙØ±Ø©');await DB.setPw(p);$('#np').value='';toast('ØªÙ ØªØºÙÙØ± ÙÙÙØ© Ø§ÙØ³Ø±')});
 m.querySelectorAll('[data-u]').forEach(b=>b.onclick=guard(async()=>{await DB.unblock(me,b.dataset.u);privacyPage()}))}
function editPage(u){let av2=null,cv=null;$('#main').innerHTML=`<div class="card"><div class="name">ØªØ¹Ø¯ÙÙ Ø§ÙØ­Ø³Ø§Ø¨</div><input id="fn2" value="${esc(u.full_name||'')}" maxlength="60" placeholder="Ø§ÙØ§Ø³Ù Ø§ÙÙØ§ÙÙ"><input id="un" value="${esc(u.username)}" maxlength="20"><textarea id="bio" maxlength="200" placeholder="ÙØ¨Ø°Ø© Ø¹ÙÙ">${esc(u.bio||'')}</textarea>
<div class="row" style="margin-top:10px"><label class="btn ghost sm">ØµÙØ±Ø© Ø§ÙØ­Ø³Ø§Ø¨<input id="pf" type="file" accept="image/*" hidden></label><label class="btn ghost sm">ØµÙØ±Ø© Ø§ÙØºÙØ§Ù<input id="cf" type="file" accept="image/*" hidden></label></div>
<div class="row" style="margin-top:14px"><div class="sp">Ø§ÙØ³ÙØ§Ø­ Ø¨Ø§ÙØªØ¹ÙÙÙØ§Øª Ø¹ÙÙ ÙÙØ´ÙØ±Ø§ØªÙ</div><input type="checkbox" id="ac" style="width:24px;margin:0" ${u.allow_comments!==false?'checked':''}></div>
<div class="row" style="margin-top:14px"><button class="btn" id="sv">Ø­ÙØ¸</button><button class="btn ghost" id="cn">Ø¥ÙØºØ§Ø¡</button></div></div>`;
 $('#pf').onchange=guard(async e=>{av2=await DB.upload(me,e.target.files[0]);toast('ØªÙ Ø§Ø®ØªÙØ§Ø± Ø§ÙØµÙØ±Ø©')});$('#cf').onchange=guard(async e=>{cv=await DB.upload(me,e.target.files[0]);toast('ØªÙ Ø§Ø®ØªÙØ§Ø± Ø§ÙØºÙØ§Ù')});
 $('#cn').onclick=()=>shell();$('#sv').onclick=guard(async()=>{const n=$('#un').value.trim();if(!/^[\w\u0600-\u06FF]{3,20}$/.test(n))throw Error('Ø§Ø³Ù Ø§ÙÙØ³ØªØ®Ø¯Ù 3-20 Ø­Ø±Ù Ø¨Ø¯ÙÙ ÙØ³Ø§ÙØ§Øª');await DB.saveProfile(me,{username:n,full_name:$('#fn2').value.trim(),bio:$('#bio').value,allow_comments:$('#ac').checked,avatar:av2,cover:cv});me=await DB.me();meP=null;toast('ØªÙ Ø§ÙØ­ÙØ¸');shell()})}
if('serviceWorker' in navigator&&location.protocol.startsWith('http'))navigator.serviceWorker.register('sw.js').catch(()=>{});
boot();
