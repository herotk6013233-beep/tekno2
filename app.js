const $=s=>document.querySelector(s),A=$('#app');
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const BAD=/(porn|sex|xxx|سكس|اباح|إباح|نيك)/i;
let me=null,tab=new URLSearchParams(location.search).get('tab')||'home',uview=null,busy=false;
const av=(n,a,big)=>`<div class="av ${big?'big':''}">${a?`<img src="${esc(a)}">`:esc((n||'?')[0].toUpperCase())}</div>`;
const ago=t=>{const m=(Date.now()-new Date(t))/6e4;return m<1?'الآن':m<60?`منذ ${m|0} د`:m<1440?`منذ ${m/60|0} س`:`منذ ${m/1440|0} يوم`};
const toast=m=>{const d=document.createElement('div');d.className='toast';d.textContent=m;document.body.append(d);setTimeout(()=>d.remove(),2500)};
const guard=f=>async(...a)=>{try{await f(...a)}catch(e){toast(e.message||'حصل خطأ')}};
async function boot(){me=await DB.me();me?shell():auth();DB.onRecovery(()=>newpw());DB.onChange(()=>{if(me&&!busy&&['home','notif'].includes(tab)&&!uview)shell(true)})}
function head(t,back){return`<header>${back?'<button class="btn ghost sm" id="bk">→</button>':''}<div class="logo">${t||'تكنو 2'}</div><div class="mut">${me?'@'+esc(me.username):''}</div></header>`}
function auth(mode='login',err=''){A.innerHTML=`<div class="hero"><div class="logo">تكنو 2</div><p class="mut" style="margin-top:8px">شارك لحظاتك مع أصحابك</p></div>
<div class="card"><div class="tabs"><button class="btn ${mode=='login'?'':'ghost'} sm" id="m1">دخول</button><button class="btn ${mode=='signup'?'':'ghost'} sm" id="m2">حساب جديد</button></div>
${mode=='signup'?'<input id="u" placeholder="اسم المستخدم" maxlength="20">':''}<input id="e" type="email" placeholder="الإيميل" dir="ltr">${mode=='reset'?'':'<input id="p" type="password" placeholder="كلمة السر (6 حروف على الأقل)" dir="ltr">'}
<p style="color:var(--red);margin-top:8px">${esc(err)}</p><button class="btn" id="go" style="width:100%;margin-top:10px">${mode=='login'?'دخول':mode=='signup'?'إنشاء حساب':'إرسال رابط الاستعادة'}</button>
${mode=='login'?'<p class="center" style="margin-top:12px"><a href="#" id="fg">نسيت كلمة السر؟</a></p>':''}
<p class="small" style="margin-top:12px">بالتسجيل أنت توافق على <a href="#" id="tm">الشروط</a> و<a href="#" id="pv">الخصوصية</a>. عمرك 13 سنة أو أكتر.</p></div>`;
 $('#m1').onclick=()=>auth('login');$('#m2').onclick=()=>auth('signup');$('#pv').onclick=e=>{e.preventDefault();legal('privacy')};$('#tm').onclick=e=>{e.preventDefault();legal('terms')};
 if($('#fg'))$('#fg').onclick=e=>{e.preventDefault();auth('reset')};
 $('#go').onclick=async()=>{try{const e=$('#e').value.trim();
  if(mode=='reset'){await DB.reset(e);return auth('login','تم إرسال رابط الاستعادة على إيميلك')}
  const p=$('#p').value;if(p.length<6)throw Error('كلمة السر قصيرة');
  if(mode=='signup'){const u=$('#u').value.trim();if(!/^[\w\u0600-\u06FF]{3,20}$/.test(u))throw Error('اسم المستخدم 3-20 حرف بدون مسافات');await DB.signup(u,e,p)}else await DB.login(e,p);
  me=await DB.me();if(!me){if(mode=='signup')return auth('login','تم التسجيل. افتح إيميلك واضغط رابط التأكيد ثم ادخل');throw Error('بيانات غلط أو الإيميل لم يؤكد بعد')}tab='home';shell()}catch(x){auth(mode,x.message)}}}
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
async function shell(keep){const ns=(await DB.notifs(me)).filter(n=>!n.seen).length,y=scrollY;
 A.innerHTML=`${head()}<main id="main"></main><nav>${[['home','🏠','الرئيسية'],['people','🔍','بحث'],['add','➕','نشر'],['notif','🔔','إشعارات'],['me','👤','حسابي']].map(([k,i,l])=>`<button data-t="${k}" class="${tab==k?'on':''}"><span>${i}</span>${l}${k=='notif'&&ns?`<b class="badge">${ns}</b>`:''}</button>`).join('')}</nav>`;
 document.querySelectorAll('nav button').forEach(b=>b.onclick=()=>{tab=b.dataset.t;uview=null;shell()});
 if(uview)await userPage(uview);else await({home:()=>feed(),people:people,add:compose,notif:notifs,me:()=>userPage(me.id,1)})[tab]();if(keep)scrollTo(0,y)}
function cmHTML(p){const top=p.comments.filter(c=>!c.parent);const one=(c,r)=>`<div class="cm ${r?'rep':''}"><b>${esc(c.u)}</b> ${esc(c.t)} <span class="mut">${c.uid===me.id?'<a href="#" data-a="dc" data-c="'+c.id+'">حذف</a>':''} ${r?'':'<a href="#" data-a="rp" data-c="'+c.id+'">رد</a>'}</span></div>`;
 return top.map(c=>one(c)+p.comments.filter(r=>r.parent===c.id).map(r=>one(r,1)).join('')).join('')}
function postHTML(p){const lk=p.likes.includes(me.id);return`<div class="card" data-id="${p.id}"><div class="row" data-a="user" data-u="${p.user_id}" style="cursor:pointer">${av(p.username,p.avatar)}<div class="sp"><div class="name">${esc(p.username)}</div><div class="mut">${ago(p.at)}${p.edited?' · معدّل':''}</div></div></div>
${p.body?`<div class="post-txt">${esc(p.body)}</div>`:''}${p.image?`<img class="post-img" src="${esc(p.image)}">`:''}
<div class="acts"><button data-a="like" class="${lk?'on':''}">${lk?'❤️':'🤍'} ${p.likes.length}</button><button data-a="cm">💬 ${p.comments.length}</button><button data-a="share">↗ مشاركة</button><div class="sp"></div><button data-a="more">⋯</button></div>
<div class="cmw" style="display:none">${cmHTML(p)}<div class="row" style="margin-top:8px"><input placeholder="اكتب تعليق" maxlength="500"><button class="btn sm" data-a="send">إرسال</button></div></div></div>`}
async function feed(uid,into){const ps=await DB.feed(me,uid);const m=into||$('#main');
 m.insertAdjacentHTML('beforeend',ps.length?ps.map(postHTML).join(''):'<div class="card center mut">لا توجد منشورات بعد.</div>');
 let reply=null;m.addEventListener('click',guard(async e=>{const b=e.target.closest('[data-a]');if(!b)return;e.preventDefault();const c=b.closest('.card'),p=c&&ps.find(x=>x.id==c.dataset.id),a=b.dataset.a;
  if(a=='user'){uview=b.dataset.u;return shell()}
  if(a=='like'){await DB.like(me,p);shell(1)}
  else if(a=='cm')c.querySelector('.cmw').style.display='block';
  else if(a=='rp'){reply=+b.dataset.c;const i=c.querySelector('input');i.placeholder='اكتب ردك...';i.focus()}
  else if(a=='dc'){if(confirm('حذف التعليق؟')){await DB.delComment({id:+b.dataset.c});shell(1)}}
  else if(a=='send'){const t=c.querySelector('input').value.trim();if(!t)return;if(BAD.test(t))throw Error('النص مخالف للقواعد');await DB.comment(me,p,t,reply);shell(1)}
  else if(a=='share'){const u=location.origin+location.pathname;try{navigator.share?await navigator.share({title:'تكنو 2',text:(p.body||'').slice(0,100),url:u}):(await navigator.clipboard.writeText(u),toast('تم نسخ الرابط'))}catch{}}
  else if(a=='more'){if(p.user_id===me.id){const ch=prompt('1 = تعديل المنشور\n2 = حذف المنشور');if(ch=='1'){const t=prompt('عدّل النص',p.body);if(t!==null&&t.trim()&&!BAD.test(t)){await DB.edit(p,t.trim());shell(1)}}else if(ch=='2'&&confirm('متأكد؟')){await DB.del(p);shell(1)}}
   else{const ch=prompt('1 = تبليغ عن المنشور\n2 = حظر '+p.username);if(ch=='1'){await DB.report(me,p,'مخالف');toast('تم التبليغ، شكراً')}else if(ch=='2'&&confirm('حظر؟')){await DB.block(me,p.user_id);shell()}}}}))}
function compose(){let img=null;$('#main').innerHTML=`<div class="card"><textarea id="t" maxlength="2000" placeholder="بتفكر في إيه؟"></textarea><div id="pv"></div><div class="row" style="margin-top:10px"><label class="btn ghost sm">📷 صورة<input id="f" type="file" accept="image/*" hidden></label><div class="sp"></div><button class="btn" id="pub">نشر</button></div><p id="er" style="color:var(--red);margin-top:8px"></p><p class="small">ممنوع المحتوى الإباحي والمسيء.</p></div>`;
 $('#f').onchange=guard(async e=>{if(e.target.files[0]){img=await DB.upload(me,e.target.files[0]);$('#pv').innerHTML=`<img class="post-img" src="${img}">`}});
 $('#pub').onclick=guard(async()=>{const t=$('#t').value.trim();if(!t&&!img)return;if(BAD.test(t))return $('#er').textContent='النص مخالف لقواعد التطبيق';await DB.post(me,t,img);tab='home';shell()})}
async function people(){$('#main').innerHTML=`<div style="margin:12px"><input id="q" placeholder="ابحث باسم المستخدم"></div><div id="res"></div>`;
 const load=async()=>{const us=await DB.users(me,$('#q').value.trim());$('#res').innerHTML=us.length?us.map(u=>`<div class="card row" data-id="${u.id}"><div class="row sp" data-a="user" style="cursor:pointer">${av(u.username,u.avatar)}<div><div class="name">${esc(u.username)}</div><div class="mut">${esc(u.bio||'')}</div></div></div><button class="btn sm ${u.following?'ghost':''}" data-a="f">${u.following?'إلغاء المتابعة':'متابعة'}</button></div>`).join(''):'<div class="card center mut">لا نتائج</div>';
  $('#res').onclick=guard(async e=>{const b=e.target.closest('[data-a]');if(!b)return;const id=b.closest('.card').dataset.id;if(b.dataset.a=='user'){uview=id;shell()}else{await DB.follow(me,us.find(u=>u.id==id));load()}})};
 let t;$('#q').oninput=()=>{clearTimeout(t);t=setTimeout(load,300)};load()}
async function notifs(){const ns=await DB.notifs(me);const T={like:'أعجب بمنشورك ❤️',comment:'علّق على منشورك 💬',reply:'رد على تعليقك ↩️',follow:'بدأ يتابعك 👤'};
 $('#main').innerHTML=ns.length?ns.map(n=>`<div class="card row" style="${n.seen?'':'border-color:var(--ac)'}">${av(n.u)}<div class="sp"><b>${esc(n.u)}</b> ${T[n.kind]||''}<div class="mut">${ago(n.at)}</div></div></div>`).join(''):'<div class="card center mut">مفيش إشعارات</div>';await DB.seen(me)}
async function userPage(id,mine){const u=await DB.profile(me,id),m=$('#main');
 m.innerHTML=`${uview?'<div style="margin:12px 12px 0"><button class="btn ghost sm" id="bk">→ رجوع</button></div>':''}<div class="card" style="padding:0;overflow:hidden"><div class="cover" style="${u.cover?`background-image:url(${esc(u.cover)})`:''}"></div><div style="padding:0 14px 14px;margin-top:-42px">${av(u.username,u.avatar,1)}
 <div class="name" style="margin-top:8px;font-size:18px">@${esc(u.username)}</div><div class="mut" style="margin:6px 0">${esc(u.bio||'')}</div>
 <div class="stats"><div><b>${u.posts}</b>منشور</div><div><b>${u.followers}</b>متابع</div><div><b>${u.following}</b>يتابع</div></div>
 ${mine?'<div class="row" style="margin-top:12px"><button class="btn sm" id="ed">تعديل الحساب</button><button class="btn ghost sm" id="tm">الشروط</button><button class="btn ghost sm" id="pr">الخصوصية</button><div class="sp"></div><button class="btn ghost sm" id="lo">خروج</button></div>':`<button class="btn sm ${u.iFollow?'ghost':''}" id="fl" style="margin-top:12px">${u.iFollow?'إلغاء المتابعة':'متابعة'}</button>`}</div></div><div class="mut" style="margin:0 16px">المنشورات</div><div id="ps"></div>`;
 if($('#bk'))$('#bk').onclick=()=>{uview=null;shell()};
 if(mine){$('#lo').onclick=async()=>{await DB.logout();me=null;auth()};$('#pr').onclick=()=>legal('privacy');$('#tm').onclick=()=>legal('terms');$('#ed').onclick=()=>editPage(u)}
 else $('#fl').onclick=guard(async()=>{await DB.follow(me,{id,following:u.iFollow});shell()});
 await feed(id,$('#ps'))}
function editPage(u){let av2=null,cv=null;$('#main').innerHTML=`<div class="card"><div class="name">تعديل الحساب</div><input id="un" value="${esc(u.username)}" maxlength="20"><textarea id="bio" maxlength="200" placeholder="نبذة عنك">${esc(u.bio||'')}</textarea>
<div class="row" style="margin-top:10px"><label class="btn ghost sm">صورة الحساب<input id="pf" type="file" accept="image/*" hidden></label><label class="btn ghost sm">صورة الغلاف<input id="cf" type="file" accept="image/*" hidden></label></div>
<div class="row" style="margin-top:14px"><div class="sp">السماح بالتعليقات على منشوراتي</div><input type="checkbox" id="ac" style="width:24px;margin:0" ${u.allow_comments!==false?'checked':''}></div>
<div class="row" style="margin-top:14px"><button class="btn" id="sv">حفظ</button><button class="btn ghost" id="cn">إلغاء</button></div></div>`;
 $('#pf').onchange=guard(async e=>{av2=await DB.upload(me,e.target.files[0]);toast('تم اختيار الصورة')});$('#cf').onchange=guard(async e=>{cv=await DB.upload(me,e.target.files[0]);toast('تم اختيار الغلاف')});
 $('#cn').onclick=()=>shell();$('#sv').onclick=guard(async()=>{const n=$('#un').value.trim();if(!/^[\w\u0600-\u06FF]{3,20}$/.test(n))throw Error('اسم المستخدم 3-20 حرف بدون مسافات');await DB.saveProfile(me,{username:n,bio:$('#bio').value,allow_comments:$('#ac').checked,avatar:av2,cover:cv});me=await DB.me();toast('تم الحفظ');shell()})}
if('serviceWorker' in navigator&&location.protocol.startsWith('http'))navigator.serviceWorker.register('sw.js').catch(()=>{});
boot();
