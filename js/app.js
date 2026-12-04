/* =========================================================
   UI: languages (FR / EN / AR), day-night theme, reveal,
   counters, scroll energy bar, real-photo motion (parallax,
   horizontal gallery)
   ========================================================= */
(() => {
  const DICT = {
    fr: {
      'nav.home': 'Accueil', 'nav.f1': 'Formule 1', 'nav.bikes': 'Moto', 'nav.gallery': 'Galerie', 'nav.play': 'Jouer', 'nav.events': 'Événements',
      'hero.kicker': 'Énergie • Performance • Aventure',
      'hero.title': "L'énergie qui <em>donne</em> des ailes",
      'hero.text': "Des circuits de Formule 1 aux sauts de motocross, chaque instant mérite un coup de boost. Vivez l'expérience en 3D, légère et fluide.",
      'hero.cta': 'Découvrir la course', 'hero.cta2': 'Jouer avec la gravité',
      'hero.flavor': 'Choisis ta saveur', 'hero.hint': 'Fais glisser pour tourner la canette',
      'cine.kicker': 'Course réelle',
      'cine.title': 'Des pixels <em>au bitume</em>',
      'cine.text': "Derrière chaque image, il y a de vrais pilotes, de vrais circuits et des millièmes de seconde qui font la différence.",
      'f1.title': 'Une vitesse à <em>couper</em> le souffle',
      'f1.text': 'Fais défiler pour tourner autour de la voiture, puis appuie sur Boost. Passe en mode nuit pour une course sous les projecteurs.',
      'f1.boost': 'Boost !',
      'f1.s1': 'km/h en vitesse max', 'f1.s2': 's de 0 à 100 km/h', 'f1.s3': 'chevaux de puissance', 'f1.s4': 's : pit stop le plus rapide 2024',
      'bikes.title': 'Au-dessus du sol… <em>et</em> des attentes',
      'bikes.text': 'Le motocross et le freestyle défient la gravité à chaque saut. Appuie sur le bouton pour un backflip.',
      'bikes.f1': 'Des sauts de plus de 20 mètres',
      'bikes.f2': 'Des figures au millimètre près',
      'bikes.f3': "Des athlètes au bord de l'aventure",
      'bikes.trick': 'Fais un trick !',
      'gal.kicker': 'Galerie', 'gal.title': 'Moments <em>réels</em>',
      'gal.g1': 'Plein gaz au Grand Prix des Pays-Bas', 'gal.g2': 'La RB19, monoplace dominatrice', 'gal.g3': 'Figure aérienne en freestyle',
      'gal.g4': 'Le garage avant la course', 'gal.g5': 'Virage serré en motocross', 'gal.g6': 'Le carburant des champions',
      'gal.g7': 'La RB20 exposée à Suzuka', 'gal.g8': 'Cliff diving au Wolfgangsee',
      'play.kicker': 'Expérience interactive',
      'play.title': 'Joue avec la <em>gravité</em>',
      'play.text': "Clique pour faire tomber une canette, attrape-la et lance-la, ou active l'apesanteur comme un saut depuis la stratosphère.",
      'play.zerog': '🚀 Zéro G', 'play.shake': '🫨 Secouer', 'play.clear': '🧹 Effacer',
      'ev.kicker': "L'univers rouge", 'ev.title': 'Des événements <em>inoubliables</em>',
      'ev.c1t': 'Formule 1', 'ev.c1': 'Précision technique et plus de 350 km/h sur les plus grands circuits.',
      'ev.c2t': 'Freestyle Motocross', 'ev.c2': 'Des sauts fous et des figures qui défient la physique.',
      'ev.c3t': 'Cliff Diving', 'ev.c3': 'Chute libre de 27 mètres vers l’eau, avec élégance.',
      'ev.c4t': 'Motocross', 'ev.c4': 'Boue, vitesse et virages serrés devant des milliers de fans.',
      'final.title': 'Prêt à <em>décoller</em> ?',
      'final.text': "L'énergie n'est pas qu'une boisson, c'est un style de vie. Fonce, et vole plus haut.",
      'final.cta': 'Revenir en haut ↑',
      'footer': 'Concept publicitaire non officiel — à but pédagogique uniquement.',
      'credits': 'Crédits photos'
    },
    en: {
      'nav.home': 'Home', 'nav.f1': 'Formula 1', 'nav.bikes': 'Bikes', 'nav.gallery': 'Gallery', 'nav.play': 'Play', 'nav.events': 'Events',
      'hero.kicker': 'Energy • Performance • Adventure',
      'hero.title': 'Energy that <em>gives</em> you wings',
      'hero.text': 'From Formula 1 circuits to motocross jumps, every moment deserves a boost. Live the experience in smooth, lightweight 3D.',
      'hero.cta': 'Discover the race', 'hero.cta2': 'Play with gravity',
      'hero.flavor': 'Pick your flavour', 'hero.hint': 'Drag to spin the can',
      'cine.kicker': 'Real racing',
      'cine.title': 'From pixels <em>to asphalt</em>',
      'cine.text': 'Behind every image there are real drivers, real circuits and thousandths of a second that make the difference.',
      'f1.title': 'Breathtaking <em>speed</em>',
      'f1.text': 'Scroll to orbit around the car, then hit Boost. Switch to night mode for a race under the floodlights.',
      'f1.boost': 'Boost!',
      'f1.s1': 'km/h top speed', 'f1.s2': 's from 0 to 100 km/h', 'f1.s3': 'horsepower', 'f1.s4': 's: fastest pit stop 2024',
      'bikes.title': 'Above the ground… <em>and</em> expectations',
      'bikes.text': 'Motocross and freestyle defy gravity with every jump. Hit the button for a backflip.',
      'bikes.f1': 'Jumps of more than 20 metres',
      'bikes.f2': 'Tricks with millimetre precision',
      'bikes.f3': 'Athletes living on the edge',
      'bikes.trick': 'Do a trick!',
      'gal.kicker': 'Gallery', 'gal.title': '<em>Real</em> moments',
      'gal.g1': 'Flat out at the Dutch Grand Prix', 'gal.g2': 'The record-breaking RB19', 'gal.g3': 'Freestyle in mid-air',
      'gal.g4': 'The garage before the race', 'gal.g5': 'Tight motocross corner', 'gal.g6': 'Fuel for champions',
      'gal.g7': 'The RB20 on display in Suzuka', 'gal.g8': 'Cliff diving at Wolfgangsee',
      'play.kicker': 'Interactive experience',
      'play.title': 'Play with <em>gravity</em>',
      'play.text': 'Click to drop a can, grab it and throw it, or switch on zero gravity like a jump from the edge of space.',
      'play.zerog': '🚀 Zero G', 'play.shake': '🫨 Shake', 'play.clear': '🧹 Clear',
      'ev.kicker': 'The red universe', 'ev.title': '<em>Unforgettable</em> events',
      'ev.c1t': 'Formula 1', 'ev.c1': 'Engineering precision and over 350 km/h on the greatest circuits.',
      'ev.c2t': 'Freestyle Motocross', 'ev.c2': 'Wild jumps and tricks that defy physics.',
      'ev.c3t': 'Cliff Diving', 'ev.c3': 'A 27-metre free fall into the water, with pure elegance.',
      'ev.c4t': 'Motocross', 'ev.c4': 'Mud, speed and tight corners in front of thousands of fans.',
      'final.title': 'Ready to <em>take off</em>?',
      'final.text': "Energy isn't just a drink, it's a way of life. Go for it, and fly higher.",
      'final.cta': 'Back to top ↑',
      'footer': 'Unofficial advertising concept — for educational purposes only.',
      'credits': 'Photo credits'
    },
    ar: {
      'nav.home': 'الرئيسية', 'nav.f1': 'الفورمولا 1', 'nav.bikes': 'الدراجات', 'nav.gallery': 'المعرض', 'nav.play': 'العب', 'nav.events': 'الأحداث',
      'hero.kicker': 'طاقة • أداء • مغامرة',
      'hero.title': 'طاقة <em>تمنحك</em> أجنحة',
      'hero.text': 'من حلبات الفورمولا 1 إلى قفزات الموتوكروس، كل لحظة تحتاج إلى دفعة إضافية. عِش التجربة بتفاعل ثلاثي الأبعاد خفيف وسلس.',
      'hero.cta': 'اكتشف السباق', 'hero.cta2': 'العب مع الجاذبية',
      'hero.flavor': 'اختر نكهتك', 'hero.hint': 'اسحب العلبة لتدويرها',
      'cine.kicker': 'سباق حقيقي',
      'cine.title': 'من الشاشة <em>إلى الحلبة</em>',
      'cine.text': 'خلف كل صورة سائقون حقيقيون وحلبات حقيقية وأجزاء من الثانية تصنع الفرق.',
      'f1.title': 'سرعة <em>تخطف</em> الأنفاس',
      'f1.text': 'مرّر الصفحة لتدور الكاميرا حول السيارة واضغط على زر التسارع. فعّل الوضع الليلي لسباق تحت الأضواء.',
      'f1.boost': 'تسارع!',
      'f1.s1': 'كم في الساعة كسرعة قصوى', 'f1.s2': 'ثانية من 0 إلى 100', 'f1.s3': 'حصان من القوة', 'f1.s4': 'ثانية: أسرع توقف صيانة 2024',
      'bikes.title': 'فوق الأرض… <em>وفوق</em> التوقعات',
      'bikes.text': 'الموتوكروس والفريستايل يتحديان الجاذبية في كل قفزة. اضغط على الزر لتنفيذ حركة "باك فليب".',
      'bikes.f1': 'قفزات تتجاوز 20 مترًا في الهواء',
      'bikes.f2': 'حركات بهلوانية بدقة ميليمترية',
      'bikes.f3': 'رياضيون يعيشون على حافة المغامرة',
      'bikes.trick': 'نفّذ حركة!',
      'gal.kicker': 'المعرض', 'gal.title': 'لحظات <em>حقيقية</em>',
      'gal.g1': 'بأقصى سرعة في جائزة هولندا الكبرى', 'gal.g2': 'سيارة RB19 القياسية', 'gal.g3': 'حركة فريستايل في الهواء',
      'gal.g4': 'المرآب قبل السباق', 'gal.g5': 'منعطف حاد في الموتوكروس', 'gal.g6': 'وقود الأبطال',
      'gal.g7': 'سيارة RB20 معروضة في سوزوكا', 'gal.g8': 'الغطس من المنحدرات في فولفغانغزي',
      'play.kicker': 'تجربة تفاعلية',
      'play.title': 'العب مع <em>الجاذبية</em>',
      'play.text': 'انقر لإسقاط علبة، اسحبها وارمها، أو فعّل انعدام الجاذبية مثل قفزة من حافة الفضاء.',
      'play.zerog': '🚀 انعدام الجاذبية', 'play.shake': '🫨 هزّ', 'play.clear': '🧹 مسح',
      'ev.kicker': 'العالم الأحمر', 'ev.title': 'أحداث <em>لا تُنسى</em>',
      'ev.c1t': 'سباقات الفورمولا 1', 'ev.c1': 'دقة هندسية وسرعة تتجاوز 350 كم في الساعة على أشهر الحلبات.',
      'ev.c2t': 'الموتوكروس الحر', 'ev.c2': 'قفزات خيالية وحركات تتحدى قوانين الفيزياء.',
      'ev.c3t': 'الغطس من المنحدرات', 'ev.c3': 'سقوط حر من 27 مترًا نحو الماء بأناقة تامة.',
      'ev.c4t': 'الموتوكروس', 'ev.c4': 'وحل وسرعة ومنعطفات حادة أمام آلاف المشجعين.',
      'final.title': 'جاهز <em>للانطلاق</em>؟',
      'final.text': 'الطاقة ليست مشروبًا فقط، بل أسلوب حياة. انطلق، وحلّق أعلى.',
      'final.cta': 'عُد إلى البداية ↑',
      'footer': 'مشروع إعلاني مفهومي غير رسمي — لأغراض تعليمية فقط.',
      'credits': 'حقوق الصور'
    }
  };

  const root = document.documentElement;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const store = {
    get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  };

  /* ---------- language ---------- */
  const langBtns = [...document.querySelectorAll('.lang-switch [data-lang]')];
  function setLang(lang) {
    const d = DICT[lang] || DICT.fr;
    root.lang = lang;
    root.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const v = d[el.dataset.i18n];
      if (v !== undefined) el.innerHTML = v;
    });
    langBtns.forEach(b => b.classList.toggle('on', b.dataset.lang === lang));
    store.set('rb-lang', lang);
  }
  const nav0 = (navigator.language || 'fr').slice(0, 2);
  setLang(store.get('rb-lang') || (DICT[nav0] ? nav0 : 'fr'));
  langBtns.forEach(b => b.addEventListener('click', () => setLang(b.dataset.lang)));

  /* ---------- day / night ---------- */
  document.getElementById('themeBtn').addEventListener('click', () => {
    const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
    root.dataset.theme = next;
    store.set('rb-theme', next);
    window.dispatchEvent(new Event('themechange'));
  });

  /* ---------- reveal + counters ---------- */
  const animateCount = el => {
    const target = parseFloat(el.dataset.count);
    const dec = parseInt(el.dataset.dec || 0, 10);
    const plus = el.dataset.plus ? '+' : '';
    const t0 = performance.now(), dur = 1400;
    const tick = now => {
      const p = Math.min((now - t0) / dur, 1);
      const e = 1 - Math.pow(1 - p, 3);
      el.textContent = (target * e).toFixed(dec) + (p === 1 ? plus : '');
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  };
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      e.target.classList.add('in');
      e.target.querySelectorAll('[data-count]').forEach(animateCount);
      io.unobserve(e.target);
    });
  }, { threshold: 0.15 });
  document.querySelectorAll('.reveal').forEach(el => io.observe(el));

  /* ---------- scroll-driven effects (one rAF per scroll) ---------- */
  const bar = document.getElementById('energy');
  const nav = document.getElementById('nav');
  const links = [...document.querySelectorAll('.links a')];
  const sections = links.map(a => document.querySelector(a.getAttribute('href')));
  const cine = document.getElementById('cine');
  const cineImg = document.getElementById('cineImg');
  const gallery = document.getElementById('gallery');
  const galTrack = document.getElementById('galTrack');
  const galBar = document.getElementById('galBar');
  const galImgs = [...galTrack.querySelectorAll('img')];
  const parallax = [...document.querySelectorAll('[data-parallax]')];
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  let lastY = scrollY, ticking = false;

  function onScroll() {
    ticking = false;
    const y = scrollY, vh = innerHeight;
    const max = document.documentElement.scrollHeight - vh;
    bar.style.transform = `scaleX(${max > 0 ? y / max : 0})`;
    nav.classList.toggle('hide', y > lastY && y > 300 && !nav.classList.contains('open'));
    lastY = y;
    let idx = 0;
    sections.forEach((s, i) => { if (s && s.getBoundingClientRect().top < vh * 0.4) idx = i; });
    links.forEach((a, i) => a.classList.toggle('on', i === idx));

    if (reduce) return;

    // cinematic photo: drifts sideways + slow zoom as you scroll
    const cr = cine.getBoundingClientRect();
    if (cr.bottom > 0 && cr.top < vh) {
      const p = clamp((vh - cr.top) / (vh + cr.height), 0, 1);
      cineImg.style.transform = `translate3d(${(0.5 - p) * 8}%, ${(p - 0.5) * 6}%, 0) scale(${1.15 + p * 0.12})`;
    }

    // horizontal gallery: vertical scroll → horizontal travel
    const gr = gallery.getBoundingClientRect();
    if (gr.bottom > 0 && gr.top < vh) {
      const p = clamp(-gr.top / (gr.height - vh), 0, 1);
      const dist = galTrack.scrollWidth - innerWidth;
      galTrack.style.transform = `translate3d(${-p * Math.max(dist, 0)}px,0,0)`;
      galBar.style.transform = `scaleX(${p})`;
      galImgs.forEach(img => {
        const r = img.parentElement.getBoundingClientRect();
        const c = (r.left + r.width / 2) / innerWidth - 0.5;     // -0.5 … 0.5
        img.style.transform = `translate3d(${-c * 10}%,0,0)`;
      });
    }

    // floating photos
    parallax.forEach(el => {
      const r = el.getBoundingClientRect();
      const c = (r.top + r.height / 2 - vh / 2);
      el.style.transform = `translate3d(0, ${c * parseFloat(el.dataset.parallax)}px, 0)`;
    });
  }
  /* ---------- mobile menu (burger) ---------- */
  const menuBtn = document.getElementById('menuBtn');
  const setMenu = open => {
    nav.classList.toggle('open', open);
    if (open) nav.classList.remove('hide');
    menuBtn.setAttribute('aria-expanded', open);
  };
  menuBtn.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
  links.forEach(a => a.addEventListener('click', () => setMenu(false)));
  document.addEventListener('click', e => { if (!nav.contains(e.target)) setMenu(false); });
  addEventListener('keydown', e => { if (e.key === 'Escape') setMenu(false); });
  addEventListener('resize', () => { if (innerWidth > 1100) setMenu(false); });

  const req = () => { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } };
  addEventListener('scroll', req, { passive: true });
  addEventListener('resize', req);
  onScroll();

  /* ---------- flavor chips ---------- */
  document.getElementById('flavors').addEventListener('click', e => {
    const chip = e.target.closest('[data-flavor]');
    if (!chip) return;
    document.querySelectorAll('#flavors .chip').forEach(c => c.classList.toggle('active', c === chip));
    root.dataset.flavor = chip.dataset.flavor;
    window.dispatchEvent(new CustomEvent('flavor', { detail: chip.dataset.flavor }));
  });
})();
