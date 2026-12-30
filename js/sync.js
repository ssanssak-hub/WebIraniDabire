/* همگام‌سازی پیش‌نویس‌ها در users/{uid}/web/drafts — ادغام دو طرف؛ حذف‌ها منتقل نمی‌شوند */
const firebaseConfig = {
  apiKey: "AIzaSyAQ5mQIYPds-lsqr6jL_k5IvxZZCQ5tzFE",
  authDomain: "dabireiranidictionary.firebaseapp.com",
  projectId: "dabireiranidictionary",
  storageBucket: "dabireiranidictionary.firebasestorage.app",
  messagingSenderId: "9997034788",
  appId: "1:9997034788:web:11c55a93be4bc8cb493fb1"
};
const b=$('dsync');
b.onclick=async function(){
 b.disabled=true;const say=m=>{b.textContent=m;setTimeout(()=>{b.textContent='همگام‌سازی با حساب کاربری';b.disabled=false},2500)};
 try{
  const base='https://www.gstatic.com/firebasejs/10.12.0/firebase-';
  const [A,Au,C,F]=await Promise.all(['app','auth','app-check','firestore'].map(n=>import(base+n+'.js')));
  const app=A.getApps().length?A.getApp():A.initializeApp(firebaseConfig);
  try{C.initializeAppCheck(app,{provider:new C.ReCaptchaEnterpriseProvider('6Lfd8FMuAAAAAB450hxSMFUNyeV-jxxT4GOjx8mh'),isTokenAutoRefreshEnabled:true})}catch(e){console.warn(e)}
  const auth=Au.getAuth(app);await auth.authStateReady();
  if(!auth.currentUser)return say('اول وارد حساب شو');
  const ref=F.doc(F.getFirestore(app),'users',auth.currentUser.uid,'web','drafts');
  const snap=await F.getDocFromServer(ref),seen=new Set();
  const all=(ls('drafts')||[]).concat((snap.exists()&&snap.data().items)||[])
   .filter(x=>x&&typeof x.t==='string'&&typeof x.ts==='number'&&!seen.has(x.ts+x.t)&&seen.add(x.ts+x.t))
   .sort((a,c)=>c.ts-a.ts).slice(0,50);
  await F.setDoc(ref,{items:all});
  if(ls('drafts',all)===null)return say('حافظهٔ دستگاه پر است');
  dlist();say('همگام شد');
 }catch(e){console.warn(e);say(e&&e.code==='permission-denied'?'دسترسی Firestore بسته است':'همگام‌سازی ناموفق')}
};
