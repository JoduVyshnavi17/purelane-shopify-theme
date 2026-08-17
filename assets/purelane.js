(() => {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const updateCartCount = async () => {
    try {
      const r = await fetch('/cart.js', {headers:{Accept:'application/json'}});
      const cart = await r.json();
      document.querySelectorAll('[data-purelane-cart-count]').forEach(el => el.textContent = cart.item_count);
    } catch(e) {}
  };

  const addItems = async (ids) => {
    const items = ids.filter(Boolean).map(id => ({id:Number(id), quantity:1}));
    if (!items.length) return;
    const r = await fetch('/cart/add.js', {
      method:'POST',
      headers:{'Content-Type':'application/json','Accept':'application/json'},
      body:JSON.stringify({items})
    });
    if (!r.ok) throw new Error('Cart add failed');
    await updateCartCount();
  };

  document.addEventListener('click', async (e) => {
    const bundle = e.target.closest('[data-purelane-bundle]');
    if (bundle) {
      const msg = bundle.parentElement.querySelector('.purelane-combo-message');
      try {
        bundle.disabled = true;
        if (msg) msg.textContent = 'Adding to cart…';
        await addItems((bundle.dataset.products || '').split(','));
        if (msg) msg.textContent = 'Added. Open cart to review.';
      } catch(err) {
        if (msg) msg.textContent = 'Could not add the bundle. Please try again.';
      } finally { bundle.disabled = false; }
    }

    const submit = e.target.closest('[data-purelane-bundle-select-submit]');
    if (submit) {
      const card = submit.closest('.tier');
      const msg = card?.querySelector('.purelane-combo-message');
      const ids = [...card.querySelectorAll('[data-purelane-bundle-select]')].map(s => s.value);
      try {
        submit.disabled = true;
        if (msg) msg.textContent = 'Adding to cart…';
        await addItems(ids);
        if (msg) msg.textContent = 'Added. Open cart to review.';
      } catch(err) {
        if (msg) msg.textContent = 'Could not add the bundle. Please try again.';
      } finally { submit.disabled = false; }
    }
  });

  // Progressive reveal
  const reveal = () => {
    const els = document.querySelectorAll('.rv');
    if (!('IntersectionObserver' in window) || reduce) { els.forEach(x => x.classList.add('in')); return; }
    const io = new IntersectionObserver(entries => entries.forEach(en => {
      if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
    }), {rootMargin:'0px 0px -12% 0px', threshold:.12});
    els.forEach(x => io.observe(x));
  };

  // Theme-editor-safe section scene background
  const sceneStage = document.getElementById('scenes');
  const zones = [...document.querySelectorAll('[data-scene]')];
  const pickScene = () => {
    if (!sceneStage || !zones.length) return;
    const focus = window.scrollY + window.innerHeight * .5;
    let n = 1;
    zones.forEach(z => { if (z.offsetTop <= focus) n = Number(z.dataset.scene) || n; });
    sceneStage.dataset.d = n;
    sceneStage.querySelectorAll('.scene').forEach((s,i) => s.classList.toggle('on', i+1 === n));
  };

  const header = document.getElementById('hdr');
  const onScroll = () => {
    if (header) header.classList.toggle('up', window.scrollY > 90);
    pickScene();
  };
  window.addEventListener('scroll', onScroll, {passive:true});
  window.addEventListener('resize', onScroll);

  // Mobile menu
  const menuBtn = document.querySelector('[data-purelane-menu]');
  const menu = document.querySelector('[data-purelane-mobile-menu]');
  menuBtn?.addEventListener('click', () => {
    const open = menu.classList.toggle('is-open');
    menuBtn.setAttribute('aria-expanded', open);
  });
  menu?.querySelectorAll('a').forEach(a => a.addEventListener('click', () => menu.classList.remove('is-open')));

  // Search dialog
  const searchBtn = document.querySelector('[data-purelane-search]');
  const searchModal = document.querySelector('[data-purelane-search-modal]');
  searchBtn?.addEventListener('click', () => {
    searchModal.classList.add('is-open');
    searchModal.querySelector('input')?.focus();
  });
  searchModal?.addEventListener('click', e => { if (e.target === searchModal) searchModal.classList.remove('is-open'); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') searchModal?.classList.remove('is-open'); });

  // Hero carousel: 1 / 2 / 3 products
  document.querySelectorAll('[id^="hstage-"]').forEach(stage => {
    const slides = [...stage.querySelectorAll('.hslide')];
    const dots = [...stage.parentElement.querySelectorAll('[data-purelane-hero-dots] button')];
    let i = 0, timer;
    const go = n => {
      i = (n + slides.length) % slides.length;
      slides.forEach((s,j) => s.classList.toggle('on', j===i));
      dots.forEach((d,j) => d.classList.toggle('on', j===i));
    };
    const play = () => { if (!reduce && !timer && slides.length > 1) timer=setInterval(()=>go(i+1),3800); };
    const stop = () => { clearInterval(timer); timer=null; };
    dots.forEach((d,j)=>d.addEventListener('click',()=>{stop();go(j);play();}));
    stage.addEventListener('mouseenter',stop); stage.addEventListener('mouseleave',play);
    play();
  });

  reveal();
  updateCartCount();
  onScroll();

  // Shopify theme editor re-render hook
  document.addEventListener('shopify:section:load', () => { reveal(); onScroll(); });
})();