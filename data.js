// ================= DATA.JS: DEEP ACADEMIC CONTENT, DIAGRAMS, RESEARCH PAPERS & CHALLENGES =================
const RESEARCH_PAPERS = [
  {
    id: "vaswani2017",
    unit: 10,
    title: "Attention Is All You Need",
    authors: "Ashish Vaswani, Noam Shazeer, Niki Parmar, Jakob Uszkoreit, et al.",
    venue: "NeurIPS 2017",
    type: "peer",
    summary: "الورقة المؤسِّسة لمعمارية المحولات (Transformers) التي استبدلت الشبكات التكرارية (RNN/LSTM) بآلية الانتباه الذاتي (Self-Attention)، مما سمح بالتدريب المتوازي وبناء النماذج اللغوية العملاقة.",
    finding: "تحقيق دقة قياسية في الترجمة الآلية مع تقليل زمن التدريب بشكل جذري بفضل المعالجة المتوازية للتسلسلات.",
    url: "https://arxiv.org/abs/1706.03762"
  },
  {
    id: "devlin2019",
    unit: 10,
    title: "BERT: Pre-training of Deep Bidirectional Transformers for Language Understanding",
    authors: "Jacob Devlin, Ming-Wei Chang, Kenton Lee, Kristina Toutanova",
    venue: "NAACL-HLT 2019",
    type: "peer",
    summary: "قدمت مفهوم التدريب المسبق ثنائي الاتجاه باستخدام Masked Language Modeling (MLM) وNext Sentence Prediction، مما أحدث نقلة نوعية في مهام الفهم اللغوي (NLU).",
    finding: "تفوق على 11 مهمة معيارية في معالجة اللغات الطبيعية عبر الضبط الدقيق (Fine-Tuning) لنموذج واحد مدرب مسبقاً.",
    url: "https://arxiv.org/abs/1810.04805"
  },
  {
    id: "obeid2020",
    unit: 3,
    title: "CAMeL Tools: An Open Source Python Toolkit for Arabic Natural Language Processing",
    authors: "Ossama Obeid, Nasser Zalmout, Salam Khalifa, Dima Taji, Mai Oudah, et al. (NYU Abu Dhabi)",
    venue: "LREC 2020",
    type: "peer",
    summary: "تقدم حزمة برمجية شاملة ومفتوحة المصدر لمعالجة اللغة العربية الفصحى واللهجات، تشمل التطبيع، التحليل الصرفي، إزالة اللبس الصرفي، تحديد اللهجات، وتحليل المشاعر.",
    finding: "توفير بنية معيارية موحدة تعالج التحديات الفريدة للغة العربية مثل التشكيل والاشتقاق الصرفي المعقد.",
    url: "https://aclanthology.org/2020.lrec-1.868/"
  },
  {
    id: "mikolov2013",
    unit: 7,
    title: "Efficient Estimation of Word Representations in Vector Space (Word2Vec)",
    authors: "Tomas Mikolov, Kai Chen, Greg Corrado, Jeffrey Dean",
    venue: "ICLR Workshop 2013 (arXiv)",
    type: "preprint",
    summary: "قدمت معماريتي CBOW وSkip-gram لتعلم متجهات كثيفة للكلمات (Word Embeddings) بكفاءة حسابية عالية من مليارات الكلمات.",
    finding: "إثبات أن العمليات الجبرية على المتجهات تعكس العلاقات الدلالية مثل: King - Man + Woman ≈ Queen.",
    url: "https://arxiv.org/abs/1301.3781"
  },
  {
    id: "bojanowski2017",
    unit: 7,
    title: "Enriching Word Vectors with Subword Information (FastText)",
    authors: "Piotr Bojanowski, Edouard Grave, Armand Joulin, Tomas Mikolov",
    venue: "TACL 2017",
    type: "peer",
    summary: "طوّرت Word2Vec عبر تمثيل كل كلمة كمجموع متجهات مقاطعها الفرعية من الحروف (Character n-grams)، مما حل مشكلة الكلمات خارج القاموس (OOV).",
    finding: "تحسن ملحوظ في اللغات الغنية صرفياً مثل اللغة العربية والألمانية والتركية.",
    url: "https://aclanthology.org/Q17-1010/"
  },
  {
    id: "lewis2020",
    unit: 11,
    title: "Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks (RAG)",
    authors: "Patrick Lewis, Ethan Perez, Aleksandra Piktus, Fabio Petroni, et al.",
    venue: "NeurIPS 2020",
    type: "peer",
    summary: "دمجت الذاكرة المعاملية للنماذج اللغوية مع ذاكرة غير معاملية (قاعدة بيانات متجهية) لاسترجاع مستندات موثقة قبل توليد الإجابة.",
    finding: "تقليل الهلوسة بشكل ملموس وإمكانية تحديث المعرفة دون إعادة تدريب النموذج اللغوي.",
    url: "https://arxiv.org/abs/2005.11401"
  },
  {
    id: "sennrich2016",
    unit: 4,
    title: "Neural Machine Translation of Rare Words with Subword Units (BPE)",
    authors: "Rico Sennrich, Barry Haddow, Alexandra Birch",
    venue: "ACL 2016",
    type: "peer",
    summary: "تكييف خوارزمية ضغط البيانات Byte-Pair Encoding (BPE) لتجزئة الكلمات إلى مقاطع فرعية، وهو الأساس الذي بُنيت عليه مجزئات GPT الحديثة.",
    finding: "تمكين النماذج العصبية من التعامل مع مفردات مفتوحة وترجمة الكلمات النادرة والمركبة.",
    url: "https://aclanthology.org/P16-1162/"
  },
  {
    id: "raffel2020",
    unit: 10,
    title: "Exploring the Limits of Transfer Learning with a Unified Text-to-Text Transformer (T5)",
    authors: "Colin Raffel, Noam Shazeer, Adam Roberts, Katherine Lee, et al.",
    venue: "JMLR 2020",
    type: "peer",
    summary: "وحّدت جميع مهام NLP (الترجمة، التلخيص، التصنيف، الإجابة على الأسئلة) في صيغة واحدة: نص إلى نص (Text-to-Text) باستخدام معمارية Encoder-Decoder.",
    finding: "تأكيد فعالية النقل التعلمي (Transfer Learning) عبر معمارية موحدة ومجموعة بيانات C4 الضخمة.",
    url: "https://arxiv.org/abs/1910.10683"
  }
];

const UNITS = [
  {
    id: 1,
    title: "مقدمة في الذكاء الاصطناعي ومعالجة اللغات الطبيعية",
    subtitle: "Data Science Lifecycle • NLP Pipeline • AI/ML/DL • Parameters vs Hyperparameters • NLU vs NLG",
    labLink: "clean",
    intro: "تضع هذه الوحدة الأساس الأكاديمي المتين لفهم موقع معالجة اللغات الطبيعية (NLP) داخل منظومة الذكاء الاصطناعي، وتشرح بدقة دورة حياة علم البيانات، وخط أنابيب معالجة النصوص، والفرق الجوهري بين الفهم اللغوي (NLU) والتوليد اللغوي (NLG).",
    theory: `
      <h3>1. دورة حياة علم البيانات (Data Science Lifecycle) وخط أنابيب NLP</h3>
      <p>لا يبدأ أي مشروع ذكاء اصطناعي بكتابة كود التدريب مباشرة، بل يمر بـ <strong>6 مراحل منهجية</strong>: (1) صياغة المشكلة وتحديد المقياس، (2) جمع البيانات واستكشافها (EDA)، (3) تنظيف البيانات ومعالجتها، (4) هندسة الميزات والتمثيل الرقمي، (5) بناء النماذج وتدريبها وتقييمها، (6) النشر الإنتاجي (Deployment) والمراقبة المستمرة.</p>
      <p>أما في <strong>NLP Pipeline</strong> فتأخذ البيانات النصية مساراً متخصصاً: <code>نص خام ← تنظيف وتطبيع ← تجزئة (Tokenization) ← تمثيل رقمي (BoW/TF-IDF/Embeddings) ← نموذج (ML/DL/Transformer) ← تقييم ونشر</code>.</p>

      <h3>2. التدرج المفاهيمي: AI ⊃ ML ⊃ DL و NLP و Generative AI</h3>
      <ul>
        <li><strong>الذكاء الاصطناعي (AI):</strong> المجال الشامل لبناء أنظمة تحاكي القدرات الإدراكية (الاستدلال، التخطيط، الفهم).</li>
        <li><strong>التعلم الآلي (ML):</strong> خوارزميات تستخلص الأنماط إحصائياً من البيانات دون برمجة قواعد يدوية (مثل Logistic Regression، SVM، Random Forest).</li>
        <li><strong>التعلم العميق (DL):</strong> فرع من ML يعتمد على الشبكات العصبية متعددة الطبقات لاستخلاص التمثيلات تلقائياً، ويُنفَّذ عبر أطر مثل <strong>TensorFlow</strong> و<strong>PyTorch</strong>.</li>
        <li><strong>معالجة اللغات الطبيعية (NLP):</strong> تقاطع اللغويات الحاسوبية مع الذكاء الاصطناعي لمعالجة اللغات البشرية.</li>
        <li><strong>الذكاء الاصطناعي التوليدي (Generative AI):</strong> نماذج تتعلم التوزيع الاحتمالي للبيانات لتوليد نصوص أو صور أو شيفرات جديدة تماماً.</li>
      </ul>

      <details class="deep-dive">
        <summary>تعمّق أكاديمي: الفرق الدقيق بين Parameters و Hyperparameters</summary>
        <div class="dd-body">
          <p><strong>المعاملات (Parameters):</strong> هي القيم الداخلية التي <em>يتعلمها النموذج تلقائياً</em> أثناء التدريب عبر تقليل دالة الخسارة (مثل الأوزان <code>W</code> والانحيازات <code>b</code> في الشبكات العصبية؛ فنموذج BERT-base يضم نحو 110 مليون Parameter).</p>
          <p><strong>المعاملات الفائقة (Hyperparameters):</strong> هي الإعدادات الخارجية التي <em>يحددها المهندس قبل بدء التدريب</em> للتحكم في عملية التعلم (مثل <code>Learning Rate</code>، <code>Batch Size</code>، <code>Epochs</code>، وعدد الطبقات المخفية).</p>
        </div>
      </details>

      <h3>3. أقسام NLP: الفهم اللغوي (NLU) مقابل التوليد اللغوي (NLG)</h3>
      <p>ينقسم المجال وظيفياً إلى شقين متكاملين: <strong>NLU (Natural Language Understanding)</strong> الذي يحول النص غير المنظم إلى تمثيل دلالي منظم (مثل تحليل المشاعر، استخراج الكيانات، الفهم القرائي)، و<strong>NLG (Natural Language Generation)</strong> الذي يحول التمثيلات الرقمية أو السياق إلى لغة بشرية سليمة (مثل التلخيص، الترجمة، والمساعدات الحوارية).</p>
    `,
    math: `P(y | x; θ)   حيث θ تمثل Parameters المتعلمة، و λ تمثل Hyperparameters المضبوطة مسبقاً`,
    svg: `<svg viewBox="0 0 780 180" xmlns="http://www.w3.org/2000/svg">
      <defs><marker id="arrow1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1 L 10 5 L 0 9 z" fill="#64748B"/></marker></defs>
      <rect x="10" y="20" width="760" height="140" rx="12" fill="none" stroke="#94A3B8" stroke-dasharray="5,5"/>
      <text x="390" y="42" fill="#64748B" text-anchor="middle" font-size="12" font-family="IBM Plex Sans Arabic">خط أنابيب معالجة اللغات الطبيعية (End-to-End NLP Pipeline)</text>
      <rect x="25" y="65" width="120" height="65" rx="8" fill="#1E293B"/><text x="85" y="95" fill="#fff" text-anchor="middle" font-size="12">1. النص الخام</text><text x="85" y="114" fill="#94A3B8" text-anchor="middle" font-size="10">Raw Text</text>
      <line x1="145" y1="97" x2="175" y2="97" stroke="#64748B" stroke-width="2" marker-end="url(#arrow1)"/>
      <rect x="178" y="65" width="125" height="65" rx="8" fill="#1D4ED8"/><text x="240" y="95" fill="#fff" text-anchor="middle" font-size="12">2. التنظيف والتجزئة</text><text x="240" y="114" fill="#DBEAFE" text-anchor="middle" font-size="10">Preprocessing</text>
      <line x1="303" y1="97" x2="333" y2="97" stroke="#64748B" stroke-width="2" marker-end="url(#arrow1)"/>
      <rect x="336" y="65" width="125" height="65" rx="8" fill="#0F766E"/><text x="398" y="95" fill="#fff" text-anchor="middle" font-size="12">3. التمثيل الرقمي</text><text x="398" y="114" fill="#CCFBF1" text-anchor="middle" font-size="10">Vectorization</text>
      <line x1="461" y1="97" x2="491" y2="97" stroke="#64748B" stroke-width="2" marker-end="url(#arrow1)"/>
      <rect x="494" y="65" width="120" height="65" rx="8" fill="#7C3AED"/><text x="554" y="95" fill="#fff" text-anchor="middle" font-size="12">4. النموذج</text><text x="554" y="114" fill="#EDE9FE" text-anchor="middle" font-size="10">ML / DL / LLM</text>
      <line x1="614" y1="97" x2="644" y2="97" stroke="#64748B" stroke-width="2" marker-end="url(#arrow1)"/>
      <rect x="647" y="65" width="110" height="65" rx="8" fill="#059669"/><text x="702" y="95" fill="#fff" text-anchor="middle" font-size="12">5. النتيجة</text><text x="702" y="114" fill="#ECFDF5" text-anchor="middle" font-size="10">NLU / NLG</text>
    </svg>`,
    code: `# مثال عملي متكامل يوضح خط أنابيب NLP من النص الخام حتى التمثيل الرقمي
import re

raw_text = "  الذكاء الاصطناعي (AI) يُحدث ثورة في التعليم! 2026  "

# 1. التنظيف البنيوي (Cleaning)
cleaned = re.sub(r'[^\w\s\u0600-\u06FF]', '', raw_text).strip()

# 2. التجزئة (Tokenization)
tokens = cleaned.split()

# 3. بناء القاموس (Vocabulary Mapping)
vocab = {word: idx for idx, word in enumerate(sorted(set(tokens)), start=1)}

# 4. التحويل إلى متجه أرقام (Numerical Encoding)
encoded = [vocab[token] for token in tokens]

print("Cleaned:", cleaned)
print("Tokens :", tokens)
print("Vocab  :", vocab)
print("Encoded:", encoded)`,
    challenge: {
      prompt: "تحدٍ برمجي: عدّل الكود أعلاه بحيث يحذف الأرقام (مثل 2026) قبل عملية التجزئة باستخدام Regex.",
      solution: "cleaned = re.sub(r'[\\d]+|[^\\w\\s\\u0600-\\u06FF]', '', raw_text).strip()"
    },
    quiz: {
      q: "أي مما يلي يُعد مثالاً دقيقاً على Hyperparameter يضبطه المهندس قبل بدء التدريب؟",
      options: ["الأوزان (Weights) داخل الطبقات المخفية", "معدل التعلم (Learning Rate) وحجم الدفعة (Batch Size)", "قيم الانحياز (Bias) المتعلمة", "احتمالات طبقة Softmax النهائية"],
      ans: 1,
      exp: "معدل التعلم وحجم الدفعة هما Hyperparameters تُضبط قبل التدريب، بينما الأوزان والانحيازات هي Parameters يتعلمها النموذج."
    },
    papers: ["vaswani2017"]
  },
  {
    id: 2,
    title: "تطبيقات معالجة اللغات الطبيعية وآلية فهم اللغة",
    subtitle: "Sentiment Analysis • Text Classification • Information Extraction • NLG • Next-Token Prediction",
    labLink: "softmax",
    intro: "كيف تتحول حروف صماء إلى قدرة على استشعار رضا العملاء، واستخراج الكيانات الطبية والمالية، وتوقع الكلمة التالية بدقة مذهلة؟",
    theory: `
      <h3>1. كيف "يفهم" الذكاء الاصطناعي لغة البشر ويتوقع الكلمة التالية؟</h3>
      <p>لا يمتلك النموذج وعياً بشرياً، بل يُسقط الكلمات في <strong>فضاء متجهي متعدد الأبعاد (Vector Space)</strong> حيث تعبّر المسافة والزاوية بين المتجهات عن التشابه الدلالي. وفي النماذج التوليدية (مثل GPT)، يتم التنبؤ بالكلمة التالية عبر حساب التوزيع الاحتمالي فوق جميع كلمات القاموس (مثلاً 50,000 كلمة) باستخدام دالة <code>Softmax</code>، ثم اختيار الكلمة الأعلى احتمالاً أو أخذ عينة وفق معامل الحرارة (<code>Temperature</code>).</p>
      <h3>2. التطبيقات الواقعية الأربعة الكبرى</h3>
      <ul>
        <li><strong>تحليل المشاعر (Sentiment Analysis):</strong> تحديد القطبية (إيجابي/سلبي/محايد) أو المشاعر الدقيقة (غضب، رضا، حزن) في مراجعات المطاعم والعيادات والمنتجات.</li>
        <li><strong>تصنيف النصوص (Text Classification):</strong> توجيه تذاكر الدعم الفني، كشف الأخبار المضللة، وفلترة البريد المزعج (Spam).</li>
        <li><strong>استخراج المعلومات (Information Extraction):</strong> يتضمن <strong>NER</strong> (استخراج أسماء الأشخاص والأدوية والتواريخ) واستخراج العلاقات (Relation Extraction).</li>
        <li><strong>توليد اللغة الطبيعية (NLG):</strong> التلخيص الاستخلاصي والتجريدي، الترجمة الفورية، وكتابة التقارير الطبية والمالية.</li>
      </ul>
    `,
    math: `P(w_t | w_1, ..., w_{t-1}) = exp(z_{w_t} / T) / Σ_j exp(z_j / T)`,
    svg: `<svg viewBox="0 0 740 140" xmlns="http://www.w3.org/2000/svg">
      <rect x="15" y="35" width="185" height="65" rx="8" fill="#1E293B"/><text x="107" y="63" fill="#fff" text-anchor="middle" font-size="12">السياق المدخل:</text><text x="107" y="83" fill="#93C5FD" text-anchor="middle" font-size="12">"الذكاء الاصطناعي يطور ..."</text>
      <line x1="200" y1="67" x2="245" y2="67" stroke="#64748B" stroke-width="2"/>
      <rect x="245" y="35" width="175" height="65" rx="8" fill="#1D4ED8"/><text x="332" y="63" fill="#fff" text-anchor="middle" font-size="12">Language Model</text><text x="332" y="83" fill="#DBEAFE" text-anchor="middle" font-size="11">Logits → Softmax</text>
      <line x1="420" y1="67" x2="465" y2="67" stroke="#64748B" stroke-width="2"/>
      <rect x="465" y="15" width="255" height="105" rx="8" fill="#059669"/><text x="592" y="42" fill="#fff" text-anchor="middle" font-size="12" font-weight="bold">توزيع احتمالات الكلمة التالية:</text>
      <text x="592" y="65" fill="#ECFDF5" text-anchor="middle" font-size="11">• الطب (62%)   • التعليم (24%)</text>
      <text x="592" y="85" fill="#ECFDF5" text-anchor="middle" font-size="11">• الصناعة (10%)  • أخرى (4%)</text>
    </svg>`,
    code: `# مثال عملي: تحليل المشاعر واستخراج الكيانات باستخدام Hugging Face Pipelines (في Colab)
from transformers import pipeline

# 1. تحليل المشاعر العربي
sent_pipe = pipeline("sentiment-analysis", model="CAMeL-Lab/bert-base-arabic-camelbert-da-sentiment")
print("Sentiment:", sent_pipe("التشخيص كان دقيقاً والانتظار قصير جداً"))

# 2. التعرف على الكيانات المسماة (NER)
ner_pipe = pipeline("ner", model="CAMeL-Lab/bert-base-arabic-camelbert-mix-ner", grouped_entities=True)
print("Entities:", ner_pipe("زار الدكتور أحمد مستشفى الثورة في تعز يوم الإثنين"))`,
    challenge: {
      prompt: "تحدٍ تطبيقي: ماذا يحدث لتوزيع احتمالات الكلمة التالية إذا رفعنا معامل Temperature من 0.2 إلى 1.5؟",
      solution: "عند رفع Temperature تصبح الاحتمالات أكثر تسطحاً (أقرب للتساوي)، مما يزيد التنوع والإبداع لكنه يرفع أيضاً احتمالية الأخطاء أو الهلوسة."
    },
    quiz: {
      q: "ما المهمة التي تستخرج أسماء الأدوية والأعراض والتواريخ من تقرير طبي غير منظم؟",
      options: ["Sentiment Analysis", "Named Entity Recognition (NER)", "Padding", "Stemming"],
      ans: 1,
      exp: "NER هي المهمة المتخصصة في تحديد وتصنيف الكيانات المسماة داخل النصوص."
    },
    papers: ["devlin2019", "obeid2020"]
  },
  {
    id: 3,
    title: "معالجة النصوص وتنظيف البيانات و CAMeL Tools",
    subtitle: "HTML/URLs • Unicode NFC • Normalization • Stop Words • Stemming vs Lemmatization • CAMeL Tools",
    labLink: "clean",
    intro: "النصوص الواقعية مليئة بالضوضاء (وسوم HTML، روابط، تشكيل غير متسق، همزات متباينة، إيموجي، وأخطاء إملائية). تغطي هذه الوحدة التنظيف المنهجي وتخصص قسماً عميقاً لمكتبة CAMeL Tools للغة العربية.",
    theory: `
      <h3>1. مراحل التنظيف البنيوي (Structural Cleaning)</h3>
      <p>تشمل إزالة وسوم <code>&lt;HTML&gt;</code>، والروابط (URLs)، وعلامات الترقيم غير الدلالية، وتوحيد المسافات، وتحويل الأرقام العربية الشرقية (٠-٩) إلى غربية (0-9) عند الحاجة، وتطبيق تطبيع <strong>Unicode NFC</strong> لضمان تمثيل موحد للحروف المركبة، والتعامل الذكي مع <strong>Emojis</strong> (إما حذفها أو تحويلها لنص دلالي في تحليل المشاعر).</p>
      <h3>2. التنظيف اللغوي (Linguistic Preprocessing)</h3>
      <ul>
        <li><strong>كلمات التوقف (Stop Words):</strong> حذف الكلمات عالية التكرار قليلة الدلالة (مثل: في، من، على) — مع الحذر في تحليل المشاعر من حذف أدوات النفي مثل "لا" و"لم"!</li>
        <li><strong>Stemming مقابل Lemmatization:</strong> التجذير (Stemming) يقص اللواحق بقواعد سريعة قد تنتج كلمة غير حقيقية، أما الرد للأصل المعجمي (Lemmatization) فيعتمد على الصرف والمعجم لإنتاج كلمة صحيحة (مثل: "يكتبون" ← "كتب").</li>
        <li><strong>البيانات المفقودة والتكرارات والكلمات النادرة:</strong> حذف الصفوف الفارغة (<code>dropna</code>) والمكررة (<code>drop_duplicates</code>) لمنع تسرب البيانات بين التدريب والاختبار.</li>
      </ul>
      <h3>3. درس متخصص: معالجة اللغة العربية بمكتبة CAMeL Tools</h3>
      <p>تواجه العربية تحديات فريدة: تعدد أشكال الألف (أ، إ، آ، ا)، التاء المربوطة والهاء (ة، ه)، الياء والألف المقصورة (ي، ى)، التشكيل، والتطويل (ـ)، فضلاً عن تعدد اللهجات. توفر <strong>CAMeL Tools</strong> أدوات دقيقة لكل منها، بالإضافة إلى المحلل الصرفي ومحدد اللهجات ومصنف المشاعر.</p>
    `,
    math: `Normalization(أ، إ، آ → ا)  ∧  Dediacritization(َ ً ُ ٌ ِ ٍ ْ ّ → ∅)  ∧  Unicode(NFC)`,
    svg: `<svg viewBox="0 0 760 125" xmlns="http://www.w3.org/2000/svg">
      <rect x="10" y="25" width="165" height="65" rx="8" fill="#D97706"/><text x="92" y="53" fill="#fff" text-anchor="middle" font-size="12">نص عربي خام</text><text x="92" y="73" fill="#FEF3C7" text-anchor="middle" font-size="10">HTML + URL + تشكيل</text>
      <rect x="200" y="25" width="165" height="65" rx="8" fill="#1D4ED8"/><text x="282" y="53" fill="#fff" text-anchor="middle" font-size="12">تنظيف Regex + NFC</text><text x="282" y="73" fill="#DBEAFE" text-anchor="middle" font-size="10">إزالة الضوضاء البنيوية</text>
      <rect x="390" y="25" width="165" height="65" rx="8" fill="#7C3AED"/><text x="472" y="53" fill="#fff" text-anchor="middle" font-size="12">CAMeL Tools</text><text x="472" y="73" fill="#EDE9FE" text-anchor="middle" font-size="10">تطبيع + تحليل صرفي</text>
      <rect x="580" y="25" width="165" height="65" rx="8" fill="#059669"/><text x="662" y="53" fill="#fff" text-anchor="middle" font-size="12">نص نظيف معياري</text><text x="662" y="73" fill="#ECFDF5" text-anchor="middle" font-size="10">جاهز للتجزئة والتمثيل</text>
    </svg>`,
    code: `# كود تنظيف عربي احترافي باستخدام Regex و Unicode و CAMeL Tools (في Google Colab)
# !pip install -q camel-tools
import re, unicodedata
from camel_tools.utils.normalize import normalize_alef_ar, normalize_alef_maksura_ar, normalize_teh_marbuta_ar
from camel_tools.utils.dediac import dediac_ar

def clean_arabic_pro(text: str) -> str:
    if not isinstance(text, str): return ""
    text = unicodedata.normalize("NFC", text)
    text = re.sub(r"<[^>]+>", " ", text)            # إزالة HTML
    text = re.sub(r"https?://\S+|www\.\S+", "", text) # إزالة الروابط
    text = re.sub(r"\u0640+", "", text)             # إزالة التطويل
    text = dediac_ar(text)                          # إزالة التشكيل
    text = normalize_alef_ar(text)                  # أ، إ، آ -> ا
    text = normalize_alef_maksura_ar(text)          # ى -> ي
    text = normalize_teh_marbuta_ar(text)           # ة -> ه
    text = re.sub(r"\s+", " ", text).strip()
    return text

print(clean_arabic_pro("<p>مَـــرْحَباً بِكُمْ في أَكاديميّة الذّكاء الاصطناعي! https://ai.edu</p>"))`,
    challenge: {
      prompt: "تحدٍ نقدي: لماذا قد يؤدي حذف كلمات التوقف (Stop Words) بشكل أعمى إلى تدمير دقة نموذج تحليل المشاعر؟",
      solution: "لأن قوائم Stop Words الافتراضية تحتوي غالباً على أدوات النفي مثل (لا، لم، ليس، not، never)، وحذفها يحول جملة 'الخدمة ليست جيدة' إلى 'الخدمة جيدة' فيعكس المعنى تماماً!"
    },
    quiz: {
      q: "ما الخطأ الشائع عند إزالة Stop Words في مهام تحليل المشاعر؟",
      options: ["إزالة وسوم HTML", "حذف أدوات النفي مثل 'لا' و'ليس' مما يعكس قطبية الجملة", "توحيد المسافات", "استخدام Unicode NFC"],
      ans: 1,
      exp: "أدوات النفي حاسمة في تحديد المشاعر، ويجب استثناؤها من قائمة كلمات التوقف عند بناء نماذج Sentiment Analysis."
    },
    papers: ["obeid2020"]
  },
  {
    id: 4,
    title: "تقسيم النصوص وتمثيلها رقمياً (Tokenization & Vectorization)",
    subtitle: "Word/Char/Subword • BPE • WordPiece • SentencePiece • BoW • TF-IDF • LabelEncoder • Sparse Matrix",
    labLink: "vec",
    intro: "ننتقل هنا من النصوص النظيفة إلى التمثيل الرياضي: كيف تجزئ النماذج الحديثة الكلمات النادرة عبر BPE وWordPiece، وكيف نبني مصفوفات BoW وTF-IDF المبعثرة.",
    theory: `
      <h3>1. خوارزميات التجزئة (Tokenization Algorithms)</h3>
      <ul>
        <li><strong>Word & Character Tokenization:</strong> تجزئة الكلمات تفشل مع الكلمات الجديدة (OOV)، وتجزئة الحروف تنتج تسلسلات طويلة جداً تضعف المعنى الدلالي.</li>
        <li><strong>Subword Tokenization (الحل الحديث):</strong> تقسيم الكلمات النادرة إلى مقاطع فرعية مع إبقاء الكلمات الشائعة كاملة. تشمل <strong>BPE</strong> (في GPT)، و<strong>WordPiece</strong> (في BERT)، و<strong>SentencePiece</strong> (في T5 وLLaMA).</li>
      </ul>
      <h3>2. التمثيل الرقمي الكلاسيكي: BoW و TF-IDF و fit_transform()</h3>
      <p>في مثالنا المعياري <code>corpus = ["i like ai", "i love python", "i like python"]</code>، تقوم دالة <code>fit_transform()</code> بخطوتين: <strong>fit</strong> (بناء القاموس وحساب تردد المستندات IDF على بيانات التدريب فقط) ثم <strong>transform</strong> (تحويل كل نص إلى صف رقمي).</p>
      <div class="callout warn"><strong>الفرق الحاسم بين TF-IDF و LabelEncoder:</strong> يُستخدم <code>TfidfVectorizer</code> لتمثيل <strong>المدخلات النصية (X)</strong> كمصفوفة ميزات، بينما يُستخدم <code>LabelEncoder</code> حصرياً لترميز <strong>الفئات المستهدفة (y)</strong>. لا يجوز أبداً استخدام LabelEncoder لتمثيل كلمات المدخلات لأنه يفرض ترتيباً حسابياً وهمياً (مثل أن الكلمة 5 أكبر من الكلمة 1).</div>
      <h3>3. المصفوفة المبعثرة (Sparse Matrix) مقابل الكثيفة (Dense Matrix)</h3>
      <p>في نصوص حقيقية بقاموس 50,000 كلمة، تحتوي الجملة الواحدة على ~15 كلمة فقط، أي أن <strong>99.97% من المصفوفة أصفار</strong>! لذا تخزنها <code>Scikit-learn</code> بتنسيق <code>CSR Sparse Matrix</code> (يحفظ فقط القيم غير الصفرية وإحداثياتها)، مما يقلل استهلاك الذاكرة من جيجابايتات إلى ميجابايتات.</p>
    `,
    math: `TF-IDF(t, d) = TF(t, d) × [ log((1 + N) / (1 + df(t))) + 1 ]`,
    svg: `<svg viewBox="0 0 760 135" xmlns="http://www.w3.org/2000/svg">
      <rect x="10" y="20" width="200" height="90" rx="8" fill="#1E293B"/><text x="110" y="46" fill="#fff" text-anchor="middle" font-size="12" font-weight="bold">Corpus (3 Docs)</text><text x="110" y="68" fill="#93C5FD" text-anchor="middle" font-size="11">"i like ai"</text><text x="110" y="86" fill="#93C5FD" text-anchor="middle" font-size="11">"i love python"</text><text x="110" y="102" fill="#93C5FD" text-anchor="middle" font-size="11">"i like python"</text>
      <rect x="240" y="20" width="220" height="90" rx="8" fill="#1D4ED8"/><text x="350" y="48" fill="#fff" text-anchor="middle" font-size="12" font-weight="bold">TfidfVectorizer.fit_transform()</text><text x="350" y="72" fill="#DBEAFE" text-anchor="middle" font-size="11">Vocab: [ai, like, love, python]</text><text x="350" y="92" fill="#DBEAFE" text-anchor="middle" font-size="10">(حذف 'i' لأن طولها حرف واحد)</text>
      <rect x="490" y="20" width="255" height="90" rx="8" fill="#059669"/><text x="617" y="48" fill="#fff" text-anchor="middle" font-size="12" font-weight="bold">CSR Sparse Matrix (3 × 4)</text><text x="617" y="72" fill="#ECFDF5" text-anchor="middle" font-size="11">(0,0)=0.796  (0,1)=0.605</text><text x="617" y="92" fill="#ECFDF5" text-anchor="middle" font-size="11">توفير هائل في الذاكرة RAM</text>
    </svg>`,
    code: `from sklearn.feature_extraction.text import CountVectorizer, TfidfVectorizer
from sklearn.preprocessing import LabelEncoder

corpus = ["i like ai", "i love python", "i like python"]
labels = ["ai_topic", "coding_topic", "coding_topic"]

# 1. تمثيل النصوص (X) بـ TF-IDF -> ينتج Sparse Matrix
tfidf = TfidfVectorizer()
X_sparse = tfidf.fit_transform(corpus)

# 2. ترميز الفئات (y) بـ LabelEncoder
le = LabelEncoder()
y = le.fit_transform(labels)

print("Vocabulary:", tfidf.get_feature_names_out())
print("Sparse Type:", type(X_sparse))
print("Dense View:\n", X_sparse.toarray().round(3))
print("Encoded Labels (y):", y)`,
    challenge: {
      prompt: "تحدٍ برمجي: لماذا يجب استدعاء fit_transform() على بيانات التدريب فقط، بينما نستدعي transform() فقط على بيانات الاختبار؟",
      solution: "لمنع تسرب البيانات (Data Leakage)؛ لأن استدعاء fit على بيانات الاختبار يجعل النموذج يطلع مسبقاً على قاموس وإحصائيات IDF لبيانات الاختبار."
    },
    quiz: {
      q: "ما الخوارزمية التي تعتمد عليها نماذج GPT الحديثة في تجزئة الكلمات إلى مقاطع فرعية؟",
      options: ["LabelEncoder", "Byte-Pair Encoding (BPE)", "One-Hot Encoding", "Porter Stemmer"],
      ans: 1,
      exp: "تعتمد عائلة GPT على Byte-Pair Encoding (BPE) لدمج أكثر أزواج البايتات/الرموز تكراراً."
    },
    papers: ["sennrich2016"]
  },
  {
    id: 5,
    title: "التعلم الآلي وبناء نماذج تصنيف النصوص وتقييمها",
    subtitle: "Supervised vs Unsupervised • Train/Val/Test • Confusion Matrix • Precision/Recall/F1 • Overfitting",
    labLink: "metrics",
    intro: "بناء نموذج تصنيف نصوص هو نصف المهمة؛ النصف الأهم هو تقييمه علمياً وكشف مشاكل فرط التخصيص (Overfitting) أو عدم توازن الفئات.",
    theory: `
      <h3>1. التعلم الخاضع للإشراف مقابل غير الخاضع للإشراف</h3>
      <p>في <strong>Supervised Learning</strong> نملك نصوصاً موسومة مسبقاً (مثل مراجعة + تصنيفها إيجابي/سلبي). أما في <strong>Unsupervised Learning</strong> فنكتشف البنية المخفية دون وسوم (مثل تجميع المواضيع Topic Modeling بـ LDA أو K-Means).</p>
      <h3>2. لماذا لا تكفي Accuracy وحدها؟</h3>
      <p>تخيّل نظام كشف رسائل احتيالية حيث 98% من الرسائل سليمة و2% فقط احتيالية. نموذج غبي يصنف كل شيء "سليم" سيحقق <strong>Accuracy = 98%</strong> لكنه فاشل تماماً! هنا نلجأ إلى <strong>Confusion Matrix</strong> ومقاييس <strong>Precision</strong> (دقة التوقع الإيجابي) و<strong>Recall</strong> (نسبة ما التقطناه من الحالات الإيجابية الحقيقية) و<strong>F1-Score</strong> (المتوسط التوافقي بينهما).</p>
    `,
    math: `Precision = TP/(TP+FP)  |  Recall = TP/(TP+FN)  |  F1 = 2·P·R / (P+R)`,
    svg: `<svg viewBox="0 0 700 130" xmlns="http://www.w3.org/2000/svg">
      <rect x="20" y="30" width="380" height="60" rx="8" fill="#1D4ED8"/><text x="210" y="58" fill="#fff" text-anchor="middle" font-size="13" font-weight="bold">Train Set (70%)</text><text x="210" y="78" fill="#DBEAFE" text-anchor="middle" font-size="11">تعلم الأوزان (fit)</text>
      <rect x="415" y="30" width="125" height="60" rx="8" fill="#D97706"/><text x="477" y="58" fill="#fff" text-anchor="middle" font-size="13" font-weight="bold">Val (15%)</text><text x="477" y="78" fill="#FEF3C7" text-anchor="middle" font-size="11">ضبط Hyperparams</text>
      <rect x="555" y="30" width="125" height="60" rx="8" fill="#059669"/><text x="617" y="58" fill="#fff" text-anchor="middle" font-size="13" font-weight="bold">Test (15%)</text><text x="617" y="78" fill="#ECFDF5" text-anchor="middle" font-size="11">التقييم النهائي</text>
    </svg>`,
    code: `from sklearn.pipeline import Pipeline
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.linear_model import LogisticRegression
from sklearn.model_selection import train_test_split
from sklearn.metrics import classification_report

texts = ["منتج رائع جداً", "خدمة سيئة للغاية", "ممتاز وأنصح به", "تجربة فاشلة", "جودة عالية وسعر مناسب", "تأخير كبير وتعامل سيئ"]
y = [1, 0, 1, 0, 1, 0]

X_tr, X_te, y_tr, y_te = train_test_split(texts, y, test_size=0.33, random_state=42, stratify=y)

# استخدام Pipeline يمنع تسرب البيانات تلقائياً
clf = Pipeline([
    ("tfidf", TfidfVectorizer(ngram_range=(1, 2))),
    ("model", LogisticRegression(C=1.0))
])
clf.fit(X_tr, y_tr)
print(classification_report(y_te, clf.predict(X_te)))`,
    challenge: {
      prompt: "تحدٍ تطبيقي: في نظام طبي لاكتشاف مرض خطير من تقارير المرضى، أيهما أكثر خطورة: False Positive أم False Negative؟ وأي مقياس نركز عليه؟",
      solution: "False Negative (إخبار مريض مصاب بأنه سليم) هو الأخطر؛ لذلك نركز على تعظيم مقياس Recall."
    },
    quiz: {
      q: "ما المقياس الأنسب لتقييم نموذج تصنيف نصوص على مجموعة بيانات غير متوازنة الفئات؟",
      options: ["Accuracy فقط", "F1-Score (الجمع بين Precision و Recall)", "عدد الكلمات في القاموس", "حجم الملف"],
      ans: 1,
      exp: "F1-Score يوازن بين Precision وRecall ولا ينخدع بعدم توازن الفئات مثل Accuracy."
    },
    papers: []
  },
  {
    id: 6,
    title: "الشبكات العصبية والتعلم العميق من الصفر",
    subtitle: "Neurons • Weights & Bias • Forward/Backprop • Gradient Descent • Sigmoid vs Softmax • EarlyStopping",
    labLink: "nn",
    intro: "نغوص هنا في الآلية الرياضية للتعلم العميق: كيف تحسب الخلية العصبية مخرجاتها، وكيف تصحح الشبكة أوزانها عبر الانتشار العكسي (Backpropagation) والانحدار التدرجي.",
    theory: `
      <h3>1. الانتشار الأمامي (Forward) والعكسي (Backpropagation)</h3>
      <p>في <strong>Forward Propagation</strong> تمر المدخلات عبر الطبقات: <code>z = W·x + b</code> ثم دالة التفعيل <code>a = σ(z)</code> لحساب التوقع <code>ŷ</code> ومقارنته بالقيمة الحقيقية <code>y</code> عبر دالة الخسارة (مثل Binary Cross-Entropy). في <strong>Backpropagation</strong> نستخدم قاعدة السلسلة (Chain Rule) لحساب مشتقة الخسارة بالنسبة لكل وزن <code>∂L/∂w</code> ثم نحدّث الأوزان: <code>w_new = w - η · (∂L/∂w)</code> حيث <code>η</code> هو معدل التعلم (Learning Rate).</p>
      <h3>2. Sigmoid مقابل Softmax ومنع Overfitting</h3>
      <ul>
        <li><strong>Sigmoid:</strong> للتصنيف الثنائي (مخرج واحد بين 0 و 1) أو متعدد التسميات غير المتنافية.</li>
        <li><strong>Softmax:</strong> للتصنيف متعدد الفئات المتنافية (مجموع الاحتمالات = 1).</li>
        <li><strong>EarlyStopping & Dropout:</strong> يوقف EarlyStopping التدريب عند بدء ارتفاع خسارة التحقق (<code>val_loss</code>)، بينما يعطل Dropout نسبة عشوائية من الخلايا أثناء التدريب لإجبار الشبكة على التعميم.</li>
      </ul>
    `,
    math: `w_{t+1} = w_t - η · (∂L / ∂w_t)   |   Sigmoid(z) = 1 / (1 + e^{-z})`,
    svg: `<svg viewBox="0 0 740 165" xmlns="http://www.w3.org/2000/svg">
      <circle cx="80" cy="45" r="22" fill="#1D4ED8"/><text x="80" y="50" fill="#fff" text-anchor="middle" font-size="13">x₁</text>
      <circle cx="80" cy="120" r="22" fill="#1D4ED8"/><text x="80" y="125" fill="#fff" text-anchor="middle" font-size="13">x₂</text>
      <line x1="102" y1="45" x2="260" y2="82" stroke="#64748B" stroke-width="2"/><text x="180" y="52" fill="#64748B" font-size="12">w₁</text>
      <line x1="102" y1="120" x2="260" y2="82" stroke="#64748B" stroke-width="2"/><text x="180" y="118" fill="#64748B" font-size="12">w₂</text>
      <circle cx="290" cy="82" r="30" fill="#7C3AED"/><text x="290" y="87" fill="#fff" text-anchor="middle" font-size="12">Σ + b</text>
      <line x1="320" y1="82" x2="400" y2="82" stroke="#64748B" stroke-width="2"/>
      <rect x="400" y="57" width="95" height="50" rx="8" fill="#059669"/><text x="447" y="87" fill="#fff" text-anchor="middle" font-size="12">σ(z)</text>
      <line x1="495" y1="82" x2="555" y2="82" stroke="#64748B" stroke-width="2"/>
      <rect x="555" y="57" width="150" height="50" rx="8" fill="#D97706"/><text x="630" y="80" fill="#fff" text-anchor="middle" font-size="12">Loss(ŷ, y)</text><text x="630" y="97" fill="#FEF3C7" text-anchor="middle" font-size="10">← Backprop لتحديث w</text>
    </svg>`,
    code: `import tensorflow as tf
from tensorflow.keras import layers, models, callbacks

model = models.Sequential([
    layers.Dense(64, activation='relu', input_shape=(20,)),
    layers.Dropout(0.3),
    layers.Dense(32, activation='relu'),
    layers.Dense(3, activation='softmax') # 3 فئات متنافية
])

model.compile(
    optimizer=tf.keras.optimizers.Adam(learning_rate=0.001),
    loss='sparse_categorical_crossentropy',
    metrics=['accuracy']
)
es = callbacks.EarlyStopping(monitor='val_loss', patience=3, restore_best_weights=True)
model.summary()`,
    challenge: {
      prompt: "تحدٍ تفاعلي: جرب في مختبر الشبكة العصبية رفع Learning Rate إلى قيمة عالية جداً (مثل 5.0)، ماذا يحدث لقيمة الخسارة؟",
      solution: "تقفز الأوزان فوق نقطة الحد الأدنى للخسارة (Overshooting) فتتذبذب الخسارة أو تنفجر بدلاً من التقارب."
    },
    quiz: {
      q: "ما وظيفة تقنية EarlyStopping أثناء تدريب الشبكة العصبية؟",
      options: ["تسريع التجزئة", "إيقاف التدريب تلقائياً عندما تتوقف خسارة التحقق (val_loss) عن التحسن لمنع Overfitting", "تحويل PyTorch إلى TensorFlow", "حذف طبقة المخرجات"],
      ans: 1,
      exp: "EarlyStopping يراقب أداء التحقق ويوقف التدريب قبل أن يبدأ النموذج بحفظ الضوضاء."
    },
    papers: []
  },
  {
    id: 7,
    title: "بناء نماذج NLP باستخدام الشبكات العصبية والتضمينات",
    subtitle: "Tokenization → Padding → Embedding (3D Tensor) → BiLSTM • Word2Vec • GloVe • FastText vs BERT",
    labLink: "embed",
    intro: "كيف تدخل جمل بأطوال مختلفة إلى شبكة عصبية وتتعلّم المعاني الدلالية؟ نستعرض هنا رحلة البيانات من مصفوفة ثنائية الأبعاد إلى تنسور ثلاثي الأبعاد، ونقارن التضمينات الثابتة والسياقية.",
    theory: `
      <h3>1. تطور شكل البيانات (Tensor Shapes) داخل شبكة NLP</h3>
      <ol>
        <li><strong>Tokenization:</strong> تحويل كل جملة إلى قائمة أرقام بأطوال مختلفة.</li>
        <li><strong>Padding:</strong> توحيد الطول إلى <code>max_len</code> عبر إضافة أصفار ← نحصل على مصفوفة <strong>2D</strong> بشكل <code>(batch_size, max_len)</code>.</li>
        <li><strong>Embedding Layer:</strong> تحويل كل رقم إلى متجه كثيف بطول <code>embed_dim</code> ← نحصل على تنسور <strong>3D</strong> بشكل <code>(batch_size, max_len, embed_dim)</code>.</li>
        <li><strong>Sequence Processing (BiLSTM / GRU):</strong> معالجة التسلسل من اليمين لليسار ومن اليسار لليمين لالتقاط السياق.</li>
      </ol>
      <h3>2. التضمينات الثابتة (Static) مقابل السياقية (Contextual)</h3>
      <p>نماذج <strong>Word2Vec</strong> و<strong>GloVe</strong> و<strong>FastText</strong> تعطي الكلمة متجهاً واحداً ثابتاً مهما كان السياق (مثلاً كلمة "عين" في "عين الماء" و"عين الإنسان" لها نفس المتجه!). أما <strong>BERT</strong> فيولد <strong>تضميناً سياقياً (Contextual Embedding)</strong> يتغير ديناميكياً حسب الكلمات المحيطة.</p>
    `,
    math: `Input: (B, L)  →  Embedding(V, D)  →  Output: (B, L, D)  →  BiLSTM(H)  →  (B, 2H)`,
    svg: `<svg viewBox="0 0 760 120" xmlns="http://www.w3.org/2000/svg">
      <rect x="10" y="25" width="130" height="60" rx="8" fill="#1E293B"/><text x="75" y="52" fill="#fff" text-anchor="middle" font-size="11">Token IDs</text><text x="75" y="70" fill="#94A3B8" text-anchor="middle" font-size="10">[12, 45, 7]</text>
      <rect x="160" y="25" width="135" height="60" rx="8" fill="#1D4ED8"/><text x="227" y="52" fill="#fff" text-anchor="middle" font-size="11">Padding (2D)</text><text x="227" y="70" fill="#DBEAFE" text-anchor="middle" font-size="10">[12, 45, 7, 0, 0]</text>
      <rect x="315" y="25" width="145" height="60" rx="8" fill="#7C3AED"/><text x="387" y="52" fill="#fff" text-anchor="middle" font-size="11">Embedding (3D)</text><text x="387" y="70" fill="#EDE9FE" text-anchor="middle" font-size="10">(Batch, 5, 64)</text>
      <rect x="480" y="25" width="130" height="60" rx="8" fill="#0F766E"/><text x="545" y="52" fill="#fff" text-anchor="middle" font-size="11">BiLSTM</text><text x="545" y="70" fill="#CCFBF1" text-anchor="middle" font-size="10">سياق ثنائي الاتجاه</text>
      <rect x="630" y="25" width="115" height="60" rx="8" fill="#059669"/><text x="687" y="52" fill="#fff" text-anchor="middle" font-size="11">Dense Output</text><text x="687" y="70" fill="#ECFDF5" text-anchor="middle" font-size="10">Sigmoid/Softmax</text>
    </svg>`,
    code: `from tensorflow.keras.preprocessing.text import Tokenizer
from tensorflow.keras.preprocessing.sequence import pad_sequences
from tensorflow.keras import layers, models

texts = ["الخدمة ممتازة", "الانتظار طويل جداً والخدمة سيئة"]
tok = Tokenizer(num_words=5000, oov_token="<OOV>")
tok.fit_on_texts(texts)
padded = pad_sequences(tok.texts_to_sequences(texts), maxlen=6, padding='post')

model = models.Sequential([
    layers.Embedding(input_dim=5000, output_dim=64, input_length=6),
    layers.Bidirectional(layers.LSTM(32)),
    layers.Dense(1, activation='sigmoid')
])
print("2D Padded Shape:", padded.shape)
print(padded)`,
    challenge: {
      prompt: "تحدٍ علمي: لماذا يتفوق FastText على Word2Vec عند معالجة اللغة العربية؟",
      solution: "لأن العربية لغة غنية بالاشتقاقات واللواحق (كتب، يكتبون، مكتبة)، وFastText يبني متجه الكلمة من مقاطعها الفرعية (Character n-grams) فيلتقط الجذر المشترك حتى للكلمات الجديدة."
    },
    quiz: {
      q: "ما الفرق الجوهري بين Word2Vec و BERT في تمثيل الكلمات؟",
      options: ["Word2Vec سياقي وBERT ثابت", "Word2Vec يعطي متجهاً ثابتاً لكل كلمة بينما BERT يعطي متجهاً سياقياً يتغير حسب الجملة", "BERT لا يستخدم أرقاماً", "لا يوجد فرق"],
      ans: 1,
      exp: "التضمينات السياقية في BERT تحل مشكلة تعدد المعاني (Polysemy) لأن المتجه يتأثر بكل كلمات الجملة."
    },
    papers: ["mikolov2013", "bojanowski2017"]
  },
  {
    id: 8,
    title: "أطر التعلم العميق: TensorFlow و Keras و PyTorch",
    subtitle: "TensorFlow/Keras Relationship • PyTorch Dynamic Graphs • Framework Selection Guide",
    labLink: "nn",
    intro: "مقارنة أكاديمية وهندسية دقيقة بين أشهر أطر التعلم العميق، مع تصحيح الفهم الخاطئ حول العلاقة بين TensorFlow وKeras.",
    theory: `
      <h3>1. العلاقة الحقيقية بين TensorFlow و Keras</h3>
      <p><strong>Keras</strong> ليست إطاراً منفصلاً ينافس TensorFlow، بل هي <strong>واجهة برمجية عالية المستوى (High-Level API)</strong> تعمل افتراضياً فوق TensorFlow (<code>tf.keras</code>) وتدعم في إصدار <strong>Keras 3</strong> العمل فوق TensorFlow وPyTorch وJAX معاً.</p>
      <h3>2. متى نختار TensorFlow/Keras ومتى نختار PyTorch؟</h3>
      <ul>
        <li><strong>اختر TensorFlow + Keras:</strong> عند بناء نماذج سريعة الإنتاج، أو النشر على الهواتف (TFLite) أو المتصفح مباشرة (TensorFlow.js).</li>
        <li><strong>اختر PyTorch:</strong> للأبحاث الأكاديمية، والعمل المكثف مع Hugging Face Transformers، وبناء معماريات مخصصة تحتاج مرونة عالية في حلقة التدريب.</li>
      </ul>
    `,
    math: `Keras 3 API  →  Backend ∈ { TensorFlow, PyTorch, JAX }`,
    svg: `<svg viewBox="0 0 700 120" xmlns="http://www.w3.org/2000/svg">
      <rect x="20" y="20" width="310" height="80" rx="10" fill="#1D4ED8"/><text x="175" y="52" fill="#fff" text-anchor="middle" font-size="14" font-weight="bold">TensorFlow + Keras</text><text x="175" y="78" fill="#DBEAFE" text-anchor="middle" font-size="11">نشر إنتاجي قوي (TF.js • TFLite • SavedModel)</text>
      <rect x="370" y="20" width="310" height="80" rx="10" fill="#D97706"/><text x="525" y="52" fill="#fff" text-anchor="middle" font-size="14" font-weight="bold">PyTorch</text><text x="525" y="78" fill="#FEF3C7" text-anchor="middle" font-size="11">المعيار الذهبي للأبحاث و Hugging Face</text>
    </svg>`,
    code: `# بناء نفس الطبقة في PyTorch مقارنة بـ Keras
import torch
import torch.nn as nn

class ArabicClassifier(nn.Module):
    def __init__(self, vocab_size=5000, embed_dim=64):
        super().__init__()
        self.embedding = nn.Embedding(vocab_size, embed_dim)
        self.lstm = nn.LSTM(embed_dim, 32, batch_first=True, bidirectional=True)
        self.fc = nn.Linear(64, 1)

    def forward(self, x):
        emb = self.embedding(x)
        _, (h, _) = self.lstm(emb)
        out = torch.cat((h[-2], h[-1]), dim=1)
        return torch.sigmoid(self.fc(out))

print(ArabicClassifier())`,
    challenge: {
      prompt: "تحدٍ هندسي: إذا كنت تريد تشغيل نموذج NLP مدرب داخل صفحة HTML ثابتة (Static Space) بدون خادم Python، أي مسار تصدير تستخدم؟",
      solution: "تدريب النموذج بـ TensorFlow/Keras ثم تصديره إلى TensorFlow.js (أو تصدير PyTorch إلى ONNX Runtime Web)."
    },
    quiz: {
      q: "أي إطار يُعد الأكثر هيمنة حالياً في الأبحاث الأكاديمية ومكتبة Hugging Face؟",
      options: ["PyTorch", "jQuery", "Bootstrap", "SQLite"],
      ans: 0,
      exp: "PyTorch هو الإطار المفضل في الغالبية العظمى من الأوراق البحثية الحديثة ومنظومة Hugging Face."
    },
    papers: []
  },
  {
    id: 9,
    title: "بيئة العمل السحابية Google Colab وإدارة الموارد",
    subtitle: "GPU/TPU • Google Drive Integration • Hugging Face Login • Fixing CUDA OOM",
    labLink: "clean",
    intro: "الدليل العملي الكامل لاستغلال Google Colab في تدريب نماذج معالجة اللغات الطبيعية وتجنب الأخطاء الشائعة في الذاكرة وتعارض المكتبات.",
    theory: `
      <h3>1. أفضل ممارسات العمل على Google Colab</h3>
      <ul>
        <li>تفعيل <code>T4 GPU</code> من قائمة <code>Runtime → Change runtime type</code> قبل تشغيل أي تدريب عميق.</li>
        <li>ربط Google Drive لحفظ نقاط التحقق (Checkpoints) والبيانات المنظفة لأن بيئة Colab مؤقتة وتُمسح بعد انتهاء الجلسة.</li>
        <li>استخدام <code>!pip install -q</code> لتثبيت المكتبات، وتجنب تثبيت إصدارات متعارضة مع NumPy/PyTorch المثبتة مسبقاً.</li>
      </ul>
      <div class="callout warn"><strong>حلول خطأ نفاد الذاكرة (CUDA Out of Memory):</strong> (1) تقليل <code>batch_size</code> واستخدام <code>gradient_accumulation_steps</code>، (2) تفعيل الدقة المختلطة <code>fp16=True</code>، (3) تقليل <code>max_length</code> للتوكنات، (4) استدعاء <code>torch.cuda.empty_cache()</code>.</div>
    `,
    math: `Effective Batch Size = batch_size × gradient_accumulation_steps`,
    svg: `<svg viewBox="0 0 720 110" xmlns="http://www.w3.org/2000/svg">
      <rect x="15" y="25" width="155" height="55" rx="8" fill="#D97706"/><text x="92" y="57" fill="#fff" text-anchor="middle" font-size="12">Colab Notebook</text>
      <rect x="195" y="25" width="155" height="55" rx="8" fill="#059669"/><text x="272" y="57" fill="#fff" text-anchor="middle" font-size="12">NVIDIA T4 GPU</text>
      <rect x="375" y="25" width="155" height="55" rx="8" fill="#1D4ED8"/><text x="452" y="57" fill="#fff" text-anchor="middle" font-size="12">Google Drive</text>
      <rect x="555" y="25" width="150" height="55" rx="8" fill="#7C3AED"/><text x="630" y="57" fill="#fff" text-anchor="middle" font-size="12">HF Hub Push</text>
    </svg>`,
    code: `# تجهيز بيئة Colab احترافية لمشروع NLP
from google.colab import drive
import torch, gc

drive.mount('/content/drive')
device = "cuda" if torch.cuda.is_available() else "cpu"
print("Active Device:", device)

# تنظيف ذاكرة GPU عند الحاجة
gc.collect()
if device == "cuda":
    torch.cuda.empty_cache()`,
    challenge: {
      prompt: "تحدٍ عملي: تريد التدريب بـ Batch Size = 32 لكن ذاكرة GPU في Colab لا تتحمل أكثر من 8. كيف تحل المشكلة دون تغيير حجم الدفعة الفعلي؟",
      solution: "تضبط batch_size = 8 وتضبط gradient_accumulation_steps = 4، فيصبح الحجم الفعلي 8 × 4 = 32."
    },
    quiz: {
      q: "لماذا يُنصح بحفظ النماذج المدربة في Google Drive أو Hugging Face Hub عند العمل على Colab؟",
      options: ["لأن Colab يحذف الملفات المحلية تلقائياً عند إعادة تشغيل الجلسة أو انتهائها", "لأن Colab لا يدعم Python", "لزيادة سرعة الإنترنت", "لا يوجد سبب"],
      ans: 0,
      exp: "القرص المحلي في Colab مؤقت (Ephemeral) ويُفقد بمجرد انقطاع الجلسة."
    },
    papers: []
  },
  {
    id: 10,
    title: "منظومة Hugging Face ومعماريات المحولات (BERT, GPT, T5)",
    subtitle: "Model Hub • Dataset Hub • Spaces • Encoder-only • Decoder-only • Encoder-Decoder",
    labLink: "tok",
    intro: "نستكشف المنظومة التي تقود ثورة الذكاء الاصطناعي المفتوح، ونحلل الفروق المعمارية الجوهرية بين BERT وGPT وT5.",
    theory: `
      <h3>1. مكونات منظومة Hugging Face</h3>
      <p>تتكامل خمس ركائز: <strong>Model Hub</strong> (استضافة الأوزان)، <strong>Dataset Hub</strong> (تحميل البيانات بسطر واحد عبر <code>load_dataset</code>)، <strong>Transformers & Tokenizers</strong>، و<strong>Spaces</strong> (نشر تطبيقات Static أو Gradio أو Docker).</p>
      <h3>2. الفروق المعمارية بين المحولات الثلاثة</h3>
      <ul>
        <li><strong>Encoder-only (BERT / AraBERT / CAMeLBERT):</strong> انتباه ثنائي الاتجاه يقرأ الجملة كاملة دفعة واحدة؛ الأفضل للفهم والتصنيف وNER.</li>
        <li><strong>Decoder-only (GPT / LLaMA / Mistral):</strong> انتباه سببي (Causal Masking) يقرأ ما سبق فقط؛ الأفضل للتوليد والمحادثة.</li>
        <li><strong>Encoder-Decoder (T5 / AraT5 / BART):</strong> يقرأ النص المدخل في المشفّر ويولّد مخرجاً جديداً في فاكّ التشفير؛ الأفضل للترجمة والتلخيص.</li>
      </ul>
    `,
    math: `Attention(Q, K, V) = Softmax( (Q · K^T) / √d_k ) · V`,
    svg: `<svg viewBox="0 0 740 130" xmlns="http://www.w3.org/2000/svg">
      <rect x="15" y="20" width="225" height="85" rx="8" fill="#1D4ED8"/><text x="127" y="48" fill="#fff" text-anchor="middle" font-size="13" font-weight="bold">Encoder-only (BERT)</text><text x="127" y="70" fill="#DBEAFE" text-anchor="middle" font-size="11">Bidirectional Attention</text><text x="127" y="90" fill="#DBEAFE" text-anchor="middle" font-size="10">التصنيف • المشاعر • NER</text>
      <rect x="257" y="20" width="225" height="85" rx="8" fill="#059669"/><text x="370" y="48" fill="#fff" text-anchor="middle" font-size="13" font-weight="bold">Decoder-only (GPT)</text><text x="370" y="70" fill="#ECFDF5" text-anchor="middle" font-size="11">Causal / Autoregressive</text><text x="370" y="90" fill="#ECFDF5" text-anchor="middle" font-size="10">المحادثة • التوليد • البرمجة</text>
      <rect x="500" y="20" width="225" height="85" rx="8" fill="#7C3AED"/><text x="612" y="48" fill="#fff" text-anchor="middle" font-size="13" font-weight="bold">Encoder-Decoder (T5)</text><text x="612" y="70" fill="#EDE9FE" text-anchor="middle" font-size="11">Seq2Seq Architecture</text><text x="612" y="90" fill="#EDE9FE" text-anchor="middle" font-size="10">الترجمة • التلخيص • QA</text>
    </svg>`,
    code: `from transformers import AutoTokenizer, AutoModel
from datasets import load_dataset

# 1. تحميل مجموعة بيانات عربية مباشرة من Dataset Hub
ds = load_dataset("ar_res_reviews", split="train[:3]")
print("Sample review:", ds[0])

# 2. تحميل AraBERT واستخراج التمثيلات السياقية
model_id = "aubmindlab/bert-base-arabertv02"
tok = AutoTokenizer.from_pretrained(model_id)
model = AutoModel.from_pretrained(model_id)

inputs = tok("معالجة اللغات الطبيعية علم رائع", return_tensors="pt")
outputs = model(**inputs)
print("Contextual Embedding Shape:", outputs.last_hidden_state.shape)`,
    challenge: {
      prompt: "تحدٍ معماري: لماذا نقسم ناتج الضرب النقطي (Q·K^T) على الجذر التربيعي لـ d_k في معادلة Self-Attention؟",
      solution: "لمنع تضخم قيم الضرب النقطي عند الأبعاد الكبيرة، مما يدفع دالة Softmax لمناطق التشبع حيث تتلاشى التدرجات (Vanishing Gradients)."
    },
    quiz: {
      q: "ما المعمارية الأنسب لبناء نظام ترجمة آلية وتلخيص نصوص بصيغة Text-to-Text؟",
      options: ["Encoder-Decoder مثل T5", "Bag of Words", "LabelEncoder", "K-Means"],
      ans: 0,
      exp: "معمارية Encoder-Decoder مصممة خصيصاً لمهام تحويل تسلسل إلى تسلسل (Seq2Seq) مثل الترجمة والتلخيص."
    },
    papers: ["vaswani2017", "devlin2019", "raffel2020"]
  },
  {
    id: 11,
    title: "التوليد المعزز بالاسترجاع (RAG)",
    subtitle: "Ingestion • Chunking • Embeddings • Vector DB • Cosine Retrieval • Context Augmentation • Evaluation",
    labLink: "rag",
    intro: "تقنية RAG هي المعيار الهندسي الأبرز لربط النماذج اللغوية ببيانات المؤسسات والوثائق الخاصة دون إعادة تدريب مكلفة ومع تقليل الهلوسة.",
    theory: `
      <h3>1. المراحل السبع لخط أنابيب RAG</h3>
      <ol>
        <li><strong>Data Ingestion:</strong> استخراج النصوص من ملفات PDF وWord وقواعد البيانات.</li>
        <li><strong>Document Chunking:</strong> تقطيع المستندات إلى مقاطع (مثلاً 500 توكن مع تداخل Overlap بمقدار 50 توكن للحفاظ على السياق).</li>
        <li><strong>Embedding Generation:</strong> تحويل كل مقطع إلى متجه كثيف.</li>
        <li><strong>Vector Database:</strong> فهرسة المتجهات في FAISS أو Chroma أو Pinecone.</li>
        <li><strong>Retrieval:</strong> حساب التشابه الجيبي (Cosine Similarity) بين متجه السؤال ومتجهات المقاطع لاسترجاع أفضل Top-K مقاطع.</li>
        <li><strong>Context Augmentation:</strong> دمج المقاطع المسترجعة مع سؤال المستخدم داخل موجه منظم (System Prompt).</li>
        <li><strong>Generation & Evaluation:</strong> توليد الإجابة وتقييمها عبر <strong>Faithfulness</strong> (الالتزام بالسياق) و<strong>Answer Relevance</strong>.</li>
      </ol>
    `,
    math: `CosineSimilarity(q, d) = (q · d) / (||q|| · ||d||)   ∈ [-1, 1]`,
    svg: `<svg viewBox="0 0 760 125" xmlns="http://www.w3.org/2000/svg">
      <rect x="10" y="30" width="105" height="55" rx="8" fill="#1E293B"/><text x="62" y="62" fill="#fff" text-anchor="middle" font-size="11">PDF / Docs</text>
      <rect x="132" y="30" width="110" height="55" rx="8" fill="#1D4ED8"/><text x="187" y="62" fill="#fff" text-anchor="middle" font-size="11">Chunking</text>
      <rect x="260" y="30" width="120" height="55" rx="8" fill="#7C3AED"/><text x="320" y="62" fill="#fff" text-anchor="middle" font-size="11">Vector DB</text>
      <rect x="398" y="30" width="125" height="55" rx="8" fill="#0F766E"/><text x="460" y="62" fill="#fff" text-anchor="middle" font-size="11">Top-K Retrieval</text>
      <rect x="540" y="30" width="205" height="55" rx="8" fill="#059669"/><text x="642" y="62" fill="#fff" text-anchor="middle" font-size="11">Prompt + Context → LLM</text>
    </svg>`,
    code: `# تطبيق عملي مبسط للاسترجاع الدلالي في RAG باستخدام Sentence-Transformers و Cosine Similarity
# !pip install -q sentence-transformers scikit-learn
from sentence_transformers import SentenceTransformer
from sklearn.metrics.pairwise import cosine_similarity

model = SentenceTransformer("sentence-transformers/paraphrase-multilingual-MiniLM-L12-v2")
chunks = [
    "مكتبة CAMeL Tools طورتها جامعة نيويورك أبوظبي لمعالجة اللغة العربية.",
    "تقنية RAG تربط النموذج اللغوي بقاعدة بيانات متجهية لتقليل الهلوسة.",
    "يستخدم BERT معمارية Encoder-only لفهم السياق ثنائي الاتجاه."
]
query = "كيف تقلل تقنية RAG من الهلوسة؟"

emb_chunks = model.encode(chunks)
emb_query = model.encode([query])
scores = cosine_similarity(emb_query, emb_chunks)[0]
best = scores.argmax()
print(f"Best Chunk (score={scores[best]:.3f}):", chunks[best])`,
    challenge: {
      prompt: "تحدٍ هندسي: لماذا نضيف تداخلاً (Overlap) بين المقاطع عند تطبيق Document Chunking؟",
      solution: "حتى لا تنقطع جملة أو فكرة مهمة في منتصف الحد الفاصل بين مقطعين فتفقد معناها عند الاسترجاع."
    },
    quiz: {
      q: "ما المقياس الأكثر شيوعاً لحساب التقارب بين متجه السؤال ومتجهات المستندات في قواعد البيانات المتجهية؟",
      options: ["Cosine Similarity", "Label Encoding", "EarlyStopping", "Dropout"],
      ans: 0,
      exp: "التشابه الجيبي (Cosine Similarity) يقيس الزاوية بين المتجهين بغض النظر عن طولهما."
    },
    papers: ["lewis2020"]
  },
  {
    id: 12,
    title: "تدريب النماذج ونشرها وأتمتة سير العمل عبر n8n",
    subtitle: "Fine-Tuning • Push to HF Hub • Gradio & Static Spaces • n8n Webhooks & APIs",
    labLink: "rag",
    intro: "الخطوة النهائية لتحويل مشروعك الأكاديمي إلى تطبيق حي يراه المقيمون والجمهور، مع أتمتة تشغيله عبر n8n.",
    theory: `
      <h3>1. نشر النموذج والتطبيق على Hugging Face</h3>
      <p>بعد التدريب في Colab، نرفع النموذج والبيانات إلى حسابك عبر <code>push_to_hub()</code>. ثم ننشئ <strong>Hugging Face Space</strong> (إما <strong>Gradio</strong> لتطبيقات Python أو <strong>Static HTML</strong> لواجهات سريعة ومجانية بالكامل مثل هذه المنصة!).</p>
      <h3>2. الدور الصحيح لمنصة n8n (الأتمتة وليس التدريب)</h3>
      <div class="callout purple"><strong>قاعدة معمارية:</strong> لا تُستخدم <strong>n8n</strong> لتدريب الشبكات العصبية؛ بل هي محرك <strong>أتمتة سير العمل (Workflow Automation)</strong> يلتقط حدثاً (Webhook أو رسالة بريد) ← يرسل النص عبر <code>HTTP Request</code> إلى API نموذجك المنشور على Hugging Face ← يتسلم النتيجة ويحفظها في قاعدة بيانات أو يرسل إشعاراً تلقائياً.</div>
    `,
    math: `Trigger (Webhook)  →  HTTP POST (HF Inference API)  →  Action (DB / Email / Telegram)`,
    svg: `<svg viewBox="0 0 740 115" xmlns="http://www.w3.org/2000/svg">
      <rect x="15" y="25" width="155" height="58" rx="8" fill="#1D4ED8"/><text x="92" y="58" fill="#fff" text-anchor="middle" font-size="12">Colab Fine-Tuning</text>
      <rect x="195" y="25" width="155" height="58" rx="8" fill="#7C3AED"/><text x="272" y="58" fill="#fff" text-anchor="middle" font-size="12">HF Hub + Space</text>
      <rect x="375" y="25" width="155" height="58" rx="8" fill="#D97706"/><text x="452" y="58" fill="#fff" text-anchor="middle" font-size="12">REST API / Webhook</text>
      <rect x="555" y="25" width="165" height="58" rx="8" fill="#059669"/><text x="637" y="58" fill="#fff" text-anchor="middle" font-size="12">n8n Workflow</text>
    </svg>`,
    code: `# مثال رفع نموذج إلى Hugging Face Hub وتشغيل واجهة Gradio
# 1. داخل Colab بعد التدريب:
# model.push_to_hub("username/arabic-sentiment-model")
# tokenizer.push_to_hub("username/arabic-sentiment-model")

# 2. داخل ملف app.py في Hugging Face Space:
import gradio as gr
from transformers import pipeline

clf = pipeline("sentiment-analysis", model="CAMeL-Lab/bert-base-arabic-camelbert-da-sentiment")

def predict(text):
    out = clf(text)[0]
    return {out["label"]: round(out["score"], 4)}

gr.Interface(fn=predict, inputs="textbox", outputs="label", title="محلل المشاعر العربي").launch()`,
    challenge: {
      prompt: "تحدٍ عملي: صمم سيناريو أتمتة بـ n8n لعيادة طبية يستخدم نموذج تحليل المشاعر العربي.",
      solution: "Webhook يستقبل تقييم المريض ← عقدة HTTP Request ترسل النص إلى نموذج المشاعر ← عقدة IF تتحقق إذا كان التقييم 'سلبي' ← إرسال تنبيه فوري لمدير الجودة عبر البريد أو Telegram."
    },
    quiz: {
      q: "كيف تتكامل منصة n8n مع نماذج معالجة اللغات الطبيعية؟",
      options: ["تدرب أوزان PyTorch محلياً", "تربط النماذج المنشورة عبر APIs وWebhooks بأدوات وتطبيقات خارجية لأتمتة المهام", "تستبدل لغة Python", "تصمم شرائح GPU"],
      ans: 1,
      exp: "n8n تتواصل مع النماذج عبر HTTP/REST APIs وWebhooks لأتمتة سير العمل."
    },
    papers: []
  },
  {
    id: 13,
    title: "خريطة المختبرات والتطبيقات العملية المتدرجة (13 مختبراً)",
    subtitle: "Hands-on Labs Roadmap from Cleaning to RAG & Deployment",
    labLink: "clean",
    intro: "تضم المنصة 8 مختبرات تفاعلية حية تعمل مباشرة داخل المتصفح، بالإضافة إلى أكواد Python الكاملة للمختبرات الـ 13 الجاهزة للتشغيل على Google Colab.",
    theory: `
      <h3>جدول المختبرات الـ 13 والتطبيقات العملية</h3>
      <div class="table-wrap"><table>
        <thead><tr><th>#</th><th>المختبر</th><th>البيئة التفاعلية</th><th>زر التشغيل المباشر</th></tr></thead>
        <tbody>
          <tr><td>1</td><td>تنظيف وتطبيع النصوص العربية</td><td>محاكي حي بالمتصفح + CAMeL Tools</td><td><button class="btn btn-sm" onclick="openLab('clean')">تشغيل المختبر</button></td></tr>
          <tr><td>2</td><td>التجزئة (Word / Char / Subword)</td><td>محاكي حي بالمتصفح</td><td><button class="btn btn-sm" onclick="openLab('tok')">تشغيل المختبر</button></td></tr>
          <tr><td>3-4</td><td>Bag of Words و TF-IDF و Sparse Matrix</td><td>محاكي حي بالمتصفح</td><td><button class="btn btn-sm" onclick="openLab('vec')">تشغيل المختبر</button></td></tr>
          <tr><td>5-6</td><td>تصنيف النصوص وتحليل المشاعر والمقاييس</td><td>محاكي Confusion Matrix + Colab</td><td><button class="btn btn-sm" onclick="openLab('metrics')">تشغيل المختبر</button></td></tr>
          <tr><td>7</td><td>Padding و Word Embeddings (2D → 3D)</td><td>محاكي حي بالمتصفح</td><td><button class="btn btn-sm" onclick="openLab('embed')">تشغيل المختبر</button></td></tr>
          <tr><td>8</td><td>الشبكة العصبية + Forward & Backprop</td><td>محاكي حي بالمتصفح</td><td><button class="btn btn-sm" onclick="openLab('nn')">تشغيل المختبر</button></td></tr>
          <tr><td>9</td><td>مقارنة Sigmoid و Softmax و Temperature</td><td>محاكي حي بالمتصفح</td><td><button class="btn btn-sm" onclick="openLab('softmax')">تشغيل المختبر</button></td></tr>
          <tr><td>10-12</td><td>BERT و GPT و Gradio على HF Spaces</td><td>أكواد جاهزة في الوحدات 10 و 12</td><td><button class="btn-outline btn-sm" onclick="navigate('lesson', 10)">عرض الكود</button></td></tr>
          <tr><td>13</td><td>بناء وتجربة نظام RAG متكامل</td><td>محاكي حي بالمتصفح + Python</td><td><button class="btn btn-sm" onclick="openLab('rag')">تشغيل المختبر</button></td></tr>
        </tbody>
      </table></div>
    `,
    math: `Theory + Visualization + Interactive Simulation + Python Code = Mastery`,
    svg: `<svg viewBox="0 0 720 95" xmlns="http://www.w3.org/2000/svg">
      <rect x="15" y="18" width="690" height="58" rx="10" fill="#059669"/><text x="360" y="52" fill="#fff" text-anchor="middle" font-size="14" font-weight="bold">8 محاكيات حية داخل المتصفح + 13 مساراً عملياً بلغة Python</text>
    </svg>`,
    code: `# حزمة التثبيت الشاملة لتنفيذ جميع المختبرات الـ 13 في Google Colab
# !pip install -q scikit-learn nltk camel-tools transformers datasets sentence-transformers gradio
print("أكاديمية NLP Learning Lab Pro جاهزة للتنفيذ!")`,
    challenge: {
      prompt: "تحدٍ ختامي: اجمع بين الوحدة 3 و 10 و 12 لبناء مشروع مصغر يصنف مراجعات عربية وينشره على Hugging Face Space.",
      solution: "1) تنظيف المراجعات بـ CAMeL Tools، 2) ضبط دقيق لـ AraBERT في Colab، 3) رفعه بـ push_to_hub، 4) إنشاء واجهة Gradio أو Static HTML في HF Spaces."
    },
    quiz: {
      q: "ما الميزة الأساسية للفصل بين محاكيات JavaScript بالمتصفح وأكواد Python في Colab؟",
      options: ["الأمانة العلمية: المتصفح يحاكي المفاهيم فورياً، بينما التدريب الحقيقي يتم على Python/GPU في Colab", "لتعقيد المشروع", "لأن HTML لا يدعم الألوان", "لا يوجد فرق"],
      ans: 0,
      exp: "التفريق الواضح بين المحاكاة التفاعلية والتنفيذ الحقيقي على GPU يمنح الطالب فهماً هندسياً سليماً."
    },
    papers: ["lewis2020", "obeid2020"]
  }
];

const GLOSSARY = [
  { en: "Tokenization", ar: "التجزئة", desc: "تقسيم النص إلى وحدات (كلمات، مقاطع فرعية، أو حروف) كخطوة أولى قبل التحويل الرقمي." },
  { en: "BPE (Byte-Pair Encoding)", ar: "ترميز أزواج البايتات", desc: "خوارزمية تجزئة فرعية تدمج أكثر الأزواج تكراراً (مستخدمة في GPT)." },
  { en: "Normalization", ar: "التطبيع اللغوي", desc: "توحيد أشكال الحروف العربية (أ، إ، آ ← ا) وإزالة التشكيل والتطويل." },
  { en: "TF-IDF", ar: "تردد المصطلح - معكوس تردد المستند", desc: "وزن إحصائي يرفع قيمة الكلمات المميزة ويخفض قيمة الكلمات الشائعة جداً." },
  { en: "Sparse Matrix", ar: "المصفوفة المبعثرة", desc: "مصفوفة تخزن القيم غير الصفرية فقط لتوفير الذاكرة في تمثيلات النصوص." },
  { en: "Word Embeddings", ar: "تضمين الكلمات", desc: "متجهات كثيفة تحمل المعنى الدلالي للكلمات (ثابتة مثل Word2Vec أو سياقية مثل BERT)." },
  { en: "Padding", ar: "الحشو", desc: "إضافة أصفار لتوحيد أطوال التسلسلات النصية قبل إدخالها للشبكة العصبية." },
  { en: "Backpropagation", ar: "الانتشار العكسي", desc: "حساب تدرجات دالة الخسارة بقاعدة السلسلة لتحديث أوزان الشبكة." },
  { en: "Softmax", ar: "دالة سوفت ماكس", desc: "تحويل قيم Logits إلى توزيع احتمالي مجموعه 1 للتصنيف متعدد الفئات." },
  { en: "Self-Attention", ar: "الانتباه الذاتي", desc: "آلية تسمح لكل كلمة بالتركيز على الكلمات الأكثر صلة بها في الجملة (قلب المحولات)." },
  { en: "RAG", ar: "التوليد المعزز بالاسترجاع", desc: "استرجاع مقاطع موثقة من قاعدة بيانات متجهية وحقنها في سياق النموذج اللغوي." },
  { en: "n8n", ar: "أتمتة سير العمل", desc: "أداة لربط نماذج NLP المنشورة عبر APIs وWebhooks بتطبيقات وخدمات خارجية." }
];

const FLASHCARDS = [
  { q: "ما الفرق بين Parameters و Hyperparameters؟", a: "Parameters يتعلمها النموذج تلقائياً أثناء التدريب (مثل الأوزان W والانحياز b)، أما Hyperparameters فيضبطها المهندس قبل التدريب (مثل Learning Rate وBatch Size)." },
  { q: "متى نستخدم Sigmoid ومتى نستخدم Softmax؟", a: "Sigmoid للتصنيف الثنائي (مخرج واحد بين 0 و 1)، وSoftmax للتصنيف متعدد الفئات المتنافية (توزيع احتمالي مجموعه 1)." },
  { q: "لماذا لا نستخدم LabelEncoder لتمثيل نصوص المدخلات (X)؟", a: "لأنه يفرض ترتيباً رقمياً وهمياً بين الكلمات؛ يُستخدم فقط لترميز الفئات المستهدفة (y)، بينما نستخدم TF-IDF أو Embeddings للمدخلات." },
  { q: "ما الفرق بين التضمينات الثابتة (Word2Vec) والسياقية (BERT)؟", a: "Word2Vec يعطي متجهاً واحداً ثابتاً للكلمة مهما كان السياق، بينما BERT يغيّر المتجه ديناميكياً حسب معنى الكلمة في الجملة." },
  { q: "كيف تعالج تقنية RAG مشكلة الهلوسة في النماذج اللغوية؟", a: "عبر استرجاع مقاطع موثقة من قاعدة بيانات متجهية وحقنها في السياق (Context) ليعتمد عليها النموذج في توليد الإجابة." },
  { q: "ما العلاقة الصحيحة بين TensorFlow و Keras؟", a: "Keras هي واجهة برمجية عالية المستوى (High-Level API) تُسهل بناء الشبكات العصبية فوق TensorFlow (وتدعم أيضاً PyTorch وJAX في Keras 3)." },
  { q: "لماذا تُعد مكتبة CAMeL Tools أساسية للغة العربية؟", a: "لأنها تعالج التحديات الفريدة للعربية مثل التشكيل، توحيد الألف والهمزات، التحليل الصرفي المعقد، وتحديد اللهجات العربية." },
  { q: "ما الدور الحقيقي لمنصة n8n في مشاريع NLP؟", a: "أتمتة سير العمل وربط النماذج المنشورة عبر APIs وWebhooks بتطبيقات أخرى (وليست أداة لتدريب النماذج)." }
];
