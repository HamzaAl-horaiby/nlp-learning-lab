// ================= APP.JS: NAVIGATION, LESSON TABS, RESEARCH, FLASHCARDS & XP =================
let state = {
  view: 'home',
  unitId: 1,
  lessonTab: 'theory',
  labTab: 'clean',
  paperFilter: 'all',
  cardIdx: 0,
  cardFlipped: false,
  completed: JSON.parse(localStorage.getItem('nlp_pro_completed') || '[]'),
  xp: parseInt(localStorage.getItem('nlp_pro_xp') || '0', 10),
  theme: localStorage.getItem('nlp_pro_theme') || 'light'
};

document.documentElement.setAttribute('data-theme', state.theme);

function showToast(msg) {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), 2200);
}

function addXP(pts, msg) {
  state.xp += pts;
  localStorage.setItem('nlp_pro_xp', state.xp);
  renderSidebar();
  if (msg) showToast(`+${pts} XP — ${msg}`);
}

function toggleTheme() {
  state.theme = state.theme === 'light' ? 'dark' : 'light';
  document.documentElement.setAttribute('data-theme', state.theme);
  localStorage.setItem('nlp_pro_theme', state.theme);
  document.getElementById('themeBtn').textContent = state.theme === 'light' ? '🌙' : '☀️';
}

function toggleSidebar() { document.getElementById('sidebar').classList.toggle('open'); }

function markComplete(id) {
  if (!state.completed.includes(id)) {
    state.completed.push(id);
    localStorage.setItem('nlp_pro_completed', JSON.stringify(state.completed));
    addXP(25, `أكملت الوحدة ${id} بنجاح!`);
    render();
  }
}

function copyCode(btn) {
  const code = btn.closest('.code-wrap').querySelector('pre').innerText;
  navigator.clipboard.writeText(code);
  btn.textContent = 'تم النسخ ✓';
  showToast('تم نسخ كود Python إلى الحافظة');
  setTimeout(() => btn.textContent = 'نسخ الكود', 1500);
}

function openLab(tabId) {
  state.labTab = tabId;
  navigate('labs');
}

function navigate(view, unitId = null) {
  state.view = view;
  if (unitId) { state.unitId = unitId; state.lessonTab = 'theory'; }
  document.querySelectorAll('.nav-btn').forEach(b => b.classList.toggle('active', b.dataset.view === view));
  document.getElementById('sidebar').classList.remove('open');
  renderSidebar();
  render();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function renderSidebar() {
  const pct = Math.round((state.completed.length / UNITS.length) * 100);
  document.getElementById('progressText').textContent = pct + '%';
  document.getElementById('progressFill').style.width = pct + '%';
  document.getElementById('xpBadge').textContent = `نقاط المختبر: ${state.xp} XP`;

  document.getElementById('sidebarUnits').innerHTML = UNITS.map(u => {
    const done = state.completed.includes(u.id);
    const active = state.view === 'lesson' && state.unitId === u.id;
    return `<div class="unit-item">
      <button class="unit-btn ${active?'active':''} ${done?'done':''}" onclick="navigate('lesson', ${u.id})">
        <span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${u.title}</span>
        <span class="unit-num">${done ? '✓' : u.id}</span>
      </button>
    </div>`;
  }).join('');
}

function handleSearch(q) {
  q = q.trim().toLowerCase();
  if (!q) { if (state.view === 'search') navigate('home'); return; }
  state.view = 'search';
  const uMatches = UNITS.filter(u => (u.title + u.subtitle + u.intro + u.theory).toLowerCase().includes(q));
  const pMatches = RESEARCH_PAPERS.filter(p => (p.title + p.authors + p.summary).toLowerCase().includes(q));
  document.getElementById('app').innerHTML = `
    <h1>نتائج البحث عن: "${q}"</h1>
    <h2>الدروس (${uMatches.length})</h2>
    ${uMatches.length ? uMatches.map(u => `<div class="card" style="cursor:pointer" onclick="navigate('lesson', ${u.id})"><h3>الوحدة ${u.id}: ${u.title}</h3><p>${u.intro}</p></div>`).join('') : '<div class="card">لا توجد دروس مطابقة.</div>'}
    <h2>الأبحاث العلمية (${pMatches.length})</h2>
    ${pMatches.length ? pMatches.map(renderPaperCard).join('') : '<div class="card">لا توجد أبحاث مطابقة.</div>'}
  `;
}

function renderPaperCard(p) {
  return `<div class="paper-card">
    <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
      <strong class="en">${p.title}</strong>
      <span class="${p.type==='peer'?'badge-peer':'badge-preprint'}">${p.type==='peer'?'ورقة محكّمة (Peer-Reviewed)':'ورقة أولية (arXiv)'}</span>
    </div>
    <div class="paper-meta en">${p.authors} • <strong>${p.venue}</strong></div>
    <p style="font-size:0.9rem;margin-bottom:6px;">${p.summary}</p>
    <p style="font-size:0.86rem;color:var(--accent);margin-bottom:8px;"><strong>النتيجة المحورية:</strong> ${p.finding}</p>
    <a href="${p.url}" target="_blank" rel="noopener" class="btn-outline btn-sm" style="text-decoration:none;display:inline-block;">فتح الورقة العلمية ↗</a>
  </div>`;
}

function render() {
  const app = document.getElementById('app');
  if (state.view === 'home') {
    app.innerHTML = `
      <div class="card" style="border-top:4px solid var(--primary);">
        <span class="chip">الإصدار الاحترافي التفاعلي — Pro Edition</span>
        <h1>NLP Learning Lab Pro – أكاديمية معالجة اللغات الطبيعية</h1>
        <p>مختبر جامعي تفاعلي متكامل يجمع بين الشرح الأكاديمي العميق، والمخططات المعمارية، والأوراق البحثية المحكمة، و8 محاكيات تفاعلية حية داخل المتصفح، وأكواد Python الجاهزة لـ Google Colab.</p>
        <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:14px;">
          <button class="btn" onclick="navigate('lesson', 1)">🚀 ابدأ التعلم من الوحدة 1</button>
          <button class="btn-accent" onclick="navigate('labs')">🧪 افتح المختبرات الحية (8)</button>
          <button class="btn-outline" onclick="navigate('research')">📄 تصفح الأبحاث العلمية</button>
          <button class="btn-outline" onclick="navigate('flashcards')">🗂️ بطاقات المراجعة</button>
        </div>
      </div>
      <div class="grid-4" style="margin-bottom:20px;">
        <div class="stat-box"><div class="stat-num">13</div><div class="stat-label">وحدة أكاديمية عميقة</div></div>
        <div class="stat-box"><div class="stat-num">8</div><div class="stat-label">محاكيات حية بالمتصفح</div></div>
        <div class="stat-box"><div class="stat-num">${RESEARCH_PAPERS.length}</div><div class="stat-label">أوراق بحثية مرجعية</div></div>
        <div class="stat-box"><div class="stat-num">${FLASHCARDS.length}</div><div class="stat-label">بطاقة مراجعة تفاعلية</div></div>
      </div>
      <h2>خريطة المسار التعليمي</h2>
      <div class="grid-2">
        ${UNITS.map(u => `
          <div class="card" style="cursor:pointer" onclick="navigate('lesson', ${u.id})">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">
              <span class="chip">الوحدة ${u.id}</span>
              ${state.completed.includes(u.id) ? '<span style="color:var(--accent);font-weight:600;">مكتمل ✓</span>' : ''}
            </div>
            <h3 style="margin-top:4px;">${u.title}</h3>
            <p style="font-size:0.86rem;color:var(--text-muted);">${u.intro}</p>
          </div>`).join('')}
      </div>`;
  } else if (state.view === 'curriculum') {
    app.innerHTML = `
      <h1>المسار التعليمي الكامل (13 وحدة)</h1>
      ${UNITS.map(u => `
        <div class="card" style="display:flex;justify-content:space-between;align-items:center;gap:14px;flex-wrap:wrap;">
          <div style="flex:1;min-width:240px;">
            <h3 style="margin:0 0 4px;">الوحدة ${u.id}: ${u.title}</h3>
            <div class="en" style="font-size:0.8rem;color:var(--text-muted);margin-bottom:6px;">${u.subtitle}</div>
            <p style="margin:0;font-size:0.88rem;">${u.intro}</p>
          </div>
          <div style="display:flex;gap:8px;">
            <button class="btn-outline btn-sm" onclick="openLab('${u.labLink}')">🧪 المختبر</button>
            <button class="${state.completed.includes(u.id)?'btn-accent':'btn'} btn-sm" onclick="navigate('lesson', ${u.id})">${state.completed.includes(u.id)?'مراجعة ✓':'فتح الدرس ←'}</button>
          </div>
        </div>`).join('')}`;
  } else if (state.view === 'lesson') {
    const u = UNITS.find(x => x.id === state.unitId);
    const isDone = state.completed.includes(u.id);
    const unitPapers = RESEARCH_PAPERS.filter(p => (u.papers || []).includes(p.id));
    app.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;">
        <span class="chip">الوحدة ${u.id} من ${UNITS.length}</span>
        <button class="btn-accent btn-sm" onclick="openLab('${u.labLink}')">🧪 جرّب المختبر التفاعلي لهذه الوحدة</button>
      </div>
      <h1>${u.title}</h1>
      <div class="en" style="color:var(--text-muted);font-size:0.86rem;margin-bottom:14px;">${u.subtitle}</div>
      <div class="callout">${u.intro}</div>

      <div class="lesson-tabs">
        <button class="ltab ${state.lessonTab==='theory'?'active':''}" onclick="state.lessonTab='theory';render()">📘 الشرح والمعادلات</button>
        <button class="ltab ${state.lessonTab==='visual'?'active':''}" onclick="state.lessonTab='visual';render()">📊 المعمارية والرسوم</button>
        <button class="ltab ${state.lessonTab==='code'?'active':''}" onclick="state.lessonTab='code';render()">💻 كود Python والتحدي</button>
        <button class="ltab ${state.lessonTab==='papers'?'active':''}" onclick="state.lessonTab='papers';render()">📄 الأبحاث (${unitPapers.length})</button>
        <button class="ltab ${state.lessonTab==='quiz'?'active':''}" onclick="state.lessonTab='quiz';render()">✅ اختبار الفهم</button>
      </div>

      ${state.lessonTab === 'theory' ? `
        <div class="card">${u.theory}
          <h3>العلاقة الرياضية الأساسية</h3>
          <div class="math-box">${u.math}</div>
        </div>` : ''}

      ${state.lessonTab === 'visual' ? `
        <div class="card">
          <h3>المخطط المعماري والتمثيل البصري</h3>
          <div class="diagram-box">${u.svg}<div class="diagram-caption">رسم توضيحي معماري للوحدة ${u.id}: ${u.title}</div></div>
        </div>` : ''}

      ${state.lessonTab === 'code' ? `
        <div class="card">
          <h3>التطبيق البرمجي (Python — Google Colab)</h3>
          <p style="font-size:0.86rem;color:var(--text-muted);">ملاحظة علمية: هذا الكود مخصص للتشغيل في بيئة Python حقيقية (مثل Google Colab)، بينما المحاكاة الفورية متاحة في تبويب المختبرات.</p>
          <div class="code-wrap">
            <div class="code-header"><span>Python 3 <span class="code-badge">Colab Ready</span></span><button class="copy-btn" onclick="copyCode(this)">نسخ الكود</button></div>
            <pre>${u.code.replace(/</g, '&lt;')}</pre>
          </div>
          <div class="callout purple">
            <strong>💡 ${u.challenge.prompt}</strong>
            <div style="margin-top:8px;"><button class="btn-outline btn-sm" onclick="this.nextElementSibling.style.display='block';this.style.display='none';addXP(10,'اطلعت على حل التحدي')">إظهار الحل النموذجي</button>
            <div style="display:none;margin-top:8px;padding-top:8px;border-top:1px solid var(--border);">${u.challenge.solution}</div></div>
          </div>
        </div>` : ''}

      ${state.lessonTab === 'papers' ? `
        <div class="card">
          <h3>الأبحاث العلمية المرتبطة بهذه الوحدة</h3>
          ${unitPapers.length ? unitPapers.map(renderPaperCard).join('') : '<p>يمكنك استعراض جميع الأبحاث المحورية للمنهج في <button class="btn-outline btn-sm" onclick="navigate(\'research\')">مكتبة الأبحاث العلمية</button>.</p>'}
        </div>` : ''}

      ${state.lessonTab === 'quiz' ? `
        <div class="card">
          <h3>اختبار الفهم السريع</h3>
          <p style="font-weight:600;">${u.quiz.q}</p>
          <div>${u.quiz.options.map((opt,i)=>`<button class="quiz-option" onclick="checkQuiz(this,${i},${u.quiz.ans},'${u.quiz.exp.replace(/'/g,"\\'")}')">${opt}</button>`).join('')}</div>
          <div style="margin-top:10px;font-size:0.88rem;"></div>
        </div>` : ''}

      <div class="lesson-footer">
        <button class="btn-outline" ${u.id===1?'disabled style="opacity:0.4"':`onclick="navigate('lesson',${u.id-1})"`}>→ الوحدة السابقة</button>
        <button class="${isDone?'btn-accent':'btn'}" onclick="markComplete(${u.id})">${isDone?'تم إكمال الوحدة ✓':'تحديد الوحدة كمكتملة (+25 XP)'}</button>
        <button class="btn-outline" ${u.id===UNITS.length?'disabled style="opacity:0.4"':`onclick="navigate('lesson',${u.id+1})"`}>الوحدة التالية ←</button>
      </div>`;
  } else if (state.view === 'labs') {
    renderLabs(app);
  } else if (state.view === 'research') {
    const filtered = state.paperFilter === 'all' ? RESEARCH_PAPERS : RESEARCH_PAPERS.filter(p => p.type === state.paperFilter);
    app.innerHTML = `
      <h1>مكتبة الأبحاث العلمية الموثوقة</h1>
      <p>أهم الأوراق البحثية التي شكلت علم معالجة اللغات الطبيعية، مع التمييز الصريح بين الأبحاث المحكّمة (Peer-Reviewed) والأوراق الأولية (arXiv).</p>
      <div class="lesson-tabs">
        <button class="ltab ${state.paperFilter==='all'?'active':''}" onclick="state.paperFilter='all';render()">الكل (${RESEARCH_PAPERS.length})</button>
        <button class="ltab ${state.paperFilter==='peer'?'active':''}" onclick="state.paperFilter='peer';render()">أوراق محكّمة فقط</button>
        <button class="ltab ${state.paperFilter==='preprint'?'active':''}" onclick="state.paperFilter='preprint';render()">أوراق أولية (arXiv)</button>
      </div>
      ${filtered.map(renderPaperCard).join('')}`;
  } else if (state.view === 'flashcards') {
    const c = FLASHCARDS[state.cardIdx];
    app.innerHTML = `
      <h1>بطاقات المراجعة السريعة (Interactive Flashcards)</h1>
      <p>انقر على البطاقة لقلبها واختبار ذاكرتك في المفاهيم الجوهرية (${state.cardIdx + 1} من ${FLASHCARDS.length}).</p>
      <div class="flashcard ${state.cardFlipped?'flipped':''}" onclick="state.cardFlipped=!state.cardFlipped;render()">
        <span class="chip" style="margin-bottom:12px;">${state.cardFlipped ? 'الإجابة العلمية' : 'السؤال — انقر للقلب'}</span>
        <h2 style="border:none;margin:0;text-align:center;">${state.cardFlipped ? c.a : c.q}</h2>
      </div>
      <div style="display:flex;justify-content:center;gap:12px;margin-top:16px;">
        <button class="btn-outline" onclick="state.cardIdx=(state.cardIdx-1+FLASHCARDS.length)%FLASHCARDS.length;state.cardFlipped=false;render()">→ البطاقة السابقة</button>
        <button class="btn" onclick="state.cardFlipped=!state.cardFlipped;render()">قلب البطاقة</button>
        <button class="btn-outline" onclick="state.cardIdx=(state.cardIdx+1)%FLASHCARDS.length;state.cardFlipped=false;render()">البطاقة التالية ←</button>
      </div>`;
  } else if (state.view === 'comparisons') {
    app.innerHTML = `
      <h1>جداول المقارنات العلمية</h1>
      <div class="card"><h3>1. TensorFlow + Keras مقابل PyTorch</h3>
        <div class="table-wrap"><table><thead><tr><th>المعيار</th><th>TensorFlow + Keras</th><th>PyTorch</th></tr></thead>
        <tbody>
          <tr><td>المعمارية</td><td>Keras واجهة عالية المستوى فوق TF (وPyTorch/JAX في Keras 3)</td><td>رسوم بيانية ديناميكية مرنة جداً</td></tr>
          <tr><td>النشر</td><td>قوي في TF.js وTFLite والإنتاج السحابي</td><td>الأوسع انتشاراً في الأبحاث وHugging Face</td></tr>
        </tbody></table></div>
      </div>
      <div class="card"><h3>2. معماريات المحولات: BERT مقابل GPT مقابل T5</h3>
        <div class="table-wrap"><table><thead><tr><th>النموذج</th><th>المعمارية</th><th>الانتباه</th><th>المهام</th></tr></thead>
        <tbody>
          <tr><td class="en">BERT</td><td>Encoder-only</td><td>ثنائي الاتجاه</td><td>التصنيف، المشاعر، NER</td></tr>
          <tr><td class="en">GPT</td><td>Decoder-only</td><td>أحادي الاتجاه (Causal)</td><td>المحادثة، توليد النصوص</td></tr>
          <tr><td class="en">T5</td><td>Encoder-Decoder</td><td>Seq2Seq</td><td>الترجمة، التلخيص</td></tr>
        </tbody></table></div>
      </div>`;
  } else if (state.view === 'quizzes') {
    app.innerHTML = `
      <h1>بنك الاختبارات الشامل (13 سؤالاً)</h1>
      ${UNITS.map(u => `
        <div class="card"><span class="chip">الوحدة ${u.id}</span>
          <p style="font-weight:600;margin-top:8px;">${u.quiz.q}</p>
          <div>${u.quiz.options.map((opt,i)=>`<button class="quiz-option" onclick="checkQuiz(this,${i},${u.quiz.ans},'${u.quiz.exp.replace(/'/g,"\\'")}')">${opt}</button>`).join('')}</div>
          <div style="margin-top:8px;font-size:0.86rem;"></div>
        </div>`).join('')}`;
  } else if (state.view === 'glossary') {
    app.innerHTML = `
      <h1>قاموس مصطلحات NLP</h1>
      <input type="text" placeholder="ابحث بالمصطلح الإنجليزي أو العربي..." oninput="filterGlossary(this.value)" style="margin-bottom:14px;" />
      <div id="glossaryList" class="grid-2">
        ${GLOSSARY.map(g => `<div class="card"><h3 class="en" style="margin:0;">${g.en}</h3><div style="font-weight:600;margin:4px 0;">${g.ar}</div><p style="margin:0;font-size:0.88rem;color:var(--text-muted);">${g.desc}</p></div>`).join('')}
      </div>`;
  }
}

function checkQuiz(btn, chosen, correct, exp) {
  const parent = btn.parentElement;
  parent.querySelectorAll('.quiz-option').forEach((b, idx) => {
    b.disabled = true;
    if (idx === correct) b.classList.add('correct');
    else if (idx === chosen) b.classList.add('wrong');
  });
  parent.nextElementSibling.innerHTML = `<div class="callout ${chosen===correct?'success':'warn'}">${chosen===correct?'إجابة صحيحة! ':'إجابة غير دقيقة. '}${exp}</div>`;
  if (chosen === correct) addXP(15, 'إجابة صحيحة في الاختبار!');
}

function filterGlossary(q) {
  q = q.toLowerCase();
  const list = GLOSSARY.filter(g => (g.en + g.ar + g.desc).toLowerCase().includes(q));
  document.getElementById('glossaryList').innerHTML = list.map(g => `<div class="card"><h3 class="en" style="margin:0;">${g.en}</h3><div style="font-weight:600;margin:4px 0;">${g.ar}</div><p style="margin:0;font-size:0.88rem;color:var(--text-muted);">${g.desc}</p></div>`).join('');
}

renderSidebar();
render();
