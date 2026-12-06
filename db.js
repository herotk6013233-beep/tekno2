// Data layer. Live = Supabase (config.js keys). Local = localStorage test backend, used only when no keys.
const C=window.TEKNO_CONFIG, LIVE=!!(C.SUPABASE_URL&&C.SUPABASE_ANON_KEY&&window.supabase);
const sb=LIVE?supabase.createClient(C.SUPABASE_URL,C.SUPABASE_ANON_KEY,C.storageKey?{auth:{storageKey:C.storageKey}}:undefined):null;
const L={get:(k,d)=>JSON.parse(localStorage.getItem('t2_'+k)||JSON.stringify(d)),set:(k,v)=>localStorage.setItem('t2_'+k,JSON.stringify(v))};
const now=()=>new Date().toISOString();
const shrink=(f,max)=>new Promise(r=>{const fr=new FileReader();fr.onload=()=>{const i=new Image();i.onload=()=>{const k=Math.min(1,max/i.width),c=document.createElement('canvas');c.width=i.width*k;c.height=i.height*k;c.getContext('2d').drawImage(i,0,0,c.width,c.height);c.toBlob(b=>r(b),'image/jpeg',.72)};i.src=fr.result};fr.readAsDataURL(f)});
const blobURL=b=>new Promise(r=>{const f=new FileReader();f.onload=()=>r(f.result);f.readAsDataURL(b)});
const DB=LIVE?{
 mode:'live',
 async me(){const{data:{user}}=await sb.auth.getUser();if(!user)return null;const{data}=await sb.from('profiles').select('*').eq('id',user.id).maybeSingle();return data&&{...data,avatar:data.avatar_url,cover:data.cover_url}},
 async signup(u,e,p,fn){const{error}=await sb.auth.signUp({email:e,password:p,options:{data:{username:u,full_name:fn||''},emailRedirectTo:location.origin+location.pathname,captchaToken:window.__ts||undefined}});if(error)throw Error(/already/i.test(error.message)?'الإيميل مستخدم':/database/i.test(error.message)?'اسم المستخدم مستخدم':error.message)},
 async login(e,p){const{error}=await sb.auth.signInWithPassword({email:e,password:p,options:{captchaToken:window.__ts||undefined}});if(error)throw error},
 async logout(){await sb.auth.signOut()},
 async setPw(p){const{error}=await sb.auth.updateUser({password:p});if(error)throw error},
 onRecovery(fn){sb.auth.onAuthStateChange(ev=>{if(ev=='PASSWORD_RECOVERY')fn()})},
 async reset(e){const{error}=await sb.auth.resetPasswordForEmail(e,{redirectTo:location.origin+location.pathname,captchaToken:window.__ts||undefined});if(error)throw error},
 async upload(me,f){const b=await shrink(f,900);const{data:mu}=await sb.from('media_usage').select('bytes').eq('user_id',me.id);const used=(mu||[]).reduce((s,x)=>s+x.bytes,0);if(used+b.size>52428800)throw Error('مساحة الصور خلصت (50 ميجا لكل حساب) — احذف منشورات قديمة بصور');const n=me.id+'/'+Date.now()+'.jpg';const{error}=await sb.storage.from('media').upload(n,b,{contentType:'image/jpeg'});if(error)throw error;await sb.from('media_usage').insert({user_id:me.id,path:n,bytes:b.size});return sb.storage.from('media').getPublicUrl(n).data.publicUrl},
 async feed(me,uid){const{data:bl}=await sb.from('blocks').select('blocked').eq('blocker',me.id);const b=(bl||[]).map(x=>x.blocked);
  const{data:fw}=await sb.from('follows').select('followee').eq('follower',me.id);const fes=(fw||[]).map(x=>x.followee);
  let q=sb.from('posts').select('*,profiles!posts_user_id_fkey(username,avatar_url,is_private,is_verified),likes(user_id,kind),comments(id,parent_id,body,user_id,profiles!comments_user_id_fkey(username))').order('created_at',{ascending:false}).limit(50);if(uid)q=q.eq('user_id',uid);
  const{data}=await q;return(data||[]).filter(p=>!b.includes(p.user_id)&&(p.user_id===me.id||!p.profiles.is_private||fes.includes(p.user_id))).map(p=>({id:p.id,user_id:p.user_id,username:p.profiles.username,avatar:p.profiles.avatar_url,verified:p.profiles.is_verified,body:p.body,image:p.image_url,edited:p.edited,at:p.created_at,likes:p.likes.map(l=>l.user_id),reacts:p.likes.map(l=>({u:l.user_id,k:l.kind||'like'})),comments:p.comments.map(c=>({id:c.id,parent:c.parent_id,uid:c.user_id,u:c.profiles.username,t:c.body}))}))},
 async post(me,body,image){const{error}=await sb.from('posts').insert({user_id:me.id,body,image_url:image});if(error)throw error},
 async edit(p,body){await sb.from('posts').update({body,edited:true}).eq('id',p.id)},
 async del(p){await sb.from('posts').delete().eq('id',p.id)},
 async like(me,p){if(p.likes.includes(me.id))await sb.from('likes').delete().match({post_id:p.id,user_id:me.id});else{await sb.from('likes').upsert({post_id:p.id,user_id:me.id},{ignoreDuplicates:true});if(p.user_id!==me.id)await sb.from('notifications').insert({user_id:p.user_id,actor:me.id,kind:'like',post_id:p.id})}},
 async setPro(me,val){const{error}=await sb.from('profiles').update({pro_mode:!!val}).eq('id',me.id);if(error)throw Error('تعذر الحفظ')},
 async myInvite(me){const{data}=await sb.from('profiles').select('invite_code').eq('id',me.id).maybeSingle();return(data||{}).invite_code||''},
 async referralStats(me){const{data:rs}=await sb.from('profiles').select('id,created_at').eq('referred_by',me.id);const rows=rs||[];const ids=rows.map(r=>r.id);let active=0,posted=0;
  if(ids.length){const{data:ps}=await sb.from('posts').select('user_id').in('user_id',ids);const cnt={};ids.forEach(i=>cnt[i]=0);(ps||[]).forEach(p=>{cnt[p.user_id]=(cnt[p.user_id]||0)+1});
   const now=Date.now();ids.forEach(i=>{const r=rows.find(x=>x.id===i);const age=now-new Date(r.created_at).getTime();if((cnt[i]||0)>=2&&age>=3*864e5)active++});posted=ids.filter(i=>(cnt[i]||0)>0).length}
  const{data:mp}=await sb.from('profiles').select('created_at,is_verified').eq('id',me.id).maybeSingle();
  const{count:pc}=await sb.from('posts').select('*',{count:'exact',head:true}).eq('user_id',me.id);
  let rc=0;try{const r=await sb.from('reports').select('*',{count:'exact',head:true}).eq('reported_user',me.id).eq('status','open');rc=r.count||0}catch(e){}
  const days=Math.floor((Date.now()-new Date((mp||{}).created_at||Date.now()).getTime())/864e5);
  return{total:rows.length,active,posted,posts:pc||0,openReports:rc,days,verified:!!(mp||{}).is_verified,eligible:active>=20&&days>=14&&(pc||0)>=5&&rc===0}},
 async pageView(me,pageId){if(!me||!pageId)return;try{await sb.from('page_views').upsert({page_id:pageId,user_id:me.id},{ignoreDuplicates:true})}catch(e){}},
 async pageStats(me,pageId){const q=(t,c,v)=>sb.from(t).select('*',{count:'exact',head:true}).eq(c,v);
  const[fo,po]=await Promise.all([q('page_followers','page_id',pageId),q('page_posts','page_id',pageId)]);
  const[vs,pp]=await Promise.all([sb.from('page_views').select('created_at').eq('page_id',pageId).limit(5000),sb.from('page_posts').select('id,body,created_at').eq('page_id',pageId).order('created_at',{ascending:false}).limit(5)]);
  const days=[];for(let i=13;i>=0;i--)days.push({d:new Date(Date.now()-i*864e5).toISOString().slice(0,10),v:0});
  (vs.data||[]).forEach(x=>{const dd=String(x.created_at||'').slice(0,10);const e=days.find(y=>y.d===dd);if(e)e.v++});
  return{followers:fo.count||0,posts:po.count||0,views:(vs.data||[]).length,days,recent:(pp.data||[]).map(x=>({id:x.id,body:(x.body||'').slice(0,70)}))}},
 async requestVerify(me,kind,reason,pageId){const{error}=await sb.from('verify_requests').insert({user_id:me.id,kind:kind||'profile',page_id:pageId||null,reason:String(reason||'').slice(0,500)});if(error)throw Error('تعذر إرسال الطلب')},
 async myVerifyReq(me){const{data}=await sb.from('verify_requests').select('*').eq('user_id',me.id).order('created_at',{ascending:false}).limit(1);return(data||[])[0]||null},
 async verifyReqs(){const{data}=await sb.from('verify_requests').select('*').eq('status','pending').order('created_at',{ascending:false}).limit(50);const rows=data||[];const ids=[...new Set(rows.map(r=>r.user_id))];let us={};if(ids.length){const{data:ps}=await sb.from('profiles').select('id,username').in('id',ids);(ps||[]).forEach(x=>us[x.id]=x.username)}return rows.map(r=>({id:r.id,user_id:r.user_id,username:us[r.user_id]||'',reason:r.reason,at:r.created_at,kind:r.kind||'profile',page_id:r.page_id||null}))},
 async setPageVerified(pid,val){const{error}=await sb.from('pages').update({is_verified:!!val}).eq('id',pid);if(error)throw Error('تعذر التحديث')},
 async setVerified(uid,val){const{error}=await sb.from('profiles').update({is_verified:!!val}).eq('id',uid);if(error)throw Error('تعذر التحديث')},
 async resolveVerify(id,status){await sb.from('verify_requests').update({status}).eq('id',id)},
 async view(me,postId){if(!me||!postId||me.id===undefined)return;try{await sb.from('post_views').upsert({post_id:postId,user_id:me.id},{ignoreDuplicates:true})}catch(e){}},
 async stats(me,uid){const id=uid||me.id;const q=(t,c,v)=>sb.from(t).select('*',{count:'exact',head:true}).eq(c,v);
  const[po,fo,fw]=await Promise.all([q('posts','user_id',id),q('follows','followee',id),q('follows','follower',id)]);
  const{data:pl}=await sb.from('posts').select('id,body,created_at').eq('user_id',id).order('created_at',{ascending:false}).limit(200);
  const rows=pl||[],ids=rows.map(p=>p.id);let lk=[],cm=[],vw=[];
  if(ids.length){const[a,b,c]=await Promise.all([sb.from('likes').select('post_id,created_at').in('post_id',ids),sb.from('comments').select('post_id,created_at').in('post_id',ids),sb.from('post_views').select('post_id,created_at').in('post_id',ids)]);lk=a.data||[];cm=b.data||[];vw=c.data||[]}
  const per={};rows.forEach(r=>per[r.id]={likes:0,comments:0,views:0});
  lk.forEach(x=>{if(per[x.post_id])per[x.post_id].likes++});cm.forEach(x=>{if(per[x.post_id])per[x.post_id].comments++});vw.forEach(x=>{if(per[x.post_id])per[x.post_id].views++});
  const top=rows.map(r=>({id:r.id,body:(r.body||'').slice(0,70),...per[r.id]})).sort((a,b)=>b.views-a.views).slice(0,5);
  const days=[];for(let i=13;i>=0;i--)days.push({d:new Date(Date.now()-i*864e5).toISOString().slice(0,10),v:0,l:0,c:0});
  const bk=(arr,k)=>arr.forEach(x=>{const dd=String(x.created_at||'').slice(0,10);const e=days.find(y=>y.d===dd);if(e)e[k]++});
  bk(vw,'v');bk(lk,'l');bk(cm,'c');
  return{posts:po.count||0,followers:fo.count||0,following:fw.count||0,likes:lk.length,comments:cm.length,views:vw.length,top,days}},
 async react(me,p,kind){const mine=(p.reacts||[]).find(r=>r.u===me.id);if(mine&&mine.k===kind){await sb.from('likes').delete().match({post_id:p.id,user_id:me.id});return}const{error}=await sb.from('likes').upsert({post_id:p.id,user_id:me.id,kind},{onConflict:'post_id,user_id'});if(error)throw Error('تعذر حفظ التفاعل');if(p.user_id!==me.id&&!mine)await sb.from('notifications').insert({user_id:p.user_id,actor:me.id,kind:'like',post_id:p.id})},
 async comment(me,p,t,parent){const{error}=await sb.from('comments').insert({post_id:p.id,user_id:me.id,body:t,parent_id:parent||null});if(error)throw Error('التعليقات مقفولة أو حصل خطأ');if(p.user_id!==me.id)await sb.from('notifications').insert({user_id:p.user_id,actor:me.id,kind:parent?'reply':'comment',post_id:p.id})},
 async delComment(c){await sb.from('comments').delete().eq('id',c.id)},
 async profile(me,id){const{data:u}=await sb.from('profiles').select('*').eq('id',id).single();const q=(t,c,v)=>sb.from(t).select('*',{count:'exact',head:true}).eq(c,v);
  const[a,b,c,f,rq]=await Promise.all([q('follows','followee',id),q('follows','follower',id),q('posts','user_id',id),sb.from('follows').select('*',{count:'exact',head:true}).match({follower:me.id,followee:id}),sb.from('follow_requests').select('*',{count:'exact',head:true}).match({follower:me.id,followee:id})]);
  return{...u,avatar:u.avatar_url,cover:u.cover_url,followers:a.count,following:b.count,posts:c.count,iFollow:f.count>0,requested:rq.count>0}},
 async users(me,q){let r=sb.from('profiles').select('*').neq('id',me.id).limit(30);if(q)r=r.ilike('username','%'+q.replace(/%/g,'')+'%');const{data}=await r;const{data:f}=await sb.from('follows').select('followee').eq('follower',me.id);const s=(f||[]).map(x=>x.followee);const{data:rq}=await sb.from('follow_requests').select('followee').eq('follower',me.id);const rs=(rq||[]).map(x=>x.followee);return(data||[]).map(u=>({...u,avatar:u.avatar_url,following:s.includes(u.id),requested:rs.includes(u.id)}))},
 async follow(me,u){if(u.following)await sb.from('follows').delete().match({follower:me.id,followee:u.id});else{await sb.from('follows').upsert({follower:me.id,followee:u.id},{ignoreDuplicates:true});await sb.from('notifications').insert({user_id:u.id,actor:me.id,kind:'follow'})}},
 async pages(me,q){let r=sb.from('pages').select('id,owner,name,category,bio,avatar_url,cover_url,created_at').order('created_at',{ascending:false}).limit(60);if(q)r=r.ilike('name','%'+String(q).replace(/%/g,'')+'%');const{data}=await r;const{data:f}=await sb.from('page_followers').select('page_id').eq('user_id',me.id);const mine=(f||[]).map(x=>x.page_id);return(data||[]).map(p=>({...p,avatar:p.avatar_url,cover:p.cover_url,following:mine.includes(p.id)}))},
 async page(me,id){const{data:p}=await sb.from('pages').select('*').eq('id',id).maybeSingle();if(!p)throw Error('الصفحة مش موجودة');const[c1,c2,c3,own]=await Promise.all([sb.from('page_followers').select('*',{count:'exact',head:true}).eq('page_id',id),sb.from('page_posts').select('*',{count:'exact',head:true}).eq('page_id',id),sb.from('page_followers').select('*',{count:'exact',head:true}).match({page_id:id,user_id:me.id}),sb.from('profiles').select('username,avatar_url').eq('id',p.owner).maybeSingle()]);const o=own.data||{};return{...p,avatar:p.avatar_url,cover:p.cover_url,owner_name:o.username||'',followers:c1.count||0,posts:c2.count||0,following:(c3.count||0)>0,isOwner:p.owner===me.id}},
 async createPage(me,name,category,bio,avatar){const nm=String(name||'').trim();if(nm.length<3)throw Error('اسم الصفحة لازم 3 حروف على الأقل');const{data,error}=await sb.from('pages').insert({owner:me.id,name:nm.slice(0,60),category:String(category||'').slice(0,30),bio:String(bio||'').slice(0,200),avatar_url:avatar||null}).select().single();if(error)throw Error('تعذر إنشاء الصفحة');return data},
 async updatePage(id,patch){const{error}=await sb.from('pages').update(patch).eq('id',id);if(error)throw Error('تعذر حفظ التغييرات')},
 async pageFollow(me,p){if(p.following)await sb.from('page_followers').delete().match({page_id:p.id,user_id:me.id});else await sb.from('page_followers').upsert({page_id:p.id,user_id:me.id},{ignoreDuplicates:true})},
 async pagePosts(id){const{data}=await sb.from('page_posts').select('*').eq('page_id',id).order('created_at',{ascending:false}).limit(50);const rows=data||[];const ids=[...new Set(rows.map(r=>r.author))];let us={};if(ids.length){const{data:ps}=await sb.from('profiles').select('id,username,avatar_url').in('id',ids);(ps||[]).forEach(x=>us[x.id]=x)}return rows.map(x=>({id:x.id,body:x.body,image:x.image_url,at:x.created_at,username:(us[x.author]||{}).username||'',avatar:(us[x.author]||{}).avatar_url||null}))},
 async addPagePost(me,pageId,body,image){const{error}=await sb.from('page_posts').insert({page_id:pageId,author:me.id,body:String(body||'').slice(0,2000),image_url:image||null});if(error)throw Error('تعذر النشر على الصفحة')},
 async delPagePost(id){await sb.from('page_posts').delete().eq('id',id)},
 async delPage(id){await sb.from('pages').delete().eq('id',id)},
 async groups(me,q){let r=sb.from('groups').select('id,owner,name,about,category,avatar_url,created_at').order('created_at',{ascending:false}).limit(60);if(q)r=r.ilike('name','%'+String(q).replace(/%/g,'')+'%');const{data}=await r;const{data:m}=await sb.from('group_members').select('group_id').eq('user_id',me.id);const mine=(m||[]).map(x=>x.group_id);return(data||[]).map(g=>({...g,avatar:g.avatar_url,joined:mine.includes(g.id)}))},
 async group(me,id){const{data:g}=await sb.from('groups').select('*').eq('id',id).maybeSingle();if(!g)throw Error('المجموعة مش موجودة');const[c1,c2,own]=await Promise.all([sb.from('group_members').select('*',{count:'exact',head:true}).eq('group_id',id),sb.from('group_members').select('*',{count:'exact',head:true}).match({group_id:id,user_id:me.id}),sb.from('profiles').select('username').eq('id',g.owner).maybeSingle()]);return{...g,avatar:g.avatar_url,owner_name:(own.data||{}).username||'',members:c1.count||0,joined:(c2.count||0)>0,isOwner:g.owner===me.id}},
 async createGroup(me,name,about,category,avatar){const nm=String(name||'').trim();if(nm.length<3)throw Error('اسم المجموعة لازم 3 حروف على الأقل');const{data,error}=await sb.from('groups').insert({owner:me.id,name:nm.slice(0,60),about:String(about||'').slice(0,300),category:String(category||'').slice(0,30),avatar_url:avatar||null}).select().single();if(error)throw Error('تعذر إنشاء المجموعة');await sb.from('group_members').upsert({group_id:data.id,user_id:me.id,role:'owner'},{ignoreDuplicates:true});return data},
 async updateGroup(id,patch){const{error}=await sb.from('groups').update(patch).eq('id',id);if(error)throw Error('تعذر حفظ التغييرات')},
 async groupJoin(me,g){if(g.joined)await sb.from('group_members').delete().match({group_id:g.id,user_id:me.id});else await sb.from('group_members').upsert({group_id:g.id,user_id:me.id},{ignoreDuplicates:true})},
 async groupPosts(id){const{data}=await sb.from('group_posts').select('*').eq('group_id',id).order('created_at',{ascending:false}).limit(50);const rows=data||[];const ids=[...new Set(rows.map(r=>r.author))];let us={};if(ids.length){const{data:ps}=await sb.from('profiles').select('id,username,avatar_url').in('id',ids);(ps||[]).forEach(x=>us[x.id]=x)}
  let rx=[];if(rows.length){const{data:r}=await sb.from('group_reactions').select('group_post_id,user_id,kind').in('group_post_id',rows.map(x=>x.id));rx=r||[]}
  const byId={};rows.forEach(r=>byId[r.id]=r);
  return rows.map(x=>({id:x.id,body:x.body,image:x.image_url,at:x.created_at,author:x.author,username:(us[x.author]||{}).username||'',avatar:(us[x.author]||{}).avatar_url||null,pinned:!!x.pinned,reply:x.reply_to||null,replyBody:((byId[x.reply_to]||{}).body||'').slice(0,80),reacts:rx.filter(r=>r.group_post_id===x.id).map(r=>({u:r.user_id,k:r.kind||'like'}))})).sort((a,b)=>(b.pinned?1:0)-(a.pinned?1:0))},
 async addGroupPost(me,gid,body,image,replyTo){const{error}=await sb.from('group_posts').insert({group_id:gid,author:me.id,body:String(body||'').slice(0,2000),image_url:image||null,reply_to:replyTo||null});if(error)throw Error('تعذر النشر — لازم تكون عضو في المجموعة');
  try{const{data:ms}=await sb.from('group_members').select('user_id').eq('group_id',gid).limit(200);const ids=(ms||[]).map(x=>x.user_id).filter(u=>u!==me.id);for(const u of ids.slice(0,80))await sb.from('notifications').insert({user_id:u,actor:me.id,kind:'gpost'})}catch(e){}},
 async reactGroupPost(me,postId,kind){const{data:cur}=await sb.from('group_reactions').select('kind').eq('group_post_id',postId).eq('user_id',me.id).maybeSingle();if(cur&&cur.kind===kind){await sb.from('group_reactions').delete().match({group_post_id:postId,user_id:me.id});return}const{error}=await sb.from('group_reactions').upsert({group_post_id:postId,user_id:me.id,kind},{onConflict:'group_post_id,user_id'});if(error)throw Error('تعذر حفظ التفاعل')},
 async pinGroupPost(id,pinned){const{error}=await sb.from('group_posts').update({pinned:!!pinned}).eq('id',id);if(error)throw Error('التثبيت للمالك بس')},
 async delGroupPost(id){await sb.from('group_posts').delete().eq('id',id)},
 async delGroup(id){await sb.from('groups').delete().eq('id',id)},
 async groupMembers(id){const{data}=await sb.from('group_members').select('user_id,role,joined_at').eq('group_id',id).limit(200);const ids=(data||[]).map(x=>x.user_id);let us={};if(ids.length){const{data:ps}=await sb.from('profiles').select('id,username,avatar_url').in('id',ids);(ps||[]).forEach(p=>us[p.id]=p)}return(data||[]).map(x=>({id:x.user_id,role:x.role,username:(us[x.user_id]||{}).username||'',avatar:(us[x.user_id]||{}).avatar_url||null}))},
 async addGroupMember(gid,uid){const{error}=await sb.from('group_members').upsert({group_id:gid,user_id:uid,role:'member'},{ignoreDuplicates:true});if(error)throw Error('تعذر إضافة العضو')},
 async removeGroupMember(gid,uid){await sb.from('group_members').delete().match({group_id:gid,user_id:uid})},
 async notifs(me){const{data}=await sb.from('notifications').select('*,profiles!notifications_actor_fkey(username)').eq('user_id',me.id).order('created_at',{ascending:false}).limit(40);return(data||[]).map(n=>({kind:n.kind,u:n.profiles.username,seen:n.seen,at:n.created_at}))},
 async isAdmin(me){const{data}=await sb.from('profiles').select('is_admin').eq('id',me.id).maybeSingle();return !!(data&&data.is_admin)},
 async reports(me){const{data,error}=await sb.from('reports').select('id,reporter,post_id,reported_user,reason,created_at').order('created_at',{ascending:false}).limit(50);if(error)throw Error('مش متاح');return data||[]},
 async ban(me,id,on){const{error}=await sb.from('profiles').update({banned:on}).eq('id',id);if(error)throw Error('تعذر التنفيذ')},
 async verify(me,id,on){const{error}=await sb.from('profiles').update({is_verified:on}).eq('id',id);if(error)throw Error('تعذر التنفيذ')},
 async adminDelPost(me,id){const{error}=await sb.from('posts').delete().eq('id',id);if(error)throw Error('تعذر الحذف')},
 async adminDelReport(me,id){await sb.from('reports').delete().eq('id',id)},
 async expiredStories(me){const{data,error}=await sb.from('stories').select('id,user_id,image_url').lt('expires_at',new Date().toISOString()).limit(200);if(error)throw Error('مش متاح');return data||[]},
 async deleteAccount(me){
  try{const rel=(u,seg)=>{const k=String(u||'').split('/object/public/'+seg+'/')[1];return k?decodeURIComponent(k):null};
   const{data:mu}=await sb.from('media_usage').select('path').eq('user_id',me.id);const paths=(mu||[]).map(x=>x.path).filter(Boolean);
   const imgs=paths.filter(p=>p.indexOf('/v/')<0);const vids=paths.filter(p=>p.indexOf('/v/')>0).map(p=>me.id+'/v/'+p.split('/v/')[1]);
   if(imgs.length)await sb.storage.from('media').remove(imgs);if(vids.length)await sb.storage.from('videos').remove(vids);
   const{data:st}=await sb.from('stories').select('image_url').eq('user_id',me.id);const sp=(st||[]).map(x=>rel(x.image_url,'media')).filter(Boolean);if(sp.length)await sb.storage.from('media').remove(sp);
   const{data:vd}=await sb.from('videos').select('video_url,thumb_url').eq('user_id',me.id);
   const vp=(vd||[]).map(x=>rel(x.video_url,'videos')).filter(Boolean);const tp=(vd||[]).map(x=>rel(x.thumb_url,'media')).filter(Boolean);
   if(vp.length)await sb.storage.from('videos').remove(vp);if(tp.length)await sb.storage.from('media').remove(tp)}catch(e){}
  const{error}=await sb.rpc('delete_account');if(error)throw Error('تعذر حذف الحساب');try{await sb.auth.signOut()}catch(e){}},
 async cleanupStories(me){const list=await this.expiredStories(me);const rel=u=>{const k=String(u||'').split('/object/public/media/')[1];return k?decodeURIComponent(k):null};const paths=list.map(x=>rel(x.image_url)).filter(Boolean);if(paths.length){try{await sb.storage.from('media').remove(paths)}catch(e){}}if(list.length){await sb.from('stories').delete().in('id',list.map(x=>x.id))}return list.length},
 async notifPrefs(me){const{data}=await sb.from('notif_prefs').select('*').eq('user_id',me.id).maybeSingle();return data||{likes:true,comments:true,follows:true,mentions:true}},
 async saveNotifPrefs(me,d){const{error}=await sb.from('notif_prefs').upsert({user_id:me.id,likes:d.likes,comments:d.comments,follows:d.follows,mentions:d.mentions});if(error)throw Error('تعذر الحفظ')},
 async clearNotifs(me){const{error}=await sb.from('notifications').delete().eq('user_id',me.id);if(error)throw Error('تعذر المسح')},
 async seen(me){await sb.from('notifications').update({seen:true}).eq('user_id',me.id).eq('seen',false)},
 async reportUser(me,id){await sb.from('reports').insert({reporter:me.id,reported_user:id,reason:'مخالف'})},
 async report(me,p,r){await sb.from('reports').insert({reporter:me.id,post_id:p.id,reason:r})},
 async block(me,id){await sb.from('blocks').upsert({blocker:me.id,blocked:id},{ignoreDuplicates:true})},
 async saveProfile(me,d){const o={bio:d.bio,username:d.username,allow_comments:d.allow_comments};if(d.full_name!==undefined)o.full_name=d.full_name;if(d.avatar)o.avatar_url=d.avatar;if(d.cover)o.cover_url=d.cover;const{error}=await sb.from('profiles').update(o).eq('id',me.id);if(error)throw Error(error.code=='23505'?'اسم المستخدم مستخدم':'تعذر الحفظ')},
 async follow(me,u){if(u.following){await sb.from('follows').delete().match({follower:me.id,followee:u.id})}else if(u.requested){await sb.from('follow_requests').delete().match({follower:me.id,followee:u.id})}else if(u.is_private){await sb.from('follow_requests').upsert({follower:me.id,followee:u.id},{ignoreDuplicates:true});await sb.from('notifications').insert({user_id:u.id,actor:me.id,kind:'follow_req'})}else{await sb.from('follows').upsert({follower:me.id,followee:u.id},{ignoreDuplicates:true});await sb.from('notifications').insert({user_id:u.id,actor:me.id,kind:'follow'})}},
 async searchPosts(me,q){const{data:bl}=await sb.from('blocks').select('blocked').eq('blocker',me.id);const b=(bl||[]).map(x=>x.blocked);
  const{data:fw}=await sb.from('follows').select('followee').eq('follower',me.id);const fes=(fw||[]).map(x=>x.followee);
  const{data,error}=await sb.from('posts').select('*,profiles!posts_user_id_fkey(username,avatar_url,is_private,is_verified),likes(user_id,kind),comments(id,parent_id,body,user_id,profiles!comments_user_id_fkey(username))').ilike('body','%'+String(q).replace(/%/g,'')+'%').order('created_at',{ascending:false}).limit(40);
  if(error)throw Error('تعذر البحث');
  return(data||[]).filter(p=>!b.includes(p.user_id)&&(p.user_id===me.id||!p.profiles.is_private||fes.includes(p.user_id))).map(p=>({id:p.id,user_id:p.user_id,username:p.profiles.username,avatar:p.profiles.avatar_url,verified:p.profiles.is_verified,body:p.body,image:p.image_url,edited:p.edited,at:p.created_at,likes:p.likes.map(l=>l.user_id),reacts:p.likes.map(l=>({u:l.user_id,k:l.kind||'like'})),comments:p.comments.map(c=>({id:c.id,parent:c.parent_id,uid:c.user_id,u:c.profiles.username,t:c.body}))}))},
 async requests(me){const{data}=await sb.from('follow_requests').select('follower,created_at,profiles!follow_requests_follower_fkey(username,full_name,avatar_url)').eq('followee',me.id).order('created_at',{ascending:false});return(data||[]).map(r=>({id:r.follower,username:r.profiles.username,full_name:r.profiles.full_name,avatar:r.profiles.avatar_url,at:r.created_at}))},
 async acceptReq(me,id){await sb.from('follow_requests').delete().match({follower:id,followee:me.id});await sb.from('follows').upsert({follower:id,followee:me.id},{ignoreDuplicates:true});await sb.from('notifications').insert({user_id:id,actor:me.id,kind:'follow_accept'})},
 async declineReq(me,id){await sb.from('follow_requests').delete().match({follower:id,followee:me.id})},
 async friends(me){const{data:a}=await sb.from('follows').select('followee,profiles!follows_followee_fkey(username,full_name,avatar_url,bio,last_seen)').eq('follower',me.id);const{data:b}=await sb.from('follows').select('follower').eq('followee',me.id);const fb=(b||[]).map(x=>x.follower);return(a||[]).filter(x=>fb.includes(x.followee)).map(x=>({id:x.followee,username:x.profiles.username,full_name:x.profiles.full_name,avatar:x.profiles.avatar_url,bio:x.profiles.bio,last_seen:x.profiles.last_seen}))},
 async blockedList(me){const{data}=await sb.from('blocks').select('blocked,profiles!blocks_blocked_fkey(username,avatar_url)').eq('blocker',me.id);return(data||[]).map(x=>({id:x.blocked,username:x.profiles.username,avatar:x.profiles.avatar_url}))},
 async unblock(me,id){await sb.from('blocks').delete().match({blocker:me.id,blocked:id})},
 async saveSettings(me,d){const o={is_private:d.is_private,posts_privacy:d.posts_privacy,msg_privacy:d.msg_privacy};if(d.show_online!==undefined)o.show_online=d.show_online;const{error}=await sb.from('profiles').update(o).eq('id',me.id);if(error)throw Error('تعذر الحفظ')},
 async mentions(me,text,postId){const ns=[...new Set((text.match(/@[\w\u0600-\u06FF]{3,20}/g)||[]).map(x=>x.slice(1)))];if(!ns.length)return;const{data}=await sb.from('profiles').select('id,username').in('username',ns);for(const u of(data||[]))if(u.id!==me.id)await sb.from('notifications').insert({user_id:u.id,actor:me.id,kind:'mention',post_id:postId})},
 async touch(me){await sb.from('profiles').update({last_seen:new Date().toISOString()}).eq('id',me.id)},
 async chatList(me){
  const{data:m}=await sb.from('messages').select('id,sender,recipient,body,image_url,audio_url,read_at,deleted,created_at,profiles!messages_sender_fkey(username,avatar_url)').or('sender.eq.'+me.id+',recipient.eq.'+me.id).order('created_at',{ascending:false}).limit(200);
  const{data:pr}=await sb.from('chat_prefs').select('peer,muted').eq('user_id',me.id);
  const muted=new Set((pr||[]).filter(x=>x.muted).map(x=>x.peer));
  const seen=new Map(),order=[];
  for(const x of(m||[])){const peer=x.sender===me.id?x.recipient:x.sender;if(!seen.has(peer)){seen.set(peer,x);order.push(peer)}}
  return order.map(peer=>{const x=seen.get(peer);return{peer,username:x.sender===peer?x.profiles.username:'',avatar:x.sender===peer?x.profiles.avatar_url:null,last:x.deleted?'رسالة محذوفة':(x.audio_url?'🎤 رسالة صوتية':(x.image_url&&!x.body?'📷 صورة':x.body)),at:x.created_at,mine:x.sender===me.id,muted:muted.has(peer)}})},
 async chat(me,peer){const{data}=await sb.from('messages').select('*').or('and(sender.eq.'+me.id+',recipient.eq.'+peer+'),and(sender.eq.'+peer+',recipient.eq.'+me.id+')').order('created_at',{ascending:true}).limit(200);const rows=data||[];let rx=[];if(rows.length){const{data:r}=await sb.from('msg_reactions').select('message_id,user_id,emoji').in('message_id',rows.map(x=>x.id));rx=r||[]}return rows.map(x=>({id:x.id,sender:x.sender,mine:x.sender===me.id,body:x.deleted?'':x.body,image:x.deleted?null:x.image_url,audio:x.deleted?null:x.audio_url,adur:x.audio_dur,deleted:x.deleted,read_at:x.read_at,at:x.created_at,pinned:!!x.pinned,reply:x.reply_to,replyBody:(rows.find(y=>y.id===x.reply_to)||{}).body||'',reacts:rx.filter(r=>r.message_id===x.id).map(r=>({u:r.user_id,e:r.emoji}))}))},
 async setPin(msgId,val){const{error}=await sb.rpc('pin_message',{mid:msgId,val:!!val});if(error)throw Error('تعذر التثبيت')},
 async reactMsg(me,msgId,emoji){const{data:cur}=await sb.from('msg_reactions').select('emoji').eq('message_id',msgId).eq('user_id',me.id).maybeSingle();if(cur&&cur.emoji===emoji){await sb.from('msg_reactions').delete().match({message_id:msgId,user_id:me.id});return}const{error}=await sb.from('msg_reactions').upsert({message_id:msgId,user_id:me.id,emoji},{onConflict:'message_id,user_id'});if(error)throw Error('تعذر حفظ التفاعل')},
 async send(me,peer,body,image,replyTo){const{data,error}=await sb.from('messages').insert({sender:me.id,recipient:peer,body:body||'',image_url:image||null,reply_to:replyTo||null}).select('id').single();if(error)throw Error(/row-level/i.test(error.message)?'مش قادر تبعتله — حسابه بيقبل رسايل من الأصدقاء بس':'تعذر الإرسال');return data.id},
 async sendVoice(me,peer,blob,dur){const MAX=5242880;if(blob.size>MAX)throw Error('الرسالة الصوتية كبيرة — سجّل مقطع أقصر');const n=me.id+'/a/'+Date.now()+'.webm';const{error}=await sb.storage.from('voice').upload(n,blob,{contentType:blob.type||'audio/webm'});if(error)throw Error('تعذر رفع الرسالة الصوتية');const url=sb.storage.from('voice').getPublicUrl(n).data.publicUrl;const{data,error:e2}=await sb.from('messages').insert({sender:me.id,recipient:peer,body:'',audio_url:url,audio_dur:Math.max(1,Math.round(dur||1))}).select('id').single();if(e2)throw Error(/row-level/i.test(e2.message)?'مش قادر تبعتله — حسابه بيقبل رسايل من الأصدقاء بس':'تعذر الإرسال');return data.id},
 async myThreads(me){const{data}=await sb.from('chat_threads').select('id,name,owner,created_at').order('created_at',{ascending:false}).limit(40);const ts=data||[];if(!ts.length)return[];const ids=ts.map(t=>t.id);const{data:m}=await sb.from('thread_messages').select('thread_id,body,created_at').in('thread_id',ids).eq('deleted',false).order('created_at',{ascending:false}).limit(300);const last={};(m||[]).forEach(x=>{if(!last[x.thread_id])last[x.thread_id]=x});return ts.map(t=>({...t,last:(last[t.id]||{}).body||'',at:(last[t.id]||{}).created_at||t.created_at}))},
 async threadMsgs(me,id){const{data}=await sb.from('thread_messages').select('*').eq('thread_id',id).order('created_at',{ascending:true}).limit(200);const rows=data||[];const ids=[...new Set(rows.map(r=>r.sender))];let us={};if(ids.length){const{data:ps}=await sb.from('profiles').select('id,username,avatar_url').in('id',ids);(ps||[]).forEach(p=>us[p.id]=p)}return rows.map(r=>({id:r.id,body:r.body,mine:r.sender===me.id,deleted:r.deleted,image:r.image_url,at:r.created_at,username:(us[r.sender]||{}).username||'',avatar:(us[r.sender]||{}).avatar_url||null}))},
 async sendThread(me,id,body){const{error}=await sb.from('thread_messages').insert({thread_id:id,sender:me.id,body:body||''});if(error)throw Error('تعذر إرسال الرسالة')},
 async createThread(me,name,members){const{data,error}=await sb.rpc('create_thread',{p_name:name,p_members:members});if(error)throw Error(error.message);return data},
 async threadMembers(id){const{data}=await sb.from('chat_thread_members').select('user_id').eq('thread_id',id);const ids=(data||[]).map(x=>x.user_id);if(!ids.length)return[];const{data:ps}=await sb.from('profiles').select('id,username,avatar_url').in('id',ids);return ps||[]},
 async markRead(me,peer){await sb.from('messages').update({read_at:new Date().toISOString()}).eq('sender',peer).eq('recipient',me.id).is('read_at',null)},
 async delMsg(m){const{error}=await sb.rpc('delete_message',{mid:m.id});if(error)throw Error('تعذر الحذف')},
 async mute(me,peer,on){await sb.from('chat_prefs').upsert({user_id:me.id,peer,muted:on})},
 async muted(me,peer){const{data}=await sb.from('chat_prefs').select('muted').match({user_id:me.id,peer}).maybeSingle();return!!(data&&data.muted)},
 async unread(me){const{count}=await sb.from('messages').select('*',{count:'exact',head:true}).eq('recipient',me.id).is('read_at',null).eq('deleted',false);return count||0},
 async searchMsgs(me,peer,q){const{data}=await sb.from('messages').select('*').or('and(sender.eq.'+me.id+',recipient.eq.'+peer+'),and(sender.eq.'+peer+',recipient.eq.'+me.id+')').ilike('body','%'+String(q).replace(/%/g,'')+'%').eq('deleted',false).order('created_at',{ascending:false}).limit(30);return(data||[]).map(x=>({id:x.id,body:x.body,at:x.created_at,mine:x.sender===me.id}))},
 typingChannel(me,peer,cb){const k='ty-'+[me.id,peer].sort().join('-');const ch=sb.channel(k,{config:{broadcast:{self:false}}});ch.on('broadcast',{event:'typing'},p=>{if(p&&p.payload&&p.payload.u!==me.id)cb()});return new Promise(res=>ch.subscribe(st=>{if(st=='SUBSCRIBED'){window.__tyCh=ch;res({data:1,ch})}}))},
 typingSend(me,peer){const ch=window.__tyCh;if(!ch)return;const t=Date.now();if(window.__tyLast&&t-window.__tyLast<1500)return;window.__tyLast=t;ch.send({type:'broadcast',event:'typing',payload:{u:me.id}})},
 async stories(me){
  const{data:st}=await sb.from('stories').select('id,user_id,image_url,caption,created_at,expires_at,profiles!stories_user_id_fkey(username,avatar_url)').gt('expires_at',new Date().toISOString()).order('created_at',{ascending:false}).limit(100);
  const{data:vw}=await sb.from('story_views').select('story_id').eq('viewer',me.id);
  const seen=new Set((vw||[]).map(x=>x.story_id));
  const by=new Map();
  for(const x of(st||[])){const k=x.user_id;if(!by.has(k))by.set(k,{user_id:k,username:x.profiles.username,avatar:x.profiles.avatar_url,items:[],allSeen:true});const g=by.get(k);g.items.push({id:x.id,image:x.image_url,caption:x.caption,at:x.created_at});if(!seen.has(x.id))g.allSeen=false}
  return [...by.values()]},
 async myStories(me){const{data}=await sb.from('stories').select('id,image_url,caption,created_at,expires_at').eq('user_id',me.id).gt('expires_at',new Date().toISOString()).order('created_at',{ascending:true});return(data||[])},
 async addStory(me,image,caption){const{error}=await sb.from('stories').insert({user_id:me.id,image_url:image,caption:caption||''});if(error)throw Error('تعذر النشر')},
 async viewStory(me,id){await sb.from('story_views').upsert({story_id:id,viewer:me.id},{ignoreDuplicates:true})},
 async storyViews(me,id){const{data}=await sb.from('story_views').select('viewer,profiles!story_views_viewer_fkey(username,avatar_url)').eq('story_id',id);return(data||[]).map(x=>({username:x.profiles.username,avatar:x.profiles.avatar_url}))},
 async uploadVideo(me,f,dur){
  const MAX=26214400;if(f.size>MAX)throw Error('حجم الفيديو أكبر من 25 ميجا — صوّره بجودة أقل أو قصّره');
  const{data:mu}=await sb.from('media_usage').select('path,bytes').eq('user_id',me.id);
  const used=(mu||[]).filter(x=>String(x.path||'').indexOf('/v/')>0).reduce((s,x)=>s+x.bytes,0);
  if(used+f.size>209715200)throw Error('مساحة الفيديوهات خلصت (200 ميجا لكل حساب) — احذف فيديوهات قديمة');
  const ext=(String(f.name||'').split('.').pop()||'mp4').toLowerCase();const ok=['mp4','webm','mov','3gp'].indexOf(ext)>=0?ext:'mp4';
  const n=me.id+'/v/'+Date.now()+'.'+ok;
  const{error}=await sb.storage.from('videos').upload(n,f,{contentType:f.type||'video/mp4'});if(error)throw Error('تعذر رفع الفيديو — جرّب تاني');
  await sb.from('media_usage').insert({user_id:me.id,path:n,bytes:f.size});
  return sb.storage.from('videos').getPublicUrl(n).data.publicUrl},
 async videos(me){
  const{data:bl}=await sb.from('blocks').select('blocked').eq('blocker',me.id);const b=(bl||[]).map(x=>x.blocked);
  const{data:fw}=await sb.from('follows').select('followee').eq('follower',me.id);const fes=(fw||[]).map(x=>x.followee);
  const{data}=await sb.from('videos').select('id,user_id,video_url,thumb_url,caption,duration,created_at,profiles!videos_user_id_fkey(username,avatar_url,is_private),video_likes(user_id),video_comments(id,body,user_id,created_at,profiles!video_comments_user_id_fkey(username))').order('created_at',{ascending:false}).limit(60);
  return(data||[]).filter(v=>!b.includes(v.user_id)&&(v.user_id===me.id||!v.profiles.is_private||fes.includes(v.user_id))).map(v=>({id:v.id,user_id:v.user_id,username:v.profiles.username,avatar:v.profiles.avatar_url,video:v.video_url,thumb:v.thumb_url,caption:v.caption,duration:v.duration,at:v.created_at,likes:v.video_likes.map(x=>x.user_id),comments:v.video_comments.map(c=>({id:c.id,uid:c.user_id,u:c.profiles.username,t:c.body})).sort((a,b)=>a.id-b.id)}))},
 async addVideo(me,url,caption,dur,thumb){const{error}=await sb.from('videos').insert({user_id:me.id,video_url:url,thumb_url:thumb||null,caption:caption||'',duration:Math.max(1,Math.min(60,Math.round(dur||1)))});if(error)throw Error(/check/i.test(error.message)?'الفيديو لازم يكون دقيقة واحدة أو أقل':'تعذر نشر الفيديو')},
 async delVideo(v){const{error}=await sb.from('videos').delete().eq('id',v.id);if(error)throw Error('تعذر حذف الفيديو');try{const rel=(u,seg)=>{const k=String(u||'').split('/object/public/'+seg+'/')[1];return k?decodeURIComponent(k):null};const vp=rel(v.video,'videos'),tp=rel(v.thumb,'media');if(vp)await sb.storage.from('videos').remove([vp]);if(tp)await sb.storage.from('media').remove([tp])}catch(e){}},
 async likeVideo(me,v){if(v.likes.includes(me.id))await sb.from('video_likes').delete().match({video_id:v.id,user_id:me.id});else{await sb.from('video_likes').upsert({video_id:v.id,user_id:me.id},{ignoreDuplicates:true});if(v.user_id!==me.id)await sb.from('notifications').insert({user_id:v.user_id,actor:me.id,kind:'vlike'})}},
 async commentVideo(me,v,t){const{error}=await sb.from('video_comments').insert({video_id:v.id,user_id:me.id,body:t});if(error)throw Error('تعذر إرسال التعليق');if(v.user_id!==me.id)await sb.from('notifications').insert({user_id:v.user_id,actor:me.id,kind:'vcomment'})},
 online(me,cb){if(me&&me.show_online===false){cb(new Set());return}const ch=sb.channel('t2-presence');ch.on('presence',{event:'sync'},()=>{const s=new Set();for(const k in ch.presenceState())ch.presenceState()[k].forEach(p=>s.add(p.u));cb(s)}).subscribe(async st=>{if(st=='SUBSCRIBED')await ch.track({u:me.id})})},
 onChange(fn){sb.channel('t2').on('postgres_changes',{event:'*',schema:'public'},fn).subscribe()}
}:{
 mode:'local',
 async me(){const id=L.get('session',null);const u=id&&L.get('users',[]).find(u=>u.id===id);return u||null},
 async signup(u,e,p,fn){const us=L.get('users',[]);if(us.some(x=>x.username===u||x.email===e))throw Error('الاسم أو الإيميل مستخدم');const id='u'+Date.now()+Math.random().toString(36).slice(2,6);us.push({id,username:u,email:e,pw:p,full_name:fn||'',bio:'',avatar:null,cover:null,allow_comments:true});L.set('users',us);L.set('session',id)},
 async login(e,p){const u=L.get('users',[]).find(x=>x.email===e&&x.pw===p);if(!u)throw Error('بيانات غلط');L.set('session',u.id)},
 async logout(){L.set('session',null)},
 async setPw(){},onRecovery(){},
 async reset(e){if(!L.get('users',[]).some(u=>u.email===e))throw Error('الإيميل غير موجود')},
 async upload(me,f){return blobURL(await shrink(f,700))},
 async feed(me,uid){const bl=L.get('blocks',[]).filter(b=>b[0]===me.id).map(b=>b[1]);return L.get('posts',[]).filter(p=>!bl.includes(p.user_id)&&(!uid||p.user_id===uid)).sort((a,b)=>b.at.localeCompare(a.at))},
 async post(me,body,image){const ps=L.get('posts',[]);ps.push({id:Date.now(),user_id:me.id,username:me.username,avatar:me.avatar,body,image,at:now(),likes:[],comments:[]});L.set('posts',ps)},
 async edit(p,body){const ps=L.get('posts',[]);const q=ps.find(x=>x.id===p.id);q.body=body;q.edited=true;L.set('posts',ps)},
 async del(p){L.set('posts',L.get('posts',[]).filter(x=>x.id!==p.id))},
 async _n(to,a,kind){if(to===a.id)return;const pr=L.get('nprefs',null);if(pr){if((kind=='like'||kind=='vlike')&&pr.likes===false)return;if((kind=='comment'||kind=='reply'||kind=='vcomment')&&pr.comments===false)return;if((kind=='follow'||kind=='follow_req'||kind=='follow_accept')&&pr.follows===false)return;if(kind=='mention'&&pr.mentions===false)return;}const n=L.get('notifs',[]);n.push({to,kind,u:a.username,seen:false,at:now()});L.set('notifs',n)},
 async like(me,p){const ps=L.get('posts',[]),q=ps.find(x=>x.id===p.id);const i=q.likes.indexOf(me.id);if(i>=0)q.likes.splice(i,1);else{q.likes.push(me.id);await this._n(q.user_id,me,'like')}L.set('posts',ps)},
 async setPro(me,val){const us=L.get('users',[]);const u=us.find(x=>x.id===me.id);if(u){u.pro_mode=!!val;L.set('users',us)}},
 async myInvite(me){const us=L.get('users',[]);const u=us.find(x=>x.id===me.id);if(u&&!u.invite_code){u.invite_code=('T'+String(Math.random()).slice(2,9)).toUpperCase();L.set('users',us)}return (u||{}).invite_code||''},
 async referralStats(me){return{total:0,active:0,posted:0,posts:0,openReports:0,days:0,verified:!!(me||{}).is_verified,eligible:false}},
 async pageView(me,pageId){const pv=L.get('pviews',[]);if(!pv.some(x=>x[0]===pageId&&x[1]===me.id)){pv.push([pageId,me.id,now()]);L.set('pviews',pv)}},
 async pageStats(me,pageId){const pf=L.get('pfollows',[]),pp=L.get('pposts',[]).filter(x=>x.page_id===pageId);const days=[];for(let i=13;i>=0;i--)days.push({d:new Date(Date.now()-i*864e5).toISOString().slice(0,10),v:0});
  return{followers:pf.filter(x=>x[0]===pageId).length,posts:pp.length,views:L.get('pviews',[]).filter(x=>x[0]===pageId).length,days,recent:pp.slice(-5).reverse().map(x=>({id:x.id,body:(x.body||'').slice(0,70)}))}},
 async requestVerify(me,kind,reason){const r=L.get('vreq',[]);r.push({id:Date.now(),user_id:me.id,reason,status:'pending',at:now()});L.set('vreq',r)},
 async myVerifyReq(me){return (L.get('vreq',[]).filter(x=>x.user_id===me.id).pop())||null},
 async verifyReqs(){return L.get('vreq',[]).filter(x=>x.status==='pending')},
 async setVerified(uid,val){const us=L.get('users',[]);const u=us.find(x=>x.id===uid);if(u){u.is_verified=!!val;L.set('users',us)}},
 async resolveVerify(id,status){const r=L.get('vreq',[]);const x=r.find(y=>y.id===id);if(x)x.status=status;L.set('vreq',r)},
 async view(me,postId){const ps=L.get('posts',[]);const q=ps.find(x=>x.id===postId);if(!q)return;q.views=(q.views||0)+1;L.set('posts',ps)},
 async stats(me,uid){const id=uid||me.id;const rows=L.get('posts',[]).filter(p=>p.user_id===id);const days=[];for(let i=13;i>=0;i--)days.push({d:new Date(Date.now()-i*864e5).toISOString().slice(0,10),v:0,l:0,c:0});
  return{posts:rows.length,followers:L.get('follows',[]).filter(x=>x[1]===id).length,following:L.get('follows',[]).filter(x=>x[0]===id).length,likes:rows.reduce((a,p)=>a+(p.likes||[]).length,0),comments:rows.reduce((a,p)=>a+(p.comments||[]).length,0),views:rows.reduce((a,p)=>a+(p.views||0),0),top:rows.slice(-5).map(p=>({id:p.id,body:(p.body||'').slice(0,70),likes:(p.likes||[]).length,comments:(p.comments||[]).length,views:p.views||0})),days}},
 async react(me,p,kind){const ps=L.get('posts',[]),q=ps.find(x=>x.id===p.id);if(!q)return;q.reacts=q.reacts||{};if(q.reacts[me.id]===kind){delete q.reacts[me.id];q.likes=q.likes.filter(x=>x!==me.id)}else{if(!q.likes.includes(me.id))q.likes.push(me.id);q.reacts[me.id]=kind;if(q.user_id!==me.id)await this._n(q.user_id,me,'like')}L.set('posts',ps)},
 async comment(me,p,t,parent){const ps=L.get('posts',[]),q=ps.find(x=>x.id===p.id);const o=L.get('users',[]).find(u=>u.id===q.user_id);if(o&&o.allow_comments===false)throw Error('التعليقات مقفولة');q.comments.push({id:Date.now(),parent:parent||null,uid:me.id,u:me.username,t});L.set('posts',ps);await this._n(q.user_id,me,parent?'reply':'comment')},
 async delComment(c){const ps=L.get('posts',[]);ps.forEach(p=>p.comments=p.comments.filter(x=>x.id!==c.id&&x.parent!==c.id));L.set('posts',ps)},
 async profile(me,id){const u=L.get('users',[]).find(x=>x.id===id),f=L.get('follows',[]),rq=L.get('freqs',[]);return{...u,followers:f.filter(x=>x[1]===id).length,following:f.filter(x=>x[0]===id).length,posts:L.get('posts',[]).filter(p=>p.user_id===id).length,iFollow:f.some(x=>x[0]===me.id&&x[1]===id),requested:rq.some(x=>x[0]===me.id&&x[1]===id)}},
 async users(me,q){const f=L.get('follows',[]),rq=L.get('freqs',[]);return L.get('users',[]).filter(u=>u.id!==me.id&&(!q||u.username.includes(q))).map(u=>({...u,following:f.some(x=>x[0]===me.id&&x[1]===u.id),requested:rq.some(x=>x[0]===me.id&&x[1]===u.id)}))},
 async follow(me,u){let f=L.get('follows',[]);if(u.following)f=f.filter(x=>!(x[0]===me.id&&x[1]===u.id));else if(u.requested)L.set('freqs',L.get('freqs',[]).filter(x=>!(x[0]===me.id&&x[1]===u.id)));else if(u.is_private){const rq=L.get('freqs',[]);rq.push([me.id,u.id,now()]);L.set('freqs',rq);await this._n(u.id,me,'follow_req')}else{f.push([me.id,u.id]);await this._n(u.id,me,'follow')}L.set('follows',f)},
 async pages(me,q){const ps=L.get('pages',[]);return ps.filter(p=>!q||String(p.name||'').includes(q)).map(p=>({...p,following:L.get('pfollows',[]).some(x=>x[0]===p.id&&x[1]===me.id)}))},
 async page(me,id){const p=L.get('pages',[]).find(x=>x.id===id);if(!p)throw Error('الصفحة مش موجودة');const pf=L.get('pfollows',[]);return{...p,owner_name:(L.get('users',[]).find(u=>u.id===p.owner)||{}).username||me.username,followers:pf.filter(x=>x[0]===id).length,posts:L.get('pposts',[]).filter(x=>x.page_id===id).length,following:pf.some(x=>x[0]===id&&x[1]===me.id),isOwner:p.owner===me.id}},
 async createPage(me,name,category,bio,avatar){const nm=String(name||'').trim();if(nm.length<3)throw Error('اسم الصفحة لازم 3 حروف على الأقل');const ps=L.get('pages',[]);const p={id:Date.now(),owner:me.id,name:nm,category:category||'',bio:bio||'',avatar_url:avatar||null,cover_url:null,created_at:now()};ps.push(p);L.set('pages',ps);return p},
 async updatePage(id,patch){const ps=L.get('pages',[]);const p=ps.find(x=>x.id===id);if(p)Object.assign(p,patch);L.set('pages',ps)},
 async pageFollow(me,p){let pf=L.get('pfollows',[]);if(p.following)pf=pf.filter(x=>!(x[0]===p.id&&x[1]===me.id));else pf.push([p.id,me.id]);L.set('pfollows',pf)},
 async pagePosts(id){return L.get('pposts',[]).filter(x=>x.page_id===id).slice().reverse()},
 async addPagePost(me,pageId,body,image){const ps=L.get('pposts',[]);ps.push({id:Date.now(),page_id:pageId,author:me.id,body:body||'',image:image||null,username:me.username,avatar:me.avatar,at:now()});L.set('pposts',ps)},
 async delPagePost(id){L.set('pposts',L.get('pposts',[]).filter(x=>x.id!==id))},
 async delPage(id){L.set('pages',L.get('pages',[]).filter(x=>x.id!==id));L.set('pposts',L.get('pposts',[]).filter(x=>x.page_id!==id))},
 async groups(me,q){const gs=L.get('groups',[]);return gs.filter(g=>!q||String(g.name||'').includes(q)).map(g=>({...g,avatar:g.avatar_url,joined:L.get('gmembers',[]).some(x=>x[0]===g.id&&x[1]===me.id)}))},
 async group(me,id){const g=L.get('groups',[]).find(x=>x.id===id);if(!g)throw Error('المجموعة مش موجودة');const gm=L.get('gmembers',[]);return{...g,avatar:g.avatar_url,owner_name:(L.get('users',[]).find(u=>u.id===g.owner)||{}).username||me.username,members:gm.filter(x=>x[0]===id).length,joined:gm.some(x=>x[0]===id&&x[1]===me.id),isOwner:g.owner===me.id}},
 async createGroup(me,name,about,category,avatar){const nm=String(name||'').trim();if(nm.length<3)throw Error('اسم المجموعة لازم 3 حروف على الأقل');const gs=L.get('groups',[]);const g={id:Date.now(),owner:me.id,name:nm,about:about||'',category:category||'',avatar_url:avatar||null,created_at:now()};gs.push(g);L.set('groups',gs);const gm=L.get('gmembers',[]);gm.push([g.id,me.id]);L.set('gmembers',gm);return g},
 async updateGroup(id,patch){const gs=L.get('groups',[]);const g=gs.find(x=>x.id===id);if(g)Object.assign(g,patch);L.set('groups',gs)},
 async groupJoin(me,g){let gm=L.get('gmembers',[]);if(g.joined)gm=gm.filter(x=>!(x[0]===g.id&&x[1]===me.id));else gm.push([g.id,me.id]);L.set('gmembers',gm)},
 async groupPosts(id){const ps=L.get('gposts',[]).filter(x=>x.group_id===id).slice().reverse();const byId={};ps.forEach(p=>byId[p.id]=p);return ps.map(p=>({...p,pinned:!!p.pinned,reply:p.reply_to||null,replyBody:((byId[p.reply_to]||{}).body||'').slice(0,80),reacts:Object.entries(p.reacts||{}).map(([u,k])=>({u,k}))})).sort((a,b)=>(b.pinned?1:0)-(a.pinned?1:0))},
 async reactGroupPost(me,postId,kind){const ps=L.get('gposts',[]);const p=ps.find(x=>x.id===postId);if(!p)return;p.reacts=p.reacts||{};if(p.reacts[me.id]===kind)delete p.reacts[me.id];else p.reacts[me.id]=kind;L.set('gposts',ps)},
 async pinGroupPost(id,pinned){const ps=L.get('gposts',[]);const p=ps.find(x=>x.id===id);if(p){p.pinned=!!pinned;L.set('gposts',ps)}},
 async addGroupPost(me,gid,body,image){const ps=L.get('gposts',[]);ps.push({id:Date.now(),group_id:gid,author:me.id,body:body||'',image:image||null,username:me.username,avatar:me.avatar,at:now()});L.set('gposts',ps)},
 async delGroupPost(id){L.set('gposts',L.get('gposts',[]).filter(x=>x.id!==id))},
 async delGroup(id){L.set('groups',L.get('groups',[]).filter(x=>x.id!==id));L.set('gposts',L.get('gposts',[]).filter(x=>x.group_id!==id));L.set('gmembers',L.get('gmembers',[]).filter(x=>x[0]!==id))},
 async groupMembers(id){const gm=L.get('gmembers',[]).filter(x=>x[0]===id);return gm.map(x=>{const u=L.get('users',[]).find(z=>z.id===x[1])||{};return{id:x[1],role:x[2]||'member',username:u.username||'',avatar:u.avatar_url||null}})},
 async addGroupMember(gid,uid){const gm=L.get('gmembers',[]);if(!gm.some(x=>x[0]===gid&&x[1]===uid)){gm.push([gid,uid]);L.set('gmembers',gm)}},
 async removeGroupMember(gid,uid){L.set('gmembers',L.get('gmembers',[]).filter(x=>!(x[0]===gid&&x[1]===uid)))}, 
 async notifs(me){return L.get('notifs',[]).filter(n=>n.to===me.id).reverse()},
 async isAdmin(){return true},
 async reports(me){return L.get('reports',[]).map((r,i)=>({id:i+1,reporter:r.by,post_id:r.post,reported_user:r.user,reason:r.r,created_at:now()}))},
 async ban(){},async verify(){},
 async adminDelPost(me,id){L.set('posts',L.get('posts',[]).filter(p=>p.id!==id))},
 async adminDelReport(){},
 async expiredStories(){return[]},
 async cleanupStories(){return 0},
 async deleteAccount(me){L.set('session',null);const us=L.get('users',[]).filter(u=>u.id!==me.id);L.set('users',us)},
 async notifPrefs(me){return L.get('nprefs',{likes:true,comments:true,follows:true,mentions:true})},
 async saveNotifPrefs(me,d){L.set('nprefs',d)},
 async clearNotifs(me){L.set('notifs',L.get('notifs',[]).filter(n=>n.to!==me.id))},
 async seen(me){L.set('notifs',L.get('notifs',[]).map(n=>n.to===me.id?{...n,seen:true}:n))},
 async reportUser(me,id){const x=L.get('reports',[]);x.push({by:me.id,user:id,r:'مخالف'});L.set('reports',x)},
 async report(me,p,r){const x=L.get('reports',[]);x.push({by:me.id,post:p.id,r});L.set('reports',x)},
 async block(me,id){const b=L.get('blocks',[]);b.push([me.id,id]);L.set('blocks',b)},
 async saveProfile(me,d){const us=L.get('users',[]);if(us.some(x=>x.id!==me.id&&x.username===d.username))throw Error('اسم المستخدم مستخدم');const u=us.find(x=>x.id===me.id);Object.assign(u,{bio:d.bio,username:d.username,allow_comments:d.allow_comments});if(d.full_name!==undefined)u.full_name=d.full_name;if(d.avatar)u.avatar=d.avatar;if(d.cover)u.cover=d.cover;L.set('users',us);
  const ps=L.get('posts',[]);ps.forEach(p=>{if(p.user_id===me.id){p.username=u.username;p.avatar=u.avatar}});L.set('posts',ps)},
 async searchPosts(me,q){const bl=L.get('blocks',[]).filter(b=>b[0]===me.id).map(b=>b[1]);const k=String(q).toLowerCase();return L.get('posts',[]).filter(p=>!bl.includes(p.user_id)&&(p.body||'').toLowerCase().includes(k)).sort((a,b)=>b.at.localeCompare(a.at))},
 async requests(me){const rq=L.get('freqs',[]);return rq.filter(x=>x[1]===me.id).map(x=>{const u=L.get('users',[]).find(u=>u.id===x[0]);return{id:x[0],username:u.username,full_name:u.full_name||'',avatar:u.avatar,at:x[2]}})},
 async acceptReq(me,id){L.set('freqs',L.get('freqs',[]).filter(x=>!(x[0]===id&&x[1]===me.id)));const f=L.get('follows',[]);f.push([id,me.id]);L.set('follows',f);const u=L.get('users',[]).find(u=>u.id===me.id);await this._n(id,u,'follow_accept')},
 async declineReq(me,id){L.set('freqs',L.get('freqs',[]).filter(x=>!(x[0]===id&&x[1]===me.id)))},
 async friends(me){const f=L.get('follows',[]);return f.filter(x=>x[0]===me.id&&f.some(y=>y[0]===x[1]&&y[1]===me.id)).map(x=>{const u=L.get('users',[]).find(u=>u.id===x[1]);return{id:u.id,username:u.username,full_name:u.full_name||'',avatar:u.avatar,bio:u.bio,last_seen:u.last_seen}})},
 async blockedList(me){return L.get('blocks',[]).filter(x=>x[0]===me.id).map(x=>{const u=L.get('users',[]).find(u=>u.id===x[1]);return u?{id:x[1],username:u.username,avatar:u.avatar}:{id:x[1],username:x[1],avatar:null}})},
 async unblock(me,id){L.set('blocks',L.get('blocks',[]).filter(x=>!(x[0]===me.id&&x[1]===id)))},
 async saveSettings(me,d){const us=L.get('users',[]);Object.assign(us.find(x=>x.id===me.id),d);L.set('users',us)},
 async mentions(me,text){const ns=[...new Set((text.match(/@[\w\u0600-\u06FF]{3,20}/g)||[]).map(x=>x.slice(1)))];for(const u of L.get('users',[]).filter(u=>ns.includes(u.username)))await this._n(u.id,me,'mention')},
 async chatList(me){const ms=L.get('msgs',[]).filter(x=>x.sender===me.id||x.recipient===me.id).sort((a,b)=>b.at.localeCompare(a.at));const seen=new Map(),order=[];for(const x of ms){const p=x.sender===me.id?x.recipient:x.sender;if(!seen.has(p)){seen.set(p,x);order.push(p)}}
  const muted=new Set(L.get('mutes',[]).filter(x=>x[0]===me.id&&x[2]).map(x=>x[1]));
  return order.map(peer=>{const x=seen.get(peer),u=L.get('users',[]).find(u=>u.id===peer)||{username:peer};return{peer,username:u.username,avatar:u.avatar||null,last:x.deleted?'رسالة محذوفة':(x.audio?'🎤 رسالة صوتية':(x.image&&!x.body?'📷 صورة':x.body)),at:x.at,mine:x.sender===me.id,muted:muted.has(peer)}})},
 async setPin(msgId,val){const ms=L.get('msgs',[]);const m=ms.find(x=>x.id===msgId);if(m)m.pinned=!!val;L.set('msgs',ms)},
 async reactMsg(me,msgId,emoji){const ms=L.get('msgs',[]);const m=ms.find(x=>x.id===msgId);if(!m)return;m.reacts=m.reacts||{};if(m.reacts[me.id]===emoji)delete m.reacts[me.id];else m.reacts[me.id]=emoji;L.set('msgs',ms)},
 async chat(me,peer){return L.get('msgs',[]).filter(x=>(x.sender===me.id&&x.recipient===peer)||(x.sender===peer&&x.recipient===me.id)).sort((a,b)=>a.at.localeCompare(b.at)).map(x=>({id:x.id,sender:x.sender,mine:x.sender===me.id,body:x.deleted?'':x.body,image:x.deleted?null:x.image,audio:x.deleted?null:x.audio,adur:x.adur,deleted:x.deleted,read_at:x.read_at,at:x.at}))},
 async send(me,peer,body,image,replyTo){const ms=L.get('msgs',[]);const o=L.get('users',[]).find(u=>u.id===peer)||{};const mut=L.get('follows',[]);const mutual=mut.some(f=>f[0]===me.id&&f[1]===peer)&&mut.some(f=>f[0]===peer&&f[1]===me.id);if(o.msg_privacy==='friends'&&!mutual)throw Error('حسابه بيقبل رسايل من الأصدقاء بس');const id=Date.now();ms.push({id,sender:me.id,recipient:peer,body:body||'',image:image||null,read_at:null,deleted:false,at:now()});L.set('msgs',ms);return id},
 async sendVoice(me,peer,blob,dur){const url=await blobURL(blob);const ms=L.get('msgs',[]);const id=Date.now();ms.push({id,sender:me.id,recipient:peer,body:'',image:null,audio:url,adur:Math.round(dur||1),read_at:null,deleted:false,at:now()});L.set('msgs',ms);return id},
 async markRead(me,peer){L.set('msgs',L.get('msgs',[]).map(x=>x.sender===peer&&x.recipient===me.id&&!x.read_at?{...x,read_at:now()}:x))},
 async delMsg(m){L.set('msgs',L.get('msgs',[]).map(x=>x.id===m.id?{...x,deleted:true,body:'',image:null}:x))},
 async mute(me,peer,on){let mu=L.get('mutes',[]).filter(x=>!(x[0]===me.id&&x[1]===peer));mu.push([me.id,peer,on]);L.set('mutes',mu)},
 async muted(me,peer){return L.get('mutes',[]).some(x=>x[0]===me.id&&x[1]===peer&&x[2])},
 async unread(me){return L.get('msgs',[]).filter(x=>x.recipient===me.id&&!x.read_at&&!x.deleted).length},
 async searchMsgs(me,peer,q){return L.get('msgs',[]).filter(x=>((x.sender===me.id&&x.recipient===peer)||(x.sender===peer&&x.recipient===me.id))&&!x.deleted&&(x.body||'').includes(q)).map(x=>({id:x.id,body:x.body,at:x.at,mine:x.sender===me.id}))},
 async typingChannel(){return{data:0,ch:null}},typingSend(){}, async stories(me){const st=L.get('stories',[]).filter(x=>new Date(x.expires_at)>new Date());const seen=new Set(L.get('sviews',[]).filter(x=>x[0]===me.id).map(x=>x[1]));const by=new Map();for(const x of st.sort((a,b)=>b.at.localeCompare(a.at))){if(!by.has(x.user_id)){const u=L.get('users',[]).find(u=>u.id===x.user_id)||{username:x.user_id};by.set(x.user_id,{user_id:x.user_id,username:u.username,avatar:u.avatar||null,items:[],allSeen:true})}const g=by.get(x.user_id);g.items.push({id:x.id,image:x.image,caption:x.caption,at:x.at});if(!seen.has(x.id))g.allSeen=false}return [...by.values()]},
 async myStories(me){return L.get('stories',[]).filter(x=>x.user_id===me.id&&new Date(x.expires_at)>new Date()).sort((a,b)=>a.at.localeCompare(b.at))},
 async addStory(me,image,caption){const st=L.get('stories',[]);st.push({id:Date.now(),user_id:me.id,image,caption:caption||'',at:now(),expires_at:new Date(Date.now()+864e5).toISOString()});L.set('stories',st)},
 async viewStory(me,id){const v=L.get('sviews',[]);if(!v.some(x=>x[0]===me.id&&x[1]===id))v.push([me.id,id]);L.set('sviews',v)},
 async storyViews(){return[]},
 async uploadVideo(me,f){return blobURL(f)},
 async videos(me){const bl=L.get('blocks',[]).filter(b=>b[0]===me.id).map(b=>b[1]);return L.get('videos',[]).filter(v=>!bl.includes(v.user_id)).sort((a,b)=>b.at.localeCompare(a.at))},
 async addVideo(me,url,caption,dur,thumb){const vs=L.get('videos',[]);vs.push({id:Date.now(),user_id:me.id,username:me.username,avatar:me.avatar,video:url,thumb:thumb||null,caption:caption||'',duration:Math.round(dur||1),at:now(),likes:[],comments:[]});L.set('videos',vs)},
 async delVideo(v){L.set('videos',L.get('videos',[]).filter(x=>x.id!==v.id))},
 async likeVideo(me,v){const vs=L.get('videos',[]),q=vs.find(x=>x.id===v.id);const i=q.likes.indexOf(me.id);if(i>=0)q.likes.splice(i,1);else{q.likes.push(me.id);await this._n(q.user_id,me,'vlike')}L.set('videos',vs)},
 async commentVideo(me,v,t){const vs=L.get('videos',[]),q=vs.find(x=>x.id===v.id);q.comments.push({id:Date.now(),uid:me.id,u:me.username,t});L.set('videos',vs);await this._n(q.user_id,me,'vcomment')},
 async touch(){},online(me,cb){cb(new Set([me.id]))},
 onChange(fn){addEventListener('storage',fn)}
};
