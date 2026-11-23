(() => {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const cards = [...document.querySelectorAll('.lab-card')];
  document.querySelectorAll('[data-filter]').forEach(button => {
    button.addEventListener('click', () => {
      document.querySelectorAll('[data-filter]').forEach(b => b.setAttribute('aria-pressed', String(b === button)));
      cards.forEach(card => {card.hidden = button.dataset.filter !== 'All' && card.dataset.category !== button.dataset.filter;});
      const n = cards.filter(c => !c.hidden).length;
      document.getElementById('project-count').textContent = `${n} project${n === 1 ? '' : 's'}`;
    });
  });
  const openExperience = () => {
    if (!location.hash.startsWith('#exp-detail-')) return;
    const target = document.getElementById(location.hash.slice(1));
    const trigger = document.querySelector(`[aria-controls="${location.hash.slice(1)}"]`);
    if (trigger && trigger.getAttribute('aria-expanded') !== 'true') trigger.click();
    if (target) setTimeout(() => target.closest('.exp-card').scrollIntoView({behavior:'instant',block:'center'}), 350);
  };
  openExperience(); addEventListener('hashchange', openExperience);
  const photo = document.querySelector('.hero-photo');
  if (photo) {
    photo.addEventListener('pointermove', e => {
      if (reduce.matches || e.pointerType !== 'mouse') return;
      const r=photo.getBoundingClientRect();
      photo.style.setProperty('--px',`${(e.clientX-r.left-r.width/2)*.018}px`);
      photo.style.setProperty('--py',`${(e.clientY-r.top-r.height/2)*.018}px`);
    });
    photo.addEventListener('pointerleave',()=>{photo.style.setProperty('--px','0px');photo.style.setProperty('--py','0px');});
  }
  const progress=document.querySelector('.reading-progress');
  const links=[...document.querySelectorAll('.case-toc a')];
  let scheduled=false;
  const update=()=>{
    scheduled=false;
    if(progress) progress.style.transform=`scaleX(${Math.min(1,scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight))})`;
    let current=links[0];
    links.forEach(a=>{if(document.querySelector(a.getAttribute('href')).getBoundingClientRect().top<230)current=a;});
    links.forEach(a=>{a.classList.toggle('is-current',a===current);if(a===current)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current');});
  };
  if(progress){addEventListener('scroll',()=>{if(!scheduled){scheduled=true;requestAnimationFrame(update);}}, {passive:true});update();}
})();
