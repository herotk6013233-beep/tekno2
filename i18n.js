(function(){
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
'كل الأصدقاء':'All friends','المنشن':'Mentions','الإعجابات':'Likes','الستوريز':'Stories',
'حذف':'Delete',
'متصل الآن':'online now',
'الشروط':'Terms',
'الخصوصية':'Privacy',
'النص مخالف للقواعد':'Text violates the rules',
'ثانية':'s',
'دقيقة':'min',
'تعذر رفع الصورة':'Could not upload the image',
'جاري رفع الصورة...':'Uploading the image...',
'منذ':'ago',
'هاشتاج':'hashtag',
'منشور':'post',
'متابع':'follower',
'متابعين':'followers',
'يتابع':'following',
'خروج':'Log out',
'مخالف':'violates',
'تم التبليغ، شكراً':'Reported, thanks',
'إرسال':'Send',
'صورة':'Photo',
'حذف المنشور':'Delete post',
'تحذف المنشور؟':'Delete this post?',
'تعديل الحساب':'Edit account',
'مراسلة':'Message',
'الجميع':'Everyone',
'أصدقائي':'Friends',
'صفحات':'Pages',
'مجموعات':'Groups',
'اختياري':'optional',
'أقصى 2 ميجا':'2 MB max',
'صفحة':'Page',
'بيديرها':'managed by',
'الصورة':'Photo',
'تعذر النشر':'Could not publish',
'تعذر تحميل المنشورات':'Could not load posts',
'مجموعة':'Group',
'عضو':'member',
'انضمام':'Join',
'الآن':'now',
'يوم':'d',
'بالتسجيل أنت توافق على':'By signing up you agree to',
'عمرك 13 سنة أو أكتر.':'You are 13 or older.',
'سياسة الخصوصية':'Privacy policy',
'الشروط والأحكام':'Terms and conditions',
'باستخدامك تكنو 2 توافق على الآتي:':'By using Tekno 2 you agree to the following:',
'ممنوع الاحتيال والسبام والروابط الضارة.':'Fraud, spam and harmful links are not allowed.',
'أنت مسؤول عن محتواك.':'You are responsible for your content.',
'المنصة تُقدَّم كما هي بدون ضمان.':'The platform is provided as is, without warranty.',
'تعديل البيانات':'Edit info',
'المنشورات المميزة':'Featured posts',
'شارك لحظاتك مع أصحابك':'Share your moments with friends',
'مجتمع':'Community',
'رد':'Reply',
'تعذر':'Failed',
'معدّل':'edited',
'مشاركة':'Share',
'قصتك':'Your story',
'نُشرت قصتك':'Your story was posted',
'فيديو':'Video',
'استفتاء':'Poll',
'مناسبة':'Event',
'حذف التعليق؟':'Delete this comment?',
'تعديل المنشور':'Edit post',
'عدّل النص':'Edit the text',
'متأكد؟':'Are you sure?',
'تبليغ عن المنشور':'Report post',
'حظر':'Block',
'حظر؟':'Block?',
'الملف مش فيديو مدعوم':'This file is not a supported video',
'لا توجد منشورات بعد.':'No posts yet.',
'مفيش فيديوهات لسه — من ➕ انشر أول فيديو':'No videos yet — post your first video from ➕',
'انضم للمجموعة عشان تنشر فيها':'Join the group to post in it',
'مفيش منشورات في المجموعة لسه':'No posts in the group yet',
'اكتب في المجموعة...':'Write in the group...',
'اكتب منشور للصفحة...':'Write a page post...',
'اعمل صفحة جديدة':'Create a new page',
'اسم الصفحة (3 حروف على الأقل)':'Page name (3+ characters)',
'التصنيف: متجر، مطعم، مجتمع...':'Category: shop, restaurant, community...',
'نبذة قصيرة عن الصفحة':'Short page bio',
'إنشاء الصفحة':'Create page',
'صورة الصفحة':'Page photo',
'اختياري — أقصى 2 ميجا':'optional — 2 MB max',
'اعمل مجموعة جديدة':'Create a new group',
'اسم المجموعة':'Group name',
'عن المجموعة':'About the group',
'إنشاء المجموعة':'Create group',
'صورة المجموعة':'Group photo',
'اختيار صورة المجموعة':'Choose a group photo',
'كل المجموعات':'All groups',
'ابحث باسم المجموعة':'Search by group name',
'المجموعات':'Groups',
'لوحة الأدمن':'Admin panel',
'تسجيل الخروج':'Log out',
'حسابي':'Profile'
};
var lang=function(){return localStorage.getItem('t2_lang')||'ar'};
function skip(n){for(var p=n;p&&p!==document.body;p=p.parentElement){if(/bubble|post-body|cm-body|body-txt|user-txt|post-txt|reelCap|stCap|msg-txt|post-txt/.test(String(p.className||'')))return true}return false}
function applyLang(root){
  var en=lang()==='en';
  document.documentElement.dir=en?'ltr':'rtl';document.documentElement.lang=en?'en':'ar';
  if(!root)return;
  var w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,null),nodes=[],n;
  while(w.nextNode())nodes.push(w.currentNode);
  for(var i=0;i<nodes.length;i++){n=nodes[i];var p=n.parentElement;
    if(!p||/SCRIPT|STYLE|TEXTAREA|INPUT/.test(p.tagName))continue;
    if(!/[\u0600-\u06FF]/.test(n.nodeValue))continue;
    if(!en)continue;
    if(skip(p))continue;
    var key=n.nodeValue.trim(),e=EN[key];
    if(e){n.nodeValue=n.nodeValue.replace(key,e);continue}
    var PH=[['منذ ',''],[' د','d'],[' س','h'],['مشاركة','Share'],['متابع ','follower ']];
    for(var z=0;z<PH.length;z++){if(n.nodeValue.indexOf(PH[z][0])>=0)n.nodeValue=n.nodeValue.split(PH[z][0]).join(PH[z][1])}
  }
  if(en&&root.querySelectorAll)root.querySelectorAll('[placeholder],[title]').forEach(function(el){
    ['placeholder','title'].forEach(function(a){var v=el.getAttribute(a);if(v&&EN[v.trim()])el.setAttribute(a,EN[v.trim()])});
  });
}
function setLang(l){localStorage.setItem('t2_lang',l);location.reload()}
window.t2setLang=setLang;window.t2lang=lang;
new MutationObserver(function(ms){if(lang()!=='en')return;for(var i=0;i<ms.length;i++){var an=ms[i].addedNodes;for(var j=0;j<an.length;j++){var x=an[j];if(x.nodeType===1)applyLang(x);else if(x.nodeType===3&&x.parentElement)applyLang(x.parentElement)}}}).observe(document.documentElement,{childList:true,subtree:true});
document.addEventListener('click',function(e){var t=e.target;if(!t||!t.closest)return;var r=t.closest('.srow');if(r&&r.getAttribute('data-k')==='lang'){e.preventDefault();e.stopPropagation();setLang(lang()==='en'?'ar':'en')}},true);
if(lang()==='en')applyLang(document.body);
})();
