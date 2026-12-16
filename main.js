/* Content data, DOM building, navigation, form. */
(function(){
var ICON={
 chip:'<rect x="7" y="7" width="10" height="10" rx="2"/><path d="M9 3v4M15 3v4M9 17v4M15 17v4M3 9h4M3 15h4M17 9h4M17 15h4"/>',
 globe:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"/>',
 code:'<path d="M8 8l-5 4 5 4M16 8l5 4-5 4M14 5l-4 14"/>',
 spark:'<path d="M12 3l2 6 6 2-6 2-2 6-2-6-6-2 6-2z"/>',
 brand:'<path d="M12 3l8 4v6c0 4-3 7-8 8-5-1-8-4-8-8V7z"/>',
 book:'<path d="M4 5a2 2 0 012-2h13v16H6a2 2 0 00-2 2zM4 19a2 2 0 012-2h13"/>',
 db:'<ellipse cx="12" cy="6" rx="8" ry="3"/><path d="M4 6v12c0 2 4 3 8 3s8-1 8-3V6M4 12c0 2 4 3 8 3s8-1 8-3"/>',
 git:'<circle cx="6" cy="6" r="2"/><circle cx="6" cy="18" r="2"/><circle cx="18" cy="9" r="2"/><path d="M6 8v8M18 11c0 4-6 3-12 5"/>',
 video:'<rect x="3" y="6" width="13" height="12" rx="2"/><path d="M16 10l5-3v10l-5-3"/>',
 link:'<path d="M10 14a4 4 0 005.6 0l3-3a4 4 0 00-5.6-5.6l-1 1M14 10a4 4 0 00-5.6 0l-3 3a4 4 0 005.6 5.6l1-1"/>'
};
function svg(n,cls){return '<svg class="'+(cls||'ic')+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+ICON[n]+'</svg>'}
var skills=[
 ['Programming','code',['C++','Programming Fundamentals','Data Structures']],
 ['Web Development','globe',['HTML','CSS','JavaScript','Responsive Web Design']],
 ['Database','db',['MySQL','Database Fundamentals']],
 ['Artificial Intelligence','chip',['AI','AI Tools','AI Content Creation','AI-Powered Digital Solutions']],
 ['Creative Technology','video',['AI Video Creation','Digital Content Creation','Creative Project Development']]];
var services=[
 ['AI Content Creation','spark','AI-assisted videos, visuals and written content.'],
 ['Website Development','globe','Responsive websites built with HTML, CSS and JavaScript.'],
 ['Software Development','code','Software projects built from programming fundamentals.'],
 ['AI-Powered Solutions','chip','Practical digital solutions that use AI tools.'],
 ['Creative Digital Branding','brand','Brand identity and presence for digital projects.'],
 ['Educational AI Projects','book','Projects that make AI and technology easier to learn.']];
var G='https://';
var projects=[
 ['Project 01',G+'helpful-treacle-5c2716.netlify.app'],
 ['Project 02',G+'vermillion-sunflower-61e93c.netlify.app'],
 ['Hazara Election Intelligence',G+'hazaraelecintelligence.netlify.app'],
 ['GCRN',G+'gcrn.netlify.app/'],
 ['Project 05',G+'willowy-frangollo-fc2af5.netlify.app'],
 ['Hospital Management System',G+'adeebaaistudio.github.io/HOSPITAL-MANAGEMENT-SYSTEM/'],
 ['AI Study Assistant',G+'adeeba-ai-studio.github.io/ai-study-assistant/'],
 ['Random Decision Making',G+'adeebaaistudio.github.io/RANDOM-DECISION-MAKING/'],
 ['Project 09',G+'strong-puffpuff-1a4323.netlify.app'],
 ['Project 10',G+'astounding-syrniki-abcb0a.netlify.app'],
 ['Project 11',G+'crisesglobal.netlify.app'],
 ['Project 12',G+'celebrated-sorbet-fba852.netlify.app']];
var journey=['Started Learning Technology','Started Programming','Explored Artificial Intelligence','Started Website Development','Built Practical Digital Projects','Created Adeeba AI Studio','Started AI Content Creation','Continuing to Learn and Build'];
var stack=[['C++','code'],['HTML5','globe'],['CSS3','brand'],['JavaScript','spark'],['MySQL','db'],['GitHub','git'],['Visual Studio Code','code'],['AI Tools','chip']];

function $(id){return document.getElementById(id)}
$('skillGrid').innerHTML=skills.map(function(s){return '<article class="card fade">'+svg(s[1])+'<h3>'+s[0]+'</h3>'+s[2].map(function(k){return '<div class="skill"><span>'+k+'</span><i></i></div>'}).join('')+'</article>'}).join('');
$('svcGrid').innerHTML=services.map(function(s){return '<article class="card fade">'+svg(s[1])+'<h3>'+s[0]+'</h3><p>'+s[2]+'</p></article>'}).join('');
$('projGrid').innerHTML=projects.map(function(p){
  var host=p[1].replace(/^https:\/\//,'').replace(/\/$/,'');
  var named=p[0].indexOf('Project ')!==0;
  var desc=named?'Live web project by Adeeba AI Studio.':'Live web project hosted at '+host.split('/')[0]+'.';
  return '<article class="card fade">'+svg('link')+'<h3>'+p[0]+'</h3><p>'+desc+'</p><a class="btn pri" href="'+p[1]+'" target="_blank" rel="noopener noreferrer" aria-label="Live demo of '+p[0]+' (opens in a new tab)">Live Demo</a></article>'}).join('');
$('timeline').innerHTML=journey.map(function(j,i){return '<li class="fade"><b>0'+(i+1)+'</b>'+j+'</li>'}).join('');
$('stackList').innerHTML=stack.map(function(s){return '<li class="fade">'+svg(s[1],'')+s[0]+'</li>'}).join('');
$('yr').textContent=new Date().getFullYear();

/* nav */
var nav=$('nav'),b=$('burger'),m=$('menu');
function toggle(o){m.classList.toggle('open',o);b.setAttribute('aria-expanded',o)}
b.onclick=function(){toggle(!m.classList.contains('open'))};
m.addEventListener('click',function(e){if(e.target.tagName==='A')toggle(false)});
addEventListener('scroll',function(){nav.classList.toggle('solid',scrollY>40)},{passive:true});
var links=[].slice.call(m.querySelectorAll('a'));
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting)links.forEach(function(a){a.classList.toggle('on',a.getAttribute('href')==='#'+e.target.id)})})},{rootMargin:'-45% 0px -50% 0px'});
['home','about','skills','services','projects','journey','contact'].forEach(function(i){io.observe($(i))});

/* LinkedIn placeholder: stays inert until a real URL is added in index.html */
var li=$('linkedin');
li.addEventListener('click',function(e){if(li.dataset.placeholder){e.preventDefault();alert('LinkedIn URL not added yet. Open index.html and replace the LinkedIn link.')}});

/* form: validate, then open WhatsApp with the message */
var f=$('form');
function check(el){var v=el.value.trim(),msg='';
  if(!v)msg='This field is required.';
  else if(el.type==='email'&&!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v))msg='Enter a valid email address.';
  else if(el.minLength>0&&v.length<el.minLength)msg='Enter at least '+el.minLength+' characters.';
  f.querySelector('[data-for="'+el.id+'"]').textContent=msg;el.classList.toggle('invalid',!!msg);el.setAttribute('aria-invalid',!!msg);return !msg}
[].slice.call(f.elements).forEach(function(el){if(el.id)el.addEventListener('blur',function(){check(el)})});
f.addEventListener('submit',function(e){e.preventDefault();
  var ok=['name','email','msg'].map(function(i){return check($(i))}).every(Boolean);if(!ok)return;
  var t='Hello Adeeba, I am '+$('name').value.trim()+' ('+$('email').value.trim()+').\n\n'+$('msg').value.trim();
  window.open('https://wa.me/923109250268?text='+encodeURIComponent(t),'_blank','noopener');
  $('formNote').textContent='WhatsApp opened with your message. Press send there to deliver it.';f.reset()});
})();
