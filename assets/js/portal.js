/* Cortec Middle East — Partner Portal
   Front-end prototype built to the client's specification, in the site's
   design language. Sample data only; no live backend is wired yet.
   The previous Supabase-backed client portal is kept in portal-legacy.js. */
(function () {
'use strict';

var doc = document, html = doc.documentElement;
var LANG = html.lang === 'ar' ? 'ar' : 'en';
var ROOT = html.getAttribute('data-root') || '../';
var LROOT = html.getAttribute('data-lroot') || ROOT;
var mount = doc.getElementById('px');
if (!mount) return;

/* ------------------------------------------------------------- helpers */
function esc(s) {
  return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
    return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
  });
}
function el(id) { return doc.getElementById(id); }
function all(sel, ctx) { return Array.prototype.slice.call((ctx || mount).querySelectorAll(sel)); }

/* --------------------------------------------------------------- icons */
var P = {
  home: 'M3 10.5 12 3l9 7.5M5.5 9.3V20h13V9.3',
  book: 'M4 4.5h8.5a3 3 0 0 1 3 3V20a2.5 2.5 0 0 0-2.5-2H4zM20 4.5h-4.5v13.9',
  cap: 'M12 4 2.5 8.5 12 13l9.5-4.5zM6 10.6V16c0 1.5 2.7 3 6 3s6-1.5 6-3v-5.4',
  rise: 'M3 17.5 9.5 11l4 4L21 7.5M21 7.5h-5m5 0v5',
  tool: 'M14.5 3.8a4.5 4.5 0 0 0 5.7 5.7l-9.9 9.9a2.6 2.6 0 1 1-3.7-3.7z',
  art: 'M12 3a9 9 0 1 0 0 18c1.4 0 2-.9 2-1.8 0-1.6-1.4-1.9-1.4-3 0-.8.7-1.4 1.6-1.4H16a5 5 0 0 0 5-5c0-3.7-4-6.8-9-6.8M7.5 10.5h.01M10.5 7.5h.01M14.5 7.5h.01',
  chat: 'M20.5 12a7.5 7.5 0 0 1-10.9 6.7L4 20l1.3-5.1A7.5 7.5 0 1 1 20.5 12z',
  bars: 'M4 20V10m5 10V4m5 16v-7m5 7V8',
  bldg: 'M4 20V5.5A1.5 1.5 0 0 1 5.5 4h7A1.5 1.5 0 0 1 14 5.5V20M14 10h4.5A1.5 1.5 0 0 1 20 11.5V20M2.5 20h19M7 8h4M7 12h4M7 16h4',
  gear: 'M12 15.2a3.2 3.2 0 1 0 0-6.4 3.2 3.2 0 0 0 0 6.4z M19.3 14.5a1.5 1.5 0 0 0 .3 1.7l.1.1a1.8 1.8 0 1 1-2.6 2.6l-.1-.1a1.5 1.5 0 0 0-2.6 1.1v.3a1.8 1.8 0 1 1-3.6 0v-.2a1.5 1.5 0 0 0-2.6-1v-.1a1.8 1.8 0 1 1-2.6-2.6l.1-.1a1.5 1.5 0 0 0-1.1-2.6h-.3a1.8 1.8 0 1 1 0-3.6h.2a1.5 1.5 0 0 0 1-2.6l-.1-.1a1.8 1.8 0 1 1 2.6-2.6l.1.1a1.5 1.5 0 0 0 2.6-1.1v-.3a1.8 1.8 0 1 1 3.6 0v.2a1.5 1.5 0 0 0 2.6 1l.1-.1a1.8 1.8 0 1 1 2.6 2.6l-.1.1a1.5 1.5 0 0 0 1.1 2.6h.3a1.8 1.8 0 1 1 0 3.6h-.2a1.5 1.5 0 0 0-1.4.9z',
  bell: 'M18 8.5a6 6 0 1 0-12 0c0 6.4-2.5 8.2-2.5 8.2h17S18 14.9 18 8.5M13.7 20.5a2 2 0 0 1-3.4 0',
  srch: 'M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14zM20 20l-3.5-3.5',
  x: 'M6 6l12 12M18 6L6 18',
  chk: 'M4.5 12.5 9.5 17.5 19.5 6.5',
  dl: 'M12 3.5v11m0 0 4-4m-4 4-4-4M4.5 19.5h15',
  star: 'm12 3.8 2.5 5.2 5.7.8-4.1 4 1 5.7-5.1-2.7-5.1 2.7 1-5.7-4.1-4 5.7-.8z',
  play: 'M8 5.5v13l10-6.5z',
  file: 'M13.5 3.5H7a1.5 1.5 0 0 0-1.5 1.5v14A1.5 1.5 0 0 0 7 20.5h10a1.5 1.5 0 0 0 1.5-1.5V8.5zm0 0V8.5h5',
  plus: 'M12 5.5v13M5.5 12h13',
  arr: 'M5 12h14M13 6l6 6-6 6',
  clock: 'M12 20.5a8.5 8.5 0 1 0 0-17 8.5 8.5 0 0 0 0 17zM12 7.5V12l3 1.8'
};
function ico(n, s) {
  return '<svg aria-hidden="true" width="' + (s || 18) + '" height="' + (s || 18) +
    '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" ' +
    'stroke-linecap="round" stroke-linejoin="round"><path d="' + P[n] + '"/></svg>';
}

/* ================================================================ COPY */
var EN = {
  proto: 'Prototype for review. Every name, figure and document on these screens is sample data.',
  crumb: 'Partner Portal',
  h1a: 'Partner ', h1b: 'portal.',
  lead: 'The secure workspace for approved Cortec® Middle East partners. Learn, specify, deliver and grow with VpCI®, MCI® and CorroLogic® technologies — backed by Cortec technical experts.',
  feats: ['Knowledge Hub', 'Partner Academy', 'Opportunity Centre', 'Technical Support', 'Marketing Centre'],
  access: 'Access is by Cortec invitation only.',
  inviteOnly: 'Invitation-only access',
  signin: 'Partner sign in',
  signinP: 'Use the account from your invitation email.',
  email: 'Business email', pass: 'Password',
  previewAs: 'Preview as (prototype only)',
  rCSP: 'CSP Partner', rCIA: 'CIA Member', rADM: 'Cortec Admin',
  cont: 'Continue',
  mfaL: 'Verification code from your authenticator',
  verify: 'Verify and sign in',
  noteA: 'Access is by Cortec invitation only. Not a partner yet?',
  noteB: 'Request partnership',
  noteC: 'This is a prototype — any password and code will sign you in.',
  wsTag: 'Workspace', acTag: 'Account',
  nav: {
    home: 'Home', knowledge: 'Knowledge Hub', academy: 'Partner Academy',
    opps: 'Opportunities', support: 'Technical Support', marketing: 'Marketing Centre',
    community: 'Community', reports: 'Reports', org: 'My Organisation', admin: 'Admin Console'
  },
  srchPh: 'Search products, applications, documents…',
  notifs: 'Notifications', signout: 'Sign out', backSite: 'Back to website',
  // home
  welcome: 'Welcome back, ',
  kTix: 'Open support requests', kTrain: 'Training complete',
  kOpp: 'Active opportunities', kTier: 'Partner status · renews Mar 2027',
  regOpp: 'Register opportunity', askQ: 'Ask a technical question', kits: 'Campaign kits',
  rec: 'Recommended for you', viewAll: 'View all', tasks: 'My tasks',
  ann: 'Announcements from Cortec Middle East',
  resume: 'Resume', register: 'Register', updated: 'Updated', isNew: 'New', due: 'Due',
  recItems: [
    ['cap', 'VpCI® Equipment Preservation — Module 4', 'Partner Academy · 25 min · continue where you left off'],
    ['file', 'Hydrotesting Corrosion Protection — Method Statement v3.2', 'Updated 3 days ago · CSP only'],
    ['play', 'Technical webinar: Tank bottom protection with VpCI®', 'Live · 26 Nov 2026 · 11:00 GST'],
    ['star', 'Case study: Offshore rig layup preservation', 'Oil & Gas · ready for client presentations']
  ],
  taskItems: [
    ['Upload site photos — ADNOC tank farm', 'Due tomorrow', 1],
    ['Complete MCI® Concrete assessment', 'Due in 5 days', 0],
    ['Renew HSE compliance document', 'Due in 14 days', 0],
    ['Confirm attendees — Q4 partner meeting', 'Due in 10 days', 0]
  ],
  annItems: [
    ['g', 'Programme', 'Q4 Partner Meeting', 'agenda and registration now open.'],
    ['b', 'Product', 'EcoShield® update', 'new TDS and application guide published.'],
    ['a', 'Brand', 'New Cortec ME logo', 'updated brand pack available in the Marketing Centre.']
  ],
  // knowledge
  kSub: 'Approved, current technical and product resources. Every document shows its version, owner and access level.',
  kPh: 'Search resources…',
  kTech: 'All technologies', kInd: 'All industries', kType: 'All content types',
  inds: ['Oil & Gas', 'Construction', 'Power & Water', 'Manufacturing'],
  types: ['TDS', 'SDS', 'Method Statement', 'Case Study', 'Checklist', 'Presentation'],
  allP: 'All partners', cspOnly: 'CSP only', ciaOnly: 'CIA only',
  owner: 'Owner: Technical', download: 'Download', fav: 'Save to favourites',
  noDocs: 'No resources match your filters.',
  // academy
  aSub: 'Role-based learning paths, assessments and certificates.',
  completed: 'Completed', inProg: 'In progress', notStarted: 'Not started',
  review: 'Review', cont2: 'Continue', start: 'Start',
  pctDone: '% complete', modAssess: 'assessment and certificate',
  certT: 'Cortec Certified Applicator', certP: 'Level 1 · valid until 14 Mar 2027',
  certB: 'Download certificate', teamCert: 'Team certification status',
  valid: 'Valid', renew: 'Renew',
  teamRows: [['AH', 'Ahmed Hassan', 'Level 1 certified', 'g', 'Valid'],
             ['RK', 'Rahul Kumar', 'Level 1 in progress', 'a', '62%'],
             ['MS', 'Mona Saleh', 'Expires in 21 days', 'r', 'Renew']],
  // opportunities
  oTitle: 'Opportunity Centre',
  oSub: 'Register projects, confirm ownership and track Cortec support from qualification to outcome.',
  oCols: ['ID', 'Client / project', 'Industry', 'Application', 'Est. value', 'Stage', 'Updated'],
  stages: ['All', 'Submitted', 'Qualified', 'Proposal', 'Negotiation', 'Won'],
  // support
  sTitle: 'Technical Support', newReq: 'New request',
  sSub: 'Structured requests are routed to the right Cortec expert. Normal requests are triaged within one business day.',
  myReq: 'My requests', reqDetail: 'Request detail',
  pickReq: 'Select a request to see its timeline.',
  sCols: ['Ref', 'Subject', 'Urgency', 'Owner', 'Status'],
  steps: ['Captured', 'Triage', 'Collaborate', 'Resolve'],
  replyPh: 'Reply…', send: 'Send', attach: 'Attachment: Recommendation.pdf',
  sClosed: 'Closed',
  sQueued: 'Request received and queued for triage.',
  sAnswered: 'Thank you — recommendation and approved guidance attached. Please confirm site conditions.',
  // marketing
  mSub: 'Approved brand assets, campaign kits and co-branding requests.',
  mChips: ['All', 'Brand', 'Campaign kits', 'Presentations', 'Social'],
  assets: [
    ['LOGO PACK', 'var(--char-3)', 'Cortec ME logo pack 2026', 'PNG, SVG, EPS · partner usage rules'],
    ['CAMPAIGN', 'var(--green)', 'Layup and preservation campaign kit', 'Email, LinkedIn posts, flyer'],
    ['DECK', 'var(--green-d)', 'Oil & Gas solutions presentation', 'PPTX · 24 slides · editable'],
    ['SOCIAL', '#1b5480', 'MCI® concrete social templates', '8 LinkedIn and Instagram templates']
  ],
  coH: 'Request co-branded material',
  coP: 'Submit a request; Cortec marketing reviews and returns approved artwork within five business days.',
  coB: 'Start request',
  evH: 'Event support',
  evP: 'Request brochures, samples, roll-ups or a Cortec technical speaker for exhibitions and client seminars.',
  evB: 'Request support',
  // community
  cSub: 'Partner updates, expert sessions and questions answered by Cortec technical staff.',
  qa: 'Partner Q&A', postPh: 'Ask the partner community or Cortec experts…', post: 'Post',
  sessions: 'Upcoming expert sessions', join: 'Join', justNow: 'Just now · awaiting a Cortec expert',
  posts: [
    ['Rahul Kumar', 'CSP', 'Recommended dosage of VpCI®-649 for closed-loop cooling systems during a six-month layup?', 'Answered by Cortec Technical · 2 days ago · 4 replies'],
    ['Sara Al Mansoori', 'CIA', 'Has anyone used CorroLogic® Fogging for heat exchanger shells offshore? Looking for inspection intervals.', '5 days ago · 2 replies']
  ],
  sess: [['26', 'Tank bottom protection', 'Webinar · 26 Nov'],
         ['03', 'Concrete repair with MCI®', 'Workshop · 3 Dec · Dubai'],
         ['10', 'Q4 Partner Meeting', 'Hybrid · 10 Dec']],
  // reports
  rSub: "Your organisation's activity and programme performance for 2026.",
  rK: ['Opportunities registered', 'Projects won', 'Support triaged on time', 'Resources downloaded'],
  rC1: 'Opportunities registered by quarter', rC2: 'Training completion by user',
  // org
  orgSub: 'Profile, capabilities, users and compliance documents.',
  compProf: 'Company profile', save: 'Save',
  fCompany: 'Company', fType: 'Partner type', fTerr: 'Territory', fMgr: 'Partner manager',
  fCaps: 'Capabilities',
  caps: ['Equipment preservation', 'Hydrotesting', 'Tank protection', 'Concrete repair', 'NDT'],
  usersH: 'Users', invite: 'Invite user',
  uRows: [['AH', 'Ahmed Hassan', 'Partner manager · MFA on', 'g', 'Active'],
          ['RK', 'Rahul Kumar', 'Partner user · MFA on', 'g', 'Active'],
          ['OM', 'Omar Malik', 'Partner user', 'a', 'Pending']],
  compDocs: 'Compliance documents',
  cRows: [['Trade licence', 'Expires Jun 2027', 'g', 'Valid', 0],
          ['HSE certificate', 'Expires in 14 days', 'a', '', 1]],
  upload: 'Upload new',
  // admin
  adSub: 'Cortec only — partner approvals, content governance and audit.',
  adK: ['Active partner organisations', 'Pending approvals', 'Content items due for review', 'Monthly active partners'],
  reqs: 'Partnership requests', approve: 'Approve', decline: 'Decline',
  noReqs: 'No pending requests.',
  govQ: 'Content governance queue',
  govSteps: ['Draft', 'Technical review', 'Brand and legal', 'Publish'],
  govRows: [['PDF', 'VpCI®-337 Fogging Method v2', 'Owner: Technical · awaiting review'],
            ['PPT', 'Power & Water deck 2027', 'Owner: Marketing · awaiting review']],
  approved: 'Approved', audit: 'Recent audit log',
  auditRows: [['06:12', 'ahmed@gulfintegrity.ae', 'Downloaded Method Statement v3.2'],
              ['05:48', 'admin@cortec-me.com', 'Role change: Omar Malik to Partner user'],
              ['05:20', 'sara@ndtpro.com', 'Sign-in (MFA)']],
  // drawer
  drawer: [['chk', 'TR-1042 answered', 'Cortec Technical replied · 1h ago'],
           ['rise', 'OPP-218 ownership confirmed', 'Assigned to you · 4h ago'],
           ['file', 'Method Statement v3.2 published', 'Replaces v3.1 · yesterday']],
  // forms
  cancel: 'Cancel', submit: 'Submit',
  fOpp: 'Register an opportunity',
  fOppP: 'Cortec confirms ownership within two business days.',
  fName: 'Client / project name', fNamePh: 'e.g. Refinery shutdown preservation',
  fIndustry: 'Industry', fApp: 'Application', fVal: 'Estimated value (AED)',
  fDec: 'Expected decision', fSupport: 'Support needed from Cortec',
  fSupportPh: 'Technical recommendation, site visit, samples…',
  apps: ['Equipment preservation', 'Hydrotesting', 'Tank protection', 'Concrete repair'],
  fTix: 'New technical request',
  fTixP: 'The more detail you add, the faster it routes.',
  fSubj: 'Subject', fSubjPh: 'e.g. Preservation of an idle compressor',
  fAsset: 'Asset type', fUrg: 'Urgency',
  assetTypes: ['Tank', 'Pipeline', 'Rotating equipment', 'Concrete structure', 'Electrical'],
  urg: ['Normal', 'Urgent'],
  fCond: 'Condition and environment',
  fCondPh: 'Length of layup, humidity, current corrosion…',
  fFiles: 'Photos and documents',
  fCo: 'Co-branding request', fMat: 'Material type',
  mats: ['Brochure', 'Flyer', 'Presentation', 'Exhibition banner'],
  fPurp: 'Purpose and audience', fLogo: 'Your logo (vector)',
  fEv: 'Event support request', fEvName: 'Event name', fEvPh: 'e.g. ADIPEC 2026',
  fDate: 'Date', fLoc: 'Location', fNeed: 'Support needed',
  needs: ['Brochures', 'Samples', 'Roll-ups', 'Technical speaker'],
  fApply: 'Request partnership',
  fApplyP: 'Cortec Middle East reviews every request. Approved partners receive a secure invitation.',
  fCountry: 'Country', fInterest: 'Partner type of interest',
  interest: ['Channel Service Provider (CSP)', 'Cortec Integrity Alliance (CIA)'],
  fCore: 'Core capabilities', fCorePh: 'Preservation, NDT, coating, inspection…',
  // toasts
  tSignin: 'Signed in', tReg: ' registered — ownership check started',
  tSub: ' submitted — acknowledgement sent', tSaved: 'Profile saved',
  tFav: 'Saved to favourites', tDl: 'Downloaded: ', tRegd: 'Registered',
  tCert: 'Certificate downloaded (PDF)', tMod: 'Module completed',
  tCourse: 'Course completed — certificate issued', tTask: 'Task completed',
  tInv: 'Invitation request sent to Cortec for approval',
  tUp: 'Upload dialog opened', tReply: 'Reply sent', tPosted: 'Question posted',
  tAppr: ' approved — secure invitation sent', tDecl: ' declined',
  tGov: 'Moved to the brand and legal check',
  tCo: 'Request submitted to Cortec marketing',
  tApply: 'Request received — Cortec will be in touch',
  tProto: 'Prototype — this action is not wired to a backend yet'
};

var AR = {
  proto: 'نموذج أولي للمراجعة. جميع الأسماء والأرقام والمستندات في هذه الشاشات بيانات تجريبية.',
  crumb: 'بوابة الشركاء',
  h1a: 'بوابة ', h1b: 'الشركاء.',
  lead: 'مساحة العمل الآمنة لشركاء Cortec® الشرق الأوسط المعتمدين. تعلّم وحدّد المواصفات ونفّذ ونمِّ أعمالك مع تقنيات VpCI® وMCI® وCorroLogic® بدعم من خبراء Cortec الفنيين.',
  feats: ['مركز المعرفة', 'أكاديمية الشركاء', 'مركز الفرص', 'الدعم الفني', 'مركز التسويق'],
  access: 'الدخول بدعوة من Cortec فقط.',
  inviteOnly: 'الدخول بدعوة فقط',
  signin: 'تسجيل دخول الشركاء',
  signinP: 'استخدم الحساب الوارد في رسالة الدعوة.',
  email: 'بريد العمل', pass: 'كلمة المرور',
  previewAs: 'معاينة بصفة (للنموذج الأولي فقط)',
  rCSP: 'شريك CSP', rCIA: 'عضو CIA', rADM: 'مسؤول Cortec',
  cont: 'متابعة',
  mfaL: 'رمز التحقق من تطبيق المصادقة',
  verify: 'تحقّق وسجّل الدخول',
  noteA: 'الدخول بدعوة من Cortec فقط. لست شريكًا بعد؟',
  noteB: 'اطلب الشراكة',
  noteC: 'هذا نموذج أولي — أي كلمة مرور أو رمز سيسجّل دخولك.',
  wsTag: 'مساحة العمل', acTag: 'الحساب',
  nav: {
    home: 'الرئيسية', knowledge: 'مركز المعرفة', academy: 'أكاديمية الشركاء',
    opps: 'الفرص', support: 'الدعم الفني', marketing: 'مركز التسويق',
    community: 'المجتمع', reports: 'التقارير', org: 'مؤسستي', admin: 'لوحة الإدارة'
  },
  srchPh: 'ابحث في المنتجات والتطبيقات والمستندات…',
  notifs: 'الإشعارات', signout: 'تسجيل الخروج', backSite: 'العودة إلى الموقع',
  welcome: 'مرحبًا بعودتك، ',
  kTix: 'طلبات دعم مفتوحة', kTrain: 'نسبة إكمال التدريب',
  kOpp: 'فرص نشطة', kTier: 'حالة الشراكة · تتجدد مارس 2027',
  regOpp: 'تسجيل فرصة', askQ: 'اطرح سؤالًا فنيًا', kits: 'حِزم الحملات',
  rec: 'موصى به لك', viewAll: 'عرض الكل', tasks: 'مهامي',
  ann: 'إعلانات من Cortec الشرق الأوسط',
  resume: 'متابعة', register: 'سجّل', updated: 'محدَّث', isNew: 'جديد', due: 'مستحق',
  recItems: [
    ['cap', 'حفظ المعدات بتقنية VpCI® — الوحدة 4', 'أكاديمية الشركاء · 25 دقيقة · تابع من حيث توقفت'],
    ['file', 'الحماية من التآكل أثناء الاختبار الهيدروستاتيكي — بيان الطريقة v3.2', 'حُدِّث قبل 3 أيام · لشركاء CSP فقط'],
    ['play', 'ندوة فنية: حماية قاع الخزانات بتقنية VpCI®', 'مباشر · 26 نوفمبر 2026 · 11:00 بتوقيت الخليج'],
    ['star', 'دراسة حالة: حفظ منصة حفر بحرية أثناء التوقف', 'النفط والغاز · جاهزة لعروض العملاء']
  ],
  taskItems: [
    ['رفع صور الموقع — مزرعة خزانات أدنوك', 'مستحق غدًا', 1],
    ['إكمال تقييم MCI® للخرسانة', 'مستحق خلال 5 أيام', 0],
    ['تجديد مستند الامتثال للصحة والسلامة', 'مستحق خلال 14 يومًا', 0],
    ['تأكيد الحضور — اجتماع الشركاء للربع الرابع', 'مستحق خلال 10 أيام', 0]
  ],
  annItems: [
    ['g', 'البرنامج', 'اجتماع الشركاء للربع الرابع', 'جدول الأعمال والتسجيل متاحان الآن.'],
    ['b', 'المنتجات', 'تحديث EcoShield®', 'نُشرت صحيفة بيانات فنية ودليل تطبيق جديدان.'],
    ['a', 'الهوية', 'شعار Cortec ME الجديد', 'حزمة الهوية المحدَّثة متاحة في مركز التسويق.']
  ],
  kSub: 'موارد فنية ومنتجات معتمدة ومحدَّثة. كل مستند يوضّح إصداره ومالكه ومستوى الوصول إليه.',
  kPh: 'ابحث في الموارد…',
  kTech: 'جميع التقنيات', kInd: 'جميع القطاعات', kType: 'جميع أنواع المحتوى',
  inds: ['النفط والغاز', 'الإنشاءات', 'الطاقة والمياه', 'التصنيع'],
  types: ['صحيفة بيانات فنية', 'صحيفة بيانات السلامة', 'بيان طريقة', 'دراسة حالة', 'قائمة تحقق', 'عرض تقديمي'],
  allP: 'جميع الشركاء', cspOnly: 'لشركاء CSP فقط', ciaOnly: 'لأعضاء CIA فقط',
  owner: 'المالك: القسم الفني', download: 'تنزيل', fav: 'حفظ في المفضلة',
  noDocs: 'لا توجد موارد مطابقة لعوامل التصفية.',
  aSub: 'مسارات تعلّم حسب الدور، مع تقييمات وشهادات.',
  completed: 'مكتمل', inProg: 'قيد التقدم', notStarted: 'لم يبدأ',
  review: 'مراجعة', cont2: 'متابعة', start: 'ابدأ',
  pctDone: '٪ مكتمل', modAssess: 'تقييم وشهادة',
  certT: 'فنّي معتمد من Cortec', certP: 'المستوى 1 · سارية حتى 14 مارس 2027',
  certB: 'تنزيل الشهادة', teamCert: 'حالة شهادات الفريق',
  valid: 'سارية', renew: 'تجديد',
  teamRows: [['AH', 'أحمد حسن', 'معتمد المستوى 1', 'g', 'سارية'],
             ['RK', 'راهول كومار', 'المستوى 1 قيد التقدم', 'a', '62%'],
             ['MS', 'منى صالح', 'تنتهي خلال 21 يومًا', 'r', 'تجديد']],
  oTitle: 'مركز الفرص',
  oSub: 'سجّل المشاريع وأكّد ملكيتها وتابع دعم Cortec من التأهيل حتى النتيجة.',
  oCols: ['المعرّف', 'العميل / المشروع', 'القطاع', 'التطبيق', 'القيمة التقديرية', 'المرحلة', 'آخر تحديث'],
  stages: ['الكل', 'مُقدَّمة', 'مؤهَّلة', 'عرض سعر', 'تفاوض', 'مكتسبة'],
  sTitle: 'الدعم الفني', newReq: 'طلب جديد',
  sSub: 'تُوجَّه الطلبات المنظَّمة إلى خبير Cortec المختص. تُفرز الطلبات العادية خلال يوم عمل واحد.',
  myReq: 'طلباتي', reqDetail: 'تفاصيل الطلب',
  pickReq: 'اختر طلبًا لعرض مساره الزمني.',
  sCols: ['الرقم', 'الموضوع', 'الأولوية', 'المسؤول', 'الحالة'],
  steps: ['مُسجَّل', 'فرز', 'تعاون', 'حل'],
  replyPh: 'رد…', send: 'إرسال', attach: 'مرفق: Recommendation.pdf',
  sClosed: 'مغلق',
  sQueued: 'تم استلام الطلب وهو في انتظار الفرز.',
  sAnswered: 'شكرًا لك — مرفق التوصية والإرشادات المعتمدة. يُرجى تأكيد ظروف الموقع.',
  mSub: 'أصول الهوية المعتمدة وحِزم الحملات وطلبات العلامة المشتركة.',
  mChips: ['الكل', 'الهوية', 'حِزم الحملات', 'العروض التقديمية', 'التواصل الاجتماعي'],
  assets: [
    ['حزمة الشعار', 'var(--char-3)', 'حزمة شعار Cortec ME 2026', 'PNG وSVG وEPS · قواعد استخدام الشركاء'],
    ['حملة', 'var(--green)', 'حزمة حملة التوقف والحفظ', 'بريد إلكتروني، منشورات لينكدإن، منشور'],
    ['عرض', 'var(--green-d)', 'عرض حلول النفط والغاز', 'PPTX · 24 شريحة · قابل للتحرير'],
    ['اجتماعي', '#1b5480', 'قوالب MCI® للخرسانة على التواصل الاجتماعي', '8 قوالب لينكدإن وإنستغرام']
  ],
  coH: 'طلب مواد بعلامة مشتركة',
  coP: 'قدّم طلبًا؛ يراجعه قسم التسويق في Cortec ويعيد التصميم المعتمد خلال خمسة أيام عمل.',
  coB: 'ابدأ الطلب',
  evH: 'دعم الفعاليات',
  evP: 'اطلب كتيبات أو عينات أو لوحات عرض أو متحدثًا فنيًا من Cortec للمعارض وندوات العملاء.',
  evB: 'اطلب الدعم',
  cSub: 'تحديثات الشركاء وجلسات الخبراء وأسئلة يجيب عنها فريق Cortec الفني.',
  qa: 'أسئلة الشركاء', postPh: 'اسأل مجتمع الشركاء أو خبراء Cortec…', post: 'نشر',
  sessions: 'جلسات الخبراء القادمة', join: 'انضم', justNow: 'الآن · بانتظار خبير من Cortec',
  posts: [
    ['راهول كومار', 'CSP', 'ما الجرعة الموصى بها من VpCI®-649 لأنظمة التبريد المغلقة خلال توقف مدته ستة أشهر؟', 'أجاب عليه القسم الفني في Cortec · قبل يومين · 4 ردود'],
    ['سارة المنصوري', 'CIA', 'هل استخدم أحدكم CorroLogic® Fogging لأغلفة المبادلات الحرارية البحرية؟ أبحث عن فترات الفحص.', 'قبل 5 أيام · ردّان']
  ],
  sess: [['26', 'حماية قاع الخزانات', 'ندوة · 26 نوفمبر'],
         ['03', 'إصلاح الخرسانة بتقنية MCI®', 'ورشة · 3 ديسمبر · دبي'],
         ['10', 'اجتماع الشركاء للربع الرابع', 'حضوري وعن بُعد · 10 ديسمبر']],
  rSub: 'نشاط مؤسستك وأداء البرنامج لعام 2026.',
  rK: ['فرص مسجَّلة', 'مشاريع مكتسبة', 'طلبات دعم فُرزت في الوقت', 'موارد جرى تنزيلها'],
  rC1: 'الفرص المسجَّلة حسب الربع', rC2: 'إكمال التدريب حسب المستخدم',
  orgSub: 'الملف التعريفي والقدرات والمستخدمون ومستندات الامتثال.',
  compProf: 'الملف التعريفي للشركة', save: 'حفظ',
  fCompany: 'الشركة', fType: 'نوع الشراكة', fTerr: 'النطاق الجغرافي', fMgr: 'مدير الشراكة',
  fCaps: 'القدرات',
  caps: ['حفظ المعدات', 'الاختبار الهيدروستاتيكي', 'حماية الخزانات', 'إصلاح الخرسانة', 'الفحص غير الإتلافي'],
  usersH: 'المستخدمون', invite: 'دعوة مستخدم',
  uRows: [['AH', 'أحمد حسن', 'مدير الشراكة · المصادقة الثنائية مفعّلة', 'g', 'نشط'],
          ['RK', 'راهول كومار', 'مستخدم شريك · المصادقة الثنائية مفعّلة', 'g', 'نشط'],
          ['OM', 'عمر مالك', 'مستخدم شريك', 'a', 'قيد الانتظار']],
  compDocs: 'مستندات الامتثال',
  cRows: [['الرخصة التجارية', 'تنتهي يونيو 2027', 'g', 'سارية', 0],
          ['شهادة الصحة والسلامة', 'تنتهي خلال 14 يومًا', 'a', '', 1]],
  upload: 'رفع نسخة جديدة',
  adSub: 'لفريق Cortec فقط — اعتماد الشركاء وحوكمة المحتوى والتدقيق.',
  adK: ['مؤسسات شريكة نشطة', 'طلبات بانتظار الاعتماد', 'عناصر محتوى تستحق المراجعة', 'شركاء نشطون شهريًا'],
  reqs: 'طلبات الشراكة', approve: 'اعتماد', decline: 'رفض',
  noReqs: 'لا توجد طلبات معلّقة.',
  govQ: 'قائمة حوكمة المحتوى',
  govSteps: ['مسودة', 'مراجعة فنية', 'الهوية والشؤون القانونية', 'نشر'],
  govRows: [['PDF', 'طريقة التضبيب VpCI®-337 الإصدار 2', 'المالك: القسم الفني · بانتظار المراجعة'],
            ['PPT', 'عرض الطاقة والمياه 2027', 'المالك: التسويق · بانتظار المراجعة']],
  approved: 'معتمد', audit: 'سجل التدقيق الأخير',
  auditRows: [['06:12', 'ahmed@gulfintegrity.ae', 'نزّل بيان الطريقة v3.2'],
              ['05:48', 'admin@cortec-me.com', 'تغيير دور: عمر مالك إلى مستخدم شريك'],
              ['05:20', 'sara@ndtpro.com', 'تسجيل دخول (مصادقة ثنائية)']],
  drawer: [['chk', 'تم الرد على TR-1042', 'رد القسم الفني في Cortec · قبل ساعة'],
           ['rise', 'تأكيد ملكية OPP-218', 'أُسندت إليك · قبل 4 ساعات'],
           ['file', 'نُشر بيان الطريقة v3.2', 'يحل محل v3.1 · أمس']],
  cancel: 'إلغاء', submit: 'إرسال',
  fOpp: 'تسجيل فرصة',
  fOppP: 'تؤكّد Cortec الملكية خلال يومَي عمل.',
  fName: 'اسم العميل / المشروع', fNamePh: 'مثال: حفظ مصفاة أثناء التوقف',
  fIndustry: 'القطاع', fApp: 'التطبيق', fVal: 'القيمة التقديرية (درهم)',
  fDec: 'موعد القرار المتوقع', fSupport: 'الدعم المطلوب من Cortec',
  fSupportPh: 'توصية فنية، زيارة موقع، عينات…',
  apps: ['حفظ المعدات', 'الاختبار الهيدروستاتيكي', 'حماية الخزانات', 'إصلاح الخرسانة'],
  fTix: 'طلب فني جديد',
  fTixP: 'كلما زادت التفاصيل، كان التوجيه أسرع.',
  fSubj: 'الموضوع', fSubjPh: 'مثال: حفظ ضاغط متوقف عن العمل',
  fAsset: 'نوع الأصل', fUrg: 'الأولوية',
  assetTypes: ['خزان', 'خط أنابيب', 'معدات دوّارة', 'منشأة خرسانية', 'معدات كهربائية'],
  urg: ['عادي', 'عاجل'],
  fCond: 'الحالة والبيئة',
  fCondPh: 'مدة التوقف، الرطوبة، التآكل الحالي…',
  fFiles: 'الصور والمستندات',
  fCo: 'طلب علامة مشتركة', fMat: 'نوع المادة',
  mats: ['كتيب', 'منشور', 'عرض تقديمي', 'لوحة معرض'],
  fPurp: 'الغرض والجمهور', fLogo: 'شعارك (ملف متجهي)',
  fEv: 'طلب دعم فعالية', fEvName: 'اسم الفعالية', fEvPh: 'مثال: أديبك 2026',
  fDate: 'التاريخ', fLoc: 'الموقع', fNeed: 'الدعم المطلوب',
  needs: ['كتيبات', 'عينات', 'لوحات عرض', 'متحدث فني'],
  fApply: 'طلب الشراكة',
  fApplyP: 'تراجع Cortec الشرق الأوسط كل طلب. يتلقى الشركاء المعتمدون دعوة آمنة.',
  fCountry: 'الدولة', fInterest: 'نوع الشراكة المطلوب',
  interest: ['مزوّد خدمة معتمد (CSP)', 'تحالف Cortec للسلامة الهيكلية (CIA)'],
  fCore: 'القدرات الأساسية', fCorePh: 'الحفظ، الفحص غير الإتلافي، الطلاء، التفتيش…',
  tSignin: 'تم تسجيل الدخول', tReg: ' سُجِّلت — بدأ التحقق من الملكية',
  tSub: ' أُرسل — تم إرسال إشعار بالاستلام', tSaved: 'تم حفظ الملف التعريفي',
  tFav: 'حُفظ في المفضلة', tDl: 'تم التنزيل: ', tRegd: 'تم التسجيل',
  tCert: 'تم تنزيل الشهادة (PDF)', tMod: 'اكتملت الوحدة',
  tCourse: 'اكتملت الدورة — أُصدرت الشهادة', tTask: 'اكتملت المهمة',
  tInv: 'أُرسل طلب الدعوة إلى Cortec للاعتماد',
  tUp: 'فُتحت نافذة الرفع', tReply: 'أُرسل الرد', tPosted: 'نُشر السؤال',
  tAppr: ' معتمد — أُرسلت دعوة آمنة', tDecl: ' مرفوض',
  tGov: 'انتقل إلى مراجعة الهوية والشؤون القانونية',
  tCo: 'أُرسل الطلب إلى قسم التسويق في Cortec',
  tApply: 'تم استلام الطلب — ستتواصل معك Cortec',
  tProto: 'نموذج أولي — هذا الإجراء غير موصول بخادم بعد'
};

var T = LANG === 'ar' ? AR : EN;

/* ----------------------------------------------------------- shared data
   Product names, references and people stay as-is in both languages —
   that is how they would arrive from a real system. */
var TECHS = ['VpCI®', 'MCI®', 'CorroLogic®', 'EcoLine®'];

function docSet() {
  var d = T === AR ? [
    ['دليل تطبيق التضبيب VpCI®-337', 0, 0, 2, 'تضبيب الفراغات المغلقة والخزانات وخطوط الأنابيب خطوة بخطوة للتوقف طويل الأمد.', 'v2.1', 0],
    ['الحماية من التآكل أثناء الاختبار الهيدروستاتيكي', 0, 0, 2, 'الطريقة المعتمدة لإضافة VpCI® إلى مياه الاختبار والحفظ بعد التصريف.', 'v3.2', 1],
    ['صحيفة البيانات الفنية MCI®-2005', 1, 1, 0, 'خصائص الإضافة والجرعات وبيانات الأداء للخرسانة المسلّحة.', '2026', 0],
    ['صحيفة بيانات السلامة MCI®-2020', 1, 1, 1, 'معلومات التداول والتخزين والسلامة.', '2026', 0],
    ['حفظ منصة حفر بحرية أثناء التوقف', 0, 0, 3, 'برنامج حفظ كامل للمنصة يشمل المحركات والرافعات والأنظمة الكهربائية والأنابيب.', '2026', 0],
    ['قائمة تحقق حماية قاع الخزانات', 2, 0, 4, 'قائمة تحقق لمسح الموقع والتركيب والمراقبة لقيعان الخزانات الأرضية.', 'v1.4', 1],
    ['حقيبة تقييم سلامة الأصول', 2, 2, 4, 'دليل تشخيصي قائم على الفحص لتحديد فرص الحفظ بتقنية VpCI®.', 'v1.0', 2],
    ['توقف أنظمة الغلايات ومياه التبريد', 0, 2, 5, 'عرض جاهز للعملاء عن التوقف الرطب والجاف وإعادة التشغيل لأنظمة المياه.', '2026', 0],
    ['مانعات الصدأ الحيوية EcoLine®', 3, 3, 5, 'مجموعة مستدامة من مانعات الصدأ للقطع والمعدات.', '2026', 0]
  ] : [
    ['VpCI®-337 Fogging Application Guide', 0, 0, 2, 'Step-by-step fogging of enclosed voids, tanks and pipelines for long-term layup.', 'v2.1', 0],
    ['Hydrotesting Corrosion Protection', 0, 0, 2, 'Approved method for adding VpCI® to hydrotest water and preserving after draining.', 'v3.2', 1],
    ['MCI®-2005 Technical Data Sheet', 1, 1, 0, 'Admixture properties, dosage and performance data for reinforced concrete.', '2026', 0],
    ['MCI®-2020 Safety Data Sheet', 1, 1, 1, 'Handling, storage and safety information.', '2026', 0],
    ['Offshore Rig Layup Preservation', 0, 0, 3, 'Full-rig preservation programme covering engines, cranes, electrical and pipework.', '2026', 0],
    ['Tank Bottom Protection Checklist', 2, 0, 4, 'Site survey, installation and monitoring checklist for aboveground storage tank bottoms.', 'v1.4', 1],
    ['Asset Integrity Assessment Toolkit', 2, 2, 4, 'Inspection-led diagnostic guide to identify VpCI® preservation opportunities.', 'v1.0', 2],
    ['Boiler and Cooling Water Layup', 0, 2, 5, 'Client-ready deck on wet and dry layup and startup of water systems.', '2026', 0],
    ['EcoLine® Bio-based Rust Preventives', 3, 3, 5, 'Sustainable rust preventive range for parts and equipment.', '2026', 0]
  ];
  return d.map(function (r) {
    return { t: r[0], tech: TECHS[r[1]], ind: T.inds[r[2]], type: T.types[r[3]], d: r[4], v: r[5], a: r[6] };
  });
}

function oppSet() {
  var n = T === AR ? [
    'حفظ مزرعة خزانات — الرويس', 'توقف توربين — محطة طاقة',
    'اختبار هيدروستاتيكي لخط أنابيب — صحار', 'إصلاح خرسانة رصيف بحري', 'حفظ رافعة بحرية'
  ] : [
    'Tank farm preservation — Ruwais', 'Turbine layup — power station',
    'Pipeline hydrotest — Sohar', 'Jetty concrete repair', 'Offshore crane preservation'
  ];
  var u = T === AR ? ['اليوم', 'قبل يومين', 'قبل أسبوع', 'قبل أسبوع', 'قبل شهر']
                   : ['Today', '2 days ago', '1 week ago', '1 week ago', '1 month ago'];
  var v = ['420,000', '185,000', '96,000', '260,000', '140,000'];
  var ind = [0, 2, 0, 1, 0], app = [2, 0, 1, 3, 0], st = [2, 3, 4, 1, 5];
  return ['OPP-218', 'OPP-214', 'OPP-207', 'OPP-199', 'OPP-180'].map(function (id, i) {
    return { id: id, c: n[i], i: T.inds[ind[i]], a: T.apps[app[i]], v: v[i], s: T.stages[st[i]], u: u[i] };
  });
}

function tixSet() {
  var s = T === AR ? [
    'جرعة VpCI-649 لتوقف مدته ستة أشهر',
    'توافق الطلاء مع الفولاذ المجلفن',
    'دعم مسح موقعي — المبادلات الحرارية'
  ] : [
    'VpCI-649 dosage for a six-month layup',
    'Coating compatibility on galvanised steel',
    'Site survey support — heat exchangers'
  ];
  var o = T === AR ? ['القسم الفني في Cortec', 'القسم الفني في Cortec', 'هندسة الموقع']
                   : ['Cortec Technical', 'Cortec Technical', 'Field Engineering'];
  var st = T === AR ? ['تم الرد', 'قيد المعالجة', 'مغلق'] : ['Answered', 'In progress', 'Closed'];
  return [
    { r: 'TR-1042', s: s[0], u: T.urg[0], o: o[0], st: st[0] },
    { r: 'TR-1039', s: s[1], u: T.urg[1], o: o[1], st: st[1] },
    { r: 'TR-1021', s: s[2], u: T.urg[0], o: o[2], st: st[2] }
  ];
}

var COURSES = T === AR ? {
  CSP: [['أساسيات انضمام CSP', '6 وحدات', 100], ['حفظ المعدات بتقنية VpCI®', '8 وحدات', 62],
        ['الاختبار الهيدروستاتيكي وحماية الأنابيب', '5 وحدات', 40], ['إصلاح الخرسانة بتقنية MCI®', '6 وحدات', 0]],
  CIA: [['أساسيات انضمام CIA', '5 وحدات', 100], ['تشخيص التآكل لحلول VpCI®', '6 وحدات', 55],
        ['كتابة مواصفات الحفظ', '4 وحدات', 10], ['سلامة الأصول وCorroLogic®', '5 وحدات', 0]],
  ADMIN: [['إدارة البوابة', '3 وحدات', 100], ['حوكمة المحتوى', 'وحدتان', 50]]
} : {
  CSP: [['CSP Onboarding Foundations', '6 modules', 100], ['VpCI® Equipment Preservation', '8 modules', 62],
        ['Hydrotesting and Pipeline Protection', '5 modules', 40], ['MCI® Concrete Repair', '6 modules', 0]],
  CIA: [['CIA Onboarding Foundations', '5 modules', 100], ['Diagnosing Corrosion for VpCI® Solutions', '6 modules', 55],
        ['Writing Preservation Specifications', '4 modules', 10], ['Asset Integrity and CorroLogic®', '5 modules', 0]],
  ADMIN: [['Portal Administration', '3 modules', 100], ['Content Governance', '2 modules', 50]]
};

var WHO = T === AR ? {
  CSP: ['أحمد حسن', 'AH', 'شركة الخليج للسلامة الهيكلية', 'مزوّد خدمة معتمد · الإمارات وعُمان', 'CSP · ذهبي', 'محتوى مُصفّى حسب دورك'],
  CIA: ['سارة المنصوري', 'SM', 'NDT Pro للتفتيش', 'عضو تحالف Cortec للسلامة · السعودية', 'عضو CIA', 'محتوى مُصفّى حسب دورك'],
  ADMIN: ['مسؤول Cortec', 'CA', 'فريق Cortec الشرق الأوسط', 'عرض مسؤول البوابة', 'مسؤول Cortec', 'صلاحية حوكمة كاملة']
} : {
  CSP: ['Ahmed Hassan', 'AH', 'Gulf Integrity Services', 'Certified Channel Service Provider · UAE and Oman', 'CSP · Gold', 'Content filtered for your role'],
  CIA: ['Sara Al Mansoori', 'SM', 'NDT Pro Inspection', 'Cortec Integrity Alliance member · KSA', 'CIA Member', 'Content filtered for your role'],
  ADMIN: ['Cortec Admin', 'CA', 'Cortec Middle East team', 'Portal administrator view', 'Cortec Admin', 'Full governance access']
};

var PARTNER_TYPE = T === AR
  ? { CSP: 'مزوّد خدمة معتمد', CIA: 'تحالف Cortec للسلامة الهيكلية', ADMIN: 'فريق Cortec' }
  : { CSP: 'Channel Service Provider', CIA: 'Cortec Integrity Alliance', ADMIN: 'Cortec team' };

/* ---------------------------------------------------------------- state */
var S = {
  role: 'CSP', page: 'home', oppFilter: 0, tixOpen: -1,
  docs: [], opps: [], tix: [],
  courses: null,
  apps: T === AR
    ? [['NDT Pro Services', 'CIA', 'السعودية'], ['Blue Coast Marine', 'CSP', 'قطر'], ['Delta Preservation', 'CSP', 'البحرين']]
    : [['NDT Pro Services', 'CIA', 'KSA'], ['Blue Coast Marine', 'CSP', 'Qatar'], ['Delta Preservation', 'CSP', 'Bahrain']],
  posts: T.posts.slice(),
  query: ''
};

/* ---------------------------------------------------------------- toast */
var toastEl = doc.getElementById('toast');
var toastTimer;
function toast(msg) {
  if (!toastEl) return;
  toastEl.textContent = msg;
  toastEl.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(function () { toastEl.classList.remove('show'); }, 3200);
}

/* ================================================================ VIEWS */

function authHTML() {
  var other = LANG === 'en' ? ROOT + 'ar/portal/' : ROOT + 'portal/';
  return '' +
  '<section class="px-auth">' +
    '<div class="px-proto">' + esc(T.proto) + '</div>' +
    '<div class="px-auth__g">' +

      '<div class="px-auth__l">' +
        '<a class="px-logo" href="' + LROOT + '" aria-label="Cortec Middle East">' +
          '<svg viewBox="0 0 186.24 38.65" role="img" aria-label="Cortec Middle East">' +
          '<use href="' + ROOT + 'assets/img/sprite.svg#lg"></use></svg></a>' +
        '<div>' +
          '<h1>' + esc(T.h1a) + '<b>' + esc(T.h1b) + '</b></h1>' +
          '<p>' + esc(T.lead) + '</p>' +
          '<div class="px-feat">' + T.feats.map(function (f) {
            return '<span>' + esc(f) + '</span>';
          }).join('') + '</div>' +
        '</div>' +
        '<div class="px-auth__foot">' +
          '<span><span class="ltr">partners.cortec-me.com</span> · ' + esc(T.inviteOnly) + '</span>' +
          '<span class="px-auth__links">' +
            '<a class="px-back" href="' + LROOT + '">' + esc(T.backSite) + ico('arr', 14) + '</a>' +
            '<a href="' + other + '" hreflang="' + (LANG === 'en' ? 'ar' : 'en') + '" ' +
              'lang="' + (LANG === 'en' ? 'ar' : 'en') + '">' +
              (LANG === 'en' ? 'العربية' : 'English') + '</a>' +
          '</span>' +
        '</div>' +
      '</div>' +

      '<div class="px-auth__r"><div class="px-signin">' +
        '<h2>' + esc(T.signin) + '</h2>' +
        '<p>' + esc(T.signinP) + '</p>' +
        '<label class="fieldlab" for="pxEmail">' + esc(T.email) + '</label>' +
        '<input id="pxEmail" type="email" autocomplete="username" value="ahmed@gulfintegrity.ae">' +
        '<label class="fieldlab" for="pxPass">' + esc(T.pass) + '</label>' +
        '<input id="pxPass" type="password" autocomplete="current-password">' +
        '<label class="fieldlab" id="pxRoleL">' + esc(T.previewAs) + '</label>' +
        '<div class="px-roles" role="group" aria-labelledby="pxRoleL">' +
          '<button type="button" class="px-role on" data-role="CSP">' + esc(T.rCSP) + '</button>' +
          '<button type="button" class="px-role" data-role="CIA">' + esc(T.rCIA) + '</button>' +
          '<button type="button" class="px-role" data-role="ADMIN">' + esc(T.rADM) + '</button>' +
        '</div>' +
        '<button type="button" class="px-b w" id="pxCont" style="margin-top:22px">' + esc(T.cont) + '</button>' +
        '<div class="px-mfa" id="pxMfa">' +
          '<label class="fieldlab" for="pxCode">' + esc(T.mfaL) + '</label>' +
          '<input id="pxCode" class="px-code" type="text" inputmode="numeric" autocomplete="one-time-code" maxlength="7">' +
          '<button type="button" class="px-b w" id="pxGo" style="margin-top:14px">' + esc(T.verify) + '</button>' +
        '</div>' +
        '<div class="px-note">' + esc(T.noteA) + ' <a href="#" data-modal="apply">' + esc(T.noteB) + '</a>' +
          '<em>' + esc(T.noteC) + '</em></div>' +
      '</div></div>' +

    '</div>' +
  '</section>';
}

var NAVS = [
  ['home', 'home', 1], ['knowledge', 'book', 1], ['academy', 'cap', 1], ['opps', 'rise', 1],
  ['support', 'tool', 1], ['marketing', 'art', 1], ['community', 'chat', 1],
  ['reports', 'bars', 2], ['org', 'bldg', 2], ['admin', 'gear', 3]
];

function navHTML(mobile) {
  var out = '', grp = 0;
  NAVS.forEach(function (n) {
    if (n[2] === 3 && S.role !== 'ADMIN') return;
    if (!mobile && n[2] !== grp) {
      grp = n[2];
      out += '<span class="tag">' + esc(grp === 1 ? T.wsTag : T.acTag) + '</span>';
    }
    out += '<button type="button" class="px-nav' + (S.page === n[0] ? ' on' : '') + '" data-go="' + n[0] + '">' +
      ico(n[1]) + '<span>' + esc(T.nav[n[0]]) + '</span></button>';
  });
  return out;
}

function appHTML() {
  var w = WHO[S.role];
  return '' +
  '<div class="px-proto">' + esc(T.proto) + '</div>' +
  '<div class="px-app">' +
    '<div class="px-bar"><div class="px-bar__in">' +
      '<div class="px-srch">' + ico('srch', 17) +
        '<input id="pxSearch" type="search" autocomplete="off" aria-label="' + esc(T.srchPh) + '" placeholder="' + esc(T.srchPh) + '">' +
      '</div>' +
      '<div class="px-bar__act">' +
        '<button type="button" class="px-bell" id="pxBell" aria-label="' + esc(T.notifs) + '">' +
          ico('bell') + '<b id="pxN">3</b></button>' +
        '<div class="px-who"><span class="px-av">' + esc(w[1]) + '</span><b>' + esc(w[0]) + '</b></div>' +
        '<button type="button" class="px-out" id="pxOut">' + esc(T.signout) + '</button>' +
      '</div>' +
    '</div></div>' +
    '<nav class="px-mobnav" aria-label="' + esc(T.crumb) + '"><div class="px-mobnav__in" id="pxMobNav">' + navHTML(1) + '</div></nav>' +
    '<div class="px-wrap"><div class="px-grid">' +
      '<aside class="px-side"><nav aria-label="' + esc(T.crumb) + '" id="pxSideNav">' + navHTML(0) + '</nav>' +
        '<div class="px-badge"><b>' + esc(w[4]) + '</b>' + esc(w[5]) + '</div>' +
        '<a class="px-nav" href="' + LROOT + '" style="margin-top:14px">' + ico('arr') + '<span>' + esc(T.backSite) + '</span></a>' +
      '</aside>' +
      '<main class="px-main" id="pxMain"></main>' +
    '</div></div>' +
  '</div>' +
  '<aside class="px-drawer" id="pxDrawer" aria-hidden="true" aria-label="' + esc(T.notifs) + '">' +
    '<h3>' + esc(T.notifs) + '<button type="button" class="px-x" id="pxDrawerX" aria-label="' + esc(T.cancel) + '">' + ico('x', 15) + '</button></h3>' +
    T.drawer.map(function (d) {
      return '<div class="px-row"><span class="px-ic">' + ico(d[0], 16) + '</span>' +
        '<span class="px-rt"><b>' + esc(d[1]) + '</b><small>' + esc(d[2]) + '</small></span></div>';
    }).join('') +
  '</aside>' +
  '<div class="px-mb" id="pxModalBg"><div class="px-modal" id="pxModal" role="dialog" aria-modal="true"></div></div>';
}

/* ------------------------------------------------------------ page: home */
function pHome() {
  var w = WHO[S.role];
  return '<div class="px-hero">' +
      '<div><h2>' + esc(T.welcome + w[2]) + '</h2><p>' + esc(w[3]) + '</p></div>' +
      '<div class="px-qa">' +
        '<button type="button" class="px-b" data-modal="opp">' + ico('plus', 16) + esc(T.regOpp) + '</button>' +
        '<button type="button" class="px-b" data-modal="ticket">' + esc(T.askQ) + '</button>' +
        '<button type="button" class="px-b" data-go="marketing">' + esc(T.kits) + '</button>' +
      '</div></div>' +
    '<div class="px-g px-g4" style="margin-bottom:18px">' +
      kpi(S.tix.filter(function (t) { return t.st !== T.sClosed; }).length, T.kTix, 40) +
      kpi('78%', T.kTrain, 78) +
      kpi(S.opps.filter(function (o) { return o.s !== T.stages[5]; }).length, T.kOpp, 60) +
      kpi(LANG === 'ar' ? 'ذهبي' : 'Gold', T.kTier, 85) +
    '</div>' +
    '<div class="px-g px-g2">' +
      '<div class="px-card"><h3>' + esc(T.rec) +
        '<button type="button" class="px-b o s" data-go="knowledge">' + esc(T.viewAll) + '</button></h3>' +
        T.recItems.map(function (r, i) {
          var right = i === 0 ? '<button type="button" class="px-b s" data-go="academy">' + esc(T.resume) + '</button>'
            : i === 1 ? '<span class="px-p b">' + esc(T.updated) + '</span>'
            : i === 2 ? '<button type="button" class="px-b o s" data-toast="' + esc(T.tRegd) + '">' + esc(T.register) + '</button>'
            : '<span class="px-p g">' + esc(T.isNew) + '</span>';
          return '<div class="px-row"><span class="px-ic">' + ico(r[0], 16) + '</span>' +
            '<span class="px-rt"><b>' + esc(r[1]) + '</b><small>' + esc(r[2]) + '</small></span>' + right + '</div>';
        }).join('') +
      '</div>' +
      '<div class="px-card"><h3>' + esc(T.tasks) + '</h3>' +
        T.taskItems.map(function (t, i) {
          return '<div class="px-row"><input type="checkbox" class="px-chk" data-task="' + i + '" ' +
            'aria-label="' + esc(t[0]) + '">' +
            '<span class="px-rt"><b>' + esc(t[0]) + '</b><small>' + esc(t[1]) + '</small></span>' +
            (t[2] ? '<span class="px-p a">' + esc(T.due) + '</span>' : '') + '</div>';
        }).join('') +
      '</div>' +
    '</div>' +
    '<div class="px-card" style="margin-top:18px"><h3>' + esc(T.ann) + '</h3>' +
      '<div class="px-g px-g3">' + T.annItems.map(function (a) {
        return '<div><span class="px-p ' + a[0] + '">' + esc(a[1]) + '</span>' +
          '<p style="margin-top:10px;font-size:.85rem;line-height:1.6"><b>' + esc(a[2]) + '</b> — ' + esc(a[3]) + '</p></div>';
      }).join('') + '</div>' +
    '</div>';
}
function kpi(n, l, pct, id) {
  return '<div class="px-card px-kpi"><div class="n"' + (id ? ' id="' + id + '"' : '') + '>' + esc(n) + '</div>' +
    '<div class="l">' + esc(l) + '</div>' +
    (pct ? '<div class="bar"><span style="width:' + pct + '%"></span></div>' : '') + '</div>';
}

/* ------------------------------------------------------- page: knowledge */
function pKnowledge() {
  return head(T.nav.knowledge, T.kSub) +
    '<div class="px-f">' +
      '<input type="search" id="kq" placeholder="' + esc(T.kPh) + '" aria-label="' + esc(T.kPh) + '" value="' + esc(S.query) + '">' +
      sel('kt', T.kTech, TECHS) + sel('ki', T.kInd, T.inds) + sel('kc', T.kType, T.types) +
    '</div>' +
    '<div class="px-g px-g3" id="pxDocs">' + docsHTML() + '</div>';
}
function sel(id, blank, opts) {
  return '<select id="' + id + '" aria-label="' + esc(blank) + '"><option value="">' + esc(blank) + '</option>' +
    opts.map(function (o) { return '<option>' + esc(o) + '</option>'; }).join('') + '</select>';
}
function docsHTML() {
  var q = (el('kq') ? el('kq').value : S.query).toLowerCase();
  var t = el('kt') ? el('kt').value : '', i = el('ki') ? el('ki').value : '', c = el('kc') ? el('kc').value : '';
  var acc = [T.allP, T.cspOnly, T.ciaOnly];
  var list = S.docs.filter(function (d) {
    var ok = d.a === 0 || S.role === 'ADMIN' || (S.role === 'CSP' && d.a === 1) || (S.role === 'CIA' && d.a === 2);
    if (!ok) return false;
    if (q && (d.t + d.d + d.tech).toLowerCase().indexOf(q) < 0) return false;
    if (t && d.tech !== t) return false;
    if (i && d.ind !== i) return false;
    if (c && d.type !== c) return false;
    return true;
  });
  if (!list.length) return '<div class="px-card px-empty" style="grid-column:1/-1">' + esc(T.noDocs) + '</div>';
  return list.map(function (d) {
    return '<div class="px-card px-doc">' +
      '<span class="kind">' + esc(d.type) + ' · ' + esc(d.tech) + '</span>' +
      '<h4>' + esc(d.t) + '</h4><p>' + esc(d.d) + '</p>' +
      '<div class="tags"><span class="px-p n">' + esc(d.ind) + '</span>' +
        '<span class="px-p ' + (d.a === 0 ? 'g' : 'b') + '">' + esc(acc[d.a]) + '</span></div>' +
      '<div class="meta"><span>' + esc(d.v) + ' · ' + esc(T.owner) + '</span>' +
        '<span style="display:flex;gap:7px">' +
          '<button type="button" class="px-b o s" data-toast="' + esc(T.tFav) + '" aria-label="' + esc(T.fav) + '">' + ico('star', 14) + '</button>' +
          '<button type="button" class="px-b s" data-toast="' + esc(T.tDl + d.t) + '">' + ico('dl', 14) + esc(T.download) + '</button>' +
        '</span></div></div>';
  }).join('');
}

/* --------------------------------------------------------- page: academy */
function pAcademy() {
  return head(T.nav.academy, T.aSub) +
    '<div class="px-g px-g2">' +
      '<div class="px-g" id="pxCourses">' + coursesHTML() + '</div>' +
      '<div>' +
        '<div class="px-cert">' + ico('star', 30) + '<b>' + esc(T.certT) + '</b><p>' + esc(T.certP) + '</p>' +
          '<button type="button" class="px-b s" data-toast="' + esc(T.tCert) + '">' + esc(T.certB) + '</button></div>' +
        '<div class="px-card" style="margin-top:18px"><h3>' + esc(T.teamCert) + '</h3>' +
          T.teamRows.map(function (r) {
            return '<div class="px-row"><span class="px-ic">' + esc(r[0]) + '</span>' +
              '<span class="px-rt"><b>' + esc(r[1]) + '</b><small>' + esc(r[2]) + '</small></span>' +
              '<span class="px-p ' + r[3] + '">' + esc(r[4]) + '</span></div>';
          }).join('') +
        '</div>' +
      '</div>' +
    '</div>';
}
function coursesHTML() {
  return S.courses[S.role].map(function (c, k) {
    var state = c[2] === 100 ? T.completed : c[2] ? T.inProg : T.notStarted;
    var cls = c[2] === 100 ? 'g' : c[2] ? 'a' : 'n';
    var btn = c[2] === 100 ? T.review : c[2] ? T.cont2 : T.start;
    return '<div class="px-card"><h3>' + esc(c[0]) + '<span class="px-p ' + cls + '">' + esc(state) + '</span></h3>' +
      '<small style="color:var(--muted);font-size:.77rem">' + esc(c[1]) + ' · ' + esc(T.modAssess) + '</small>' +
      '<div class="px-prog"><span style="width:' + c[2] + '%"></span></div>' +
      '<div style="display:flex;justify-content:space-between;align-items:center">' +
        '<small style="color:var(--muted);font-size:.77rem"><span class="num">' + c[2] + '</span>' + esc(T.pctDone) + '</small>' +
        '<button type="button" class="px-b s" data-course="' + k + '">' + esc(btn) + '</button></div></div>';
  }).join('');
}

/* ------------------------------------------------------------ page: opps */
function pOpps() {
  return '<div class="px-h"><h2>' + esc(T.oTitle) + '</h2>' +
      '<button type="button" class="px-b" data-modal="opp">' + ico('plus', 16) + esc(T.regOpp) + '</button></div>' +
    '<p class="px-sub">' + esc(T.oSub) + '</p>' +
    '<div class="px-f" id="pxOppChips">' + T.stages.map(function (s, i) {
      return '<button type="button" class="px-chip' + (i === S.oppFilter ? ' on' : '') + '" data-stage="' + i + '">' + esc(s) + '</button>';
    }).join('') + '</div>' +
    '<div class="px-card"><div class="px-tw"><table><thead><tr>' +
      T.oCols.map(function (c) { return '<th>' + esc(c) + '</th>'; }).join('') +
    '</tr></thead><tbody id="pxOppBody">' + oppsHTML() + '</tbody></table></div></div>';
}
function oppsHTML() {
  var cls = { 1: 'n', 2: 'b', 3: 'a', 4: 'a', 5: 'g' };
  var f = S.oppFilter;
  var list = S.opps.filter(function (o) { return f === 0 || o.s === T.stages[f]; });
  if (!list.length) return '<tr><td colspan="7" class="px-empty">' + esc(T.noDocs) + '</td></tr>';
  return list.map(function (o) {
    var si = T.stages.indexOf(o.s);
    return '<tr><td><b>' + esc(o.id) + '</b></td><td>' + esc(o.c) + '</td><td>' + esc(o.i) + '</td>' +
      '<td>' + esc(o.a) + '</td><td><span class="num">' + esc(o.v) + '</span> ' + (LANG === 'ar' ? 'درهم' : 'AED') + '</td>' +
      '<td><span class="px-p ' + (cls[si] || 'n') + '">' + esc(o.s) + '</span></td><td>' + esc(o.u) + '</td></tr>';
  }).join('');
}

/* --------------------------------------------------------- page: support */
function pSupport() {
  return '<div class="px-h"><h2>' + esc(T.sTitle) + '</h2>' +
      '<button type="button" class="px-b" data-modal="ticket">' + ico('plus', 16) + esc(T.newReq) + '</button></div>' +
    '<p class="px-sub">' + esc(T.sSub) + '</p>' +
    '<div class="px-g px-g2">' +
      '<div class="px-card"><h3>' + esc(T.myReq) + '</h3><div class="px-tw"><table><thead><tr>' +
        T.sCols.map(function (c) { return '<th>' + esc(c) + '</th>'; }).join('') +
      '</tr></thead><tbody id="pxTixBody">' + tixHTML() + '</tbody></table></div></div>' +
      '<div class="px-card" id="pxTixDetail">' + tixDetailHTML() + '</div>' +
    '</div>';
}
function tixHTML() {
  return S.tix.map(function (t, k) {
    var c = k === 0 ? 'g' : k === 1 ? 'a' : 'n';
    if (t.st === T.stages[1] || /submitt|مُقدَّم/i.test(t.st)) c = 'b';
    return '<tr data-go-tix="' + k + '"><td><b>' + esc(t.r) + '</b></td><td>' + esc(t.s) + '</td>' +
      '<td><span class="px-p ' + (t.u === T.urg[1] ? 'r' : 'n') + '">' + esc(t.u) + '</span></td>' +
      '<td>' + esc(t.o) + '</td><td><span class="px-p ' + c + '">' + esc(t.st) + '</span></td></tr>';
  }).join('');
}
function tixDetailHTML() {
  if (S.tixOpen < 0 || !S.tix[S.tixOpen]) {
    return '<h3>' + esc(T.reqDetail) + '</h3><p class="px-empty">' + esc(T.pickReq) + '</p>';
  }
  var t = S.tix[S.tixOpen];
  var stage = /progress|قيد/i.test(t.st) ? 2 : /closed|answer|مغلق|الرد/i.test(t.st) ? 3 : 1;
  return '<h3>' + esc(t.r) + '<span class="px-p b">' + esc(t.st) + '</span></h3>' +
    '<b style="font-size:.9rem">' + esc(t.s) + '</b>' +
    '<div class="px-step">' + T.steps.map(function (s, i) {
      return '<div class="' + (i < stage ? 'done' : i === stage ? 'on' : '') + '">' + esc(s) + '</div>';
    }).join('') + '</div>' +
    '<div class="px-post"><div class="who"><b>' + esc(t.o) + '</b></div>' +
      '<p>' + esc(stage <= 1 ? T.sQueued : T.sAnswered) + '</p>' +
      '<small>' + esc(T.attach) + '</small></div>' +
    '<label class="fieldlab" for="pxReply">' + esc(T.send) + '</label>' +
    '<textarea id="pxReply" rows="2" placeholder="' + esc(T.replyPh) + '"></textarea>' +
    '<div style="text-align:end;margin-top:10px"><button type="button" class="px-b s" data-toast="' + esc(T.tReply) + '">' + esc(T.send) + '</button></div>';
}

/* ------------------------------------------------------- page: marketing */
function pMarketing() {
  return head(T.nav.marketing, T.mSub) +
    '<div class="px-f">' + T.mChips.map(function (c, i) {
      return '<button type="button" class="px-chip' + (i === 0 ? ' on' : '') + '" data-chip="1">' + esc(c) + '</button>';
    }).join('') + '</div>' +
    '<div class="px-g px-g4">' + T.assets.map(function (a) {
      return '<div class="px-card"><div class="px-asset" style="background:' + a[1] + '">' + esc(a[0]) + '</div>' +
        '<b>' + esc(a[2]) + '</b><p>' + esc(a[3]) + '</p>' +
        '<button type="button" class="px-b s" data-toast="' + esc(T.tDl + a[2]) + '">' + ico('dl', 14) + esc(T.download) + '</button></div>';
    }).join('') + '</div>' +
    '<div class="px-g px-g2e" style="margin-top:18px">' +
      '<div class="px-card"><h3>' + esc(T.coH) + '</h3><p style="color:var(--muted);font-size:.84rem;line-height:1.6">' + esc(T.coP) + '</p>' +
        '<button type="button" class="px-b" style="margin-top:16px" data-modal="cobrand">' + esc(T.coB) + '</button></div>' +
      '<div class="px-card"><h3>' + esc(T.evH) + '</h3><p style="color:var(--muted);font-size:.84rem;line-height:1.6">' + esc(T.evP) + '</p>' +
        '<button type="button" class="px-b" style="margin-top:16px" data-modal="event">' + esc(T.evB) + '</button></div>' +
    '</div>';
}

/* ------------------------------------------------------- page: community */
function pCommunity() {
  return head(T.nav.community, T.cSub) +
    '<div class="px-g px-g2">' +
      '<div class="px-card"><h3>' + esc(T.qa) + '</h3>' +
        '<label class="fieldlab" for="pxPost">' + esc(T.qa) + '</label>' +
        '<textarea id="pxPost" rows="2" placeholder="' + esc(T.postPh) + '"></textarea>' +
        '<div style="text-align:end;margin:10px 0 4px"><button type="button" class="px-b s" id="pxPostBtn">' + esc(T.post) + '</button></div>' +
        '<div id="pxPosts">' + postsHTML() + '</div>' +
      '</div>' +
      '<div class="px-card"><h3>' + esc(T.sessions) + '</h3>' +
        T.sess.map(function (s) {
          return '<div class="px-row"><span class="px-ic"><span class="num">' + esc(s[0]) + '</span></span>' +
            '<span class="px-rt"><b>' + esc(s[1]) + '</b><small>' + esc(s[2]) + '</small></span>' +
            '<button type="button" class="px-b o s" data-toast="' + esc(T.tRegd) + '">' + esc(T.join) + '</button></div>';
        }).join('') +
      '</div>' +
    '</div>';
}
function postsHTML() {
  return S.posts.map(function (p) {
    return '<div class="px-post"><div class="who"><b>' + esc(p[0]) + '</b>' +
      '<span class="px-p n">' + esc(p[1]) + '</span></div>' +
      '<p>' + esc(p[2]) + '</p><small>' + esc(p[3]) + '</small></div>';
  }).join('');
}

/* --------------------------------------------------------- page: reports */
function pReports() {
  var k = ['12', '5', '96%', '148'];
  var c1 = [[35, '2', 'Q1'], [55, '3', 'Q2'], [45, '3', 'Q3'], [70, '4', 'Q4']];
  var names = T === AR ? ['أحمد', 'راهول', 'منى', 'عمر'] : ['Ahmed', 'Rahul', 'Mona', 'Omar'];
  var c2 = [[100, '100%', names[0]], [62, '62%', names[1]], [88, '88%', names[2]], [40, '40%', names[3]]];
  return head(T.nav.reports, T.rSub) +
    '<div class="px-g px-g4" style="margin-bottom:18px">' +
      k.map(function (n, i) { return kpi(n, T.rK[i], 0); }).join('') +
    '</div>' +
    '<div class="px-g px-g2e">' +
      '<div class="px-card"><h3>' + esc(T.rC1) + '</h3>' + chart(c1) + '</div>' +
      '<div class="px-card"><h3>' + esc(T.rC2) + '</h3>' + chart(c2) + '</div>' +
    '</div>';
}
function chart(rows) {
  return '<div class="px-chart">' + rows.map(function (r) {
    return '<div style="height:' + r[0] + '%"><em>' + esc(r[1]) + '</em><span>' + esc(r[2]) + '</span></div>';
  }).join('') + '</div>';
}

/* ------------------------------------------------------------- page: org */
function pOrg() {
  var w = WHO[S.role];
  return head(T.nav.org, T.orgSub) +
    '<div class="px-g px-g2e">' +
      '<div class="px-card"><h3>' + esc(T.compProf) +
        '<button type="button" class="px-b o s" data-toast="' + esc(T.tSaved) + '">' + esc(T.save) + '</button></h3>' +
        '<div class="px-2col">' +
          '<div><label class="fieldlab" for="oN">' + esc(T.fCompany) + '</label><input id="oN" type="text" value="' + esc(w[2]) + '"></div>' +
          '<div><label class="fieldlab" for="oT">' + esc(T.fType) + '</label><input id="oT" type="text" disabled value="' + esc(PARTNER_TYPE[S.role]) + '"></div>' +
          '<div><label class="fieldlab" for="oR">' + esc(T.fTerr) + '</label><input id="oR" type="text" value="' + esc(LANG === 'ar' ? 'الإمارات، عُمان' : 'UAE, Oman') + '"></div>' +
          '<div><label class="fieldlab" for="oM">' + esc(T.fMgr) + '</label><input id="oM" type="text" value="' + esc(w[0]) + '"></div>' +
        '</div>' +
        '<label class="fieldlab" style="margin-top:18px">' + esc(T.fCaps) + '</label>' +
        '<div class="px-f" style="margin-bottom:0">' + T.caps.map(function (c, i) {
          return '<button type="button" class="px-chip' + (i < 3 ? ' on' : '') + '" data-chip="t">' + esc(c) + '</button>';
        }).join('') + '</div>' +
      '</div>' +
      '<div>' +
        '<div class="px-card"><h3>' + esc(T.usersH) +
          '<button type="button" class="px-b s" data-toast="' + esc(T.tInv) + '">' + ico('plus', 14) + esc(T.invite) + '</button></h3>' +
          T.uRows.map(function (r) {
            return '<div class="px-row"><span class="px-ic">' + esc(r[0]) + '</span>' +
              '<span class="px-rt"><b>' + esc(r[1]) + '</b><small>' + esc(r[2]) + '</small></span>' +
              '<span class="px-p ' + r[3] + '">' + esc(r[4]) + '</span></div>';
          }).join('') +
        '</div>' +
        '<div class="px-card" style="margin-top:18px"><h3>' + esc(T.compDocs) + '</h3>' +
          T.cRows.map(function (r) {
            var right = r[4]
              ? '<button type="button" class="px-b o s" data-toast="' + esc(T.tUp) + '">' + esc(T.upload) + '</button>'
              : '<span class="px-p ' + r[2] + '">' + esc(r[3]) + '</span>';
            return '<div class="px-row"><span class="px-ic">' + ico('file', 16) + '</span>' +
              '<span class="px-rt"><b>' + esc(r[0]) + '</b><small>' + esc(r[1]) + '</small></span>' + right + '</div>';
          }).join('') +
        '</div>' +
      '</div>' +
    '</div>';
}

/* ----------------------------------------------------------- page: admin */
function pAdmin() {
  return head(T.nav.admin, T.adSub) +
    '<div class="px-g px-g4" style="margin-bottom:18px">' +
      kpi('18', T.adK[0], 0) +
      kpi(S.apps.length, T.adK[1], 0, 'pxPend') +
      kpi('7', T.adK[2], 0) +
      kpi('84%', T.adK[3], 0) +
    '</div>' +
    '<div class="px-g px-g2e">' +
      '<div class="px-card"><h3>' + esc(T.reqs) + '</h3><div id="pxApprovals">' + approvalsHTML() + '</div></div>' +
      '<div class="px-card"><h3>' + esc(T.govQ) + '</h3>' +
        '<div class="px-step">' + T.govSteps.map(function (s, i) {
          return '<div class="' + (i === 0 ? 'done' : i === 1 ? 'on' : '') + '">' + esc(s) + '</div>';
        }).join('') + '</div>' +
        T.govRows.map(function (r, i) {
          return '<div class="px-row" data-gov="' + i + '"><span class="px-ic">' + esc(r[0]) + '</span>' +
            '<span class="px-rt"><b>' + esc(r[1]) + '</b><small>' + esc(r[2]) + '</small></span>' +
            '<button type="button" class="px-b s" data-approve="' + i + '">' + esc(T.approve) + '</button></div>';
        }).join('') +
        '<h3 style="margin-top:22px">' + esc(T.audit) + '</h3>' +
        '<div class="px-tw"><table><tbody>' + T.auditRows.map(function (r) {
          return '<tr><td style="white-space:nowrap"><span class="num">' + esc(r[0]) + '</span></td>' +
            '<td style="direction:ltr;text-align:start">' + esc(r[1]) + '</td><td>' + esc(r[2]) + '</td></tr>';
        }).join('') + '</tbody></table></div>' +
      '</div>' +
    '</div>';
}
function approvalsHTML() {
  if (!S.apps.length) return '<p class="px-empty">' + esc(T.noReqs) + '</p>';
  return S.apps.map(function (a, k) {
    return '<div class="px-row"><span class="px-ic">' + esc(a[1]) + '</span>' +
      '<span class="px-rt"><b>' + esc(a[0]) + '</b><small>' + esc(PARTNER_TYPE[a[1]]) + ' · ' + esc(a[2]) + '</small></span>' +
      '<span style="display:flex;gap:7px">' +
        '<button type="button" class="px-b s" data-decide="' + k + '" data-ok="1">' + esc(T.approve) + '</button>' +
        '<button type="button" class="px-b o s" data-decide="' + k + '" data-ok="0">' + esc(T.decline) + '</button>' +
      '</span></div>';
  }).join('');
}

function head(t, s) {
  return '<div class="px-h"><h2>' + esc(t) + '</h2></div><p class="px-sub">' + esc(s) + '</p>';
}

var PAGES = {
  home: pHome, knowledge: pKnowledge, academy: pAcademy, opps: pOpps, support: pSupport,
  marketing: pMarketing, community: pCommunity, reports: pReports, org: pOrg, admin: pAdmin
};

/* --------------------------------------------------------------- render */
function go(page) {
  if (!PAGES[page]) page = 'home';
  if (page === 'admin' && S.role !== 'ADMIN') page = 'home';
  S.page = page;
  var main = el('pxMain');
  if (!main) return;
  main.innerHTML = '<div class="px-page on">' + PAGES[page]() + '</div>';
  all('[data-go]').forEach(function (b) {
    if (b.classList.contains('px-nav')) b.classList.toggle('on', b.getAttribute('data-go') === page);
  });
  // refresh first: ScrollTrigger.refresh() restores the previous scroll offset,
  // so scrolling to the top has to happen on the frame after it
  if (window.ScrollTrigger) { try { window.ScrollTrigger.refresh(); } catch (e) {} }
  requestAnimationFrame(function () {
    try { window.scrollTo({ top: 0, behavior: 'smooth' }); } catch (e) { window.scrollTo(0, 0); }
  });
}

/* ---------------------------------------------------------------- modals */
function formHTML(k) {
  var f = {
    opp: '<h2>' + esc(T.fOpp) + '</h2><p>' + esc(T.fOppP) + '</p>' +
      '<label class="fieldlab" for="f1">' + esc(T.fName) + '</label><input id="f1" type="text" placeholder="' + esc(T.fNamePh) + '">' +
      '<div class="px-2col">' +
        '<div><label class="fieldlab" for="f2">' + esc(T.fIndustry) + '</label>' + plain('f2', T.inds) + '</div>' +
        '<div><label class="fieldlab" for="f3">' + esc(T.fApp) + '</label>' + plain('f3', T.apps) + '</div>' +
        '<div><label class="fieldlab" for="f4">' + esc(T.fVal) + '</label><input id="f4" type="text" inputmode="numeric" placeholder="150,000"></div>' +
        '<div><label class="fieldlab" for="f5">' + esc(T.fDec) + '</label><input id="f5" type="date"></div>' +
      '</div>' +
      '<label class="fieldlab" for="f6">' + esc(T.fSupport) + '</label><textarea id="f6" rows="3" placeholder="' + esc(T.fSupportPh) + '"></textarea>',
    ticket: '<h2>' + esc(T.fTix) + '</h2><p>' + esc(T.fTixP) + '</p>' +
      '<label class="fieldlab" for="t1">' + esc(T.fSubj) + '</label><input id="t1" type="text" placeholder="' + esc(T.fSubjPh) + '">' +
      '<div class="px-2col">' +
        '<div><label class="fieldlab" for="t3">' + esc(T.fAsset) + '</label>' + plain('t3', T.assetTypes) + '</div>' +
        '<div><label class="fieldlab" for="t2">' + esc(T.fUrg) + '</label>' + plain('t2', T.urg) + '</div>' +
      '</div>' +
      '<label class="fieldlab" for="t4">' + esc(T.fCond) + '</label><textarea id="t4" rows="3" placeholder="' + esc(T.fCondPh) + '"></textarea>' +
      '<label class="fieldlab" for="t5">' + esc(T.fFiles) + '</label><input id="t5" type="file" multiple>',
    cobrand: '<h2>' + esc(T.fCo) + '</h2>' +
      '<label class="fieldlab" for="c1">' + esc(T.fMat) + '</label>' + plain('c1', T.mats) +
      '<label class="fieldlab" for="c2">' + esc(T.fPurp) + '</label><textarea id="c2" rows="3"></textarea>' +
      '<label class="fieldlab" for="c3">' + esc(T.fLogo) + '</label><input id="c3" type="file">',
    event: '<h2>' + esc(T.fEv) + '</h2>' +
      '<label class="fieldlab" for="e1">' + esc(T.fEvName) + '</label><input id="e1" type="text" placeholder="' + esc(T.fEvPh) + '">' +
      '<div class="px-2col">' +
        '<div><label class="fieldlab" for="e2">' + esc(T.fDate) + '</label><input id="e2" type="date"></div>' +
        '<div><label class="fieldlab" for="e3">' + esc(T.fLoc) + '</label><input id="e3" type="text"></div>' +
      '</div>' +
      '<label class="fieldlab">' + esc(T.fNeed) + '</label>' +
      '<div class="px-f" style="margin-bottom:0">' + T.needs.map(function (n) {
        return '<button type="button" class="px-chip" data-chip="t">' + esc(n) + '</button>';
      }).join('') + '</div>',
    apply: '<h2>' + esc(T.fApply) + '</h2><p>' + esc(T.fApplyP) + '</p>' +
      '<label class="fieldlab" for="a1">' + esc(T.fCompany) + '</label><input id="a1" type="text">' +
      '<div class="px-2col">' +
        '<div><label class="fieldlab" for="a2">' + esc(T.fCountry) + '</label><input id="a2" type="text"></div>' +
        '<div><label class="fieldlab" for="a3">' + esc(T.fInterest) + '</label>' + plain('a3', T.interest) + '</div>' +
      '</div>' +
      '<label class="fieldlab" for="a4">' + esc(T.email) + '</label><input id="a4" type="email">' +
      '<label class="fieldlab" for="a5">' + esc(T.fCore) + '</label><textarea id="a5" rows="3" placeholder="' + esc(T.fCorePh) + '"></textarea>'
  }[k];
  return f + '<div class="px-macts">' +
    '<button type="button" class="px-b o" data-close="1">' + esc(T.cancel) + '</button>' +
    '<button type="button" class="px-b" data-send="' + k + '">' + esc(T.submit) + '</button></div>';
}
function plain(id, opts) {
  return '<select id="' + id + '">' + opts.map(function (o) { return '<option>' + esc(o) + '</option>'; }).join('') + '</select>';
}

var lastFocus = null;
function openModal(k) {
  var bg = el('pxModalBg'), m = el('pxModal');
  if (!bg || !m) {
    // modal lives in the app shell; on the sign-in screen build it on the fly
    bg = doc.createElement('div'); bg.className = 'px-mb'; bg.id = 'pxModalBg';
    m = doc.createElement('div'); m.className = 'px-modal'; m.id = 'pxModal';
    m.setAttribute('role', 'dialog'); m.setAttribute('aria-modal', 'true');
    bg.appendChild(m); mount.appendChild(bg);
  }
  lastFocus = doc.activeElement;
  m.innerHTML = formHTML(k);
  bg.classList.add('on');
  var first = m.querySelector('input,select,textarea,button');
  if (first) first.focus();
}
function closeModal() {
  var bg = el('pxModalBg');
  if (bg) bg.classList.remove('on');
  if (lastFocus && lastFocus.focus) lastFocus.focus();
}

function sendForm(k) {
  if (k === 'opp') {
    var id = 'OPP-' + (219 + S.opps.length);
    S.opps.unshift({
      id: id,
      c: (el('f1') && el('f1').value) || T.fName,
      i: el('f2') ? el('f2').value : T.inds[0],
      a: el('f3') ? el('f3').value : T.apps[0],
      v: (el('f4') && el('f4').value) || '—',
      s: T.stages[1],
      u: LANG === 'ar' ? 'الآن' : 'Just now'
    });
    closeModal(); S.oppFilter = 0; go('opps'); toast(id + T.tReg);
  } else if (k === 'ticket') {
    var ref = 'TR-' + (1043 + S.tix.length);
    S.tix.unshift({
      r: ref,
      s: (el('t1') && el('t1').value) || T.fTix,
      u: el('t2') ? el('t2').value : T.urg[0],
      o: LANG === 'ar' ? 'غير مُسند' : 'Unassigned',
      st: T.stages[1]
    });
    closeModal(); S.tixOpen = 0; go('support'); toast(ref + T.tSub);
  } else {
    closeModal();
    toast(k === 'apply' ? T.tApply : T.tCo);
  }
}

/* ----------------------------------------------------------- sign in/out */
function signIn() {
  S.docs = docSet(); S.opps = oppSet(); S.tix = tixSet();
  S.courses = JSON.parse(JSON.stringify(COURSES));
  S.page = S.role === 'ADMIN' ? 'admin' : 'home';
  mount.innerHTML = appHTML();
  mount.classList.add('on');
  doc.body.classList.remove('px-auth-on');
  doc.body.classList.add('px-on');
  go(S.page);
  toast(T.tSignin);
}
function signOut() {
  mount.classList.remove('on');
  doc.body.classList.remove('px-on');
  doc.body.classList.add('px-auth-on');
  mount.innerHTML = authHTML();
  bindAuth();
  try { window.scrollTo(0, 0); } catch (e) {}
}

function bindAuth() {
  all('.px-role').forEach(function (b) {
    b.addEventListener('click', function () {
      all('.px-role').forEach(function (x) { x.classList.remove('on'); });
      b.classList.add('on');
      S.role = b.getAttribute('data-role');
    });
  });
  var cont = el('pxCont');
  if (cont) cont.addEventListener('click', function () {
    var mfa = el('pxMfa');
    if (mfa) { mfa.classList.add('on'); cont.style.display = 'none'; var c = el('pxCode'); if (c) c.focus(); }
  });
  var g = el('pxGo');
  if (g) g.addEventListener('click', signIn);
  var code = el('pxCode');
  if (code) code.addEventListener('keydown', function (e) { if (e.key === 'Enter') signIn(); });
}

/* --------------------------------------------------------------- events */
mount.addEventListener('click', function (e) {
  var t = e.target.closest ? e.target.closest('[data-go],[data-modal],[data-toast],[data-close],[data-send],[data-stage],[data-chip],[data-course],[data-decide],[data-approve],[data-go-tix]') : null;

  if (e.target.closest && e.target.closest('#pxModalBg') && !e.target.closest('#pxModal')) { closeModal(); return; }
  if (!t) return;

  var a;
  if ((a = t.getAttribute('data-modal'))) { e.preventDefault(); openModal(a); return; }
  if (t.getAttribute('data-close')) { closeModal(); return; }
  if ((a = t.getAttribute('data-send'))) { sendForm(a); return; }
  if ((a = t.getAttribute('data-go'))) { e.preventDefault(); if (!t.href) go(a); return; }
  if ((a = t.getAttribute('data-toast'))) { toast(a); return; }

  if ((a = t.getAttribute('data-stage')) !== null && a !== undefined) {
    S.oppFilter = +a;
    all('[data-stage]').forEach(function (c) { c.classList.toggle('on', c === t); });
    var b = el('pxOppBody'); if (b) b.innerHTML = oppsHTML();
    return;
  }
  if ((a = t.getAttribute('data-chip'))) {
    if (a === 't') t.classList.toggle('on');
    else { all('[data-chip="1"]').forEach(function (c) { c.classList.remove('on'); }); t.classList.add('on'); }
    return;
  }
  if ((a = t.getAttribute('data-course')) !== null && a !== undefined && t.hasAttribute('data-course')) {
    var c = S.courses[S.role][+a];
    if (c[2] < 100) { c[2] = Math.min(100, c[2] + 20); toast(c[2] === 100 ? T.tCourse : T.tMod); }
    var box = el('pxCourses'); if (box) box.innerHTML = coursesHTML();
    return;
  }
  if (t.hasAttribute('data-decide')) {
    var k = +t.getAttribute('data-decide'), ok = t.getAttribute('data-ok') === '1';
    var name = S.apps[k] && S.apps[k][0];
    S.apps.splice(k, 1);
    var ap = el('pxApprovals'); if (ap) ap.innerHTML = approvalsHTML();
    var pn = el('pxPend'); if (pn) pn.textContent = S.apps.length;
    toast(name + (ok ? T.tAppr : T.tDecl));
    return;
  }
  if (t.hasAttribute('data-approve')) {
    var row = t.closest('.px-row');
    var sp = doc.createElement('span'); sp.className = 'px-p g'; sp.textContent = T.approved;
    t.parentNode.replaceChild(sp, t);
    if (row) row.style.opacity = '.6';
    toast(T.tGov);
    return;
  }
  if (t.hasAttribute('data-go-tix')) {
    S.tixOpen = +t.getAttribute('data-go-tix');
    var d = el('pxTixDetail'); if (d) d.innerHTML = tixDetailHTML();
    return;
  }
});

mount.addEventListener('input', function (e) {
  if (e.target.id === 'kq' || e.target.id === 'kt' || e.target.id === 'ki' || e.target.id === 'kc') {
    S.query = el('kq') ? el('kq').value : '';
    var d = el('pxDocs'); if (d) d.innerHTML = docsHTML();
  }
});
mount.addEventListener('change', function (e) {
  if (['kt', 'ki', 'kc'].indexOf(e.target.id) > -1) {
    var d = el('pxDocs'); if (d) d.innerHTML = docsHTML();
  }
  if (e.target.classList && e.target.classList.contains('px-chk')) {
    var row = e.target.closest('.px-row');
    if (row) row.classList.toggle('px-done', e.target.checked);
    if (e.target.checked) toast(T.tTask);
  }
});

doc.addEventListener('keydown', function (e) {
  if (e.key === 'Escape') {
    var bg = el('pxModalBg');
    if (bg && bg.classList.contains('on')) { closeModal(); return; }
    var dr = el('pxDrawer');
    if (dr && dr.classList.contains('on')) { dr.classList.remove('on'); dr.setAttribute('aria-hidden', 'true'); }
  }
  if (e.key === 'Enter' && e.target.id === 'pxSearch') {
    S.query = e.target.value;
    go('knowledge');
    var q = el('kq'); if (q) { q.value = S.query; q.focus(); }
  }
});

doc.addEventListener('click', function (e) {
  var b = e.target.closest ? e.target.closest('#pxBell,#pxDrawerX,#pxOut,#pxPostBtn') : null;
  if (!b) return;
  if (b.id === 'pxOut') { signOut(); return; }
  if (b.id === 'pxPostBtn') {
    var ta = el('pxPost');
    if (!ta || !ta.value.trim()) return;
    S.posts.unshift([WHO[S.role][0], S.role, ta.value.trim(), T.justNow]);
    ta.value = '';
    var box = el('pxPosts'); if (box) box.innerHTML = postsHTML();
    toast(T.tPosted);
    return;
  }
  var d = el('pxDrawer');
  if (!d) return;
  var open = !d.classList.contains('on');
  d.classList.toggle('on', open);
  d.setAttribute('aria-hidden', open ? 'false' : 'true');
  var n = el('pxN'); if (n && open) n.style.display = 'none';
});

/* ----------------------------------------------------------------- boot */
doc.body.classList.add('px-auth-on');
mount.innerHTML = authHTML();
bindAuth();

})();
