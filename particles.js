/* Cinematic starfield, dust and parallax. Canvas 2D, pauses when tab hidden. */
(function(){
  var c=document.getElementById('bg'),x=c.getContext('2d'),W,H,stars=[],dust=[],mx=0,my=0,tx=0,ty=0,run=true;
  var reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function size(){var d=Math.min(window.devicePixelRatio||1,2);W=c.width=innerWidth*d;H=c.height=innerHeight*d;c.style.width=innerWidth+'px';c.style.height=innerHeight+'px';x.setTransform(d,0,0,d,0,0);W/=d;H/=d;
    var n=Math.round(Math.min(160,W*H/9000));stars=[];dust=[];
    for(var i=0;i<n;i++)stars.push({x:Math.random()*W,y:Math.random()*H,r:Math.random()*1.3+.2,p:Math.random()*6.28,s:Math.random()*.01+.004,z:Math.random()*.9+.1});
    for(var j=0;j<Math.round(n/3);j++)dust.push({x:Math.random()*W,y:Math.random()*H,r:Math.random()*2.2+.8,vx:(Math.random()-.5)*.12,vy:-Math.random()*.15-.03,a:Math.random()*.2+.05});}
  function draw(){
    if(!run)return;
    tx+=(mx-tx)*.04;ty+=(my-ty)*.04;
    x.clearRect(0,0,W,H);
    var sy=window.scrollY;
    stars.forEach(function(s){
      s.p+=s.s;var a=.35+.65*Math.abs(Math.sin(s.p));
      var px=s.x+tx*14*s.z,py=((s.y-sy*.05*s.z+ty*14*s.z)%H+H)%H;
      x.fillStyle='rgba(215,225,255,'+a*s.z+')';x.beginPath();x.arc(px,py,s.r,0,6.28);x.fill();
    });
    dust.forEach(function(d){
      d.x+=d.vx;d.y+=d.vy;if(d.y<-10){d.y=H+10;d.x=Math.random()*W}if(d.x<-10)d.x=W+10;if(d.x>W+10)d.x=-10;
      var g=x.createRadialGradient(d.x,d.y,0,d.x,d.y,d.r*4);g.addColorStop(0,'rgba(150,170,255,'+d.a+')');g.addColorStop(1,'rgba(150,170,255,0)');
      x.fillStyle=g;x.beginPath();x.arc(d.x,d.y,d.r*4,0,6.28);x.fill();
    });
    if(!reduce)requestAnimationFrame(draw);
  }
  addEventListener('resize',function(){size();if(reduce)draw()});
  addEventListener('mousemove',function(e){mx=e.clientX/innerWidth-.5;my=e.clientY/innerHeight-.5},{passive:true});
  document.addEventListener('visibilitychange',function(){run=!document.hidden;if(run&&!reduce)requestAnimationFrame(draw)});
  size();draw();
})();
