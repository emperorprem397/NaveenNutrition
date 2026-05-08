/* ============================================================
   AI SUPPLEMENT ADVISOR — Naveen Nutrition
   Fully self-contained. Injects own HTML + CSS.
   Bottom-RIGHT corner. Dark/Blue theme.
   ============================================================ */

(function () {

  // ── INJECT CSS ──────────────────────────────────────────────
  const css = `
    #nn-bot-fab {
      position: fixed !important;
      bottom: 100px !important;
      right: 24px !important;
      z-index: 2147483640 !important;
      display: flex !important;
      align-items: center !important;
      gap: 10px !important;
      background: linear-gradient(135deg,#1E90FF,#0066cc) !important;
      color: #fff !important;
      border: none !important;
      border-radius: 50px !important;
      padding: 11px 18px 11px 13px !important;
      cursor: pointer !important;
      box-shadow: 0 6px 24px rgba(30,144,255,0.45) !important;
      font-family: 'Segoe UI', sans-serif !important;
      animation: nnBotBounce 1s ease 3s both !important;
      max-width: 220px !important;
    }
    #nn-bot-fab:hover { transform: translateY(-2px) !important; box-shadow: 0 10px 28px rgba(30,144,255,0.55) !important; }
    #nn-bot-fab .nn-fab-emoji { font-size: 22px !important; flex-shrink: 0 !important; }
    #nn-bot-fab .nn-fab-txt { display: flex !important; flex-direction: column !important; line-height: 1.25 !important; }
    #nn-bot-fab .nn-fab-title { font-size: 13px !important; font-weight: 700 !important; letter-spacing: 0.3px !important; }
    #nn-bot-fab .nn-fab-sub { font-size: 10px !important; opacity: 0.85 !important; }
    #nn-bot-fab .nn-fab-x { margin-left: auto !important; font-size: 18px !important; opacity: 0.7 !important; padding: 0 2px !important; line-height: 1 !important; }
    #nn-bot-fab .nn-fab-x:hover { opacity: 1 !important; }

    #nn-bot-panel {
      position: fixed !important;
      bottom: 100px !important;
      right: 24px !important;
      z-index: 2147483641 !important;
      width: 340px !important;
      max-height: 570px !important;
      background: #0a0f1e !important;
      border-radius: 16px !important;
      box-shadow: 0 20px 60px rgba(0,0,0,0.5), 0 0 0 1px rgba(30,144,255,0.3) !important;
      display: none !important;
      flex-direction: column !important;
      overflow: hidden !important;
      font-family: 'Segoe UI', sans-serif !important;
    }
    #nn-bot-panel.nn-open { display: flex !important; animation: nnSlideUp 0.3s ease !important; }

    .nn-head {
      background: linear-gradient(135deg,#1E90FF,#0055bb) !important;
      padding: 14px 16px !important;
      display: flex !important;
      align-items: center !important;
      justify-content: space-between !important;
      flex-shrink: 0 !important;
    }
    .nn-head-left { display: flex !important; align-items: center !important; gap: 10px !important; }
    .nn-head-emoji { font-size: 28px !important; }
    .nn-head-name { font-size: 15px !important; color: #fff !important; font-weight: 700 !important; letter-spacing: 0.3px !important; line-height: 1.2 !important; }
    .nn-head-status { font-size: 10px !important; color: rgba(255,255,255,0.75) !important; display: flex !important; align-items: center !important; gap: 4px !important; }
    .nn-head-dot { width: 7px !important; height: 7px !important; background: #4cff7a !important; border-radius: 50% !important; display: inline-block !important; animation: nnBlink 1.5s infinite !important; }
    .nn-close-btn {
      background: rgba(255,255,255,0.2) !important;
      border: none !important;
      color: #fff !important;
      width: 30px !important;
      height: 30px !important;
      border-radius: 50% !important;
      cursor: pointer !important;
      font-size: 15px !important;
      display: flex !important;
      align-items: center !important;
      justify-content: center !important;
      flex-shrink: 0 !important;
    }
    .nn-close-btn:hover { background: rgba(255,255,255,0.35) !important; }

    .nn-body {
      flex: 1 !important;
      overflow-y: auto !important;
      padding: 14px 12px !important;
      display: flex !important;
      flex-direction: column !important;
      gap: 10px !important;
      background: #080d1a !important;
      min-height: 200px !important;
      max-height: 280px !important;
    }
    .nn-body::-webkit-scrollbar { width: 3px !important; }
    .nn-body::-webkit-scrollbar-thumb { background: #1E90FF !important; border-radius: 2px !important; }

    .nn-msg { display: flex !important; gap: 8px !important; align-items: flex-end !important; animation: nnMsgIn 0.25s ease !important; }
    .nn-msg.nn-user { flex-direction: row-reverse !important; }
    .nn-bubble {
      max-width: 82% !important;
      padding: 9px 13px !important;
      border-radius: 14px !important;
      font-size: 13px !important;
      line-height: 1.55 !important;
      color: #eee !important;
    }
    .nn-msg.nn-bot .nn-bubble { background: #141c2e !important; border-bottom-left-radius: 3px !important; }
    .nn-msg.nn-user .nn-bubble { background: #1E90FF !important; color: #fff !important; border-bottom-right-radius: 3px !important; }
    .nn-mic { font-size: 18px !important; flex-shrink: 0 !important; }

    .nn-typing { display: flex !important; gap: 4px !important; align-items: center !important; padding: 10px 13px !important; background: #141c2e !important; border-radius: 14px !important; border-bottom-left-radius: 3px !important; width: fit-content !important; }
    .nn-typing span { width: 7px !important; height: 7px !important; background: #1E90FF !important; border-radius: 50% !important; animation: nnDot 1.2s infinite !important; }
    .nn-typing span:nth-child(2) { animation-delay: 0.2s !important; }
    .nn-typing span:nth-child(3) { animation-delay: 0.4s !important; }

    .nn-opts {
      padding: 10px 12px !important;
      display: flex !important;
      flex-wrap: wrap !important;
      gap: 7px !important;
      background: #0a0f1e !important;
      border-top: 1px solid rgba(30,144,255,0.15) !important;
      min-height: 54px !important;
      flex-shrink: 0 !important;
    }
    .nn-opt {
      background: #141c2e !important;
      border: 1.5px solid rgba(30,144,255,0.2) !important;
      color: #aac4e0 !important;
      padding: 7px 13px !important;
      border-radius: 20px !important;
      font-size: 12px !important;
      font-weight: 500 !important;
      cursor: pointer !important;
      transition: all 0.2s !important;
      font-family: 'Segoe UI', sans-serif !important;
    }
    .nn-opt:hover, .nn-opt.nn-picked { background: #1E90FF !important; color: #fff !important; border-color: #1E90FF !important; }

    .nn-result-card {
      background: #0d1628 !important;
      border: 1.5px solid rgba(30,144,255,0.3) !important;
      border-radius: 10px !important;
      padding: 12px !important;
    }
    .nn-rc-top-tag { display: inline-block !important; background: #1E90FF !important; color: #fff !important; font-size: 9px !important; font-weight: 700 !important; letter-spacing: 1px !important; padding: 2px 8px !important; border-radius: 3px !important; margin-bottom: 6px !important; }
    .nn-rc-brand { font-size: 9px !important; color: #1E90FF !important; font-weight: 700 !important; letter-spacing: 1.5px !important; text-transform: uppercase !important; }
    .nn-rc-name { font-size: 14px !important; font-weight: 700 !important; color: #fff !important; margin: 3px 0 5px !important; }
    .nn-rc-why { font-size: 11px !important; color: #8aa0bb !important; line-height: 1.6 !important; margin-bottom: 8px !important; }
    .nn-rc-price { font-size: 13px !important; font-weight: 700 !important; color: #fff !important; margin-bottom: 8px !important; }
    .nn-rc-price del { color: #445566 !important; font-weight: 400 !important; font-size: 11px !important; margin-right: 4px !important; }
    .nn-rc-order {
      display: inline-flex !important;
      align-items: center !important;
      gap: 5px !important;
      background: #25D366 !important;
      color: #fff !important;
      padding: 7px 14px !important;
      border-radius: 5px !important;
      font-size: 11px !important;
      font-weight: 700 !important;
      text-decoration: none !important;
    }
    .nn-rc-order:hover { background: #1ebe5d !important; }

    .nn-foot {
      display: flex !important;
      gap: 8px !important;
      padding: 10px 12px !important;
      background: #0a0f1e !important;
      border-top: 1px solid rgba(30,144,255,0.15) !important;
      flex-shrink: 0 !important;
    }
    .nn-restart {
      flex: 1 !important;
      background: #141c2e !important;
      border: 1px solid rgba(30,144,255,0.2) !important;
      color: #8aa0bb !important;
      padding: 8px !important;
      border-radius: 6px !important;
      font-size: 11px !important;
      cursor: pointer !important;
      font-family: 'Segoe UI', sans-serif !important;
    }
    .nn-restart:hover { background: #1a2440 !important; }
    .nn-wa-link {
      flex: 1 !important;
      background: #25D366 !important;
      color: #fff !important;
      padding: 8px !important;
      border-radius: 6px !important;
      font-size: 11px !important;
      font-weight: 600 !important;
      text-decoration: none !important;
      display: flex !important;
      align-items: center !important;
      justify-content: center !important;
      gap: 4px !important;
    }
    .nn-wa-link:hover { background: #1ebe5d !important; }

    .nn-progress { 
      display: flex !important; 
      gap: 4px !important; 
      padding: 8px 12px !important; 
      background: #080d1a !important;
      flex-shrink: 0 !important;
    }
    .nn-prog-dot { 
      height: 3px !important; 
      flex: 1 !important; 
      background: #141c2e !important; 
      border-radius: 2px !important; 
      transition: background 0.3s !important;
    }
    .nn-prog-dot.nn-done { background: #1E90FF !important; }

    @keyframes nnBotBounce { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-6px)} }
    @keyframes nnSlideUp { from{opacity:0;transform:translateY(16px)} to{opacity:1;transform:translateY(0)} }
    @keyframes nnMsgIn { from{opacity:0;transform:translateY(6px)} to{opacity:1;transform:translateY(0)} }
    @keyframes nnDot { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-5px)} }
    @keyframes nnBlink { 0%,100%{opacity:1} 50%{opacity:0.3} }

    @media(max-width:420px){
      #nn-bot-panel { width: calc(100vw - 24px) !important; right: 12px !important; }
      #nn-bot-fab { right: 12px !important; }
    }
  `;

  const styleEl = document.createElement('style');
  styleEl.textContent = css;
  document.head.appendChild(styleEl);

  // ── INJECT HTML ─────────────────────────────────────────────
  const botHTML = `
    <button id="nn-bot-fab">
      <span class="nn-fab-emoji">🤖</span>
      <span class="nn-fab-txt">
        <span class="nn-fab-title">AI Adviser</span>
        <span class="nn-fab-sub">Find your perfect supplement!</span>
      </span>
      <span class="nn-fab-x" id="nn-fab-x">✕</span>
    </button>

    <div id="nn-bot-panel">
      <div class="nn-head">
        <div class="nn-head-left">
          <span class="nn-head-emoji">🤖</span>
          <div>
            <div class="nn-head-name">Your Supplement Adviser</div>
            <div class="nn-head-status">
              <span class="nn-head-dot"></span> AI Powered · Free
            </div>
          </div>
        </div>
        <button class="nn-close-btn" id="nn-close-btn">✕</button>
      </div>
      <div class="nn-progress" id="nn-progress">
        <div class="nn-prog-dot" id="nn-p0"></div>
        <div class="nn-prog-dot" id="nn-p1"></div>
        <div class="nn-prog-dot" id="nn-p2"></div>
        <div class="nn-prog-dot" id="nn-p3"></div>
        <div class="nn-prog-dot" id="nn-p4"></div>
      </div>
      <div class="nn-body" id="nn-body"></div>
      <div class="nn-opts" id="nn-opts"></div>
      <div class="nn-foot">
        <button class="nn-restart" id="nn-restart">🔄 Start Over</button>
        <a class="nn-wa-link" href="https://wa.me/919999999999?text=Hi! I need supplement advice." target="_blank">💬 Ask Expert</a>
      </div>
    </div>
  `;

  const wrapper = document.createElement('div');
  wrapper.innerHTML = botHTML;
  document.body.appendChild(wrapper);

  // ── PRODUCTS DATABASE ────────────────────────────────────────
  const P = {
    whey_on:    { brand:'Optimum Nutrition', name:'Gold Standard 100% Whey',    price:'₹5,499', mrp:'₹6,299', why:'World\'s #1 selling whey — 24g protein per serving. Best for muscle building & recovery.', wa:'Hi! Adviser suggested ON Gold Standard Whey for me.' },
    whey_mb:    { brand:'MuscleBlaze',       name:'Biozyme Performance Whey',   price:'₹4,299', mrp:'₹4,999', why:'Enhanced absorption with digestive enzymes. 25g protein. Great for beginners.',         wa:'Hi! Adviser suggested MuscleBlaze Biozyme Whey for me.' },
    ripped:     { brand:'Ripped Whey',       name:'Ripped Whey Protein',        price:'₹3,499', mrp:'₹3,999', why:'Lean formula with fat burners. Perfect for cutting phase & staying shredded.',           wa:'Hi! Adviser suggested Ripped Whey Protein for me.' },
    profit:     { brand:'Profit Whey',       name:'Profit 100% Whey',           price:'₹2,599', mrp:'₹2,999', why:'High quality whey at a budget-friendly price. Best starting point for beginners.',       wa:'Hi! Adviser suggested Profit 100% Whey for me.' },
    pure_gain:  { brand:'ibelieveIn',        name:'Pure Gain Hard Gainer',      price:'₹2,999', mrp:'₹3,499', why:'Chocolate Peanut Butter flavour. Bulk phase formula — perfect for hard gainers.',        wa:'Hi! Adviser suggested Pure Gain Hard Gainer for me.' },
    raw_iso:    { brand:'MuscleBlaze',       name:'Raw Whey Isolate 90%',       price:'₹4,799', mrp:'₹5,499', why:'90% protein content — cleanest protein available. Unflavoured, zero fillers.',           wa:'Hi! Adviser suggested MuscleBlaze Raw Whey Isolate for me.' },
    mass_mt:    { brand:'MuscleTech',        name:'Mass Tech Extreme 2000',     price:'₹5,999', mrp:'₹6,999', why:'2000 calories & 80g protein per serving. The ultimate serious mass building formula.',    wa:'Hi! Adviser suggested MuscleTech Mass Tech Extreme for me.' },
    creatine:   { brand:'MuscleTech',        name:'Platinum Creatine',          price:'₹1,299', mrp:'₹1,799', why:'Pure micronised creatine — proven to increase strength, power & workout performance.',    wa:'Hi! Adviser suggested MuscleTech Platinum Creatine for me.' },
    fury:       { brand:'Fury',              name:'Fury Pre-Workout',           price:'₹2,499', mrp:'₹2,999', why:'Explosive energy nutraceutical. Maximise every training session with intense focus.',     wa:'Hi! Adviser suggested Fury Pre-Workout for me.' },
    shilajit:   { brand:'Carbamide Forte',   name:'Shilajit Pure Resin',        price:'₹1,699', mrp:'₹1,999', why:'Natural Shilajit extract. Boosts stamina, strength, immunity and overall vitality.',      wa:'Hi! Adviser suggested Shilajit Pure Resin for me.' },
    pb:         { brand:'MyFitness',         name:'Chocolate Peanut Butter',    price:'₹849',   mrp:'₹999',   why:'Healthy high-protein snack. 1.25kg crunchy peanut butter, zero added sugar.',             wa:'Hi! Adviser suggested MyFitness Chocolate Peanut Butter for me.' },
  };

  // ── QUIZ ────────────────────────────────────────────────────
  const QUIZ = [
    { id:'goal', q:'💪 What is your main fitness goal?', opts:[
      {l:'🏋️ Build Muscle & Gain Size', v:'bulk'},
      {l:'🔥 Lose Fat & Get Lean',       v:'cut'},
      {l:'⚡ Increase Strength & Power', v:'strength'},
      {l:'🏃 Improve Stamina & Endurance',v:'endurance'},
      {l:'🧘 General Health & Wellness', v:'health'},
    ]},
    { id:'level', q:'📅 How long have you been training?', opts:[
      {l:'🌱 Just Starting Out',          v:'beginner'},
      {l:'📆 Less than 1 Year',           v:'newbie'},
      {l:'💪 1–3 Years',                  v:'mid'},
      {l:'🏆 3+ Years (Advanced)',        v:'advanced'},
    ]},
    { id:'body', q:'🧍 How would you describe your body?', opts:[
      {l:'🦴 Skinny / Hard to gain weight', v:'ecto'},
      {l:'⚖️ Average build',               v:'meso'},
      {l:'🫃 Gain fat easily',             v:'endo'},
    ]},
    { id:'age', q:'🎂 What is your age group?', opts:[
      {l:'🧒 Below 18',   v:'teen'},
      {l:'🧑 18–25 yrs',  v:'youth'},
      {l:'👨 26–35 yrs',  v:'adult'},
      {l:'🧔 35+ yrs',    v:'mature'},
    ]},
    { id:'budget', q:'💰 Monthly supplement budget?', opts:[
      {l:'💵 Under ₹1,500',     v:'low'},
      {l:'💴 ₹1,500 – ₹3,500', v:'mid'},
      {l:'💶 ₹3,500 – ₹6,000', v:'high'},
      {l:'💷 ₹6,000+',         v:'premium'},
    ]},
  ];

  // ── STATE ───────────────────────────────────────────────────
  let ans = {}, qIdx = 0, open = false;

  // ── ELEMENTS ────────────────────────────────────────────────
  const fab    = document.getElementById('nn-bot-fab');
  const panel  = document.getElementById('nn-bot-panel');
  const body   = document.getElementById('nn-body');
  const opts   = document.getElementById('nn-opts');
  const fabX   = document.getElementById('nn-fab-x');
  const closeB = document.getElementById('nn-close-btn');
  const restart= document.getElementById('nn-restart');

  // ── EVENTS ──────────────────────────────────────────────────
  fab.addEventListener('click', function(e) {
    if (e.target === fabX || fabX.contains(e.target)) {
      fab.style.display = 'none';
      return;
    }
    toggle();
  });
  closeB.addEventListener('click', toggle);
  restart.addEventListener('click', doRestart);

  function toggle() {
    open = !open;
    panel.classList.toggle('nn-open', open);
    fab.style.display = open ? 'none' : 'flex';
    if (open && qIdx === 0 && Object.keys(ans).length === 0) startBot();
  }

  // ── BOT START ───────────────────────────────────────────────
  function startBot() {
    addMsg('bot', '👋 Hi! I\'m your <b>AI Supplement Adviser</b>. I\'m here to help you find the perfect supplement for your goals!');
    setTimeout(() => {
      addMsg('bot', 'Let me ask you <b>5 quick questions</b> and I\'ll recommend the best supplement for you 💪');
      setTimeout(() => askQ(0), 700);
    }, 600);
  }

  // ── ASK QUESTION ────────────────────────────────────────────
  function askQ(i) {
    qIdx = i;
    if (i >= QUIZ.length) { showResult(); return; }
    updateProgress(i);
    showTyping();
    setTimeout(() => {
      removeTyping();
      addMsg('bot', `<b>Q${i+1} of 5</b><br>${QUIZ[i].q}`);
      renderOpts(QUIZ[i].opts, i);
      scrollBot();
    }, 650);
  }

  // ── RENDER OPTIONS ──────────────────────────────────────────
  function renderOpts(options, qI) {
    opts.innerHTML = '';
    options.forEach(o => {
      const btn = document.createElement('button');
      btn.className = 'nn-opt';
      btn.textContent = o.l;
      btn.onclick = () => pick(qI, o, btn);
      opts.appendChild(btn);
    });
  }

  // ── PICK ANSWER ─────────────────────────────────────────────
  function pick(qI, o, btn) {
    document.querySelectorAll('.nn-opt').forEach(b => { b.disabled = true; b.style.opacity = '0.4'; });
    btn.classList.add('nn-picked');
    btn.style.opacity = '1';
    ans[QUIZ[qI].id] = o.v;
    addMsg('user', o.l);
    setTimeout(() => { opts.innerHTML = ''; askQ(qI + 1); }, 400);
  }

  // ── RECOMMEND LOGIC ─────────────────────────────────────────
  function getRecs() {
    const {goal, level, body: b, age, budget} = ans;
    let recs = [];

    if (goal === 'bulk') {
      if (b === 'ecto' || level === 'beginner') {
        recs = budget === 'low' ? [P.profit, P.shilajit] : budget === 'mid' ? [P.pure_gain, P.whey_mb] : [P.mass_mt, P.whey_on, P.creatine];
      } else {
        recs = budget === 'low' ? [P.profit, P.creatine] : budget === 'mid' ? [P.whey_mb, P.creatine] : [P.whey_on, P.creatine, P.pure_gain];
      }
    } else if (goal === 'cut') {
      recs = budget === 'low' ? [P.ripped, P.pb] : budget === 'premium' ? [P.raw_iso, P.ripped, P.shilajit] : [P.ripped, P.raw_iso];
    } else if (goal === 'strength') {
      recs = budget === 'low' ? [P.creatine, P.profit] : [P.creatine, P.fury, P.whey_on];
    } else if (goal === 'endurance') {
      recs = [P.fury, P.shilajit, P.raw_iso];
    } else {
      recs = budget === 'low' ? [P.shilajit, P.pb] : [P.shilajit, P.whey_mb, P.pb];
    }

    // Teen safety — replace creatine
    if (age === 'teen') {
      recs = recs.map(r => r === P.creatine ? P.shilajit : r);
    }

    // Budget cap
    if (budget === 'low') recs = recs.filter(r => parseInt(r.price.replace(/[₹,]/g,'')) <= 3000);
    if (!recs.length) recs = [P.profit, P.shilajit];

    // Deduplicate
    const seen = new Set();
    return recs.filter(r => { if (seen.has(r.name)) return false; seen.add(r.name); return true; }).slice(0, 3);
  }

  // ── SHOW RESULT ─────────────────────────────────────────────
  function showResult() {
    updateProgress(5);
    showTyping();
    setTimeout(() => {
      removeTyping();
      addMsg('bot', '🎉 <b>Analysis complete!</b> Here are your personalised picks:');
      const recs = getRecs();
      recs.forEach((prod, i) => {
        setTimeout(() => {
          addResultCard(prod, i === 0);
          scrollBot();
        }, i * 350);
      });
      setTimeout(() => {
        addMsg('bot', '💬 Want to talk to a real expert? Our team is available on WhatsApp!');
        opts.innerHTML = `
          <a href="https://wa.me/919999999999?text=Hi! I just used the AI Adviser on your website and need supplement advice." target="_blank" class="nn-opt" style="text-decoration:none;background:#25D366 !important;color:#fff !important;border-color:#25D366 !important;">💬 Chat with Expert</a>
          <button class="nn-opt" onclick="nnDoRestart()">🔄 Try Again</button>
        `;
        scrollBot();
      }, recs.length * 350 + 500);
    }, 1000);
  }

  function addResultCard(prod, isTop) {
    const div = document.createElement('div');
    div.className = 'nn-msg nn-bot';
    div.innerHTML = `
      <span class="nn-mic">${isTop ? '🏆' : '⭐'}</span>
      <div class="nn-result-card">
        ${isTop ? '<div class="nn-rc-top-tag">TOP PICK</div>' : ''}
        <div class="nn-rc-brand">${prod.brand}</div>
        <div class="nn-rc-name">${prod.name}</div>
        <div class="nn-rc-why">${prod.why}</div>
        <div class="nn-rc-price"><del>${prod.mrp}</del> ${prod.price}</div>
        <a href="https://wa.me/919999999999?text=${encodeURIComponent(prod.wa)}" target="_blank" class="nn-rc-order">🛒 Order on WhatsApp</a>
      </div>`;
    body.appendChild(div);
  }

  // ── HELPERS ─────────────────────────────────────────────────
  function addMsg(type, html) {
    const div = document.createElement('div');
    div.className = `nn-msg nn-${type}`;
    div.innerHTML = type === 'bot'
      ? `<span class="nn-mic">🤖</span><div class="nn-bubble">${html}</div>`
      : `<div class="nn-bubble">${html}</div>`;
    body.appendChild(div);
    scrollBot();
  }

  function showTyping() {
    const div = document.createElement('div');
    div.className = 'nn-msg nn-bot';
    div.id = 'nn-typing';
    div.innerHTML = '<span class="nn-mic">🤖</span><div class="nn-typing"><span></span><span></span><span></span></div>';
    body.appendChild(div);
    scrollBot();
  }

  function removeTyping() {
    const t = document.getElementById('nn-typing');
    if (t) t.remove();
  }

  function scrollBot() {
    setTimeout(() => { body.scrollTop = body.scrollHeight; }, 60);
  }

  function updateProgress(i) {
    for (let j = 0; j < 5; j++) {
      const d = document.getElementById(`nn-p${j}`);
      if (d) d.classList.toggle('nn-done', j < i);
    }
  }

  function doRestart() {
    ans = {}; qIdx = 0;
    body.innerHTML = ''; opts.innerHTML = '';
    updateProgress(0);
    startBot();
  }

  window.nnDoRestart = doRestart;

  // ── AUTO SHOW FAB after 4s ──────────────────────────────────
  fab.style.display = 'none';
  setTimeout(() => { fab.style.display = 'flex'; }, 4000);

})();
