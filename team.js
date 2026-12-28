// Shared birthday list (private Google Sheet) and phone alerts.
window.Team=(()=>{
const KEY='rw-team',url=window.TEAM_URL||'',on=!!url&&!window.claude?.use;
let me=null;try{me=JSON.parse(localStorage.getItem(KEY))}catch{}
const keep=x=>{me=x;try{x?localStorage.setItem(KEY,JSON.stringify(x)):localStorage.removeItem(KEY)}catch{}};
const WORDS={password:'That password is not right.',wait:'Too many tries. Please wait 15 minutes.',notready:'The team password is not set yet. In the Google Sheet, open Birthday app, then Start.',signin:'Please sign in again.'};
async function ask(q){
  let r;try{r=await(await fetch(url,{method:'POST',body:JSON.stringify(me?{token:me.token,...q}:q)})).json()}catch{throw{plain:'Could not reach the team list. Please check your internet and try again.'}}
  if(r.error){if(r.error==='signin')keep(null);throw{code:r.error,plain:WORDS[r.error]||'Something went wrong. Please try again.'}}
  return r;
}
async function login(password){keep(null);const r=await ask({do:'login',password});keep({token:r.token,key:r.key});return r}
const worker=on&&'serviceWorker'in navigator?navigator.serviceWorker.register('sw.js').then(()=>navigator.serviceWorker.ready).catch(()=>null):Promise.resolve(null);
const can='serviceWorker'in navigator&&'PushManager'in window&&'Notification'in window;
const apple=/iP(hone|ad|od)/.test(navigator.userAgent)||navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1;
const raw=s=>Uint8Array.from(atob(s.replace(/-/g,'+').replace(/_/g,'/')),c=>c.charCodeAt(0));
const flat=s=>{const j=s.toJSON();return{endpoint:j.endpoint,p256dh:j.keys.p256dh,auth:j.keys.auth}};
// Subscribes this phone and tells the Sheet. Also repairs an alert that the phone has dropped.
async function link(){
  const w=await worker;if(!w||!me)throw{plain:'Alerts could not start on this device.'};
  let s=await w.pushManager.getSubscription(),k=s?.options?.applicationServerKey;
  if(s&&k&&btoa(String.fromCharCode(...new Uint8Array(k)))!==btoa(String.fromCharCode(...raw(me.key)))){await s.unsubscribe();s=null}
  if(!s)s=await w.pushManager.subscribe({userVisibleOnly:true,applicationServerKey:raw(me.key)});
  if(me.sub!==s.endpoint){await ask({do:'sub',sub:flat(s)});keep({...me,sub:s.endpoint})}
}
async function alerts(){ // must be called from a tap
  const p=await Notification.requestPermission();
  if(p!=='granted')throw{plain:p==='default'?'The phone did not get your answer. Tap Turn on alerts again, then tap Allow.':
    apple?'Alerts are off. On your iPhone open Settings, Notifications, choose this app, and turn on Allow Notifications. Then come back and tap Turn on alerts.':
    'Alerts are switched off for this app. To fix it:\n1. Phone Settings, Apps, Chrome, Notifications: turn on.\n2. Open this page in Chrome. Tap the icon to the left of the web address, then Permissions, then Notifications: Allow.\n3. Come back here and tap Turn on alerts.'};
  try{await link()}catch(x){throw x.plain?x:{plain:'Alerts could not start. Please try again in Chrome.'}}
}
const test=async()=>{if(!(await ask({do:'test'})).ok){keep({...me,sub:null});await link();if(!(await ask({do:'test'})).ok)throw{plain:'The test alert could not be sent. Please try again.'}}};
async function logout(){try{await ask({do:'logout'})}catch{}try{await(await(await worker)?.pushManager.getSubscription())?.unsubscribe()}catch{}keep(null)}
let prompt=window.installAsk||null;const later=[];addEventListener('beforeinstallprompt',e=>{e.preventDefault();prompt=e;later.forEach(f=>f())});addEventListener('appinstalled',()=>{prompt=null;later.forEach(f=>f())});
return{on,login,logout,alerts,test,apple,can,list:()=>ask({do:'list'}),sent:ids=>ask({do:'sent',ids}),
  repair:()=>can&&Notification.permission==='granted'&&me?link().catch(()=>{}):null,
  get signedIn(){return!!me},get alertsOn(){return can&&Notification.permission==='granted'&&!!me?.sub},
  get canInstall(){return!!prompt},install:async()=>{const p=prompt;prompt=null;await p?.prompt();later.forEach(f=>f())},onInstall:f=>later.push(f)};
})();
