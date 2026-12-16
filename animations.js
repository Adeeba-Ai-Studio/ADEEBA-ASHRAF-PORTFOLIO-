/* Loader, cinematic intro, scroll reveals. GSAP with a graceful fallback. */
(function(){
  var reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
  var showAll=function(){document.querySelectorAll('.rise,.fade').forEach(function(e){e.style.opacity=1});document.querySelectorAll('.card,.reveal-img').forEach(function(e){e.classList.add('in')});var t=document.querySelector('.timeline');if(t)t.style.setProperty('--p',1)};
  var loader=document.getElementById('loader');
  function hide(){loader.classList.add('done')}
  if(reduce||!window.gsap||!window.ScrollTrigger){showAll();addEventListener('load',function(){setTimeout(hide,300)});setTimeout(hide,1500);return}
  gsap.registerPlugin(ScrollTrigger);
  var ready=false;
  function intro(){if(ready)return;ready=true;hide();
    gsap.fromTo('.rise',{y:28,opacity:0,filter:'blur(8px)'},{y:0,opacity:1,filter:'blur(0px)',duration:1.4,stagger:.28,ease:'power3.out',delay:.5});
    gsap.fromTo('.frame b',{opacity:0,scale:1.6},{opacity:.6,scale:1,duration:1.8,stagger:.15,ease:'power2.out',delay:.4})}
  addEventListener('load',function(){setTimeout(intro,700)});setTimeout(intro,3000);
  gsap.utils.toArray('.fade').forEach(function(el){
    var card=el.classList.contains('card');
    gsap.fromTo(el,{opacity:0,y:30},{opacity:1,y:0,duration:1.1,ease:'power2.out',scrollTrigger:{trigger:el,start:'top 88%',once:true,onEnter:function(){if(card)el.classList.add('in')}}})});
  ScrollTrigger.create({trigger:'.reveal-img',start:'top 80%',once:true,onEnter:function(){document.querySelector('.reveal-img').classList.add('in')}});
  gsap.to('.hero-txt',{yPercent:-14,ease:'none',scrollTrigger:{trigger:'.hero',start:'top top',end:'bottom top',scrub:true}});
  gsap.to('.hero-img',{yPercent:10,ease:'none',scrollTrigger:{trigger:'.hero',start:'top top',end:'bottom top',scrub:true}});
  var tl=document.querySelector('.timeline');
  ScrollTrigger.create({trigger:tl,start:'top 70%',end:'bottom 70%',scrub:true,onUpdate:function(s){tl.style.setProperty('--p',s.progress)}});
})();
