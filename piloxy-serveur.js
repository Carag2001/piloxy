// Piloxy : branche les demandes sur Supabase. À placer à côté de index.html.
(()=>{
const el=document.getElementById('piloxy-main');if(!el)return;
const P=[
[String.raw`let DB={users:[],requests:[]`,String.raw`const SB_URL='https://hzqssvbtbcyohsdslanj.supabase.co',SB_KEY='sb_publishable_fcHPp1J657HMo2jdb-ghcA_sA_EBfq-';
let SBS=null,RQS='idle';try{SBS=JSON.parse(sessionStorage.pxsb)}catch{}
const sbOn=()=>SB_URL.startsWith('https://')&&SB_KEY.length>20,
sbReq=async(path,o={},tok)=>{const r=await fetch(SB_URL+path,{...o,headers:{apikey:SB_KEY,'Content-Type':'application/json',...(tok?{Authorization:'Bearer '+tok}:{}),...(o.headers||{})}});if(!r.ok){const e=new Error(r.status);e.status=r.status;throw e}const t=await r.text();return t?JSON.parse(t):null},
sbSet=s=>{SBS=s;try{s?sessionStorage.pxsb=JSON.stringify(s):sessionStorage.removeItem('pxsb')}catch{}},
sbTk=d=>sbSet({a:d.access_token,r:d.refresh_token,e:Date.now()+d.expires_in*1000-6e4}),
sbLogin=async(email,pw)=>{try{sbTk(await sbReq('/auth/v1/token?grant_type=password',{method:'POST',body:JSON.stringify({email,password:pw})}));return true}catch{sbSet(null);return false}},
sbTok=async()=>{if(!SBS)throw new Error('off');if(Date.now()>SBS.e)sbTk(await sbReq('/auth/v1/token?grant_type=refresh_token',{method:'POST',body:JSON.stringify({refresh_token:SBS.r})}));return SBS.a},
sbAuth=async(path,o)=>sbReq(path,o,await sbTok()),
rowReq=x=>({id:x.id,type:x.type,d:x.d||{},st:x.st,t:x.t,to:x.assignee,notes:x.notes||[]}),
loadReqs=async()=>{DB.requests=(await sbAuth('/rest/v1/requests?select=*&order=t.desc&limit=1000')).map(rowReq)},
pushReq=r=>sbAuth('/rest/v1/requests?id=eq.'+r.id,{method:'PATCH',body:JSON.stringify({st:r.st,assignee:r.to||null,notes:r.notes||[]})}).catch(()=>alert('Modification non enregistrée sur le serveur.'));
let DB={users:[],requests:[]`],
[String.raw`DB.users.forEach(u=>{if(u.role==='super_admin')`,String.raw`DB.requests=[];DB.users.forEach(u=>{if(u.role==='super_admin')`],
[String.raw`const save=()=>{try{localStorage.setItem(K,JSON.stringify(DB))}catch{saveOK=false}}`,String.raw`const save=()=>{try{localStorage.setItem(K,JSON.stringify({...DB,requests:[]}))}catch{saveOK=false}}`],
[String.raw`setSes=o=>{SES=o;`,String.raw`setSes=o=>{SES=o;if(!o){sbSet(null);DB.requests=[];RQS='idle'}`],
[String.raw`addReq=(type,v)=>{DB.requests.unshift({id:uid(),type,d:clean(v),st:'new',t:new Date().toISOString()});save()}`,String.raw`addReq=(type,v)=>sbReq('/rest/v1/requests',{method:'POST',headers:{Prefer:'return=minimal'},body:JSON.stringify({id:uid(),type,d:clean(v)})})`],
[String.raw`form('',JOIN_F,v=>{`,String.raw`form('',JOIN_F,async v=>{`],
[String.raw`addReq('join',v);return'Merci`,String.raw`await addReq('join',v);return'Merci`],
[String.raw`form('',CONTACT_F,v=>{`,String.raw`form('',CONTACT_F,async v=>{`],
[String.raw`addReq(t,v);return'Merci`,String.raw`await addReq(t,v);return'Merci`],
[String.raw`'Erreur technique : '+x.message+'. Ouvrez le site en HTTPS.'`,String.raw`'Envoi impossible pour le moment. Réessayez dans quelques minutes.'`],
[String.raw`DB.lock={n:0,until:0};start(u)}`,String.raw`DB.lock={n:0,until:0};if(sbOn()&&['founder','admin'].includes(u.role))await sbLogin(u.email,v.pw);RQS='idle';start(u)}`],
[String.raw`if(a&&!adm()){location.hash='#/compte';return}`,String.raw`if(a&&!adm()){location.hash='#/compte';return}if(a&&SBS&&RQS==='idle'){RQS='load';loadReqs().then(()=>RQS='ok').catch(()=>RQS='err').finally(route)}`],
[String.raw`return[hd('Administration',RL[me().role]+' · '+me().name),sec('',`,String.raw`return[hd('Administration',RL[me().role]+' · '+me().name),(!SBS||RQS==='err')?h('div',{className:'wrap'},h('div',{className:'card al',style:'margin-top:1rem'},'Serveur non connecté : les demandes reçues ne s\'affichent pas. Déconnectez-vous puis reconnectez-vous avec le même e-mail et le même mot de passe que votre compte Supabase.')):'',sec('',`],
[String.raw`log('statut demande',RN(r)+' → '+st.value);save();re()`,String.raw`log('statut demande',RN(r)+' → '+st.value);save();pushReq(r);re()`],
[String.raw`:'personne'));save();re()}`,String.raw`:'personne'));save();pushReq(r);re()}`],
[String.raw`log('note ajoutée',RN(r));save();openReq(r,re)`,String.raw`log('note ajoutée',RN(r));save();pushReq(r);openReq(r,re)`],
[String.raw`log('statut en masse',RQ.sel.size+' → '+bs.value);save();draw()`,String.raw`log('statut en masse',RQ.sel.size+' → '+bs.value);save();sbAuth('/rest/v1/requests?id=in.('+[...RQ.sel].join(',')+')',{method:'PATCH',body:JSON.stringify({st:bs.value})}).catch(()=>alert('Non enregistré sur le serveur.'));draw()`],
[String.raw`DB.requests=DB.requests.filter(r=>!RQ.sel.has(r.id));log('demandes supprimées'`,String.raw`sbAuth('/rest/v1/requests?id=in.('+[...RQ.sel].join(',')+')',{method:'DELETE'}).catch(()=>alert('Suppression non enregistrée sur le serveur.'));DB.requests=DB.requests.filter(r=>!RQ.sel.has(r.id));log('demandes supprimées'`],
[String.raw`initImg();addEventListener('hashchange',route);route();`,String.raw`setInterval(async()=>{if(location.hash!=='#/admin'||!SBS||document.querySelector('dialog[open]')||document.activeElement?.matches('input,textarea,select'))return;try{await loadReqs();const y=scrollY;route();scrollTo(0,y)}catch{}},6e4);initImg();addEventListener('hashchange',route);route();`]
];
const src=el.textContent;let t=src,ok=true;
for(const[a,b]of P){if(t.split(a).length-1!==1){ok=false;console.error('Piloxy : motif introuvable ou en double, correctif non appliqué :',a.slice(0,70));break}t=t.split(a).join(b)}
const s=document.createElement('script');s.textContent=ok?t:src;document.body.append(s);
})();
