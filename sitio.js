(function(){var c=document.getElementById('cart');if(!c)return;var K='eb-cart-'+c.dataset.name,it=[];try{it=JSON.parse(localStorage.getItem(K))||[]}catch(e){}var cur=c.dataset.cur,L=c.querySelector('.cl'),T=c.querySelector('.ct'),S=c.querySelector('.send');function E(s){return String(s).replace(/[&<>"]/g,function(x){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[x]})}function F(n){return cur+n.toLocaleString('es-AR')}function tot(){return it.reduce(function(a,i){return a+i.p*i.q},0)}function cnt(){return it.reduce(function(a,i){return a+i.q},0)}function draw(){L.innerHTML=it.length?it.map(function(i,k){return'<div class="ci">'+(i.i?'<img alt="" src="'+E(i.i)+'">':'')+'<div><b>'+E(i.n)+'</b><small>'+F(i.p)+'</small></div><div class="qty"><button type="button" data-q="'+k+'" data-d="-1">−</button><span>'+i.q+'</span><button type="button" data-q="'+k+'" data-d="1">+</button></div></div>'}).join(''):'<p class="ce2">Tu carrito está vacío.</p>';T.textContent=F(tot());S.disabled=!it.length;document.querySelectorAll('.cartbtn i').forEach(function(b){b.textContent=cnt();b.hidden=!cnt()});document.querySelectorAll('[data-cart-n]').forEach(function(b){b.textContent=cnt()});try{localStorage.setItem(K,JSON.stringify(it))}catch(e){}}window.ebCarrito=function(o){var f=it.filter(function(i){return i.n===o.n})[0];if(f)f.q+=o.q||1;else it.push({n:o.n,p:o.p,q:o.q||1,i:o.i||''});draw();open(true)};function open(v){c.hidden=!v;document.body.style.overflow=v?'hidden':''}document.addEventListener('click',function(e){var t=e.target,b;if(b=t.closest('[data-add]')){var n=b.dataset.n,f=it.filter(function(i){return i.n===n})[0];f?f.q++:it.push({n:n,p:+b.dataset.p,q:1});draw();open(true)}else if(t.closest('[data-cart-open]'))open(true);else if(t.closest('[data-cart-close]'))open(false);else if(b=t.closest('[data-q]')){var i=it[+b.dataset.q];i.q+=+b.dataset.d;if(i.q<1)it.splice(+b.dataset.q,1);draw()}});S.addEventListener('click',function(){var n=c.querySelector('[name=n]').value.trim(),a=c.querySelector('[name=a]').value.trim(),m=c.querySelector('[name=m]').value.trim();if(!n){c.querySelector('[name=n]').focus();return}var t='Hola! Quiero hacer un pedido en '+c.dataset.name+':\n\n'+it.map(function(i){return'• '+i.q+' x '+i.n+' ('+F(i.p*i.q)+')'}).join('\n')+'\n\nTotal: '+F(tot())+'\nNombre: '+n+(a?'\nEntrega: '+a:'')+(m?'\nNotas: '+m:'');if(c.dataset.wa)window.open('https://wa.me/'+c.dataset.wa+'?text='+encodeURIComponent(t));else if(c.dataset.em)location.href='mailto:'+c.dataset.em+'?subject='+encodeURIComponent('Pedido')+'&body='+encodeURIComponent(t);it=[];draw();open(false)});draw()})();(function(){function msg(f,t){var p=f.querySelector('.fmsg');if(!p){p=document.createElement('p');p.className='fmsg';p.setAttribute('role','status');f.append(p)}p.textContent=t}function send(f,m,data){var d=f.dataset;function alt(){if(d.wa){window.open('https://wa.me/'+d.wa+'?text='+encodeURIComponent(m));msg(f,'Abrimos WhatsApp con tu mensaje listo para enviar.')}else if(d.em){location.href='mailto:'+d.em+'?subject=Consulta&body='+encodeURIComponent(m);msg(f,'Abrimos tu correo con el mensaje listo para enviar.')}else msg(f,'No pudimos enviar el mensaje. Probá de nuevo más tarde.')}if(!d.url)return alt();var b=f.querySelector('[type=submit]'),fd=new FormData();for(var k in data)fd.append(k,data[k]);b.disabled=true;msg(f,'Enviando…');fetch(d.url,{method:'POST',body:fd,headers:{Accept:'application/json'}}).then(function(r){if(!r.ok)throw 0;f.reset();msg(f,'¡Gracias! Recibimos tu mensaje.')}).catch(alt).finally(function(){b.disabled=false})}
document.querySelectorAll('form[data-form]').forEach(function(f){f.addEventListener('submit',function(e){e.preventDefault();var d=new FormData(f);send(f,'Hola, soy '+d.get('n')+' ('+d.get('e')+'). '+d.get('m'),{name:d.get('n'),email:d.get('e'),message:d.get('m')})})});
document.querySelectorAll('form[data-rec]').forEach(function(f){f.addEventListener('submit',function(e){e.preventDefault();var l=[],o={};[].forEach.call(f.elements,function(x){if(x.name&&x.value){l.push((x.getAttribute('aria-label')||x.name)+': '+x.value);o[x.getAttribute('aria-label')||x.name]=x.value}});send(f,'Hola! Les escribo desde la web de '+f.dataset.name+'. '+l.join('. '),o)})});
document.querySelectorAll('form[data-sub]').forEach(function(f){f.addEventListener('submit',function(e){e.preventDefault();var v=f.elements.e.value;send(f,'Hola! Quiero suscribirme a las novedades de '+f.dataset.name+'. Mi email: '+v,{email:v,message:'Suscripción a novedades'})})});
var ms=[].slice.call(document.querySelectorAll('.mb')),ln=document.querySelector('.links');if(ms.length&&ln){if(!ln.children.length)ms.forEach(function(b){b.remove()});var tg=function(v){ln.classList.toggle('open',v);document.body.classList.toggle('mnu',v&&ln.classList.contains('rpn'));ms.forEach(function(b){b.setAttribute('aria-expanded',v)})};ms.forEach(function(b){b.onclick=function(){tg(!ln.classList.contains('open'))}});ln.onclick=function(e){if(e.target.closest('a'))tg(false)};addEventListener('keydown',function(e){if(e.key==='Escape')tg(false)})}
document.addEventListener('click',function(e){var b=e.target.closest('[data-ac]');if(b){var c=b.closest('.rac');if(c)b.setAttribute('aria-expanded',c.classList.toggle('ab'));return}b=e.target.closest('[data-mv]');if(!b)return;var s=b.closest('section,footer'),y=b.getBoundingClientRect().top,m=null,d=1e9;[].forEach.call(s?s.querySelectorAll('div'):[],function(x){if(x.scrollWidth<x.clientWidth+30||!/auto|scroll/.test(getComputedStyle(x).overflowX))return;var k=Math.abs(x.getBoundingClientRect().top-y);if(k<d){d=k;m=x}});if(!m)return;var h=m.children,p=h.length>1?h[1].offsetLeft-h[0].offsetLeft:m.clientWidth*.8,v=+b.dataset.mv,fin=m.scrollLeft+m.clientWidth>m.scrollWidth-8;m.scrollTo({left:v>0&&fin?0:v<0&&m.scrollLeft<8?m.scrollWidth:m.scrollLeft+v*p,behavior:'smooth'})})})();(function(){var D=document,q=function(s,r){return [].slice.call((r||D).querySelectorAll(s))},id=function(k){var m=location.hash.match(new RegExp('(?:sec-|/)'+k+'-([\\w-]+)$'));return m?m[1]:''};
var R=D.querySelector('script[data-prods]'),P=null,x=null,op={},cant=1,V=['','scale(1.9) translate(0,9%)','scale(2.2) translate(15%,-4%)','scale(1.3) translate(-4%,3%)'];
function ver(k){q('[data-pi] img').forEach(function(m,i){if(!m.closest('[data-pt]'))m.style.transform=V[(i+k)%4]});q('[data-pt]').forEach(function(b){b.setAttribute('aria-current',+b.dataset.pt===k)})}
function foto(s){q('[data-pi] img').forEach(function(m){m.src=s;m.removeAttribute('data-s')})}
function pinta(){var i=id('p');x=P.filter(function(z){return z.i===i})[0]||P[0];if(!x)return;['n','p','pt','pu','pv','po','d'].forEach(function(k){q('[data-pr="'+k+'"]').forEach(function(e){var v=x[k==='n'?'n':k];e.textContent=v||'';e.hidden=!v;if(!v)e.style.display='none';else e.style.display=''})});foto(x.s);q('[data-pi] img').forEach(function(m){m.alt=x.n});q('[data-po=c]').forEach(function(b,k){var v=x.v[k];b.hidden=!v;b.style.display=v?'':'none';if(v){b.innerHTML='<img src="'+v[1]+'" alt="">';b.setAttribute('aria-label','Color '+v[0]);b.dataset.v=v[0]}});q('[data-pc]').forEach(function(e){e.style.display=x.v.length?'':'none'});q('[data-po=c],[data-po=t]').forEach(function(b){b.setAttribute('aria-pressed','false')});['c','t'].forEach(function(k){var b=q('[data-po='+k+']').filter(function(b){return b.style.display!=='none'})[0];op[k]='';if(b)elegir(b,1)});cant=1;num();ver(0);D.title=x.n+' | '+(R.dataset.m||'')}
function elegir(b,ini){var k=b.dataset.po;q('[data-po='+k+']').forEach(function(z){z.setAttribute('aria-pressed',z===b)});op[k]=b.dataset.v||b.textContent.trim();if(k==='c'&&!ini){var i=q('[data-po=c]').indexOf(b);if(x.v[i])foto(x.v[i][1])}q('[data-pe='+k+']').forEach(function(e){e.textContent=op[k]})}
function num(){q('[data-pq]').forEach(function(e){if('value' in e&&e.tagName==='INPUT')e.value=cant;else e.textContent=cant})}
if(R){try{P=JSON.parse(R.textContent)}catch(e){P=[]}if(P.length)pinta();addEventListener('hashchange',function(){if(/p-/.test(location.hash)){pinta();scrollTo(0,0)}})}
var L=q('[data-c]'),S=D.querySelector('[data-cats]');function cat(c){if(!S)return;var N={};try{N=JSON.parse(S.dataset.cats)}catch(e){}var hay=c&&N[c]&&L.some(function(e){return (' '+e.dataset.c+' ').indexOf(' '+c+' ')>=0});L.forEach(function(e){e.style.display=!hay||(' '+e.dataset.c+' ').indexOf(' '+c+' ')>=0?'':'none'});q('[data-lt]').forEach(function(e){if(!e.dataset.t0)e.dataset.t0=e.textContent;e.textContent=c&&N[c]||e.dataset.t0});q('[data-fc]').forEach(function(s){s.value=hay?c:''})}
if(S){cat(id('c'));addEventListener('hashchange',function(){if(/[\/-]c-/.test(location.hash))cat(id('c'))})}
D.addEventListener('change',function(e){var t=e.target;if(t.matches('[data-fc]'))cat(t.value);else if(t.matches('[data-fo]')&&L.length){var pa=L[0].parentElement,l=L.filter(function(z){return z.parentElement===pa});l.forEach(function(z,i){if(!z.dataset.o0)z.dataset.o0=i+1});var v=t.value;l.sort(function(a,b){return v==='a'?a.dataset.m-b.dataset.m:v==='z'?b.dataset.m-a.dataset.m:a.dataset.o0-b.dataset.o0}).forEach(function(z){pa.append(z)})}});
D.addEventListener('click',function(e){var t=e.target,b;if(b=t.closest('[data-po]'))elegir(b);else if(b=t.closest('[data-pt]'))ver(+b.dataset.pt);else if(b=t.closest('[data-pm]')){cant=Math.max(1,Math.min(99,cant+ +b.dataset.pm));num()}else if(b=t.closest('[data-pa]')){if(!x||!window.ebCarrito)return;var o=[op.t,op.c].filter(Boolean).join(', '),v=x.v.filter(function(z){return z[0]===op.c})[0];window.ebCarrito({n:x.n+(o?' ('+o+')':''),p:+String(x.p).replace(/,\d{1,2}$/,'').replace(/\D/g,''),q:cant,i:v?v[1]:x.s})}else if((b=t.closest('[data-ph]'))){if(navigator.share)navigator.share({title:D.title,url:location.href}).catch(function(){});else if(navigator.clipboard)navigator.clipboard.writeText(location.href).then(function(){b.textContent='Enlace copiado'})}})})();(function (doc, o) {
    o = o || {};
    var win = doc.defaultView, root = doc.documentElement, body = doc.body;
    var reduce = !!(win.matchMedia && win.matchMedia('(prefers-reduced-motion: reduce)').matches);
    var $$ = function (s, r) { return Array.prototype.slice.call((r || doc).querySelectorAll(s)); };
    /* "reducir movimiento": las escenas que se recorren con el scroll se muestran como una sección común, con todo a la vista */
    if (reduce && !o.edit && !o.lite) $$('.scene[data-pin]').forEach(function (n) {
      var seen = {}, im = {}, h2 = n.querySelector('h2');
      var hs = [].slice.call(n.querySelectorAll('h3')).filter(function (h) { var t = h.textContent.trim(); if (!t || seen[t]) return false; seen[t] = 1; return true; });
      var pics = [].slice.call(n.querySelectorAll('.sa img')).filter(function (g) { var k = g.getAttribute('src') || g.getAttribute('data-s'); if (im[k]) return false; im[k] = 1; return true; });
      var lead = [].slice.call(n.querySelectorAll('p')).filter(function (q) { return !(q.previousElementSibling && q.previousElementSibling.tagName === 'H3') && q.textContent.trim(); })[0];
      var mk = function (tag, cls, txt) { var e = doc.createElement(tag); if (cls) e.className = cls; if (txt) e.textContent = txt; return e; };
      var w = mk('div', 'w'), hd = mk('div', 'head'), g = mk('div', 'grid');
      if (h2) hd.append(mk('h2', '', h2.textContent)); if (lead) hd.append(mk('p', '', lead.textContent));
      for (var i = 0; i < (hs.length || pics.length); i++) {
        var c = mk('div', 'card'), p = hs[i] && hs[i].nextElementSibling;
        if (pics[i]) { pics[i].style.cssText = 'width:100%;aspect-ratio:4/3;object-fit:cover;border-radius:calc(var(--r)*.6);margin-bottom:1rem'; c.append(pics[i]); }
        if (hs[i]) c.append(mk('h3', '', hs[i].textContent)); if (p && p.tagName === 'P') c.append(mk('p', '', p.textContent));
        g.append(c);
      }
      w.append(hd, g); n.textContent = ''; n.append(w); n.className = n.className.replace(/\bscene\b|\bsc-\w+|\blen-\w+/g, ''); n.removeAttribute('data-pin'); n.style.cssText = 'height:auto;padding:clamp(3rem,7vw,6rem) 0';
    });
    var pad = function (n) { return (n < 10 ? '0' : '') + n; };
    var esc = function (s) { return String(s).replace(/[&<>"]/g, function (x) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[x]; }); };

    /* entrada */
    var anims = $$('[data-anim]');
    $$('[data-anim=stagger]').forEach(function (el) { $$('.grid>*,.gal>*,.stats>*,.steps>*,.plans>*,.track>*', el).forEach(function (c, i) { c.style.setProperty('--i', i); }); });
    if (!o.edit && !reduce && win.IntersectionObserver) {
      root.classList.add('anim-ready');
      $$('[data-anim=words],[data-anim=blurw]').forEach(function (el) { var h = el.querySelector('h1,h2'); if (h && !h.classList.contains('sp')) { h.classList.add('sp'); h.innerHTML = h.textContent.trim().split(/\s+/).map(function (w, i) { return '<span class="wd"><i style="--w:' + i + '">' + esc(w) + '</i></span>'; }).join(' '); } });
      $$('[data-anim=letters]').forEach(function (el) { var h = el.querySelector('h1,h2'); if (h && !h.classList.contains('sp')) { h.classList.add('sp'); var k = 0; h.innerHTML = h.textContent.trim().split(/\s+/).map(function (w) { return '<span style="display:inline-block;white-space:nowrap">' + w.split('').map(function (c) { return '<span class="wd"><i style="--w:' + (k++) + '">' + esc(c) + '</i></span>'; }).join('') + '</span>'; }).join(' '); } });
      var textFx = function (el, mode) { var h = el.querySelector('h1,h2'); if (!h) return; var t = h.textContent, n = 0; h.style.minHeight = h.offsetHeight + 'px'; if (mode === 'typing') { h.textContent = ''; h.classList.add('caret'); var iv = win.setInterval(function () { n++; h.textContent = t.slice(0, n); if (n >= t.length) { win.clearInterval(iv); win.setTimeout(function () { h.classList.remove('caret'); }, 1800); } }, 38); } else { var ch = 'ABCDEFGHJKLMNPQRSTUVWXYZ0123456789#%&', f = 0, iv2 = win.setInterval(function () { f++; var r = ''; for (var i = 0; i < t.length; i++) r += (t[i] === ' ' || i < f * t.length / 22) ? t[i] : ch[Math.floor(Math.random() * ch.length)]; h.textContent = r; if (f >= 22) { win.clearInterval(iv2); h.textContent = t; } }, 45); } };
      var io = new win.IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); var m = e.target.getAttribute('data-anim'); if (m === 'typing' || m === 'scramble') textFx(e.target, m); } }); }, { threshold: 0.12 });
      anims.forEach(function (e) { io.observe(e); });
    }

    /* contadores */
    $$('[data-count]').forEach(function (n) {
      if (o.edit || reduce || !win.IntersectionObserver) return;
      var to = parseFloat(n.getAttribute('data-count')) || 0, fin = function (v) { n.textContent = Math.round(v).toLocaleString('es-AR'); };
      fin(0);
      var io2 = new win.IntersectionObserver(function (es) { if (es[0].isIntersecting) { io2.disconnect(); var t0 = win.performance.now(); (function step(t) { var k = Math.min(1, (t - t0) / 1700); fin(to * (1 - Math.pow(1 - k, 3))); if (k < 1) win.requestAnimationFrame(step); })(t0); } });
      io2.observe(n);
    });

    /* carruseles */
    $$('[data-carousel]').forEach(function (c) {
      var tr = c.querySelector('.track'), dots = c.querySelector('.dots'); if (!tr) return;
      var kids = [].slice.call(tr.children), step = function () { return (kids[0] ? kids[0].offsetWidth : 300) + 16; };
      if (dots) dots.innerHTML = kids.map(function () { return '<i></i>'; }).join('');
      var upd = function () { if (!dots) return; var i = Math.round(tr.scrollLeft / step()); [].forEach.call(dots.children, function (d, k) { d.className = k === i ? 'on' : ''; }); };
      tr.addEventListener('scroll', upd, { passive: true }); upd();
      c.addEventListener('click', function (e) {
        var b = e.target.closest('[data-dir]'), max = tr.scrollWidth - tr.clientWidth;
        if (b) { var d = +b.getAttribute('data-dir'); if (d > 0 && tr.scrollLeft >= max - 4) tr.scrollTo({ left: 0, behavior: 'smooth' }); else if (d < 0 && tr.scrollLeft <= 4) tr.scrollTo({ left: max, behavior: 'smooth' }); else tr.scrollBy({ left: d * step(), behavior: 'smooth' }); }
        var di = e.target.closest('.dots i'); if (di) tr.scrollTo({ left: [].indexOf.call(dots.children, di) * step(), behavior: 'smooth' });
      });
      if (c.getAttribute('data-auto') && !o.edit && !reduce) {
        var hov = 0; c.addEventListener('mouseenter', function () { hov = 1; }); c.addEventListener('mouseleave', function () { hov = 0; });
        win.setInterval(function () { if (hov || doc.hidden) return; var max = tr.scrollWidth - tr.clientWidth; if (tr.scrollLeft >= max - 4) tr.scrollTo({ left: 0, behavior: 'smooth' }); else tr.scrollBy({ left: step(), behavior: 'smooth' }); }, +c.getAttribute('data-speed') || 4500);
      }
    });

    $$('.ba').forEach(function (b) { var r = b.querySelector('.ba-r'); if (r) r.addEventListener('input', function () { b.style.setProperty('--pos', r.value + '%'); }); });

    /* calendario de reservas */
    $$('[data-cal]').forEach(function (c) {
      var days = (c.getAttribute('data-days') || '1,2,3,4,5').split(',').map(Number), slots = (c.getAttribute('data-slots') || '').split(',').map(function (s) { return s.trim(); }).filter(Boolean);
      var now = new Date(), today = new Date(now.getFullYear(), now.getMonth(), now.getDate()), y = now.getFullYear(), m = now.getMonth(), sel = null, slot = null;
      var g = c.querySelector('.cal-g'), lab = c.querySelector('.cal-h b'), S = c.querySelector('.cal-s'), go = c.querySelector('.cal-go'), nt = c.querySelector('.cal-n'), nm = c.querySelector('[name=n]');
      var draw = function () {
        var first = new Date(y, m, 1), off = (first.getDay() + 6) % 7, dim = new Date(y, m + 1, 0).getDate(); lab.textContent = first.toLocaleDateString('es-AR', { month: 'long', year: 'numeric' }).replace(/ de /, ' ').replace(/^./, function (c) { return c.toUpperCase(); });
        var h = ''; for (var i = 0; i < off; i++) h += '<span></span>';
        for (var d = 1; d <= dim; d++) { var dt = new Date(y, m, d), dis = dt < today || days.indexOf(dt.getDay()) < 0, on = sel && sel.getTime() === dt.getTime(); h += '<button type="button" data-d="' + d + '"' + (dis ? ' disabled' : '') + ' class="' + (on ? 'on ' : '') + (dt.getTime() === today.getTime() ? 'today' : '') + '">' + d + '</button>'; }
        g.innerHTML = h;
      };
      var drawSlots = function () { S.innerHTML = sel ? slots.map(function (s) { return '<button type="button" data-s="' + s + '" class="' + (s === slot ? 'on' : '') + '">' + s + '</button>'; }).join('') : '<p class="cal-n" style="grid-column:1/-1">Elegí primero un día.</p>'; go.disabled = !(sel && slot); nt.textContent = sel && slot ? 'Turno: ' + pad(sel.getDate()) + '/' + pad(sel.getMonth() + 1) + '/' + sel.getFullYear() + ' a las ' + slot : ''; };
      c.addEventListener('click', function (e) {
        var cm = e.target.closest('[data-cm]'), d = e.target.closest('.cal-g [data-d]'), s = e.target.closest('[data-s]');
        if (cm) { m += +cm.getAttribute('data-cm'); if (m < 0) { m = 11; y--; } if (m > 11) { m = 0; y++; } draw(); }
        else if (d && !d.disabled) { sel = new Date(y, m, +d.getAttribute('data-d')); slot = null; draw(); drawSlots(); }
        else if (s) { slot = s.getAttribute('data-s'); drawSlots(); }
        else if (e.target.closest('.cal-go') && sel && slot && !o.edit) {
          var t = 'Hola! Quiero reservar un turno en ' + c.getAttribute('data-name') + ' el ' + pad(sel.getDate()) + '/' + pad(sel.getMonth() + 1) + '/' + sel.getFullYear() + ' a las ' + slot + '.' + (nm && nm.value ? ' Nombre: ' + nm.value : '');
          if (c.getAttribute('data-wa')) win.open('https://wa.me/' + c.getAttribute('data-wa') + '?text=' + encodeURIComponent(t)); else if (c.getAttribute('data-em')) win.location.href = 'mailto:' + c.getAttribute('data-em') + '?subject=' + encodeURIComponent('Reserva de turno') + '&body=' + encodeURIComponent(t);
        }
      });
      draw(); drawSlots();
    });

    /* humo: el texto se arma con partículas que suben; el cursor hace de viento. Canvas 2D, sin librerías. */
    $$('[data-smoke]').forEach(function (box) {
      var cv = box.querySelector('canvas'), cx = cv && cv.getContext && cv.getContext('2d'); if (!cx || box.__smk) return; box.__smk = 1;
      var od = box.ownerDocument, ow = od.defaultView || win, word = box.getAttribute('data-word') || '';
      var still = !!(ow.matchMedia && ow.matchMedia('(prefers-reduced-motion: reduce)').matches);
      var W = 0, H = 0, ps = [], last = 0, vis = true, mx = -999, my = -999, vx = 0, vy = 0;
      var spr = od.createElement('canvas'); spr.width = spr.height = 32; var sx = spr.getContext('2d'), g = sx.createRadialGradient(16, 16, 0, 16, 16, 16);
      g.addColorStop(0, 'rgba(236,240,248,1)'); g.addColorStop(1, 'rgba(236,240,248,0)'); sx.fillStyle = g; sx.fillRect(0, 0, 32, 32);
      var build = function () {
        W = box.clientWidth; H = box.clientHeight; if (!W || !H) return false; cv.width = W; cv.height = H;
        var m = od.createElement('canvas'); m.width = W; m.height = H; var c = m.getContext('2d'), fam = ow.getComputedStyle(box).fontFamily || 'sans-serif';
        c.font = '900 100px ' + fam; var fs = Math.min(W * .88 * 100 / Math.max(1, c.measureText(word).width), H * .62);
        c.font = '900 ' + fs + 'px ' + fam; c.textAlign = 'center'; c.textBaseline = 'alphabetic'; c.fillStyle = '#fff'; c.fillText(word, W / 2, H * .9);
        var d = c.getImageData(0, 0, W, H).data, pts = [], step = Math.max(3, Math.round(W / 300)), x, y;
        for (y = 0; y < H; y += step) for (x = 0; x < W; x += step) if (d[(y * W + x) * 4 + 3] > 128) pts.push([x, y]);
        var n = Math.min(1500, pts.length); ps = [];
        for (var i = 0; i < n; i++) { var p = pts[Math.floor(i * pts.length / n)]; var q = { hx: p[0], hy: p[1], x: p[0], y: p[1], vx: 0, vy: 0, t: 0, max: 50 + Math.random() * 130, s: step * (3.6 + Math.random() * 2.6) }; q.t = Math.random() * q.max; ps.push(q); }
        return true;
      };
      var draw = function (time, k) {
        cx.globalCompositeOperation = 'destination-out'; cx.globalAlpha = 1; cx.fillStyle = 'rgba(0,0,0,.28)'; cx.fillRect(0, 0, W, H); cx.globalCompositeOperation = 'lighter';
        for (var i = 0; i < ps.length; i++) {
          var q = ps[i]; q.t += k;
          if (q.t > q.max) { q.t = 0; q.x = q.hx; q.y = q.hy; q.vx = 0; q.vy = 0; }
          var a = q.t / q.max;
          q.vx += (Math.sin(q.y * .021 + time * .0011) + Math.sin(q.x * .013 - time * .0007)) * .045 * a * k; q.vy -= .04 * a * k;
          var ex = q.x - mx, ey = q.y - my, e = ex * ex + ey * ey; if (e < 8100) { var f = (1 - e / 8100) * .09; q.vx += vx * f; q.vy += vy * f; }
          q.vx *= .985; q.vy *= .985; q.x += q.vx * k; q.y += q.vy * k;
          var s = q.s * (1 + a * 4.5); cx.globalAlpha = .058 * (1 - a) * (1 - a * .5) * Math.min(1, q.t / 8 + .5); cx.drawImage(spr, q.x - s / 2, q.y - s / 2, s, s);
        }
        cx.globalAlpha = 1; vx *= .9; vy *= .9;
      };
      var loop = function (t) {
        if (!box.isConnected) return;
        if (vis && t - last > 30) { var k = Math.min(3, (t - (last || t)) / 16.7) || 1; last = t; draw(t, k); }
        ow.requestAnimationFrame(loop);
      };
      var go = function () {
        if (!build()) return false; box.classList.add('on');
        if (still) { for (var i = 0; i < 40; i++) draw(i * 33, 1); return true; }
        ow.requestAnimationFrame(loop); return true;
      };
      box.addEventListener('pointermove', function (e) { var r = cv.getBoundingClientRect(), x = (e.clientX - r.left) * W / r.width, y = (e.clientY - r.top) * H / r.height; if (mx > -999) { vx = Math.max(-14, Math.min(14, x - mx)); vy = Math.max(-14, Math.min(14, y - my)); } mx = x; my = y; });
      box.addEventListener('pointerleave', function () { mx = my = -999; });
      if (ow.IntersectionObserver) new ow.IntersectionObserver(function (es) { vis = es[es.length - 1].isIntersecting; }).observe(box);
      var fonts = od.fonts && od.fonts.ready, start = function () { if (!go()) ow.setTimeout(go, 600); };
      if (fonts) fonts.then(start); else start();
    });
    /* granos de café: se dibujan una vez y flotan según el scroll. Canvas 2D, sin librerías */
    $$('[data-granos]').forEach(function (box) {
      var cv = box.querySelector('canvas'), cx = cv && cv.getContext && cv.getContext('2d'); if (!cx || box.__gr) return; box.__gr = 1;
      var od = box.ownerDocument, ow = od.defaultView || win, sec = box.closest('[data-pin]') || box, W = 0, H = 0, vis = false, last = 0, spr = [];
      var grano = function (blur, luz) {
        var c = od.createElement('canvas'), s = 220; c.width = c.height = s; var x = c.getContext('2d'); if (blur) x.filter = 'blur(' + blur + 'px)'; x.translate(s / 2, s / 2);
        var g = x.createRadialGradient(-26, -34, 6, 0, 0, 92); g.addColorStop(0, luz ? '#c98a5e' : '#a8693f'); g.addColorStop(.42, '#6d3c22'); g.addColorStop(1, '#241008');
        x.beginPath(); x.ellipse(0, 0, 58, 84, 0, 0, 7); x.fillStyle = g; x.fill();
        x.lineCap = 'round'; x.strokeStyle = '#1c0b05'; x.lineWidth = 11; x.beginPath(); x.moveTo(6, -80); x.bezierCurveTo(-26, -34, 28, 26, -5, 80); x.stroke();
        x.strokeStyle = 'rgba(224,164,118,.5)'; x.lineWidth = 3; x.beginPath(); x.moveTo(14, -74); x.bezierCurveTo(-16, -32, 38, 28, 5, 74); x.stroke(); return c;
      };
      spr = [grano(0, 1), grano(1.5, 0), grano(9, 0)];
      var rnd = function (n) { var v = Math.sin(n * 127.1) * 43758.5453; return v - Math.floor(v); }, B = []; for (var i = 0; i < 30; i++) { var z = i < 5 ? 2 : i < 16 ? 0 : 1; B.push({ x: rnd(i + 1), y: rnd(i + 40), z: z, s: z === 2 ? .15 + rnd(i + 7) * .1 : z ? .035 + rnd(i + 7) * .03 : .06 + rnd(i + 7) * .05, a: rnd(i + 90) * 6.3, g: rnd(i + 13) - .5, v: z === 2 ? 3.4 : z ? 1 : 1.9 }); }
      var draw = function (t) {
        var w = cv.clientWidth, h = cv.clientHeight; if (!w || !h) return; if (w !== W || h !== H) { W = w; H = h; cv.width = w; cv.height = h; }
        var p = parseFloat(sec.style.getPropertyValue('--p')) || 0; cx.clearRect(0, 0, W, H);
        B.forEach(function (b) { var alto = H * 1.5, y = (((b.y * alto - p * b.v * H) % alto) + alto) % alto - H * .25, d = b.s * Math.max(W, 760), sw = reduce ? 0 : Math.sin(t / 2600 + b.a) * 10; cx.save(); cx.translate(b.x * W + sw, y); cx.rotate(b.a + p * b.g * 9 + (reduce ? 0 : t / 9000 * b.g)); cx.drawImage(spr[b.z], -d / 2, -d / 2, d, d); cx.restore(); });
      };
      var loop = function (t) { if (!box.isConnected) return; if (vis && t - last > 24) { last = t; draw(t); } if (vis) ow.requestAnimationFrame(loop); };
      if (reduce || !ow.IntersectionObserver) { draw(0); return; }
      new ow.IntersectionObserver(function (es) { var v = es[es.length - 1].isIntersecting; if (v && !vis) { vis = true; ow.requestAnimationFrame(loop); } else vis = v; }).observe(box);
    });
    /* parallax con el cursor: deja --mx y --my entre -1 y 1 */
    $$('[data-par]').forEach(function (box) {
      if (box.__par) return; box.__par = 1;
      box.addEventListener('pointermove', function (e) { var r = box.getBoundingClientRect(); box.style.setProperty('--mx', ((e.clientX - r.left) / r.width * 2 - 1).toFixed(3)); box.style.setProperty('--my', (((e.clientY - r.top) / Math.max(1, box.ownerDocument.defaultView.innerHeight)) * 2 - 1).toFixed(3)); });
    });
    /* nombre gigante: ajusta el tamaño para ocupar todo el ancho */
    var fits = $$('[data-fit]'), fit = function () { fits.forEach(function (n) { var w = n.clientWidth; if (!w) return; var r = n.ownerDocument.createRange(); n.style.fontSize = '100px'; r.selectNodeContents(n); var t = r.getBoundingClientRect().width, k = n.getBoundingClientRect().width / w || 1; if (t > 0) n.style.fontSize = Math.min(w * .985 / (t / k) * 100, win.innerWidth < 821 ? 170 : 380).toFixed(1) + 'px'; }); };
    if (fits.length) { fit(); var fd = fits[0].ownerDocument; if (fd.fonts && fd.fonts.ready) fd.fonts.ready.then(fit); if (!o.lite) win.addEventListener('resize', fit); }
    /* carrusel en profundidad: cada tarjeta gira según su distancia al centro */
    $$('[data-cover]').forEach(function (c) {
      var tr = c.querySelector('.track'); if (!tr || c.__cov) return; c.__cov = 1; var k = [].slice.call(tr.children), tick = 0;
      var upd = function () { tick = 0; var m = tr.scrollLeft + tr.clientWidth / 2; k.forEach(function (n) { var d = (n.offsetLeft + n.offsetWidth / 2 - m) / Math.max(1, n.offsetWidth); d = Math.max(-2.4, Math.min(2.4, d)); if (reduce) d = 0; n.style.setProperty('--d', d.toFixed(3)); n.style.setProperty('--a', Math.abs(d).toFixed(3)); n.style.setProperty('--z', Math.round(Math.abs(d) * 3)); }); };
      tr.addEventListener('scroll', function () { if (!tick) { tick = 1; win.requestAnimationFrame(upd); } }, { passive: true });
      if (k.length > 2) { tr.style.scrollBehavior = 'auto'; tr.scrollLeft = k[1].offsetLeft + k[1].offsetWidth / 2 - tr.clientWidth / 2; tr.style.scrollBehavior = ''; } upd();
    });
    /* pestañas: botones, textos y fotos con el mismo data-i se muestran juntos. __paso lo usa la miniatura de la Biblioteca */
    var vistas = doc.__vistas || (doc.__vistas = {});
    $$('[data-tabs]').forEach(function (b) {
      if (b.__tb) return; b.__tb = 1; var it = [].slice.call(b.querySelectorAll('[data-i]')), n = 0, cur = -1, sec = b.closest('section'), ky = o.edit && !o.lite && sec ? sec.id : '', cnt = b.querySelector('.tn');
      it.forEach(function (x) { n = Math.max(n, +x.getAttribute('data-i') + 1); }); if (!n) return;
      var set = function (i) {
        i = ((i % n) + n) % n; if (i === cur) return; cur = i; if (ky) vistas[ky] = i; if (cnt) cnt.textContent = (i + 1) + ' de ' + n;
        it.forEach(function (x) { var k = +x.getAttribute('data-i'); x.classList.toggle('on', k === i); x.style.setProperty('--k', (k - i + n) % n); if (x.hasAttribute('aria-pressed')) x.setAttribute('aria-pressed', k === i); });
      };
      it.forEach(function (x) { if (x.matches('button,li')) x.addEventListener('click', function () { set(+x.getAttribute('data-i')); }); });
      [].forEach.call(b.querySelectorAll('[data-go]'), function (x) { x.addEventListener('click', function () { set(cur + +x.getAttribute('data-go')); }); });
      b.addEventListener('keydown', function (e) {
        var d = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key]; if (!d || !e.target.matches('button')) return; e.preventDefault(); set(cur + d);
        if (e.target.classList.contains('tb')) { var f = b.querySelector('.tb[data-i="' + cur + '"]'); if (f) f.focus(); }
      });
      b.__paso = set; set(ky && vistas[ky] || 0);
    });
    /* videos verticales: andan solos y en silencio mientras se ven; con movimiento reducido esperan el clic */
    if (!o.edit) $$('[data-reels]').forEach(function (b) {
      if (b.__rl) return; b.__rl = 1; var L = [].slice.call(b.querySelectorAll('.prv')).filter(function (c) { return c.querySelector('video'); });
      L.forEach(function (c) {
        var v = c.querySelector('video'), p = c.querySelector('[data-rp]'), s = c.querySelector('[data-rs]'), quieto = reduce;
        var pinta = function () { c.classList.toggle('va', !v.paused); p.setAttribute('aria-label', v.paused ? 'Reproducir' : 'Pausar'); };
        var anda = function () { var r = v.play(); if (r && r.catch) r.catch(function () {}); };
        var suena = function (x) { v.muted = !x; s.setAttribute('aria-pressed', x); s.setAttribute('aria-label', x ? 'Silenciar' : 'Activar sonido'); if (x) L.forEach(function (d) { if (d !== c && d.__calla) d.__calla(); }); };
        c.__calla = function () { suena(false); };
        v.addEventListener('play', pinta); v.addEventListener('pause', pinta);
        p.addEventListener('click', function () { if (v.paused) { quieto = false; anda(); } else { quieto = true; v.pause(); } });
        s.addEventListener('click', function () { suena(v.muted); });
        if (win.IntersectionObserver) new win.IntersectionObserver(function (es) { var ve = es[es.length - 1].isIntersecting; if (!ve) { v.pause(); suena(false); } else if (!quieto) anda(); }, { threshold: 0.45 }).observe(c);
      });
    });
    /* precios: por mes o por año */
    $$('[data-periodo]').forEach(function (b) {
      if (b.__pd) return; b.__pd = 1; var bt = [].slice.call(b.querySelectorAll('.pnt button')), sec = b.closest('section'), ky = o.edit && !o.lite && sec ? sec.id : ''; if (!bt.length) return;
      var set = function (i) { i = i % 2; if (ky) vistas[ky] = i; b.classList.toggle('anual', i === 1); bt.forEach(function (x, k) { x.setAttribute('aria-pressed', k === i); }); };
      bt.forEach(function (x, k) { x.addEventListener('click', function () { set(k); }); }); b.__paso = set; set(ky && vistas[ky] || 0);
    });
    /* trabajos: filtro por grupo */
    $$('[data-filtro]').forEach(function (b) {
      if (b.__fl) return; b.__fl = 1; var bt = [].slice.call(b.querySelectorAll('[data-cat]')), it = [].slice.call(b.querySelectorAll('[data-c]')), st = b.querySelector('.pgn'), cur = 0; if (!bt.length) return;
      var set = function (i) {
        i = i % bt.length; if (i === cur) return; cur = i; var c = bt[i].getAttribute('data-cat'), n = 0; b.classList.remove('filtra'); void b.offsetWidth; b.classList.add('filtra');
        it.forEach(function (x) { var ok = !c || x.getAttribute('data-c') === c; x.hidden = !ok; if (ok) n++; }); bt.forEach(function (x, k) { x.setAttribute('aria-pressed', k === i); }); if (st) st.textContent = n === 1 ? '1 foto' : n + ' fotos';
      };
      bt.forEach(function (x, k) { x.addEventListener('click', function () { set(k); }); }); b.__paso = set;
    });
    /* preguntas: busca sin importar mayúsculas ni acentos */
    $$('[data-dudas]').forEach(function (b) {
      if (b.__dd) return; b.__dd = 1; var q = b.querySelector('input'), it = [].slice.call(b.querySelectorAll('.pdo')), st = b.querySelector('.pdn'), pl = function (s) { return s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, ''); };
      if (q) q.addEventListener('input', function () {
        var w = pl(q.value).split(/\s+/).filter(Boolean), n = 0;
        it.forEach(function (x) { var t = pl(x.textContent), ok = w.every(function (k) { return t.indexOf(k) >= 0; }); x.hidden = !ok; if (ok) n++; });
        st.textContent = !w.length ? '' : n ? (n === 1 ? '1 pregunta encontrada.' : n + ' preguntas encontradas.') : 'No encontramos esa palabra. Probá con otra o escribinos.';
      });
      b.__paso = function (i) { it.forEach(function (x, k) { x.open = k === i % it.length; }); };
    });
    /* cintas de las plantillas recreadas: la velocidad es la medida en la web original */
    $$('.rmt[data-vel]').forEach(function (n) { var u = n.firstElementChild, ve = n.parentNode.classList.contains('ve'), cs = win.getComputedStyle(n.parentNode), g = parseFloat(ve ? cs.rowGap : cs.columnGap); if (g > 0) n.style.setProperty('--gq', g + 'px'); var L = ve ? u.offsetHeight : u.offsetWidth; if (L) n.style.setProperty('--dur', Math.max(6, L / (+n.getAttribute('data-vel') || 40)).toFixed(1) + 's'); });
    if (o.lite) return;
    /* nombre gigante del pie: si es largo se achica hasta entrar, con cualquier tipografía */
    var cabe = function () { $$('.pfw,.ptn2,.rfit').forEach(function (n) { n.style.fontSize = ''; var w = n.clientWidth, g = doc.createRange(); g.selectNodeContents(n); var r = g.getBoundingClientRect().width; if (w > 40 && r > w + 1.5) n.style.fontSize = (parseFloat(win.getComputedStyle(n).fontSize) * Math.max(0.3, w / r) * 0.985).toFixed(1) + 'px'; }); };
    /* plantillas recreadas: una palabra más larga que su columna achica el renglón, no se corta */
    var cabeP = function () { var l = $$('.rec .rt:not(.rfit)'); l.forEach(function (n) { if (n.__f) { n.style.fontSize = ''; n.style.overflowWrap = ''; n.__f = 0; } }); l.map(function (n) { return n.clientWidth > 0 && n.scrollWidth > n.clientWidth + 1 ? [n, n.clientWidth / n.scrollWidth, parseFloat(win.getComputedStyle(n).fontSize)] : null; }).filter(Boolean).forEach(function (q) { q[0].__f = 1; q[0].style.fontSize = Math.max(q[2] * q[1] * .985, q[2] * .55, 11).toFixed(1) + 'px'; q[0].style.overflowWrap = 'break-word'; }); }, cabe0 = cabe; cabe = function () { cabe0(); cabeP(); };
    cabe(); if (doc.fonts && doc.fonts.ready) doc.fonts.ready.then(cabe); if (!doc.__cabe) { doc.__cabe = 1; var aw = win.innerWidth; win.addEventListener('resize', function () { if (win.innerWidth > 200 && win.innerWidth !== aw) { aw = win.innerWidth; cabe(); } }); }

    /* visor de fotos: ventana nativa, con flechas, Escape y vuelta del foco a la foto */
    $$('[data-visor]').forEach(function (b) {
      if (o.edit || b.__vz) return; b.__vz = 1; var d = null, L = [], at = 0, im, tx;
      var show = function (i) { at = (i + L.length) % L.length; var g = L[at].querySelector('img'), c = L[at].querySelector('strong'); im.src = g.currentSrc || g.src; im.alt = g.alt; tx.textContent = (c ? c.textContent + ' · ' : '') + (at + 1) + ' de ' + L.length; };
      var make = function () {
        d = doc.createElement('dialog'); d.className = 'pvv'; d.setAttribute('aria-label', 'Foto ampliada'); im = doc.createElement('img'); tx = doc.createElement('p'); tx.setAttribute('role', 'status'); d.appendChild(im); d.appendChild(tx);
        [['vva', 'Foto anterior', '←', function () { show(at - 1); }], ['vvs', 'Foto siguiente', '→', function () { show(at + 1); }], ['vvc', 'Cerrar', '×', function () { d.close(); }]].forEach(function (x) { var k = doc.createElement('button'); k.type = 'button'; k.className = x[0]; k.setAttribute('aria-label', x[1]); k.textContent = x[2]; k.addEventListener('click', x[3]); d.appendChild(k); });
        d.addEventListener('keydown', function (e) { if (e.key === 'ArrowLeft') show(at - 1); if (e.key === 'ArrowRight') show(at + 1); });
        d.addEventListener('click', function (e) { if (e.target === d) d.close(); }); body.appendChild(d);
      };
      b.addEventListener('click', function (e) {
        var x = e.target.closest('[data-ver]'); if (!x) return; if (!d) make(); L = [].slice.call(b.querySelectorAll('[data-ver]:not([hidden])'));
        [].forEach.call(d.querySelectorAll('.vva,.vvs'), function (k) { k.hidden = L.length < 2; }); show(L.indexOf(x)); d.showModal(); d.querySelector('.vvc').focus();
      });
    });
    /* plantillas recreadas: entradas, títulos por partes y movimiento atado al scroll, con las medidas tomadas de la web original */
    if (!o.edit && !reduce && win.IntersectionObserver) {
      var ver = function (n, ref, fn) { var ob = new win.IntersectionObserver(function (es) { if (es.some(function (e) { return e.isIntersecting; })) { ob.disconnect(); fn(); } }, { threshold: 0, rootMargin: '0px 0px -8% 0px' }); ob.observe(ref); };
      $$('[data-spl]').forEach(function (n) {
        if (n.__sp) return; n.__sp = 1; var by = n.getAttribute('data-spl'), i = 0, mk = n.hasAttribute('data-mk'); n.style.setProperty('--st', (+n.getAttribute('data-st') || 40) + 'ms');
        var parte = function (x) { [].slice.call(x.childNodes).forEach(function (k) {
          if (k.nodeType === 1) return parte(k); if (k.nodeType !== 3 || !k.nodeValue.trim()) return; var fr = doc.createDocumentFragment();
          k.nodeValue.split(/(\s+)/).forEach(function (w) { if (!w) return; if (!w.trim()) { fr.appendChild(doc.createTextNode(' ')); return; } var c = doc.createElement('span'); c.className = 'rsw' + (mk ? ' mk' : ''); (by === 'char' ? Array.from(w) : [w]).forEach(function (q) { var e = doc.createElement('span'); e.className = 'rsp'; e.style.setProperty('--i', i++); e.textContent = q; c.appendChild(e); }); fr.appendChild(c); });
          x.replaceChild(fr, k);
        }); };
        n.setAttribute('aria-label', n.textContent); parte(n);
        if (by === 'line') { var top = null, li = -1; $$('.rsp', n).forEach(function (e) { var t = e.parentNode.offsetTop; if (top === null || Math.abs(t - top) > 6) { li++; top = t; } e.style.setProperty('--i', li); }); }
        ver(n, n, function () { win.requestAnimationFrame(function () { n.classList.add('vi'); }); });
      });
      $$('[data-ent]').forEach(function (n) { var ref = n.getAttribute('data-ent') === '1' && n.parentElement ? n.parentElement : n; if (n.style.getPropertyValue('--ec')) n.style.setProperty('--ez', 'inset(-20% -20% -20% -20%)'); ver(n, ref, function () { win.requestAnimationFrame(function () { n.classList.add('vi'); }); var cs = n.style, ms = function (k) { return parseFloat(cs.getPropertyValue(k)) || 0; }; win.setTimeout(function () { n.classList.add('fin'); }, ms('--ed') + ms('--el') + 120); }); });
      var scs = $$('[data-sc]').map(function (n) { var d; try { d = JSON.parse(n.getAttribute('data-sc')); } catch (e) { return null; } var pin = null; if (d.p) { for (var x = n.parentElement; x && x !== body; x = x.parentElement) if (win.getComputedStyle(x).position === 'sticky') { pin = x; break; } } return { d: d, el: d.i && n.querySelector('img') || n, ref: n.parentElement || n, pin: pin, u: -1 }; }).filter(Boolean);
      if (scs.length) {
        var mez = function (a, b, t) { return a + (b - a) * t; }, tkm = 0, chico = function () { return win.innerWidth < 821; };
        var paso = function () { tkm = 0; var vh = win.innerHeight; scs.forEach(function (q) {
          var t, d = q.d; if (q.pin && q.pin.parentElement) { var w = q.pin.parentElement.getBoundingClientRect(), av = -w.top / Math.max(1, w.height - q.pin.offsetHeight); t = (av - d.p[0]) / Math.max(.01, d.p[1] - d.p[0]); } else { var v = d.v || [1, 0], r = q.ref.getBoundingClientRect(); t = (v[0] * vh - r.top) / Math.max(1, (v[0] - v[1]) * vh); }
          t = Math.max(0, Math.min(1, t)); if (Math.abs(t - q.u) < .0008) return; q.u = t; var a = d.a, b = d.b, x = mez(a[0], b[0], t), y = mez(a[1], b[1], t), s = q.el.style;
          if (d.h && q.pin) { var lar = Math.max(0, q.el.scrollWidth - q.pin.clientWidth); x = (b[0] < a[0] ? -t : t - 1) * lar; } else if (chico()) { x *= .4; }
          s.transform = 'translate3d(' + x.toFixed(1) + 'px,' + y.toFixed(1) + 'px,0) scale(' + mez(a[2], b[2], t).toFixed(4) + ') rotate(' + mez(a[3], b[3], t).toFixed(2) + 'deg)'; if (a[4] !== b[4]) s.opacity = mez(a[4], b[4], t).toFixed(3);
        }); };
        var pide = function () { if (!tkm) { tkm = 1; win.requestAnimationFrame(paso); } }; win.addEventListener('scroll', pide, { passive: true }); win.addEventListener('resize', pide); paso();
      }
    }
    /* palabra de acento: se subraya o se pinta al aparecer */
    if (!o.edit && !reduce && win.IntersectionObserver && /fx-acc-/.test(body.className)) {
      var ao = new win.IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('acv'); ao.unobserve(e.target); } }); }, { threshold: 0.6 }); $$('h1 em,h2 em').forEach(function (m) { ao.observe(m); });
    }

    /* panel con lista: el elemento activo muestra su foto */
    $$('[data-switch]').forEach(function (b) {
      if (b.__sw) return; b.__sw = 1; var L = [].slice.call(b.querySelectorAll('.ppi')), M = [].slice.call(b.querySelectorAll('.ppm .pm'));
      var set = function (i) { L.forEach(function (n, k) { n.classList.toggle('on', k === i); if (n.tagName === 'BUTTON') n.setAttribute('aria-pressed', k === i); }); M.forEach(function (n, k) { n.classList.toggle('on', k === i); }); };
      L.forEach(function (n, i) { n.addEventListener('click', function () { set(i); }); n.addEventListener('focus', function () { set(i); }); n.addEventListener('pointerenter', function (e) { if (e.pointerType === 'mouse') set(i); }); });
    });
    /* índice fijo: marca la foto que se está viendo */
    $$('[data-spy]').forEach(function (b) {
      if (b.__spy || !win.IntersectionObserver) return; b.__spy = 1; var L = [].slice.call(b.querySelectorAll('li')), G = [].slice.call(b.querySelectorAll('figure'));
      var ob = new win.IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { var i = G.indexOf(e.target); L.forEach(function (n, k) { n.classList.toggle('on', k === i); }); } }); }, { rootMargin: '-45% 0px -45% 0px' }); G.forEach(function (g) { ob.observe(g); });
    });
    $$('[data-pausa]').forEach(function (b) { if (b.__pa) return; b.__pa = 1; b.addEventListener('click', function () { var s = b.closest('section').classList.toggle('quieto'); b.setAttribute('aria-pressed', s); b.textContent = s ? 'Reanudar' : 'Pausar'; }); });
    /* reserva en ticket: arma el mensaje y lo abre en WhatsApp o email */
    $$('[data-ticket]').forEach(function (fm) {
      if (o.edit || fm.__tk) return; fm.__tk = 1; var dd = fm.elements.d, t0 = new Date(); if (dd) dd.min = t0.getFullYear() + '-' + pad(t0.getMonth() + 1) + '-' + pad(t0.getDate());
      fm.addEventListener('submit', function (e) {
        e.preventDefault(); var v = fm.elements, d = v.d.value.split('-').reverse().join('/'), st = fm.querySelector('.pte'), w = fm.getAttribute('data-wa'), em = fm.getAttribute('data-em');
        var tx = 'Hola! Quiero reservar en ' + fm.getAttribute('data-name') + ' el ' + d + ' a las ' + v.h.value + '. ' + fm.getAttribute('data-campo') + ': ' + v.o.value + '. Nombre: ' + v.n.value + '.';
        if (w) { win.open('https://wa.me/' + w + '?text=' + encodeURIComponent(tx)); st.textContent = 'Abrimos WhatsApp con tu pedido. Falta enviarlo.'; } else if (em) { win.location.href = 'mailto:' + em + '?subject=' + encodeURIComponent('Reserva') + '&body=' + encodeURIComponent(tx); st.textContent = 'Abrimos tu correo con el pedido. Falta enviarlo.'; } else st.textContent = 'Este sitio todavía no tiene un contacto cargado.';
      });
    });
    /* entradas: títulos desde una máscara y fotos con cortina */
    if (!o.edit && !reduce && win.IntersectionObserver) {
      var ent = [], bc = body.classList;
      if (bc.contains('fx-title-mask')) $$('h1,h2').forEach(function (h) {
        if (h.classList.contains('sp') || h.closest('.scene,.cart') || h.querySelector('.wm')) return; var k = 0;
        var cut = function (n) { [].slice.call(n.childNodes).forEach(function (c) { if (c.nodeType === 1) return cut(c); if (c.nodeType !== 3) return; var fr = doc.createDocumentFragment(); c.nodeValue.split(/(\s+)/).forEach(function (w) { if (!w) return; if (/^\s+$/.test(w)) { fr.appendChild(doc.createTextNode(' ')); return; } var s = doc.createElement('span'), i = doc.createElement('i'); s.className = 'wm'; i.style.setProperty('--w', k++); i.textContent = w; s.appendChild(i); fr.appendChild(s); }); n.replaceChild(fr, c); }); };
        cut(h); ent.push(h);
      });
      if (bc.contains('fx-img-cortina')) $$('.pm').forEach(function (m) { if (m.closest('.pmw,.ppm,.grp,.lbf,.mur,.hcf,.coc,.lsp,.pfr,.pcv,.hpc,.ptr,[aria-hidden=true]') || !m.querySelector('img')) return; m.classList.add('rvx'); ent.push(m); });
      if (ent.length) { var eo = new win.IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('ent'); eo.unobserve(e.target); } }); }, { threshold: 0, rootMargin: win.innerWidth < 821 ? '0px 0px 12% 0px' : '0px' }); ent.forEach(function (n) { eo.observe(n); }); }
    }

    /* escenas animadas: números que ruedan, palabras que rotan, dock con zoom */
    $$('[data-od]').forEach(function (el) { if (o.edit || reduce || !win.IntersectionObserver) { el.classList.add('go'); return; } var iq = new win.IntersectionObserver(function (es) { if (es[0].isIntersecting) { el.classList.add('go'); iq.disconnect(); } }, { threshold: 0.4 }); iq.observe(el); });
    $$('[data-cycle]').forEach(function (el) { var k = [].slice.call(el.children), n = 0, hv = 0; if (k.length < 2) return; el.addEventListener('mouseenter', function () { hv = 1; }); el.addEventListener('mouseleave', function () { hv = 0; }); win.setInterval(function () { if (hv || doc.hidden) return; var pv = n; n = (n + 1) % k.length; k.forEach(function (c, i) { c.classList.toggle('on', i === n); c.classList.toggle('off', i === pv); }); }, 2400); });
    $$('[data-dock]').forEach(function (dk) {
      var it = [].slice.call(dk.children);
      dk.addEventListener('pointermove', function (e) { it.forEach(function (c) { var r = c.getBoundingClientRect(), d = e.clientX - (r.left + r.width / 2); c.style.setProperty('--s', (1 + 0.95 * Math.exp(-(d * d) / 9000)).toFixed(3)); }); });
      dk.addEventListener('pointerleave', function () { it.forEach(function (c) { c.style.removeProperty('--s'); }); });
    });

    /* cuenta regresiva (un solo temporizador por documento) */
    var tickCd = function () { $$('[data-countdown]').forEach(function (el) { var d = Math.max(0, new Date(el.getAttribute('data-countdown')).getTime() - Date.now()), v = [Math.floor(d / 864e5), Math.floor(d / 36e5) % 24, Math.floor(d / 6e4) % 60, Math.floor(d / 1e3) % 60]; [].forEach.call(el.querySelectorAll('b'), function (b, i) { b.textContent = pad(v[i]); }); }); };
    if (!doc.__cd) doc.__cd = win.setInterval(tickCd, 1000); tickCd();

    /* scroll: paralaje, zoom, cambio de fondo, barra de lectura */
    doc.__fxEls = $$('[data-fx]');
    doc.__pins = $$('[data-pin],[data-prog]');
    if (!doc.__sc) {
      doc.__sc = 1; var tk = 0, bar = null, ly = 0;
      var sc = function () {
        var vh = win.innerHeight, shifted = false, sy = win.scrollY; body.classList.toggle('scrolled', sy > 60);
        if (!o.edit && Math.abs(sy - ly) > 6) { var ae = doc.activeElement; body.classList.toggle('navhid', sy > ly && sy > 420 && !doc.querySelector('.links.open') && !(ae && ae.closest && ae.closest('.nav'))); ly = sy; }
        (doc.__fxEls || []).forEach(function (s) { var r = s.getBoundingClientRect(); if (r.bottom < -vh || r.top > vh * 2) return; s.style.setProperty('--p', Math.max(0, Math.min(1, (vh - r.top) / (vh + r.height))).toFixed(3)); if (s.getAttribute('data-fx') === 'bgshift' && r.top < vh * 0.6 && r.bottom > vh * 0.4) shifted = true; });
        (doc.__pins || []).forEach(function (s) { var r = s.getBoundingClientRect(); if (r.bottom < -300 || r.top > vh + 300) return; var v = s.hasAttribute('data-pin') ? -r.top / Math.max(1, r.height - vh) : (vh - r.top) / (vh + r.height); s.style.setProperty('--p', Math.max(0, Math.min(1, v)).toFixed(4)); });
        if (!o.edit) {
          body.classList.toggle('shifted', shifted);
          if (body.classList.contains('fx-progress-on')) { if (!bar) { bar = doc.createElement('div'); bar.className = 'pbar'; body.appendChild(bar); } var h = root.scrollHeight - vh; bar.style.transform = 'scaleX(' + (h > 0 ? win.scrollY / h : 0) + ')'; }
        }
      };
      win.addEventListener('scroll', function () { if (!tk) { tk = 1; win.requestAnimationFrame(function () { tk = 0; sc(); }); } }, { passive: true });
      win.addEventListener('resize', sc); doc.__scf = sc;
    }
    if (doc.__scf) doc.__scf();

    /* interacciones con el cursor (una sola vez por documento) */
    if (!doc.__hv) {
      doc.__hv = 1;
      doc.addEventListener('pointermove', function (e) {
        var t = e.target; if (!t || !t.closest) return; var cl = body.classList, card = t.closest('.card,.prod,.plan');
        if (card) { var r = card.getBoundingClientRect(); if (cl.contains('fx-card-tilt')) { card.style.setProperty('--ry', ((e.clientX - r.left) / r.width - 0.5) * 14 + 'deg'); card.style.setProperty('--rx', -((e.clientY - r.top) / r.height - 0.5) * 14 + 'deg'); } if (cl.contains('fx-card-spot')) { card.style.setProperty('--mx', e.clientX - r.left + 'px'); card.style.setProperty('--my', e.clientY - r.top + 'px'); } }
        var b = t.closest('.btn'); if (b && cl.contains('fx-btn-magnetic')) { var q = b.getBoundingClientRect(); b.style.transform = 'translate(' + (e.clientX - q.left - q.width / 2) * 0.25 + 'px,' + (e.clientY - q.top - q.height / 2) * 0.35 + 'px)'; }
      });
      doc.addEventListener('pointerleave', function (e) { var c = e.target; if (c && c.classList && c.matches('.card,.prod,.plan,.btn')) { c.style.removeProperty('--rx'); c.style.removeProperty('--ry'); if (c.classList.contains('btn')) c.style.transform = ''; } }, true);
      doc.addEventListener('click', function (e) { var b = e.target.closest && e.target.closest('[data-vtoggle]'); if (b) { var v = b.parentNode.querySelector('video'); if (v) { if (v.paused) { v.play(); b.textContent = '❚❚'; } else { v.pause(); b.textContent = '▶'; } } } });
    }

    /* cursor, carga de página (solo web publicada) */
    if (!o.edit && !reduce && !doc.__cur) {
      doc.__cur = 1; var cl = body.classList;
      if (cl.contains('fx-cursor-glow')) { var gl = doc.createElement('div'); gl.className = 'cur-glow'; body.appendChild(gl); doc.addEventListener('pointermove', function (e) { gl.style.transform = 'translate(' + e.clientX + 'px,' + e.clientY + 'px)'; }); }
      if (cl.contains('fx-cursor-dot')) { var dt = doc.createElement('div'), rg = doc.createElement('div'); dt.className = 'cur-dot'; rg.className = 'cur-ring'; body.appendChild(rg); body.appendChild(dt); var mx = 0, my = 0, rx = 0, ry = 0; doc.addEventListener('pointermove', function (e) { mx = e.clientX; my = e.clientY; dt.style.transform = 'translate(' + mx + 'px,' + my + 'px)'; }); (function lp() { rx += (mx - rx) * 0.16; ry += (my - ry) * 0.16; rg.style.transform = 'translate(' + rx + 'px,' + ry + 'px)'; win.requestAnimationFrame(lp); })(); }
      if (cl.contains('fx-cursor-spot')) { var sp = doc.createElement('div'); sp.className = 'cur-spot'; body.appendChild(sp); doc.addEventListener('pointermove', function (e) { sp.style.setProperty('--cx', e.clientX + 'px'); sp.style.setProperty('--cy', e.clientY + 'px'); }); }
      if (cl.contains('fx-intro-count')) { var ov = doc.createElement('div'), nn = 0; ov.className = 'curtain cnt'; ov.innerHTML = '<b>0</b>%'; body.appendChild(ov); var iv3 = win.setInterval(function () { nn += 3 + Math.floor(Math.random() * 6); if (nn >= 100) { nn = 100; win.clearInterval(iv3); win.setTimeout(function () { ov.classList.add('out'); win.setTimeout(function () { ov.remove(); }, 1000); }, 250); } ov.firstChild.textContent = nn; }, 60); }
      if (cl.contains('fx-intro-curtain')) { var cu = doc.createElement('div'); cu.className = 'curtain'; cu.textContent = doc.title.split(' | ')[0]; body.appendChild(cu); cu.addEventListener('animationend', function () { cu.remove(); }); }
    }
  })(document,{edit:false});