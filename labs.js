// ================= LABS.JS: 8 LIVE INTERACTIVE IN-BROWSER SIMULATORS =================
let nnState = { x1: 0.8, w1: 1.2, x2: 0.5, w2: -0.6, b: 0.2, target: 1, lr: 0.5, step: 0 };

function renderLabs(app) {
  const tabs = [
    { id: 'clean', label: '1. تنظيف النصوص العربية' },
    { id: 'tok', label: '2. مقارنة Tokenization' },
    { id: 'vec', label: '3. BoW & TF-IDF & Sparse' },
    { id: 'metrics', label: '4. Confusion Matrix' },
    { id: 'nn', label: '5. الشبكة العصبية + Backprop' },
    { id: 'softmax', label: '6. Sigmoid vs Softmax' },
    { id: 'embed', label: '7. Padding & Embeddings' },
    { id: 'rag', label: '8. محاكي RAG' }
  ];
  app.innerHTML = `
    <h1>المختبرات التفاعلية الحية (8 محاكيات داخل المتصفح)</h1>
    <p>كل زر ومنزلق هنا ينفذ المعادلات الحقيقية لحظياً داخل المتصفح لمساعدتك على استيعاب الخوارزميات عملياً.</p>
    <div class="lesson-tabs">
      ${tabs.map(t => `<button class="ltab ${state.labTab===t.id?'active':''}" onclick="state.labTab='${t.id}';render()">${t.label}</button>`).join('')}
    </div>
    <div id="labContent"></div>
  `;
  const box = document.getElementById('labContent');

  if (state.labTab === 'clean') {
    box.innerHTML = `
      <div class="card">
        <h3>مختبر 1: تنظيف وتطبيع النصوص (Regex + Unicode + Arabic Normalization)</h3>
        <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:10px;">
          <button class="btn-outline btn-sm" onclick="setCleanPreset(1)">مثال عربي بتشكيل وروابط</button>
          <button class="btn-outline btn-sm" onclick="setCleanPreset(2)">مثال مراجعة طبية</button>
          <button class="btn-outline btn-sm" onclick="setCleanPreset(3)">مثال إنجليزي + HTML</button>
        </div>
        <textarea id="cleanIn" rows="3">&lt;p&gt;أَهْلاً بِكُمْ في مَشْرُوعِ الذَّكَاءِ الاصطناعي!!! https://nlp-lab.edu #NLP 2026&lt;/p&gt;</textarea>
        <div style="display:flex;gap:14px;flex-wrap:wrap;margin:12px 0;">
          <label><input type="checkbox" id="cHtml" checked onchange="runClean()"> إزالة HTML</label>
          <label><input type="checkbox" id="cUrl" checked onchange="runClean()"> إزالة URLs</label>
          <label><input type="checkbox" id="cDiac" checked onchange="runClean()"> إزالة التشكيل والتطويل</label>
          <label><input type="checkbox" id="cNorm" checked onchange="runClean()"> تطبيع (أ،إ،آ←ا | ة←ه | ى←ي)</label>
          <label><input type="checkbox" id="cPunct" checked onchange="runClean()"> إزالة الترقيم</label>
          <label><input type="checkbox" id="cNums" onchange="runClean()"> إزالة الأرقام</label>
        </div>
        <div id="cleanOut"></div>
      </div>`;
    runClean();
  } else if (state.labTab === 'tok') {
    box.innerHTML = `
      <div class="card">
        <h3>مختبر 2: مقارنة خوارزميات التجزئة (Word vs Character vs Subword)</h3>
        <input type="text" id="tokIn" value="المستشفيات الذكية تستخدم الذكاء الاصطناعي tokenization" oninput="runTok()" />
        <div id="tokOut" style="margin-top:14px;"></div>
      </div>`;
    runTok();
  } else if (state.labTab === 'vec') {
    box.innerHTML = `
      <div class="card">
        <h3>مختبر 3: بناء القاموس (Vocabulary) و BoW و TF-IDF و Sparse Matrix</h3>
        <textarea id="vecIn" rows="4" dir="ltr">i like ai\ni love python\ni like python</textarea>
        <div style="margin-top:10px;display:flex;gap:8px;flex-wrap:wrap;">
          <button class="btn" onclick="runVec()">حساب المصفوفات</button>
          <button class="btn-outline" onclick="document.getElementById('vecIn').value='الذكاء الاصطناعي مفيد\nأحب برمجة الذكاء\nبرمجة بايثون ممتعة';runVec()">مثال عربي</button>
        </div>
        <div id="vecOut" style="margin-top:14px;"></div>
      </div>`;
    runVec();
  } else if (state.labTab === 'metrics') {
    box.innerHTML = `
      <div class="card">
        <h3>مختبر 4: محاكي مصفوفة الارتباك (Confusion Matrix) ومقاييس التقييم</h3>
        <div class="grid-2">
          <div>
            <label>True Positive (TP - إيجابي صحيح): <strong id="vTP">45</strong></label><input type="range" id="mTP" min="0" max="100" value="45" oninput="runMetrics()">
            <label>False Positive (FP - إنذار كاذب): <strong id="vFP">5</strong></label><input type="range" id="mFP" min="0" max="100" value="5" oninput="runMetrics()">
            <label>False Negative (FN - حالة فائتة): <strong id="vFN">10</strong></label><input type="range" id="mFN" min="0" max="100" value="10" oninput="runMetrics()">
            <label>True Negative (TN - سلبي صحيح): <strong id="vTN">40</strong></label><input type="range" id="mTN" min="0" max="100" value="40" oninput="runMetrics()">
          </div>
          <div id="metricsOut"></div>
        </div>
      </div>`;
    runMetrics();
  } else if (state.labTab === 'nn') {
    box.innerHTML = `
      <div class="card">
        <h3>مختبر 5: محاكي الشبكة العصبية (Forward Propagation + خطوة Backpropagation حية!)</h3>
        <div class="grid-2">
          <div>
            <label>المدخل x₁: <strong id="vX1">${nnState.x1}</strong></label><input type="range" id="x1" min="-2" max="2" step="0.1" value="${nnState.x1}" oninput="syncNN()">
            <label>الوزن w₁: <strong id="vW1">${nnState.w1}</strong></label><input type="range" id="w1" min="-3" max="3" step="0.1" value="${nnState.w1}" oninput="syncNN()">
            <label>المدخل x₂: <strong id="vX2">${nnState.x2}</strong></label><input type="range" id="x2" min="-2" max="2" step="0.1" value="${nnState.x2}" oninput="syncNN()">
            <label>الوزن w₂: <strong id="vW2">${nnState.w2}</strong></label><input type="range" id="w2" min="-3" max="3" step="0.1" value="${nnState.w2}" oninput="syncNN()">
            <label>الانحياز Bias (b): <strong id="vB">${nnState.b}</strong></label><input type="range" id="b" min="-3" max="3" step="0.1" value="${nnState.b}" oninput="syncNN()">
            <label>معدل التعلم Learning Rate (η): <strong id="vLR">${nnState.lr}</strong></label><input type="range" id="lr" min="0.05" max="3" step="0.05" value="${nnState.lr}" oninput="syncNN()">
            <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:8px;">
              <button class="btn" onclick="stepBackprop()">⚡ نفّذ خطوة Backpropagation</button>
              <button class="btn-outline" onclick="resetNN()">إعادة الضبط</button>
            </div>
          </div>
          <div id="nnOut"></div>
        </div>
      </div>`;
    renderNNOut();
  } else if (state.labTab === 'softmax') {
    box.innerHTML = `
      <div class="card">
        <h3>مختبر 6: مقارنة Sigmoid و Softmax وتأثير معامل الحرارة (Temperature)</h3>
        <div class="grid-2">
          <div>
            <label>Logit الفئة 1 (إيجابي): <strong id="vL1">2.0</strong></label><input type="range" id="l1" min="-4" max="5" step="0.2" value="2.0" oninput="runSoftmax()">
            <label>Logit الفئة 2 (محايد): <strong id="vL2">0.6</strong></label><input type="range" id="l2" min="-4" max="5" step="0.2" value="0.6" oninput="runSoftmax()">
            <label>Logit الفئة 3 (سلبي): <strong id="vL3">-1.0</strong></label><input type="range" id="l3" min="-4" max="5" step="0.2" value="-1.0" oninput="runSoftmax()">
            <label>Temperature (T): <strong id="vT">1.0</strong></label><input type="range" id="temp" min="0.2" max="3.0" step="0.1" value="1.0" oninput="runSoftmax()">
          </div>
          <div id="softmaxOut"></div>
        </div>
      </div>`;
    runSoftmax();
  } else if (state.labTab === 'embed') {
    box.innerHTML = `
      <div class="card">
        <h3>مختبر 7: محاكي Padding (2D) وطبقة Embedding (3D Tensor)</h3>
        <label>أدخل جملتين (كل جملة في سطر):</label>
        <textarea id="embIn" rows="3">الذكاء الاصطناعي رائع\nأحب تعلم معالجة اللغات الطبيعية جداً</textarea>
        <label style="display:block;margin-top:10px;">الطول الأقصى max_len: <strong id="vMaxL">6</strong></label>
        <input type="range" id="maxL" min="3" max="10" value="6" oninput="runEmbed()">
        <div id="embOut"></div>
      </div>`;
    runEmbed();
  } else if (state.labTab === 'rag') {
    box.innerHTML = `
      <div class="card">
        <h3>مختبر 8: محاكي نظام RAG (Chunking → Retrieval → Augmented Prompt)</h3>
        <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:10px;">
          <button class="btn-outline btn-sm" onclick="document.getElementById('ragQ').value='ما فائدة تقنية RAG في تقليل الهلوسة؟';runRAG()">سؤال عن RAG</button>
          <button class="btn-outline btn-sm" onclick="document.getElementById('ragQ').value='ما هي مكتبة CAMeL Tools للغة العربية؟';runRAG()">سؤال عن CAMeL Tools</button>
          <button class="btn-outline btn-sm" onclick="document.getElementById('ragQ').value='ما دور منصة n8n مع نماذج NLP؟';runRAG()">سؤال عن n8n</button>
        </div>
        <input type="text" id="ragQ" value="ما فائدة تقنية RAG في تقليل الهلوسة؟" oninput="runRAG()" />
        <div id="ragOut" style="margin-top:14px;"></div>
      </div>`;
    runRAG();
  }
}

function setCleanPreset(n) {
  const presets = {
    1: "<p>أَهْلاً بِكُمْ في مَشْرُوعِ الذَّكَاءِ الاصطناعي!!! https://nlp-lab.edu #NLP 2026</p>",
    2: "<div>تقييم المريض: الطَّبيبُ مُمتازٌ جِــــداً!! لكن الانتظار أخذ 45 دقيقة...</div>",
    3: "<h1>Deep Learning & NLP!</h1> Visit https://huggingface.co for 100+ models."
  };
  document.getElementById('cleanIn').value = presets[n];
  runClean();
}

function runClean() {
  let t = document.getElementById('cleanIn').value;
  if (document.getElementById('cHtml').checked) t = t.replace(/<[^>]*>/g, ' ');
  if (document.getElementById('cUrl').checked) t = t.replace(/https?:\/\/\S+/g, '');
  if (document.getElementById('cDiac').checked) t = t.replace(/[\u064B-\u065F\u0670\u0640]/g, '');
  if (document.getElementById('cNorm').checked) t = t.replace(/[أإآ]/g, 'ا').replace(/ة/g, 'ه').replace(/ى/g, 'ي');
  if (document.getElementById('cPunct').checked) t = t.replace(/[^\w\s\u0600-\u06FF]/g, ' ');
  if (document.getElementById('cNums').checked) t = t.replace(/[0-9٠-٩]+/g, '');
  t = t.replace(/\s+/g, ' ').trim();
  const tokens = t ? t.split(' ') : [];
  document.getElementById('cleanOut').innerHTML = `
    <div class="callout success"><strong>النص الناتج بعد التنظيف:</strong><br>${t || '(فارغ)'}</div>
    <div><strong>التوكنات (${tokens.length}):</strong><br>${tokens.map(tk => `<span class="chip">${tk}</span>`).join('')}</div>
  `;
}

function runTok() {
  const s = document.getElementById('tokIn').value.trim();
  const words = s ? s.split(/\s+/) : [];
  const chars = Array.from(s.replace(/\s+/g, ''));
  const subwords = words.flatMap(w => w.length > 6 ? [w.slice(0, Math.ceil(w.length/2)), '##' + w.slice(Math.ceil(w.length/2))] : [w]);
  document.getElementById('tokOut').innerHTML = `
    <div class="callout"><strong>1. Word Tokenization (${words.length} وحدة):</strong><br>${words.map(x=>`<span class="chip">${x}</span>`).join('')}</div>
    <div class="callout purple"><strong>2. Subword / WordPiece Simulation (${subwords.length} وحدة):</strong><br>${subwords.map(x=>`<span class="chip">${x}</span>`).join('')}</div>
    <div class="callout warn"><strong>3. Character-Level (${chars.length} حرف):</strong><br>${chars.slice(0, 40).map(x=>`<span class="chip">${x}</span>`).join('')}${chars.length>40?' ...':''}</div>
  `;
}

function runVec() {
  const docs = document.getElementById('vecIn').value.split('\n').map(s => s.trim().toLowerCase()).filter(Boolean);
  const tokenized = docs.map(d => d.split(/\s+/));
  const vocab = Array.from(new Set(tokenized.flat())).sort();
  const N = docs.length;
  const df = {};
  vocab.forEach(w => { df[w] = tokenized.filter(d => d.includes(w)).length; });

  const bowRows = tokenized.map(d => vocab.map(w => d.filter(x => x === w).length));
  const tfidfRows = tokenized.map((d, r) => vocab.map((w, c) => {
    const tf = bowRows[r][c] / (d.length || 1);
    const idf = Math.log((N + 1) / (df[w] + 1)) + 1;
    return +(tf * idf).toFixed(3);
  }));
  let sparse = [];
  bowRows.forEach((row, r) => row.forEach((val, c) => { if (val > 0) sparse.push(`(${r},${c})→${val}`); }));
  const sparsity = vocab.length && N ? Math.round((1 - sparse.length / (N * vocab.length)) * 100) : 0;

  document.getElementById('vecOut').innerHTML = `
    <p><strong>القاموس (${vocab.length} كلمة):</strong> ${vocab.map((w,i)=>`<span class="chip">${i}:${w}</span>`).join('')}</p>
    <h4>مصفوفة Bag of Words</h4>
    <div class="table-wrap"><table dir="ltr"><thead><tr><th>Doc</th>${vocab.map(w=>`<th>${w}</th>`).join('')}</tr></thead>
    <tbody>${bowRows.map((r,i)=>`<tr><td>Doc ${i}</td>${r.map(v=>`<td>${v}</td>`).join('')}</tr>`).join('')}</tbody></table></div>
    <h4>مصفوفة TF-IDF</h4>
    <div class="table-wrap"><table dir="ltr"><thead><tr><th>Doc</th>${vocab.map(w=>`<th>${w}</th>`).join('')}</tr></thead>
    <tbody>${tfidfRows.map((r,i)=>`<tr><td>Doc ${i}</td>${r.map(v=>`<td>${v}</td>`).join('')}</tr>`).join('')}</tbody></table></div>
    <div class="callout success"><strong>Sparse Matrix (نسبة الأصفار ${sparsity}%):</strong><br><code dir="ltr">${sparse.join('  |  ')}</code></div>
  `;
}

function runMetrics() {
  const tp = +document.getElementById('mTP').value, fp = +document.getElementById('mFP').value;
  const fn = +document.getElementById('mFN').value, tn = +document.getElementById('mTN').value;
  document.getElementById('vTP').textContent = tp; document.getElementById('vFP').textContent = fp;
  document.getElementById('vFN').textContent = fn; document.getElementById('vTN').textContent = tn;

  const total = tp + fp + fn + tn || 1;
  const acc = ((tp + tn) / total) * 100;
  const prec = (tp + fp) ? (tp / (tp + fp)) * 100 : 0;
  const rec = (tp + fn) ? (tp / (tp + fn)) * 100 : 0;
  const f1 = (prec + rec) ? (2 * prec * rec) / (prec + rec) : 0;

  document.getElementById('metricsOut').innerHTML = `
    <div class="grid-2">
      <div class="stat-box"><div class="stat-num">${acc.toFixed(1)}%</div><div class="stat-label">Accuracy</div></div>
      <div class="stat-box"><div class="stat-num">${f1.toFixed(1)}%</div><div class="stat-label">F1-Score</div></div>
      <div class="stat-box"><div class="stat-num">${prec.toFixed(1)}%</div><div class="stat-label">Precision</div></div>
      <div class="stat-box"><div class="stat-num">${rec.toFixed(1)}%</div><div class="stat-label">Recall</div></div>
    </div>
  `;
}

function syncNN() {
  nnState.x1 = +document.getElementById('x1').value; nnState.w1 = +document.getElementById('w1').value;
  nnState.x2 = +document.getElementById('x2').value; nnState.w2 = +document.getElementById('w2').value;
  nnState.b  = +document.getElementById('b').value;  nnState.lr = +document.getElementById('lr').value;
  ['X1','W1','X2','W2','B','LR'].forEach((k,i) => document.getElementById('v'+k).textContent = [nnState.x1,nnState.w1,nnState.x2,nnState.w2,nnState.b,nnState.lr][i]);
  renderNNOut();
}

function renderNNOut() {
  const { x1, w1, x2, w2, b, target, step } = nnState;
  const z = x1 * w1 + x2 * w2 + b;
  const yhat = 1 / (1 + Math.exp(-z));
  const loss = -(target * Math.log(yhat + 1e-9) + (1 - target) * Math.log(1 - yhat + 1e-9));
  document.getElementById('nnOut').innerHTML = `
    <div class="math-box">z = (${x1.toFixed(2)}×${w1.toFixed(2)}) + (${x2.toFixed(2)}×${w2.toFixed(2)}) + (${b.toFixed(2)}) = <strong>${z.toFixed(3)}</strong></div>
    <div class="callout success">
      <strong>التوقع ŷ = Sigmoid(z):</strong> ${(yhat*100).toFixed(2)}% (الهدف y = ${target})<br>
      <strong>دالة الخسارة Binary Cross-Entropy Loss:</strong> <strong>${loss.toFixed(4)}</strong><br>
      <strong>عدد خطوات التدريب (Steps):</strong> ${step}
    </div>
  `;
}

function stepBackprop() {
  const { x1, w1, x2, w2, b, target, lr } = nnState;
  const z = x1 * w1 + x2 * w2 + b;
  const yhat = 1 / (1 + Math.exp(-z));
  const dz = yhat - target;
  nnState.w1 = +(w1 - lr * dz * x1).toFixed(3);
  nnState.w2 = +(w2 - lr * dz * x2).toFixed(3);
  nnState.b  = +(b  - lr * dz).toFixed(3);
  nnState.step += 1;
  document.getElementById('w1').value = nnState.w1; document.getElementById('vW1').textContent = nnState.w1;
  document.getElementById('w2').value = nnState.w2; document.getElementById('vW2').textContent = nnState.w2;
  document.getElementById('b').value  = nnState.b;  document.getElementById('vB').textContent  = nnState.b;
  renderNNOut();
  addXP(5, "تم تحديث الأوزان عبر Backpropagation!");
}

function resetNN() {
  nnState = { x1: 0.8, w1: 1.2, x2: 0.5, w2: -0.6, b: 0.2, target: 1, lr: 0.5, step: 0 };
  render();
}

function runSoftmax() {
  const l1 = +document.getElementById('l1').value, l2 = +document.getElementById('l2').value, l3 = +document.getElementById('l3').value;
  const T = +document.getElementById('temp').value;
  document.getElementById('vL1').textContent = l1; document.getElementById('vL2').textContent = l2;
  document.getElementById('vL3').textContent = l3; document.getElementById('vT').textContent = T;

  const exps = [l1, l2, l3].map(v => Math.exp(v / T));
  const sum = exps.reduce((a, b) => a + b, 0);
  const probs = exps.map(e => (e / sum) * 100);
  const names = ['إيجابي', 'محايد', 'سلبي'];

  document.getElementById('softmaxOut').innerHTML = `
    <h4>توزيع Softmax (المجموع = 100%)</h4>
    ${probs.map((p, i) => `
      <div class="bar-row">
        <span style="width:60px;font-size:0.85rem;">${names[i]}</span>
        <div class="bar-track"><div class="bar-val" style="width:${p.toFixed(1)}%"></div></div>
        <strong style="width:52px;font-size:0.85rem;">${p.toFixed(1)}%</strong>
      </div>`).join('')}
    <div class="callout" style="margin-top:12px;">كلما قلّت Temperature زادت ثقة النموذج في الفئة الأعلى، وكلما ارتفعت أصبحت الاحتمالات أكثر تسطحاً وتنوعاً.</div>
  `;
}

function runEmbed() {
  const maxL = +document.getElementById('maxL').value;
  document.getElementById('vMaxL').textContent = maxL;
  const lines = document.getElementById('embIn').value.split('\n').map(s => s.trim()).filter(Boolean);
  const words = Array.from(new Set(lines.flatMap(l => l.split(/\s+/))));
  const vocab = {}; words.forEach((w, i) => vocab[w] = i + 1);
  const padded = lines.map(l => {
    const ids = l.split(/\s+/).map(w => vocab[w]).slice(0, maxL);
    while (ids.length < maxL) ids.push(0);
    return ids;
  });
  document.getElementById('embOut').innerHTML = `
    <div class="callout"><strong>1. المصفوفة ثنائية الأبعاد بعد Padding — الشكل (${lines.length}, ${maxL}):</strong>
      <pre style="background:transparent;color:var(--text);padding:8px 0;">${padded.map(r => '[' + r.join(', ') + ']').join('\n')}</pre>
    </div>
    <div class="callout purple"><strong>2. بعد طبقة Embedding(embed_dim=64):</strong><br>
      يتحول كل رقم إلى متجه طوله 64، ليصبح شكل التنسور ثلاثي الأبعاد: <code>(${lines.length}, ${maxL}, 64)</code>.
    </div>
  `;
}

function runRAG() {
  const q = document.getElementById('ragQ').value.toLowerCase();
  const kb = [
    { id: 1, text: "تقنية RAG (التوليد المعزز بالاسترجاع) تربط النموذج اللغوي بقاعدة معرفة متجهية لتقليل الهلوسة وتقديم إجابات موثقة." },
    { id: 2, text: "مكتبة CAMeL Tools طورتها جامعة نيويورك أبوظبي لمعالجة اللغة العربية الفصحى واللهجات والتحليل الصرفي." },
    { id: 3, text: "نموذج BERT يعتمد على معمارية Encoder-only ثنائية الاتجاه ويتفوق في مهام الفهم والتصنيف." },
    { id: 4, text: "منصة n8n هي أداة أتمتة سير عمل تربط النماذج المنشورة عبر APIs وWebhooks بتطبيقات خارجية." }
  ];
  const qWords = q.replace(/[^\w\s\u0600-\u06FF]/g, '').split(/\s+/).filter(w => w.length > 2);
  const scored = kb.map(doc => {
    const hits = qWords.filter(w => doc.text.toLowerCase().includes(w)).length;
    return { ...doc, score: qWords.length ? +(hits / qWords.length).toFixed(2) : 0 };
  }).sort((a, b) => b.score - a.score);
  const top = scored[0];
  document.getElementById('ragOut').innerHTML = `
    <div class="callout"><strong>1. نتائج الاسترجاع (Top-K Retrieval):</strong>
      <ul>${scored.map(s => `<li>[تشابه: <strong>${s.score}</strong>] مقطع #${s.id}: ${s.text}</li>`).join('')}</ul>
    </div>
    <div class="callout success"><strong>2. الموجه المعزز (Augmented Prompt → LLM):</strong><br>
    <em>السياق المسترجع (#${top.id}):</em> ${top.text}</div>
  `;
}
