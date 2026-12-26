(function(){
/* ---------- your folders and files: edit freely ----------
   Folder = has "kids". File = has "href" (use '#' until you have the link) and t: page | pdf | txt */
var TREE=[
{name:'Home.html',href:'index.html',t:'page'},
{name:'Papers',href:'papers.html',kids:[{name:'Paper title 1.pdf',href:'#',t:'pdf'},{name:'Paper title 2.pdf',href:'#',t:'pdf'}]},
{name:'Projects',href:'projects.html',kids:[{name:'Project title 1.html',href:'#',t:'page'},{name:'Project title 2.html',href:'#',t:'page'}]},
{name:'Lectures',href:'funmath.html',kids:[{name:'Maths Olympiad lectures.html',href:'olympiad.html',t:'page'},{name:'Favourite puzzle 1.pdf',href:'#',t:'pdf'},{name:'Favourite puzzle 2.pdf',href:'#',t:'pdf'}]},
{name:'Notes',href:'daily-life.html',kids:[{name:'Short post 1.txt',href:'#',t:'txt'},{name:'Short post 2.txt',href:'#',t:'txt'}]}
];
var TITLE='Nischay';

var btn=document.getElementById('menu'),win=document.getElementById('explorer');if(!btn||!win)return;
var here=(location.pathname.split('/').pop()||'index.html').toLowerCase();
var IC={
folder:'<svg viewBox="0 0 16 16" width="18" height="18"><path d="M1.5 3h4.3l1.4 1.6h7.3V13h-13z" fill="#bdbdbd"/><path d="M1.5 6h13v7h-13z" fill="#fff"/></svg>',
open:'<svg viewBox="0 0 16 16" width="18" height="18"><path d="M1.5 3h4.3l1.4 1.6h6.3V7H4L1.5 13z" fill="#bdbdbd"/><path d="M4 7h11.5L13 13H1.5z" fill="#fff"/></svg>',
page:'<svg viewBox="0 0 16 16" width="18" height="18"><path d="M3.5 1.5h6l3 3v10h-9z" fill="#fff"/><path d="M9.5 1.5v3h3z" fill="#9a9a9a"/><path d="M5.2 8h5.6M5.2 10h5.6M5.2 12h3.4" stroke="#555" stroke-width="1"/></svg>',
pdf:'<svg viewBox="0 0 16 16" width="18" height="18"><path d="M3.5 1.5h6l3 3v10h-9z" fill="#fff"/><path d="M9.5 1.5v3h3z" fill="#9a9a9a"/><rect x="3.5" y="9" width="9" height="4" fill="#555"/></svg>',
txt:'<svg viewBox="0 0 16 16" width="18" height="18"><path d="M3.5 1.5h6l3 3v10h-9z" fill="#fff"/><path d="M9.5 1.5v3h3z" fill="#9a9a9a"/><path d="M5.2 7h5.6M5.2 9h5.6M5.2 11h5.6M5.2 13h3" stroke="#777" stroke-width="1"/></svg>'};
var CH='<svg width="10" height="10" viewBox="0 0 10 10"><path d="M3 1.5L6.8 5 3 8.5" fill="none" stroke="currentColor" stroke-width="1.5"/></svg>';
function icon(n,open){return n.kids?(open?IC.open:IC.folder):(IC[n.t]||IC.page)}
function mk(tag,cls,html){var e=document.createElement(tag);if(cls)e.className=cls;if(html)e.innerHTML=html;return e}
function holds(n){return(n.kids||[]).some(function(k){return(k.href||'').toLowerCase()===here||holds(k)})}

win.setAttribute('aria-label','Navigation');
win.innerHTML='<div class="xh"><span class="xic">'+IC.folder+'</span><span class="xtitle"></span></div><div class="xn" role="tree" aria-label="Pages and folders"></div><div class="xf"></div>';
var tree=win.querySelector('.xn'),foot=win.querySelector('.xf'),shade=mk('div','xshade');
win.querySelector('.xtitle').textContent=TITLE;document.body.appendChild(shade);

var flashT=0;
function say(t){foot.textContent=t;clearTimeout(flashT);flashT=setTimeout(function(){foot.textContent=''},2600)}
function openItem(n){if(n.href&&n.href!=='#'){location.href=n.href;return}say('Placeholder \u2013 set this file\u2019s link in explorer.js')}
function rows(){return[].filter.call(tree.querySelectorAll('.xr'),function(r){return!r.closest('.xg:not(.o) > .xk')})}

function build(list,parent,d){list.forEach(function(n){
var g=mk('div','xg'),has=!!(n.kids&&n.kids.length),r=mk('div','xr'+((n.href||'').toLowerCase()===here?' sel':''));
r.setAttribute('role','treeitem');r.tabIndex=0;r.style.paddingLeft=(8+d*20)+'px';if(n.kids)r.setAttribute('aria-expanded','false');
var ch=mk('span','xch'+(has?'':' z'),has?CH:''),ic=mk('span','xic',icon(n,false)),lb=mk('span','xlb');lb.textContent=n.name;
r.appendChild(ch);r.appendChild(ic);r.appendChild(lb);g.appendChild(r);
if(has){var k=mk('div','xk'),inner=mk('div');k.appendChild(inner);g.appendChild(k);build(n.kids,inner,d+1)}
parent.appendChild(g);
function set(o){g.classList.toggle('o',o);r.setAttribute('aria-expanded',o?'true':'false');ic.innerHTML=icon(n,o)}
function toggle(){set(!g.classList.contains('o'))}
if(has)ch.onclick=function(e){e.stopPropagation();toggle()};
r.onclick=function(){if(n.kids){if(n.href&&n.href!=='#'){location.href=n.href}else{toggle()}}else openItem(n)};
r.onkeydown=function(e){var k=e.key,rs=rows(),i=rs.indexOf(r);
if(k==='Enter'||k===' '){e.preventDefault();r.onclick()}
else if(k==='ArrowRight'&&has&&!g.classList.contains('o')){e.preventDefault();set(true)}
else if(k==='ArrowLeft'&&has&&g.classList.contains('o')){e.preventDefault();set(false)}
else if(k==='ArrowDown'&&rs[i+1]){e.preventDefault();rs[i+1].focus()}
else if(k==='ArrowUp'&&rs[i-1]){e.preventDefault();rs[i-1].focus()}};
if(has&&holds(n))set(true)})}
build(TREE,tree,0);

function setOpen(o){win.classList.toggle('open',o);shade.classList.toggle('open',o);
btn.setAttribute('aria-expanded',o?'true':'false');btn.setAttribute('aria-label',o?'Close navigation':'Open navigation');win.setAttribute('aria-hidden',o?'false':'true');
if(o)setTimeout(function(){var s=tree.querySelector('.xr.sel')||tree.querySelector('.xr');if(s)s.focus()},320)}
btn.onclick=function(){setOpen(!win.classList.contains('open'))};
shade.onclick=function(){setOpen(false)};
document.addEventListener('keydown',function(e){if(e.key==='Escape'&&win.classList.contains('open')){setOpen(false);btn.focus()}});
})();
