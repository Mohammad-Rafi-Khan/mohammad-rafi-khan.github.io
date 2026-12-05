(() => {
 const root = document.documentElement;
 const theme = document.getElementById('theme');
 const meta = document.querySelector('meta[name="theme-color"]');
 function syncTheme(){const light=root.dataset.theme==='light';theme.setAttribute('aria-label',`Switch to ${light?'dark':'light'} mode`);theme.querySelector('use').setAttribute('href',light?'#moon':'#sun');meta.setAttribute('content',light?'#f8f9f7':'#101417');}
 syncTheme();theme.addEventListener('click',()=>{root.dataset.theme=root.dataset.theme==='light'?'dark':'light';try{localStorage.setItem('rafi-theme',root.dataset.theme)}catch(e){}syncTheme()});
 const menu=document.getElementById('menu-button'), nav=document.getElementById('navigation');
 function closeMenu(){nav.classList.remove('open');menu.setAttribute('aria-expanded','false');menu.setAttribute('aria-label','Open navigation')}
 menu.addEventListener('click',()=>{if(nav.classList.contains('open'))closeMenu();else{nav.classList.add('open');menu.setAttribute('aria-expanded','true');menu.setAttribute('aria-label','Close navigation')}});
 nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeMenu));document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){closeMenu();menu.focus()}});
 document.getElementById('year').textContent=new Date().getFullYear();
})();
