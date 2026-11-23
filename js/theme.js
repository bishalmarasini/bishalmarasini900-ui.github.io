(() => {
  const key='bishal-portfolio-theme';
  let theme='dark';
  try {theme=localStorage.getItem(key)||theme;} catch {}
  const fromURL=new URLSearchParams(location.search).get('theme');
  if(fromURL==='light'||fromURL==='dark') theme=fromURL;
  if(theme!=='light')theme='dark';
  document.documentElement.dataset.theme=theme;
  document.documentElement.style.colorScheme=theme;
  function apply(){
    document.documentElement.dataset.theme=theme;
    document.documentElement.style.colorScheme=theme;
    try{localStorage.setItem(key,theme);}catch{}
    const meta=document.querySelector('meta[name="theme-color"]');if(meta)meta.content=theme==='light'?'#f7f8f3':'#0b1013';
    document.querySelectorAll('.theme-switch').forEach(b=>{
      b.setAttribute('aria-label',`Switch to ${theme==='dark'?'light':'dark'} theme`);
      b.innerHTML=`<span aria-hidden="true">${theme==='dark'?'☀':'☾'}</span><span class="theme-label">${theme==='dark'?'Light':'Dark'}</span>`;
    });
    // File previews do not consistently share localStorage between documents.
    if(location.protocol==='file:'){
      document.querySelectorAll('a[href]').forEach(a=>{const raw=a.getAttribute('href');if(raw.startsWith('#'))return;const u=new URL(a.href);if(u.protocol==='file:'&&u.pathname.endsWith('.html')){u.searchParams.set('theme',theme);a.href=u.href;}});
      try{const u=new URL(location.href);u.searchParams.set('theme',theme);history.replaceState(null,'',u.href);}catch{}
    }
    dispatchEvent(new Event('themechange'));
  }
  document.addEventListener('DOMContentLoaded',()=>{apply();document.querySelectorAll('.theme-switch').forEach(b=>b.addEventListener('click',()=>{theme=theme==='dark'?'light':'dark';apply();}));});
})();
