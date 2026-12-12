/* Ahmed Elrefaie — bilingual copy (EN / AR) */
(function () {
  'use strict';
  var STR = {};

  STR.en = {
    "skip": "Skip to content",
    "nav.profile": "Profile", "nav.work": "Work", "nav.experience": "Experience",
    "nav.process": "Process", "nav.contact": "Contact", "nav.cv": "CV",
    "status.available": "Available for work", "status.city": "Cairo, EG", "sb.cv": "Download CV",
    "hero.eyebrow": "Oracle APEX Developer — Cairo, Egypt",
    "hero.title": "Ahmed<br /><em>Elrefaie</em>",
    "hero.lede": "I build enterprise systems on Oracle APEX and PL/SQL: secure screens, tuned queries, and integrations that keep business data moving.",
    "hero.meta1": "6+ years in web & database development",
    "hero.meta2": "3+ years in Oracle APEX",
    "hero.ctaWork": "See the work", "hero.ctaCv": "Download CV",
    "hero.caption": "Rendered in SQL. Move closer to see the person.",
    "hero.scroll": "Scroll",
    "profile.label": "Profile",
    "profile.h2": "Six years of building the systems a business actually runs on.",
    "profile.p1": "I'm an Oracle APEX and Oracle Database developer. Most of my work is the unglamorous part that companies depend on: approval workflows, archiving, HR records, booking, insurance operations, and e-invoicing that has to pass the tax authority. I build it in APEX so the team can maintain it after I hand it over.",
    "profile.p2": "Strong in Oracle APEX, SQL and PL/SQL tuning, REST API integration and Jasper Reports. I've delivered ERP, HR, archiving, booking and insurance platforms for insurance, manufacturing and enterprise clients.",
    "profile.currentK": "Currently",
    "profile.currentBody": "<strong>Oracle APEX Developer</strong><br />HTS Group, Cairo<br /><span class=\"muted\">January 2025 — Present</span>",
    "profile.credsK": "Credentials",
    "cred.1": "Oracle APEX Cloud Developer Certified Professional", "cred.1m": "Oracle University, May 2025",
    "cred.2": "OCI 2025 AI Foundations Associate", "cred.2m": "Oracle University, Sep 2025",
    "cred.3": "Oracle APEX Developer Advanced Diploma", "cred.3m": "Space Code Academy",
    "cred.4": "BSc Computers & Information, Computer Science", "cred.4m": "Mansoura University, 2020",
    "stat.1": "Years in web & database development", "stat.2": "Years in Oracle APEX",
    "stat.3": "Systems and integrations delivered", "stat.4": "Oracle certifications",
    "work.label": "Selected work", "work.h2": "Work that shipped.", "work.note": "Drag the strip",
    "c1.type": "Enterprise archiving", "c1.title": "Archiving System",
    "c1.desc": "A document archiving platform that indexes, secures and speeds up retrieval of corporate records.",
    "c2.type": "Tasks & alerts", "c2.title": "TODO_TASKS",
    "c2.desc": "A task platform with real-time notifications, deadline tracking and reminders, with WhatsApp and email alerts.",
    "c3.type": "Utilities / workflow", "c3.title": "DTP for Water Companies",
    "c3.desc": "A digital transformation system for water utilities: workflow mapping, operations data and reporting.",
    "c4.type": "Workshop operations", "c4.title": "Car Care System",
    "c4.desc": "A workshop management system for vehicle maintenance workflows, with printed job reports.",
    "c5.type": "Support ticketing", "c5.title": "TTS Ticket System",
    "c5.desc": "A ticketing system to create, assign and track support tickets.",
    "c6.type": "Tax integration", "c6.title": "ETA E-Invoicing",
    "c6.desc": "Connected enterprise systems to the Egyptian Tax Authority e-invoicing platform: electronic invoice submission and tax reporting.",
    "exp.label": "Experience", "exp.title": "Where the systems were built.",
    "e1.d1": "Jan 2025", "e1.d2": "Present", "e1.role": "Oracle APEX Developer", "e1.place": "Cairo, Egypt",
    "e1.b1": "Built enterprise web applications with Oracle APEX and PL/SQL.",
    "e1.b2": "Automated real-time business notifications and transactional alerts through Green API (WhatsApp) and SMTP.",
    "e1.b3": "Designed interactive reports, analytical dashboards and workflow automation.",
    "e1.b4": "Tuned SQL queries and execution plans on critical systems.",
    "e1.b5": "Built core subsystems: Admin, ToDo Task, Evaluation, Archiving, HR and Booking.",
    "e1.b6": "Integrated systems with the Egyptian Tax Authority e-invoicing platform.",
    "e2.d1": "Sep 2024", "e2.d2": "Dec 2024", "e2.role": "Oracle APEX & Database Developer", "e2.place": "Cairo, Egypt",
    "e2.b1": "Developed secure Oracle APEX applications for core insurance operations, interactive forms and reporting dashboards.",
    "e2.b2": "Administered enterprise Oracle databases: security, user roles, object permissions and availability monitoring.",
    "e2.b3": "Implemented an RMAN backup and recovery strategy with periodic restore testing.",
    "e2.b4": "Integrated distributed systems using secure REST APIs and database links.",
    "e3.d1": "May 2021", "e3.d2": "Oct 2023", "e3.role": "Freelance Web Developer", "e3.company": "Self-employed", "e3.place": "Egypt",
    "e3.b1": "Built and delivered web applications for clients, from the front end through back-end logic.",
    "e3.b2": "Worked across HTML, CSS and JavaScript on the front end, and server-side logic on the back end.",
    "e4.d1": "May 2020", "e4.d2": "May 2021", "e4.role": "Frontend Web Developer", "e4.place": "El Mansoura, Egypt",
    "e4.b1": "Developed responsive, cross-browser web interfaces using HTML, CSS and JavaScript.",
    "e4.b2": "Improved UI layout and user experience across web applications.",
    "skills.k": "Toolbox",
    "process.label": "How I work",
    "process.title": "From a business rule<br /><em>to a running screen.</em>",
    "s1.t": "Discovery",
    "s1.d": "Read the workflow before touching the schema. Who uses the system, what they do today, where the handoffs and the delays are. The spec comes out of that, not out of a template.",
    "s2.t": "Build on Oracle APEX",
    "s2.d": "Tables and PL/SQL packages first, then role-based screens, interactive reports and dashboards. Built inside APEX so the client's own team can maintain it later.",
    "s3.t": "Integrate",
    "s3.d": "Connect the system to everything around it: the Egyptian Tax Authority e-invoicing platform, REST APIs, database links, and WhatsApp and email alerts through Green API and SMTP.",
    "s4.t": "Deploy & tune",
    "s4.d": "Execution plans, indexes and query tuning on the screens people actually use. RMAN backups with restore tests, then a handover the team can work from.",
    "contact.label": "Contact",
    "contact.h2": "Available<br /><em>for work.</em>",
    "contact.lede": "Open to full-time Oracle APEX roles and contract builds, in Cairo or remote. Tell me what the system has to do and I'll tell you how I'd build it.",
    "contact.cv": "Download CV", "contact.wa": "WhatsApp", "contact.email": "Email",
    "foot.name": "Ahmed Elrefaie", "foot.city": "Cairo, Egypt", "foot.top": "Back to top ↑"
  };

  STR.ar = {
    "skip": "تخطَّ إلى المحتوى",
    "nav.profile": "الملف", "nav.work": "الأعمال", "nav.experience": "الخبرة",
    "nav.process": "طريقة العمل", "nav.contact": "تواصل", "nav.cv": "CV",
    "status.available": "متاح للعمل", "status.city": "القاهرة، مصر", "sb.cv": "تحميل الـCV",
    "hero.eyebrow": "مطوّر Oracle APEX — القاهرة، مصر",
    "hero.title": "أحمد<br /><em>الرفاعي</em>",
    "hero.lede": "أبني أنظمة مؤسسية على Oracle APEX وPL/SQL: شاشات آمنة، استعلامات مضبوطة، وتكاملات تُبقي بيانات العمل في حركة.",
    "hero.meta1": "6+ سنوات في تطوير الويب وقواعد البيانات",
    "hero.meta2": "3+ سنوات في Oracle APEX",
    "hero.ctaWork": "شوف الأعمال", "hero.ctaCv": "تحميل الـCV",
    "hero.caption": "مرسوم بالـSQL. قرّب تشوف الشخص.",
    "hero.scroll": "انزل",
    "profile.label": "الملف",
    "profile.h2": "ست سنوات من بناء الأنظمة التي يعتمد عليها العمل فعلاً.",
    "profile.p1": "أنا مطوّر Oracle APEX وقواعد بيانات Oracle. معظم شغلي هو الجزء الذي لا يُرى والذي تعتمد عليه الشركات: دورات الموافقات، الأرشفة، ملفات الموظفين، الحجوزات، عمليات التأمين، والفاتورة الإلكترونية التي يجب أن تُقبل لدى مصلحة الضرائب. أبنيه على APEX حتى يستطيع الفريق صيانته بعد التسليم.",
    "profile.p2": "قوي في Oracle APEX وضبط SQL وPL/SQL وتكامل REST API وتقارير Jasper. سلّمت منصات ERP وموارد بشرية وأرشفة وحجوزات وتأمين لقطاعات التأمين والتصنيع والمؤسسات.",
    "profile.currentK": "حالياً",
    "profile.currentBody": "<strong>مطوّر Oracle APEX</strong><br />HTS Group، القاهرة<br /><span class=\"muted\">يناير 2025 — حتى الآن</span>",
    "profile.credsK": "الشهادات",
    "cred.1": "Oracle APEX Cloud Developer Certified Professional", "cred.1m": "Oracle University، مايو 2025",
    "cred.2": "OCI 2025 AI Foundations Associate", "cred.2m": "Oracle University، سبتمبر 2025",
    "cred.3": "دبلومة Oracle APEX Developer المتقدمة", "cred.3m": "Space Code Academy",
    "cred.4": "بكالوريوس حاسبات ومعلومات — علوم الحاسب", "cred.4m": "جامعة المنصورة، 2020",
    "stat.1": "سنوات في تطوير الويب وقواعد البيانات", "stat.2": "سنوات في Oracle APEX",
    "stat.3": "أنظمة وتكاملات تم تسليمها", "stat.4": "شهادات Oracle",
    "work.label": "أعمال مختارة", "work.h2": "أعمال تم تسليمها.", "work.note": "اسحب الشريط",
    "c1.type": "أرشفة مؤسسية", "c1.title": "نظام الأرشفة الإلكترونية",
    "c1.desc": "منصة أرشفة مستندات تفهرس وتؤمّن وتسرّع استرجاع سجلات الشركة.",
    "c2.type": "مهام وتنبيهات", "c2.title": "نظام TODO_TASKS",
    "c2.desc": "منصة مهام بإشعارات فورية وتتبع للمواعيد النهائية وتنبيهات، مع رسائل واتساب وبريد إلكتروني.",
    "c3.type": "مرافق ودورات عمل", "c3.title": "منظومة التحول الرقمي لشركات المياه",
    "c3.desc": "نظام تحول رقمي لشركات المياه: رسم دورات العمل وبيانات التشغيل والتقارير.",
    "c4.type": "تشغيل ورش", "c4.title": "نظام Car Care",
    "c4.desc": "نظام إدارة ورشة لصيانة السيارات ودورات العمل، مع تقارير مطبوعة.",
    "c5.type": "تذاكر دعم", "c5.title": "نظام التذاكر TTS",
    "c5.desc": "نظام لإنشاء وإسناد وتتبع تذاكر الدعم الفني.",
    "c6.type": "تكامل ضريبي", "c6.title": "تكامل الفاتورة الإلكترونية ETA",
    "c6.desc": "ربط الأنظمة المؤسسية بمنصة الفاتورة الإلكترونية لمصلحة الضرائب المصرية: إرسال الفواتير والتقارير الضريبية.",
    "exp.label": "الخبرة", "exp.title": "أين بُنيت الأنظمة.",
    "e1.d1": "يناير 2025", "e1.d2": "حتى الآن", "e1.role": "مطوّر Oracle APEX", "e1.place": "القاهرة، مصر",
    "e1.b1": "بناء تطبيقات ويب مؤسسية بـ Oracle APEX وPL/SQL.",
    "e1.b2": "أتمتة إشعارات الأعمال والتنبيهات الفورية عبر Green API (واتساب) وSMTP.",
    "e1.b3": "تصميم تقارير تفاعلية ولوحات تحليلية وأتمتة دورات العمل.",
    "e1.b4": "ضبط استعلامات SQL وخطط التنفيذ على الأنظمة الحرجة.",
    "e1.b5": "بناء أنظمة فرعية أساسية: الإدارة، المهام، التقييم، الأرشفة، الموارد البشرية، الحجوزات.",
    "e1.b6": "التكامل مع منصة الفاتورة الإلكترونية لمصلحة الضرائب المصرية.",
    "e2.d1": "سبتمبر 2024", "e2.d2": "ديسمبر 2024", "e2.role": "مطوّر Oracle APEX وقواعد بيانات", "e2.place": "القاهرة، مصر",
    "e2.b1": "تطوير تطبيقات Oracle APEX آمنة لعمليات التأمين الأساسية ونماذج تفاعلية ولوحات تقارير.",
    "e2.b2": "إدارة قواعد بيانات Oracle: الأمان وأدوار المستخدمين والصلاحيات ومراقبة التوافر.",
    "e2.b3": "تنفيذ استراتيجية نسخ احتياطي واسترجاع بـ RMAN مع اختبارات استرجاع دورية.",
    "e2.b4": "تكامل الأنظمة الموزعة عبر REST APIs آمنة وdatabase links.",
    "e3.d1": "مايو 2021", "e3.d2": "أكتوبر 2023", "e3.role": "مطوّر ويب حر", "e3.company": "عمل حر", "e3.place": "مصر",
    "e3.b1": "بناء وتسليم تطبيقات ويب للعملاء من الواجهة الأمامية إلى منطق الخادم.",
    "e3.b2": "العمل بـ HTML وCSS وJavaScript في الواجهة، ومنطق الخادم في الخلفية.",
    "e4.d1": "مايو 2020", "e4.d2": "مايو 2021", "e4.role": "مطوّر واجهات أمامية", "e4.place": "المنصورة، مصر",
    "e4.b1": "تطوير واجهات ويب متجاوبة ومتوافقة مع المتصفحات بـ HTML وCSS وJavaScript.",
    "e4.b2": "تحسين تخطيط الواجهات وتجربة الاستخدام عبر تطبيقات الويب.",
    "skills.k": "الأدوات",
    "process.label": "طريقة العمل",
    "process.title": "من قاعدة العمل<br /><em>إلى شاشة تعمل.</em>",
    "s1.t": "الاستكشاف",
    "s1.d": "اقرأ سير العمل قبل ما تلمس قاعدة البيانات. مين بيستخدم النظام، بيعمل إيه دلوقتي، وفين التسليمات والتأخير. المواصفات تخرج من كده، مش من قالب.",
    "s2.t": "البناء على Oracle APEX",
    "s2.d": "الجداول وحزم PL/SQL أولاً، بعدها شاشات حسب الصلاحيات وتقارير تفاعلية ولوحات. مبني جوه APEX عشان فريق العميل يقدر يصونه بعدين.",
    "s3.t": "التكامل",
    "s3.d": "اربط النظام بكل حاجة حواليه: منصة الفاتورة الإلكترونية لمصلحة الضرائب، REST APIs، database links، وتنبيهات واتساب وبريد عبر Green API وSMTP.",
    "s4.t": "النشر والضبط",
    "s4.d": "خطط التنفيذ والفهارس وضبط الاستعلامات على الشاشات اللي الناس بتستخدمها فعلاً. نسخ احتياطي RMAN مع اختبارات استرجاع، وتسليم يشتغل منه الفريق.",
    "contact.label": "تواصل",
    "contact.h2": "متاح<br /><em>للعمل.</em>",
    "contact.lede": "متاح لوظائف Oracle APEX بدوام كامل ومشاريع تعاقدية، في القاهرة أو عن بُعد. قولّي النظام محتاج يعمل إيه وأنا أقولك هبنيه إزاي.",
    "contact.cv": "تحميل الـCV", "contact.wa": "واتساب", "contact.email": "إيميل",
    "foot.name": "أحمد الرفاعي", "foot.city": "القاهرة، مصر", "foot.top": "أعلى الصفحة ↑"
  };

  var btn = document.getElementById('langBtn');

  function apply(lang) {
    var d = STR[lang] || STR.en;
    var root = document.documentElement;
    root.lang = lang;
    root.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var k = el.getAttribute('data-i18n');
      if (d[k] != null) el.textContent = d[k];
    });
    document.querySelectorAll('[data-i18n-html]').forEach(function (el) {
      var k = el.getAttribute('data-i18n-html');
      if (d[k] != null) el.innerHTML = d[k];
    });
    if (btn) btn.textContent = lang === 'ar' ? 'EN' : 'العربية';
    document.title = lang === 'ar'
      ? 'أحمد الرفاعي — مطوّر Oracle APEX'
      : 'Ahmed Elrefaie — Oracle APEX Developer';
    try { localStorage.setItem('ae-lang', lang); } catch (e) {}
  }

  var saved = 'en';
  try { saved = localStorage.getItem('ae-lang') || 'en'; } catch (e) {}
  apply(saved);

  if (btn) {
    btn.addEventListener('click', function () {
      apply(document.documentElement.lang === 'ar' ? 'en' : 'ar');
    });
  }
})();
