(function(){
  var hero=document.getElementById('hero'),stage=hero.firstElementChild,ticking=false;
  function update(){
    var range=hero.offsetHeight-window.innerHeight;
    var p=range>0?Math.min(1,Math.max(0,window.scrollY/range)):1;
    // ease so the curtains start slowly and finish smoothly
    var e=p<.5?2*p*p:1-Math.pow(-2*p+2,2)/2;
    stage.style.setProperty('--p',e.toFixed(4));
    ticking=false;
  }
  function req(){if(!ticking){ticking=true;requestAnimationFrame(update);}}
  window.addEventListener('scroll',req,{passive:true});
  window.addEventListener('resize',req);
  update();
})();