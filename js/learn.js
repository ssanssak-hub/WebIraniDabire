(function(){
Object.keys(TRANSLIT).forEach(function(n){$('sc').add(new Option(n,n))});
function conv(){$('out').textContent=translit($('fa').value,$('sc').value)}
var ans,score=ls('quiz')||{};
function next(){var m=TRANSLIT[$('sc').value],by={};
 Object.keys(m).forEach(function(k){(by[m[k]]=by[m[k]]||[]).push(k)});
 var all=Object.keys(by),g=all.filter(function(x){return x!==ans}).sort(function(){return Math.random()-.5}),right=g[0];ans=right;
 $('q').textContent=right;$('opts').innerHTML='';
 g.slice(0,4).sort(function(){return Math.random()-.5}).forEach(function(c){$('opts').appendChild(mk(by[c].slice(0,3).join(' / '),'btn dark',function(){pick(c===right,by[right].join(' / '))}))});stat('')}
function stat(t){var s=score[$('sc').value]||[0,0];$('res').textContent=t+' امتیاز: '+s[0]+' از '+s[1]}
function pick(ok,label){var n=$('sc').value,s=score[n]||[0,0];score[n]=[s[0]+(ok?1:0),s[1]+1];ls('quiz',score);
 $('opts').querySelectorAll('button').forEach(function(b){b.disabled=true});stat(ok?'درست!':'پاسخ: '+label+' —');setTimeout(next,1200)}
var timer;
$('sc').onchange=function(){conv();next()};$('fa').oninput=conv;
$('cp').onclick=function(){var b=this;if(!$('out').textContent)return flash(b,'متنی نیست');navigator.clipboard.writeText($('out').textContent).then(function(){flash(b,'کپی شد')},function(){flash(b,'کپی نشد')})};
$('kb').onclick=function(){var t=$('out').textContent;if(!t)return flash(this,'متنی نیست');location.href='keyboard.html#t='+encodeURIComponent(t)};
next()})();
