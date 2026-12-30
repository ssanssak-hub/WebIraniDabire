/* گزارش خطاهای سراسری — هر کرشی رخ بدهد، عیناً نمایش داده می‌شود */
function report(m){console.error(m);var l=document.getElementById('lab');if(l)l.textContent='خطا: '+m}
window.addEventListener('error',function(e){if(e.message)report(e.message)});
window.addEventListener('unhandledrejection',function(e){report((e.reason&&e.reason.message)||e.reason)});
/* معادل MainActivity.kt — اتصال همه‌ی بخش‌ها */
function hh(){var h=document.querySelector('.sh');if(h)document.documentElement.style.setProperty('--hh',h.offsetHeight+'px')}hh();window.addEventListener('resize',hh);
var t=$('t'),hist=[st.txt],hi=0,cf=0,dp=null;
function show(){if(t.value!==st.txt){t.value=st.txt;t.scrollTop=t.scrollHeight}var n=Array.from(st.txt).length;$('cnt').textContent=n.toLocaleString('fa-IR')+' نویسه';t.style.fontSize=st.size+'px';t.style.color=st.tc;t.style.background=st.bc;$('sz').value=st.size;$('szo').textContent=st.size;$('tc').value=st.tc;$('bc').value=st.bc}
function setText(v){st.txt=v;hist=hist.slice(0,hi+1);hist.push(v);hi++;if(hist.length>300){hist.shift();hi--}show();save()}
function undo(d){var n=hi+d;if(n<0||n>=hist.length)return;hi=n;st.txt=hist[n];show();save()}
/* درج و حذف در جای مکان‌نما */
function edit(s,a,b){setText(st.txt.slice(0,a)+s+st.txt.slice(b));t.setSelectionRange(a+s.length,a+s.length)}
function put(s){edit(s,t.selectionStart,t.selectionEnd)}
function back(){var a=t.selectionStart,b=t.selectionEnd;if(a===b){var p=Array.from(st.txt.slice(0,a)).pop();if(!p)return;a-=p.length}edit('',a,b)}
t.oninput=function(){setText(t.value)};
t.onkeydown=function(e){var k=e.key.toLowerCase();if((e.ctrlKey||e.metaKey)&&(k==='z'||k==='y')){e.preventDefault();undo(k==='y'||e.shiftKey?1:-1)}};
function addRecent(ch){var a=(st.recent||[]).filter(function(x){return x!==ch});a.unshift(ch);st.recent=a.slice(0,12);CustomKeyboardView.drawRecent()}
CustomKeyboardView.listener={onCharacter:function(ch,fromRecent){put(ch);if(!fromRecent&&ch.trim())addRecent(ch);try{navigator.vibrate&&navigator.vibrate(6)}catch(x){}},onEnter:function(){put('\n')},
onBackspace:back,
onScriptChanged:function(n){st.script=n;save()}};
async function useFont(file){try{var r=await FontManager.load(file);st.font=file;save();$('fnt').textContent=FontManager.displayName(file);CustomKeyboardView.setScripts(r.scripts,st.script)}
catch(e){$('lab').textContent='خواندن فونت ناموفق بود: '+((e&&e.message)||e)}}
function tab(i){[0,1,2].forEach(function(j){$('s'+j).hidden=j!=i;$('tb'+j).classList.toggle('on',j==i)});if(i==1)edraw();if(i==2)dlist()}
[0,1,2].forEach(function(j){$('tb'+j).onclick=function(){tab(j)}});
 $('un').onclick=function(){undo(-1)};$('re').onclick=function(){undo(1)};
 $('clr').onclick=function(){var b=this;if(!cf){cf=1;b.textContent='مطمئنی؟ دوباره بزن';setTimeout(function(){cf=0;b.textContent='پاک کردن'},3000)}else{cf=0;b.textContent='پاک کردن';setText('')}};
 $('sz').oninput=function(e){st.size=Math.round(e.target.value);show();save()};
 $('tc').oninput=function(e){st.tc=e.target.value;show();save()};
 $('bc').oninput=function(e){st.bc=e.target.value;show();save()};
 $('bf').onclick=function(){FontManager.showPicker(useFont)};$('bt').onclick=function(){ThemeManager.showPicker()};
 $('dlgx').onclick=function(){$('dlg').close()};
/* کیبورد فیزیکی: Backspace، Enter، Space و Ctrl+Z / Ctrl+Y — فقط وقتی تب «نوشتن» باز است */
document.addEventListener('keydown',function(e){if($('s0').hidden||$('dlg').open)return;var tg=e.target;if(tg&&tg.closest&&tg.closest('input,textarea,select'))return;
var k=e.key;if(e.ctrlKey||e.metaKey){var l=k.toLowerCase();if(l==='z'){e.preventDefault();undo(e.shiftKey?1:-1)}else if(l==='y'){e.preventDefault();undo(1)}return}
if(e.altKey)return;var onBtn=tg&&tg.closest&&tg.closest('button');
if(k==='Backspace'){e.preventDefault();CustomKeyboardView.listener.onBackspace()}
else if(!onBtn&&k==='Enter'){e.preventDefault();put('\n')}
else if(!onBtn&&k===' '){e.preventDefault();put(' ')}});
window.addEventListener('beforeinstallprompt',function(e){e.preventDefault();dp=e;$('inst').hidden=false});
 $('inst').onclick=function(){if(dp){dp.prompt();dp=null;this.hidden=true}};
window.addEventListener('appinstalled',function(){$('inst').hidden=true});
if('serviceWorker' in navigator&&/^https?:$/.test(location.protocol))navigator.serviceWorker.register('sw.js').catch(function(){});
try{var qs=new URLSearchParams(location.search).get('script');if(qs){st.script=qs;save()}}catch(x){}
(async function(){try{show();t.setSelectionRange(st.txt.length,st.txt.length);ThemeManager.apply();tab(0);
try{var h=new URLSearchParams((window.SHARED||'').slice(1)),sx=h.get('t');if(sx){if(h.get('s'))st.script=h.get('s');setText(sx.slice(0,4000));t.setSelectionRange(st.txt.length,st.txt.length)}}catch(x){}
await FontManager.listAvailableFonts();var f=FontManager.getSelected();
if(f)await useFont(f);else $('lab').textContent='هیچ فونتی در پوشه‌ی fonts پیدا نشد'}
catch(e){var m='خطای راه‌اندازی: '+((e&&e.message)||e);try{$('lab').textContent=m}catch(x){}alert(m)}})();
