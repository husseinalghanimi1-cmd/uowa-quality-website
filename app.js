{
const $ = s => document.querySelector(s), main = $('main'), dlg = $('#dlg');
const h = v => String(v ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
let lang = 'ar';
try { lang = localStorage.getItem('qa-lang') || 'ar'; } catch (e) {}
const t = (a, e) => lang === 'ar' ? a : e;
const L = p => h(p[lang === 'ar' ? 0 : 1] || p[0]);
const fmt = n => Number(n).toLocaleString('en-US');
const day = d => { const x = d instanceof Date ? d : new Date(d + 'T00:00'); return isNaN(x) ? '' : x.toLocaleDateString(lang === 'ar' ? 'ar-IQ-u-nu-latn' : 'en-GB', { year: 'numeric', month: 'long', day: 'numeric' }); };
const iso = d => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
const head = (a, e, la, le) => `<section class="band navy"><h1 tabindex="-1">${t(a, e)}</h1><p class="lead">${t(la, le)}</p></section>`;
const bars = (list, max, unit = '') => `<ul class="bars">${list.map(([n, v]) => `<li><span>${L(n)}</span><i style="width:${v / max * 100}%"></i><b><bdi>${v}${unit}</bdi></b></li>`).join('')}</ul>`;
const docLink = f => FILE + f;

/* ---------- Shared data (artifact database) ---------- */
let db = null, dbState = 'wait', demo = false;
const store = { plan: {}, register: {}, kpi: {}, content: {}, site: {} };
const ui = { tab: 'overview', q: '', cat: '', year: YEARS[0], draft: null };
const loaded = new Set();
async function connect() {
  const timer = setTimeout(() => { if (dbState === 'wait') { dbState = 'off'; draw(); } }, 12000);
  try { db = await window.claude?.use?.('db') ?? null; } catch (e) { db = null; }
  if (!db) { clearTimeout(timer); dbState = 'off'; return draw(); }
  try { const u = await window.claude.use('user'); canEdit = !!(await u?.canEdit?.()); if (canEdit) assets = await window.claude.use('assets').catch(() => null); } catch (e) {}
  if (canEdit) { shell(); draw(true); }
  const cols = canEdit ? Object.keys(store) : ['content', 'site'];
  for (const c of cols) db.collection(c).onSnapshot(s => {
    store[c] = Object.fromEntries(s.docs.map(d => [d.id, d.data()]));
    const first = !loaded.has(c), web = c === 'content' || c === 'site'; loaded.add(c); if (web) lib.memo = null;
    const ready = loaded.size === cols.length && dbState !== 'on'; if (ready) { clearTimeout(timer); dbState = 'on'; }
    if (ready || !web || !first || s.docs.length) draw(web || ready ? 'live' : '');
  }, () => { clearTimeout(timer); dbState = 'off'; draw(); });
}
const queue = {};
function save(c, id, data) {
  const key = c + '/' + id;
  return queue[key] = (queue[key] || Promise.resolve()).then(async () => {
    try { data ? await db.doc(key).set(data) : await db.doc(key).delete(); return true; }
    catch (e) { toast(t('لم يُحفظ التغيير. تأكد من صلاحية التعديل ومن الاتصال.', 'The change was not saved. Check your edit access and connection.')); return false; }
  });
}
let toastTimer;
function toast(msg, undo) {
  const el = $('#toast'); el.textContent = msg; clearTimeout(toastTimer);
  if (undo) { const b = document.createElement('button'); b.textContent = t('تراجع', 'Undo'); b.onclick = () => { el.textContent = ''; undo(); }; el.append(b); }
  toastTimer = setTimeout(() => el.textContent = '', undo ? 9000 : 5000);
}

/* ---------- Pages ---------- */
const pages = {
  home: () => {
    const s = slides(), i = ui.hs = (ui.hs || 0) % Math.max(1, s.length), ready = lib.state === 'on', F = x => FIRST[x.id];
    return `${store.site.home?.notice ? `<p class="notice">${h(store.site.home.notice)}</p>` : ''}
<section class="hero wrap" aria-roledescription="carousel" aria-label="${t('أبرز الإنجازات', 'Highlights')}">
<div class="lead3"><h1 tabindex="-1">${t('ضمان الجودة', 'Quality Assurance')}</h1><p>${lang === 'ar' && store.site.home?.lead ? h(store.site.home.lead) : L(LEAD)}</p><a class="btn dk" href="#rankings">${t('تصفّح التصنيفات', 'Browse rankings')}</a><button class="ln" data-show="stars">${t('ابدأ العرض التقديمي', 'Start the slideshow')}</button></div>
<div class="firsts"><div class="f-texts">${s.map((x, n) => { const f = F(x); return `<article class="slide ${n === i ? 'on' : ''}" ${n === i ? '' : 'inert'}><p class="f-name"><i>${ic(f ? f.i : 'medal')}</i>${f ? L(f.n) : `${topic(x)}، ${when(x.d)}`}</p><h2 class="${f ? '' : 'long'}" ${f ? '' : nameLang(x)}><span class="key"><bdi>${f ? L(f.r) : name(x)}</bdi></span></h2><p>${f ? L(f.d) : lang === 'ar' ? h(x.s) : ''}</p>${f?.v ? `<dl>${f.v.map(([a, l]) => `<div><dd><bdi>${a}</bdi></dd><dt>${L(l)}</dt></div>`).join('')}</dl>` : ''}<p class="acts"><a class="btn dk" href="${link(x)}">${t('الخبر والصور', 'Story and photos')}</a>${f?.k ? `<a class="btn ln" href="${f.k}">${t('كل النتائج', 'All results')}</a>` : ''}</p></article>`; }).join('')}</div>
<div class="f-scene"><div class="frame">${s.length ? s.map((x, n) => `<img class="f-pic ${n === i ? 'on' : ''}" ${x.id in HERO ? `src="${HERO[x.id]}"` : src(x.ph?.[0] || cover(x))} alt="" ${n > 1 ? 'loading="lazy"' : ''}>`).join('') : '<img class="f-pic on" src="assets/campus-main.jpg" alt="">'}</div>${s.map((x, n) => F(x)?.c ? `<img class="f-doc ${F(x).w ? 'wide' : ''} ${n === i ? 'on' : ''}" data-n="${n}" src="doc/${F(x).c}.webp" alt="${t('وثيقة', 'Document')}: ${L(F(x).n)}" loading="lazy">` : '').join('')}</div></div>
<div class="f-bar"><div class="f-tabs">${s.map((x, n) => `<button data-slide="${n}" aria-current="${n === i}"><b>${F(x) ? L(F(x).b) : topic(x)}</b><span><bdi>${F(x) ? L(F(x).r) : when(x.d)}</bdi></span><i></i></button>`).join('')}</div><button data-hero="pause" class="f-play">${ui.hp ? t('تشغيل', 'Play') : t('إيقاف', 'Pause')}</button></div></section>
<ul class="types wrap">${TYPES3.map(([k, n, c, tx, u]) => `<li><a href="${u}" ${u === '#achievements' && k !== 'rank' ? 'data-toreg' : ''} style="--c:${c};--t:${tx}"><b>${REG3(k)}</b><span>${L(n)}</span></a></li>`).join('')}</ul>
${iruPart()}
${stagePart()}
<section class="wrap sec"><div class="head"><h2>${t('أخبار الجودة والتصنيفات', 'Quality and ranking news')}</h2></div>${newsPart(ready)}</section>
<section class="world3"><div class="wrap"><div class="head"><h2>${t('الاعتماد البرامجي للكليات', 'Programme accreditation by college')}</h2></div><p class="hint">${t('أين وصلت كل كلية حتى كانون الأول 2026.', 'Where each college stands, December 2026.')}</p><ul class="lands">${PROG.map(([n, st, tx, id]) => `<li class="s${st}"><a href="#item-${id}"><b>${L(n)}</b><em>${L(STAGE[st])}</em><span class="steps s${st}">${STAGE.map((q, k) => `<i class="${k <= st ? 'on' : ''}"></i>`).join('')}</span><p>${L(tx)}</p></a></li>`).join('')}</ul></div></section>
<section class="wrap sec"><div class="head bar"><h2>${t('فريق العمل', 'Our team')}</h2><a class="btn ln" href="#team">${t('تعرّف على الفريق', 'Meet the team')}</a></div><ul class="folk">${people().map(castCard).join('')}</ul></section>
${yearsPart()}
<section class="wrap sec"><div class="head bar"><h2>${t('القسم بالأرقام', 'The department in figures')}</h2><button class="ask" data-find>${ic('search')}<span>${t('ابحث في الموقع', 'Search the site')}</span></button></div><dl class="facts3">${figures().map(f => `<div><dd><bdi data-count="${h(f[0])}">${h(f[0])}</bdi></dd><dt>${h(f[1])}</dt></div>`).join('')}</dl></section>
<section class="band"><div class="head bar"><h2>${t('ما الذي تبحث عنه؟', 'What do you need?')}</h2></div><div class="who">
<div><h3>${t('أنا طالب', 'I am a student')}</h3><ul><li><a href="${docLink('1759303173.pdf')}" target="_blank" rel="noopener">${t('استبانة رأي الطالب بالتدريسي', 'Student opinion survey')}</a></li><li><a href="#rankings">${t('ترتيب قسمي في التصنيف العراقي', 'My department’s national rank')}</a></li><li><a href="#accreditation">${t('اعتمادات الجامعة', 'University accreditation')}</a></li></ul></div>
<div><h3>${t('أنا تدريسي أو موظف', 'I am faculty or staff')}</h3><ul><li><a href="${docLink('1759303179.pdf')}" target="_blank" rel="noopener">${t('استمارة تقويم الهيئة التدريسية', 'Faculty appraisal form')}</a></li><li><a href="${docLink('1759303177.pdf')}" target="_blank" rel="noopener">${t('استمارة الموظف الإداري', 'Administrative staff form')}</a></li><li><a href="${docLink('1717913719.docx')}" target="_blank" rel="noopener">${t('دليل وصف البرنامج والمقرر', 'Programme and course description guide')}</a></li></ul></div>
<div><h3>${t('أنا مسؤول جودة في كلية', 'I am a college quality officer')}</h3><ul>${canEdit ? `<li><a href="#dashboard" data-go="kpi">${t('إدخال مؤشرات كليتي', 'Enter my college’s indicators')}</a></li>` : `<li><a href="#accreditation">${t('أين وصل اعتماد كليتي؟', 'Where does my college’s accreditation stand?')}</a></li>`}<li><a href="${docLink('1717777348.pdf')}" target="_blank" rel="noopener">${t('معايير الاعتماد المؤسسي الوطنية', 'National accreditation standards')}</a></li><li><a href="#laboratories">${t('استمارات تصنيف المختبرات', 'Laboratory rating forms')}</a></li></ul></div></div></section>`;
  },
  team: () => {
    const p = people(); if (!p.length) return head('فريق العمل', 'Our team', '', '');
    const need = NEEDS.find(n => n[0] === ui.need), hit = x => !need || need[2] === x.c, x = p.find(z => z.id === ui.tm) || p.find(hit) || p[0], k = p.indexOf(x), u = UNIT[x.c] || UNIT.qa, cutout = /^t:/.test(cover(x));
    return `<section class="wrap sec team3" aria-label="${t('فريق العمل', 'Our team')}"><div class="head"><h1 tabindex="-1">${t('فريق العمل', 'Our team')}</h1></div>
<div class="firsts spot" aria-live="polite"><div class="who2"><p class="f-name"><i>${ic(UICON[x.c] || 'users')}</i>${L(u[0])}</p><h2>${name(x)}</h2><p class="role">${role(x)}</p><ul class="duty2">${u[2].slice(0, 3).map(d => `<li>${L(d)}</li>`).join('')}</ul><p class="acts">${mail(x)}<button class="ln" data-person="${h(x.id)}">${t('المهام والأنشطة', 'Duties and activities')}</button></p></div>
<div class="f-scene"><div class="frame port ${cutout ? '' : 'framed'}"><b aria-hidden="true">${L(u[0])}</b>${cover(x) ? `<img ${src(cover(x))} alt="${name(x)}">` : ic('users')}</div></div></div>
<div class="f-bar"><button class="arrow2" data-tstep="-1" aria-label="${t('السابق', 'Previous')}">${ic('back')}</button><ul class="cast" data-rail="cast2">${p.map(z => `<li><button data-tm="${h(z.id)}" id="tm-${h(z.id)}" aria-pressed="${z === x}" class="${hit(z) ? '' : 'dim'}"><span>${cover(z) ? `<img ${src(cover(z))} alt="">` : ic('users')}</span><b>${name(z)}</b></button></li>`).join('')}</ul><button class="arrow2" data-tstep="1" aria-label="${t('التالي', 'Next')}">${ic('arrow')}</button></div></section>
<section class="band grey"><div class="head bar"><h2>${t('من أراجع؟', 'Who should I contact?')}</h2></div><div class="chips needs" role="group"><button data-need="" aria-pressed="${!need}">${t('كل الفريق', 'Everyone')}</button>${NEEDS.map(n => `<button data-need="${n[0]}" aria-pressed="${ui.need === n[0]}">${L(n[1])}</button>`).join('')}</div>
<div class="map2">${Object.keys(UNIT).filter(q => p.some(z => z.c === q) && (!need || need[2] === q)).map(q => `<section class="u-${q}"><h3>${L(UNIT[q][0])}</h3><p>${L(UNIT[q][1])}</p><ul>${p.filter(z => z.c === q).map(z => `<li><button data-tm="${h(z.id)}" data-up><span>${cover(z) ? `<img ${src(cover(z))} alt="">` : ic('users')}</span><b>${name(z)}</b><small>${role(z)}</small></button></li>`).join('')}</ul></section>`).join('')}</div></section>
<section class="band"><div class="head bar"><h2>${t('كيف يرتبط الفريق', 'How the team is organised')}</h2></div>${org()}</section>`;
  },

  about: () => head('عن القسم', 'About the department', 'تأسس القسم في كانون الأول 2017 مع أول عام دراسي للجامعة، ويرتبط بمساعد رئيس الجامعة للشؤون العلمية.', 'Founded in December 2017 with the university’s first academic year, it reports to the Vice President for Scientific Affairs.') + `
<section class="band two"><div><h2>${t('الرؤية', 'Vision')}</h2><p style="margin-top:12px">${L(VISION)}</p></div><div><h2>${t('الرسالة', 'Mission')}</h2><p style="margin-top:12px">${L(MISSION)}</p></div></section>
<section class="band ${canEdit ? 'two' : 'one1'}"><div><div class="head"><h2>${t('الأهداف', 'Objectives')}</h2></div><ul class="goals">${GOALS.map(g => `<li>${L(g)}</li>`).join('')}</ul></div>${canEdit ? `<div><div class="head"><h2>${t('سياسة الجودة', 'Quality policy')}</h2><span><span class="tag">${t('مسودة تنتظر المصادقة', 'Draft awaiting approval')}</span></span></div><ul class="goals">${POLICY.map(g => `<li>${L(g)}</li>`).join('')}</ul></div>` : ''}</section>
<section class="band"><div class="head"><h2>${t('الهيكلية', 'Structure')}</h2></div>${org()}</section>`,

  divisions: () => head('الشعب والمهام', 'Divisions and tasks', 'أربع شعب تغطي ضمان الجودة وتقييم الأداء واعتماد المختبرات والتدريب.', 'Four divisions cover quality assurance, performance appraisal, laboratory accreditation and training.') + `<section class="band">${DIVISIONS.map(d => `<article class="div"><div><h2>${L(d.n)}</h2><p>${L(d.s)}</p>${d.u.length ? `<ul class="units">${d.u.map(u => `<li>${L(u)}</li>`).join('')}</ul>` : ''}</div><ul class="goals">${d.t.map(x => `<li>${L(x)}</li>`).join('')}</ul></article>`).join('')}<p><a href="${SITE}tasks" target="_blank" rel="noopener">${t('النص الكامل للمهام', 'Full text of the tasks (Arabic)')}</a></p></section>`,

  accreditation: () => head('الاعتمادات والعضويات', 'Accreditation and memberships', 'اعتماد مؤسسي وطني ودولي، وكلية القانون معتمدة برامجياً، وسبع كليات أخرى في الطريق.', 'National and international institutional accreditation, an accredited College of Law, and seven more colleges on the way.') + `
<section class="band"><div class="head"><h2>${t('أين وصل الاعتماد البرامجي؟', 'Where programme accreditation stands')}</h2><p>${t('بحسب الأخبار المنشورة حتى كانون الأول 2026.', 'From published news up to December 2026.')}</p></div><ul class="track">${PROG.map(([n, st, tx, id]) => `<li><b>${L(n)}</b><ol aria-label="${L(STAGE[st])}">${STAGE.map((s, i) => `<li class="${i <= st ? 'on' : ''}">${L(s)}</li>`).join('')}</ol><span>${L(tx)} <a href="#item-${id}">${t('الخبر', 'News')}</a></span></li>`).join('')}</ul></section>
<section class="band sand two"><div><h2>${t('الاعتماد المؤسسي الوطني', 'National institutional accreditation')}</h2><p style="margin-top:10px">${t('زار فريق المقيم الوطني الجامعة في تشرين الثاني 2025، وأعلنت الجامعة حصولها على الاعتماد المؤسسي العراقي ضمن إنجازات 2025.', 'The national evaluators visited in November 2025, and the university announced Iraqi institutional accreditation among its 2025 achievements.')}</p><p>${ref('13805', 'الزيارة', 'The visit')} &nbsp; ${ref('14515', 'الإعلان', 'The announcement')} &nbsp; <a href="${docLink('1717777348.pdf')}" target="_blank" rel="noopener">${t('المعايير', 'Standards')}</a></p></div><div><h2>ASIC</h2><p style="margin-top:10px">${t('اعتماد مؤسسي بريطاني بدرجة «مؤسسة متميزة» (Premier)، ويجري الإعداد للاعتماد البرامجي في كليتي الهندسة والقانون.', 'British institutional accreditation at Premier level, with programme accreditation in preparation for Engineering and Law.')}</p><p><a href="${docLink('1717920611.pdf')}" target="_blank" rel="noopener">${t('تقرير الزيارة', 'Inspection report')}</a> &nbsp; <a href="${docLink('1717920767.pdf')}" target="_blank" rel="noopener">${t('الشهادة، سارية حتى كانون الأول 2027', 'Certificate, valid until December 2027')}</a> &nbsp; <a href="https://www.asic.org.uk/directory/international-directory/university-of-warith-al-anbiyaa" target="_blank" rel="noopener">${t('دليل ASIC', 'ASIC directory')}</a> &nbsp; ${ref('17991', 'آخر اجتماع', 'Latest meeting')}</p></div></section>
<section class="band"><div class="head"><h2>${t('شهادات ISO', 'ISO certificates')}</h2><p>${t('صدرت الشهادات الخمس في تموز وآب 2026.', 'All five were issued in July and August 2026.')} ${ref('17387', 'الخبر', 'News')}</p></div><ul class="seal">${ISO.map(([c, n, f, b, x]) => `<li><a class="cert" href="${f}" target="_blank" rel="noopener"><img src="${f}" alt="${t('شهادة', 'Certificate')} ISO ${c}" loading="lazy"></a><b><bdi>${c}</bdi></b>${L(n)}<br><small>${t('سارية حتى', 'Valid until')} ${day(x)}</small></li>`).join('')}</ul></section>
<section class="band sand"><div class="head"><h2>${t('أحدث أنشطة الاعتماد', 'Latest accreditation activities')}</h2></div>${lib.state !== 'on' ? waiting() : `<ul class="cards">${shown('act').filter(x => x.c === 'accr').slice(0, 3).map(card).join('')}</ul>`}</section>
<section class="band"><div class="head"><h2>${t('العضويات', 'Memberships')}</h2></div><ul class="goals">${MEMBERS.map(([n, d]) => `<li><b>${L(n)}</b><br>${L(d)}</li>`).join('')}</ul><p style="margin-top:20px"><a href="#dashboard">${t('صلاحية الشهادات وتواريخ انتهائها', 'Certificate validity and expiry dates')}</a></p></section>`,

  rankings: () => { const n = rankNews(), ys = [...new Set(n.map(x => x.d.slice(0, 4)))], y = ys.includes(ui.sy) ? ui.sy : '', l = n.filter(x => !y || x.d.startsWith(y)), m = ui.rn || 12;
    return `<section class="band"><h1 tabindex="-1">${t('التصنيفات', 'Rankings')}</h1><p class="lead">${t('اختر تصنيفاً لترى نتائجه وأخباره في كل السنوات.', 'Choose a ranking to see its results and stories across the years.')}</p><ul class="pgrid">${seriesList().map(poster).join('')}</ul></section>
<section class="band"><div class="head bar"><h2>${t('مركز الجامعة سنة بسنة', 'The university’s place, year by year')}</h2></div>${basisChips(Object.keys(BASIS))}${matrix()}</section>
<section class="band"><div class="rh"><h2>${t('كل أخبار التصنيفات', 'All ranking stories')} <bdi>${l.length}</bdi></h2><div class="chips scroll" role="group" aria-label="${t('السنة', 'Year')}"><button data-sy="" aria-pressed="${!y}">${t('كل السنوات', 'All years')}</button>${ys.map(z => `<button data-sy="${z}" aria-pressed="${y === z}"><bdi>${z}</bdi></button>`).join('')}</div></div>${lib.state !== 'on' ? waiting() : `<ul class="stories">${l.slice(0, m).map(wide).join('')}</ul>${l.length > m ? `<p class="more"><button class="ln" data-rmore>${t('اعرض المزيد', 'Show more')} <bdi>(${l.length - m})</bdi></button></p>` : ''}`}</section>
<section class="band"><div class="head"><h2>${t('مراتب الأقسام', 'Department places')}</h2></div>${deptGrid()}</section>`; },

  laboratories: () => head('المختبرات', 'Laboratories', '45 مختبراً و920 جهازاً تُدقق داخلياً وتُصنف بالاستمارات الوزارية.', '45 laboratories and 920 devices, audited internally and rated on Ministry forms.') + `
<section class="band two"><div><div class="head"><h2>${t('المختبرات بحسب النوع', 'Laboratories by type')}</h2></div>${bars(LABS, 29)}<small>${t('المصدر: جرد المختبرات في موقع القسم.', 'Source: laboratory inventory on the department site.')}</small></div>
<div><div class="head"><h2>${t('خطوات اعتماد مختبر', 'Steps to accredit a laboratory')}</h2></div><ul class="goals"><li>${t('تملأ الكلية استمارة التصنيف المناسبة للمختبر.', 'The college completes the rating form that fits the laboratory.')}</li><li>${t('يُعد تقرير التقييم الذاتي وتُجمع الأدلة.', 'A self-assessment report is prepared and evidence gathered.')}</li><li>${t('تجري الشعبة تدقيقاً داخلياً وفق ISO 19011.', 'The division carries out an internal audit under ISO 19011.')}</li><li>${t('تُنفذ خطة التحسين، ثم يُنسق مع الوزارة.', 'The improvement plan is carried out, then coordinated with the Ministry.')}</li></ul></div></section>
<section class="band sand two"><div><div class="head"><h2>${t('المعايير والاستمارات', 'Standards and forms')}</h2></div>${docList('lab')}</div><div><div class="head"><h2>${t('السلامة وإدارة المخاطر', 'Safety and risk management')}</h2></div>${docList('safety')}</div></section>`,

  documents: () => head('الوثائق والاستمارات', 'Documents and forms', 'ابحث بالعنوان أو السنة، ثم افتح الملف مباشرة من موقع القسم.', 'Search by title or year, then open the file from the department site.') + `
<section class="band"><div class="filters"><label for="q">${t('بحث', 'Search')}<input id="q" type="search" value="${h(ui.q)}" placeholder="${t('مثال: استبانة 2024', 'e.g. survey 2024')}"></label><label for="cat">${t('التصنيف', 'Category')}<select id="cat"><option value="">${t('الكل', 'All')}</option>${Object.entries(CATS).map(([k, n]) => `<option value="${k}" ${ui.cat === k ? 'selected' : ''}>${L(n)}</option>`).join('')}</select></label></div><div id="docs">${docTable()}</div></section>`,

  contact: () => head('اتصل بنا', 'Contact', 'القسم في الحرم الجامعي على طريق بغداد – كربلاء، مقابل عمود 119.', 'On campus, Baghdad–Karbala road, opposite pillar 119.') + `
<section class="band two"><ul class="rows"><li><span class="k">${t('بريد القسم', 'Department email')}</span><a href="mailto:qa@uowa.edu.iq"><bdi>qa@uowa.edu.iq</bdi></a></li><li><span class="k">${t('رقم الجامعة المختصر', 'University short number')}</span><b><bdi>5751</bdi></b></li><li><span class="k">${t('هاتف الجامعة', 'University phone')}</span><b><bdi>07734896226</bdi></b></li><li><span class="k">${t('الموقع الحالي', 'Current site')}</span><a href="https://qa.uowa.edu.iq/" target="_blank" rel="noopener"><bdi>qa.uowa.edu.iq</bdi></a></li></ul>
<div><h2>${t('أسئلة شائعة', 'Common questions')}</h2><div style="margin-top:12px">
<details open><summary>${t('أين أجد استمارات التقويم لهذا العام؟', 'Where are the current appraisal forms?')}</summary><p>${t('في صفحة الوثائق ضمن «استمارات التقييم». أحدث المنشور منها للعام 2024–2025.', 'On the Documents page under “Appraisal forms”. The latest published set is for 2024–2025.')}</p></details>
<details><summary>${t('كيف تقدم كليتي ملفاً للاعتماد البرامجي؟', 'How does my college apply for programme accreditation?')}</summary><p>${t('ابدأ بدليل وصف البرنامج والمقرر، ثم نسّق مع وحدة الاعتماد الأكاديمي في شعبة ضمان الجودة.', 'Start with the programme and course description guide, then coordinate with the Academic Accreditation Unit.')}</p></details>
<details><summary>${t('من يدخل مؤشرات الكليات؟', 'Who enters the college indicators?')}</summary><p>${t('مسؤول شعبة الجودة في كل كلية، بعد منحه صلاحية المساهمة في هذه الصفحة.', 'The quality officer in each college, once given contributor access to this page.')}</p></details></div></div></section>`,

  dashboard: () => dashboard()
};
function docList(c) { return `<ul class="rows">${shown('doc').filter(d => d.c === c).map(d => `<li style="grid-template-columns:minmax(0,1fr)"><a href="${link(d)}" target="_blank" rel="noopener">${name(d)}</a></li>`).join('')}</ul>`; }
const norm = s => s.toLowerCase().replace(/[أإآ]/g, 'ا').replace(/ة/g, 'ه').replace(/ى/g, 'ي').replace(/[\u064b-\u0652]/g, '');
function docTable() {
  const words = norm(ui.q).split(/\s+/).filter(Boolean);
  const list = shown('doc').filter(d => (!ui.cat || d.c === ui.cat) && words.every(w => norm([d.t, d.e, d.y, (CATS[d.c] || []).join(' '), d.file].join(' ')).includes(w)));
  if (!list.length) return `<p class="empty">${t('لا توجد وثيقة بهذه الكلمات. جرّب كلمة أقصر أو تصنيفاً آخر.', 'No document matches. Try a shorter word or another category.')}</p>`;
  const H = [t('العنوان', 'Title'), t('التصنيف', 'Category'), t('العام', 'Year'), t('تاريخ الرفع', 'Uploaded'), t('النوع', 'Type')];
  return `<p role="status">${t(`${list.length} من ${shown('doc').length} وثيقة`, `${list.length} of ${shown('doc').length} documents`)}</p><table class="stack"><thead><tr>${H.map(x => `<th>${x}</th>`).join('')}</tr></thead><tbody>${list.map(d => `<tr><td data-l="${H[0]}"><a href="${link(d)}" target="_blank" rel="noopener"><b>${name(d)}</b></a>${d.bad ? `<span class="flag">${t('العنوان يحتاج توضيحاً', 'Title needs clarifying')}</span>` : ''}</td><td data-l="${H[1]}">${topic(d)}</td><td data-l="${H[2]}" class="n">${d.y ? `<bdi>${h(d.y)}</bdi>` : ''}</td><td data-l="${H[3]}" class="n">${when(d.d)}</td><td data-l="${H[4]}"><bdi>${h((d.file || '').split('.').pop().toUpperCase().slice(0, 5))}</bdi></td></tr>`).join('')}</tbody></table><small>${t('تاريخ الرفع مستنتج من معرّف الملف في موقع القسم.', 'Upload date is derived from the file identifier on the department site.')}</small>`;
}

/* ---------- Dashboard ---------- */
const PHASES = { 1: ['خلال أسبوعين', 'Within two weeks'], 2: ['خلال ثلاثة أشهر', 'Within three months'], 3: ['خلال ستة إلى اثني عشر شهراً', 'Within six to twelve months'] };
const STATUS = { todo: ['لم يبدأ', 'Not started'], doing: ['قيد التنفيذ', 'In progress'], done: ['مكتمل', 'Done'] };
const title = x => h(lang === 'en' && x.en || x.ar || x.en);
const tasks = () => Object.entries(store.plan).map(([id, x]) => ({ id, ...x })).sort((a, b) => a.phase - b.phase || (a.order ?? 99) - (b.order ?? 99));
const regs = () => Object.entries(store.register).map(([id, x]) => ({ id, ...x })).sort((a, b) => (a.expiry || '9') < (b.expiry || '9') ? -1 : 1);
const kid = (c, k) => ui.year.replace('–', '-') + '_' + c + '_' + k;
/* أرقام العرض التجريبي: دالة ثابتة، لا تُحفظ */
const demoVal = (c, k) => c === 'target' ? 80 : 48 + (([...c + k].reduce((s, x) => s * 31 + x.charCodeAt(0), 7) >>> 0) % 50);
const kval = (c, k) => demo ? demoVal(c, k) : store.kpi[kid(c, k)]?.v;
const left = d => Math.round((new Date(d + 'T00:00') - new Date(iso(new Date()) + 'T00:00')) / 864e5);
function expiry(x) {
  if (!x.expiry) return ['', t('غير مسجل', 'Not recorded')];
  const n = left(x.expiry);
  return n < 0 ? ['bad', t('منتهٍ', 'Expired')] : n <= 180 ? ['soon', t(`باقٍ ${n} يوماً`, `${n} days left`)] : ['ok', t('سارٍ', 'Valid')];
}
const TABS = { overview: ['نظرة عامة', 'Overview'], plan: ['خطة التطوير', 'Development plan'], register: ['سجل الاعتمادات', 'Accreditation register'], kpi: ['مؤشرات الكليات', 'College indicators'] };
function dashboard() {
  if (!canEdit) ui.tab = 'overview';
  const body = ui.tab !== 'overview' && dbState === 'wait' ? `<p class="empty">${t('جارٍ تحميل بيانات اللوحة…', 'Loading dashboard data…')}</p>` : { overview, plan, register, kpi }[ui.tab]();
  return `<section class="band navy" style="padding-block:28px"><h1 tabindex="-1">${t('لوحة المؤشرات', 'Dashboard')}</h1><p class="lead" style="margin-top:6px">${t('نتائج الجامعة وأنشطة الجودة وصلاحية الشهادات في صفحة واحدة.', 'University results, quality activities and certificate validity on one page.')}</p></section>
<section class="band" style="padding-top:12px">${canEdit ? `<div class="tabs scroll" role="tablist">${Object.entries(TABS).filter(([k]) => canEdit || k === 'overview').map(([k, n]) => `<button role="tab" id="tab-${k}" data-tab="${k}" aria-selected="${ui.tab === k}">${L(n)}</button>`).join('')}</div>` : ''}${ui.tab !== 'overview' && dbState === 'off' ? `<p class="demo">${t('تعذر الاتصال بقاعدة بيانات اللوحة. سجّل الدخول ثم أعد فتح الصفحة لترى البيانات المحفوظة وتعدّلها.', 'The dashboard database could not be reached. Sign in and reopen the page to see and edit saved data.')}</p>` : ''}${body}</section>`;
}
function filled() { let n = 0; for (const [c] of COLLEGES) for (const [k] of KPIS) if (kval(c, k) != null) n++; return n; }
const VALID = [['ASIC، مؤسسة متميزة', 'ASIC, Premier Institution', 'ASIC', '2027-12-05'], ...ISO.map(([c, n, f, b, x]) => ['ISO ' + c + '، ' + n[0], 'ISO ' + c + ', ' + n[1], b, x])];
function overview() {
  const ac = shown('act'), yrs = ['2026', '2025', '2024', '2023', '2022'], top = k => Math.max(1, ...k.map(x => x[1])), photos = ac.reduce((s, x) => s + x.ph.length, 0);
  const box = (n, a, s, u) => `<div><b><bdi>${n}</bdi></b><span>${a}</span><small><a href="${u}">${s}</a></small></div>`;
  return `<div class="kp">${box(achs().length, t('نتيجة في التصنيفات والجوائز', 'ranking and award results'), t('سجل الإنجازات', 'Achievements'), '#achievements')}${box(ac.length, t('نشاطاً موثقاً', 'documented activities'), t('كل الأنشطة', 'All activities'), '#activities')}${box(photos, t('صورة من الأنشطة', 'activity photos'), t('الألبومات', 'Albums'), '#media')}${box(shown('doc').length, t('وثيقة واستمارة', 'documents and forms'), t('الوثائق', 'Documents'), '#documents')}</div>
<div class="two"><div><div class="head"><h2>${t('أنشطة 2026 بحسب النوع', '2026 activities by type')}</h2></div>${(l => bars(l, top(l)))(Object.entries(TOPIC).map(([k, n]) => [n, ac.filter(d => d.c === k && d.d.startsWith('2026')).length]).filter(x => x[1]).sort((a, b) => b[1] - a[1]))}</div>
<div><div class="head"><h2>${t('الأنشطة الموثقة كل سنة', 'Documented activities by year')}</h2></div>${(l => bars(l, top(l)))(yrs.map(y => [[y, y], ac.filter(d => d.d.startsWith(y)).length]))}</div></div>
<div class="head" style="margin-top:48px"><h2>${t('صلاحية الشهادات', 'Certificate validity')}</h2></div><table class="stack"><thead><tr><th>${t('الشهادة', 'Certificate')}</th><th>${t('الجهة المانحة', 'Awarding body')}</th><th>${t('سارية حتى', 'Valid until')}</th><th>${t('الحالة', 'Status')}</th></tr></thead><tbody>${VALID.map(([a, e, b, x]) => { const [c, s] = expiry({ expiry: x }); return `<tr><td data-l="${t('الشهادة', 'Certificate')}"><b>${t(a, e)}</b></td><td data-l="${t('الجهة', 'Body')}"><bdi>${b}</bdi></td><td data-l="${t('سارية حتى', 'Valid until')}">${day(x)}</td><td data-l="${t('الحالة', 'Status')}"><span class="pill ${c}">${s}</span></td></tr>`; }).join('')}</tbody></table>
<div class="head" style="margin-top:48px"><h2>${t('الجامعة بالأرقام', 'The university in numbers')}</h2></div><div class="figs">${FACTS.map(([n, l]) => `<div><b style="font-size:clamp(28px,4vw,44px)">${fmt(n)}</b><span>${L(l)}</span></div>`).join('')}</div><p><small>${t('المصدر: صفحة حقائق وأرقام في موقع الجامعة، 24 كانون الأول 2026.', 'Source: Facts and figures page of the university site, 24 December 2026.')} <a href="https://uowa.edu.iq/arabic/statistics" target="_blank" rel="noopener">${t('افتح الصفحة', 'Open page')}</a></small></p>`;
}
const off = () => dbState !== 'on' ? 'disabled' : '';
function plan() {
  const p = tasks();
  return `<div class="tools"><button class="gold" data-edit="plan" ${off()}>${t('أضف مهمة', 'Add task')}</button><button data-copy="plan">${t('انسخ كجدول', 'Copy as table')}</button></div>${p.length ? '' : `<p class="empty">${t('لا توجد مهام بعد. أضف أول مهمة لتبدأ المتابعة.', 'No tasks yet. Add the first one to start tracking.')}</p>`}${Object.entries(PHASES).map(([ph, n]) => {
    const l = p.filter(x => +x.phase === +ph); if (!l.length) return '';
    return `<div class="phase"><h2>${L(n)}</h2><b><bdi>${l.filter(x => x.status === 'done').length}/${l.length}</bdi></b></div><ul class="plan">${l.map(x => `<li class="${h(x.status)}"><div><b>${title(x)}</b><small>${x.owner ? h(x.owner) : t('لم يُحدد المسؤول', 'No owner yet')}</small></div><span class="${x.status !== 'done' && x.due && left(x.due) < 0 ? 'late' : ''}">${x.due ? day(x.due) : t('بلا موعد', 'No date')}</span><select id="st-${h(x.id)}" data-status="${h(x.id)}" class="st-${h(x.status)}" aria-label="${t('حالة', 'Status of')} ${title(x)}" ${off()}>${Object.entries(STATUS).map(([k, s]) => `<option value="${k}" ${x.status === k ? 'selected' : ''}>${L(s)}</option>`).join('')}</select><button class="icon" data-edit="plan" data-id="${h(x.id)}" ${off()}>${t('تعديل', 'Edit')}</button></li>`).join('')}</ul>`;
  }).join('')}`;
}
function register() {
  const r = regs(), H = [t('الاعتماد أو الشهادة', 'Accreditation or certificate'), t('الجهة المانحة', 'Awarding body'), t('ينتهي في', 'Expires'), t('الحالة', 'Status'), ''];
  return `<div class="tools"><button class="gold" data-edit="register" ${off()}>${t('أضف اعتماداً', 'Add accreditation')}</button><button data-copy="register">${t('انسخ كجدول', 'Copy as table')}</button></div>${r.length ? `<table class="stack"><thead><tr>${H.map(x => `<th>${x}</th>`).join('')}</tr></thead><tbody>${r.map(x => { const [c, s] = expiry(x); return `<tr><td data-l="${H[0]}"><b>${title(x)}</b></td><td data-l="${H[1]}">${h(x.body)}</td><td data-l="${H[2]}">${x.expiry ? day(x.expiry) : ''}</td><td data-l="${H[3]}"><span class="pill ${c}">${s}</span></td><td data-l=""><button class="icon" data-edit="register" data-id="${h(x.id)}" ${off()}>${t('تعديل', 'Edit')}</button></td></tr>`; }).join('')}</tbody></table><p style="margin-top:12px"><small>${t('يتغير لون الحالة قبل 180 يوماً من الانتهاء.', 'Status changes colour 180 days before expiry.')}</small></p>` : `<p class="empty">${t('السجل فارغ. أضف أول شهادة أو برنامج معتمد.', 'The register is empty. Add the first certificate or accredited programme.')}</p>`}`;
}
function kpi() {
  const cell = (c, k, nm) => { const v = kval(c, k), g = kval('target', k); const cls = v == null ? '' : 'v ' + (c === 'target' || g == null ? '' : v >= g ? 'hit' : v >= g - 15 ? 'near' : 'low'); return `<td><button class="${cls}" id="k-${c}-${k}" data-kpi="${c},${k}" aria-label="${nm}: ${v ?? t('أدخل القيمة', 'enter value')}" ${demo ? 'disabled' : off()}>${v == null ? '＋' : `<bdi>${v}%</bdi>`}</button></td>`; };
  return `<div class="tools"><label for="year">${t('العام الدراسي', 'Academic year')}<select id="year">${YEARS.map(y => `<option ${y === ui.year ? 'selected' : ''}>${y}</option>`).join('')}</select></label><button data-demo>${demo ? t('أوقف العرض التجريبي', 'Turn demo off') : t('شاهد مثالاً تجريبياً', 'Show a demo')}</button><button data-copy="kpi">${t('انسخ كجدول', 'Copy as table')}</button></div>${demo ? `<p class="demo">${t('أرقام تجريبية لتوضيح شكل اللوحة فقط، وليست بيانات حقيقية ولا تُحفظ.', 'Demo numbers that only show how the board looks. They are not real data and are not saved.')}</p>` : ''}
<div class="scroll"><table class="mx"><thead><tr><th class="name">${t('الكلية', 'College')}</th>${KPIS.map(k => `<th>${L(k[1])}</th>`).join('')}</tr></thead><tbody><tr class="tg"><th class="name">${t('الهدف', 'Target')}</th>${KPIS.map(k => cell('target', k[0], t('الهدف', 'Target') + ' ' + L(k[1]))).join('')}</tr>${COLLEGES.map(([c, n]) => `<tr><th class="name">${L(n)}</th>${KPIS.map(k => cell(c, k[0], L(n) + ' ' + L(k[1]))).join('')}</tr>`).join('')}</tbody></table></div>
<p style="margin-top:12px"><small>${t('اضغط أي خلية لإدخال القيمة. أخضر: بلغ الهدف. أصفر: دونه بأقل من 15 نقطة أو بها. أحمر: دونه بأكثر.', 'Select a cell to enter a value. Green: target met. Yellow: within 15 points below. Red: further below.')}</small></p>
<div class="head" style="margin-top:32px"><h2>${t('كيف يُحسب كل مؤشر', 'How each indicator is calculated')}</h2><span><span class="tag">${t('تعريفات مقترحة', 'Proposed definitions')}</span></span></div><ul class="rows">${KPIS.map(k => `<li><b>${L(k[1])}</b><span>${L(k[2])}</span></li>`).join('')}</ul>`;
}

/* ---------- Forms ---------- */
const field = (id, l, v, type = 'text', x = '') => `<label for="${id}">${l}<input id="${id}" name="${id}" type="${type}" value="${h(v)}" ${x}></label>`;
function openForm(kind, id, draft) {
  const x = kind === 'kpi' ? {} : store[kind][id] || {}, g = (n, d) => draft?.[n] ?? d ?? '';
  let ttl, inner;
  if (kind === 'plan') {
    ttl = id ? t('تعديل المهمة', 'Edit task') : t('مهمة جديدة', 'New task');
    inner = field('f-ar', t('المهمة', 'Task'), g('f-ar', x.ar), 'text', 'required maxlength="200"') + field('f-en', t('المهمة بالإنكليزية (اختياري)', 'Task in English (optional)'), g('f-en', x.en), 'text', 'maxlength="200" dir="ltr"') + `<label for="f-phase">${t('المرحلة', 'Phase')}<select id="f-phase" name="f-phase">${Object.entries(PHASES).map(([k, n]) => `<option value="${k}" ${+g('f-phase', x.phase ?? 1) === +k ? 'selected' : ''}>${L(n)}</option>`).join('')}</select></label>` + field('f-owner', t('المسؤول', 'Owner'), g('f-owner', x.owner), 'text', 'maxlength="80"') + field('f-due', t('الموعد', 'Due date'), g('f-due', x.due), 'date');
  } else if (kind === 'register') {
    ttl = id ? t('تعديل الاعتماد', 'Edit accreditation') : t('اعتماد جديد', 'New accreditation');
    inner = field('f-ar', t('اسم الاعتماد أو البرنامج', 'Accreditation or programme'), g('f-ar', x.ar), 'text', 'required maxlength="160"') + field('f-en', t('الاسم بالإنكليزية (اختياري)', 'Name in English (optional)'), g('f-en', x.en), 'text', 'maxlength="160" dir="ltr"') + field('f-body', t('الجهة المانحة', 'Awarding body'), g('f-body', x.body), 'text', 'maxlength="100"') + field('f-expiry', t('تاريخ الانتهاء', 'Expiry date'), g('f-expiry', x.expiry), 'date');
  } else {
    const [c, k] = id.split(','), kk = KPIS.find(z => z[0] === k), cn = c === 'target' ? t('الهدف', 'Target') : L(COLLEGES.find(z => z[0] === c)[1]);
    ttl = cn + '، ' + L(kk[1]); if (lang === 'en') ttl = cn + ', ' + L(kk[1]);
    inner = `<p>${L(kk[2])}. <bdi>${ui.year}</bdi></p>` + field('f-v', t('القيمة من 0 إلى 100', 'Value from 0 to 100'), g('f-v', store.kpi[kid(c, k)]?.v), 'number', 'min="0" max="100" step="0.1" inputmode="decimal" required');
  }
  const exists = kind === 'kpi' ? store.kpi[kid(...id.split(','))] : id;
  dlg.className = '';
  dlg.innerHTML = `<h2 id="dlg-title">${ttl}</h2><form id="f">${inner}<div class="acts"><button class="gold">${t('احفظ', 'Save')}</button><button type="button" data-close>${t('إلغاء', 'Cancel')}</button>${exists ? `<button type="button" data-del style="margin-inline-start:auto;color:var(--bad)">${t('احذف', 'Delete')}</button>` : ''}</div></form>`;
  ui.draft = { kind, id, v: draft || {} };
  dlg.returnFocus = document.activeElement?.id;
  if (!dlg.open) dlg.showModal();
  const col = kind, key = () => kind === 'kpi' ? kid(...id.split(',')) : id;
  $('#f').oninput = e => ui.draft && (ui.draft.v[e.target.id] = e.target.value);
  $('#f').onsubmit = async e => {
    e.preventDefault(); const v = n => $('#' + n)?.value.trim() ?? ''; const at = new Date().toISOString(); let data;
    if (kind === 'plan') data = { status: 'todo', order: 99, ...x, ar: v('f-ar'), en: v('f-en'), phase: +v('f-phase'), owner: v('f-owner'), due: v('f-due'), at };
    else if (kind === 'register') data = { ...x, ar: v('f-ar'), en: v('f-en'), body: v('f-body'), expiry: v('f-expiry'), at };
    else { const [c, k] = id.split(','); data = { y: ui.year, c, k, v: +v('f-v'), at }; }
    if (await save(col, key() || 'x' + Date.now().toString(36), data)) { dlg.close(); toast(t('حُفظ التغيير', 'Saved')); }
  };
  dlg.querySelector('[data-close]').onclick = () => dlg.close();
  const del = dlg.querySelector('[data-del]');
  if (del) del.onclick = async () => { const k = key(), old = store[col][k]; if (await save(col, k, null)) { dlg.close(); toast(t('حُذف العنصر', 'Deleted'), () => save(col, k, { ...old })); } };
}
dlg.addEventListener('close', () => { ui.draft = null; const f = dlg.returnFocus; if (f) document.getElementById(f)?.focus(); });

function copy(kind) {
  let rows;
  const un = s => { const d = document.createElement('textarea'); d.innerHTML = s; return d.value; };
  if (kind === 'plan') rows = [[t('المهمة', 'Task'), t('المرحلة', 'Phase'), t('المسؤول', 'Owner'), t('الموعد', 'Due'), t('الحالة', 'Status')], ...tasks().map(x => [un(title(x)), un(L(PHASES[x.phase])), x.owner, x.due, un(L(STATUS[x.status]))])];
  else if (kind === 'register') rows = [[t('الاعتماد', 'Accreditation'), t('الجهة', 'Body'), t('الانتهاء', 'Expiry'), t('الحالة', 'Status')], ...regs().map(x => [un(title(x)), x.body, x.expiry, expiry(x)[1]])];
  else rows = [[(demo ? t('تجريبي ', 'DEMO ') : '') + ui.year, ...KPIS.map(k => un(L(k[1])))], [t('الهدف', 'Target'), ...KPIS.map(k => kval('target', k[0]) ?? '')], ...COLLEGES.map(([c, n]) => [un(L(n)), ...KPIS.map(k => kval(c, k[0]) ?? '')])];
  navigator.clipboard.writeText(rows.map(r => r.map(v => String(v ?? '').replace(/[\t\n]/g, ' ')).join('\t')).join('\n')).then(() => toast(t('نُسخ الجدول. الصقه في Excel.', 'Table copied. Paste it into Excel.')), () => toast(t('منع المتصفح النسخ.', 'The browser blocked copying.')));
}

/* ---------- Content library: published archive + edits from the control panel ---------- */
const TYPE = { act: ['نشاط', 'Activity'], video: ['فيديو', 'Video'], doc: ['وثيقة', 'Document'], person: ['عضو فريق', 'Team member'], ach: ['إنجاز', 'Achievement'] };
const UNITN = () => Object.fromEntries(Object.entries(UNIT).map(([k, v]) => [k, v[0]]));
const topicsOf = k => k === 'doc' ? CATS : k === 'person' ? UNITN() : k === 'ach' ? SNAMES : TOPIC;
const TOPIC = { accr: ['الاعتماد', 'Accreditation'], rank: ['التصنيفات', 'Rankings'], work: ['ورش وندوات', 'Workshops'], lab: ['المختبرات', 'Laboratories'], iso: ['ISO والتدقيق', 'ISO and audit'], perf: ['تقييم الأداء', 'Performance'], meet: ['اجتماعات القسم', 'Department meetings'], award: ['تكريم وعضويات', 'Awards and memberships'] };
const lib = { base: [], body: null, state: 'wait', memo: null };
const LIVE = ['home', 'team', 'activities', 'media', 'item', 'documents', 'accreditation', 'laboratories', 'manage', 'dashboard', 'rankings', 'achievements', 'series'];
const docBase = DOCS.map(([f, c, n, y, bad]) => ({ id: 'd-' + f.split('.')[0], k: 'doc', c, t: n[0], e: n[1], y, file: f, bad: !!bad, d: iso(new Date(parseInt(f) * 1000)), ph: [], u: FILE + f }));
async function loadLib() {
  try { const r = await fetch('content.json'); if (!r.ok) throw 0; lib.base = await r.json(); lib.state = 'on'; } catch (e) { lib.state = 'off'; }
  lib.memo = null; draw(true);
  fetch('bodies.json').then(r => r.json()).then(b => { lib.body = b; if (route() === 'item') draw(true); }).catch(() => lib.body = {});
}
function all() {
  if (lib.memo) return lib.memo;
  const base = [...lib.base, ...docBase, ...PEOPLE, ...ACH], ids = new Set(base.map(x => x.id)), over = store.content;
  const list = base.map(x => over[x.id] ? { ...x, ...over[x.id], id: x.id, edited: true, bad: x.bad && !(over[x.id].t && over[x.id].t !== x.t) } : x);
  for (const [id, x] of Object.entries(over)) if (!ids.has(id) && (x.t || x.k === 'ach')) list.push({ ph: [], s: '', ...x, id, added: true });
  return lib.memo = list.sort((a, b) => (b.d || '') < (a.d || '') ? -1 : 1);
}
const shown = k => all().filter(x => !x.hidden && (!k || x.k === k));
const safe = u => /^https:\/\//.test(u || '') ? h(u) : '';
/* Photos of one activity are stacked in p/<id>.webp; thumbnails sit 16 to a sheet in p/t<n>.webp. Both are cut in the browser. */
const cut = {}, sheets = {}, BLANK = 'data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==';
function sheet(file, cells) {
  return sheets[file] ||= new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = 'p/' + encodeURIComponent(file) + '.webp'; }).then(i => Promise.all(cells.map(([key, x, y, w, hh]) => new Promise(ok => {
    const c = document.createElement('canvas'); c.width = w; c.height = hh; c.getContext('2d').drawImage(i, x, y, w, hh, 0, 0, w, hh); c.toBlob(b => { if (b) cut[key] = URL.createObjectURL(b); ok(); }, 'image/jpeg', .86);
  })))).catch(() => { delete sheets[file]; });
}
async function slice(key) {
  if (cut[key]) return cut[key];
  const [id, k] = key.split('-'), x = lib.base.find(z => z.id === id); if (!x) return '';
  if (k === 't') await sheet('t' + x.a[0], lib.base.filter(z => z.a?.[0] === x.a[0]).map(z => [z.id + '-t', z.a[1] % 4 * 450, Math.floor(z.a[1] / 4) * 300, 450, 300]));
  else { let y = 0; await sheet(id, x.z.map(([w, hh], n) => { const r = [id + '-' + n, 0, y, w, hh]; y += hh; return r; })); }
  return cut[key] || '';
}
const fill = i => slice(i.dataset.m).then(u => { if (u) i.src = u; });
const seen = new IntersectionObserver(l => l.forEach(e => { if (e.isIntersecting) { seen.unobserve(e.target); fill(e.target); } }), { rootMargin: '500px' });
const grow = new MutationObserver(l => l.forEach(r => r.addedNodes.forEach(n => n.querySelectorAll && [...(n.matches('img[data-m]') ? [n] : []), ...n.querySelectorAll('img[data-m]')].forEach(i => { const u = cut[i.dataset.m]; if (u) i.src = u; else seen.observe(i); }))));
grow.observe(document.body, { childList: true, subtree: true });
const src = p => p.startsWith('t:') ? `src="team/${encodeURIComponent(p.slice(2))}.webp"` : p.startsWith('b:') ? `src="/_blob/${encodeURIComponent(p.slice(2))}"` : p.startsWith('m:') ? `src="${cut[p.slice(2)] || BLANK}" data-m="${h(p.slice(2))}"` : `src="video/${encodeURIComponent(p.slice(2))}.jpg"`;
const cover = x => x.ph?.length ? (/^m:.+-0$/.test(x.ph[0]) ? x.ph[0].slice(0, -1) + 't' : x.ph[0]) : x.yt && !x.added ? 'y:' + x.yt : '';
const name = x => x.k === 'ach' && !x.t ? sname(x.c) : h(lang === 'en' && x.e || x.t);
const nameLang = x => lang === 'en' && !x.e ? 'lang="ar" dir="rtl"' : '';
const when = d => !d ? '' : d.length === 4 ? d : d.length === 7 ? new Date(d + '-01T00:00').toLocaleDateString(lang === 'ar' ? 'ar-IQ-u-nu-latn' : 'en-GB', { year: 'numeric', month: 'long' }) : day(d);
const topic = x => L(topicsOf(x.k)[x.c] || ['عام', 'General']);
const paras = x => x.x != null ? x.x.split(/\n+/).filter(Boolean) : lib.body?.[x.id] || (x.s ? [x.s] : []);
const pic = (x, cls = '') => cover(x) ? `<img class="${cls}" ${src(cover(x))} alt="" loading="lazy" decoding="async">` : `<span class="noimg ${cls}">${topic(x)}</span>`;
const link = x => x.k === 'ach' ? '#series-' + h(x.c) : x.k === 'act' ? '#item-' + h(x.id) : x.vid ? '/_blob/' + encodeURIComponent(x.vid) : x.asset ? '/_blob/' + encodeURIComponent(x.asset) : safe(x.u);
const card = x => `<li class="card"><a href="${link(x)}" ${x.k === 'act' ? '' : 'target="_blank" rel="noopener"'}><span class="ph">${pic(x)}</span>${x.k === 'video' ? `<i class="play"></i>` : ''}${x.k === 'video' && x.l || x.ph?.length > 1 ? `<bdi class="len">${x.k === 'video' ? h(x.l) : t(`${x.ph.length} صور`, `${x.ph.length} photos`)}</bdi>` : ''}<span class="cap"><small>${topic(x)} · ${when(x.d)}</small><b ${nameLang(x)}>${name(x)}</b><em>${x.k === 'video' ? t('شاهد', 'Watch') : t('قراءة المزيد', 'Read more')}${ic('out')}</em></span></a></li>`;
const stars = () => shown().filter(x => x.f && (x.k === 'act' || x.k === 'video')).sort((a, b) => a.f - b.f);
const waiting = () => lib.state === 'off' ? `<p class="empty">${t('تعذر تحميل المحتوى. تأكد من الاتصال ثم أعد فتح الصفحة.', 'Content could not be loaded. Check your connection and reopen the page.')}</p>` : `<p class="empty">${t('جارٍ تحميل المحتوى…', 'Loading content…')}</p>`;
const ref = (id, a, e) => `<a href="#item-${id}">${t(a, e)}</a>`;

/* Activities */
const acts = () => { const w = norm(ui.aq || '').split(/\s+/).filter(Boolean); return shown('act').filter(x => (!ui.ac || x.c === ui.ac) && (!ui.ay || x.d.startsWith(ui.ay)) && w.every(q => norm([x.t, x.e, x.s, ...paras(x)].join(' ')).includes(q))); };
const actYears = () => [...new Set(shown('act').map(x => x.d.slice(0, 4)))];
function actList() {
  const l = acts(), n = ui.an || 18;
  if (!l.length) return `<p class="empty">${t('لا يوجد نشاط بهذه المواصفات. جرّب كلمة أخرى أو اختر «الكل».', 'No activity matches. Try another word or choose “All”.')}</p>`;
  return `<p role="status">${t(`${l.length} نشاطاً`, `${l.length} activities`)}</p><ul class="cards">${l.slice(0, n).map(card).join('')}</ul>${l.length > n ? `<p class="more"><button data-more>${t('اعرض المزيد', 'Show more')} <bdi>(${l.length - n})</bdi></button></p>` : ''}`;
}
pages.activities = () => {
  const c = shown('act');
  return head('الأنشطة والإنجازات', 'Activities and achievements', `${c.length} نشاطاً في الجودة والاعتماد منذ 2018، بالصور والتاريخ والمصدر.`, `${c.length} quality and accreditation activities since 2018, with photos, dates and sources.`).replace('</section>', `<p class="acts"><button class="gold" data-show="acts">${t('اعرضها ملء الشاشة', 'Present full screen')}</button></p></section>`) + `<section class="band" style="padding-top:20px">${lib.state !== 'on' ? waiting() : `<div class="chips scroll" role="group" aria-label="${t('النوع', 'Type')}"><button data-chip="" aria-pressed="${!ui.ac}">${t('الكل', 'All')}</button>${Object.entries(TOPIC).map(([k, n]) => `<button data-chip="${k}" aria-pressed="${ui.ac === k}">${L(n)} <bdi>${c.filter(x => x.c === k).length}</bdi></button>`).join('')}</div>
<div class="filters"><label for="aq">${t('بحث', 'Search')}<input id="aq" type="search" value="${h(ui.aq || '')}" placeholder="${t('مثال: كلية القانون', 'e.g. College of Law')}"></label><label for="ay">${t('السنة', 'Year')}<select id="ay"><option value="">${t('كل السنوات', 'All years')}</option>${actYears().map(y => `<option ${ui.ay === y ? 'selected' : ''}>${y}</option>`).join('')}</select></label></div><div id="acts">${actList()}</div>`}</section>`;
};
pages.item = () => {
  if (lib.state !== 'on') return `<section class="band">${waiting()}</section>`;
  const id = location.hash.slice(6), x = all().find(z => z.id === id && z.k === 'act');
  if (!x || x.hidden && !canEdit) return `<section class="band"><h1 tabindex="-1">${t('هذا النشاط غير متاح', 'This activity is not available')}</h1><p class="lead"><a href="#activities">${t('عد إلى الأنشطة', 'Back to activities')}</a></p></section>`;
  const same = shown('act').filter(z => z.c === x.c && z.id !== id), near = same.sort((a, b) => Math.abs(new Date(a.d) - new Date(x.d)) - Math.abs(new Date(b.d) - new Date(x.d))).slice(0, 3);
  return `<article class="band item"><p><a href="#activities">${t('كل الأنشطة', 'All activities')}</a></p><h1 tabindex="-1" ${nameLang(x)}>${name(x)}</h1><p class="meta"><span class="pill">${topic(x)}</span> ${when(x.d)} ${x.hidden ? `<span class="pill bad">${t('مخفي عن الزوار', 'Hidden from visitors')}</span>` : ''}</p>
<div class="itemgrid"><div class="txt" lang="ar" dir="rtl">${lang === 'en' ? `<p dir="ltr" lang="en"><small>${t('', 'The full text is in Arabic.')}</small></p>` : ''}${paras(x).map(p => `<p>${h(p)}</p>`).join('') || `<p>${t('نُشر هذا النشاط بالصور دون نص.', 'هذا النشاط منشور بالصور دون نص.')}</p>`}</div>
<div>${x.ph.length ? `<div class="shots ${x.ph.length === 1 ? 'one' : ''}">${x.ph.map((p, i) => `<button data-photo="${i}" aria-label="${t('كبّر الصورة', 'Enlarge photo')} ${i + 1}"><img ${src(p)} alt="${name(x)}، ${t('صورة', 'photo')} ${i + 1}"></button>`).join('')}</div>` : ''}</div></div>
<p class="acts">${safe(x.u) ? `<a class="btn" href="${safe(x.u)}" target="_blank" rel="noopener">${t('الخبر في موقع الجامعة', 'Original on the university site')}</a>` : ''}${canEdit ? `<button data-edit="content" data-id="${h(id)}">${t('تعديل', 'Edit')}</button>` : ''}</p></article>${near.length ? `<section class="band sand"><div class="head"><h2>${t('أنشطة قريبة', 'Related activities')}</h2></div><ul class="cards">${near.map(card).join('')}</ul></section>` : ''}`;
};

/* Achievements: one record per edition. pr = place among private universities, gv = place against public ones, al = across Iraq, w = published world or Arab position */
const SKEY = Object.fromEntries(SERIES.map(s => [s.k, s])), SNAMES = Object.fromEntries(SERIES.map(s => [s.k, s.n]));
const BASIS = { pr: ['بين الجامعات الأهلية', 'Among private universities'], gv: ['إزاء الجامعات الحكومية', 'Against public universities'], al: ['على مستوى العراق', 'Across all Iraq'], w: ['عالمياً وعربياً', 'World and Arab'] };
const LEVEL = { u: ['الجامعة', 'The university'], d: ['الكليات والأقسام', 'Colleges and departments'] };
const achFields = (x, g) => { const sel = (id, l, o, v) => `<label for="${id}">${l}<select id="${id}">${Object.entries(o).map(([k, n]) => `<option value="${k}" ${v === k ? 'selected' : ''}>${L(n)}</option>`).join('')}</select></label>`, num = (id, l, v) => field(id, l, g(id, v), 'number', 'min="1" max="999" inputmode="numeric"');
  return `<div class="pair">${num('f-pr', t('المركز بين الأهلية', 'Place among private'), x.pr)}${num('f-gv', t('المركز إزاء الحكومية', 'Place against public'), x.gv)}</div><div class="pair">${num('f-al', t('المركز على مستوى العراق', 'Place across Iraq'), x.al)}${field('f-w', t('الموقع العالمي أو العربي', 'World or Arab position'), g('f-w', x.w), 'text', 'maxlength="12"')}</div><div class="pair">${sel('f-l', t('لمن', 'Achieved by'), LEVEL, g('f-l', x.l || 'u'))}${sel('f-v', t('درجة التوثيق', 'Evidence level'), PROOF, g('f-v', x.v || 'news'))}</div>` + field('f-n', t('التفاصيل', 'Details'), g('f-n', x.n), 'text', 'maxlength="240"'); };
const achs = () => shown('ach').sort((a, b) => b.y - a.y || (a.pr || 99) - (b.pr || 99) || (a.o ?? 99) - (b.o ?? 99));
const achFor = id => achs().find(x => x.nid === id && x.l === 'u' && x.pr);
const E = (x, a, e) => h(lang === 'en' && x[e] || x[a]), basis = () => ui.ab || 'pr';
const nAch = n => t(n === 1 ? 'نتيجة واحدة' : n === 2 ? 'نتيجتان' : n < 11 ? `${n} نتائج` : `${n} نتيجة`, n === 1 ? '1 result' : `${n} results`);
const sname = k => L(SNAMES[k] || ['أخرى', 'Other']);
const proof = v => `<span class="proof ${h(v)}">${v === 'src' ? ic('shield') : ''}${L(PROOF[v] || PROOF.news)}</span>`;
const evid = (u, id) => `${safe(u) || /^doc\//.test(u) ? `<a href="${h(u)}" target="_blank" rel="noopener">${/^doc\//.test(u) ? t('الشهادة', 'Certificate') : t('المصدر', 'Source')}</a>` : ''}${id && lib.base.some(z => z.id === id) ? ref(h(id), 'الخبر', 'News') : ''}`;
const basisChips = ks => `<div class="chips scroll" role="group" aria-label="${t('أساس الترتيب', 'Ranked')}">${ks.map(k => `<button data-basis="${k}" aria-pressed="${basis() === k}">${L(BASIS[k])}</button>`).join('')}</div>`;

/* Home sections, in the manner of Warith on Record */
const UICON = { head: 'medal', qa: 'shield', perf: 'chart', lab: 'flask', rank: 'globe' };
const REG3 = k => k === 'rank' ? SERIES.filter(s => !['award', 'exam', 'dept'].includes(s.k)).length : k === 'award' ? achs().filter(x => x.c === 'award').length : REG.filter(x => x[7] === k).length;
const TYPES3 = [['rank', ['تصنيفات وتقييمات', 'Rankings and ratings'], '#db982d', '#263240', '#rankings'], ['accred', ['اعتمادات', 'Accreditations'], '#e5022f', '#fff', '#achievements'], ['iso', ['شهادات ISO', 'ISO certificates'], '#2e5bac', '#fff', '#achievements'], ['award', ['جوائز وطنية', 'National awards'], '#263240', '#fff', '#series-award'], ['member', ['عضويات', 'Memberships'], '#5b6b7d', '#fff', '#achievements']];
const iruPart = () => { const x = IRUY.find(z => z.y === ui.iy) || IRUY[IRUY.length - 1]; return `<section class="wrap sec iru3"><div class="iru-head"><i>${ic('chart')}</i><div><div class="head"><h2>${t('التصنيف العراقي', 'Iraqi University Ranking')}</h2></div><p>${t('مرتبة الجامعة بين كل الجامعات العراقية، وبين الأهلية، وإزاء الحكومية.', 'The university’s place among all Iraqi, private and public universities.')}</p></div></div>
<div class="iru-uni"><div class="steps3">${IRUY.map(z => `<button data-iy="${z.y}" aria-pressed="${z === x}" style="--h:${Math.round(470 * (1 - (z.al - 1) / 45))}px"><small>${z.y}</small><b>${z.al}</b><span>${t(`بين ${z.of} جامعة عراقية`, `of ${z.of} Iraqi universities`)}<br>${t(`${ORD[z.pr]} بين الأهلية`, `${z.pr} among private`)}<br>${t(`${z.gv} إزاء الحكومية`, `${z.gv} against public`)}</span></button>`).join('')}</div>
<div class="axes" aria-live="polite"><h3>${t(`درجات المحاور في ${x.y}، المجموع`, `Axis scores ${x.y}, total`)} <bdi>${x.s}</bdi></h3>${x.a.map(([a, e, v, m]) => `<div class="ax"><span>${t(a, e)}</span><i style="--w:${Math.min(100, v / (m || 10) * 100)}%;--c:${m && v >= m ? 'var(--gold)' : 'var(--blue)'}"></i><b><bdi>${v}${m ? ` / ${m}` : ''}</bdi></b></div>`).join('')}<p class="acts"><a class="btn ln" href="#series-iru">${t('الأخبار والصور', 'Stories and photos')}</a></p></div></div>
<h3 class="sub">${t('مراتب الأقسام', 'Department places')}</h3>${deptGrid()}<p class="note">${t('الرقم الكبير: المرتبة بين الجامعات الأهلية. وتحته المرتبة إزاء الحكومية عندما يذكرها الخبر. المصدر: موقع الوزارة لنتائج الجامعة، وأخبار الجامعة لنتائج الأقسام.', 'Large figure: place among private universities. Below it, the place against public ones where the news gives it. Sources: the Ministry site for the university, university news for departments.')}</p></section>`; };
const ORD = { 1: 'الأولى', 2: 'الثانية', 3: 'الثالثة', 4: 'الرابعة' };
const deptGrid = () => { const l = achs().filter(x => x.c === 'dept'), ys = [...new Set(l.map(x => x.y))].sort(), ds = [...new Set([...l].sort((a, b) => a.o - b.o).map(x => x.t))]; return `<div class="scroll"><table class="gridd"><thead><tr><th>${t('القسم', 'Department')}</th>${ys.map(y => `<th><bdi>${h(y)}</bdi></th>`).join('')}</tr></thead><tbody>${ds.map(d => `<tr><th>${name(l.find(x => x.t === d))}</th>${ys.map(y => { const x = l.find(z => z.t === d && z.y === y); return x ? `<td class="${x.pr === '1' ? 'one' : ''}"><b>${h(x.pr || x.gv)}</b>${x.pr && x.gv ? `<small>${t('إزاء الحكومية', 'vs public')} ${h(x.gv)}</small>` : x.gv ? `<small>${t('إزاء الحكومية', 'vs public')}</small>` : ''}</td>` : '<td class="no">–</td>'; }).join('')}</tr>`).join('')}</tbody></table></div>`; };
const STG = ['arab', 'iru', 'impact', 'green', 'aru', 'qs', 'research', 'urap', 'shanghai', 'usnews'];
const DOCS3 = { arab: ['the-arab-2027'], iru: ['iraqi-ranking-2025'], green: ['greenmetric-2026'], shanghai: ['shanghai-gras-2026'] };
const stagePart = () => { const b = topBasis(), k = STG.includes(ui.sk) ? ui.sk : 'arab', l = achs().filter(x => x.c === k && x.l === 'u' && !(x.t && k === 'impact')), x = l[0], hist = l.filter(z => z[b] && z.y), big = z => z[b] ? `${t('المركز', 'Place')} <bdi>${h(z[b])}</bdi>` : `<bdi>${h(z.w || '')}</bdi>`;
  return `<section class="wrap sec"><div class="head bar"><h2>${t('مراكز الجامعة', 'The university’s places')}</h2>${basisChips(['pr', 'gv'])}</div><div class="stage3"><div class="tabs3" role="group" aria-label="${t('التصنيف', 'Ranking')}">${STG.map(q => { const z = achs().find(y => y.c === q && y.l === 'u'); return z ? `<button data-sk="${q}" aria-pressed="${q === k}"><b>${big(z)}</b><span>${sname(q)} <bdi>${h(z.y)}</bdi></span></button>` : ''; }).join('')}</div>
<div class="panel3"><div class="shot">${DOCS3[k] ? `<img src="doc/${DOCS3[k][0]}.webp" alt="${t('وثيقة', 'Document')}: ${sname(k)}">` : `<div class="frame sm">${art(k)}</div>`}</div><div><strong class="num3">${big(x)}</strong><h3>${sname(k)} <bdi>${h(x.y)}</bdi></h3>${x[b] ? `<p class="bs">${L(BASIS[b])}</p>` : ''}${x.n ? `<p>${E(x, 'n', 'ne')}</p>` : ''}${hist.length > 1 ? `<div class="climb">${[...hist].reverse().map(z => `<div><span>${h(z.y)}</span><i style="--w:${Math.max(16, 110 - z[b] * 10)}%">${h(z[b])}</i></div>`).join('')}</div>` : ''}<div class="rks">${cell('pr', x.pr)}${cell('gv', x.gv)}${cell('al', x.al)}</div><p class="acts"><a class="btn dk" href="#series-${k}">${t('كل النتائج والأخبار', 'All results and stories')}</a></p></div></div></div>
<div class="tenbox"><p>${t('كم مرة جاءت الجامعة وكلياتها في كل مركز', 'How often the university and its colleges took each place')}</p>${tenBar()}</div></section>`; };
const tenBar = () => { const b = basis() === 'w' ? 'pr' : basis(), l = achs().filter(x => x[b] && x[b] <= 10); return `<ol class="ten">${[...Array(10)].map((_, i) => { const n = l.filter(x => +x[b] === i + 1).length; return `<li><a href="#achievements" ${n ? `data-toplace="${i + 1}"` : 'aria-disabled="true"'}><b>${i + 1}</b><small>${n ? nAch(n) : '–'}</small></a></li>`; }).join('')}</ol>`; };
const NCOL = { rank: '#db982d', accr: '#e5022f', iso: '#2e5bac', award: '#263240', lab: '#5b6b7d', work: '#7b9bd2', perf: '#a86a10', meet: '#8a94a1' };
const story = x => `<li><a class="st" href="${link(x)}" style="--c:${NCOL[x.c] || '#8a94a1'}" ${x.k === 'act' ? '' : 'target="_blank" rel="noopener"'}><span class="ph3">${pic(x)}${x.k === 'video' ? `<u class="play"></u>` : ''}${x.k === 'video' ? `<i><bdi>${h(x.l)}</bdi></i>` : x.ph?.length > 1 ? `<i>${t(x.ph.length === 2 ? 'صورتان' : `${x.ph.length} صور`, `${x.ph.length} photos`)}</i>` : ''}</span><span class="tag3">${topic(x)}، ${when(x.d)}</span><strong ${nameLang(x)}>${name(x)}</strong></a></li>`;
const newsPart = ready => { if (!ready) return waiting(); const l = shown('act').filter(x => !ui.nc || x.c === ui.nc), m = ui.nn || 9; return `<div class="chips sq" role="group" aria-label="${t('النوع', 'Type')}"><button data-nc="" aria-pressed="${!ui.nc}" style="--c:#8a94a1">${t('الكل', 'All')}</button>${Object.entries(TOPIC).filter(([k]) => shown('act').some(x => x.c === k)).map(([k, n]) => `<button data-nc="${k}" aria-pressed="${ui.nc === k}" style="--c:${NCOL[k]}">${L(n)}</button>`).join('')}</div><ul class="stories">${l.slice(0, m).map(story).join('')}</ul><p class="more">${l.length > m ? `<button class="ln" data-nmore>${t('اعرض المزيد', 'Show more')}</button> ` : ''}<a class="btn ln" href="#activities">${t(`عرض كل الأخبار (${shown('act').length})`, `See all stories (${shown('act').length})`)}</a></p>`; };
const yearsPart = () => { const l = achs().filter(x => x.l === 'u' && !(x.c === 'impact' && x.t)), ys = [...new Set(l.map(x => x.y))].sort(); return `<section class="years3"><div class="wrap head bar"><h2>${t('سنة بعد سنة', 'Year by year')}</h2><div class="ybtns">${ys.map(y => `<button data-yj="${y}">${h(y)}</button>`).join('')}</div></div><div class="track3" data-rail="years">${ys.map(y => `<div class="yr" id="yr-${h(y)}"><strong>${h(y)}</strong>${l.filter(x => x.y === y).map(x => `<a class="yc" href="#series-${h(x.c)}">${art(x.c)}<b>${sname(x.c)}</b><span>${x.pr ? t(`${x.pr} بين الأهلية`, `${x.pr} among private`) : x.w ? `<bdi>${h(x.w)}</bdi>` : t(`${x.al} على العراق`, `${x.al} in Iraq`)}</span></a>`).join('')}</div>`).join('')}</div></section>`; };

/* Posters */
const topBasis = () => basis() === 'gv' ? 'gv' : 'pr';
const art = k => { const s = SKEY[k], x = s && lib.base.find(z => z.id === s.p); return s?.hero ? `<img src="${s.hero}" alt="" loading="lazy">` : x ? `<img ${src(x.ph[0])} alt="" loading="lazy">` : `<img src="assets/campus-main.jpg" alt="" loading="lazy">`; };
const seriesList = () => SERIES.filter(s => achs().some(x => x.c === s.k) || snews(s.k).length);
const snews = k => shown('act').filter(x => SKEY[k]?.ids.includes(x.id));
const bestOf = k => achs().find(x => x.c === k && (x.l === 'u' || k === 'dept' || k === 'exam'));
const latest = x => !x ? '' : x.pr ? `${t('الأهلية', 'Private')} <bdi>${h(x.pr)}</bdi>${x.gv ? ` · ${t('إزاء الحكومية', 'Public')} <bdi>${h(x.gv)}</bdi>` : ''}` : x.w ? `<bdi>${h(x.w)}</bdi>` : x.al ? `${t('العراق', 'Iraq')} <bdi>${h(x.al)}</bdi>` : '';
const poster = s => { const n = snews(s.k).length, x = bestOf(s.k); return `<li class="po"><a href="#series-${s.k}"><span class="ph3">${art(s.k)}</span><span class="pt"><strong>${L(s.n)}</strong><small>${latest(x)}</small>${n ? `<em>${t(n === 1 ? 'خبر واحد' : n === 2 ? 'خبران' : n < 11 ? `${n} أخبار` : `${n} خبراً`, n === 1 ? '1 story' : `${n} stories`)}</em>` : ''}</span></a></li>`; };
const wide = story;
const castCard = x => `<li class="cc"><a href="#team" data-tmgo="${h(x.id)}"><span>${cover(x) ? `<img ${src(cover(x))} alt="">` : ic('users')}</span><b>${name(x)}</b><small>${role(x)}</small></a></li>`;
const rankNews = () => { const s = new Set(SERIES.flatMap(z => z.ids)); return shown('act').filter(x => x.c === 'rank' || s.has(x.id)); };

/* Results list */
const cell = (k, v) => v ? `<span class="rk k-${k}"><small>${{ pr: t('الأهلية', 'Private'), gv: t('إزاء الحكومية', 'Vs public'), al: t('العراق', 'Iraq'), w: t('عالمياً', 'World') }[k]}</small><b><bdi>${h(v)}</bdi></b></span>` : '';
const achRow = x => `<li><div><h3>${x.t ? name(x) + ` <span class="of">${sname(x.c)}</span>` : `<a href="#series-${h(x.c)}">${sname(x.c)}</a>`} <bdi class="yy">${h(x.y)}</bdi></h3>${x.n ? `<p class="nt">${E(x, 'n', 'ne')}</p>` : ''}<p class="pf2">${proof(x.v)}<span class="ev">${evid(x.u, x.nid)}</span></p></div><div class="rks">${cell('pr', x.pr)}${cell('gv', x.gv)}${cell('al', x.al)}${x.w ? cell('w', x.w).replace(t('عالمياً', 'World'), x.ar ? t('عربياً', 'Arab') : t('عالمياً', 'World')) : ''}</div></li>`;
const achOn = (all) => { const b = basis(); return achs().filter(x => (b === 'w' ? x.w : x[b] && x[b] <= 10) && (all || !ui.ap || b === 'w' || +x[b] === +ui.ap) && (!ui.achy || x.y === ui.achy) && (!ui.achl || x.l === ui.achl)); };
const achSlides = () => { const b = basis(); return achOn().sort((x, y) => b === 'w' ? 0 : x[b] - y[b]).map(x => { const a = lib.base.find(z => z.id === x.nid); return { x: { ...x, t: x.t || SNAMES[x.c]?.[0], e: x.e || SNAMES[x.c]?.[1], d: x.y, p: b === 'w' ? x.w : x[b], x: [x.pr && t(`المركز ${x.pr} بين الأهلية`, `Place ${x.pr} among private universities`), x.gv && t(`المركز ${x.gv} إزاء الحكومية`, `Place ${x.gv} against public universities`), x.al && t(`المركز ${x.al} على مستوى العراق`, `Place ${x.al} across Iraq`), lang === 'en' && x.ne || x.n].filter(Boolean).join(t('، ', '. ')) }, p: x.nid === '17510' ? '' : a?.ph?.[0] || '' }; }); };
const regTable = () => `<table class="stack reg"><thead><tr><th>${t('الاعتماد أو العضوية', 'Accreditation or membership')}</th><th>${t('الجهة أو المجال', 'Body or field')}</th><th>${t('النطاق', 'Scope')}</th><th>${t('السنة', 'Year')}</th><th>${t('التوثيق', 'Evidence')}</th></tr></thead><tbody>${REG.map(([n, b, g, y, v, u, id]) => `<tr><td data-l="${t('الاعتماد', 'Accreditation')}"><b><bdi>${L(n)}</bdi></b></td><td data-l="${t('الجهة', 'Body')}">${L(b)}</td><td data-l="${t('النطاق', 'Scope')}">${L(g)}</td><td data-l="${t('السنة', 'Year')}">${y || t('غير منشورة', 'Not published')}</td><td data-l="${t('التوثيق', 'Evidence')}">${proof(v)} <span class="ev">${evid(u, id)}</span></td></tr>`).join('')}</tbody></table>`;
pages.achievements = () => {
  const b = basis(), l = achOn(), full = achOn(true), years = [...new Set(achs().map(x => x.y))].sort().reverse(), groups = b === 'w' ? [['', l]] : [...Array(10)].map((_, i) => [i + 1, l.filter(x => +x[b] === i + 1)]).filter(g => g[1].length);
  return `<section class="band achhead"><h1 tabindex="-1">${t('سجل الإنجازات والاعتمادات', 'Achievements and accreditation')}</h1><p class="lead">${t('مراكز الجامعة وكلياتها من 1 إلى 10، بالسنة والدليل.', 'Places 1 to 10 for the university and its colleges, with year and evidence.')}</p>
${basisChips(Object.keys(BASIS))}${b === 'w' ? '' : `<ol class="ten">${[...Array(10)].map((_, i) => { const n = full.filter(x => +x[b] === i + 1).length; return `<li><button data-place="${i + 1}" aria-pressed="${+ui.ap === i + 1}" ${n ? '' : 'disabled'} aria-label="${t('المركز', 'Place')} ${i + 1}، ${nAch(n)}"><b>${i + 1}</b><small>${n || '–'}</small></button></li>`; }).join('')}</ol>`}
<p class="acts"><button class="gold" data-show="ach">${ic('play')}${t('اعرضها ملء الشاشة', 'Present full screen')}</button><a class="btn ln" href="#achievements" data-jump="reg">${t('الاعتمادات والعضويات', 'Accreditation and memberships')}</a></p></section>
<section class="band" id="achlist"><div class="achbar"><p role="status" class="cnt">${nAch(l.length)}${ui.ap || ui.achy || ui.achl ? ` <button data-place="all">${t('ألغِ التصفية', 'Clear filters')}</button>` : ''}</p><label for="achy">${t('السنة', 'Year')}<select id="achy"><option value="">${t('كل السنوات', 'All years')}</option>${years.map(y => `<option ${ui.achy === y ? 'selected' : ''}>${h(y)}</option>`).join('')}</select></label><label for="achl">${t('لمن', 'Achieved by')}<select id="achl"><option value="">${t('الكل', 'All')}</option>${Object.entries(LEVEL).map(([k, n]) => `<option value="${k}" ${ui.achl === k ? 'selected' : ''}>${L(n)}</option>`).join('')}</select></label></div>
${l.length ? groups.map(([k, g]) => `<section class="grp2"><div class="gh"><b aria-hidden="true">${k || ic('globe')}</b><h2>${k ? `${t('المركز', 'Place')} <bdi>${k}</bdi>` : L(BASIS.w)}</h2></div><ul class="achs">${g.map(achRow).join('')}</ul></section>`).join('') : `<p class="empty">${t('لا توجد نتيجة بهذه المواصفات.', 'No result matches.')}</p>`}</section>
<section class="band sand" id="reg"><div class="head bar"><h2>${t('الاعتمادات والعضويات', 'Accreditation and memberships')}</h2><a class="btn" href="#accreditation">${t('التفاصيل', 'Details')}</a></div>${regTable()}</section>
<section class="band"><div class="head"><h2>${t('كيف نقرأ المراكز', 'How to read the places')}</h2></div><ul class="goals"><li><b>${L(BASIS.gv)}:</b> ${t('موقع الجامعة لو قورنت بالجامعات الحكومية وحدها. في التصنيفات العامة حُسب بطرح الجامعات الأهلية التي تسبقها من ترتيبها على مستوى العراق.', 'Where the university stands if compared with public universities only. In general rankings this subtracts the private universities ahead of it from its Iraq-wide place.')}</li><li>${proof('src')} ${t('طابقنا المركز مع موقع التصنيف أو إعلان الوزارة.', 'The position matches the ranking site or a Ministry announcement.')}</li><li>${proof('calc')} ${t('نشرت الجهة جدولاً عاماً واستُخرج الترتيب منه. داخل فئات التايمز العربي قُدّرت الدرجة من أوزان المحاور الخمسة.', 'Worked out from the body’s general table. Within THE Arab bands, scores were estimated from the five pillar weights.')}</li><li>${proof('news')} ${t('أعلنته الجامعة أو وكالة أنباء، دون رابط من الجهة المانحة.', 'Announced by the university or a news agency, without a link from the awarding body.')}</li></ul></section>`;
};
const matrix = () => { const b = basis(), ys = [...new Set(achs().map(x => x.y))].sort().reverse(); return `<div class="scroll"><table class="grid10"><thead><tr><th>${t('التصنيف', 'Ranking')}</th>${ys.map(y => `<th><bdi>${y}</bdi></th>`).join('')}</tr></thead><tbody>${SERIES.filter(s => !['dept', 'exam'].includes(s.k)).map(s => [s, achs().filter(x => x.c === s.k && x.l === 'u' && x[b])]).filter(r => r[1].length).map(([s, r]) => `<tr><th><a href="#series-${s.k}">${L(s.n)}</a></th>${ys.map(y => { const c = r.filter(x => x.y === y); return `<td>${c.map(x => `<span class="g ${+x[b] <= 3 ? 'hi' : ''}" ${x.t ? `title="${name(x)}"` : ''}><bdi>${h(x[b])}</bdi></span>`).join(' ')}</td>`; }).join('')}</tr>`).join('')}</tbody></table></div>`; };
pages.series = () => {
  const k = location.hash.slice(8), s = SKEY[k]; if (!s) return `<section class="band"><h1 tabindex="-1">${t('هذا التصنيف غير موجود', 'Ranking not found')}</h1><p class="lead"><a href="#rankings">${t('عد إلى التصنيفات', 'Back to rankings')}</a></p></section>`;
  const l = achs().filter(x => x.c === k), n = snews(k), ys = [...new Set(n.map(x => x.d.slice(0, 4)))], y = ys.includes(ui.sy) ? ui.sy : '', x = bestOf(k);
  return `<section class="wrap sec shero"><div class="f-scene"><div class="frame">${art(k)}</div></div><div class="say"><p><a href="#rankings">${t('كل التصنيفات', 'All rankings')}</a></p><h1 tabindex="-1">${L(s.n)}</h1><p class="facts2">${x ? `<span><bdi>${h(x.y)}</bdi></span>` : ''}${l.length ? `<span>${nAch(l.length)}</span>` : ''}${n.length ? `<span>${t(`${n.length} ${n.length > 10 ? 'خبراً' : 'أخبار'}`, `${n.length} stories`)}</span>` : ''}</p><p class="lead">${L(s.s)}</p>${x ? `<div class="rks big">${cell('pr', x.pr)}${cell('gv', x.gv)}${cell('al', x.al)}${x.w ? cell('w', x.w).replace(t('عالمياً', 'World'), x.ar ? t('عربياً', 'Arab') : t('عالمياً', 'World')) : ''}</div>` : ''}</div></section>
${n.length ? `<section class="band"><div class="rh"><h2>${t('الأخبار', 'Stories')}</h2><div class="chips scroll" role="group" aria-label="${t('السنة', 'Year')}"><button data-sy="" aria-pressed="${!y}">${t('كل السنوات', 'All years')}</button>${ys.map(z => `<button data-sy="${z}" aria-pressed="${y === z}"><bdi>${z}</bdi></button>`).join('')}</div></div><ul class="stories">${n.filter(z => !y || z.d.startsWith(y)).map(story).join('')}</ul></section>` : ''}
${l.length ? `<section class="band"><div class="head bar"><h2>${t('النتائج عبر السنوات', 'Results by year')}</h2></div><ul class="achs">${l.map(achRow).join('')}</ul></section>` : ''}`;
};

/* Media */
pages.media = () => {
  if (lib.state !== 'on') return head('الصور والفيديو', 'Photos and video', '', '') + `<section class="band">${waiting()}</section>`;
  const v = shown('video'), al = shown('act').filter(x => x.ph.length > 2), n = ui.mn || 24, count = shown('act').reduce((s, x) => s + x.ph.length, 0);
  return head('الصور والفيديو', 'Photos and video', `${v.length} فيديو و${count} صورة من أنشطة الجودة والاعتماد.`, `${v.length} videos and ${count} photos from quality and accreditation activities.`) + `
<section class="band"><div class="head"><h2>${t('الفيديو', 'Videos')}</h2><p>${t('تفتح الفيديوهات في قناة الجامعة على يوتيوب.', 'Videos open on the university’s YouTube channel.')}</p></div><ul class="cards">${v.map(card).join('')}</ul></section>
<section class="band sand"><div class="head"><h2>${t('ألبومات الصور', 'Photo albums')}</h2></div><ul class="wall">${al.slice(0, n).map(x => `<li><button data-album="${h(x.id)}">${pic(x)}<span><b ${nameLang(x)}>${name(x)}</b><small>${when(x.d)} · ${t(`${x.ph.length} صور`, `${x.ph.length} photos`)}</small></span></button></li>`).join('')}</ul>${al.length > n ? `<p class="more"><button data-mmore>${t('اعرض المزيد', 'Show more')} <bdi>(${al.length - n})</bdi></button></p>` : ''}</section>`;
};

/* Full-screen presentation and photo viewer */
const show = $('#show'); let S = null, tick = 0;
function present(slides, at = 0) { if (!slides.length) return; S = { slides, at, play: false }; paintShow(); if (!show.open) { show.returnFocus = document.activeElement; show.showModal(); } show.requestFullscreen?.().catch(() => {}); }
const slidesOf = l => l.map(x => ({ x, p: x.ph?.[0] || cover(x) }));
const album = (x, at) => present(x.ph.map((p, i) => ({ x, p, i })), at);
function paintShow() {
  const { x, p: pp, i } = S.slides[S.at], solo = i != null, p = paras(x)[0] || x.s || '';
  show.setAttribute('aria-label', t('عرض ملء الشاشة', 'Full-screen presentation'));
  show.className = solo ? 'solo' : '';
  show.innerHTML = `<div class="stage">${pp ? `<img ${src(pp)} alt="">` : ''}${x.k === 'ach' ? `<b class="rank"><bdi>${h(x.p)}</bdi></b>` : ''}</div><div class="say" aria-live="polite">${solo ? '' : `<small>${topic(x)} · ${when(x.d)}</small>`}<h2 ${nameLang(x)}>${name(x)}</h2>${solo ? '' : `<p ${x.k === 'ach' ? '' : 'lang="ar" dir="rtl"'}>${h(p.length > 330 ? p.slice(0, 330) + '…' : p)}</p>`}</div>
<div class="ctl"><button data-s="1">${t('التالي', 'Next')}</button><button data-s="-1">${t('السابق', 'Previous')}</button>${solo ? '' : `<button data-s="play">${S.play ? t('إيقاف', 'Pause') : t('تشغيل تلقائي', 'Autoplay')}</button>`}<bdi>${S.at + 1} / ${S.slides.length}</bdi><button data-s="x" class="gold">${t('إغلاق', 'Close')}</button></div><i class="bar" style="width:${(S.at + 1) / S.slides.length * 100}%"></i>`;
  const im = show.querySelector('.stage img[data-m]'); if (im) fill(im);
  const nx = S.slides[S.at + 1]; if (nx?.p?.startsWith('m:')) slice(nx.p.slice(2));
  clearTimeout(tick); if (S.play) tick = setTimeout(() => step(1), 7000);
}
function step(n) { S.at = (S.at + n + S.slides.length) % S.slides.length; const f = document.activeElement?.dataset?.s; paintShow(); if (f) show.querySelector(`[data-s="${f}"]`)?.focus(); }
show.addEventListener('click', e => { const s = e.target.closest('[data-s]')?.dataset.s; if (!s) return; if (s === 'x') show.close(); else if (s === 'play') { S.play = !S.play; paintShow(); show.querySelector('[data-s=play]').focus(); } else step(+s); });
show.addEventListener('keydown', e => { const k = { ArrowLeft: t(1, -1), ArrowRight: t(-1, 1), PageDown: 1, PageUp: -1 }[e.key]; if (k) { e.preventDefault(); step(k); } });
let touch = null; show.addEventListener('pointerdown', e => touch = e.target.closest('button') ? null : e.clientX); show.addEventListener('pointerup', e => { if (touch == null) return; const m = e.clientX - touch; touch = null; if (Math.abs(m) > 60) step((m > 0 ? 1 : -1) * t(1, -1)); });
show.addEventListener('close', () => { clearTimeout(tick); if (document.fullscreenElement) document.exitFullscreen().catch(() => {}); show.returnFocus?.focus?.(); });

/* ---------- Content control panel ---------- */
let canEdit = false, assets = null; const picked = new Set();
const cms = () => ({ k: 'act', q: '', st: '', c: '', n: 25, ...ui.cms });
function cmsRows() {
  const m = cms(), w = norm(m.q).split(/\s+/).filter(Boolean);
  return all().filter(x => x.k === m.k && (!m.c || x.c === m.c) && w.every(q => norm(x.t + ' ' + (x.e || '') + ' ' + x.d).includes(q)) && ({ '': 1, live: !x.hidden, hidden: x.hidden, star: x.f, edited: x.edited || x.added, title: x.bad, photo: x.k === 'act' && !x.ph.length }[m.st]));
}
function cmsList() {
  const m = cms(), l = cmsRows();
  if (!l.length) return `<p class="empty">${t('لا توجد عناصر بهذه المواصفات.', 'Nothing matches.')}</p>`;
  return `<div class="bulk"><label><input type="checkbox" id="pickall" ${l.slice(0, m.n).every(x => picked.has(x.id)) ? 'checked' : ''}> ${t(`حدد المعروض (${l.length})`, `Select shown (${l.length})`)}</label>${picked.size ? `<b>${t(`المحدد: ${picked.size}`, `${picked.size} selected`)}</b><button data-bulk="hide">${t('أخفِ', 'Hide')}</button><button data-bulk="live">${t('أظهر', 'Show')}</button><button data-bulk="none">${t('ألغِ التحديد', 'Clear')}</button>` : ''}</div><ul class="cms">${l.slice(0, m.n).map(x => `<li class="${x.hidden ? 'off' : ''}"><input type="checkbox" id="p-${h(x.id)}" data-pick="${h(x.id)}" ${picked.has(x.id) ? 'checked' : ''} aria-label="${t('حدد', 'Select')} ${name(x)}"><span class="th">${x.k === 'doc' ? `<span class="noimg">${h((x.file || 'PDF').split('.').pop().toUpperCase())}</span>` : pic(x)}</span><div><b ${nameLang(x)}>${name(x)}</b><small>${topic(x)} · ${when(x.d)}${x.ph?.length ? ' · ' + t(`${x.ph.length} صور`, `${x.ph.length} photos`) : ''}${x.added ? ' · ' + t('مضاف من اللوحة', 'Added here') : x.edited ? ' · ' + t('معدّل', 'Edited') : ''}</small>${x.bad ? `<span class="flag">${t('العنوان يحتاج توضيحاً', 'Title needs clarifying')}</span>` : ''}</div>
<button class="sw" role="switch" id="h-${h(x.id)}" aria-checked="${!x.hidden}" data-vis="${h(x.id)}"><i></i>${x.hidden ? t('مخفي', 'Hidden') : t('منشور', 'Published')}</button>${x.k === 'doc' || x.k === 'person' || x.k === 'ach' ? '<span></span>' : `<button class="icon" id="f-${h(x.id)}" aria-pressed="${!!x.f}" data-star="${h(x.id)}">${x.f ? t('مميز', 'Featured') : t('ميّز', 'Feature')}</button>`}<button class="icon" id="e-${h(x.id)}" data-edit="content" data-id="${h(x.id)}">${t('تعديل', 'Edit')}</button></li>`).join('')}</ul>${l.length > m.n ? `<p class="more"><button data-cmore>${t('اعرض المزيد', 'Show more')} <bdi>(${l.length - m.n})</bdi></button></p>` : ''}`;
}
pages.manage = () => {
  const top = head('لوحة التحكم بالمحتوى', 'Content control panel', 'أضف الأنشطة والفيديوهات والوثائق وأعضاء الفريق، وعدّلها، وأخفِ ما لا تريده، واختر ما يظهر في الرئيسية.', 'Add, edit, hide and feature activities, videos and documents.');
  if (dbState === 'wait' || lib.state === 'wait') return top + `<section class="band">${waiting()}</section>`;
  if (dbState === 'off' || !canEdit) return top + `<section class="band"><p class="empty">${t('هذه اللوحة لمحرري الموقع. سجّل الدخول بحساب له صلاحية التحرير.', 'This panel is for site editors. Sign in with an account that has edit access.')}</p></section>`;
  const m = cms(), n = k => all().filter(x => x.k === k).length, site = store.site.home || {};
  const tabs = { act: t('الأنشطة', 'Activities'), video: t('الفيديو', 'Videos'), doc: t('الوثائق', 'Documents'), person: t('الفريق', 'Team'), ach: t('الإنجازات', 'Achievements'), home: t('الصفحة الرئيسية', 'Home page') };
  return top + `<section class="band" style="padding-top:12px"><div class="tabs scroll" role="tablist">${Object.entries(tabs).map(([k, v]) => `<button role="tab" id="ct-${k}" data-ctab="${k}" aria-selected="${m.k === k}">${v}${k === 'home' ? '' : ` <bdi>${n(k)}</bdi>`}</button>`).join('')}</div>${m.k === 'home' ? `
<form id="siteform" class="siteform"><label for="s-notice">${t('إعلان أعلى الصفحة الرئيسية (اتركه فارغاً لإخفائه)', 'Notice on the home page (leave empty to hide)')}<input id="s-notice" maxlength="180" value="${h(site.notice)}"></label><label for="s-lead">${t('النص التعريفي تحت اسم القسم', 'Intro text under the department name')}<textarea id="s-lead" rows="3" maxlength="400" placeholder="${h(LEAD[0])}">${h(site.lead)}</textarea></label><fieldset><legend>${t('الأرقام الأربعة في الرئيسية', 'The four home-page figures')}</legend>${figures().map((f, i) => `<div class="fig"><label for="s-n${i}">${t('الرقم', 'Number')}<input id="s-n${i}" maxlength="12" value="${h(f[0])}"></label><label for="s-l${i}">${t('الوصف', 'Label')}<input id="s-l${i}" maxlength="90" value="${h(f[1])}"></label></div>`).join('')}</fieldset><p class="acts"><button class="gold">${t('احفظ', 'Save')}</button>${store.site.home ? `<button type="button" data-sitereset>${t('استعد النص الأصلي', 'Restore original')}</button>` : ''}</p></form>
<div class="head" style="margin-top:40px"><h2>${t('العناصر المميزة بالترتيب', 'Featured items in order')}</h2><p>${t('تظهر في الرئيسية وفي العرض ملء الشاشة. الأول هو الأكبر.', 'Shown on the home page and in the presentation. The first is the largest.')}</p></div>${stars().length ? `<ol class="cms order">${stars().map((x, i, a) => `<li><span class="th">${pic(x)}</span><div><b>${name(x)}</b><small>${when(x.d)}</small></div><button class="icon" data-move="${h(x.id)},-1" ${i ? '' : 'disabled'}>${t('أعلى', 'Up')}</button><button class="icon" data-move="${h(x.id)},1" ${i < a.length - 1 ? '' : 'disabled'}>${t('أسفل', 'Down')}</button><button class="icon" data-star="${h(x.id)}">${t('أزل', 'Remove')}</button></li>`).join('')}</ol>` : `<p class="empty">${t('لم تميّز أي عنصر بعد.', 'Nothing is featured yet.')}</p>`}` : `
<div class="tools"><button class="gold" data-edit="content" data-new="${m.k}">${{ act: t('أضف نشاطاً', 'Add activity'), video: t('أضف فيديو', 'Add video'), doc: t('أضف وثيقة', 'Add document'), person: t('أضف عضواً', 'Add member'), ach: t('أضف إنجازاً', 'Add achievement') }[m.k]}</button><label for="cq" style="flex:1 1 220px">${t('بحث', 'Search')}<input id="cq" type="search" value="${h(m.q)}"></label><label for="cc">${t('التصنيف', 'Category')}<select id="cc"><option value="">${t('الكل', 'All')}</option>${Object.entries(topicsOf(m.k)).map(([k, v]) => `<option value="${k}" ${m.c === k ? 'selected' : ''}>${L(v)}</option>`).join('')}</select></label><label for="cs">${t('الحالة', 'Status')}<select id="cs">${Object.entries({ '': t('الكل', 'All'), live: t('منشور', 'Published'), hidden: t('مخفي أو مسودة', 'Hidden or draft'), ...(m.k === 'doc' ? { title: t('يحتاج عنواناً', 'Needs a title') } : m.k === 'person' ? {} : { star: t('مميز', 'Featured') }), ...(m.k === 'act' ? { photo: t('بلا صور', 'No photos') } : {}), edited: t('معدّل أو مضاف', 'Edited or added') }).map(([k, v]) => `<option value="${k}" ${m.st === k ? 'selected' : ''}>${v}</option>`).join('')}</select></label></div><div id="cms">${cmsList()}</div>`}</section>`;
};
const change = (id, patch) => { const was = store.content[id], next = { ...was, ...patch, at: new Date().toISOString() }; for (const k in next) if (next[k] === undefined) delete next[k]; return save('content', id, next); };
const star = async id => { const x = all().find(z => z.id === id), l = stars(); if (await change(id, { f: x.f ? 0 : (l.length ? l[l.length - 1].f : 0) + 1 })) toast(x.f ? t('أُزيل من المميز', 'Removed from featured') : t('يظهر الآن في الرئيسية', 'Now on the home page')); };
async function shrink(file) {
  if (!/^image\/(jpeg|png|webp)$/.test(file.type)) return file;
  const b = await createImageBitmap(file, { imageOrientation: 'from-image' }), s = Math.min(1, 1600 / Math.max(b.width, b.height)), c = document.createElement('canvas');
  c.width = b.width * s; c.height = b.height * s; const g = c.getContext('2d'); g.fillStyle = '#fff'; g.fillRect(0, 0, c.width, c.height); g.drawImage(b, 0, 0, c.width, c.height);
  return new Promise(r => c.toBlob(z => r(z || file), 'image/jpeg', .84));
}
function contentForm(id, kind, draft) {
  const x = id ? all().find(z => z.id === id) : { k: kind, c: kind === 'person' ? 'qa' : undefined, ph: [], d: iso(new Date()), hidden: false }; if (!x) return;
  const k = x.k, g = (n, d) => draft?.[n] ?? d ?? ''; let ph = draft?.ph || [...(x.ph || [])], file = draft?.file2 || '', busy = 0;
  ui.draft = { kind: 'content', id, nk: k, v: { ...draft } }; dlg.returnFocus = document.activeElement?.id; dlg.className = 'wide';
  const topics = topicsOf(k), P = k === 'person';
  dlg.innerHTML = `<h2 id="dlg-title">${id ? t('تعديل', 'Edit') : t('إضافة', 'Add')} ${L(TYPE[k])}</h2><form id="f">${field('f-t', P ? t('الاسم واللقب العلمي', 'Name (Arabic)') : k === 'ach' ? t('القسم أو المجال (اتركه فارغاً لترتيب الجامعة العام)', 'Department or field (leave empty for the overall place)') : t('العنوان', 'Title (Arabic)'), g('f-t', x.t), 'text', (k === 'ach' ? '' : 'required ') + 'maxlength="200" dir="rtl"')}${field('f-e', P ? t('الاسم بالإنكليزية', 'Name in English') : t('العنوان بالإنكليزية (اختياري)', 'Title in English (optional)'), g('f-e', x.e), 'text', 'maxlength="200" dir="ltr"')}<div class="pair"><label for="f-c">${P ? t('الشعبة أو الوحدة', 'Division or unit') : t('التصنيف', 'Category')}<select id="f-c">${Object.entries(topics).map(([c, n]) => `<option value="${c}" ${g('f-c', x.c) === c ? 'selected' : ''}>${L(n)}</option>`).join('')}</select></label>${P ? field('f-o', t('الترتيب', 'Order'), g('f-o', x.o ?? 20), 'number', 'min="1" max="99"') : k === 'ach' ? field('f-y', t('سنة الإصدار', 'Edition year'), g('f-y', x.y), 'text', 'required pattern="20[0-9]{2}" maxlength="4" inputmode="numeric"') : field('f-d', t('التاريخ', 'Date'), g('f-d', x.d?.length === 10 ? x.d : ''), 'date')}</div>
${k === 'act' ? `<label for="f-x">${t('النص (سطر فارغ بين الفقرات)', 'Text')}<textarea id="f-x" rows="8" dir="rtl">${h(g('f-x', paras(x).join('\n\n')))}</textarea></label>` : ''}${k === 'doc' ? field('f-y', t('العام أو رقم الإصدار', 'Year or version'), g('f-y', x.y), 'text', 'maxlength="30"') : ''}
${k === 'ach' ? achFields(x, g) : ''}${P ? field('f-r', t('الصفة أو المنصب', 'Role (Arabic)'), g('f-r', x.r), 'text', 'maxlength="120" dir="rtl"') + field('f-re', t('الصفة بالإنكليزية', 'Role in English'), g('f-re', x.re), 'text', 'maxlength="120" dir="ltr"') + field('f-m', t('البريد', 'Email'), g('f-m', x.m), 'email', 'dir="ltr"') : field('f-u', { act: t('رابط الخبر الأصلي', 'Original link'), video: t('رابط يوتيوب', 'YouTube link'), doc: t('رابط الملف', 'File link'), ach: t('رابط الدليل', 'Evidence link') }[k], g('f-u', x.u), 'url', 'dir="ltr" placeholder="https://"')}
${k !== 'doc' && k !== 'ach' ? `<div><b>${P ? t('الصورة الشخصية', 'Portrait') : k === 'video' ? t('صورة الغلاف', 'Cover image') : t('الصور، والأولى هي الغلاف', 'Photos, the first is the cover')}</b><div id="phs" class="phs"></div>${assets ? `<label class="btn" for="f-ph">${t('ارفع صوراً', 'Upload photos')}</label><input id="f-ph" type="file" accept="image/jpeg,image/png,image/webp" ${k === 'act' ? 'multiple' : ''} class="vh">` : ''}</div>` : ''}
${k !== 'act' && k !== 'ach' && !P && assets ? `<div><label class="btn" for="f-file">${k === 'video' ? t('أو ارفع ملف فيديو MP4', 'Or upload an MP4') : t('أو ارفع ملف PDF', 'Or upload a PDF')}</label><input id="f-file" type="file" accept="${k === 'video' ? 'video/mp4,video/webm' : 'application/pdf'}" class="vh"><small>${t('حتى 32 ميغابايت', 'Up to 32 MB')}</small></div>` : ''}<p id="f-msg" role="status"></p>
<div class="acts"><button class="gold" value="live">${t('احفظ وانشر', 'Save and publish')}</button><button value="draft">${t('احفظ دون نشر', 'Save without publishing')}</button><button type="button" data-close>${t('إلغاء', 'Cancel')}</button>${id && store.content[id] ? `<button type="button" data-del style="color:var(--bad)">${x.added ? t('احذف', 'Delete') : t('استعد الأصل', 'Restore original')}</button>` : ''}</div></form>`;
  const msg = m => $('#f-msg').textContent = m, keep = () => { if (ui.draft) Object.assign(ui.draft.v, { ph, file2: file }); };
  const paint = () => { if ($('#phs')) $('#phs').innerHTML = ph.map((p, i) => `<figure><img ${src(p)} alt="${t('صورة', 'Photo')} ${i + 1}"><button type="button" data-first="${i}" ${i ? '' : 'disabled'}>${i ? t('اجعلها الغلاف', 'Make cover') : t('الغلاف', 'Cover')}</button><button type="button" data-rm="${i}">${t('أزل', 'Remove')}</button></figure>`).join(''); keep(); };
  paint(); if (!dlg.open) dlg.showModal();
  $('#f').onclick = e => { const b = e.target.closest('[data-first],[data-rm]'); if (!b) return; if (b.dataset.rm) ph.splice(+b.dataset.rm, 1); else ph.unshift(...ph.splice(+b.dataset.first, 1)); paint(); };
  $('#f').oninput = e => { if (ui.draft && e.target.type !== 'file') ui.draft.v[e.target.id] = e.target.value; };
  const up = async (blob, form) => { const r = await assets.upload(blob); return r.id; };
  const pf = $('#f-ph'), ff = $('#f-file'), here = $('#f');
  if (pf) pf.onchange = async () => { const fs = [...pf.files]; busy++; let n = 0; for (const f of fs) { msg(t(`جارٍ رفع الصورة ${++n} من ${fs.length}…`, `Uploading photo ${n} of ${fs.length}…`)); try { const a = 'b:' + await up(await shrink(f)); if (!here.isConnected) return; k !== 'act' ? ph = [a] : ph.push(a); paint(); } catch (e) { busy--; pf.value = ''; return msg(e?.message || t('تعذر رفع الصورة. جرّب صورة أخرى.', 'The photo could not be uploaded.')); } } busy--; pf.value = ''; msg(t('اكتمل الرفع. احفظ لتثبيت الصور.', 'Upload complete. Save to keep the photos.')); };
  if (ff) ff.onchange = async () => { const f = ff.files[0]; if (!f) return; if (f.size > 32 * 1048576) return msg(t('الملف أكبر من 32 ميغابايت. ارفعه إلى يوتيوب أو موقع الجامعة وضع رابطه.', 'The file is over 32 MB. Host it elsewhere and paste its link.')); busy++; msg(t('جارٍ رفع الملف…', 'Uploading file…')); try { file = await up(f); if (!here.isConnected) return; keep(); msg(t(`رُفع الملف: ${f.name}`, `Uploaded: ${f.name}`)); } catch (e) { msg(e?.message || t('تعذر رفع الملف.', 'The file could not be uploaded.')); } busy--; ff.value = ''; };
  here.onsubmit = async e => {
    e.preventDefault(); if (busy) return msg(t('انتظر حتى يكتمل الرفع.', 'Wait for the upload to finish.'));
    const v = n => $('#' + n)?.value.trim() ?? '', u = v('f-u'); if (u && !/^https:\/\//.test(u)) return msg(t('يجب أن يبدأ الرابط بـ https://', 'The link must start with https://'));
    if (k !== 'act' && k !== 'ach' && !P && !u && !file && !x.vid && !x.asset) return msg(t('ضع رابطاً أو ارفع ملفاً.', 'Add a link or upload a file.'));
    const p = { k, t: v('f-t'), e: v('f-e'), c: v('f-c'), d: v('f-d') || x.d || '', u, ph, hidden: e.submitter?.value === 'draft' };
    if (k === 'act') { const nt = v('f-x').replace(/\n{2,}/g, '\n'); if (!id || nt !== paras(x).join('\n')) { p.x = nt; p.s = nt.split('\n')[0].slice(0, 190); } }
    if (P) Object.assign(p, { r: v('f-r'), re: v('f-re'), m: v('f-m'), o: +v('f-o') || 20 });
    if (k === 'ach') { Object.assign(p, { y: v('f-y'), d: v('f-y'), pr: v('f-pr'), gv: v('f-gv'), al: v('f-al'), w: v('f-w'), l: v('f-l'), v: v('f-v'), n: v('f-n'), ne: v('f-n') === x.n ? x.ne : '', nid: x.nid || '', ar: x.ar || 0, o: x.o ?? 99 }); if (!p.pr && !p.gv && !p.al && !p.w) return msg(t('اكتب مركزاً واحداً على الأقل.', 'Enter at least one place.')); if (p.v !== 'news' && !u && !p.nid) return msg(t('النتيجة الموثّقة تحتاج رابط دليل.', 'A confirmed result needs an evidence link.')); }
    if (k === 'doc') { p.y = v('f-y'); if (file) { p.asset = file; p.file = 'PDF'; } else if (u !== x.u) { p.asset = undefined; p.file = u.split(/[?#]/)[0].split('/').pop().slice(-30); } }
    if (k === 'video') { p.yt = (u.match(/(?:youtu\.be\/|v=|embed\/|shorts\/)([\w-]{11})/) || [])[1] || ''; if (file) p.vid = file; else if (u && u !== x.u) p.vid = undefined; if (id && p.yt !== x.yt) p.l = ''; }
    if (await change(id || 'n' + Date.now().toString(36), p)) { dlg.close(); toast(p.hidden ? t('حُفظ دون نشر', 'Saved, not published') : t('حُفظ ونُشر', 'Saved and published')); }
  };
  dlg.querySelector('[data-close]').onclick = () => dlg.close();
  const del = dlg.querySelector('[data-del]'); if (del) del.onclick = async () => { const old = store.content[id]; if (await save('content', id, null)) { dlg.close(); toast(x.added ? t('حُذف العنصر', 'Deleted') : t('عاد إلى الأصل', 'Original restored'), () => save('content', id, { ...old })); } };
}
const LEAD = ['نترك بصمة جودة في كل برنامج ومختبر وخدمة، لتعبر جامعة وارث الأنبياء (عليه السلام) حدود الممكن بتعليم معرفي أخلاقي.', 'We leave a mark of quality on every programme, laboratory and service, so the University of Warith Al-Anbiyaa can cross the limits of the possible through ethical, knowledge-based education.'];
const figures = () => store.site.home?.figs?.length === 4 ? store.site.home.figs : [['1', t('الأولى بين الجامعات الأهلية، خارج إقليم كردستان، في التايمز العربي 2027', 'first among private universities outside the Kurdistan Region, THE Arab 2027')], ['5', t('شهادات ISO سارية، أربع منها حتى تموز 2029', 'valid ISO certificates, four of them until July 2029')], ['6/96', t('كلية القانون من ست كليات معتمدة برامجياً بين 96 في العراق', 'Law is one of six accredited colleges among 96 in Iraq')], [String(shown('act').length || 159), t('نشاطاً موثقاً بالصور والمصدر', 'activities documented with photos and sources')]];

/* ---------- Shell ---------- */
let current = '';
const route = () => { const k = location.hash.slice(1); return k === 'news' ? 'activities' : k.startsWith('item-') ? 'item' : k.startsWith('series-') ? 'series' : pages[k] ? k : 'home'; };
function shell() {
  const r = route() === 'item' ? 'activities' : route() === 'series' ? 'rankings' : route(), on = k => r === k ? 'aria-current="page"' : '';
  document.documentElement.lang = lang; document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr'; document.body.classList.toggle('home', r === 'home');
  $('#skip').textContent = t('تخطَّ إلى المحتوى', 'Skip to content');
  $('#brandtext').innerHTML = `<b>${t('ضمان الجودة والأداء الجامعي', 'Quality Assurance and Performance')}</b><small>${t('جامعة وارث الأنبياء (عليه السلام)', 'University of Warith Al-Anbiyaa')}</small>`;
  $('#lang').textContent = t('EN', 'ع'); $('#lang').setAttribute('aria-label', t('English', 'العربية'));
  $('#find').innerHTML = ic('search'); $('#find').setAttribute('aria-label', t('بحث', 'Search')); $('#menu').innerHTML = ic('menu'); $('#menu').setAttribute('aria-label', t('القائمة', 'Menu')); $('#top').innerHTML = ic('up'); $('#top').setAttribute('aria-label', t('إلى الأعلى', 'Back to top'));
  $('#nav').innerHTML = [...NAV, ...(canEdit ? [['manage', ['لوحة التحكم', 'Control panel']]] : [])].map(([k, n, sub]) => sub ? `<div class="grp"><button aria-expanded="false" ${sub.some(z => z[0] === r) ? 'aria-current="true"' : ''}>${L(n)}${ic('down')}</button><div>${sub.map(z => `<a href="#${z[0]}" ${on(z[0])}>${L(z[1])}</a>`).join('')}</div></div>` : `<a href="#${k}" ${on(k)}>${L(n)}</a>`).join('');
  $('#nav').setAttribute('aria-label', t('القائمة الرئيسية', 'Main menu'));
  $('#foot').innerHTML = `<div class="band"><div><span class="logos"><img src="assets/ministry.png" alt="${t('وزارة التعليم العالي والبحث العلمي', 'Ministry of Higher Education')}"><img src="assets/shrine.png" alt="${t('العتبة الحسينية المقدسة', 'Imam Hussain Holy Shrine')}"><img src="assets/university.png" alt="${t('جامعة وارث الأنبياء', 'University of Warith Al-Anbiyaa')}"></span><h3>${t('قسم ضمان الجودة والأداء الجامعي', 'Quality Assurance and University Performance')}</h3><p>${t('جامعة وارث الأنبياء (عليه السلام)، كربلاء المقدسة، طريق بغداد – كربلاء، مقابل عمود 119.', 'University of Warith Al-Anbiyaa, Baghdad–Karbala road, opposite pillar 119, Karbala, Iraq.')}</p></div><div><h3>${t('تواصل', 'Contact')}</h3><ul><li><a href="mailto:qa@uowa.edu.iq"><bdi>qa@uowa.edu.iq</bdi></a></li><li><bdi>5751</bdi></li><li><a href="#team">${t('فريق العمل', 'Our team')}</a></li></ul></div><div><h3>${t('روابط', 'Links')}</h3><ul><li><a href="https://uowa.edu.iq/" target="_blank" rel="noopener">${t('موقع الجامعة', 'University site')}</a></li><li><a href="https://sustain.uowa.edu.iq/en" target="_blank" rel="noopener">${t('الاستدامة', 'Sustainability')}</a></li><li><a href="https://iru.mohesr.gov.iq/" target="_blank" rel="noopener">${t('التصنيف العراقي للجامعات', 'Iraqi University Ranking')}</a></li></ul></div></div><p class="copy">${t(`© ${new Date().getFullYear()} جامعة وارث الأنبياء (عليه السلام)، قسم ضمان الجودة والأداء الجامعي. آخر تحديث: كانون الأول 2026.`, `© ${new Date().getFullYear()} University of Warith Al-Anbiyaa, Quality Assurance and University Performance Department. Last updated: December 2026.`)}</p>`;
}
const shut = () => { document.body.classList.remove('open'); $('#menu').setAttribute('aria-expanded', false); document.querySelectorAll('.grp>button').forEach(b => b.setAttribute('aria-expanded', false)); };
$('#menu').onclick = () => { const o = document.body.classList.toggle('open'); $('#menu').setAttribute('aria-expanded', o); };
$('#nav').onclick = e => { const b = e.target.closest('.grp>button'); if (b) { const o = b.getAttribute('aria-expanded') === 'true'; if (innerWidth > 1120) shut(); b.setAttribute('aria-expanded', !o); } else if (e.target.closest('a')) shut(); };
document.addEventListener('click', e => { if (!e.target.closest('header')) shut(); });
$('header').addEventListener('keydown', e => { if (e.key === 'Escape') shut(); });
$('#find').onclick = finder; $('#top').onclick = () => scrollTo({ top: 0, behavior: still.matches ? 'auto' : 'smooth' });
/* ---------- Icons, people, services ---------- */
const ICON = { globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3.500 6 3.500 9s-.5 6-3.500 9c-3-3-3.500-6-3.500-9s.5-6 3.500-9"/>', search: '<circle cx="11" cy="11" r="7"/><path d="m16.5 16.5 5 5"/>', arrow: '<path d="M4 12h16M14 6l6 6-6 6"/>', back: '<path d="M20 12H4M10 6l-6 6 6 6"/>', out: '<path d="M7 17 17 7M8 7h9v9"/>', shield: '<path d="M12 3 4.5 6v6c0 4.6 3.2 7.9 7.5 9 4.300-1.100 7.500-4.400 7.500-9V6z"/><path d="m8.500 12 2.500 2.500 4.500-5"/>', chart: '<path d="M4 20h17M7 16v-5M12 16V6M17 16v-8"/>', flask: '<path d="M9 3h6M10 3v6l-5.500 9.500A1.700 1.700 0 0 0 6 21h12a1.700 1.700 0 0 0 1.500-2.500L14 9V3M7.500 15h9"/>', doc: '<path d="M6 3h8l5 5v13H6zM14 3v5h5M9 13h7M9 17h5"/>', users: '<circle cx="9" cy="8" r="3.500"/><path d="M2.500 20c0-3.600 2.900-6 6.500-6s6.500 2.400 6.500 6M16 4.800a3.500 3.500 0 0 1 0 6.400M18 14.500c2.200.8 3.500 2.900 3.500 5.500"/>', medal: '<circle cx="12" cy="15" r="6"/><path d="m8.500 10-3-7M15.500 10l3-7M10.500 14l1.800-1.200V18"/>', calendar: '<path d="M4 6h16v15H4zM4 11h16M8 3v5M16 3v5M8.500 15.500h3"/>', cap: '<path d="m2 9 10-5 10 5-10 5zM6 11.500V17c3.500 2.600 8.500 2.600 12 0v-5.500M22 9v6"/>', mail: '<path d="M3 6h18v13H3zM3 7l9 7 9-7"/>', copy: '<path d="M8 8h12v13H8zM16 8V3H4v13h4"/>', play: '<path d="M8 5v14l11-7z"/>', pause: '<path d="M8 5v14M16 5v14"/>', menu: '<path d="M4 7h16M4 12h16M4 17h16"/>', up: '<path d="M12 20V4M6 10l6-6 6 6"/>', photo: '<path d="M3 5h18v14H3zM3 16l5-5 4 4 3-3 6 5"/><circle cx="16" cy="9" r="1.500"/>', down: '<path d="m6 9 6 6 6-6"/>' };
const ic = n => `<svg class="ic ${n === 'arrow' || n === 'back' || n === 'out' ? 'dirn' : ''}" viewBox="0 0 24 24" aria-hidden="true">${ICON[n]}</svg>`;
const HERO = { 17387: 'hero/17387-0.webp', 17726: 'hero/17036-0.webp', 17510: 'hero/17510-0.webp', 16846: 'hero/16846-0.webp', 13737: 'hero/13737-0.webp', 14337: 'assets/campus-main.jpg', 14071: 'hero/14071-0.webp', 13805: 'hero/13805-0.webp' };
const slides = () => (stars().length ? stars() : shown('act')).slice(0, 8);
const people = () => shown('person').sort((a, b) => (a.o ?? 99) - (b.o ?? 99));
const role = x => h(lang === 'en' && x.re || x.r || '');
const mail = x => x.m ? `<a class="btn gold" href="mailto:${h(x.m)}">${ic('mail')}<bdi>${h(x.m)}</bdi></a><button data-mail="${h(x.m)}">${ic('copy')}${t('انسخ', 'Copy')}</button>` : '';
const org = () => `<div class="org"><div>${t('مساعد رئيس الجامعة للشؤون العلمية', 'Vice President for Scientific Affairs')}</div><div class="main">${t('قسم ضمان الجودة والأداء الجامعي', 'Quality Assurance and University Performance Department')}</div><ul>${DIVISIONS.map(d => `<li><b>${L(d.n)}</b>${d.u.map(u => `<span>${L(u)}</span>`).join('')}</li>`).join('')}</ul></div>`;
function person(id) {
  const x = all().find(z => z.id === id); if (!x) return; const u = UNIT[x.c] || UNIT.qa, near = shown('act').filter(z => z.c === u[3]).slice(0, 3);
  ui.draft = null; dlg.returnFocus = document.activeElement?.id; dlg.className = 'wide profile';
  dlg.innerHTML = `<div class="ptop"><span class="pf">${cover(x) ? `<img ${src(cover(x))} alt="">` : ic('users')}</span><div><h2 id="dlg-title">${name(x)}</h2><p class="role">${role(x)}</p><p class="acts">${mail(x)}</p></div></div><h3>${x.c === 'head' ? t('مهام القسم', 'Department duties') : t('مهام الشعبة أو الوحدة', 'Duties of the division or unit')}</h3><ul class="goals">${u[2].map(d => `<li>${L(d)}</li>`).join('')}</ul>${near.length ? `<h3>${t('أحدث ما نُشر في هذا المجال', 'Latest in this field')}</h3><ul class="mini">${near.map(z => `<li><a href="${link(z)}">${pic(z)}<span><b ${nameLang(z)}>${name(z)}</b><small>${when(z.d)}</small></span></a></li>`).join('')}</ul>` : ''}<p class="acts"><button data-close>${t('إغلاق', 'Close')}</button>${canEdit ? `<button data-pedit="${h(x.id)}">${t('تعديل البيانات', 'Edit details')}</button>` : ''}</p>`;
  dlg.querySelector('[data-close]').onclick = () => dlg.close();
  const b = dlg.querySelector('[data-pedit]'); if (b) b.onclick = () => { dlg.close(); contentForm(x.id); };
  dlg.showModal(); dlg.scrollTop = 0;
}
const copyMail = m => navigator.clipboard.writeText(m).then(() => toast(t('نُسخ العنوان', 'Address copied')), () => toast(m));
dlg.addEventListener('click', e => { const m = e.target.closest('[data-mail]'); if (m) copyMail(m.dataset.mail); });

/* ---------- Site-wide search ---------- */
const fd = $('#finder'); let hits = [], pick = 0;
function finder() {
  fd.setAttribute('aria-label', t('البحث في الموقع', 'Search the site'));
  fd.innerHTML = `<label class="fq" for="fq">${ic('search')}<input id="fq" type="search" autocomplete="off" role="combobox" aria-expanded="true" aria-controls="fr" placeholder="${t('اكتب كلمة: اعتماد، استمارة، مختبر…', 'Type a word: accreditation, form, lab…')}"></label><div id="fr" role="listbox"></div>`;
  find(''); if (!fd.open) fd.showModal(); $('#fq').focus();
}
function find(q) {
  const w = norm(q).split(/\s+/).filter(Boolean), ok = s => w.every(z => norm(s).includes(z)), g = [];
  const pg = NAV.flatMap(n => n[2] ? n[2] : [n]).filter(n => ok(n[1].join(' '))).map(n => ({ u: '#' + n[0], t: L(n[1]) }));
  if (w.length) { const c = (k, n) => shown(k).filter(x => ok([x.t, x.e, x.s, x.r, x.re, x.y, x.k === 'act' ? '' : topic(x)].join(' '))).slice(0, n);
    g.push([t('الفريق', 'Team'), c('person', 4).map(x => ({ p: x.id, t: name(x), s: role(x), i: cover(x) }))], [t('الأنشطة', 'Activities'), c('act', 6).map(x => ({ u: link(x), t: name(x), s: when(x.d), i: cover(x) }))], [t('الوثائق', 'Documents'), c('doc', 5).map(x => ({ u: link(x), t: name(x), s: topic(x) }))], [t('الفيديو', 'Videos'), c('video', 3).map(x => ({ u: link(x), t: name(x), s: x.l, i: cover(x) }))]); }
  g.push([t('الصفحات', 'Pages'), pg]); hits = g.flatMap(z => z[1]); pick = 0; let n = 0;
  $('#fr').innerHTML = g.filter(z => z[1].length).map(([a, l]) => `<h3>${a}</h3>${l.map(x => `<a role="option" id="h${n}" aria-selected="${!n}" data-h="${n++}" href="${x.u || '#team'}" ${x.u && x.u[0] !== '#' ? 'target="_blank" rel="noopener"' : ''}>${x.i ? `<img ${src(x.i)} alt="">` : ''}<span><b>${x.t}</b>${x.s ? `<small>${h(x.s)}</small>` : ''}</span></a>`).join('')}`).join('') || `<p class="empty">${t('لا نتائج. جرّب كلمة أقصر.', 'No results. Try a shorter word.')}</p>`;
}
fd.addEventListener('input', e => find(e.target.value));
fd.addEventListener('keydown', e => { const d = { ArrowDown: 1, ArrowUp: -1 }[e.key]; if (d && hits.length) { e.preventDefault(); $('#h' + pick)?.setAttribute('aria-selected', false); pick = (pick + d + hits.length) % hits.length; const a = $('#h' + pick); a.setAttribute('aria-selected', true); a.scrollIntoView({ block: 'nearest' }); $('#fq').setAttribute('aria-activedescendant', a.id); } if (e.key === 'Enter' && e.target.id === 'fq') { e.preventDefault(); $('#h' + pick)?.click(); } });
fd.addEventListener('click', e => { if (e.target === fd) return fd.close(); const a = e.target.closest('[data-h]'); if (!a) return; const x = hits[a.dataset.h]; if (x.p) e.preventDefault(); fd.close(); if (x.p) person(x.p); });
addEventListener('keydown', e => { if ((e.key === '/' && !/INPUT|TEXTAREA|SELECT/.test(e.target.tagName) || (e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') && !document.querySelector('dialog[open]')) { e.preventDefault(); finder(); } });

/* ---------- Motion: hero, counters, header ---------- */
const still = matchMedia('(prefers-reduced-motion:reduce)');
function slide(n) {
  const s = main.querySelectorAll('.slide'), b = main.querySelectorAll('[data-slide]'); if (!b.length) return; ui.hs = (n + s.length) % s.length;
  s.forEach((x, i) => { x.classList.toggle('on', i === ui.hs); x.inert = i !== ui.hs; }); b.forEach((x, i) => x.setAttribute('aria-current', i === ui.hs));
  main.querySelectorAll('.f-pic').forEach((x, i) => { x.classList.toggle('on', i === ui.hs); }); main.querySelectorAll('.f-doc').forEach(x => x.classList.toggle('on', +x.dataset.n === ui.hs));
  const k = b[ui.hs], r = k.parentElement; r.scrollTo({ left: k.offsetLeft - r.clientWidth / 2 + k.clientWidth / 2, behavior: still.matches ? 'auto' : 'smooth' });
}
setInterval(() => { const x = main.querySelector('.hero'); if (x && !ui.hp && !still.matches && !document.hidden && !x.matches(':hover,:focus-within') && scrollY < innerHeight * .8 && !document.querySelector('dialog[open]')) slide(ui.hs + 1); }, 7000);
let hx = null; main.addEventListener('pointerdown', e => hx = e.target.closest('.hero .slide') ? e.clientX : null); main.addEventListener('pointerup', e => { if (hx != null && Math.abs(e.clientX - hx) > 60) slide(ui.hs + (e.clientX > hx ? 1 : -1) * t(1, -1)); hx = null; });
const tally = new IntersectionObserver(l => l.forEach(e => { if (!e.isIntersecting) return; tally.unobserve(e.target); const el = e.target, v = el.dataset.count; if (still.matches || !/^\d+$/.test(v) || +v < 10) return; const t0 = performance.now(); const go = n => { const k = Math.min(1, (n - t0) / 1100); el.textContent = Math.round(v * (1 - (1 - k) ** 3)); if (k < 1 && el.isConnected) requestAnimationFrame(go); else el.textContent = v; }; requestAnimationFrame(go); }), { threshold: .6 });
const onScroll = () => { document.body.classList.toggle('down', scrollY > 40); $('#top').hidden = scrollY < 700; };
addEventListener('scroll', onScroll, { passive: true });

function member(id, up) {
  const s = main.querySelector('[data-rail="cast2"]')?.scrollLeft; ui.tm = id; draw(true); const b = document.getElementById('tm-' + id), r = b?.closest('.cast');
  if (r) { r.scrollLeft = s; r.scrollTo({ left: b.parentElement.offsetLeft - r.clientWidth / 2 + b.clientWidth / 2, behavior: still.matches ? 'auto' : 'smooth' }); }
  if (up) scrollTo({ top: 0, behavior: still.matches ? 'auto' : 'smooth' }); else b?.focus({ preventScroll: true });
}
/* Gold band behind the key word of each heading */
function mark(e) { if (e.querySelector('.key')) return; const n = e.firstChild; if (!n || n.nodeType !== 3) return; const w = n.data.trimEnd().split(' '), s = document.createElement('span'); s.className = 'key'; s.textContent = w.pop(); n.data = w.length ? w.join(' ') + ' ' : ''; n.after(s, e.childNodes.length > 1 ? ' ' : ''); }
function draw(move) {
  const r = route(), key = r === 'item' || r === 'series' ? location.hash : r, fresh = key !== current;
  if (!fresh && !move && r !== 'dashboard') return;
  if (!fresh && move === 'live' && !LIVE.includes(r)) return;
  const el = document.activeElement, id = main.contains(el) ? el.id : '', at = el?.selectionStart, y = scrollY, dirty = !fresh && move !== true && $('#siteform')?.dataset.dirty, sx = main.querySelector('.scroll:has(.mx)')?.scrollLeft;
  if (dirty) return;
  const rails = fresh ? [] : [...main.querySelectorAll('[data-rail]')].map(x => [x.dataset.rail, x.scrollLeft]);
  main.innerHTML = pages[r](); current = key; document.title = r === 'home' ? t('ضمان الجودة والأداء الجامعي | جامعة وارث الأنبياء', 'Quality Assurance | University of Warith Al-Anbiyaa') : (main.querySelector('h1')?.textContent || '') + t(' | ضمان الجودة، جامعة وارث الأنبياء', ' | Quality Assurance, University of Warith Al-Anbiyaa'); main.querySelectorAll('.lead3 h1,.head h1,.head h2,.rh h2,.band>h1,.shero h1').forEach(mark); document.body.classList.toggle('dark1', !!main.firstElementChild?.matches('.cine,.hero')); rails.forEach(([k, v]) => { const x = v && main.querySelector(`[data-rail="${k}"]`); if (x) x.scrollLeft = v; }); main.querySelectorAll('[data-count]').forEach(x => fresh ? tally.observe(x) : 0); onScroll();
  if (sx) { const s = main.querySelector('.scroll:has(.mx)'); if (s) s.scrollLeft = sx; }
  if (!fresh) { scrollTo(0, y); const f = id && document.getElementById(id); if (f) { f.focus({ preventScroll: true }); try { if (at != null) f.setSelectionRange(at, at); } catch (e) {} } }
}
addEventListener('hashchange', () => { if (location.hash === '#main-content') return; if (dlg.open) dlg.close(); if (fd.open) fd.close(); shut(); shell(); draw(true); scrollTo(0, 0); main.querySelector('h1')?.focus({ preventScroll: true }); });
$('#skip').onclick = e => { e.preventDefault(); main.focus(); main.scrollIntoView(); };
$('#lang').onclick = () => { lang = t('en', 'ar'); try { localStorage.setItem('qa-lang', lang); } catch (e) {} shell(); draw(true); };
main.addEventListener('click', e => {
  const b = e.target.closest('[data-tab],[data-edit],[data-copy],[data-kpi],[data-demo],[data-go],[data-show],[data-chip],[data-more],[data-mmore],[data-cmore],[data-photo],[data-album],[data-ctab],[data-vis],[data-star],[data-move],[data-bulk],[data-sitereset],[data-slide],[data-hero],[data-find],[data-jump],[data-place],[data-basis],[data-roll],[data-iy],[data-sk],[data-nc],[data-nmore],[data-yj],[data-toplace],[data-toreg],[data-sy],[data-rmore],[data-tm],[data-tmgo],[data-tstep],[data-need],[data-person],[data-mail]'); if (!b) return; const d = b.dataset, C = p => ui.cms = { ...cms(), ...p };
  if (d.go) ui.tab = d.go;
  else if (d.slide) slide(+d.slide);
  else if (d.hero) { if (d.hero === 'pause') { ui.hp = !ui.hp; b.textContent = ui.hp ? t('تشغيل', 'Play') : t('إيقاف', 'Pause'); main.querySelector('.f-bar').classList.toggle('off', ui.hp); } else slide(ui.hs + +d.hero); }
  else if ('find' in d) finder();
  else if ('need' in d) { ui.need = d.need; const f = NEEDS.find(n => n[0] === d.need), z = f && people().find(x => x.c === f[2]); if (z) ui.tm = z.id; draw(true); main.querySelector(`[data-need="${d.need}"]`).focus({ preventScroll: true }); }
  else if (d.person) person(d.person);
  else if (d.mail) copyMail(d.mail);
  else if (d.jump) { e.preventDefault(); $('#' + d.jump).scrollIntoView({ behavior: still.matches ? 'auto' : 'smooth' }); }
  else if ('place' in d) { ui.ap = d.place === 'all' || d.place === String(ui.ap) ? '' : d.place; if (d.place === 'all') ui.achy = ui.achl = ''; draw(true); main.querySelector(`[data-place="${d.place}"]`)?.focus({ preventScroll: true }); }
  else if (d.basis) { ui.ab = d.basis; ui.ap = ''; draw(true); main.querySelector(`[data-basis="${d.basis}"]`)?.focus({ preventScroll: true }); }
  else if (d.iy) { ui.iy = d.iy; draw(true); main.querySelector(`[data-iy="${d.iy}"]`)?.focus({ preventScroll: true }); }
  else if (d.sk) { ui.sk = d.sk; draw(true); main.querySelector(`[data-sk="${d.sk}"]`)?.focus({ preventScroll: true }); }
  else if ('nc' in d) { ui.nc = d.nc; ui.nn = 9; draw(true); main.querySelector(`[data-nc="${d.nc}"]`)?.focus({ preventScroll: true }); }
  else if ('nmore' in d) { ui.nn = (ui.nn || 9) + 9; draw(true); }
  else if (d.yj) { const r = main.querySelector('.track3'), y = document.getElementById('yr-' + d.yj); r.scrollBy({ left: (y.getBoundingClientRect().left - r.getBoundingClientRect().left) + (lang === 'ar' ? y.offsetWidth - r.clientWidth : 0) + t(1, -1) * Math.max(24, (innerWidth - 1280) / 2 + 24), behavior: still.matches ? 'auto' : 'smooth' }); }
  else if (d.toplace) { ui.ap = d.toplace; ui.achy = ui.achl = ''; }
  else if ('toreg' in d) setTimeout(() => $('#reg')?.scrollIntoView(), 80);
  else if (d.roll) { const [k, n] = d.roll.split(','), r = main.querySelector(`[data-rail="${k}"]`); r.scrollBy({ left: +n * t(-1, 1) * r.clientWidth * .8, behavior: still.matches ? 'auto' : 'smooth' }); }
  else if ('sy' in d) { ui.sy = d.sy; ui.rn = 12; draw(true); main.querySelector(`[data-sy="${d.sy}"]`)?.focus({ preventScroll: true }); }
  else if ('rmore' in d) { ui.rn = (ui.rn || 12) + 12; draw(true); }
  else if (d.tmgo) ui.tm = d.tmgo;
  else if (d.tm) member(d.tm, 'up' in d);
  else if (d.tstep) { const p = people(), k = p.findIndex(x => x.id === ui.tm); member(p[((k < 0 ? 0 : k) + +d.tstep + p.length) % p.length].id); main.querySelector(`[data-tstep="${d.tstep}"]`)?.focus({ preventScroll: true }); }
  else if (d.show === 'ach') present(achSlides());
  else if (d.show) present(slidesOf(d.show === 'stars' ? (stars().length ? stars() : shown('act').slice(0, 8)) : acts()));
  else if ('chip' in d) { ui.ac = d.chip; ui.an = 18; draw(true); main.querySelector(`[data-chip="${d.chip}"]`).focus({ preventScroll: true }); }
  else if ('more' in d) { ui.an = (ui.an || 18) + 18; $('#acts').innerHTML = actList(); }
  else if ('mmore' in d) { ui.mn = (ui.mn || 24) + 24; draw(true); }
  else if ('cmore' in d) { C({ n: cms().n + 25 }); $('#cms').innerHTML = cmsList(); }
  else if (d.photo) album(all().find(x => x.id === location.hash.slice(6)), +d.photo);
  else if (d.album) album(all().find(x => x.id === d.album), 0);
  else if (d.ctab) { picked.clear(); ui.cms = { ...cms(), k: d.ctab, c: '', st: '', q: '', n: 25 }; draw(true); $('#ct-' + d.ctab).focus(); }
  else if (d.vis) { const x = all().find(z => z.id === d.vis); change(x.id, { hidden: !x.hidden }).then(ok => ok && toast(x.hidden ? t('أصبح منشوراً', 'Now published') : t('أُخفي عن الزوار', 'Hidden from visitors'))); }
  else if (d.star) star(d.star);
  else if (d.move) { const [id, n] = d.move.split(','), l = stars(), i = l.findIndex(x => x.id === id), j = i + +n; if (l[j]) { l.splice(j, 0, l.splice(i, 1)[0]); l.forEach((x, k) => x.f !== k + 1 && change(x.id, { f: k + 1 })); } }
  else if (d.bulk) { const ids = [...picked]; picked.clear(); if (d.bulk === 'none') $('#cms').innerHTML = cmsList(); else Promise.all(ids.map(id => change(id, { hidden: d.bulk === 'hide' }))).then(r => toast(t(`تم تحديث ${r.filter(Boolean).length} عنصراً`, `${r.filter(Boolean).length} items updated`))); }
  else if ('sitereset' in d) { const old = store.site.home; save('site', 'home', null).then(ok => ok && toast(t('عاد النص الأصلي', 'Original restored'), () => save('site', 'home', { ...old }))); }
  else if (d.tab) { ui.tab = d.tab; draw(true); document.getElementById('tab-' + d.tab)?.focus(); }
  else if (d.edit === 'content') contentForm(d.id, d.new);
  else if (d.edit) openForm(d.edit, d.id);
  else if (d.copy) copy(d.copy);
  else if (d.kpi) openForm('kpi', d.kpi);
  else if ('demo' in d) { demo = !demo; draw(true); }
});
main.addEventListener('input', e => { if (e.target.id === 'q') { ui.q = e.target.value; $('#docs').innerHTML = docTable(); } if (e.target.id === 'aq') { ui.aq = e.target.value; ui.an = 18; $('#acts').innerHTML = actList(); } if (e.target.id === 'cq') { ui.cms = { ...cms(), q: e.target.value, n: 25 }; $('#cms').innerHTML = cmsList(); } if (e.target.form?.id === 'siteform') e.target.form.dataset.dirty = 1; });
main.addEventListener('change', e => {
  const s = e.target;
  if (s.id === 'cat') { ui.cat = s.value; $('#docs').innerHTML = docTable(); }
  if (s.id === 'achy' || s.id === 'achl') { ui[s.id] = s.value; draw(true); $('#' + s.id).focus({ preventScroll: true }); }
  if (s.id === 'ay') { ui.ay = s.value; ui.an = 18; $('#acts').innerHTML = actList(); }
  if (s.id === 'cc' || s.id === 'cs') { ui.cms = { ...cms(), [s.id === 'cc' ? 'c' : 'st']: s.value, n: 25 }; $('#cms').innerHTML = cmsList(); }
  if (s.dataset.pick) { s.checked ? picked.add(s.dataset.pick) : picked.delete(s.dataset.pick); $('#cms').innerHTML = cmsList(); document.getElementById(s.id)?.focus({ preventScroll: true }); }
  if (s.id === 'pickall') { cmsRows().slice(0, cms().n).forEach(x => s.checked ? picked.add(x.id) : picked.delete(x.id)); $('#cms').innerHTML = cmsList(); $('#pickall').focus(); }
  if (s.id === 'year') { ui.year = s.value; draw(true); }
  if (s.dataset.status) { const id = s.dataset.status, was = store.plan[id]; save('plan', id, { ...was, status: s.value, at: new Date().toISOString() }).then(ok => ok || draw(true)); }
});
main.addEventListener('submit', async e => {
  if (e.target.id !== 'siteform') return; e.preventDefault(); const v = n => $('#' + n).value.trim();
  delete e.target.dataset.dirty;
  if (await save('site', 'home', { notice: v('s-notice'), lead: v('s-lead'), figs: [0, 1, 2, 3].map(i => [v('s-n' + i), v('s-l' + i)]), at: new Date().toISOString() })) toast(t('حُفظت الصفحة الرئيسية', 'Home page saved'));
});
main.addEventListener('keydown', e => { if (e.target.dataset?.tm && !('up' in e.target.dataset)) { const n = { ArrowLeft: t(1, -1), ArrowRight: t(-1, 1) }[e.key]; if (n) { e.preventDefault(); const p = people(), k = p.findIndex(x => x.id === e.target.dataset.tm); return member(p[(k + n + p.length) % p.length].id); } } if (e.target.role !== 'tab' && e.target.getAttribute('role') !== 'tab') return; if (!e.target.dataset.tab) return; const k = Object.keys(TABS), step = { ArrowRight: t(-1, 1), ArrowLeft: t(1, -1) }[e.key]; if (step) { e.preventDefault(); $('#tab-' + k[(k.indexOf(ui.tab) + step + k.length) % k.length]).click(); } });

async function start(saved) {
  const { draft, ...rest } = saved || {}; Object.assign(ui, rest);
  shell(); draw(true); connect(); await loadLib();
  if (draft) draft.kind === 'content' ? contentForm(draft.id, draft.nk, draft.v) : openForm(draft.kind, draft.id, draft.v);
}
const hot = window.claude?.hot;
hot?.snapshot?.(() => JSON.parse(JSON.stringify(ui)));
hot?.ready ? hot.ready(start) : start(hot?.data);
}
