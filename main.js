/* ===== Mobile nav toggle ===== */
(function(){
  var toggle = document.querySelector('.nav-toggle');
  var links = document.querySelector('.nav-links');
  if(toggle && links){
    toggle.addEventListener('click', function(){
      var open = links.classList.toggle('open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    links.querySelectorAll('a').forEach(function(a){
      a.addEventListener('click', function(){
        links.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
      });
    });
  }
})();

/* ===== Scroll reveal ===== */
(function(){
  var els = document.querySelectorAll('.reveal');
  if(!('IntersectionObserver' in window)){
    els.forEach(function(el){ el.classList.add('in'); });
    return;
  }
  var io = new IntersectionObserver(function(entries){
    entries.forEach(function(e){
      if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target); }
    });
  }, {threshold: 0.12});
  els.forEach(function(el){ io.observe(el); });
})();

/* ===== One-touch language switch: JA <-> KO ============================
   Any element with a data-ko="..." attribute is treated as translatable.
   The first time we switch, we snapshot its current (Japanese) markup into
   data-ja-src, then swap innerHTML between the two on every toggle.
   Preference is remembered across pages via localStorage.
   ========================================================================= */
(function(){
  var KEY = 'dna-site-lang';

  function getLang(){
    try{ return localStorage.getItem(KEY) || 'ja'; }
    catch(e){ return 'ja'; }
  }
  function setLang(lang){
    try{ localStorage.setItem(KEY, lang); }catch(e){}
  }
  function apply(lang){
    document.querySelectorAll('[data-ko]').forEach(function(el){
      if(!el.hasAttribute('data-ja-src')){
        el.setAttribute('data-ja-src', el.innerHTML);
      }
      el.innerHTML = lang === 'ko' ? el.getAttribute('data-ko') : el.getAttribute('data-ja-src');
    });
    document.documentElement.setAttribute('lang', lang === 'ko' ? 'ko' : 'ja');
    document.querySelectorAll('[data-lang-toggle]').forEach(function(btn){
      btn.textContent = lang === 'ko' ? '日本語' : '한국어';
      btn.setAttribute('aria-label', lang === 'ko' ? '日本語に切り替える' : '한국어로 전환');
    });
  }

  document.addEventListener('DOMContentLoaded', function(){
    apply(getLang());
    document.querySelectorAll('[data-lang-toggle]').forEach(function(btn){
      btn.addEventListener('click', function(){
        var next = getLang() === 'ko' ? 'ja' : 'ko';
        setLang(next);
        apply(next);
      });
    });
  });
})();
