(function(){
var $=function(s,r){return (r||document).querySelector(s)},$$=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};
var calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
var sl=$$('.slides img'),tb=$$('.tog button'),cur=0,tm;
function show(i){cur=i;sl.forEach(function(x,j){x.classList.toggle('on',j===i)});tb.forEach(function(x,j){x.setAttribute('aria-pressed',j===i)})}
tb.forEach(function(b,i){b.onclick=function(){clearInterval(tm);show(i)}});
if(!calm&&sl.length>1)tm=setInterval(function(){if(!document.hidden)show((cur+1)%sl.length)},4500);
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(!e.isIntersecting)return;io.unobserve(e.target);e.target.classList.add('in')})},{threshold:.12});
$$('.up,.cur,.sheet').forEach(function(e){io.observe(e)});
var rail=$('.rail'),bar=$('.bar i');
function rb(){if(!rail)return;bar.style.width=Math.min(1,rail.clientWidth/rail.scrollWidth)*100+'%';bar.style.transform='translateX('+rail.scrollLeft/rail.clientWidth*100+'%)'}
if(rail){rail.addEventListener('scroll',rb,{passive:true});rb();$$('[data-go]').forEach(function(b){b.onclick=function(){rail.scrollBy({left:b.dataset.go*(rail.firstElementChild.offsetWidth+18)*2,behavior:calm?'auto':'smooth'})}})}
var say=$('.say'),fig=$('.say figure'),st=$('.say p'),ws=[],tick=0;
if(say){(function split(n){Array.prototype.slice.call(n.childNodes).forEach(function(c){if(c.nodeType===3){var f=document.createDocumentFragment();c.data.split(/(\s+)/).forEach(function(w){if(/\S/.test(w)){var s=document.createElement('span');s.textContent=w;f.append(s)}else f.append(w)});c.replaceWith(f)}else split(c)})})(st);ws=$$('span',st)}
function sc(){tick=0;if(calm||!say)return;var r=say.getBoundingClientRect(),h=innerHeight,k=Math.min(1,Math.max(0,(h*.75-r.top)/(h*.75)));fig.style.setProperty('--k',k);var p=(-r.top/(r.height-h)+.12)/.8;ws.forEach(function(w,i){w.style.opacity=p*ws.length>i?1:.16});st.style.opacity=Math.min(1,k*2)}
addEventListener('scroll',function(){tick||(tick=requestAnimationFrame(sc))},{passive:true});addEventListener('resize',function(){sc();rb()});sc();
var m=$('.prod .ph img');$$('.thumbs button').forEach(function(b){b.onclick=function(){m.src=b.dataset.src;m.removeAttribute('width');m.removeAttribute('height');$$('.thumbs button').forEach(function(x){x.classList.toggle('on',x===b)})}});
var fb=$('.filters');if(fb){var f={t:'all',s:'all',b:'all'};
var run=function(){var n=0;$$('.grid .card').forEach(function(c){var ok=(f.t==='all'||c.dataset.type===f.t)&&(f.s==='all'||c.dataset.studio===f.s)&&(f.b==='all'||(f.b==='4'?+c.dataset.beds>=4:c.dataset.beds===f.b));c.hidden=!ok;if(ok)n++});
$('.fcount').textContent=n+(n===1?' plan':' plans');$('.none').hidden=n>0;$$('button',fb).forEach(function(x){var on=f[x.dataset.g]===x.dataset.v;x.classList.toggle('on',on);x.setAttribute('aria-pressed',on)})};
fb.onclick=function(e){var b=e.target.closest('button');if(b){f[b.dataset.g]=b.dataset.v;run()}};
var hash=function(){var h=location.hash.slice(1);if(h&&$$('button',fb).some(function(x){return x.dataset.g==='t'&&x.dataset.v===h}))f.t=h;run()};addEventListener('hashchange',hash);hash()}
var D=$('#find'),I=$('input',D),R=$('#res'),P=null;
function line(p){var a=document.createElement('a'),s=document.createElement('span');a.href=p[2];a.textContent=p[0];s.textContent=p[1]+(p[4]?', '+p[4]:'');a.append(s);return a}
function q(){if(!P)return;var n=function(t){return t.toLowerCase().replace(/[\u00d7-]/g,function(c){return c==='-'?' ':'x'}).replace(/(\d) x (\d)/g,'$1x$2')},w=n(I.value).split(/\s+/).filter(Boolean),r=P.filter(function(p){var t=n(p[0]+' '+p[1]+' '+p[3]);return w.every(function(x){return t.indexOf(x)>=0})});
R.replaceChildren.apply(R,r.map(line));if(!r.length){var e=document.createElement('p');e.textContent='No plan matches that. Try a size such as 12x16, or a type such as sauna.';R.append(e)}}
I.oninput=q;$$('[data-find]').forEach(function(b){b.onclick=function(){I.value='';D.showModal();I.focus();if(P)q();else fetch(D.dataset.list).then(function(r){return r.json()}).then(function(j){P=j;q()}).catch(function(){location.href='/plans/'})}});
$('[data-menu]').onclick=function(){$('#menu').showModal()};
$$('dialog').forEach(function(d){d.onclick=function(e){if(e.target===d||e.target.closest('[data-x],nav a'))d.close()}});
})();