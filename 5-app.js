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
const BAD=/(porn|sex|xxx|سكس|اباح|إباح|نيك)/i;
let me=null,tab=new URLSearchParams(location.search).get('tab')||'home',uview=null,busy=false,OL=new Set(),chatPeer=null,typingCh=null;
const av=(n,a,big)=>`<div class="av ${big?'big':''}">${a?`<img src="${esc(a)}">`:esc((n||'?')[0].toUpperCase())}</div>`;
const ago=t=>{const en=(localStorage.getItem('t2_lang')==='en');const m=(Date.now()-new Date(t))/6e4;if(m<1)return en?'now':'الآن';if(m<60)return en?((m|0)+'m ago'):`منذ ${m|0} د`;if(m<1440)return en?((m/60|0)+'h ago'):`منذ ${m/60|0} س`;return en?((m/1440|0)+'d ago'):`منذ ${m/1440|0} يوم`};
const toast=m=>{const d=document.createElement('div');d.className='toast';d.textContent=m;document.body.append(d);setTimeout(()=>d.remove(),2500)};
const guard=f=>async(...a)=>{try{await f(...a)}catch(e){toast(e.message||'حصل خطأ')}};
const mtxt=s=>esc(s).replace(/@([\w\u0600-\u06FF]{3,20})/g,'<a href="#" class="mn">\u2066@$1\u2069</a>').replace(/#([\w\u0600-\u06FF_]{2,30})/g,'<a href="#" class="ht">\u2066#$1\u2069</a>');
const at=n=>'\u2066@'+esc(n)+'\u2069';
const b64u=b=>btoa(String.fromCharCode(...new Uint8Array(b))).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
const unb64=s=>Uint8Array.from(atob(s.replace(/-/g,'+').replace(/_/g,'/')),c=>c.charCodeAt(0));
const bioKey=id=>'t2_bio_'+id;
const bioOn=id=>!!localStorage.getItem(bioKey(id));
const bioSupported=()=>!!(window.PublicKeyCredential&&navigator.credentials&&window.isSecureContext);
async function bioEnable(){if(!bioSupported())throw Error('الجهاز أو المتصفح مش بيدعم البصمة');
 if(!(await PublicKeyCredential.isUserVerifyingPlatformAuthenticatorAvailable().catch(()=>false)))throw Error('مفيش بصمة أو وش مسجّل على الجهاز');
 const c=await navigator.credentials.create({publicKey:{challenge:crypto.getRandomValues(new Uint8Array(32)),rp:{name:'تكنو 2'},
  user:{id:crypto.getRandomValues(new Uint8Array(16)),name:me.username,displayName:me.username},
  pubKeyCredParams:[{type:'public-key',alg:-7},{type:'public-key',alg:-257}],
  authenticatorSelection:{authenticatorAttachment:'platform',userVerification:'required',residentKey:'preferred'},timeout:60000,attestation:'none'}});
 localStorage.setItem(bioKey(me.id),b64u(c.rawId))}
async function bioDisable(){localStorage.removeItem(bioKey(me.id))}
async function bioUnlock(){const id=localStorage.getItem(bioKey(me.id));if(!id)return true;
 return !!(await navigator.credentials.get({publicKey:{challenge:crypto.getRandomValues(new Uint8Array(32)),
  allowCredentials:[{type:'public-key',id:unb64(id)}],userVerification:'required',timeout:60000}}))}
function lockScreen(){A.innerHTML=`<div class="splash"><img class="logo-img" src="1-logo-header.webp" onerror="this.onerror=null;this.src='icon-512.png'" alt="تكنو 2"><p style="margin-top:6px;font-weight:700">${esc(me.username)}</p><button class="btn" id="bl" style="margin-top:16px;width:70%">${I.lock} افتح بالبصمة</button><button class="btn ghost sm" id="bout" style="margin-top:12px">تسجيل الخروج</button></div>`;
 $('#bl').onclick=async()=>{const b=$('#bl');if(!b||b.dataset.busy)return;b.dataset.busy='1';const t=b.textContent;b.textContent='...';
  let ok=false;try{ok=await bioUnlock()}catch(e){ok=false}
  if(!ok){if(b&&document.body.contains(b)){delete b.dataset.busy;b.textContent=t}toast('البصمة ما اتقبلتش، جرّب تاني');return}
  sessionStorage.setItem('t2_unlocked','1');tab='home';
  try{await shell()}catch(e){location.reload()}};
 $('#bout').onclick=async()=>{await DB.logout();me=null;auth()}}

const EN={
'تكنو 2':'Tekno 2','تواصل .. شارك .. اكتشف':'Connect .. share .. discover','جاري التحميل...':'Loading...',
'دخول':'Log in','حساب جديد':'New account','إنشاء حساب':'Create account','الإيميل':'Email',
'كلمة السر (6 حروف على الأقل)':'Password (6+ characters)','تذكرني':'Remember me','أو':'or',
'الدخول بواسطة جوجل — قريباً':'Continue with Google — soon','نسيت كلمة السر؟':'Forgot password?',
'الاسم الكامل':'Full name','اسم المستخدم':'Username','إرسال رابط الاستعادة':'Send reset link',
'تم إرسال رابط الاستعادة على إيميلك':'Reset link sent to your email','كلمة السر قصيرة':'Password is too short',
'بيانات غلط أو الإيميل لم يؤكد بعد':'Wrong details, or the email is not confirmed yet',
'الرئيسية':'Home','فيديوهات':'Videos','محادثات':'Chats','إشعارات':'Notifications','حسابي':'Profile',
'بحث':'Search','نشر':'Post','حفظ':'Save','إلغاء':'Cancel','رجوع':'Back','الكل':'All','أشخاص':'People',
'منشورات':'Posts','متابعة':'Follow','إلغاء المتابعة':'Unfollow','تعديل':'Edit','إعدادات':'Settings',
'معلومات الحساب':'Account info','الخصوصية والأمان':'Privacy and safety','الإشعارات':'Notifications',
'المظهر':'Appearance','اللغة':'Language','الدعم والمساعدة':'Help and support','لوحة الأدمن':'Admin panel',
'فتح سريع بالبصمة':'Quick unlock (fingerprint)','تسجيل الخروج':'Log out','حذف الحساب':'Delete account',
'حذف الحساب نهائيًا':'Delete account permanently','الفتح السريع اتقفل':'Quick unlock is off',
'اتفعّل: هتقدر تفتح بالبصمة أو الوش':'On: you can now unlock with fingerprint or face',
'الجهاز أو المتصفح مش بيدعم البصمة':'This device or browser does not support biometrics',
'مفيش بصمة أو وش مسجّل على الجهاز':'No fingerprint or face is set up on this device',
'افتح بالبصمة':'Unlock with fingerprint','البصمة ما اتقبلتش، جرّب تاني':'Fingerprint not accepted, try again',
'جاري الرفع...':'Uploading...','تم الحفظ':'Saved','تم التغيير':'Changed','تم نسخ الرابط':'Link copied',
'قريباً':'Soon','اكتب تعليق':'Write a comment','اكتب ردك...':'Write your reply...','اكتب رسالة...':'Write a message...',
'ابحث باسم المستخدم...':'Search by username...','اكتب باسمك منشورًا...':'Write a post...',
'ابحث عن أشخاص أو كلمات أو #هاشتاج':'Search people, words or #hashtags','مفيش نتايج':'No results',
'مفيش تبليغات':'No reports','مفيش ستوري منتهية':'No expired stories','العربية':'العربية',
'كلمة سر جديدة':'New password','كلمة السر الجديدة':'New password','حصل خطأ':'Something went wrong',
'رجع الاتصال ✅':'Back online ✅','مفيش إنترنت — التطبيق هيحدّث أول ما الاتصال يرجع':'No internet — the app will refresh when the connection returns',
'بيتكتب...':'typing...','● متصل الآن':'● online now','آخر ظهور':'Last seen','رسالة محذوفة':'Deleted message',
'المتابعات وطلبات الصداقة':'Followers and friend requests','التعليقات والردود':'Comments and replies',
'كل الأصدقاء':'All friends','المنشن':'Mentions','الإعجابات':'Likes','الستوريز':'Stories'
};
const lang=()=>localStorage.getItem('t2_lang')||'ar';
function tr(s){const t=s.trim();if(!t)return s;const e=EN[t];if(!e)return s;const lead=s.match(/^\s*/)[0],trail=s.match(/\s*$/)[0];return lead+e+trail}
function applyLang(root){
 const en=lang()==='en';
 document.documentElement.dir=en?'ltr':'rtl';document.documentElement.lang=en?'en':'ar';
 if(!root)return;
 const skip=n=>{for(let p=n;p&&p!==document.body;p=p.parentElement){const c=String(p.className||'');if(/post-body|bubble|cm-body|body-txt|username|bio|desc/.test(c))return true}return false};
 const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,null);
 const nodes=[];while(w.nextNode())nodes.push(w.currentNode);
 for(const n of nodes){const p=n.parentElement;if(!p||/SCRIPT|STYLE|TEXTAREA/.test(p.tagName))continue;
  if(!/[\u0600-\u06FF]/.test(n.nodeValue))continue;
  const orig=n.nodeValue;const key=orig.trim();
  if(en){ if(skip(p))continue; const e=EN[key]; if(e){n.nodeValue=orig.replace(key,e);n.__t2ar=key} }
  else if(n.__t2ar){n.nodeValue=orig.replace(orig.trim(),n.__t2ar);delete n.__t2ar}
 }
 if(en)root.querySelectorAll('[placeholder],[title],[aria-label]').forEach(el=>{['placeholder','title','aria-label'].forEach(a=>{const v=el.getAttribute(a);if(v&&EN[v.trim()])el.setAttribute(a,EN[v.trim()])})});
}
const _rootEl=()=>document.getElementById('app')||document.body;
const applyLangLater=()=>setTimeout(()=>applyLang(_rootEl()),0);
new MutationObserver(ms=>{if(lang()!=='en')return;for(const m of ms){m.addedNodes.forEach(n=>{if(n.nodeType===1)applyLang(n);else if(n.nodeType===3&&n.parentElement)applyLang(n.parentElement)})}}).observe(document.documentElement,{childList:true,subtree:true});
function setLang(l){localStorage.setItem('t2_lang',l);applyLang(_rootEl());toast(l==='en'?'English':'العربية');if(typeof shell==='function')shell()}
function splash(){A.innerHTML=`<div class="splash"><img class="logo-img" src="1-logo-header.webp" onerror="this.onerror=null;this.src='icon-512.png'" alt="تكنو 2"><p style="margin-top:4px;font-weight:700">تواصل .. شارك .. اكتشف</p><div class="spin"></div><p class="mut small">جاري التحميل...</p></div>`}
function offbar(on){let b=document.getElementById('offbar');if(!on){if(b)b.remove();return}if(b)return;b=document.createElement('div');b.id='offbar';b.className='offbar';b.textContent='مفيش إنترنت — التطبيق هيحدّث أول ما الاتصال يرجع';document.body.appendChild(b)}
addEventListener('offline',()=>offbar(true));
addEventListener('online',()=>{offbar(false);toast('رجع الاتصال ✅')});
addEventListener('unhandledrejection',e=>{const m=e&&e.reason&&e.reason.message;if(m&&!/AbortError|Failed to fetch/i.test(m))toast(m)});
async function boot(){if(!navigator.onLine)offbar(true);if(new URLSearchParams(location.search).get('theme')=='light'||localStorage.getItem('t2_theme')=='light')document.documentElement.dataset.theme='light';
 splash();me=await DB.me();try{const q=new URLSearchParams(location.search).get('ref');if(q)localStorage.setItem('t2_ref',q.trim().toUpperCase());const rc=localStorage.getItem('t2_ref');if(me&&rc&&!me.referred_by){const r=await sb.from('profiles').select('id').eq('invite_code',rc).maybeSingle();if(r&&r.data&&r.data.id!==me.id){await sb.from('profiles').update({referred_by:r.data.id}).eq('id',me.id);localStorage.removeItem('t2_ref')}}}catch(e){}if(me){if(bioOn(me.id)&&sessionStorage.getItem('t2_unlocked')!=='1'){lockScreen();return}DB.online(me,s=>{OL=s});DB.touch(me);setInterval(()=>DB.touch(me),6e4);await shell();const h=location.hash.slice(1);if(h=='friends')friendsPage();else if(h=='requests')friendsPage('req');else if(h=='settings')settingsPage();else if(h=='privacy')privacyPage();else if(h=='me'){uview=null;userPage(me.id,1)}else if(h=='chats')chatsPage();else if(h=='pages')pagesPage();else if(h.startsWith('page='))pageView(+h.slice(5));else if(h=='groups')groupsPage();else if(h.startsWith('group='))groupView(+h.slice(6));else if(h.startsWith('chat='))chatPage(h.slice(5));else if(h.startsWith('story='))storyViewer(h.slice(6))}else auth();DB.onRecovery(()=>newpw());DB.onChange(()=>{if(me&&!busy){if(chatPeer&&$('#msgs'))chatPage(chatPeer);else if(['home','notif'].includes(tab)&&!uview)shell(true)}})}
function head(t,back){return`<header>${back?'<button class="btn ghost sm" id="bk">→</button>':''}<div class="logo">${t||'تكنو 2'}</div><div class="mut">${me?'@'+esc(me.username):''}</div></header>`}
function auth(mode='login',err=''){A.innerHTML=`<div class="hero"><img class="logo-img" src="1-logo-header.webp" alt="تكنو 2"></div>
<div class="card"><div class="tabs"><button class="btn ${mode=='login'?'':'ghost'} sm" id="m1">${I.login}دخول</button><button class="btn ${mode=='signup'?'':'ghost'} sm" id="m2">${I.plus}حساب جديد</button></div>
${mode=='signup'?`<div class="field">${I.user}<input id="fn" placeholder="الاسم الكامل" maxlength="60"></div><div class="field">${I.user}<input id="u" placeholder="اسم المستخدم" maxlength="20"></div>`:''}<div class="field">${I.user}<input id="e" type="email" placeholder="الإيميل" dir="ltr"></div>${mode=='reset'?'':`<div class="field">${I.lock}<input id="p" type="password" placeholder="كلمة السر (6 حروف على الأقل)" dir="ltr"></div>`}
${mode=='login'?`<label class="row small" style="margin-top:10px;gap:6px;justify-content:flex-start;cursor:pointer"><input type="checkbox" id="rm" checked style="width:18px;margin:0">تذكرني</label>`:''}
<div id="ts" style="margin-top:10px;display:flex;justify-content:center"></div><p style="color:var(--red);margin-top:8px">${esc(err)}</p><button class="btn" id="go" style="width:100%;margin-top:12px">${mode=='login'?I.login+'دخول':mode=='signup'?I.plus+'إنشاء حساب':'إرسال رابط الاستعادة'}</button>
${mode!='reset'?`<div class="or"><span>أو</span></div><button class="btn ggl" id="gg" disabled>${I.g}<span>الدخول بواسطة جوجل — قريباً</span></button>`:''}
${mode=='login'?'<p class="center" style="margin-top:14px"><a href="#" id="fg">نسيت كلمة السر؟</a></p>':''}
<p class="small legal" style="margin-top:14px">${I.shield}<span>بالتسجيل أنت توافق على <a href="#" id="tm">الشروط</a> و<a href="#" id="pv">الخصوصية</a>. عمرك 13 سنة أو أكتر.</span></p></div>`;
 $('#m1').onclick=()=>auth('login');$('#m2').onclick=()=>auth('signup');$('#pv').onclick=e=>{e.preventDefault();legal('privacy')};$('#tm').onclick=e=>{e.preventDefault();legal('terms')};
 window.__ts='';if(window.TEKNO_CONFIG&&TEKNO_CONFIG.TURNSTILE_SITEKEY){let n=0;const rt=()=>{if(window.turnstile&&$('#ts')){try{turnstile.render('#ts',{sitekey:TEKNO_CONFIG.TURNSTILE_SITEKEY,theme:'dark',callback:t=>{window.__ts=t},'expired-callback':()=>{window.__ts=''},'error-callback':()=>{window.__ts=''}})}catch(x){}}else if(n++<50)setTimeout(rt,200)};rt()}
 if($('#fg'))$('#fg').onclick=e=>{e.preventDefault();auth('reset')};
 $('#go').onclick=async()=>{try{const e=$('#e').value.trim();
  if(window.TEKNO_CONFIG&&TEKNO_CONFIG.TURNSTILE_SITEKEY&&!window.__ts)throw Error('استنى ثواني لحد ما التحقق يخلص وجرب تاني');
  if(mode=='reset'){await DB.reset(e);return auth('login','تم إرسال رابط الاستعادة على إيميلك')}
  const p=$('#p').value;if(p.length<6)throw Error('كلمة السر قصيرة');
  if(mode=='signup'){const u=$('#u').value.replace(/[\u200b-\u200f\u202a-\u202e\u2066-\u2069\s]/g,'').toLowerCase();if(!/^[a-z0-9_\u0600-\u06FF]{3,20}$/.test(u))throw Error('اسم المستخدم: من 3 لـ 20 حرف إنجليزي أو عربي أو أرقام، من غير مسافات أو رموز');$('#u').value=u;await DB.signup(u,e,p,$('#fn').value.trim())}else await DB.login(e,p);
  if(mode=='login'&&$('#rm')&&!$('#rm').checked)addEventListener('pagehide',()=>DB.logout(),{once:true});
  me=await DB.me();if(me)sessionStorage.setItem('t2_unlocked','1');if(!me){if(mode=='signup')return auth('login','تم التسجيل. افتح إيميلك واضغط رابط التأكيد ثم ادخل');throw Error('بيانات غلط أو الإيميل لم يؤكد بعد')}tab='home';shell()}catch(x){auth(mode,x.message)}}}
function newpw(){A.innerHTML=`${head('كلمة سر جديدة')}<div class="card"><input id="p" type="password" placeholder="كلمة السر الجديدة" dir="ltr"><button class="btn" id="go" style="width:100%;margin-top:10px">حفظ</button></div>`;
 $('#go').onclick=guard(async()=>{const p=$('#p').value;if(p.length<6)throw Error('كلمة السر قصيرة');await DB.setPw(p);toast('تم التغيير');boot()})}
const LEGAL={privacy:['سياسة الخصوصية',`نجمع: الإيميل، اسم المستخدم، الصورة، نبذتك، منشوراتك وتعليقاتك وصورك، لتشغيل التطبيق فقط.
لا نبيع بياناتك ولا نشاركها مع إعلانات.
البيانات محفوظة على خوادم Supabase.
تقدر تعدل بياناتك وتحذف منشوراتك في أي وقت، وتطلب حذف حسابك بالتواصل مع الإدارة.
الصور والمنشورات ظاهرة لكل مستخدمي المنصة.
التطبيق للأعمار 13 سنة فأكثر.`],terms:['الشروط والأحكام',`باستخدامك تكنو 2 توافق على الآتي:
• ممنوع المحتوى الإباحي أو العنيف أو المسيء أو التحريض أو التنمر.
• ممنوع انتحال شخصية أو نشر بيانات الغير أو صورهم بدون إذنهم.
• ممنوع الاحتيال والسبام والروابط الضارة.
• أنت مسؤول عن محتواك.
• للإدارة حق حذف أي محتوى وإيقاف أي حساب مخالف بدون إنذار.
• المنصة تُقدَّم كما هي بدون ضمان.`]};
function legal(k){A.innerHTML=`${head(LEGAL[k][0],1)}<div class="card post-txt">${esc(LEGAL[k][1])}</div>`;$('#bk').onclick=()=>me?shell():auth()}
let meP=null,pq='';
 async function shell(keep){const ns=(await DB.notifs(me)).filter(n=>!n.seen).length,y=scrollY;const UN=await DB.unread(me).catch(()=>0);
 if(!meP)meP=await DB.profile(me,me.id).catch(()=>null);
 A.innerHTML=`<header><button class="wbtn wide" id="hb">${I.menu}</button><div class="logo">تكنو 2</div><div class="wsearch wide">${I.search}<input id="wq" placeholder="ابحث باسم المستخدم..." value="${esc(pq)}"></div><div class="wacts wide"><button class="wbtn" id="wb">${I.bell}${ns?`<b class="badge">${ns}</b>`:''}</button><button class="wbtn avb" id="wa">${me.avatar?`<img src="${esc(me.avatar)}">`:esc((me.username||'?')[0].toUpperCase())}<i class="dot"></i></button></div><div class="mut ph">${at(me.username)}</div><button class="wbtn ph" id="ws" style="margin-inline-start:auto">${I.search}</button></header>
<div class="wrap"><aside class="rgt wide"><div class="card side" style="padding:0;overflow:hidden"><div class="mcover"></div><div class="sideb"><div class="av big" style="position:relative">${me.avatar?`<img src="${esc(me.avatar)}">`:esc((me.username||'?')[0].toUpperCase())}<i class="dot"></i></div>
 <div class="name" style="margin-top:6px;font-size:17px">${at(me.username)}</div><div class="mut" style="margin:4px 0">${esc(me.bio||'')}</div>
 <div class="stats"><div><b>${meP?meP.posts:0}</b>منشور</div><div><b>${meP?meP.followers:0}</b>متابع</div><div><b>${meP?meP.following:0}</b>يتابع</div></div>
 <div class="row" style="margin-top:10px;flex-wrap:wrap;gap:6px"><button class="btn sm" id="se">تعديل البيانات</button><button class="btn ghost sm" id="st">الشروط</button><button class="btn ghost sm" id="sp2">الخصوصية</button><button class="btn ghost sm" id="so">خروج</button></div></div></div>
 <div class="card side"><div class="name" style="display:flex;gap:6px;align-items:center">المنشورات المميزة ${I.star}</div><div class="mut center" style="padding:16px 0">لا توجد منشورات بعد.</div></div></aside>
<main id="main"></main>
<aside class="lft wide"><div class="card side center"><img class="logo-img" src="1-logo-header.webp" alt="تكنو 2" style="width:100%"><p class="mut" style="margin-top:2px">شارك لحظاتك مع أصحابك</p><div class="row" style="margin-top:10px;justify-content:center"><button class="btn sm" id="q1">${I.add}نشر</button><button class="btn ghost sm" id="q2">حسابي</button></div><p class="small" style="margin-top:10px"><a href="#" id="q3">الشروط</a> · <a href="#" id="q4">الخصوصية</a></p></div></aside></div>
<nav>${[['home',I.home,'الرئيسية'],['videos',I.vid,'فيديوهات'],['add',I.add,'نشر'],['chats',I.chat,'محادثات'],['notif',I.bell,'إشعارات'],['pages','📄','مجتمع'],['me',I.user,'حسابي']].map(([k,i,l])=>`<button data-t="${k}" class="${tab==k?'on':''}"><span>${i}</span>${l}${k=='notif'&&ns?`<b class="badge">${ns}</b>`:''}${k=='chats'&&UN?`<b class="badge">${UN}</b>`:''}</button>`).join('')}</nav>`;
 document.querySelectorAll('nav button').forEach(b=>b.onclick=()=>{tab=b.dataset.t;uview=null;shell()});
 const go=t=>{tab=t;uview=null;shell()};
 $('#wb').onclick=()=>go('notif');$('#wa').onclick=()=>go('me');$('#hb').onclick=()=>document.body.classList.toggle('hideL');if($('#ws'))$('#ws').onclick=()=>go('people');
 $('#wq').onkeydown=e=>{if(e.key=='Enter'){pq=e.target.value.trim();go('people')}};
 $('#se').onclick=()=>go('me');$('#st').onclick=()=>legal('terms');$('#sp2').onclick=()=>legal('privacy');
 $('#so').onclick=async()=>{await DB.logout();me=null;meP=null;auth()};
 $('#q1').onclick=()=>go('add');$('#q2').onclick=()=>go('me');$('#q3').onclick=e=>{e.preventDefault();legal('terms')};$('#q4').onclick=e=>{e.preventDefault();legal('privacy')};
 if(uview)await userPage(uview);else await({home:()=>feed(),people:people,videos:videosPage,chats:chatsPage,add:compose,notif:notifs,pages:pagesPage,me:()=>userPage(me.id,1),settings:settingsPage,privacy:privacyPage})[tab]();if(location.hash=='#nset'){location.hash='';await notifPage()}if(keep)scrollTo(0,y)}
function cmHTML(p){const top=p.comments.filter(c=>!c.parent);const one=(c,r)=>`<div class="cm ${r?'rep':''}"><b>${esc(c.u)}</b> ${esc(c.t)} <span class="mut">${c.uid===me.id?'<a href="#" data-a="dc" data-c="'+c.id+'">حذف</a>':''} ${r?'':'<a href="#" data-a="rp" data-c="'+c.id+'">رد</a>'}</span></div>`;
 return top.map(c=>one(c)+p.comments.filter(r=>r.parent===c.id).map(r=>one(r,1)).join('')).join('')}
const EMO={like:'👍',love:'❤️',haha:'😂',wow:'😮',sad:'😢',angry:'😠'};
function reactPick(btn,p){document.querySelectorAll('.emojiPop').forEach(x=>x.remove());const pop=document.createElement('div');pop.className='emojiPop reactPop';pop.style.gridTemplateColumns='repeat(6,1fr)';pop.innerHTML=Object.entries(EMO).map(([k,e])=>`<button type="button" data-rk="${k}" title="${k}">${e}</button>`).join('');document.body.append(pop);const r=btn.getBoundingClientRect();pop.style.left=Math.max(6,Math.min(window.innerWidth-210,r.left))+'px';const top=r.top-pop.offsetHeight-6;pop.style.top=(top>8?top:r.bottom+6)+'px';pop.querySelectorAll('button').forEach(b=>b.onclick=async ev=>{ev.stopPropagation();ev.preventDefault();pop.remove();try{await DB.react(me,p,b.dataset.rk);shell(1)}catch(e){toast(e.message||'تعذر')}});setTimeout(()=>document.addEventListener('click',()=>pop.remove(),{once:true}),0)}
const EMOJIS='😀 😃 😄 😁 😆 😅 😂 🤣 😊 😇 🙂 😉 😍 🥰 😘 😋 😜 🤪 🤗 🤔 🤩 😎 🥳 😭 😢 😡 😱 👍 👎 👏 🙏 💪 🔥 ❤️ 💙 💔 🎉 ✅ ⚽ 🏆 🌹 ☕'.split(' ');
function insEmoji(inp,ch){if(!inp)return;const s=inp.selectionStart==null?inp.value.length:inp.selectionStart,e=inp.selectionEnd==null?s:inp.selectionEnd;inp.value=inp.value.slice(0,s)+ch+inp.value.slice(e);try{inp.selectionStart=inp.selectionEnd=s+ch.length}catch(_){}inp.focus()}
function emojiPick(btn,inp){if(!btn||!inp)return;btn.onclick=e=>{e.stopPropagation();e.preventDefault();document.querySelectorAll('.emojiPop').forEach(x=>x.remove());const pop=document.createElement('div');pop.className='emojiPop';pop.innerHTML=EMOJIS.map(x=>`<button type="button">${x}</button>`).join('');document.body.append(pop);const r=btn.getBoundingClientRect();pop.style.left=Math.max(6,Math.min(window.innerWidth-272,r.left-20))+'px';const top=r.top-pop.offsetHeight-6;pop.style.top=(top>8?top:r.bottom+6)+'px';pop.querySelectorAll('button').forEach(b=>b.onclick=ev=>{ev.stopPropagation();insEmoji(inp,b.textContent);pop.remove()});setTimeout(()=>document.addEventListener('click',()=>pop.remove(),{once:true}),0)}}
function msgReact(btn,id,peer){document.querySelectorAll('.emojiPop').forEach(x=>x.remove());const pop=document.createElement('div');pop.className='emojiPop reactPop';pop.style.gridTemplateColumns='repeat(6,1fr)';pop.innerHTML=['👍','❤️','😂','😮','😢','🙏'].map(e=>`<button type="button">${e}</button>`).join('');document.body.append(pop);const r=btn.getBoundingClientRect();pop.style.left=Math.max(6,Math.min(window.innerWidth-210,r.left-100))+'px';const top=r.top-pop.offsetHeight-6;pop.style.top=(top>8?top:r.bottom+6)+'px';pop.querySelectorAll('button').forEach(b=>b.onclick=async ev=>{ev.stopPropagation();pop.remove();try{await DB.reactMsg(me,id,b.textContent);chatPage(peer)}catch(e){toast(e.message||'تعذر')}});setTimeout(()=>document.addEventListener('click',()=>pop.remove(),{once:true}),0)}
function wireEmoji(root){(root||document).querySelectorAll('[data-emo]').forEach(b=>{const inp=b.parentElement&&b.parentElement.querySelector('input,textarea');if(inp)emojiPick(b,inp)})}
function postHTML(p){const lk=p.likes.includes(me.id);const rk=p.reacts?((p.reacts.find(r=>r.u===me.id)||{}).k||(lk?'like':null)):(lk?'like':null);return`<div class="card" data-id="${p.id}"><div class="row" data-a="user" data-u="${p.user_id}" style="cursor:pointer">${av(p.username,p.avatar)}<div class="sp"><div class="name">${esc(p.username)}${p.verified?' <span class="vb">✔</span>':''}</div><div class="mut">${ago(p.at)}${p.edited?' · معدّل':''}</div></div></div>
${p.body?`<div class="post-txt">${mtxt(p.body)}</div>`:''}${p.image?`<img class="post-img" src="${esc(p.image)}">`:''}
<div class="acts"><button data-a="like" class="${rk?'on':''}">${rk?EMO[rk]:'👍'} ${p.likes.length}</button><button data-a="cm">💬 ${p.comments.length}</button><button data-a="share">↗ مشاركة</button><div class="sp"></div><button data-a="more">⋯</button></div>
<div class="cmw" style="display:none">${cmHTML(p)}<div class="row" style="margin-top:8px"><button type="button" class="btn ghost sm" data-emo="1">😊</button><input placeholder="اكتب تعليق" maxlength="500"><button class="btn sm" data-a="send">إرسال</button></div></div></div>`}
async function storyBar(){const gs=await DB.stories(me),mine=await DB.myStories(me);
 const others=gs.filter(g=>g.user_id!==me.id);
 return `<div class="storybar"><div class="stItem" id="stAdd"><div class="stRing ${mine.length?'has':'add'}"><div class="av">${me.avatar?`<img src="${esc(me.avatar)}">`:esc((me.username||'?')[0].toUpperCase())}</div>${mine.length?'':'<i class="plus">+</i>'}</div><div class="stName">قصتك</div></div>
 ${others.map(g=>`<div class="stItem" data-u="${g.user_id}"><div class="stRing ${g.allSeen?'seen':'has'}"><div class="av">${g.avatar?`<img src="${esc(g.avatar)}">`:esc((g.username||'?')[0].toUpperCase())}</div></div><div class="stName">${esc(g.username)}</div></div>`).join('')}</div>`}

function wireStories(){const add=$('#stAdd');if(add)add.onclick=()=>{$('#stFile').click()};
 const f=$('#stFile');if(f)f.onchange=guard(async()=>{const file=f.files[0];if(!file)return;toast('جاري الرفع...');const url=await DB.upload(me,file);await DB.addStory(me,url,'');toast('نُشرت قصتك ✅');tab='home';shell()});
 document.querySelectorAll('.stItem[data-u]').forEach(el=>el.onclick=()=>storyViewer(el.dataset.u))}

async function storyViewer(uid){const gs=await DB.stories(me);const g=gs.find(x=>x.user_id===uid);if(!g)return;let i=0;
 const ov=document.createElement('div');ov.className='stOverlay';document.body.append(ov);
 let timer=null;
 const close=()=>{if(timer)clearInterval(timer);ov.remove()};
 const draw=()=>{const s=g.items[i];if(!s)return close();
  ov.innerHTML=`<div class="stProg">${g.items.map((_,k)=>`<i class="${k<=i?'on':''}"></i>`).join('')}</div>
  <div class="stHead">${av(g.username,g.avatar)}<div class="sp"><div class="name">${esc(g.username)}</div><div class="mut">${ago(s.at)}</div></div><button class="wbtn" id="stx">✕</button></div>
  <img class="stImg" src="${esc(s.image)}">${s.caption?`<div class="stCap">${esc(s.caption)}</div>`:''}`;
  ov.querySelector('#stx').onclick=e=>{e.stopPropagation();close()};
  DB.viewStory(me,s.id).catch(()=>{})};
 const next=()=>{i++;if(i>=g.items.length)return close();draw();if(timer)clearInterval(timer);timer=setInterval(next,5000)};
 ov.onclick=e=>{if(e.target.closest('#stx'))return;const r=ov.getBoundingClientRect();if(e.clientX<r.width/2){if(i>0){i--;draw()}}else next()};
 draw();timer=setInterval(next,5000)}

async function feed(uid,into){const ps=await DB.feed(me,uid);const m=into||$('#main');
 if(!uid&&!into){m.insertAdjacentHTML('beforeend',await storyBar()+`<input type="file" id="stFile" accept="image/*" style="display:none"><div class="card"><div class="row">${av(me.username,me.avatar)}<input id="ct" placeholder="اكتب باسمك منشورًا..." readonly style="cursor:pointer"></div><div class="chips"><button class="chip ci" data-c="i">${I.img}صورة</button><button class="chip cv" data-c="v">${I.vid}فيديو</button><button class="chip cp" data-c="p">${I.poll}استفتاء</button><button class="chip ce" data-c="e">${I.cal}مناسبة</button></div></div>`);
  const ctEl=$('#ct');if(ctEl)ctEl.onclick=()=>{tab='add';shell()};m.querySelectorAll('.chip').forEach(b=>b.onclick=()=>{if(b.dataset.c=='i'){tab='add';shell()}else if(b.dataset.c=='v'){tab='videos';shell()}else toast('قريباً')});try{wireStories()}catch(e){}}
 m.insertAdjacentHTML('beforeend',ps.length?ps.map(postHTML).join(''):'<div class="card center mut">لا توجد منشورات بعد.</div>');try{wireEmoji(m)}catch(e){}try{const seen=window.__vseen||(window.__vseen=new Set());ps.forEach(p=>{if(p.user_id!==me.id&&!seen.has(p.id)){seen.add(p.id);DB.view(me,p.id).catch(()=>{})}})}catch(e){}
 let reply=null;m.addEventListener('click',guard(async e=>{const b=e.target.closest('[data-a]');if(!b)return;e.preventDefault();const c=b.closest('.card'),p=c&&ps.find(x=>x.id==c.dataset.id),a=b.dataset.a;
  if(a=='user'){uview=b.dataset.u;return shell()}
  const ht=e.target.closest('.ht');if(ht){stab='posts';sq=ht.textContent.trim().replace(/\u2066|\u2069/g,'');tab='people';return shell()}
  const mn=e.target.closest('.mn');if(mn){const n=mn.textContent.slice(1);const us=await DB.users(me,n);const u=us.find(x=>x.username===n);if(u){uview=u.id;shell()}return}
  if(a=='like'){reactPick(b,p)}
  else if(a=='cm')c.querySelector('.cmw').style.display='block';
  else if(a=='rp'){reply=+b.dataset.c;const i=c.querySelector('input');i.placeholder='اكتب ردك...';i.focus()}
  else if(a=='dc'){if(confirm('حذف التعليق؟')){await DB.delComment({id:+b.dataset.c});shell(1)}}
  else if(a=='send'){const t=c.querySelector('input').value.trim();if(!t)return;if(BAD.test(t))throw Error('النص مخالف للقواعد');await DB.comment(me,p,t,reply);DB.mentions(me,t).catch(()=>{});shell(1)}
  else if(a=='share'){const u=location.origin+location.pathname;try{navigator.share?await navigator.share({title:'تكنو 2',text:(p.body||'').slice(0,100),url:u}):(await navigator.clipboard.writeText(u),toast('تم نسخ الرابط'))}catch{}}
  else if(a=='more'){if(p.user_id===me.id){const ch=prompt('1 = تعديل المنشور\n2 = حذف المنشور');if(ch=='1'){const t=prompt('عدّل النص',p.body);if(t!==null&&t.trim()&&!BAD.test(t)){await DB.edit(p,t.trim());shell(1)}}else if(ch=='2'&&confirm('متأكد؟')){await DB.del(p);shell(1)}}
   else{const ch=prompt('1 = تبليغ عن المنشور\n2 = حظر '+p.username);if(ch=='1'){await DB.report(me,p,'مخالف');toast('تم التبليغ، شكراً')}else if(ch=='2'&&confirm('حظر؟')){await DB.block(me,p.user_id);shell()}}}}))}
const vidMeta=f=>new Promise((res,rej)=>{const v=document.createElement('video');v.preload='metadata';v.onloadedmetadata=()=>res(v.duration);v.onerror=()=>rej(Error('الملف مش فيديو مدعوم'));v.src=URL.createObjectURL(f)});
function vidThumb(f,t){return new Promise((res,rej)=>{const v=document.createElement('video');v.muted=true;v.playsInline=true;v.preload='auto';const u=URL.createObjectURL(f);v.src=u;v.onloadeddata=()=>{try{v.currentTime=Math.min(0.4,Math.max(0.1,(t||2)/2))}catch(e){}};v.onseeked=()=>{try{const vw=v.videoWidth||480,vh=v.videoHeight||480,w=Math.min(480,vw),c=document.createElement('canvas');c.width=w;c.height=Math.round(w*vh/vw);c.getContext('2d').drawImage(v,0,0,c.width,c.height);c.toBlob(b=>{URL.revokeObjectURL(u);b?res(b):rej(Error('thumb'))},'image/jpeg',.72)}catch(e){rej(e)}};v.onerror=()=>{URL.revokeObjectURL(u);rej(Error('تعذر قراءة الفيديو'))}})}
async function pickVideo(f){const d=await vidMeta(f);if(!isFinite(d)||d<=0)throw Error('الملف مش فيديو صالح');if(d>60.5)throw Error('أقصى طول للفيديو دقيقة واحدة — الفيديو ده '+Math.round(d)+' ثانية');if(f.size>26214400)throw Error('حجم الفيديو أكبر من 25 ميجا — صوّره بجودة أقل');return Math.max(1,Math.round(d))}
function compose(){let img=null,vid=null,vdur=0,vthumb=null;$('#main').innerHTML=`<div class="card"><textarea id="t" maxlength="2000" placeholder="اكتب وصف الفيديو أو المنشور..."></textarea><div id="pv"></div><div class="row" style="margin-top:10px;flex-wrap:wrap"><button type="button" class="btn ghost sm" id="emoT">😊 إيموجي</button><label class="btn ghost sm">📷 صورة<input id="f" type="file" accept="image/*" hidden></label><label class="btn ghost sm">🎬 فيديو (دقيقة كحد أقصى)<input id="fv" type="file" accept="video/*" hidden></label><div class="sp"></div><button class="btn" id="pub">نشر</button></div><p id="er" style="color:var(--red);margin-top:8px"></p><p class="small">ممنوع المحتوى الإباحي والمسيء. أقصى حجم للفيديو 25 ميجا.</p></div>`;
 $('#f').onchange=guard(async e=>{const f=e.target.files[0];if(!f)return;vid=null;vdur=0;img=await DB.upload(me,f);$('#pv').innerHTML=`<img class="post-img" src="${img}">`});
 $('#fv').onchange=guard(async e=>{const f=e.target.files[0];if(!f)return;toast('بنتأكد من الفيديو...');vdur=await pickVideo(f);toast('جاري رفع الفيديو...');vid=await DB.uploadVideo(me,f,vdur);img=null;vthumb=await vidThumb(f,vdur).then(b=>DB.upload(me,new File([b],'thumb.jpg',{type:'image/jpeg'}))).catch(()=>null);$('#pv').innerHTML=`<video src="${esc(vid)}" controls playsinline style="width:100%;border-radius:14px;display:block"></video><div class="mut small" style="margin-top:6px">المدة: ${vdur} ثانية</div>`});
 emojiPick($('#emoT'),$('#t'));
 $('#pub').onclick=guard(async()=>{const t=$('#t').value.trim();if(!t&&!img&&!vid)return;if(BAD.test(t))return ($('#er')||{}).textContent='النص مخالف لقواعد التطبيق';if(vid){if(t.length>300)return ($('#er')||{}).textContent='وصف الفيديو 300 حرف كحد أقصى';await DB.addVideo(me,vid,t,vdur,vthumb);toast('تم نشر الفيديو ✅');tab='videos';return shell()}await DB.post(me,t,img);DB.mentions(me,t).catch(()=>{});tab='home';shell()})}
async function videosPage(){const vs=await DB.videos(me);const m=$('#main');
 m.innerHTML=`<div class="reels"><button class="btn" id="vadd" style="width:100%">＋ فيديو جديد (دقيقة كحد أقصى)</button>${vs.length?vs.map(v=>`<div class="reel" data-v="${v.id}"><video class="reelVid" src="${esc(v.video)}${v.thumb?'':'#t=0.2'}" poster="${esc(v.thumb||'')}" controls playsinline preload="metadata"></video>
  <div class="reelInfo"><div class="row" data-a="u" data-u="${v.user_id}" style="cursor:pointer">${av(v.username,v.avatar)}<div class="sp"><div class="name">${esc(v.username)}</div><div class="mut">${ago(v.at)} · ${v.duration} ثانية</div></div></div>
  ${v.caption?`<div class="reelCap">${mtxt(v.caption)}</div>`:''}
  <div class="row" style="gap:8px;margin-top:8px"><button class="btn ghost sm" data-a="like">${v.likes.includes(me.id)?'❤️':'🤍'} ${v.likes.length}</button><button class="btn ghost sm" data-a="cm">💬 ${v.comments.length}</button>${v.user_id===me.id?'<div class="sp"></div><button class="btn ghost sm" data-a="del">🗑 حذف</button>':''}</div>
  <div class="vcw" style="display:none">${v.comments.length?v.comments.map(c=>`<div class="cm"><b>${esc(c.u)}</b> ${esc(c.t)}</div>`).join(''):'<div class="mut small">لا تعليقات لسه</div>'}<div class="row" style="margin-top:6px"><button type="button" class="btn ghost sm" data-emo="1">😊</button><input placeholder="اكتب تعليق" maxlength="500" style="margin:0"><button class="btn sm" data-a="send">إرسال</button></div></div></div>`).join(''):'<div class="card center mut" style="margin:12px">مفيش فيديوهات لسه — من ➕ انشر أول فيديو</div>'}</div>`;
 try{wireEmoji(m)}catch(e){}
 $('#vadd').onclick=()=>{tab='add';shell()};
 m.addEventListener('click',guard(async e=>{const b=e.target.closest('[data-a]');if(!b)return;const r=b.closest('.reel'),v=r&&vs.find(x=>x.id==r.dataset.v),a=b.dataset.a;
  if(a=='u'){uview=b.dataset.u;return shell()}
  if(a=='like'){await DB.likeVideo(me,v);return videosPage()}
  if(a=='cm'){const w=r.querySelector('.vcw');w.style.display=w.style.display=='none'?'block':'none';return}
  if(a=='send'){const t=r.querySelector('.vcw input').value.trim();if(!t)return;if(BAD.test(t))throw Error('النص مخالف للقواعد');await DB.commentVideo(me,v,t);return videosPage()}
  if(a=='del'){if(confirm('تحذف الفيديو؟')){await DB.delVideo(v);toast('تم حذف الفيديو');videosPage()}}}))}
let sq='',stab='all';
async function people(){const uq=new URLSearchParams(location.search).get('q');if(uq)sq=uq;const m=$('#main');
 m.innerHTML=`<div style="margin:12px 12px 0"><div class="field" style="margin-top:0">${I.search}<input id="q" placeholder="ابحث عن أشخاص أو كلمات أو #هاشتاج" value="${esc(sq)}"></div>
 <div class="tabs" style="margin-top:10px"><button class="btn ${stab=='all'?'':'ghost'} sm" data-s="all">الكل</button><button class="btn ${stab=='people'?'':'ghost'} sm" data-s="people">أشخاص</button><button class="btn ${stab=='posts'?'':'ghost'} sm" data-s="posts">منشورات</button></div></div><div id="res"></div>`;
 let found=[];
 const load=async()=>{const q=$('#q').value.trim();sq=q;const res=$('#res');if(!q){found=[];res.innerHTML='<div class="card center mut">اكتب اسم أو كلمة أو #هاشتاج</div>';return}
  const tag=q.startsWith('#');found=[];
  const us=(stab=='posts')?[]:await DB.users(me,tag?'':q).catch(()=>[]);
  const ps=(stab=='people')?[]:await DB.searchPosts(me,q).catch(()=>[]);
  let html='';
  if(us.length&&stab!='posts')html+=`<div class="card"><div class="name" style="margin-bottom:4px">أشخاص (${us.length})</div>${us.map(u=>`<div class="row" style="margin-top:10px" data-id="${u.id}"><div class="row sp" data-a="user" style="cursor:pointer">${av(u.username,u.avatar)}<div><div class="name">${esc(u.username)}</div><div class="mut">${esc(u.bio||'')}</div></div></div><button class="btn sm ${u.following?'ghost':''}" data-a="f">${u.following?'إلغاء المتابعة':'متابعة'}</button></div>`).join('')}</div>`;
  if(stab!='people'){html+=`<div style="position:relative;z-index:2;margin:16px 6px 0;font-weight:800;font-size:13px;color:var(--cy)">منشورات ${tag?'في '+esc(q):'فيها "'+esc(q)+'"'} (${ps.length})</div>`;html+=ps.length?ps.map(postHTML).join(''):'<div class="card center mut">مفيش منشورات مطابقة</div>';}
  found=ps;res.innerHTML=html||'<div class="card center mut">مفيش نتايج</div>';
  res.onclick=guard(async e=>{const b=e.target.closest('[data-a]');if(!b)return;e.preventDefault();
   const card=b.closest('.card[data-id]'),p=card&&found.find(x=>x.id==card.dataset.id),a=b.dataset.a;
   const urow=b.closest('[data-id]');const uid2=b.dataset.u||(urow&&urow.dataset.id)||(card&&card.dataset.id)
   if(a=='user'){uview=uid2;return shell()}
   if(a=='f'){const uu=us.find(u=>u.id===uid2);if(uu){await DB.follow(me,uu)}return load()}
   if(!p)return;
   if(a=='like'){await DB.like(me,p);return load()}
   if(a=='cm'){const w=card.querySelector('.cmw');w.style.display=w.style.display=='none'?'block':'none';return}
   if(a=='send'){const t=card.querySelector('.cmw input').value.trim();if(!t)return;if(BAD.test(t))throw Error('النص مخالف للقواعد');await DB.comment(me,p,t);return load()}
   if(a=='more'){if(p.user_id===me.id){if(confirm('تحذف المنشور؟')){await DB.del(p);load()}}else if(confirm('تبليغ عن المنشور؟')){await DB.report(me,p,'مخالف');toast('تم التبليغ، شكراً')}}
   else if(a=='share'){const u=location.origin+location.pathname;try{navigator.share?await navigator.share({title:'تكنو 2',url:u}):(await navigator.clipboard.writeText(u),toast('تم نسخ الرابط'))}catch{}}})};
 m.querySelectorAll('[data-s]').forEach(b=>b.onclick=()=>{stab=b.dataset.s;people()});
 let t;$('#q').oninput=()=>{clearTimeout(t);t=setTimeout(load,350)};
 $('#q').onkeydown=e=>{if(e.key=='Enter'){clearTimeout(t);load()}};
 load()}
async function notifs(){const ns=await DB.notifs(me);const T={like:'أعجب بمنشورك ❤️',comment:'علّق على منشورك 💬',reply:'رد على تعليقك ↩️',follow:'بدأ يتابعك 👤',follow_req:'طلب يتابعك 📩',follow_accept:'قبل طلب متابعتك ✅',mention:'ذكرك في منشور 🏷️',vlike:'أعجب بفيديوك 🎬',vcomment:'علّق على فيديوك 💬',gpost:'نشر في مجموعة 📣'};
 $('#main').innerHTML=`<div class="card row" style="padding:10px 14px"><div class="sp name">الإشعارات (${ns.length})</div>${ns.length?'<button class="btn ghost sm" id="ncl">مسح الكل</button>':''}</div>`+(ns.length?ns.map(n=>`<div class="card row" style="${n.seen?'':'border-color:var(--ac)'}">${av(n.u)}<div class="sp"><b>${esc(n.u)}</b> ${T[n.kind]||''}<div class="mut">${ago(n.at)}</div></div></div>`).join(''):'<div class="card center mut">مفيش إشعارات</div>');if($('#ncl'))$('#ncl').onclick=guard(async()=>{if(confirm('تمسح كل الإشعارات؟')){await DB.clearNotifs(me);toast('اتمسحت');notifs()}});await DB.seen(me)}
async function dashPage(uid){const s=await DB.stats(me,uid||me.id);const mx=Math.max(1,...s.days.map(d=>d.v));const m=$('#main');
 m.innerHTML=`<div class="card"><div class="row"><button class="btn ghost sm" id="dbk">→ رجوع</button><div class="sp name">لوحة المنشئ</div></div>
 <div class="row" style="gap:8px;margin-top:10px;flex-wrap:wrap">${[['المشاهدات',s.views],['الإعجابات',s.likes],['التعليقات',s.comments],['المتابعون',s.followers],['المنشورات',s.posts]].map(([k,v])=>`<div class="card center" style="flex:1;min-width:88px;padding:10px"><div class="name" style="font-size:18px">${v}</div><div class="mut small">${k}</div></div>`).join('')}</div>
 <div class="name" style="margin-top:16px">المشاهدات — آخر 14 يوم</div>
 <div class="row" style="align-items:flex-end;gap:3px;height:84px;margin-top:8px">${s.days.map(d=>`<div title="${d.d}: ${d.v} مشاهدة" style="flex:1;background:var(--cy,#2f8fff);height:${Math.max(3,Math.round(d.v/mx*80))}px;border-radius:4px;min-width:6px"></div>`).join('')}</div>
 <div class="name" style="margin-top:16px">أفضل المنشورات</div>
 ${s.top.length?s.top.map(t=>`<div class="row" style="padding:8px 0;border-bottom:1px solid rgba(255,255,255,.07)"><div class="sp" style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${esc(t.body||'(بدون نص)')}</div><span class="mut small">👁 ${t.views} · ❤️ ${t.likes} · 💬 ${t.comments}</span></div>`).join(''):'<div class="mut small" style="margin-top:6px">لا منشورات بعد</div>'}
 </div>`;
 const b=$('#dbk');if(b)b.onclick=()=>{uview=null;userPage(uid||me.id,1)}}
async function userPage(id,mine){const u=await DB.profile(me,id),m=$('#main');const locked=u.is_private&&!u.iFollow&&!mine;
 m.innerHTML=`${uview?'<div style="margin:12px 12px 0"><button class="btn ghost sm" id="bk">→ رجوع</button></div>':''}<div class="card" style="padding:0;overflow:hidden"><div class="cover" style="${u.cover?`background-image:url(${esc(u.cover)})`:''}"></div><div style="padding:0 14px 14px;margin-top:-42px"><div style="position:relative;display:inline-block">${av(u.username,u.avatar,1)}${OL.has(id)?'<i class="dot"></i>':''}</div>
 <div class="name" style="margin-top:8px;font-size:18px">${esc(u.full_name||u.username)}${u.is_verified?' <span class="vb">✔</span>':''}</div><div class="mut">${at(u.username)}</div>
 <div style="margin:4px 0">${OL.has(id)?'<span class="onl">● متصل الآن</span>':u.last_seen?`<span class="mut">آخر ظهور ${ago(u.last_seen)}</span>`:''}</div><div class="mut" style="margin:6px 0">${esc(u.bio||'')}</div>
 <div class="stats"><div><b>${u.posts}</b>منشور</div><div><b>${u.followers}</b>متابع</div><div><b>${u.following}</b>يتابع</div></div>
 ${mine?'<div class="row" style="margin-top:12px;flex-wrap:wrap;gap:6px"><button class="btn sm" id="ed">تعديل الحساب</button><button class="btn ghost sm" id="fr2">أصدقاء</button><button class="btn ghost sm" id="stg">الإعدادات</button><button class="btn ghost sm" id="dash">📊 لوحة المنشئ</button><button class="btn ghost sm" id="tm">الشروط</button><button class="btn ghost sm" id="pr">الخصوصية</button><div class="sp"></div><button class="btn ghost sm" id="lo">خروج</button></div>':`<div class="row" style="margin-top:12px;gap:6px"><button class="btn sm ${u.iFollow||u.requested?'ghost':''}" id="fl">${u.iFollow?'إلغاء المتابعة':u.requested?'تم إرسال الطلب':'متابعة'}</button><button class="btn ghost sm" id="rp2">تبليغ</button><button class="btn ghost sm" id="msg2">مراسلة</button></div>`}</div></div><div class="mut" style="margin:0 16px">المنشورات</div><div id="ps"></div>`;
 if($('#bk'))$('#bk').onclick=()=>{uview=null;shell()};
 if($('#dash'))$('#dash').onclick=()=>dashPage(me.id);
 if($('#dash')&&!me.pro_mode)$('#dash').remove();
 if(me.pro_mode&&$('#dash')){const b=document.createElement('button');b.className='btn ghost sm';b.id='invb';b.textContent='🎟 دعوة أصدقاء';b.onclick=()=>invitePage();$('#dash').parentElement.insertBefore(b,$('#dash').nextSibling)}
 if(mine){$('#lo').onclick=async()=>{await DB.logout();me=null;meP=null;auth()};$('#pr').onclick=()=>legal('privacy');$('#tm').onclick=()=>legal('terms');$('#ed').onclick=()=>editPage(u);$('#fr2').onclick=()=>friendsPage();$('#stg').onclick=()=>settingsPage()}
 else{$('#fl').onclick=guard(async()=>{await DB.follow(me,{id,following:u.iFollow,requested:u.requested,is_private:u.is_private});meP=null;shell()});$('#rp2').onclick=guard(async()=>{if(confirm('تبليغ عن هذا الحساب؟')){await DB.reportUser(me,id);toast('تم التبليغ، شكراً')}});$('#msg2').onclick=()=>chatPage(id)}
 if(locked){$('#ps').innerHTML='<div class="card center mut">🔒 حساب خاص — تابع الحساب عشان تشوف المنشورات</div>';return}
 await feed(id,$('#ps'))}
async function chatsPage(){const list=await DB.chatList(me);const th=await DB.myThreads(me).catch(()=>[]);const m=$('#main');
 m.innerHTML=`<div style="margin:12px 12px 0"><button class="btn ghost sm" id="bk">→ رجوع</button></div><div class="card"><div class="row"><div class="name" style="margin-bottom:4px">المحادثات</div><div class="sp"></div><button class="btn sm" id="nchat">✏️ محادثة جديدة</button></div>${list.length?list.map(c=>`<div class="row chatrow" data-p="${c.peer}" style="margin-top:10px;cursor:pointer"><div style="position:relative">${av(c.username,c.avatar)}${OL.has(c.peer)?'<i class="dot"></i>':''}</div><div class="sp"><div class="name">${esc(c.username)} ${c.muted?'🔕':''}</div><div class="mut">${c.mine?'أنت: ':''}${esc(c.last||'')}</div></div><div class="mut small">${ago(c.at)}</div></div>`).join(''):`<div class="center" style="padding:18px 8px"><div style="font-size:42px;line-height:1">💬</div><div class="name" style="margin-top:8px">مفيش محادثات لسه</div><div class="mut" style="margin-top:6px;max-width:260px;margin-inline:auto">دوّر على صاحبك باسمه وابعتله أول رسالة — كل محادثاتك هتظهر هنا.</div><button class="btn" id="nchat2" style="margin-top:14px">✏️ ابدأ محادثة</button></div>`}</div>`;
 $('#bk').onclick=()=>shell();
 m.querySelector('.card').insertAdjacentHTML('afterend',`<div class="card"><div class="row"><div class="name">المجموعات</div><div class="sp"></div><button class="btn sm" id="nth">👥 مجموعة جديدة</button></div>${th.length?th.map(t=>`<div class="row chatrow" data-t="${t.id}" style="margin-top:10px;cursor:pointer"><div class="av">👥</div><div class="sp"><div class="name">${esc(t.name)}</div><div class="mut">${esc((t.last||'').slice(0,40)||'مجموعة جديدة')}</div></div><div class="mut small">${ago(t.at)}</div></div>`).join(''):'<div class="mut center" style="padding:12px">مفيش مجموعات لسه — اعمل مجموعة وابدأ كلام مع أصحابك</div>'}</div>`);
 const nth=$('#nth');if(nth)nth.onclick=()=>newThread();
 m.querySelectorAll('.chatrow[data-t]').forEach(r=>r.onclick=()=>threadPage(r.dataset.t));
 const open=()=>newChat();
 const a=$('#nchat'),b2=$('#nchat2');if(a)a.onclick=open;if(b2)b2.onclick=open;
 m.querySelectorAll('.chatrow').forEach(r=>r.onclick=()=>{chatPeer=r.dataset.p;chatPage(r.dataset.p)})}

async function newChat(){const wrap=document.createElement('div');wrap.className='sheetPop';
 wrap.innerHTML=`<div class="row"><div class="name">محادثة جديدة</div><div class="sp"></div><button class="btn ghost sm" id="ncc">✕</button></div><input id="ncq" placeholder="ابحث بالاسم أو @المستخدم" style="margin-top:10px"><div id="ncr" style="margin-top:10px"><div class="mut center" style="padding:10px">جاري التحميل...</div></div>`;
 document.body.append(wrap);
 wrap.querySelector('#ncc').onclick=ev=>{ev.stopPropagation();wrap.remove()};
 const box=wrap.querySelector('#ncr');
 const render=async q=>{box.innerHTML='<div class="mut center" style="padding:10px">جاري التحميل...</div>';let us=[];try{us=await DB.users(me,q)}catch(e){}
  box.innerHTML=us.length?us.map(u=>`<div class="row" style="margin-top:8px"><div class="row sp" data-go="${u.id}" style="cursor:pointer">${av(u.username,u.avatar)}<div><div class="name">${esc(u.full_name||u.username)}</div><div class="mut">${at(u.username)}</div></div></div><button class="btn sm" data-go="${u.id}">مراسلة</button></div>`).join(''):'<div class="mut center" style="padding:12px">مفيش حد بالاسم ده</div>'};
 await render('');
 let t=null;wrap.querySelector('#ncq').oninput=ev=>{clearTimeout(t);const q=ev.target.value.trim();t=setTimeout(()=>render(q),300)};
 box.onclick=ev=>{const b=ev.target.closest('[data-go]');if(!b)return;wrap.remove();chatPeer=b.dataset.go;chatPage(b.dataset.go)}}

async function threadPage(id){const ms=await DB.threadMsgs(me,id);const mb=await DB.threadMembers(id).catch(()=>[]);const th=(await DB.myThreads(me).catch(()=>[])).find(x=>String(x.id)===String(id))||{name:'مجموعة'};
 const m=$('#main');
 m.innerHTML=`<div class="card" style="padding:10px 14px"><div class="row"><button class="btn ghost sm" id="tbk">→</button><div class="av">👥</div><div class="sp"><div class="name">${esc(th.name)}</div><div class="mut">${mb.length} أعضاء · ${esc(mb.map(u=>u.username).slice(0,3).join(' · '))}</div></div></div></div><div class="card"><div id="tmsgs">${ms.length?ms.map(bubble).join(''):'<div class="mut center" style="padding:14px">مفيش رسائل — ابدأ الكلام</div>'}</div><div class="row" style="margin-top:10px"><input id="tq" placeholder="اكتب رسالة..." style="flex:1"><button class="btn sm" id="ts">➤</button></div></div>`;
 $('#tbk').onclick=()=>chatsPage();
 const send=guard(async()=>{const v=$('#tq').value.trim();if(!v)return;await DB.sendThread(me,id,v);threadPage(id)});
 $('#ts').onclick=send;$('#tq').onkeydown=e=>{if(e.key==='Enter')send()}}

async function newThread(){const wrap=document.createElement('div');wrap.className='sheetPop';
 wrap.innerHTML=`<div class="row"><div class="name">مجموعة جديدة</div><div class="sp"></div><button class="btn ghost sm" id="ntc">✕</button></div><input id="ntn" placeholder="اسم المجموعة" style="margin-top:10px"><input id="ntq" placeholder="ابحث عن أشخاص" style="margin-top:8px"><div id="ntr" style="margin-top:10px"><div class="mut center" style="padding:10px">جاري التحميل...</div></div><button class="btn" id="ntgo" style="margin-top:12px;width:100%">إنشاء المجموعة</button>`;
 document.body.append(wrap);
 const picked=new Set();
 wrap.querySelector('#ntc').onclick=()=>wrap.remove();
 const box=wrap.querySelector('#ntr');
 const render=async q=>{box.innerHTML='<div class="mut center" style="padding:10px">جاري التحميل...</div>';let us=[];try{us=await DB.users(me,q)}catch(e){}
  box.innerHTML=us.map(u=>`<div class="row" data-pk="${u.id}" style="margin-top:6px;cursor:pointer;opacity:${picked.has(u.id)?1:.65}"><div class="av">${esc((u.username||'?')[0].toUpperCase())}</div><div class="sp"><div class="name">${esc(u.full_name||u.username)}</div><div class="mut">${at(u.username)}</div></div><div class="mut">${picked.has(u.id)?'✓':''}</div></div>`).join('')||'<div class="mut center" style="padding:10px">مفيش نتائج</div>'};
 await render('');
 box.onclick=ev=>{const r=ev.target.closest('[data-pk]');if(!r)return;const id=r.dataset.pk;if(picked.has(id))picked.delete(id);else picked.add(id);render(wrap.querySelector('#ntq').value.trim())};
 let t=null;wrap.querySelector('#ntq').oninput=ev=>{clearTimeout(t);const q=ev.target.value.trim();t=setTimeout(()=>render(q),300)};
 wrap.querySelector('#ntgo').onclick=guard(async()=>{const nm=wrap.querySelector('#ntn').value.trim();if(nm.length<3)return toast('اسم المجموعة 3 حروف على الأقل');if(!picked.size)return toast('اختار حد على الأقل');const id=await DB.createThread(me,nm,[...picked]);wrap.remove();threadPage(id)})}

async function chatPage(peer){chatPeer=peer;const u=await DB.profile(me,peer);const ms=await DB.chat(me,peer);await DB.markRead(me,peer);const muted=await DB.muted(me,peer);const m=$('#main');
 m.innerHTML=`<div class="card" style="padding:10px 14px"><div class="row"><button class="btn ghost sm" id="bk">→</button><div style="position:relative">${av(u.username,u.avatar)}${OL.has(peer)?'<i class="dot"></i>':''}</div><div class="sp"><div class="name">${esc(u.full_name||u.username)}</div><div class="mut" id="tstate">${OL.has(peer)?'<span class="onl">● متصل الآن</span>':at(u.username)}</div></div><button class="btn ghost sm" id="msr">🔍</button><button class="btn ghost sm" id="mute">${muted?'🔕':'🔔'}</button></div>
 <div id="srch" style="display:none;margin-top:8px"><input id="sq" placeholder="ابحث في المحادثة"></div></div>
 <div class="msgs" id="msgs">${ms.length?ms.map(bubble).join(''):'<div class="mut center" style="padding:16px">ابدأ المحادثة 👋</div>'}</div>
 <div class="card row" style="padding:8px 10px;position:sticky;bottom:74px"><button class="btn ghost sm" id="pic">📷</button><button class="btn ghost sm" id="mic">🎤</button><button type="button" class="btn ghost sm" id="emo">😊</button><button type="button" class="btn ghost sm" id="stk">🎨</button><input id="tx" placeholder="اكتب رسالة..." style="margin:0"><button class="btn sm" id="snd">➤</button></div>
 <input type="file" id="fi" accept="image/*" style="display:none">`;
 let replyTo=null;
 const sc=()=>{const el=$('#msgs');if(el)el.scrollTop=el.scrollHeight};
 m.querySelectorAll('[data-pin]').forEach(b=>b.onclick=guard(async ev=>{ev.stopPropagation();const id=+b.dataset.pin;const msg=ms.find(x=>x.id===id);await DB.setPin(id,!msg.pinned);chatPage(peer)}));
 const pinMsg=ms.filter(x=>x.pinned&&!x.deleted).pop();
 if(pinMsg){const bar=document.createElement('div');bar.className='pinbar';bar.innerHTML=`<span>📌 ${esc((pinMsg.body||'رسالة مثبتة').slice(0,60))}</span><span id="pinX" style="cursor:pointer">✕</span>`;const mm=document.querySelector('#msgs');if(mm)mm.parentElement.insertBefore(bar,mm);bar.querySelector('#pinX').onclick=guard(async()=>{await DB.setPin(pinMsg.id,false);chatPage(peer)})}
 m.querySelectorAll('[data-rp]').forEach(b=>b.onclick=ev=>{ev.stopPropagation();const id=+b.dataset.rp;const msg=ms.find(x=>x.id===id);replyTo=id;let bar=$('#repbar');if(!bar){bar=document.createElement('div');bar.id='repbar';bar.className='repbar';const inp=$('#tx');inp.parentElement.parentElement.insertBefore(bar,inp.parentElement)}bar.innerHTML=`<span class="sp">بترد على: ${esc(((msg&&msg.body)||'').slice(0,50)||'رسالة')}</span><span id="repX" style="cursor:pointer">✕</span>`;bar.querySelector('#repX').onclick=()=>{replyTo=null;bar.remove()}});
 m.querySelectorAll('[data-rm]').forEach(b=>b.onclick=ev=>{ev.stopPropagation();msgReact(b,+b.dataset.rm,peer)});
 m.querySelectorAll('[data-fw]').forEach(b=>b.onclick=ev=>{ev.stopPropagation();fwdPick(ms.find(x=>x.id===+b.dataset.fw))});
 emojiPick($('#emo'),$('#tx'));
 const STK=['😀','😍','😂','😎','🥳','😴','🤔','😭','😡','🤯','👍','🙏','🔥','❤️','🎉','💪','🐱','🐶','🌹','☕','⚽','🏆','✅','💔'];
 $('#stk').onclick=e=>{e.stopPropagation();document.querySelectorAll('.emojiPop').forEach(x=>x.remove());const pop=document.createElement('div');pop.className='emojiPop';pop.style.gridTemplateColumns='repeat(6,1fr)';pop.innerHTML=STK.map(s=>`<button type="button" class="stkbtn">${s}</button>`).join('');document.body.append(pop);const r=$('#stk').getBoundingClientRect();pop.style.left=Math.max(6,Math.min(window.innerWidth-260,r.left-40))+'px';const top=r.top-pop.offsetHeight-6;pop.style.top=(top>8?top:r.bottom+6)+'px';pop.querySelectorAll('.stkbtn').forEach(b=>b.onclick=guard(async ev=>{ev.stopPropagation();pop.remove();await DB.send(me,peer,'[[st:'+b.textContent+']]');chatPage(peer)}));setTimeout(()=>document.addEventListener('click',()=>pop.remove(),{once:true}),0)};
 $('#bk').onclick=()=>{chatPeer=null;chatsPage()};
 $('#msr').onclick=()=>{const s=$('#srch');s.style.display=s.style.display=='none'?'block':'none';if(s.style.display=='block')$('#sq').focus()};
 $('#sq').oninput=guard(async()=>{const q=$('#sq').value.trim();if(!q){$('#msgs').innerHTML=ms.map(bubble).join('');return}const r=await DB.searchMsgs(me,peer,q);$('#msgs').innerHTML=r.length?r.map(x=>`<div class="b ${x.mine?'mine':'them'}">${esc(x.body)}<div class="bt">${ago(x.at)}</div></div>`).join(''):'<div class="mut center" style="padding:14px">مفيش نتايج</div>'});
 $('#mute').onclick=guard(async()=>{const on=!muted;await DB.mute(me,peer,on);toast(on?'تم كتم المحادثة':'تم إلغاء الكتم');chatPage(peer)});
 $('#pic').onclick=()=>$('#fi').click();
 let rec=null,chunks=[],t0=0;
 $('#mic').onclick=guard(async()=>{
  if(rec&&rec.state=='recording'){rec.stop();return}
  if(!navigator.mediaDevices||!window.MediaRecorder)throw Error('التسجيل الصوتي مش مدعوم في المتصفح ده');
  const st=await navigator.mediaDevices.getUserMedia({audio:true});
  chunks=[];rec=new MediaRecorder(st);
  rec.ondataavailable=e=>{if(e.data&&e.data.size)chunks.push(e.data)};
  rec.onstop=guard(async()=>{try{st.getTracks().forEach(t=>t.stop())}catch(e){}const dur=(Date.now()-t0)/1000;const b=new Blob(chunks,{type:(rec&&rec.mimeType)||'audio/webm'});rec=null;const mb=$('#mic');if(mb)mb.textContent='🎤';toast('جاري رفع الرسالة الصوتية...');await DB.sendVoice(me,peer,b,dur);chatPage(peer)});
  rec.start();t0=Date.now();$('#mic').textContent='⏹';toast('بنسجل... دوس ⏹ عشان توقف وتبعت')});
 $('#fi').onchange=guard(async()=>{const f=$('#fi').files[0];if(!f)return;toast('جاري الرفع...');const url=await DB.upload(me,f);await DB.send(me,peer,'',url);chatPage(peer)});
 const snd=guard(async()=>{const t=$('#tx').value.trim();if(!t)return;if(BAD.test(t))throw Error('النص مخالف للقواعد');$('#tx').value='';await DB.send(me,peer,t,null,replyTo);chatPage(peer)});
 $('#snd').onclick=snd;$('#tx').onkeydown=e=>{if(e.key=='Enter')snd()};
 $('#msgs').onclick=guard(async e=>{const d=e.target.closest('[data-del]');if(!d)return;if(confirm('تحذف الرسالة؟')){await DB.delMsg({id:d.dataset.del});chatPage(peer)}});
 if(DB.mode=='live'){try{if(typingCh&&typingCh.unsubscribe)typingCh.unsubscribe();const{data,ch}=await DB.typingChannel(me,peer,()=>{const t=$('#tstate');if(t)t.innerHTML='<span class="onl">بيكتب...</span>';setTimeout(()=>{const t2=$('#tstate');if(t2)t2.innerHTML=OL.has(peer)?'<span class="onl">● متصل الآن</span>':at(u.username)},2500)});typingCh=ch;$('#tx').oninput=()=>DB.typingSend(me,peer)}catch(e){}}
 sc()}
const fwdBody=m=>m.body||(m.image?'📷 صورة':'');
async function fwdPick(msg){if(!msg)return;if(msg.audio)return toast('الرسائل الصوتية مش بتتحوّل');
 const list=await Promise.all((await DB.chatList(me)).map(async c=>c.username?c:{...c,username:((await DB.profile(me,c.peer).catch(()=>null))||{}).username||'محادثة'}));const wrap=document.createElement('div');wrap.className='sheetPop';
 wrap.innerHTML='<div class="name" style="margin-bottom:8px">حوّل الرسالة إلى</div>'+(list.length?list.map(c=>`<button type="button" class="btn ghost sm" data-f="${c.peer}" style="display:block;width:100%;margin-bottom:6px">${esc(c.username||'محادثة')}</button>`).join(''):'<div class="mut">مفيش محادثات</div>');
 document.body.append(wrap);
 wrap.querySelectorAll('[data-f]').forEach(b=>b.onclick=guard(async ev=>{ev.stopPropagation();await DB.send(me,b.dataset.f,fwdBody(msg),msg.image||undefined);wrap.remove();toast('تم التحويل ✅')}));
 setTimeout(()=>document.addEventListener('click',()=>wrap.remove(),{once:true}),0)}
function bubble(x){const st=/^\[\[st:(.+)\]\]$/.exec(x.body||'');return `<div class="b ${x.mine?'mine':'them'}">${x.reply?`<div class="qrep">↩ ${esc((x.replyBody||'').slice(0,60)||'رسالة')}</div>`:''}${x.deleted?'<i class="mut">رسالة محذوفة</i>':(x.audio?`<audio controls preload="metadata" src="${esc(x.audio)}" style="width:210px;max-width:100%;display:block"></audio>${x.adur?`<div class="mut small" style="margin-top:4px">🎤 ${x.adur} ثانية</div>`:''}`:(x.image?`<img src="${esc(x.image)}" style="width:100%;border-radius:12px;display:block">`:'')+(st?`<div class="sticker" style="font-size:52px;line-height:1.1;padding:2px 0">${st[1]}</div>`:(x.body?esc(x.body):'')))}${x.reacts&&x.reacts.length?`<div class="mrrow">${Object.entries(x.reacts.reduce((a,r)=>{a[r.e]=(a[r.e]||0)+1;return a},{})).map(([e,c])=>`<span>${e}${c>1?' '+c:''}</span>`).join('')}</div>`:''}<div class="bt">${ago(x.at)}${x.mine?(x.read_at?' ✓✓':' ✓'):''}${!x.deleted?` <span class="mfwd" data-fw="${x.id}" style="cursor:pointer;opacity:.6">⤴</span> <span class="mreact" data-rm="${x.id}" style="cursor:pointer;opacity:.6">🙂</span> <span class="mreply" data-rp="${x.id}" style="cursor:pointer;opacity:.6">↩</span> <span class="mpin" data-pin="${x.id}" style="cursor:pointer;opacity:.6">${x.pinned?'📌':'📍'}</span>`:''}${x.mine&&!x.deleted?` <span data-del="${x.id}" style="cursor:pointer;opacity:.6">✕</span>`:''}</div></div>`}

async function friendsPage(view){view=view||'all';const m=$('#main');m.innerHTML=`<div style="margin:12px 12px 0"><button class="btn ghost sm" id="bk">→ رجوع</button></div><div class="card"><div class="tabs"><button class="btn ${view=='all'?'':'ghost'} sm" id="fa">كل الأصدقاء</button><button class="btn ${view=='req'?'':'ghost'} sm" id="frq">طلبات الصداقة</button></div><div id="fl2"></div></div>`;
 $('#bk').onclick=()=>shell();$('#fa').onclick=()=>friendsPage('all');$('#frq').onclick=()=>friendsPage('req');
 if(view=='all'){const fs=await DB.friends(me);$('#fl2').innerHTML=fs.length?fs.map(u=>`<div class="row" style="margin-top:10px"><div class="row sp" data-a="u" data-u="${u.id}" style="cursor:pointer"><div style="position:relative">${av(u.username,u.avatar)}${OL.has(u.id)?'<i class="dot"></i>':''}</div><div><div class="name">${esc(u.full_name||u.username)}</div><div class="mut">${at(u.username)}</div></div></div><button class="btn sm" data-a="m" data-u="${u.id}">مراسلة</button></div>`).join(''):'<div class="mut center" style="padding:14px">لا أصدقاء بعد — الأصدقاء هم اللي بتابعهم وبتابعوك</div>';
  $('#fl2').onclick=e=>{const b=e.target.closest('[data-a]');if(!b)return;if(b.dataset.a=='u'){uview=b.dataset.u;shell()}else {chatPage(b.dataset.u)}}}
 else{const rs=await DB.requests(me);$('#fl2').innerHTML=rs.length?rs.map(u=>`<div class="row" style="margin-top:10px"><div class="row sp">${av(u.username,u.avatar)}<div><div class="name">${esc(u.full_name||u.username)}</div><div class="mut">${at(u.username)} · ${ago(u.at)}</div></div></div><button class="btn sm" data-a="ok" data-u="${u.id}">قبول</button><button class="btn ghost sm" data-a="no" data-u="${u.id}">رفض</button></div>`).join(''):'<div class="mut center" style="padding:14px">لا طلبات جديدة</div>';
  $('#fl2').onclick=guard(async e=>{const b=e.target.closest('[data-a]');if(!b)return;if(b.dataset.a=='ok')await DB.acceptReq(me,b.dataset.u);else await DB.declineReq(me,b.dataset.u);friendsPage('req')})}}
async function adminPage(){const m=$('#main');const rs=await DB.reports(me).catch(()=>[]);
 m.innerHTML=`<div style="margin:12px 12px 0"><button class="btn ghost sm" id="bk">→ رجوع</button></div>
 <div class="card"><div class="name center" style="margin-bottom:6px">لوحة الأدمن</div>
 <div class="pr"><span>تبليغات مفتوحة</span><b>${rs.length}</b></div>
 <button class="btn ghost" id="cln" style="width:100%;margin-top:10px">تنضيف صور الستوري المنتهية</button>
 <p class="small" style="margin-top:8px">بيمسح الصور المنتهية من التخزين مع صفوفها.</p></div>
 <div class="card"><div class="name" style="margin-bottom:4px">التبليغات</div>
 ${rs.length?rs.map(r=>`<div class="row" style="margin-top:10px;flex-wrap:wrap;gap:6px"><div class="sp"><div class="name">${r.post_id?'منشور #'+r.post_id:'حساب'}</div><div class="mut small">${esc(r.reason||'مخالف')} · ${ago(r.created_at)}</div></div>
  ${r.reported_user?`<button class="btn ghost sm" data-a="ban" data-u="${r.reported_user}">حظر</button>`:''}
  ${r.post_id?`<button class="btn ghost sm" data-a="delp" data-p="${r.post_id}">حذف المنشور</button>`:''}
  <button class="btn ghost sm" data-a="ign" data-r="${r.id}">تجاهل</button></div>`).join(''):'<div class="mut" style="margin-top:8px">مفيش تبليغات</div>'}</div>`;
 $('#bk').onclick=()=>settingsPage();
 $('#cln').onclick=guard(async()=>{toast('جاري التنضيف...');const n=await DB.cleanupStories(me);toast(n?('اتنضف '+n+' ستوري'):'مفيش ستوري منتهية');adminPage()});
 m.querySelectorAll('[data-a]').forEach(b=>b.onclick=guard(async()=>{const a=b.dataset.a;
  if(a=='ban'){if(!confirm('تحظر الحساب؟'))return;await DB.ban(me,b.dataset.u,true);toast('تم الحظر');adminPage()}
  else if(a=='delp'){if(!confirm('تحذف المنشور؟'))return;await DB.adminDelPost(me,b.dataset.p);toast('اتحذف');adminPage()}
  else if(a=='ign'){await DB.adminDelReport(me,b.dataset.r);adminPage()}}));
 const vq=await DB.verifyReqs().catch(()=>[]);
 m.insertAdjacentHTML('beforeend',`<div class="card"><div class="name" style="margin-bottom:4px">طلبات التوثيق</div>${vq.length?vq.map(q=>`<div class="row" style="margin-top:10px;flex-wrap:wrap;gap:6px"><div class="sp"><div class="name">@${esc(q.username||'')} ${q.page_id?`<span class="mut small">· صفحة #${q.page_id}</span>`:''}</div><div class="mut small">${esc(q.reason||'')} · ${ago(q.at)}</div></div><button class="btn sm" data-v="1" data-u="${q.user_id}" data-pg="${q.page_id||''}" data-q="${q.id}">توثيق</button><button class="btn ghost sm" data-v="0" data-u="${q.user_id}" data-pg="${q.page_id||''}" data-q="${q.id}">رفض</button></div>`).join(''):'<div class="mut small" style="margin-top:6px">مفيش طلبات توثيق</div>'}</div>`);
 m.querySelectorAll('[data-v]').forEach(b=>b.onclick=guard(async()=>{b.disabled=true;if(b.dataset.pg)await DB.setPageVerified(+b.dataset.pg,b.dataset.v=='1');else await DB.setVerified(b.dataset.u,b.dataset.v=='1');await DB.resolveVerify(+b.dataset.q,b.dataset.v=='1'?'approved':'rejected');toast('تم');adminPage()}))}
async function notifPage(){const m=$('#main');const pr=await DB.notifPrefs(me);
 m.innerHTML=`<div style="margin:12px 12px 0"><button class="btn ghost sm" id="bk">→ رجوع</button></div><div class="card"><div class="name center" style="margin-bottom:6px">إعدادات الإشعارات</div>
 ${[['likes','الإعجابات'],['comments','التعليقات والردود'],['follows','المتابعات وطلبات الصداقة'],['mentions','المنشن']].map(([k,l])=>`<div class="pr"><span>${l}</span><input type="checkbox" data-k="${k}" style="width:22px;margin:0" ${pr[k]!==false?'checked':''}></div>`).join('')}
 <button class="btn" id="sv3" style="width:100%;margin-top:12px">حفظ</button><p class="small" style="margin-top:8px">لو قفلت نوع، مش هيوصلك إشعار منه.</p></div>`;
 $('#bk').onclick=()=>settingsPage();
 $('#sv3').onclick=guard(async()=>{const d={};m.querySelectorAll('[data-k]').forEach(c=>d[c.dataset.k]=c.checked);await DB.saveNotifPrefs(me,d);toast('تم الحفظ')})}
async function invitePage(){const code=await DB.myInvite(me).catch(()=>'');const s=await DB.referralStats(me).catch(()=>null);const link=location.origin+location.pathname+'?ref='+(code||'');const m=$('#main');
 m.innerHTML=`<div style="margin:12px 12px 0"><button class="btn ghost sm" id="bk">→ رجوع</button></div>
 <div class="card"><div class="name">دعوة أصدقاء</div><p class="small mut">كل حساب يدخل بلينك ويعمل نشاط بيحسبلك. لما توصل 20 دعوة نشطة بيجيلك التوثيق تلقائيًا.</p>
 <div class="pr"><span>الكود</span><b>${esc(code||'-')}</b></div>
 <input id="ivl" value="${esc(link)}" readonly style="margin-top:8px">
 <button class="btn" id="ivc" style="width:100%;margin-top:8px">نسخ اللينك</button>
 ${s?`<div class="pr" style="margin-top:12px"><span>دعوات نشطة</span><b>${s.active} / 20</b></div>
 <div class="pr"><span>حسابات دخلت بلينك</span><b>${s.total}</b></div>
 <div class="pr"><span>منشوراتك</span><b>${s.posts}</b></div>
 <div class="pr"><span>عمر الحساب</span><b>${s.days} يوم</b></div>`:''}
 <p class="small mut" style="margin-top:10px">الدعوة بتتحسب نشطة لما الحساب يعمل منشورين على الأقل ويكمل 3 أيام. شرطك للتوثيق: 14 يوم على الأقل، 5 منشورات، 20 دعوة نشطة، ومفيش تبليغات مفتوحة.</p>
 ${s&&s.verified?'<p class="small" style="color:var(--cy)">حسابك موثّق ✔</p>':''}</div>`;
 $('#bk').onclick=()=>settingsPage();
 $('#ivc').onclick=async()=>{try{await navigator.clipboard.writeText(link);toast('تم نسخ الرابط')}catch(e){toast('انسخ اللينك يدويًا')}};
 if(s&&s.eligible&&!s.verified){try{await DB.setVerified(me.id,true);me.is_verified=true;toast('مبروك! حسابك اتوثّق ✔');invitePage()}catch(e){}}}
async function verifyPage(){const r=await DB.myVerifyReq(me).catch(()=>null);const m=$('#main');
 m.innerHTML=`<div style="margin:12px 12px 0"><button class="btn ghost sm" id="bk">→ رجوع</button></div>
 <div class="card"><div class="name">طلب توثيق</div><p class="small mut">التوثيق مجاني بالكامل. اكتب سبب الطلب والأدمن هيراجعه.</p>
 ${r?`<div class="pr"><span>آخر طلب</span><b>${r.status=='pending'?'قيد المراجعة':r.status=='approved'?'تمت الموافقة':'مرفوض'}</b></div>`:''}
 <textarea id="vr" maxlength="500" placeholder="اكتب سبب طلب التوثيق (10 حروف على الأقل)..."></textarea>
 <button class="btn" id="vrs" style="width:100%;margin-top:8px">إرسال الطلب</button><p id="verr" style="color:var(--red)"></p></div>`;
 $('#bk').onclick=()=>settingsPage();
 $('#vrs').onclick=guard(async()=>{const t=$('#vr').value.trim();if(t.length<10)return ($('#verr')||{}).textContent='اكتب 10 حروف على الأقل';await DB.requestVerify(me,'profile',t);toast('تم إرسال الطلب ✅');verifyPage()})}
function settingsPage(){const m=$('#main');m.innerHTML=`<div style="margin:12px 12px 0"><button class="btn ghost sm" id="bk">→ رجوع</button></div><div class="card" style="padding:6px 14px">
 ${[['معلومات الحساب','edit'],['الخصوصية والأمان','priv'],['الإشعارات','not'],['المظهر','look'],['اللغة','lang'],['فتح سريع بالبصمة','bio'],['طلب توثيق','vfy'],['دعوة أصدقاء','inv'],['الوضع الاحترافي','pro'],['الدعم والمساعدة','help']].concat(me.is_admin?[['لوحة الأدمن','adm']]:[]).map(([l,k])=>`<div class="srow" data-k="${k}"><span>${l}</span><span class="mut">‹</span></div>`).join('')}</div>
 <div class="card center"><button class="btn ghost" id="lo2">تسجيل الخروج</button></div><div class="card"><div class="name" style="color:var(--red)">حذف الحساب</div><p class="small">ده بيمسح حسابك ومنشوراتك ورسائلك وصورك نهائيًا. مفيش رجوع.</p><button class="btn ghost" id="delacc" style="width:100%;color:var(--red);border-color:var(--red)">حذف الحساب نهائيًا</button></div>`;
 $('#bk').onclick=()=>shell();$('#lo2').onclick=async()=>{await DB.logout();me=null;meP=null;auth()};
 $('#delacc').onclick=guard(async()=>{const w=prompt('اكتب كلمة: حذف');if(w!=='حذف')return;toast('جاري حذف الحساب...');await DB.deleteAccount(me);me=null;meP=null;toast('اتحذف الحساب');auth()});
 m.querySelectorAll('.srow').forEach(r=>r.onclick=guard(async()=>{const k=r.dataset.k;
  if(k=='edit'){const u=await DB.profile(me,me.id);editPage(u)}
  else if(k=='priv')privacyPage();
  else if(k=='adm')adminPage();
  else if(k=='vfy')verifyPage();
  else if(k=='inv')invitePage();
  else if(k=='pro'){const on=!!me.pro_mode;await DB.setPro(me,!on);me.pro_mode=!on;toast(on?'الوضع الاحترافي اتقفل':'الوضع الاحترافي اتفعّل');settingsPage()}
  else if(k=='not')notifPage();
  else if(k=='look'){const on=document.documentElement.dataset.theme=='light';document.documentElement.dataset.theme=on?'':'light';localStorage.setItem('t2_theme',on?'':'light');toast(on?'الوضع الليلي اتقفل':'الوضع النهاري اتفعل')}
  else if(k=='bio'){if(bioOn(me.id)){await bioDisable();toast('الفتح السريع اتقفل')}else{await bioEnable();toast('اتفعّل: هتقدر تفتح بالبصمة أو الوش')}}
  else if(k=='lang')setLang(lang()==='en'?'ar':'en');
  else toast('قريباً')}))}
async function privacyPage(){const m=$('#main');const bl=await DB.blockedList(me);
 m.innerHTML=`<div style="margin:12px 12px 0"><button class="btn ghost sm" id="bk">→ رجوع</button></div><div class="card"><div class="name center" style="margin-bottom:6px">الخصوصية والأمان</div>
 <div class="pr"><span>من يمكنه رؤية منشوراتك؟</span><select id="pp"><option value="all">الجميع</option><option value="friends">أصدقائي</option></select></div>
 <div class="pr"><span>من يمكنه مراسلتك؟</span><select id="mp"><option value="all">الجميع</option><option value="friends">أصدقائي</option></select></div>
 <div class="pr"><span>حساب خاص (موافقة على طلبات المتابعة)</span><input type="checkbox" id="pv2" style="width:22px;margin:0"></div>
 <div class="pr"><span>إخفاء حالة الاتصال (متصل الآن)</span><input type="checkbox" id="so2" style="width:22px;margin:0"></div>
 <button class="btn" id="sv2" style="width:100%;margin-top:12px">حفظ</button></div>
 <div class="card"><div class="name">تغيير كلمة السر</div><div class="field">${I.lock}<input id="np" type="password" placeholder="كلمة سر جديدة (6 حروف على الأقل)" dir="ltr"></div><button class="btn sm" id="cpw" style="margin-top:10px">تغيير</button></div>
 <div class="card"><div class="name">المحظورون</div>${bl.length?bl.map(u=>`<div class="row" style="margin-top:8px">${av(u.username,u.avatar)}<div class="sp name">${esc(u.username)}</div><button class="btn ghost sm" data-u="${u.id}">إلغاء الحظر</button></div>`).join(''):'<div class="mut" style="margin-top:8px">لا محظورين</div>'}</div>`;
 $('#bk').onclick=()=>settingsPage();$('#pp').value=me.posts_privacy||'all';$('#mp').value=me.msg_privacy||'all';$('#pv2').checked=!!me.is_private;$('#so2').checked=me.show_online!==false;
 $('#sv2').onclick=guard(async()=>{const d={is_private:$('#pv2').checked,show_online:$('#so2').checked,posts_privacy:$('#pp').value,msg_privacy:$('#mp').value};await DB.saveSettings(me,d);Object.assign(me,d);toast('تم الحفظ')});
 $('#cpw').onclick=guard(async()=>{const p=$('#np').value;if(p.length<6)throw Error('كلمة السر قصيرة');await DB.setPw(p);$('#np').value='';toast('تم تغيير كلمة السر')});
 m.querySelectorAll('[data-u]').forEach(b=>b.onclick=guard(async()=>{await DB.unblock(me,b.dataset.u);privacyPage()}))}
function editPage(u){let av2=null,cv=null;$('#main').innerHTML=`<div class="card"><div class="name">تعديل الحساب</div><input id="fn2" value="${esc(u.full_name||'')}" maxlength="60" placeholder="الاسم الكامل"><input id="un" value="${esc(u.username)}" maxlength="20"><textarea id="bio" maxlength="200" placeholder="نبذة عنك">${esc(u.bio||'')}</textarea>
<div class="row" style="margin-top:10px"><label class="btn ghost sm">صورة الحساب<input id="pf" type="file" accept="image/*" hidden></label><label class="btn ghost sm">صورة الغلاف<input id="cf" type="file" accept="image/*" hidden></label></div>
<div class="row" style="margin-top:14px"><div class="sp">السماح بالتعليقات على منشوراتي</div><input type="checkbox" id="ac" style="width:24px;margin:0" ${u.allow_comments!==false?'checked':''}></div>
<div class="row" style="margin-top:14px"><button class="btn" id="sv">حفظ</button><button class="btn ghost" id="cn">إلغاء</button></div></div>`;
 $('#pf').onchange=guard(async e=>{av2=await DB.upload(me,e.target.files[0]);toast('تم اختيار الصورة')});$('#cf').onchange=guard(async e=>{cv=await DB.upload(me,e.target.files[0]);toast('تم اختيار الغلاف')});
 $('#cn').onclick=()=>shell();$('#sv').onclick=guard(async()=>{const n=$('#un').value.trim();if(!/^[\w\u0600-\u06FF]{3,20}$/.test(n))throw Error('اسم المستخدم 3-20 حرف بدون مسافات');await DB.saveProfile(me,{username:n,full_name:$('#fn2').value.trim(),bio:$('#bio').value,allow_comments:$('#ac').checked,avatar:av2,cover:cv});me=await DB.me();meP=null;toast('تم الحفظ');shell()})}
if('serviceWorker' in navigator&&location.protocol.startsWith('http'))navigator.serviceWorker.register('sw.js').catch(()=>{});
// ===== Pages (feature B) =====
let pendingPageAvatar=null,pendingGroupAvatar=null,pendingPageAvatarUrl=null,pendingGroupAvatarUrl=null,pendingPageAvatarP=null,pendingGroupAvatarP=null;
function pickImage(){return new Promise(res=>{const i=document.createElement('input');i.type='file';i.accept='image/*';i.onchange=()=>res((i.files&&i.files[0])||null);i.click()})}

let pagesQ='';
async function pagesPage(q){
 if(q!==undefined)pagesQ=q;
 const m=$('#main');
 m.innerHTML=`<div class="card" style="padding:8px 12px"><div class="tabs"><button class="btn sm">صفحات</button><button class="btn ghost sm" id="gtab">مجموعات</button></div></div><div class="card"><div class="name">الصفحات</div><p class="mut small">صفحات عامة للمشاريع والمتاجر والمجتمعات — أي حد يقدر يتابعها.</p><div class="row" style="margin-top:8px"><input id="pq2" placeholder="ابحث باسم الصفحة" style="flex:1" value="${esc(pagesQ)}"><button class="btn sm" id="ps">بحث</button></div></div>
 <div class="card"><div class="name">اعمل صفحة جديدة</div><input id="pn" maxlength="60" placeholder="اسم الصفحة (3 حروف على الأقل)"><input id="pc" maxlength="30" placeholder="التصنيف: متجر، مطعم، مجتمع..."><textarea id="pb" maxlength="200" placeholder="نبذة قصيرة عن الصفحة"></textarea><div class="row" style="margin-top:8px"><label class="btn ghost sm">📷 صورة الصفحة<input id="pav" type="file" accept="image/*" hidden></label><span class="mut small">اختياري — أقصى 2 ميجا</span></div><button class="btn" id="pcr" style="width:100%;margin-top:8px">إنشاء الصفحة</button><p id="per" style="color:var(--red);margin-top:6px"></p></div>
 <div id="plist"><div class="card center mut">جاري التحميل...</div></div>`;
 $('#gtab').onclick=()=>groupsPage();
 if($('#pav'))$('#pav').onchange=e=>{const f=(e.target.files&&e.target.files[0])||null;if(!f)return;pendingPageAvatarUrl=null;pendingPageAvatarP=DB.upload(me,f).then(u=>{pendingPageAvatarUrl=u}).catch(er=>{($('#per')||{}).textContent=er.message||'تعذر رفع الصورة'});};
 $('#ps').onclick=()=>pagesPage($('#pq2').value.trim());
 $('#pq2').onkeydown=e=>{if(e.key=='Enter')$('#ps').click()};
 $('#pcr').onclick=async()=>{const b=$('#pcr');b.disabled=true;($('#per')||{}).textContent='';
  try{let avu=pendingPageAvatarUrl;if(!avu&&pendingPageAvatarP){($('#per')||{}).textContent='جاري رفع الصورة...';try{avu=await pendingPageAvatarP}catch(e){}pendingPageAvatarP=null}($('#per')||{}).textContent='';const p=await DB.createPage(me,$('#pn').value,$('#pc').value,$('#pb').value,avu);toast('تم إنشاء الصفحة');location.hash='page='+p.id;pageView(p.id)}
  catch(e){($('#per')||{}).textContent=e.message||'تعذر إنشاء الصفحة';b.disabled=false}};
 try{const ps=await DB.pages(me,pagesQ);const box=$('#plist');
  box.innerHTML=ps.length?ps.map(p=>`<div class="card" data-p="${p.id}" style="cursor:pointer"><div class="row">${p.avatar?`<img class="av" src="${esc(p.avatar)}" style="object-fit:cover">`:av(p.name,'')}<div class="sp"><div class="name">${esc(p.name)}</div><div class="mut small">${esc(p.category||'صفحة')}${p.following?' · بتتابعها':''}</div></div><button class="btn sm" data-pf="${p.id}">${p.following?'إلغاء المتابعة':'متابعة'}</button></div>${p.bio?`<div class="post-txt">${esc(p.bio)}</div>`:''}</div>`).join(''):'<div class="card center mut">مفيش صفحات لسه — اعمل أول صفحة</div>';
  box.querySelectorAll('[data-p]').forEach(el2=>el2.onclick=e=>{if(e.target.dataset.pf)return;location.hash='page='+el2.dataset.p;pageView(+el2.dataset.p)});
  box.querySelectorAll('[data-pf]').forEach(bt=>bt.onclick=async e=>{e.stopPropagation();const p=ps.find(x=>x.id===+bt.dataset.pf);bt.disabled=true;await DB.pageFollow(me,p);pagesPage(pagesQ)});
 }catch(e){$('#plist').innerHTML='<div class="card center mut">تعذر تحميل الصفحات</div>'}
}
async function pageVerifySheet(pid){const wrap=document.createElement('div');wrap.className='sheetPop';
 wrap.innerHTML=`<div class="row"><div class="name">توثيق الصفحة</div><div class="sp"></div><button class="btn ghost sm" id="pvc">✕</button></div><div class="mut small" style="margin-top:6px">التوثيق مجاني. اكتب سبب الطلب والأدمن هيراجعه.</div><textarea id="pvr" maxlength="500" placeholder="سبب طلب التوثيق (10 حروف على الأقل)..." style="margin-top:8px;width:100%"></textarea><button class="btn" id="pvg" style="margin-top:10px;width:100%">إرسال الطلب</button>`;
 document.body.append(wrap);
 wrap.querySelector('#pvc').onclick=()=>wrap.remove();
 wrap.querySelector('#pvg').onclick=guard(async()=>{const v=wrap.querySelector('#pvr').value.trim();if(v.length<10)return toast('اكتب 10 حروف على الأقل');await DB.requestVerify(me,'page',v,pid);wrap.remove();toast('تم إرسال طلب توثيق الصفحة ✅')})}

async function pageDash(pageId){const s=await DB.pageStats(me,pageId);const mx=Math.max(1,...s.days.map(d=>d.v));const m=$('#main');
 m.innerHTML=`<div class="card"><div class="row"><button class="btn ghost sm" id="pdbk">→ رجوع</button><div class="sp name">لوحة الصفحة</div></div>
 <div class="row" style="gap:8px;margin-top:10px;flex-wrap:wrap">${[['المشاهدات',s.views],['المتابعون',s.followers],['المنشورات',s.posts]].map(([k,v])=>`<div class="card center" style="flex:1;min-width:88px;padding:10px"><div class="name" style="font-size:18px">${v}</div><div class="mut small">${k}</div></div>`).join('')}</div>
 <div class="name" style="margin-top:16px">زيارات الصفحة — آخر 14 يوم</div>
 <div class="row" style="align-items:flex-end;gap:3px;height:84px;margin-top:8px">${s.days.map(d=>`<div title="${d.d}: ${d.v}" style="flex:1;background:var(--cy,#2f8fff);height:${Math.max(3,Math.round(d.v/mx*80))}px;border-radius:4px;min-width:6px"></div>`).join('')}</div>
 <div class="name" style="margin-top:16px">آخر المنشورات</div>
 ${s.recent.length?s.recent.map(t=>`<div class="row" style="padding:8px 0;border-bottom:1px solid rgba(255,255,255,.07)"><div class="sp" style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${esc(t.body||'(بدون نص)')}</div></div>`).join(''):'<div class="mut small" style="margin-top:6px">لا منشورات بعد</div>'}
 <p class="small mut" style="margin-top:12px">المشاهدات = عدد الحسابات اللي فتحت الصفحة.</p></div>`;
 const b=$('#pdbk');if(b)b.onclick=()=>{location.hash='page='+pageId;pageView(pageId)}}
async function pageView(id){
 const m=$('#main');m.innerHTML='<div class="card center mut">جاري التحميل...</div>';
 let p;try{p=await DB.page(me,id)}catch(e){m.innerHTML='<div class="card center mut">الصفحة مش موجودة</div>';return}
 m.innerHTML=`<div class="card" style="padding:0;overflow:hidden"><div class="mcover"${p.cover?` style="background-image:url('${esc(p.cover)}')"`:''}></div>
 <div style="padding:12px 14px"><div class="row">${p.avatar?`<img class="av big" src="${esc(p.avatar)}" style="object-fit:cover">`:av(p.name,'')}<div class="sp"><div class="name" style="font-size:18px">${esc(p.name)}${p.is_verified?' <span class="vb">✔</span>':''}</div><div class="mut small">${esc(p.category||'صفحة')} · بيديرها ${esc(p.owner_name||'')}</div></div>
 ${p.isOwner?`<button class="btn ghost sm" id="pdel">حذف</button>`:`<button class="btn sm" id="pf">${p.following?'إلغاء المتابعة':'متابعة'}</button>`}</div>
 <div class="stats" style="margin-top:10px"><div><b>${p.followers||0}</b>متابع</div><div><b>${p.posts||0}</b>منشور</div></div>
 ${p.bio?`<div class="post-txt" style="margin-top:8px">${esc(p.bio)}</div>`:''}
 <div class="row" style="margin-top:10px;flex-wrap:wrap"><button class="btn ghost sm" id="pshare">↗ مشاركة الصفحة</button><button class="btn ghost sm" id="pback">→ كل الصفحات</button>${p.isOwner?`<button class="btn ghost sm" id="pdb">📊 لوحة الصفحة</button>${!p.is_verified?`<button class="btn ghost sm" id="pvfy">✅ توثيق الصفحة</button>`:''}<button class="btn ghost sm" id="pavb">📷 الصورة</button><button class="btn ghost sm" id="pcvb">🖼️ الغلاف</button>`:''}</div><p id="puper" class="mut small" style="color:var(--red)"></p></div></div>
 ${p.isOwner?`<div class="card"><textarea id="ptx" maxlength="2000" placeholder="اكتب منشور للصفحة..."></textarea><div class="row" style="margin-top:8px"><div class="sp"></div><button class="btn" id="ppub">نشر</button></div><p id="pper" style="color:var(--red)"></p></div>`:''}
 <div id="pposts"><div class="card center mut">جاري التحميل...</div></div>`;
 $('#pback').onclick=()=>{location.hash='pages';pagesPage()};
 if($('#pdb'))$('#pdb').onclick=()=>pageDash(id);
 const pv=$('#pvfy');if(pv)pv.onclick=()=>pageVerifySheet(id);
 try{if(!p.isOwner)DB.pageView(me,id).catch(()=>{})}catch(e){}
 if($('#pf'))$('#pf').onclick=async()=>{const b=$('#pf');b.disabled=true;await DB.pageFollow(me,p);pageView(id)};
 if($('#pdel'))$('#pdel').onclick=async()=>{if(!confirm('حذف الصفحة وكل منشوراتها؟'))return;await DB.delPage(id);toast('تم حذف الصفحة');location.hash='pages';pagesPage()};
 if($('#pavb'))$('#pavb').onclick=async()=>{const f=await pickImage();if(!f)return;($('#puper')||{}).textContent='جاري رفع الصورة...';try{const u=await DB.upload(me,f);await DB.updatePage(id,{avatar_url:u});toast('تم تحديث صورة الصفحة');pageView(id)}catch(er){($('#puper')||{}).textContent=er.message||'تعذر رفع الصورة'}};
 if($('#pcvb'))$('#pcvb').onclick=async()=>{const f=await pickImage();if(!f)return;($('#puper')||{}).textContent='جاري رفع الغلاف...';try{const u=await DB.upload(me,f);await DB.updatePage(id,{cover_url:u});toast('تم تحديث الغلاف');pageView(id)}catch(er){($('#puper')||{}).textContent=er.message||'تعذر رفع الغلاف'}};
 $('#pshare').onclick=async()=>{const url=location.origin+location.pathname+'#page='+id;
  try{if(navigator.share){await navigator.share({title:p.name,url:url})}else{await navigator.clipboard.writeText(url);toast('تم نسخ الرابط')}}catch(e){}};
 if($('#ppub'))$('#ppub').onclick=async()=>{const b=$('#ppub');b.disabled=true;($('#pper')||{}).textContent='';
  try{await DB.addPagePost(me,id,$('#ptx').value);pageView(id)}
  catch(e){($('#pper')||{}).textContent=e.message||'تعذر النشر';b.disabled=false}};
 try{const ps=await DB.pagePosts(id);const box=$('#pposts');
  box.innerHTML=ps.length?ps.map(x=>`<div class="card"><div class="row">${av(x.username,x.avatar)}<div class="sp"><div class="name">${esc(p.name)}</div><div class="mut small">${ago(x.at)}</div></div>${p.isOwner?`<button class="btn ghost sm" data-dpp="${x.id}">حذف</button>`:''}</div>${x.body?`<div class="post-txt">${mtxt(x.body)}</div>`:''}${x.image?`<img class="post-img" src="${esc(x.image)}">`:''}</div>`).join(''):'<div class="card center mut">مفيش منشورات على الصفحة لسه</div>';
  box.querySelectorAll('[data-dpp]').forEach(bt=>bt.onclick=async()=>{bt.disabled=true;await DB.delPagePost(+bt.dataset.dpp);pageView(id)});
 }catch(e){$('#pposts').innerHTML='<div class="card center mut">تعذر تحميل المنشورات</div>'}
}
// ===== Groups / forums (feature C) =====
let groupsQ='';let groupReplyTo=null;
function groupReactPick(btn,postId,gid){document.querySelectorAll('.emojiPop').forEach(x=>x.remove());const pop=document.createElement('div');pop.className='emojiPop reactPop';pop.style.gridTemplateColumns='repeat(6,1fr)';pop.innerHTML=['👍','❤️','😂','😮','😢','🙏'].map(e=>`<button type="button">${e}</button>`).join('');document.body.append(pop);const r=btn.getBoundingClientRect();pop.style.left=Math.max(6,Math.min(window.innerWidth-210,r.left-100))+'px';const top=r.top-pop.offsetHeight-6;pop.style.top=(top>8?top:r.bottom+6)+'px';pop.querySelectorAll('button').forEach(b=>b.onclick=async ev=>{ev.stopPropagation();pop.remove();const key=Object.keys(EMO).find(k=>EMO[k]===b.textContent)||'like';try{await DB.reactGroupPost(me,postId,key);groupView(gid)}catch(e){toast(e.message||'تعذر')}});setTimeout(()=>document.addEventListener('click',()=>pop.remove(),{once:true}),0)}
async function groupsPage(q){
 if(q!==undefined)groupsQ=q;
 const m=$('#main');
 m.innerHTML=`<div class="card" style="padding:8px 12px"><div class="tabs"><button class="btn ghost sm" id="ptab">صفحات</button><button class="btn sm">مجموعات</button></div></div>
 <div class="card"><div class="name">المجموعات</div><p class="mut small">مجموعات ومنتديات — انضم عشان تنشر فيها.</p><div class="row" style="margin-top:8px"><input id="gq" placeholder="ابحث باسم المجموعة" style="flex:1" value="${esc(groupsQ)}"><button class="btn sm" id="gs">بحث</button></div></div>
 <div class="card"><div class="name">اعمل مجموعة جديدة</div><input id="gn" maxlength="60" placeholder="اسم المجموعة (3 حروف على الأقل)"><input id="gc" maxlength="30" placeholder="التصنيف: رياضة، تقنية، دراسة..."><textarea id="ga" maxlength="300" placeholder="عن إيه المجموعة؟"></textarea><div class="row" style="margin-top:8px"><label class="btn ghost sm">📷 صورة المجموعة<input id="gav" type="file" accept="image/*" hidden></label><span class="mut small">اختياري — أقصى 2 ميجا</span></div><button class="btn" id="gcr" style="width:100%;margin-top:8px">إنشاء المجموعة</button><p id="ger" style="color:var(--red);margin-top:6px"></p></div>
 <div id="glist"><div class="card center mut">جاري التحميل...</div></div>`;
 $('#ptab').onclick=()=>pagesPage();
 if($('#gav'))$('#gav').onchange=e=>{const f=(e.target.files&&e.target.files[0])||null;if(!f)return;pendingGroupAvatarUrl=null;pendingGroupAvatarP=DB.upload(me,f).then(u=>{pendingGroupAvatarUrl=u}).catch(er=>{($('#ger')||{}).textContent=er.message||'تعذر رفع الصورة'});};
 $('#gs').onclick=()=>groupsPage($('#gq').value.trim());
 $('#gq').onkeydown=e=>{if(e.key=='Enter')$('#gs').click()};
 $('#gcr').onclick=async()=>{const b=$('#gcr');b.disabled=true;($('#ger')||{}).textContent='';
  try{let avu=pendingGroupAvatarUrl;if(!avu&&pendingGroupAvatarP){($('#ger')||{}).textContent='جاري رفع الصورة...';try{avu=await pendingGroupAvatarP}catch(e){}pendingGroupAvatarP=null}($('#ger')||{}).textContent='';const g=await DB.createGroup(me,$('#gn').value,$('#ga').value,$('#gc').value,avu);toast('تم إنشاء المجموعة');location.hash='group='+g.id;groupView(g.id)}
  catch(e){($('#ger')||{}).textContent=e.message||'تعذر إنشاء المجموعة';b.disabled=false}};
 try{const gs=await DB.groups(me,groupsQ);const box=$('#glist');
  box.innerHTML=gs.length?gs.map(g=>`<div class="card" data-g="${g.id}" style="cursor:pointer"><div class="row">${g.avatar?`<img class="av" src="${esc(g.avatar)}" style="object-fit:cover">`:av(g.name,'')}<div class="sp"><div class="name">${esc(g.name)}</div><div class="mut small">${esc(g.category||'مجموعة')}${g.joined?' · عضو':''}</div></div><button class="btn sm" data-gj="${g.id}">${g.joined?'خروج':'انضمام'}</button></div>${g.about?`<div class="post-txt">${esc(g.about)}</div>`:''}</div>`).join(''):'<div class="card center mut">مفيش مجموعات لسه — اعمل أول مجموعة</div>';
  box.querySelectorAll('[data-g]').forEach(el2=>el2.onclick=e=>{if(e.target.dataset.gj)return;location.hash='group='+el2.dataset.g;groupView(+el2.dataset.g)});
  box.querySelectorAll('[data-gj]').forEach(bt=>bt.onclick=async e=>{e.stopPropagation();const g=gs.find(x=>x.id===+bt.dataset.gj);bt.disabled=true;await DB.groupJoin(me,g);groupsPage(groupsQ)});
 }catch(e){$('#glist').innerHTML='<div class="card center mut">تعذر تحميل المجموعات</div>'}
}
async function groupView(id){
 const m=$('#main');m.innerHTML='<div class="card center mut">جاري التحميل...</div>';
 let g;try{g=await DB.group(me,id)}catch(e){m.innerHTML='<div class="card center mut">المجموعة مش موجودة</div>';return}
 m.innerHTML=`<div class="card"><div class="row">${g.avatar?`<img class="av" src="${esc(g.avatar)}" style="object-fit:cover">`:av(g.name,'')}<div class="sp"><div class="name" style="font-size:18px">${esc(g.name)}</div><div class="mut small">${esc(g.category||'مجموعة')} · بيديرها ${esc(g.owner_name||'')}</div></div>
 ${g.isOwner?`<button class="btn ghost sm" id="gdel">حذف</button>`:`<button class="btn sm" id="gj">${g.joined?'خروج من المجموعة':'انضمام'}</button>`}</div>
 <div class="stats" style="margin-top:10px"><div id="gmem" style="cursor:pointer"><b>${g.members||0}</b>عضو</div></div>
 ${g.about?`<div class="post-txt" style="margin-top:8px">${esc(g.about)}</div>`:''}
 <div class="row" style="margin-top:10px;flex-wrap:wrap"><button class="btn ghost sm" id="gback">→ كل المجموعات</button>${g.isOwner?`<button class="btn ghost sm" id="gedit">✏️ تعديل</button><button class="btn ghost sm" id="gadd">➕ إضافة عضو</button><button class="btn ghost sm" id="gavb">📷 الصورة</button>`:''}</div><p id="guper" class="mut small" style="color:var(--red)"></p></div>
 ${g.joined||g.isOwner?`<div class="card"><div id="grep" class="mut small" style="display:none;margin-bottom:6px"></div><textarea id="gtx" maxlength="2000" placeholder="اكتب في المجموعة..."></textarea><div class="row" style="margin-top:8px"><div class="sp"></div><button class="btn" id="gpub">نشر</button></div><p id="gper" style="color:var(--red)"></p></div>`:`<div class="card center mut small">انضم للمجموعة عشان تنشر فيها</div>`}
 <div id="gposts"><div class="card center mut">جاري التحميل...</div></div>`;
 $('#gback').onclick=()=>{location.hash='groups';groupsPage()};
 if($('#gj'))$('#gj').onclick=async()=>{const b=$('#gj');b.disabled=true;await DB.groupJoin(me,g);groupView(id)};
 if($('#gdel'))$('#gdel').onclick=async()=>{if(!confirm('حذف المجموعة وكل منشوراتها؟'))return;await DB.delGroup(id);toast('تم حذف المجموعة');location.hash='groups';groupsPage()};
 if($('#gmem'))$('#gmem').onclick=()=>groupMembersSheet(g);
 if($('#gedit'))$('#gedit').onclick=()=>groupEditSheet(g);
 if($('#gadd'))$('#gadd').onclick=()=>groupAddSheet(g);
 if($('#gavb'))$('#gavb').onclick=async()=>{const f=await pickImage();if(!f)return;($('#guper')||{}).textContent='جاري رفع الصورة...';try{const u=await DB.upload(me,f);await DB.updateGroup(id,{avatar_url:u});toast('تم تحديث صورة المجموعة');groupView(id)}catch(er){($('#guper')||{}).textContent=er.message||'تعذر رفع الصورة'}};
 if($('#gpub'))$('#gpub').onclick=async()=>{const b=$('#gpub');b.disabled=true;($('#gper')||{}).textContent='';
  try{await DB.addGroupPost(me,id,$('#gtx').value,null,groupReplyTo);groupReplyTo=null;groupView(id)}
  catch(e){($('#gper')||{}).textContent=e.message||'تعذر النشر';b.disabled=false}};
 try{const ps=await DB.groupPosts(id);const box=$('#gposts');
  box.innerHTML=ps.length?ps.map(x=>{const cnt={};(x.reacts||[]).forEach(r=>cnt[r.k]=(cnt[r.k]||0)+1);const mine=(x.reacts||[]).find(r=>r.u===me.id);
   return `<div class="card">${x.pinned?'<div class="mut small" style="color:var(--cy)">📌 مثبّت</div>':''}<div class="row">${av(x.username,x.avatar)}<div class="sp"><div class="name">${esc(x.username)}</div><div class="mut small">${ago(x.at)}</div></div>${(x.username===(me.username||''))||g.isOwner?`<button class="btn ghost sm" data-dgp="${x.id}">حذف</button>`:''}</div>${x.reply?`<div class="qrep">↩ ${esc(x.replyBody||'منشور')}</div>`:''}${x.body?`<div class="post-txt">${mtxt(x.body)}</div>`:''}${x.image?`<img class="post-img" src="${esc(x.image)}">`:''}
   <div class="row" style="gap:6px;margin-top:6px;flex-wrap:wrap">${Object.entries(cnt).map(([k,c])=>`<span class="mut small">${(EMO[k]||'❤️')} ${c}</span>`).join('')}<div class="sp"></div><span class="mut small" data-gr="${x.id}" style="cursor:pointer">${mine?(EMO[mine.k]||'❤️'):'🙂'}</span>${g.joined||g.isOwner?`<span class="mut small" data-grp="${x.id}" style="cursor:pointer">↩</span>`:''}${g.isOwner?`<span class="mut small" data-gpin="${x.id}" style="cursor:pointer">${x.pinned?'📍':'📌'}</span>`:''}</div></div>`}).join(''):'<div class="card center mut">مفيش منشورات في المجموعة لسه</div>';
  box.querySelectorAll('[data-dgp]').forEach(bt=>bt.onclick=async()=>{bt.disabled=true;await DB.delGroupPost(+bt.dataset.dgp);groupView(id)});
  box.querySelectorAll('[data-gr]').forEach(el2=>el2.onclick=e=>{e.stopPropagation();groupReactPick(el2,+el2.dataset.gr,id)});
  box.querySelectorAll('[data-grp]').forEach(el2=>el2.onclick=e=>{e.stopPropagation();const p=ps.find(y=>y.id===+el2.dataset.grp)||{};groupReplyTo=p.id;const b=$('#grep');if(b){b.style.display='block';b.innerHTML='↩ رد على: '+esc((p.body||'منشور').slice(0,50))+' <span data-grx style="cursor:pointer;opacity:.7">✕</span>';const x2=b.querySelector('[data-grx]');if(x2)x2.onclick=()=>{groupReplyTo=null;b.style.display='none';b.innerHTML=''}};$('#gtx')?.focus()});
  box.querySelectorAll('[data-gpin]').forEach(el2=>el2.onclick=async e=>{e.stopPropagation();const p=ps.find(y=>y.id===+el2.dataset.gpin)||{};await DB.pinGroupPost(p.id,!p.pinned);groupView(id)});
 }catch(e){$('#gposts').innerHTML='<div class="card center mut">تعذر تحميل المنشورات</div>'}
}

async function groupMembersSheet(g){
 const wrap=document.createElement('div');wrap.className='sheetPop';
 wrap.innerHTML=`<div class="row"><div class="name">أعضاء المجموعة</div><div class="sp"></div><button class="btn ghost sm" id="gmc">✕</button></div><div id="gml" class="mut small" style="margin-top:8px">جاري التحميل...</div>`;
 document.body.append(wrap);
 wrap.querySelector('#gmc').onclick=()=>wrap.remove();
 try{const ms=await DB.groupMembers(g.id);const box=wrap.querySelector('#gml');
  box.innerHTML=ms.length?ms.map(u=>`<div class="row" style="padding:6px 0;border-bottom:1px solid rgba(255,255,255,.07)">${av(u.username,u.avatar)}<div class="sp"><div class="name">${esc(u.username||'عضو')}</div>${u.role==='owner'?'<div class="mut small">المالك</div>':''}</div>${g.isOwner&&u.role!=='owner'?`<button class="btn ghost sm" data-grm="${u.id}">إزالة</button>`:''}</div>`).join(''):'<div class="mut small">مفيش أعضاء</div>';
  box.querySelectorAll('[data-grm]').forEach(bt=>bt.onclick=async()=>{bt.disabled=true;await DB.removeGroupMember(g.id,bt.dataset.grm);wrap.remove();toast('تم إزالة العضو');groupView(g.id)});
 }catch(e){wrap.querySelector('#gml').textContent='تعذر تحميل الأعضاء'}
}
async function groupEditSheet(g){
 const wrap=document.createElement('div');wrap.className='sheetPop';
 wrap.innerHTML=`<div class="row"><div class="name">تعديل المجموعة</div><div class="sp"></div><button class="btn ghost sm" id="gec">✕</button></div>
 <input id="gen" maxlength="60" placeholder="اسم المجموعة" value="${esc(g.name||'')}" style="margin-top:8px;width:100%">
 <input id="gek" maxlength="30" placeholder="التصنيف" value="${esc(g.category||'')}" style="margin-top:8px;width:100%">
 <textarea id="gea" maxlength="300" placeholder="عن إيه المجموعة؟" style="margin-top:8px;width:100%">${esc(g.about||'')}</textarea>
 <button class="btn" id="ges" style="margin-top:10px;width:100%">حفظ</button><p id="geer" style="color:var(--red);margin-top:6px"></p>`;
 document.body.append(wrap);
 wrap.querySelector('#gec').onclick=()=>wrap.remove();
 wrap.querySelector('#ges').onclick=async()=>{const b=wrap.querySelector('#ges');b.disabled=true;const nm=wrap.querySelector('#gen').value.trim();if(nm.length<3){wrap.querySelector('#geer').textContent='اسم المجموعة لازم 3 حروف على الأقل';b.disabled=false;return}
  try{await DB.updateGroup(g.id,{name:nm.slice(0,60),category:wrap.querySelector('#gek').value.trim().slice(0,30),about:wrap.querySelector('#gea').value.trim().slice(0,300)});wrap.remove();toast('تم حفظ التغييرات');groupView(g.id)}
  catch(e){wrap.querySelector('#geer').textContent=e.message||'تعذر الحفظ';b.disabled=false}};
}
async function groupAddSheet(g){
 const wrap=document.createElement('div');wrap.className='sheetPop';
 wrap.innerHTML=`<div class="row"><div class="name">إضافة عضو</div><div class="sp"></div><button class="btn ghost sm" id="gac">✕</button></div>
 <div class="row" style="margin-top:8px"><input id="gaq" placeholder="ابحث باسم المستخدم" style="flex:1"><button class="btn sm" id="gas">بحث</button></div><div id="gal" class="mut small" style="margin-top:8px"></div>`;
 document.body.append(wrap);
 wrap.querySelector('#gac').onclick=()=>wrap.remove();
 const run=async()=>{const q=wrap.querySelector('#gaq').value.trim();const box=wrap.querySelector('#gal');
  if(q.length<2){box.textContent='اكتب حرفين على الأقل';return}
  box.textContent='جاري البحث...';
  try{const us=(await DB.users(me,q))||[];const cur=await DB.groupMembers(g.id);const ids=cur.map(x=>x.id);
   box.innerHTML=us.length?us.slice(0,10).map(u=>`<div class="row" style="padding:6px 0;border-bottom:1px solid rgba(255,255,255,.07)">${av(u.username,u.avatar)}<div class="sp"><div class="name">${esc(u.username||'')}</div></div>${ids.includes(u.id)?'<span class="mut small">عضو بالفعل</span>':`<button class="btn sm" data-ga="${u.id}">إضافة</button>`}</div>`).join(''):'<div class="mut small">مفيش نتايج</div>';
   box.querySelectorAll('[data-ga]').forEach(bt=>bt.onclick=async()=>{bt.disabled=true;await DB.addGroupMember(g.id,bt.dataset.ga);toast('تمت الإضافة');wrap.remove();groupView(g.id)});
  }catch(e){box.textContent='تعذر البحث'}};
 wrap.querySelector('#gas').onclick=run;
 wrap.querySelector('#gaq').onkeydown=e=>{if(e.key==='Enter')run()};
}
boot();
