// Small native animations; no animation library or extra network dependency.
(() => {
  const header=document.querySelector('.header');
  const backTop=document.querySelector('#back-top');
  const targets=[...document.querySelectorAll('.section-intro,.collection-visual,.collection-copy,.centre-card,.centre-help,.faq>div,.closing,.footer-main')];
  let scrollScheduled=false;

  function updateScroll(){
    header.classList.toggle('scrolled',window.scrollY>25);
    backTop.hidden=window.scrollY<850;
    scrollScheduled=false;
  }
  window.addEventListener('scroll',()=>{
    if(!scrollScheduled){scrollScheduled=true;requestAnimationFrame(updateScroll);}
  },{passive:true});
  updateScroll();

  backTop.addEventListener('click',()=>{
    document.querySelector('.lab-brand').focus({preventScroll:true});
    window.scrollTo({top:0,behavior:scrollBehavior()});
  });
  document.querySelector('#dock-open').addEventListener('click',()=>{
    renderBag();
    document.querySelector('#bag-dialog').showModal();
  });
  document.querySelector('#mobile-level-toggle').addEventListener('click',event=>{
    const button=event.currentTarget;
    const expanded=button.getAttribute('aria-expanded')!=='true';
    button.setAttribute('aria-expanded',String(expanded));
    document.querySelector('.filters').classList.toggle('levels-expanded',expanded);
  });

  function revealAll(){
    document.body.classList.remove('motion-ready');
    revealObserver?.disconnect();
    targets.forEach(target=>target.classList.add('is-visible'));
  }
  function setupReveals(){
    if(motionPreference.matches||!('IntersectionObserver' in window)){revealAll();return;}
    revealObserver?.disconnect();
    revealObserver=new IntersectionObserver(entries=>{
      entries.forEach(entry=>{
        if(!entry.isIntersecting)return;
        entry.target.classList.add('is-visible');
        revealObserver.unobserve(entry.target);
      });
    },{threshold:.08,rootMargin:'0px 0px -25px 0px'});
    targets.forEach((target,index)=>{
      target.classList.add('reveal-target');
      target.style.setProperty('--reveal-delay',(target.classList.contains('centre-card')?index%2*80:0)+'ms');
      revealObserver.observe(target);
    });
    document.body.classList.add('motion-ready');
  }
  document.addEventListener('focusin',event=>{
    event.target.closest('.reveal-target')?.classList.add('is-visible');
  });
  motionPreference.addEventListener('change',event=>{
    if(event.matches){
      revealAll();
      document.querySelectorAll('[data-count]').forEach(node=>node.textContent=node.dataset.count);
    }else setupReveals();
  });
  setupReveals();

  if(!motionPreference.matches){
    const counters=[...document.querySelectorAll('[data-count]')];
    const start=performance.now();
    function countFrame(now){
      if(motionPreference.matches)return;
      const progress=Math.min((now-start)/900,1);
      const eased=1-Math.pow(1-progress,3);
      counters.forEach(node=>node.textContent=Math.round(Number(node.dataset.count)*eased));
      if(progress<1)requestAnimationFrame(countFrame);
    }
    requestAnimationFrame(countFrame);
  }

  if('IntersectionObserver' in window){
    const links=[...document.querySelectorAll('.header nav a')];
    const navigationObserver=new IntersectionObserver(entries=>{
      entries.forEach(entry=>{
        if(!entry.isIntersecting)return;
        links.forEach(link=>{
          const active=link.hash==='#'+entry.target.id;
          link.classList.toggle('active',active);
          if(active)link.setAttribute('aria-current','location');
          else link.removeAttribute('aria-current');
        });
      });
    },{rootMargin:'-20% 0px -60% 0px',threshold:0});
    links.forEach(link=>{
      const section=document.querySelector(link.hash);
      if(section)navigationObserver.observe(section);
    });
  }
})();
