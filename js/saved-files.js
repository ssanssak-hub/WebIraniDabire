/* معادل SavedFilesActivity.kt — «پیش‌نویس‌های من» */
function dlist(){var d=ls('drafts')||[],box=$('dlst');box.innerHTML='';if(!d.length){box.textContent='هنوز پیش‌نویسی ذخیره نشده.';return}
d.forEach(function(x,i){var r=document.createElement('div'),s=document.createElement('span');r.className='dr';s.textContent=(x.t.trim().slice(0,30)||'بدون متن')+'  —  '+new Date(x.ts).toLocaleDateString('fa-IR');
r.appendChild(s);r.appendChild(mk('باز کردن','',function(){setText(x.t);tab(0)}));
r.appendChild(mk('حذف','',function(){var a=ls('drafts')||[];a.splice(i,1);ls('drafts',a);dlist()}));box.appendChild(r)})}
$('ds').onclick=function(){if(!st.txt)return flash(this,'متنی نیست');var d=ls('drafts')||[];d.unshift({t:st.txt,ts:Date.now()});var ok=ls('drafts',d.slice(0,50))!==null;flash(this,ok?'ذخیره شد':'ذخیره نشد (حافظه پر است)');dlist()};

$('dbk').onclick=function(){var d=ls('drafts')||[];if(!d.length)return flash(this,'پیش‌نویسی نیست');
dl(new Blob([JSON.stringify(d)],{type:'application/json'}),'dabire-drafts.json')};
$('drs').onclick=function(){$('drf').click()};
$('drf').onchange=async function(){var f=this.files[0];this.value='';if(!f)return;var b=$('drs');
try{var n=JSON.parse(await f.text()).filter(function(x){return x&&typeof x.t==='string'&&typeof x.ts==='number'});
if(!n.length)throw 0;var seen={},all=(ls('drafts')||[]).concat(n).filter(function(x){var k=x.ts+x.t;return seen[k]?false:(seen[k]=1)}).sort(function(a,c){return c.ts-a.ts});
flash(b,ls('drafts',all.slice(0,50))===null?'ذخیره نشد':'بازیابی شد');dlist()}catch(e){flash(b,'فایل نامعتبر است')}};
