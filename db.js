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
 async signup(u,e,p){const{error}=await sb.auth.signUp({email:e,password:p,options:{data:{username:u},emailRedirectTo:location.origin+location.pathname}});if(error)throw Error(/already/i.test(error.message)?'الإيميل مستخدم':/database/i.test(error.message)?'اسم المستخدم مستخدم':error.message)},
 async login(e,p){const{error}=await sb.auth.signInWithPassword({email:e,password:p});if(error)throw error},
 async logout(){await sb.auth.signOut()},
 async setPw(p){const{error}=await sb.auth.updateUser({password:p});if(error)throw error},
 onRecovery(fn){sb.auth.onAuthStateChange(ev=>{if(ev=='PASSWORD_RECOVERY')fn()})},
 async reset(e){const{error}=await sb.auth.resetPasswordForEmail(e,{redirectTo:location.origin+location.pathname});if(error)throw error},
 async upload(me,f){const b=await shrink(f,900),n=me.id+'/'+Date.now()+'.jpg';const{error}=await sb.storage.from('media').upload(n,b,{contentType:'image/jpeg'});if(error)throw error;return sb.storage.from('media').getPublicUrl(n).data.publicUrl},
 async feed(me,uid){const{data:bl}=await sb.from('blocks').select('blocked').eq('blocker',me.id);const b=(bl||[]).map(x=>x.blocked);
  let q=sb.from('posts').select('*,profiles!posts_user_id_fkey(username,avatar_url),likes(user_id),comments(id,parent_id,body,user_id,profiles!comments_user_id_fkey(username))').order('created_at',{ascending:false}).limit(50);if(uid)q=q.eq('user_id',uid);
  const{data}=await q;return(data||[]).filter(p=>!b.includes(p.user_id)).map(p=>({id:p.id,user_id:p.user_id,username:p.profiles.username,avatar:p.profiles.avatar_url,body:p.body,image:p.image_url,edited:p.edited,at:p.created_at,likes:p.likes.map(l=>l.user_id),comments:p.comments.map(c=>({id:c.id,parent:c.parent_id,uid:c.user_id,u:c.profiles.username,t:c.body}))}))},
 async post(me,body,image){const{error}=await sb.from('posts').insert({user_id:me.id,body,image_url:image});if(error)throw error},
 async edit(p,body){await sb.from('posts').update({body,edited:true}).eq('id',p.id)},
 async del(p){await sb.from('posts').delete().eq('id',p.id)},
 async like(me,p){if(p.likes.includes(me.id))await sb.from('likes').delete().match({post_id:p.id,user_id:me.id});else{await sb.from('likes').upsert({post_id:p.id,user_id:me.id},{ignoreDuplicates:true});if(p.user_id!==me.id)await sb.from('notifications').insert({user_id:p.user_id,actor:me.id,kind:'like',post_id:p.id})}},
 async comment(me,p,t,parent){const{error}=await sb.from('comments').insert({post_id:p.id,user_id:me.id,body:t,parent_id:parent||null});if(error)throw Error('التعليقات مقفولة أو حصل خطأ');if(p.user_id!==me.id)await sb.from('notifications').insert({user_id:p.user_id,actor:me.id,kind:parent?'reply':'comment',post_id:p.id})},
 async delComment(c){await sb.from('comments').delete().eq('id',c.id)},
 async profile(me,id){const{data:u}=await sb.from('profiles').select('*').eq('id',id).single();const q=(t,c,v)=>sb.from(t).select('*',{count:'exact',head:true}).eq(c,v);
  const[a,b,c,f]=await Promise.all([q('follows','followee',id),q('follows','follower',id),q('posts','user_id',id),sb.from('follows').select('*',{count:'exact',head:true}).match({follower:me.id,followee:id})]);
  return{...u,avatar:u.avatar_url,cover:u.cover_url,followers:a.count,following:b.count,posts:c.count,iFollow:f.count>0}},
 async users(me,q){let r=sb.from('profiles').select('*').neq('id',me.id).limit(30);if(q)r=r.ilike('username','%'+q.replace(/[%_]/g,'')+'%');const{data}=await r;const{data:f}=await sb.from('follows').select('followee').eq('follower',me.id);const s=(f||[]).map(x=>x.followee);return(data||[]).map(u=>({...u,avatar:u.avatar_url,following:s.includes(u.id)}))},
 async follow(me,u){if(u.following)await sb.from('follows').delete().match({follower:me.id,followee:u.id});else{await sb.from('follows').upsert({follower:me.id,followee:u.id},{ignoreDuplicates:true});await sb.from('notifications').insert({user_id:u.id,actor:me.id,kind:'follow'})}},
 async notifs(me){const{data}=await sb.from('notifications').select('*,profiles!notifications_actor_fkey(username)').eq('user_id',me.id).order('created_at',{ascending:false}).limit(40);return(data||[]).map(n=>({kind:n.kind,u:n.profiles.username,seen:n.seen,at:n.created_at}))},
 async seen(me){await sb.from('notifications').update({seen:true}).eq('user_id',me.id).eq('seen',false)},
 async report(me,p,r){await sb.from('reports').insert({reporter:me.id,post_id:p.id,reason:r})},
 async block(me,id){await sb.from('blocks').upsert({blocker:me.id,blocked:id},{ignoreDuplicates:true})},
 async saveProfile(me,d){const o={bio:d.bio,username:d.username,allow_comments:d.allow_comments};if(d.avatar)o.avatar_url=d.avatar;if(d.cover)o.cover_url=d.cover;const{error}=await sb.from('profiles').update(o).eq('id',me.id);if(error)throw Error(error.code=='23505'?'اسم المستخدم مستخدم':'تعذر الحفظ')},
 onChange(fn){sb.channel('t2').on('postgres_changes',{event:'*',schema:'public'},fn).subscribe()}
}:{
 mode:'local',
 async me(){const id=L.get('session',null);const u=id&&L.get('users',[]).find(u=>u.id===id);return u||null},
 async signup(u,e,p){const us=L.get('users',[]);if(us.some(x=>x.username===u||x.email===e))throw Error('الاسم أو الإيميل مستخدم');const id='u'+Date.now()+Math.random().toString(36).slice(2,6);us.push({id,username:u,email:e,pw:p,bio:'',avatar:null,cover:null,allow_comments:true});L.set('users',us);L.set('session',id)},
 async login(e,p){const u=L.get('users',[]).find(x=>x.email===e&&x.pw===p);if(!u)throw Error('بيانات غلط');L.set('session',u.id)},
 async logout(){L.set('session',null)},
 async setPw(){},onRecovery(){},
 async reset(e){if(!L.get('users',[]).some(u=>u.email===e))throw Error('الإيميل غير موجود')},
 async upload(me,f){return blobURL(await shrink(f,700))},
 async feed(me,uid){const bl=L.get('blocks',[]).filter(b=>b[0]===me.id).map(b=>b[1]);return L.get('posts',[]).filter(p=>!bl.includes(p.user_id)&&(!uid||p.user_id===uid)).sort((a,b)=>b.at.localeCompare(a.at))},
 async post(me,body,image){const ps=L.get('posts',[]);ps.push({id:Date.now(),user_id:me.id,username:me.username,avatar:me.avatar,body,image,at:now(),likes:[],comments:[]});L.set('posts',ps)},
 async edit(p,body){const ps=L.get('posts',[]);const q=ps.find(x=>x.id===p.id);q.body=body;q.edited=true;L.set('posts',ps)},
 async del(p){L.set('posts',L.get('posts',[]).filter(x=>x.id!==p.id))},
 async _n(to,a,kind){if(to===a.id)return;const n=L.get('notifs',[]);n.push({to,kind,u:a.username,seen:false,at:now()});L.set('notifs',n)},
 async like(me,p){const ps=L.get('posts',[]),q=ps.find(x=>x.id===p.id);const i=q.likes.indexOf(me.id);if(i>=0)q.likes.splice(i,1);else{q.likes.push(me.id);await this._n(q.user_id,me,'like')}L.set('posts',ps)},
 async comment(me,p,t,parent){const ps=L.get('posts',[]),q=ps.find(x=>x.id===p.id);const o=L.get('users',[]).find(u=>u.id===q.user_id);if(o&&o.allow_comments===false)throw Error('التعليقات مقفولة');q.comments.push({id:Date.now(),parent:parent||null,uid:me.id,u:me.username,t});L.set('posts',ps);await this._n(q.user_id,me,parent?'reply':'comment')},
 async delComment(c){const ps=L.get('posts',[]);ps.forEach(p=>p.comments=p.comments.filter(x=>x.id!==c.id&&x.parent!==c.id));L.set('posts',ps)},
 async profile(me,id){const u=L.get('users',[]).find(x=>x.id===id),f=L.get('follows',[]);return{...u,followers:f.filter(x=>x[1]===id).length,following:f.filter(x=>x[0]===id).length,posts:L.get('posts',[]).filter(p=>p.user_id===id).length,iFollow:f.some(x=>x[0]===me.id&&x[1]===id)}},
 async users(me,q){const f=L.get('follows',[]);return L.get('users',[]).filter(u=>u.id!==me.id&&(!q||u.username.includes(q))).map(u=>({...u,following:f.some(x=>x[0]===me.id&&x[1]===u.id)}))},
 async follow(me,u){let f=L.get('follows',[]);if(u.following)f=f.filter(x=>!(x[0]===me.id&&x[1]===u.id));else{f.push([me.id,u.id]);await this._n(u.id,me,'follow')}L.set('follows',f)},
 async notifs(me){return L.get('notifs',[]).filter(n=>n.to===me.id).reverse()},
 async seen(me){L.set('notifs',L.get('notifs',[]).map(n=>n.to===me.id?{...n,seen:true}:n))},
 async report(me,p,r){const x=L.get('reports',[]);x.push({by:me.id,post:p.id,r});L.set('reports',x)},
 async block(me,id){const b=L.get('blocks',[]);b.push([me.id,id]);L.set('blocks',b)},
 async saveProfile(me,d){const us=L.get('users',[]);if(us.some(x=>x.id!==me.id&&x.username===d.username))throw Error('اسم المستخدم مستخدم');const u=us.find(x=>x.id===me.id);Object.assign(u,{bio:d.bio,username:d.username,allow_comments:d.allow_comments});if(d.avatar)u.avatar=d.avatar;if(d.cover)u.cover=d.cover;L.set('users',us);
  const ps=L.get('posts',[]);ps.forEach(p=>{if(p.user_id===me.id){p.username=u.username;p.avatar=u.avatar}});L.set('posts',ps)},
 onChange(fn){addEventListener('storage',fn)}
};
