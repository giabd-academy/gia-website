/* GIA home / partner pages — language, menu, reveal */
(function(){
  document.documentElement.classList.add('js-anim');
  var KEY='gia_lang';
  function apply(l){
    if(['en','ja','bn'].indexOf(l)<0) l='en';
    var h=document.documentElement; h.setAttribute('data-lang',l); h.setAttribute('lang',l);
    document.querySelectorAll('[data-en]').forEach(function(el){ var v=el.getAttribute('data-'+l); if(v!=null) el.textContent=v; });
    document.querySelectorAll('[data-ph-en]').forEach(function(el){ var v=el.getAttribute('data-ph-'+l); if(v!=null) el.setAttribute('placeholder',v); });
    document.querySelectorAll('.hlang button').forEach(function(b){ b.classList.toggle('on',b.getAttribute('data-l')===l); });
    try{ localStorage.setItem(KEY,l); }catch(e){}
    document.dispatchEvent(new CustomEvent('gia-lang',{detail:l}));
  }
  window.giaLang=function(){ return document.documentElement.getAttribute('data-lang')||'en'; };
  window.L=function(en,ja,bn){ var l=giaLang(); return l==='ja'?ja:(l==='bn'?bn:en); };
  document.querySelectorAll('.hlang button').forEach(function(b){ b.addEventListener('click',function(){ apply(b.getAttribute('data-l')); }); });
  var t=document.getElementById('htog'), m=document.getElementById('hmenu');
  if(t&&m){ t.addEventListener('click',function(){ m.classList.toggle('open'); t.textContent=m.classList.contains('open')?'✕':'☰'; });
    m.querySelectorAll('a').forEach(function(a){ a.addEventListener('click',function(){ m.classList.remove('open'); t.textContent='☰'; }); }); }
  var io='IntersectionObserver' in window ? new IntersectionObserver(function(es){ es.forEach(function(e){ if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target); } }); },{threshold:.12}) : null;
  document.querySelectorAll('.rv,.stairs,.route').forEach(function(el){ if(io) io.observe(el); else el.classList.add('in'); });
  var eb=document.getElementById('emblemBtn'), ei=document.getElementById('emblemImg');
  if(eb&&ei){ eb.addEventListener('click',function(){ var s=ei.getAttribute('src').split('?')[0]; ei.setAttribute('src',s+'?r='+Date.now()); }); }
  var y=document.getElementById('yr'); if(y) y.textContent=new Date().getFullYear();
  var saved='en'; try{ saved=localStorage.getItem(KEY)||'en'; }catch(e){}
  apply(saved);

  /* next JLPT date: official 2026 dates (jlpt.jp); 2027 = first-Sunday rule, marked expected */
  function jlptNext(){ var jn=document.querySelector('#jlptNext .jd');
  if(jn){ var L=document.documentElement.getAttribute('data-lang')||'en';
    var D=[['2026-07-05',0],['2026-12-06',0],['2027-07-04',1],['2027-12-05',1]], t=new Date(); t.setHours(0,0,0,0);
    var n=D.filter(function(d){ return new Date(d[0]+'T00:00:00')>=t; })[0];
    if(n){ var dt=new Date(n[0]+'T00:00:00'), loc=L==='ja'?'ja-JP':L==='bn'?'bn-BD':'en-GB';
      var txt=dt.toLocaleDateString(loc,{weekday:'long',day:'numeric',month:'long',year:'numeric'});
      if(n[1]) txt+=(L==='ja'?'（予定）':L==='bn'?' (সম্ভাব্য)':' (expected)');
      jn.textContent=txt; } } }
  jlptNext(); document.querySelectorAll('.hlang button').forEach(function(b){ b.addEventListener('click',function(){ setTimeout(jlptNext,0); }); });
})();
