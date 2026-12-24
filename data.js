/* محتوى الموقع. كل نص مزدوج اللغة: [عربي, English].
   المصدر: qa.uowa.edu.iq و uowa.edu.iq، قُرئ في 24-12-2026. */
const FILE = 'https://qa.uowa.edu.iq/store/filestorage/';
const SITE = 'https://qa.uowa.edu.iq/ar/';

const NAV = [
  ['home', ['الرئيسية', 'Home']],
  ['', ['عن القسم', 'About'], [['about', ['الرؤية والأهداف', 'Vision and objectives']], ['divisions', ['الشعب والمهام', 'Divisions and tasks']], ['team', ['فريق العمل', 'Our team']], ['contact', ['اتصل بنا', 'Contact']]]],
  ['', ['الاعتماد والتصنيف', 'Accreditation'], [['achievements', ['سجل الإنجازات', 'Achievements']], ['accreditation', ['الاعتمادات', 'Accreditation']], ['rankings', ['التصنيفات', 'Rankings']], ['laboratories', ['المختبرات', 'Laboratories']]]],
  ['', ['الأنشطة', 'Activities'], [['activities', ['الأنشطة والإنجازات', 'Activities and achievements']], ['media', ['الصور والفيديو', 'Photos and video']]]],
  ['documents', ['الوثائق', 'Documents']],
  ['dashboard', ['لوحة المؤشرات', 'Dashboard']]
];
/* [أيقونة, الاسم, الرابط, تبويب] */
const SERVICES = [
  ['shield', ['الاعتمادات', 'Accreditation'], '#accreditation'], ['medal', ['سجل الإنجازات', 'Achievements'], '#achievements'], ['flask', ['جودة المختبرات', 'Laboratory quality'], '#laboratories'],
  ['doc', ['الاستمارات والأدلة', 'Forms and guides'], '#documents'], ['chart', ['مؤشرات الكليات', 'College indicators'], '#dashboard', 'kpi'], ['photo', ['الصور والفيديو', 'Photos and video'], '#media']
];

const VISION = ['السعي الدائم في أن تكون ثقافة الجودة راسخة ومتقنة لدى الكوادر العلمية والإدارية في الجامعة، بما يضمن تطبيق المعايير المحلية والإقليمية والدولية الخاصة بالتعليم والتعلم المدمج والبحث العلمي الرصين، الهادف إلى تعزيز مبادئ وأهداف التنمية المستدامة لخدمة المجتمع، بالتوازن مع ازدهار وتقدم الطلبة في المجالات النظرية والتطبيقية.',
  'To keep a culture of quality deeply rooted among the university’s academic and administrative staff, applying local, regional and international standards for education, blended learning and sound research, advancing sustainable development in service of society while students progress in both theoretical and applied fields.'];
const MISSION = ['تطبيق معايير الجودة من أجل ضمان توفير بيئة تعليمية مستدامة، والتحسين المستمر للآليات التي تشمل خطة الجامعة المطبقة من قبل الكليات والأقسام العلمية والإدارية، بما يضمن تحقيق رسالة الجامعة وأهدافها الاستراتيجية من خلال تطبيق معايير الجودة والاعتماد المؤسسي والبرامجي.',
  'To apply quality standards that secure a sustainable learning environment, and to improve continuously the mechanisms in the university plan carried out by its colleges and departments, so that its mission and strategic objectives are met through institutional and programmatic accreditation.'];

const GOALS = [
  ['بناء نظام داخلي لإدارة الجودة يتوافق مع معايير وزارة التعليم العالي والبحث العلمي.', 'Build an internal quality management system aligned with Ministry of Higher Education standards.'],
  ['تهيئة البرامج الأكاديمية للاعتماد البرامجي المحلي والعربي والدولي.', 'Prepare academic programmes for national, Arab and international accreditation.'],
  ['قياس رأي الطلبة والتدريسيين دورياً ونشر ما تغيّر بناءً عليه.', 'Survey students and faculty regularly and publish what changed as a result.'],
  ['رفع جودة المختبرات التعليمية وفق المعايير العراقية ومبادئ GLP.', 'Raise teaching laboratory quality to Iraqi standards and GLP principles.'],
  ['تقويم أداء المنتسبين والتشكيلات وتحويل النتائج إلى خطط تحسين متابَعة.', 'Appraise staff and units, and turn results into tracked improvement plans.'],
  ['تطوير موقع الجامعة في التصنيفات الوطنية والعربية والعالمية ببيانات موثقة.', 'Advance the university’s standing in national, Arab and global rankings with verified data.']
];
const POLICY = [
  ['الجودة مسؤولية كل كلية وقسم وشعبة، وينسقها قسم ضمان الجودة والأداء الجامعي.', 'Quality is the responsibility of every college, department and division, coordinated by the QA department.'],
  ['يُراجَع كل برنامج أكاديمي دورياً، ويصدر عن المراجعة تقرير وخطة تحسين لها موعد ومسؤول.', 'Every academic programme is reviewed periodically, producing a report and an improvement plan with a date and an owner.'],
  ['يشارك الطلبة والخريجون وأرباب العمل في التقييم، وتُعلَن خلاصة آرائهم.', 'Students, graduates and employers take part in evaluation, and a summary of their views is published.'],
  ['كل وثيقة منشورة تحمل رقم إصدار وتاريخ اعتماد وجهة مسؤولة.', 'Every published document carries a version number, an approval date and a responsible owner.'],
  ['تُنشر مؤشرات الأداء وحالة الاعتماد وتُحدَّث كل فصل دراسي.', 'Performance indicators and accreditation status are published and updated every semester.']
];

const DIVISIONS = [
  { n: ['شعبة ضمان الجودة', 'Quality Assurance Division'],
    s: ['تشرف على أعمال الجودة وتنسق مع مسؤولي شعب الجودة في الكليات.', 'Oversees quality work and coordinates with the quality officers in each college.'],
    u: [['وحدة القياس والتقويم الذاتي', 'Measurement and Self-Evaluation Unit'], ['وحدة الاعتماد الأكاديمي', 'Academic Accreditation Unit'], ['وحدة التصنيف العالمي للجامعات', 'Global Rankings Unit']],
    t: [['إعداد محاضر مجلس ضمان الجودة الجامعي ومتابعتها وتعميمها على الكليات.', 'Prepare, follow up and circulate the minutes of the University Quality Council.'],
      ['متابعة تنفيذ خطة الجامعة في برامج الاعتماد الأكاديمي.', 'Follow up the university plan for academic accreditation programmes.'],
      ['إعداد ملفات التصنيف الوطني لجودة الجامعات العراقية ومتابعة نتائجها.', 'Prepare files for the national Iraqi university ranking and follow up results.'],
      ['نشر ثقافة الجودة بالندوات وورش العمل.', 'Spread quality culture through seminars and workshops.'],
      ['وضع إجراءات عمل وأدلة استرشادية لتحسين الأداء.', 'Issue procedures and guides that improve performance.']] },
  { n: ['شعبة تقييم الأداء المؤسسي', 'Institutional Performance Appraisal Division'],
    s: ['تدقق ملفات تقويم أداء القيادات والتدريسيين والموظفين وترفع خلاصتها إلى الوزارة.', 'Audits appraisal files for leaders, faculty and staff and submits the summaries to the Ministry.'],
    u: [['وحدة تحليل الأداء والمقارنة المعيارية', 'Performance Analysis and Benchmarking Unit']],
    t: [['تعميم الملفات التقويمية الواردة من الوزارة.', 'Circulate the appraisal files issued by the Ministry.'],
      ['التأكد من صحة الوثائق والأدلة المرفقة بالاستمارات.', 'Verify the documents and evidence attached to each form.'],
      ['إجراء دراسات تقويمية للجوانب التربوية والعلمية الملحة.', 'Run evaluation studies on pressing educational and academic issues.'],
      ['المشاركة في الإشراف على قاعدة بيانات أنشطة الجامعة وكلياتها.', 'Help supervise the database of university and college activities.']] },
  { n: ['شعبة اعتماد المختبرات', 'Laboratory Accreditation Division'],
    s: ['تطبق معايير المختبر التعليمي الجيد وتدقق مختبرات الجامعة داخلياً.', 'Applies good teaching laboratory standards and audits university laboratories internally.'],
    u: [['وحدة إدارة المخاطر', 'Risk Management Unit']],
    t: [['الإشراف على تطبيق معايير المختبر التعليمي الجيد (GLP).', 'Supervise good laboratory practice (GLP) in teaching laboratories.'],
      ['إجراء التدقيق الداخلي الدوري وفق المواصفة ISO 19011.', 'Carry out periodic internal audits under ISO 19011.'],
      ['الإشراف على تقارير التقييم الذاتي لمختبرات الكليات.', 'Supervise self-assessment reports for college laboratories.'],
      ['تحديث دليل إدارة المخاطر ونشر ثقافته بين المنتسبين.', 'Keep the risk management guide current and raise staff awareness.']] },
  { n: ['شعبة التدريب والدعم الفني', 'Training and Technical Support Division'],
    s: ['تعد البرامج التدريبية التي تسهم في تحقيق معايير الجودة والنمو المهني للمنتسبين.', 'Prepares training that supports quality standards and the professional growth of staff.'],
    u: [],
    t: [['إعداد ومتابعة البرامج التدريبية لمنتسبي الجامعة.', 'Prepare and follow up training programmes for university staff.'],
      ['التعاون مع شعبة ضمان الجودة في الندوات وورش العمل.', 'Work with the Quality Assurance Division on seminars and workshops.']] }
];

/* الفريق كما في qa.uowa.edu.iq/ar/work-team، وتُدار التغييرات من لوحة التحكم */
const PEOPLE = [
  {"id": "p-ali", "k": "person", "c": "head", "t": "م.د. علي عبد الزهرة هادي", "e": "Dr. Ali Abdulzahra Hadi", "r": "رئيس قسم ضمان الجودة والأداء الجامعي", "re": "Head of the Quality Assurance Department", "m": "ali.hadi@uowa.edu.iq", "o": 1, "ph": ["t:ali"]},
  {"id": "p-hussein", "k": "person", "c": "qa", "t": "م.م. حسين حازم الغانمي", "e": "Hussein Hazim Al-Ghanimi", "r": "قسم ضمان الجودة", "re": "Quality Assurance Department", "m": "hussein.ha@uowa.edu.iq", "o": 2, "ph": ["t:hussein"]},
  {"id": "p-shuhub", "k": "person", "c": "qa", "t": "م.م. شهب علي حسين", "e": "Shuhub Ali Hussein", "r": "شعبة ضمان الجودة", "re": "Quality Assurance Division", "m": "shuhub.ali@uowa.edu.iq", "o": 3, "ph": ["t:shuhub"]},
  {"id": "p-hnaser", "k": "person", "c": "perf", "t": "م.م. حسين ناصر شرموخ", "e": "Hussein Naser Sharmookh", "r": "مدير شعبة تقييم الأداء المؤسسي", "re": "Head, Performance Appraisal Division", "m": "hussien.na@uowa.edu.iq", "o": 4, "ph": ["t:hnaser"]},
  {"id": "p-hassan", "k": "person", "c": "perf", "t": "حسن عبد الأمير الصفار", "e": "Hassan Abdul Amir Al-Saffar", "r": "وحدة تحليل الأداء والمقارنة المعيارية", "re": "Performance Analysis and Benchmarking Unit", "m": "Qa2@uowa.edu.iq", "o": 5, "ph": ["t:hassan"]},
  {"id": "p-hawraa", "k": "person", "c": "lab", "t": "حوراء أحمد هادي", "e": "Hawraa Ahmed Hadi", "r": "مسؤولة شعبة اعتماد المختبرات", "re": "Head, Laboratory Accreditation Division", "m": "h.qa@uowa.edu.iq", "o": 6, "ph": ["t:hawraa"]},
  {"id": "p-baqir", "k": "person", "c": "lab", "t": "المهندس باقر محمود جاسم", "e": "Eng. Baqir Mahmood Jasim", "r": "شعبة اعتماد المختبرات", "re": "Laboratory Accreditation Division", "m": "baqir.mahmood@uowa.edu.iq", "o": 7, "ph": ["t:baqir"]},
  {"id": "p-ghanim", "k": "person", "c": "rank", "t": "م.م. غانم قاسم علوان", "e": "Ghanim Qasim Alwan", "r": "مسؤول التصنيفات العالمية", "re": "Global Rankings Officer", "m": "ghanim.aljameel@uowa.edu.iq", "o": 8, "ph": ["t:ghanim"]},
  {"id": "p-zainab", "k": "person", "c": "rank", "t": "زينب حسين علي", "e": "Zainab Hussein Ali", "r": "التصنيفات العالمية", "re": "Global Rankings", "m": "zayneb.hussein@uowa.edu.iq", "o": 9, "ph": ["t:zainab"]}
];
/* وحدة: [الاسم, تعريف, المهام, نوع الأنشطة] */
const UNIT = {
  head: [['رئاسة القسم', 'Department leadership'], ['يقود القسم إعداد استراتيجيات الجودة وتقارير التقييم وخطط التحسين، وينسق مع الكليات والوزارة.', 'The department leads quality strategy, evaluation reports and improvement plans, coordinating with colleges and the Ministry.'], [['إعداد الاستراتيجيات والآليات اللازمة لتطبيق نظام إدارة الجودة التعليمية في الجامعة.', 'Prepare the strategies and mechanisms for the educational quality management system.'], ['إعداد تقارير التقييم لكل التشكيلات وتحديد نقاط القوة والضعف.', 'Prepare evaluation reports for all units, identifying strengths and weaknesses.'], ['متابعة خطط التحسين الدورية وتطوير البرامج الدراسية.', 'Follow up periodic improvement plans and programme development.'], ['إعداد البرامج التدريبية التي تسهم في تحقيق معايير الجودة.', 'Prepare training that supports the quality standards.']], 'meet'],
  qa: [['شعبة ضمان الجودة', 'Quality Assurance Division'], DIVISIONS[0].s, DIVISIONS[0].t, 'accr'],
  perf: [['شعبة تقييم الأداء المؤسسي', 'Performance Appraisal Division'], DIVISIONS[1].s, DIVISIONS[1].t, 'perf'],
  lab: [['شعبة اعتماد المختبرات', 'Laboratory Accreditation Division'], DIVISIONS[2].s, DIVISIONS[2].t, 'lab'],
  rank: [['وحدة التصنيف العالمي للجامعات', 'Global Rankings Unit'], ['تتابع موقع الجامعة في التصنيفات.', 'Follows the university in rankings.'], [['متابعة رتبة الجامعة ضمن التصنيفات العالمية.', 'Follow the university’s position in global rankings.'], ['مراجعة منهجيات التصنيفات وتحديد أفضل الممارسات للتقدم فيها.', 'Review ranking methods and identify best practice for progress.'], ['جمع بيانات كل تصنيف من تشكيلات الجامعة وإدخالها في بواباته.', 'Collect data for each ranking and enter it in its portal.'], ['استكمال متطلبات التصنيف العراقي والتنسيق مع الفرق الوزارية.', 'Complete the Iraqi ranking requirements with Ministry teams.']], 'rank']
};
const NEEDS = [
  ['accr', ['اعتماد برنامج أو مؤسسة', 'Programme or institutional accreditation'], 'qa'], ['survey', ['استبانات الطلبة والتقييم الذاتي', 'Student surveys and self-evaluation'], 'qa'],
  ['form', ['استمارة تقييم الأداء', 'Performance appraisal form'], 'perf'], ['lab', ['تصنيف مختبر أو السلامة والمخاطر', 'Laboratory rating, safety and risk'], 'lab'], ['rank', ['بيانات التصنيفات', 'Ranking data'], 'rank']
];

/* standard, field, certificate image, awarding body, expiry (from the certificates) */
const ISO = [
  ['9001:2015', ['إدارة الجودة', 'Quality management'], 'doc/iso-9001-2026.webp', 'AQC', '2029-07-30'],
  ['14001:2015', ['إدارة البيئة', 'Environmental management'], 'doc/iso-14001-2026.webp', 'AQC', '2029-07-30'],
  ['45001:2018', ['إدارة الصحة والسلامة المهنية', 'Occupational health and safety'], 'doc/iso-45001-2026.webp', 'AQC', '2029-07-30'],
  ['50001:2018', ['إدارة الطاقة', 'Energy management'], 'doc/iso-50001-2026.webp', 'AQC', '2029-07-30'],
  ['21001:2018', ['إدارة المؤسسة التعليمية', 'Educational organisation management'], 'doc/iso-21001-2026.webp', 'Hawk Eye Certifications', '2027-08-07']
];
const MEMBERS = [
  [['الأثر الأكاديمي للأمم المتحدة', 'United Nations Academic Impact'], ['شبكة تضم أكثر من 1,600 مؤسسة من 150 بلداً.', 'A network of more than 1,600 institutions in 150 countries.']],
  [['اتحاد الجامعات الأوربية الآسيوية EURAS', 'Eurasian Universities Union (EURAS)'], ['اتحاد أكاديمي غير ربحي تأسس عام 2008 ويضم أكثر من 110 جامعات.', 'A non-profit academic union founded in 2008 with more than 110 universities.']],
  [['اتحاد الجامعات العربية', 'Association of Arab Universities'], ['تعاون في البحوث والمؤتمرات والبرامج الأكاديمية.', 'Cooperation in research, conferences and academic programmes.']]
];

const IRU = [
  [['فاعلية البحث العلمي', 'Research effectiveness'], 35], [['معايير الاعتماد المؤسسي', 'Institutional accreditation'], 15],
  [['التصنيفات العالمية', 'Global rankings'], 10], [['التنمية المستدامة والمؤشرات الخضراء', 'Sustainability and green indicators'], 10],
  [['التنوع الدولي', 'International diversity'], 10], [['الواقع العلمي وقواعد الامتثال', 'Academic status and compliance'], 5],
  [['الجوائز', 'Awards'], 5], [['الصحة والسلامة المهنية والبيئة', 'Health, safety and environment'], 5], [['الأنشطة', 'Activities'], 5]
];
/* ترتيب 2025: [القسم, بين الأهلية, إزاء الحكومية] */
const DEPTS = [
  [['تقنيات التبريد والتكييف', 'Refrigeration and air-conditioning'], 1, 1],
  [['القانون', 'Law'], 1, 2],
  [['علوم القرآن', 'Quranic sciences'], 1, 2],
  [['هندسة الطب الحياتي', 'Biomedical engineering'], 1, 5],
  [['الهندسة المدنية', 'Civil engineering'], 1, 9],
  [['التمريض', 'Nursing'], 2, 8],
  [['المحاسبة', 'Accounting'], 2, 8]
];
/* Rankings as series: ids are the university news items that belong to each one */
const SERIES = [
  {"k": "arab", "n": ["التايمز للجامعات العربية", "THE Arab University Rankings"], "s": ["ترتيب الجامعات العربية بحسب التعليم وبيئة البحث وجودته والصناعة والانفتاح الدولي.", "Ranks Arab universities on teaching, research environment and quality, industry and international outlook."], "ids": ["17510", "13995"], "p": "13995", "hero": "hero/17510-0.webp"},
  {"k": "impact", "n": ["التايمز للتأثير", "THE Impact Rankings"], "s": ["يقيس إسهام الجامعة في أهداف التنمية المستدامة للأمم المتحدة. تشارك فيه الجامعة منذ 2022.", "Measures a university’s contribution to the UN Sustainable Development Goals. The university has taken part since 2022."], "ids": ["16351", "12953", "12930", "8644", "8637", "6017", "3269"], "p": "8687"},
  {"k": "green", "n": ["UI GreenMetric", "UI GreenMetric"], "s": ["تصنيف الجامعات المستدامة: الطاقة والمياه والنفايات والنقل والتعليم.", "Ranks sustainable campuses on energy, water, waste, transport and education."], "ids": ["14071", "10717", "10693", "7113", "5262"], "p": "14071", "hero": "hero/14071-0.webp"},
  {"k": "shanghai", "n": ["شنغهاي للتخصصات", "ShanghaiRanking GRAS"], "s": ["التصنيف العالمي للتخصصات الأكاديمية. دخلته الجامعة أول مرة في 2026 بتخصص علوم وهندسة الطاقة.", "The Global Ranking of Academic Subjects. The university entered in 2026 in Energy Science and Engineering."], "ids": ["17284", "17100", "17023", "17005", "16993", "16992", "16979", "16967", "16899", "16876", "16863", "16862", "16846", "16842"], "p": "16846", "hero": "hero/16846-0.webp"},
  {"k": "iru", "n": ["التصنيف العراقي للجامعات", "Iraqi University Ranking"], "s": ["تصنيف وزارة التعليم العالي للجامعات الحكومية والأهلية.", "The Ministry of Higher Education’s ranking of public and private universities."], "ids": ["14363", "14337", "14424", "11707", "11226", "11023", "8687", "8530", "8522", "42"], "p": "16842"},
  {"k": "dept", "n": ["التصنيف العراقي للأقسام", "Iraqi Department Ranking"], "s": ["ترتيب أقسام الجامعة وكلياتها بين نظيراتها الأهلية والحكومية.", "Places of the university’s departments among private and public counterparts."], "ids": ["14501", "14481", "14465", "14463", "13049", "11411", "11049", "11048", "11022", "8055", "7735"], "p": "11023"},
  {"k": "qs", "n": ["QS للاستدامة والنجوم", "QS Sustainability and Stars"], "s": ["تصنيف QS للاستدامة، وتقييم QS Stars الذي نالت فيه الجامعة ثلاث نجوم.", "QS Sustainability, and QS Stars, in which the university holds three stars."], "ids": ["13904", "12930", "10684", "7875", "6768", "3402", "1706"], "p": "3611"},
  {"k": "research", "n": ["مؤشرات البحث العلمي", "Research indicators"], "s": ["مؤشرات الوزارة للنشر العلمي وجودته.", "Ministry indicators of research output and quality."], "ids": ["13588", "13102", "12369", "9389", "6334"], "p": "12142"},
  {"k": "aru", "n": ["التصنيف العربي للجامعات", "Arab Ranking for Universities"], "s": ["تصنيف اتحاد الجامعات العربية.", "The Association of Arab Universities ranking."], "ids": [], "p": "13691"},
  {"k": "urap", "n": ["URAP", "URAP"], "s": ["تصنيف الأداء الأكاديمي المبني على النشر والاستشهاد.", "Ranks academic performance on publications and citations."], "ids": ["12203"], "p": "16862"},
  {"k": "usnews", "n": ["U.S. News", "U.S. News"], "s": ["تصنيف أفضل الجامعات العالمية بحسب التخصص.", "Best Global Universities, by subject."], "ids": ["16797"], "p": "17608"},
  {"k": "the", "n": ["التايمز العالمي", "THE World University Rankings"], "s": ["التصنيف العالمي للتايمز وزيارات خبرائه وجوائزه.", "The THE world ranking, expert visits and awards."], "ids": ["13691", "10809", "9085", "8379", "5750", "5725"], "p": "5725"},
  {"k": "wuri", "n": ["WURI للابتكار", "WURI"], "s": ["تصنيف الجامعات المبتكرة بحسب الأثر الواقعي.", "Ranks innovative universities on real-world impact."], "ids": [], "p": ""},
  {"k": "scimago", "n": ["SCImago", "SCImago"], "s": ["تصنيف المؤسسات البحثية بحسب البحث والابتكار والأثر المجتمعي.", "Ranks research institutions on research, innovation and societal impact."], "ids": ["7860"], "p": "15159"},
  {"k": "award", "n": ["الجوائز الوطنية", "National awards"], "s": ["جائزة «أثر» للجامعة المستدامة وجوائز يوم العلم العراقي.", "The Athar Sustainable University Award and Iraqi Science Day awards."], "ids": ["14515", "13737", "13614"], "p": "13737", "hero": "hero/13737-0.webp"},
  {"k": "exam", "n": ["الامتحان التقويمي الوزاري", "Ministry evaluation exam"], "s": ["نتائج كليات الجامعة في الامتحان الموحد للوزارة.", "College results in the Ministry’s unified exam."], "ids": ["13900", "13905"], "p": "12174"}
];
/* v: src = checked at the ranking body or Ministry, calc = worked out from its published table, news = university announcement */
const PROOF = { src: ['موثّق من الجهة المانحة أو الوزارة', 'Confirmed by the awarding body or Ministry'], calc: ['محسوب من الجدول المنشور', 'Worked out from the published table'], news: ['إعلان الجامعة', 'University announcement'] };
const ACH = [
  {"id": "a-arab-2027-0", "k": "ach", "c": "arab", "y": "2027", "d": "2027", "t": "", "pr": "1", "gv": "2", "w": "101–125", "n": "الترتيب خارج إقليم كردستان. تسبقها على مستوى العراق كله الجامعة التكنولوجية (93) وجامعة تيشك في أربيل (98).", "ne": "Position excluding the Kurdistan Region. Across all Iraq, the University of Technology (93) and Tishk in Erbil (98) rank higher.", "v": "calc", "u": "https://www.timeshighereducation.com/world-university-rankings/2027/arab-university-rankings", "nid": "17510", "l": "u", "ar": 1, "ph": []},
  {"id": "a-arab-2026-1", "k": "ach", "c": "arab", "y": "2026", "d": "2026", "t": "", "pr": "1", "gv": "2", "w": "101–125", "n": "الترتيب خارج إقليم كردستان. ذكر خبر الجامعة أنها الثالثة على مستوى العراق.", "ne": "Position excluding the Kurdistan Region. The university’s story placed it third in Iraq.", "v": "calc", "u": "https://www.timeshighereducation.com/world-university-rankings/2026/arab-university-rankings", "nid": "13995", "l": "u", "ar": 1, "o": 1, "ph": []},
  {"id": "a-impact-2026-2", "k": "ach", "c": "impact", "y": "2026", "d": "2026", "t": "", "pr": "2", "gv": "1", "al": "2", "w": "401–600", "n": "تتقدم فئتها كل الجامعات الحكومية العراقية المدرجة. في الفئة نفسها جامعتا العين والمعارف الأهليتان.", "ne": "Its band is ahead of every public Iraqi university listed. Al-Ayen and Al-Maarif, both private, share the band.", "v": "calc", "u": "https://www.timeshighereducation.com/impactrankings", "nid": "16351", "l": "u", "o": 2, "ph": []},
  {"id": "a-impact-2026-3", "k": "ach", "c": "impact", "y": "2026", "d": "2026", "t": "الطاقة النظيفة SDG 7", "e": "Clean Energy, SDG 7", "w": "53", "n": "", "v": "src", "u": "https://www.timeshighereducation.com/impactrankings", "nid": "16351", "l": "u", "o": 3, "ph": []},
  {"id": "a-impact-2026-4", "k": "ach", "c": "impact", "y": "2026", "d": "2026", "t": "المياه النظيفة SDG 6", "e": "Clean Water, SDG 6", "w": "101–200", "n": "", "v": "src", "u": "https://www.timeshighereducation.com/impactrankings", "nid": "16351", "l": "u", "o": 4, "ph": []},
  {"id": "a-impact-2026-5", "k": "ach", "c": "impact", "y": "2026", "d": "2026", "t": "الشراكات SDG 17", "e": "Partnerships, SDG 17", "w": "201–300", "n": "", "v": "src", "u": "https://www.timeshighereducation.com/impactrankings", "nid": "16351", "l": "u", "o": 5, "ph": []},
  {"id": "a-impact-2025-6", "k": "ach", "c": "impact", "y": "2025", "d": "2025", "t": "", "pr": "2", "n": "", "v": "news", "nid": "12953", "l": "u", "o": 6, "ph": []},
  {"id": "a-impact-2024-7", "k": "ach", "c": "impact", "y": "2024", "d": "2024", "t": "", "w": "1001–1500", "n": "من نحو 2000 جامعة، منها 71 مؤسسة عراقية.", "ne": "Of about 2,000 universities, 71 of them Iraqi.", "v": "news", "nid": "8644", "l": "u", "o": 7, "ph": []},
  {"id": "a-impact-2022-8", "k": "ach", "c": "impact", "y": "2022", "d": "2022", "t": "", "w": "1001+", "n": "من 1406 جامعات، في أول مشاركة.", "ne": "Of 1,406 universities, on first entry.", "v": "news", "nid": "3269", "l": "u", "o": 8, "ph": []},
  {"id": "a-green-2026-9", "k": "ach", "c": "green", "y": "2026", "d": "2026", "t": "", "pr": "3", "gv": "6", "al": "8", "w": "242", "n": "من 92 مؤسسة عراقية. تقدمت 51 مركزاً عالمياً عن 2025.", "ne": "Of 92 Iraqi institutions. Up 51 world places on 2025.", "v": "calc", "u": "https://uigreenmetric.com/rankings/university/overall-rankings-2026", "l": "u", "o": 9, "ph": []},
  {"id": "a-green-2025-10", "k": "ach", "c": "green", "y": "2025", "d": "2025", "t": "", "pr": "4", "gv": "6", "al": "9", "w": "293", "n": "من 87 مؤسسة عراقية. تقدمت 142 مركزاً عالمياً عن 2024.", "ne": "Of 87 Iraqi institutions. Up 142 world places on 2024.", "v": "calc", "u": "https://uigreenmetric.com/rankings/university/overall-rankings-2025", "nid": "14071", "l": "u", "o": 10, "ph": []},
  {"id": "a-green-2024-11", "k": "ach", "c": "green", "y": "2024", "d": "2024", "t": "", "pr": "4", "gv": "9", "al": "12", "w": "435", "n": "من 78 جامعة عراقية.", "ne": "Of 78 Iraqi universities.", "v": "news", "nid": "10717", "l": "u", "o": 11, "ph": []},
  {"id": "a-green-2023-12", "k": "ach", "c": "green", "y": "2023", "d": "2023", "t": "", "pr": "3", "gv": "10", "al": "12", "w": "404", "n": "", "v": "news", "nid": "7113", "l": "u", "o": 12, "ph": []},
  {"id": "a-green-2022-13", "k": "ach", "c": "green", "y": "2022", "d": "2022", "t": "", "al": "18", "w": "504", "n": "من 77 جامعة عراقية و1050 جامعة عالمية.", "ne": "Of 77 Iraqi and 1,050 world universities.", "v": "news", "nid": "5262", "l": "u", "o": 13, "ph": []},
  {"id": "a-shanghai-2026-14", "k": "ach", "c": "shanghai", "y": "2026", "d": "2026", "t": "علوم وهندسة الطاقة", "e": "Energy Science and Engineering", "w": "301–400", "n": "من أول جامعتين عراقيتين تدخلان هذا التصنيف، بحسب إعلان الوزارة.", "ne": "One of the first two Iraqi universities in this ranking, as announced by the Ministry.", "v": "src", "nid": "16846", "l": "u", "o": 14, "ph": []},
  {"id": "a-iru-2025-15", "k": "ach", "c": "iru", "y": "2025", "d": "2025", "t": "", "pr": "2", "gv": "3", "al": "4", "n": "بدرجة 53.13 من 100، من 103 مؤسسات. الأولى أهلياً جامعة المستقبل.", "ne": "With 53.13 points of 100, of 103 institutions. Al-Mustaqbal is first among private universities.", "v": "src", "u": "https://www.mohesr.gov.iq/ar/post/%D8%A8%D8%BA%D8%AF%D8%A7%D8%AF-%D9%88%D8%A7%D9%84%D9%85%D8%B3%D8%AA%D9%82%D8%A8%D9%84-%D9%81%D9%8A-%D8%A7%D9%84%D8%B5%D8%AF%D8%A7%D8%B1%D8%A9-%26hellip%3B-%D8%A5%D8%B9%D9%84%D8%A7%D9%86-%D8%A7%D9%84%D8%AA%D8%B5%D9%86%D9%8A%D9%81-%D8%A7%D9%84%D8%B9%D8%B1%D8%A7%D9%82%D9%8A-%D9%84%D9%84%D8%AC%D8%A7%D9%85%D8%B9%D8%A7%D8%AA-2026-01-04-12", "nid": "14337", "l": "u", "o": 15, "ph": []},
  {"id": "a-iru-2024-16", "k": "ach", "c": "iru", "y": "2024", "d": "2024", "t": "", "pr": "2", "gv": "1", "al": "2", "n": "بدرجة 65.52 من 100، من 100 مؤسسة.", "ne": "With 65.52 points of 100, of 100 institutions.", "v": "src", "u": "https://mohesr.gov.iq/ar/post/%D8%A7%D9%84%D8%AA%D8%B9%D9%84%D9%8A%D9%85-%D8%AA%D8%B9%D9%84%D9%86-%D9%86%D8%AA%D8%A7%D8%A6%D8%AC-%D8%A7%D9%84%D8%AA%D8%B5%D9%86%D9%8A%D9%81-%D8%A7%D9%84%D8%B9%D8%B1%D8%A7%D9%82%D9%8A-%D9%84%D9%84%D8%AC%D8%A7%D9%85%D8%B9%D8%A7%D8%AA-2024-12-31-19", "nid": "11023", "l": "u", "o": 16, "ph": []},
  {"id": "a-iru-2023-17", "k": "ach", "c": "iru", "y": "2023", "d": "2023", "t": "", "pr": "4", "gv": "16", "al": "19", "n": "بدرجة 36.65 من 100، من 95 مؤسسة، في أول مشاركة.", "ne": "With 36.65 points of 100, of 95 institutions, on first entry.", "v": "src", "u": "https://iru.mohesr.gov.iq/", "nid": "8687", "l": "u", "o": 17, "ph": []},
  {"id": "a-aru-2026-18", "k": "ach", "c": "aru", "y": "2026", "d": "2026", "t": "", "pr": "2", "gv": "9", "al": "10", "w": "91–100", "n": "من 274 جامعة في 20 دولة عربية.", "ne": "Of 274 universities in 20 Arab countries.", "v": "news", "u": "https://ar.shafaqna.com/AR/613418/", "l": "u", "ar": 1, "o": 18, "ph": []},
  {"id": "a-qs-2026-19", "k": "ach", "c": "qs", "y": "2026", "d": "2026", "t": "", "pr": "2", "gv": "8", "al": "9", "w": "1501+", "n": "تصنيف الاستدامة. تسع جامعات عراقية مدرجة.", "ne": "Sustainability ranking. Nine Iraqi universities are listed.", "v": "news", "nid": "13904", "l": "u", "o": 19, "ph": []},
  {"id": "a-qs-2023-20", "k": "ach", "c": "qs", "y": "2023", "d": "2023", "t": "تقييم QS Stars", "e": "QS Stars rating", "w": "★ 3", "n": "ثلاث نجوم، مع خمس نجوم في التطوير الأكاديمي والمسؤولية الاجتماعية.", "ne": "Three stars overall, with five for academic development and social responsibility.", "v": "news", "nid": "6768", "l": "u", "o": 20, "ph": []},
  {"id": "a-research-2025-21", "k": "ach", "c": "research", "y": "2025", "d": "2025", "t": "", "pr": "3", "gv": "6", "al": "8", "n": "مؤشر النشر العلمي.", "ne": "Research publishing index.", "v": "news", "nid": "12369", "l": "u", "o": 21, "ph": []},
  {"id": "a-research-2025-22", "k": "ach", "c": "research", "y": "2025", "d": "2025", "t": "", "pr": "4", "gv": "9", "al": "12", "n": "مؤشر جودة البحث العلمي.", "ne": "Research quality index.", "v": "news", "nid": "13102", "l": "u", "o": 22, "ph": []},
  {"id": "a-research-2023-23", "k": "ach", "c": "research", "y": "2023", "d": "2023", "t": "", "pr": "7", "n": "نسبة النشر في مجلات الربع الأول، برصيد 212 بحثاً.", "ne": "Share of first-quartile publications, with 212 papers.", "v": "news", "nid": "6334", "l": "u", "o": 23, "ph": []},
  {"id": "a-urap-2025-24", "k": "ach", "c": "urap", "y": "2025", "d": "2025", "t": "", "pr": "4", "n": "الأولى بين جامعات كربلاء، في أول دخول.", "ne": "First among universities in Karbala, on first entry.", "v": "news", "nid": "12203", "l": "u", "o": 24, "ph": []},
  {"id": "a-usnews-2026-25", "k": "ach", "c": "usnews", "y": "2026", "d": "2026", "t": "تخصص الهندسة", "e": "Engineering", "w": "913", "n": "", "v": "news", "nid": "16797", "l": "u", "o": 25, "ph": []},
  {"id": "a-award-2025-26", "k": "ach", "c": "award", "y": "2025", "d": "2025", "t": "جائزة «أثر» للجامعة المستدامة", "e": "Athar Sustainable University Award", "pr": "1", "gv": "1", "al": "1", "n": "من 59 جامعة حكومية وأهلية.", "ne": "Of 59 public and private universities.", "v": "news", "nid": "13737", "l": "u", "o": 26, "ph": []},
  {"id": "a-award-2025-27", "k": "ach", "c": "award", "y": "2025", "d": "2025", "t": "الجامعات المتميزة، يوم العلم", "e": "Distinguished universities, Science Day", "al": "2", "n": "", "v": "news", "nid": "13614", "l": "u", "o": 27, "ph": []},
  {"id": "a-exam-2025-28", "k": "ach", "c": "exam", "y": "2025", "d": "2025", "t": "كلية الهندسة", "e": "College of Engineering", "pr": "1", "gv": "1", "al": "1", "n": "", "v": "news", "nid": "13900", "l": "d", "o": 28, "ph": []},
  {"id": "a-exam-2025-29", "k": "ach", "c": "exam", "y": "2025", "d": "2025", "t": "المحاسبة", "e": "Accounting", "al": "2", "n": "", "v": "news", "nid": "13905", "l": "d", "o": 29, "ph": []},
  {"id": "a-exam-2025-30", "k": "ach", "c": "exam", "y": "2025", "d": "2025", "t": "إدارة الأعمال", "e": "Business Administration", "al": "3", "n": "", "v": "news", "nid": "13905", "l": "d", "o": 30, "ph": []},
  {"id": "a-dept-2025-31", "k": "ach", "c": "dept", "y": "2025", "d": "2025", "t": "هندسة تقنيات التبريد والتكييف", "e": "Refrigeration and Air-Conditioning Engineering", "pr": "1", "gv": "1", "al": "1", "n": "", "v": "news", "nid": "14481", "l": "d", "o": 31, "ph": []},
  {"id": "a-dept-2025-32", "k": "ach", "c": "dept", "y": "2025", "d": "2025", "t": "القانون", "e": "Law", "pr": "1", "gv": "2", "n": "", "v": "news", "nid": "14463", "l": "d", "o": 32, "ph": []},
  {"id": "a-dept-2025-33", "k": "ach", "c": "dept", "y": "2025", "d": "2025", "t": "علوم القرآن", "e": "Quranic Sciences", "pr": "1", "gv": "2", "n": "", "v": "news", "nid": "14501", "l": "d", "o": 33, "ph": []},
  {"id": "a-dept-2025-34", "k": "ach", "c": "dept", "y": "2025", "d": "2025", "t": "هندسة الطب الحياتي", "e": "Biomedical Engineering", "pr": "1", "gv": "5", "n": "", "v": "news", "nid": "14481", "l": "d", "o": 34, "ph": []},
  {"id": "a-dept-2025-35", "k": "ach", "c": "dept", "y": "2025", "d": "2025", "t": "الهندسة المدنية", "e": "Civil Engineering", "pr": "1", "gv": "9", "n": "", "v": "news", "nid": "14481", "l": "d", "o": 35, "ph": []},
  {"id": "a-dept-2025-36", "k": "ach", "c": "dept", "y": "2025", "d": "2025", "t": "التمريض", "e": "Nursing", "pr": "2", "gv": "8", "n": "", "v": "news", "nid": "14465", "l": "d", "o": 36, "ph": []},
  {"id": "a-dept-2025-37", "k": "ach", "c": "dept", "y": "2025", "d": "2025", "t": "المحاسبة", "e": "Accounting", "pr": "2", "gv": "8", "n": "", "v": "news", "nid": "14501", "l": "d", "o": 37, "ph": []},
  {"id": "a-dept-2024-38", "k": "ach", "c": "dept", "y": "2024", "d": "2024", "t": "علوم القرآن", "e": "Quranic Sciences", "pr": "1", "gv": "1", "al": "1", "n": "", "v": "news", "nid": "13049", "l": "d", "o": 38, "ph": []},
  {"id": "a-dept-2024-39", "k": "ach", "c": "dept", "y": "2024", "d": "2024", "t": "القانون", "e": "Law", "pr": "1", "gv": "2", "al": "2", "n": "الثانية مكرراً على مستوى العراق.", "ne": "Joint second across Iraq.", "v": "news", "nid": "11022", "l": "d", "o": 39, "ph": []},
  {"id": "a-dept-2024-40", "k": "ach", "c": "dept", "y": "2024", "d": "2024", "t": "هندسة الطب الحياتي", "e": "Biomedical Engineering", "pr": "2", "n": "ذكر الخبر المركز دون تحديد النطاق.", "ne": "The story gives the place without its scope.", "v": "news", "nid": "11048", "l": "d", "o": 40, "ph": []},
  {"id": "a-dept-2024-41", "k": "ach", "c": "dept", "y": "2024", "d": "2024", "t": "الهندسة المدنية", "e": "Civil Engineering", "pr": "3", "n": "ذكر الخبر المركز دون تحديد النطاق.", "ne": "The story gives the place without its scope.", "v": "news", "nid": "11048", "l": "d", "o": 41, "ph": []},
  {"id": "a-dept-2024-42", "k": "ach", "c": "dept", "y": "2024", "d": "2024", "t": "هندسة تقنيات التبريد والتكييف", "e": "Refrigeration and Air-Conditioning Engineering", "pr": "3", "n": "ذكر الخبر المركز دون تحديد النطاق.", "ne": "The story gives the place without its scope.", "v": "news", "nid": "11048", "l": "d", "o": 42, "ph": []},
  {"id": "a-dept-2023-43", "k": "ach", "c": "dept", "y": "2023", "d": "2023", "t": "هندسة تقنيات التبريد والتكييف", "e": "Refrigeration and Air-Conditioning Engineering", "pr": "1", "gv": "1", "al": "1", "n": "", "v": "news", "nid": "8055", "l": "d", "o": 43, "ph": []},
  {"id": "a-dept-2023-44", "k": "ach", "c": "dept", "y": "2023", "d": "2023", "t": "الهندسة المدنية", "e": "Civil Engineering", "pr": "1", "gv": "10", "n": "", "v": "news", "nid": "7735", "l": "d", "o": 44, "ph": []},
  {"id": "a-dept-2023-45", "k": "ach", "c": "dept", "y": "2023", "d": "2023", "t": "التمريض", "e": "Nursing", "pr": "2", "gv": "5", "n": "", "v": "news", "nid": "7735", "l": "d", "o": 45, "ph": []},
  {"id": "a-dept-2023-46", "k": "ach", "c": "dept", "y": "2023", "d": "2023", "t": "المحاسبة", "e": "Accounting", "pr": "4", "gv": "10", "n": "", "v": "news", "nid": "7735", "l": "d", "o": 46, "ph": []},
  {"id": "a-dept-2023-47", "k": "ach", "c": "dept", "y": "2023", "d": "2023", "t": "إدارة الأعمال", "e": "Business Administration", "pr": "7", "gv": "15", "n": "", "v": "news", "nid": "7735", "l": "d", "o": 47, "ph": []},
  {"id": "a-dept-2023-48", "k": "ach", "c": "dept", "y": "2023", "d": "2023", "t": "القانون", "e": "Law", "pr": "12", "gv": "29", "n": "", "v": "news", "nid": "7735", "l": "d", "o": 48, "ph": []},
  {"id": "a-dept-2021-49", "k": "ach", "c": "dept", "y": "2021", "d": "2021", "t": "علوم القرآن", "e": "Quranic Sciences", "gv": "7", "n": "", "v": "news", "l": "d", "o": 49, "ph": []},
  {"id": "a-dept-2021-50", "k": "ach", "c": "dept", "y": "2021", "d": "2021", "t": "الفقه", "e": "Islamic Jurisprudence", "gv": "4", "n": "", "v": "news", "l": "d", "o": 50, "ph": []},
  {"id": "a-wuri-2024-51", "k": "ach", "c": "wuri", "y": "2024", "d": "2024", "t": "الثقافة والقيم", "e": "Culture and values", "w": "40", "n": "فئة B5 في تصنيف WURI للابتكار. أعلى موقع عالمي للجامعة.", "ne": "Category B5 of the WURI innovation ranking. The university’s highest world position.", "v": "src", "l": "u", "o": 51, "ph": []}
];
/* name, granting body, scope, date, status key, evidence url, news id */
/* last value: accred, iso or member */
const REG = [
  [['ASIC، مؤسسة متميزة', 'ASIC, Premier Institution'], ['هيئة ASIC البريطانية', 'ASIC, United Kingdom'], ['الجامعة', 'University'], '2023–2027', 'src', 'https://www.asic.org.uk/directory/international-directory/university-of-warith-al-anbiyaa', '', 'accred'],
  [['الاعتماد المؤسسي العراقي', 'Iraqi institutional accreditation'], ['وزارة التعليم العالي والبحث العلمي', 'Ministry of Higher Education'], ['الجامعة', 'University'], '2025', 'news', '', '14515', 'accred'],
  [['الاعتماد البرامجي', 'Programme accreditation'], ['المجلس الوطني لاعتماد برامج كليات القانون', 'National council for law programmes'], ['كلية القانون، من ست كليات بين 96', 'College of Law, one of six among 96'], '2026', 'news', '', '17726', 'accred'],
  [['مركز IELTS لاختبارات SELT', 'IELTS centre for SELT'], ['هيئة التأشيرات والهجرة البريطانية', 'UK Visas and Immigration'], ['مركز معتمد', 'Approved centre'], '2025', 'news', 'https://uowa.edu.iq/arabic/11876', '', 'accred'],
  ...ISO.map(([c, n, f, b, x]) => [['ISO ' + c, 'ISO ' + c], n, ['الجامعة', 'University'], '2026–' + x.slice(0, 4), 'src', f, '17387', 'iso']),
  [['الأثر الأكاديمي للأمم المتحدة', 'UN Academic Impact'], ['الأمم المتحدة', 'United Nations'], ['عضوية', 'Membership'], '2024', 'news', '', '8533', 'member'],
  [['اتحاد الجامعات العربية', 'Association of Arab Universities'], ['الأمانة العامة، عمّان', 'Secretariat, Amman'], ['عضو عامل', 'Full member'], '2023', 'news', 'https://husseinalghanimi1-cmd.github.io/shawahid-warith/img/full/aaru.webp', '', 'member'],
  [['اتحاد جامعات أوراسيا', 'Eurasian Universities Union'], ['EURAS، إسطنبول', 'EURAS, Istanbul'], ['عضوية', 'Membership'], '2023', 'news', '', '5665', 'member'],
  [['جمعية المحاكاة الأوروبية', 'Society for Simulation in Europe'], ['SESAM', 'SESAM'], ['المركز الوطني لتقييم الكفايات الطبية', 'National medical skills centre'], '2023', 'news', 'https://uowa.edu.iq/arabic/5899', '', 'member']
];
const STAGE = [['تهيئة', 'Preparing'], ['زيارة المقيم', 'Evaluator visit'], ['معتمد', 'Accredited']];
const PROG = [
  [['القانون والعلوم السياسية', 'Law and Political Science'], 2, ['نالت اعتماد المجلس الوطني لبرامج كليات القانون في تشرين الثاني 2026، وهي واحدة من ست كليات بين 96.', 'Accredited by the national law council in November 2026, one of six among 96 colleges.'], '17726'],
  [['العلوم الإسلامية', 'Islamic Sciences'], 1, ['زارها فريق المقيم الوطني من 8 إلى 10 كانون الأول 2026.', 'National evaluators visited from 8 to 10 December 2026.'], '17925'],
  [['التمريض', 'Nursing'], 1, ['زارها فريق المقيم الوطني في تشرين الثاني 2026.', 'National evaluators visited in November 2026.'], '17416'],
  [['الطب', 'Medicine'], 0, ['اجتمع العميد بمسؤولي محاور الاعتماد في كانون الأول 2026.', 'The dean met the accreditation standard leads in December 2026.'], '18065'],
  [['الهندسة', 'Engineering'], 0, ['اجتماع تنسيقي مع ممثلي ASIC لمراجعة متطلبات الاعتماد البرامجي في كانون الأول 2026.', 'Coordination meeting with ASIC on programme accreditation in December 2026.'], '17991'],
  [['العلوم', 'Science'], 0, ['ورشة لإعداد خطة اعتماد الأقسام في تشرين الثاني 2026.', 'Workshop in November 2026 to plan department accreditation.'], '17639'],
  [['التقنيات الحديثة', 'Modern Technologies'], 0, ['ورشة عن معايير اعتماد أقسام التقنيات الهندسية في تشرين الثاني 2026.', 'Workshop on technical engineering standards in November 2026.'], '17395'],
  [['الحاسوب وتكنولوجيا المعلومات', 'Computing and IT'], 0, ['ورشة حول الجودة والاعتماد البرامجي في كانون الأول 2026.', 'Workshop on quality and accreditation in December 2026.'], '17772']
];

const LABS = [[['مختبرات عامة', 'General'], 29], [['فيزياوية', 'Physics'], 10], [['بيولوجية', 'Biology'], 4], [['كيميائية', 'Chemistry'], 2]];

const CATS = { guide: ['أدلة ومعايير', 'Guides and standards'], form: ['استمارات التقييم', 'Appraisal forms'], survey: ['استبانات ونماذج', 'Surveys and templates'], lab: ['المختبرات', 'Laboratories'], safety: ['السلامة والمخاطر', 'Safety and risk'], rank: ['التصنيفات', 'Rankings'], accr: ['الاعتماد والشهادات', 'Accreditation'] };
/* [ملف, تصنيف, عنوان, سنة الإصدار إن ذُكرت, عنوان غير واضح] */
const DOCS = [
  ['1759303173.pdf', 'form', ['استبانة رأي الطالب بالتدريسي', 'Student opinion of faculty survey'], '2024–2025'],
  ['1759303181.xlsx', 'form', ['احتساب معادلة رأي الطالب بالتدريسي', 'Student opinion score calculator'], '2024–2025'],
  ['1759303179.pdf', 'form', ['استمارة تقويم الهيئة التدريسية', 'Faculty appraisal form'], '2024–2025'],
  ['1759303174.pdf', 'form', ['استمارة التدريسي الإداري', 'Faculty in administrative posts form'], '2024–2025'],
  ['1759303177.pdf', 'form', ['استمارة الموظف الإداري', 'Administrative staff form'], '2024–2025'],
  ['1759303175.pdf', 'form', ['استمارة الحرفيين', 'Craft workers form'], '2024–2025'],
  ['1759303176.pdf', 'form', ['استمارة المساعد العلمي والإداري', 'Scientific and administrative assistant form'], '2024–2025'],
  ['1759303178.pdf', 'form', ['الملف التقويمي للقيادات العليا في التعليم الأهلي (استمارة 11)', 'Appraisal file for senior leaders in private higher education (form 11)'], '2024–2025'],
  ['1717777348.pdf', 'guide', ['معايير الاعتماد المؤسسي الوطنية', 'National institutional accreditation standards'], '2018'],
  ['1717913719.docx', 'guide', ['دليل وصف البرنامج الأكاديمي والمقرر الدراسي', 'Programme and course description guide (Arabic)'], ''],
  ['1717913327.docx', 'guide', ['دليل وصف البرنامج والمقرر (بالإنكليزية)', 'Academic Program and Course Description Guide'], ''],
  ['1717913120.pdf', 'rank', ['استمارة الأقسام العلمية', 'Scientific departments form'], '2022'],
  ['1717913199.pdf', 'rank', ['إعمام استمارات التصنيف العراقي للجامعات', 'Iraqi university ranking forms circular'], '2024'],
  ['1717921784.pdf', 'rank', ['استمارات التصنيف العراقي للجامعات', 'Iraqi university ranking forms'], '2024'],
  ['1717921494.pdf', 'rank', ['مؤشرات التصنيف العربي للجامعات', 'Arab university ranking indicators'], ''],
  ['1728885356.pdf', 'guide', ['الدليل الإرشادي لتوزيع درجات ملف تقييم أداء التدريسيين', 'Guide to scoring the faculty performance appraisal file'], '2023–2024'],
  ['1728885357.pdf', 'guide', ['ضوابط الملفات التقويمية لمنتسبي الوزارة', 'Rules for the appraisal files of Ministry staff'], '2023–2024'],
  ['1728800373.pdf', 'survey', ['استبانة رأي الطالب بالتدريسي', 'Student opinion of faculty survey'], '2023–2024'],
  ['1728800374.pdf', 'survey', ['استبانة الفقرة 6: تنوع أساليب تقييم المتدربين والطلبة', 'Item 6 survey: variety of trainee and student assessment methods'], '2023–2024'],
  ['1728800376.pdf', 'survey', ['استبانة الفقرة 7: إدارة المحاضرة والتفاعل', 'Item 7 survey: lecture management and interaction'], '2023–2024'],
  ['1728800377.pdf', 'survey', ['استبانة الفقرة 8: ما اكتسبه المتدرب من معارف ومهارات', 'Item 8 survey: knowledge and skills gained by trainees'], '2023–2024'],
  ['1728800378.pdf', 'survey', ['نموذج تقديم الأفكار والمقترحات للموظفين', 'Staff ideas and suggestions form'], ''],
  ['1728800380.pdf', 'survey', ['نموذج التعهد الخطي', 'Written undertaking form'], ''],
  ['1728800381.pdf', 'survey', ['نموذج الزيارة الميدانية', 'Field visit form'], ''],
  ['1730114447.pdf', 'lab', ['المعايير العراقية لجودة المختبرات', 'Iraqi laboratory quality standards'], ''],
  ['1717776048.pdf', 'lab', ['الدليل الإرشادي للمعايير العراقية لجودة المختبرات', 'Guide to the Iraqi laboratory quality standards'], '2022'],
  ['1717775698.pdf', 'lab', ['الدليل الإرشادي لاستمارة تصنيف المختبرات التخصصية', 'Guide to the specialised laboratory rating form'], ''],
  ['1717774241.pdf', 'lab', ['دليل الطرائق الإجرائية', 'Operating procedures guide'], ''],
  ['1717773688.pdf', 'lab', ['استمارة تصنيف جودة المختبرات التخصصية التعليمية', 'Specialised teaching laboratory rating form'], ''],
  ['1717773548.pdf', 'lab', ['استمارة تصنيف مختبرات الكليات الإنسانية والحاسبات', 'Humanities and computing laboratory rating form'], ''],
  ['1717913427.pdf', 'safety', ['دليل إدارة المخاطر الحيوية', 'Biorisk management guide'], ''],
  ['1717777958.pdf', 'safety', ['دليل مؤشرات نظام الصحة والسلامة المهنية', 'Health and safety system indicators guide'], ''],
  ['1717774394.pdf', 'safety', ['الدليل الاسترشادي للصحة والسلامة المهنية', 'Occupational health and safety guide'], ''],
  ['1717920611.pdf', 'accr', ['التقرير النهائي لزيارة ASIC', 'ASIC final inspection report'], '2023'],
  ['1717920767.pdf', 'accr', ['شهادة الاعتماد المؤسسي ASIC', 'ASIC institutional accreditation certificate'], '2023–2027'],
  ['1717920327.pdf', 'accr', ['الدليل الاسترشادي لكتابة تقرير المطابقة الذاتي', 'Guide to writing the self-conformity report (SCR)'], '2022'],
  ['1718016119.pdf', 'accr', ['شهادة ISO 9001 (الإصدار السابق)', 'ISO 9001 certificate (earlier issue)'], ''],
  ['1718016122.pdf', 'accr', ['شهادة ISO 14001 (الإصدار السابق)', 'ISO 14001 certificate (earlier issue)'], ''],
  ['1718016120.pdf', 'accr', ['شهادة ISO 45001 (الإصدار السابق)', 'ISO 45001 certificate (earlier issue)'], ''],
  ['1718016121.pdf', 'accr', ['شهادة ISO 50001 (الإصدار السابق)', 'ISO 50001 certificate (earlier issue)'], '']
];

const FACTS = [[10195, ['طالباً', 'students']], [418, ['تدريسياً', 'faculty members']], [2917, ['مقبولاً في الدراسة الأولية', 'undergraduate admissions']], [3861, ['خريجاً', 'graduates']]];

const COLLEGES = [
  ['med', ['الطب', 'Medicine']], ['den', ['طب الأسنان', 'Dentistry']], ['pha', ['الصيدلة', 'Pharmacy']], ['nur', ['التمريض', 'Nursing']],
  ['eng', ['الهندسة', 'Engineering']], ['sci', ['العلوم', 'Science']], ['tec', ['التقنيات الحديثة', 'Modern Technologies']], ['csi', ['الحاسوب وتكنولوجيا المعلومات', 'Computing and IT']],
  ['mda', ['الإعلام', 'Media']], ['adm', ['الإدارة والاقتصاد', 'Administration and Economics']], ['law', ['القانون والعلوم السياسية', 'Law and Political Science']], ['isl', ['العلوم الإسلامية', 'Islamic Sciences']]
];
const KPIS = [
  ['desc', ['وصف المقررات', 'Course descriptions'], ['مقررات لها وصف معتمد ومنشور ÷ كل المقررات', 'Courses with an approved, published description ÷ all courses']],
  ['resp', ['مشاركة الطلبة', 'Survey response'], ['طلبة أجابوا الاستبانة ÷ كل طلبة الكلية', 'Students who answered the survey ÷ all college students']],
  ['sat', ['رضا الطلبة', 'Student satisfaction'], ['متوسط درجة رأي الطالب بالتدريسي من 100', 'Mean student-opinion score out of 100']],
  ['appr', ['تقويم التدريسيين', 'Faculty appraised'], ['تدريسيون اكتمل تقويمهم ÷ كل تدريسيي الكلية', 'Faculty with a completed appraisal ÷ all college faculty']],
  ['lab', ['تصنيف المختبرات', 'Laboratories rated'], ['مختبرات صُنفت بالاستمارة الوزارية ÷ كل مختبرات الكلية', 'Laboratories rated on the Ministry form ÷ all college laboratories']],
  ['impr', ['خطة التحسين', 'Improvement plan'], ['إجراءات تحسين منجزة ÷ المخطط لها', 'Completed improvement actions ÷ planned actions']]
];
const YEARS = ['2026–2027', '2025–2026', '2024–2025'];

/* Iraqi University Ranking by year, from iru.mohesr.gov.iq */
const IRUY = [{"y": "2023", "al": 19, "pr": 4, "gv": 16, "of": 95, "s": 36.65, "a": [["الاعتماد المؤسسي", "Institutional accreditation", 2.0], ["التصنيفات العالمية", "Global rankings", 4.0], ["فاعلية البحث العلمي", "Research effectiveness", 5.39], ["المبادرات التطوعية", "Volunteer initiatives", 5.0], ["النضوج الرقمي", "Digital maturity", 1.37], ["أعضاء الهيئة التدريسية", "Faculty", 4.22], ["الطلبة", "Students", 4.2], ["التنوع والتعاون الدولي", "International diversity and cooperation", 2.47], ["الجوائز", "Awards", 0.0], ["البنى التحتية", "Infrastructure", 5.0], ["الصحة والسلامة والبيئة", "Health, safety and environment", 3.0]]}, {"y": "2024", "al": 2, "pr": 2, "gv": 1, "of": 100, "s": 65.52, "a": [["الاعتماد المؤسسي", "Institutional accreditation", 20.0, 20], ["التصنيفات العالمية", "Global rankings", 6.0, 10], ["فاعلية البحث العلمي", "Research effectiveness", 16.16, 35], ["المختبرات التعليمية", "Teaching laboratories", 4.85, 5], ["الواقع الأكاديمي وقواعد الامتثال", "Academic compliance", 4.85, 5], ["أعضاء الهيئة التدريسية", "Faculty", 0.27, 4], ["الجوائز", "Awards", 4.55, 5], ["التنوع والتعاون الدولي", "International diversity and cooperation", 3.85, 10], ["نادي الطلبة الرياضي", "Student sports club", 2.0, 3], ["الصحة والسلامة والبيئة", "Health, safety and environment", 3.0, 3]]}, {"y": "2025", "al": 4, "pr": 2, "gv": 3, "of": 103, "s": 53.13, "a": [["الاعتماد المؤسسي", "Institutional accreditation", 15.0, 15], ["التصنيفات العالمية", "Global rankings", 6.0, 10], ["فاعلية البحث العلمي", "Research effectiveness", 13.68, 35], ["التنمية المستدامة والمؤشرات الخضراء", "Sustainability and green indicators", 6.0, 10], ["الواقع الأكاديمي وقواعد الامتثال", "Academic compliance", 4.85, 5], ["الجوائز", "Awards", 0.0, 5], ["التنوع والتعاون الدولي", "International diversity and cooperation", 0.44, 10], ["الأنشطة", "Activities", 2.16, 5], ["الصحة والسلامة والبيئة", "Health, safety and environment", 5.0, 5]]}];
/* Home highlights: short headline for each featured story */
const FIRST = {"17510": {"i": "medal", "b": ["التايمز العربي", "THE Arab"], "n": ["تصنيف التايمز للجامعات العربية 2027", "THE Arab University Rankings 2027"], "r": ["الأولى أهلياً", "First private"], "d": ["بين الجامعات الأهلية خارج إقليم كردستان، من 269 جامعة عربية.", "Among private universities outside the Kurdistan Region, of 269 Arab universities."], "v": [["101–125", ["عربياً", "Arab band"]], ["2", ["إزاء الحكومية", "against public"]]], "c": "the-arab-2027", "k": "#series-arab"}, "14337": {"i": "chart", "b": ["التصنيف العراقي", "Iraqi Ranking"], "n": ["التصنيف العراقي للجامعات 2025", "Iraqi University Ranking 2025"], "r": ["الثانية أهلياً", "Second private"], "d": ["للعام الثاني على التوالي، في تصنيف وزارة التعليم العالي.", "For the second year running, in the Ministry’s ranking."], "v": [["4", ["على العراق", "in Iraq"]], ["3", ["إزاء الحكومية", "against public"]], ["103", ["جامعة مقيَّمة", "universities"]]], "c": "iraqi-ranking-2025", "w": 1, "k": "#series-iru"}, "16846": {"i": "globe", "b": ["تصنيف شنغهاي", "Shanghai"], "n": ["تصنيف شنغهاي للتخصصات 2026", "ShanghaiRanking GRAS 2026"], "r": ["⁦301–400⁩ عالمياً", "301–400 in the world"], "d": ["في علوم وهندسة الطاقة، ومن أول جامعتين عراقيتين تدخلان التصنيف.", "In Energy Science and Engineering, one of the first two Iraqi universities to enter."], "v": [["2026", ["أول ظهور", "first entry"]]], "c": "shanghai-gras-2026", "w": 1, "k": "#series-shanghai"}, "17726": {"i": "shield", "b": ["كلية القانون", "College of Law"], "n": ["الاعتماد البرامجي لكلية القانون", "Programme accreditation, College of Law"], "r": ["كلية معتمدة", "Accredited"], "d": ["من المجلس الوطني لاعتماد برامج كليات القانون.", "By the national council for law programmes."], "v": [["6", ["كليات معتمدة فقط", "accredited colleges"]], ["96", ["كلية قانون في العراق", "law colleges in Iraq"]]], "c": "law-accreditation", "k": "#accreditation"}, "17387": {"i": "doc", "b": ["شهادات ISO", "ISO certificates"], "n": ["شهادات الآيزو 2026", "ISO certificates 2026"], "r": ["خمس شهادات", "Five certificates"], "d": ["صدرت في صيف 2026 لإدارة الجودة والبيئة والسلامة والطاقة والمؤسسات التعليمية.", "Issued in summer 2026 for quality, environment, safety, energy and educational management."], "v": [["5", ["شهادات دولية", "certificates"]], ["2029", ["سريان أربع منها", "four valid until"]]], "c": "iso-9001", "k": "#accreditation"}, "14071": {"i": "flask", "b": ["UI GreenMetric", "UI GreenMetric"], "n": ["تصنيف UI GreenMetric 2026", "UI GreenMetric 2026"], "r": ["242 عالمياً", "242nd worldwide"], "d": ["تقدمت الجامعة 51 مركزاً عن 2025، و193 مركزاً عن 2024.", "Up 51 places on 2025 and 193 on 2024."], "v": [["3", ["بين الأهلية", "among private"]], ["8", ["على العراق", "in Iraq"]]], "c": "greenmetric-2026", "w": 1, "k": "#series-green"}, "13737": {"i": "medal", "b": ["جائزة «أثر»", "Athar Award"], "n": ["جائزة «أثر» للجامعة المستدامة 2025", "Athar Sustainable University Award 2025"], "r": ["الأولى على العراق", "First in Iraq"], "d": ["من وزارتي البيئة والتعليم العالي.", "From the Ministries of Environment and Higher Education."], "v": [["59", ["جامعة مشاركة", "universities took part"]]], "c": "athar-award-2025", "k": "#series-award"}, "13805": {"i": "shield", "b": ["الاعتماد المؤسسي", "Institutional"], "n": ["الاعتماد المؤسسي العراقي 2025", "Iraqi institutional accreditation 2025"], "r": ["جامعة معتمدة", "Accredited"], "d": ["بعد زيارة فريق المقيم الوطني في تشرين الثاني 2025.", "After the national evaluators’ visit in November 2025."], "v": [["15 / 15", ["درجة الاعتماد في التصنيف العراقي", "accreditation score, Iraqi ranking"]]], "c": "institutional-accreditation", "k": "#accreditation"}};
