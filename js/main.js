/* Midwave — Version 3 */
(function () {
  'use strict';

  /* ---------- Translations ---------- */
  var T = {
    en: {
      'skip': 'Skip to content',
      'nav.home': 'Home', 'nav.work': 'Work', 'nav.about': 'About', 'nav.contact': 'Contact',
      'cta.full': 'Start a project', 'cta.l1': 'Start a', 'cta.l2': 'project',
      'hero.kicker': 'Creative agency · Bhavnagar, Gujarat',
      'hero.t1': 'We make brands', 'hero.t2': 'that make waves.',
      'hero.lead': 'Midwave designs brands, websites and campaigns for ambitious businesses — made simple, sharp and built to bring in leads.',
      'hero.cta1': 'Start a project', 'hero.cta2': 'See our work',
      'mq1': 'Brand Identity', 'mq2': 'Web Design', 'mq3': 'Marketing', 'mq4': 'UI / UX', 'mq5': 'Mobile Apps', 'mq6': 'CGI & Reels',
      'about.label': '(01) About',
      'about.s1': 'We are a small, hands-on team of designers, developers and marketers.',
      'about.s2': 'We build brands, websites and campaigns',
      'about.s3': 'that look sharp, feel simple and bring in real leads.',
      'stats.projects': 'Brands designed', 'stats.clients': 'Industries served', 'stats.years': 'Year founded', 'stats.retention': 'Google rating',
      'services.label': '(02) Services', 'services.title': 'What we do', 'services.ask': 'Ask about this →',
      'services.s1.t': 'Brand Identity', 'services.s1.d': 'Logo, colours, voice and guidelines that make you instantly recognisable.',
      'services.s2.t': 'Website Design & Development', 'services.s2.d': 'Fast, responsive websites built to turn visitors into enquiries.',
      'services.s3.t': 'Digital Marketing', 'services.s3.d': 'SEO, social and paid campaigns focused on measurable leads.',
      'services.s4.t': 'UI / UX & Apps', 'services.s4.d': 'Simple, user-friendly interfaces for web and mobile products.',
      'services.s5.t': 'CGI, Video Production & Reels', 'services.s5.d': 'Product CGI, short brand films and scroll-stopping reels for Instagram and ads.', 'services.s5.see': 'See our reels →',
      'process.label': '(03) Process', 'process.title': 'From first call to launch',
      'process.1t': 'Discover', 'process.1d': 'We learn your business, your customers and your goals.',
      'process.2t': 'Design', 'process.2d': 'We shape the look and feel and share it with you early.',
      'process.3t': 'Build', 'process.3d': 'We develop it fast, test it well and keep you updated.',
      'process.4t': 'Grow', 'process.4d': 'We launch, measure the results and keep improving.',
      'work.label': '(04) Selected work', 'work.title': 'Projects we are proud of',
      'work.f.all': 'All', 'work.f.brand': 'Branding', 'work.f.social': 'Social media',
      'work.p1': 'Brand identity and ongoing social media for a gold and silver jeweller in Bhavnagar.',
      'work.p2': 'Logo and luxury social media posts for a natural diamond and watch brand.',
      'work.p3': 'A playful café identity built around a dreamy, coffee-loving mascot.',
      'work.p4': 'A bold, tech-inspired identity for a performance gym.',
      'work.p5': 'A warm café brand with a clever fox mascot and earthy colours.',
      'work.p6': 'A premium coffee shop brand in a bold signature pink.',
      'contact.label': '(05) Contact', 'contact.title': 'Let’s talk.',
      'contact.lead': 'Tell us a little about your project. We reply within one working day.',
      'contact.phone': 'Phone', 'contact.address': 'Address', 'contact.addr': 'Shop No. F8, Bapa Sitaram Heights, Near Shakti Mata Temple, Kaliyabid, Bhavnagar, Gujarat 364002',
      'form.name': 'Your name', 'form.email': 'Email', 'form.type': 'I need help with', 'form.msg': 'Project details',
      'form.o.brand': 'Brand identity', 'form.o.web': 'Website', 'form.o.marketing': 'Marketing', 'form.o.social': 'Social media', 'form.o.video': 'CGI, video & reels', 'form.o.other': 'Something else',
      'form.e.name': 'Please enter your name.', 'form.e.email': 'Please enter a valid email.', 'form.e.msg': 'Please tell us a little about your project.',
      'form.send': 'Send on WhatsApp', 'form.ok': 'Thank you! WhatsApp is opening with your message. Just tap Send and we will reply soon.',
      /* work page */
      'wk.kicker': 'Our work', 'wk.t1': 'Selected', 'wk.t2': 'work.',
      'wk.lead': 'Brand identities and social media we have built for cafés, jewellers, gyms and fashion labels. Every project starts with a conversation.',
      'wk.projects': 'projects', 'wk.label': '(01) All projects', 'wk.res': 'What we did', 'wk.similar': 'Start a similar project →',
      'work.p7': 'A refined identity for a premium fashion house.',
      'work.p8': 'A retro diner brand for burgers and shakes, full of character.',
      'wk.r1': 'Branding · Social media · Creatives', 'wk.r2': 'Logo · Social media · Festive posts', 'wk.r3': 'Logo · Mascot · Menu · Packaging', 'wk.r4': 'Logo · Brand identity · Merch · Signage',
      'wk.r5': 'Logo · Mascot · Packaging · Stationery', 'wk.r6': 'Logo · Packaging · Storefront · Loyalty card', 'wk.r7': 'Logo · Packaging · Labels · Shopping bags', 'wk.r8': 'Logo · Mascot · Packaging · Stickers',
      'wk.vlabel': '(02) Reels & films', 'wk.vtitle': 'Short videos that stop the scroll', 'wk.vnote': 'Tap a reel or film to play it with sound.',
      'wk.v6': 'Raw Boost Energy Drink', 'wk.v7': 'Where Ideas Meet Execution', 'wk.vb7': 'Midwave logo reveal',
      'wk.f1': 'Lanka Dahan', 'wk.fb1': 'Midwave original · AI CGI short film', 'wk.ft1': 'Short film', 'wk.f2': 'Davat Jeera', 'wk.fb2': 'Davat Soft Drinks · CGI ad film', 'wk.ft2': 'Ad film',
      'wk.v1': 'Suvarna Bachat Yojana 2026', 'wk.v2': 'Two Rings, One Story', 'wk.v3': 'Emerald Necklace', 'wk.v4': 'Summer’s Sparkling Elegance', 'wk.v5': 'LaZure Face & Body Oil', 'wk.vb4': 'Natural diamond necklace',
      'wk.rlabel': '(03) In numbers', 'wk.rtitle': 'Our work in numbers',
      'wk.n1': 'Brands in this portfolio', 'wk.n2': 'Complete brand identities',
      'wk.cta.t': 'Have a project in mind?', 'wk.cta.d': 'Tell us about it. We reply within one working day.',
      /* about page */
      'ab.kicker': 'About us', 'ab.t1': 'Small team.', 'ab.t2': 'Big waves.', 'ab.since': 'Since',
      'ab.lead': 'Midwave is a creative agency from Bhavnagar, Gujarat. We help ambitious businesses look better, sell better and grow online.',
      'ab.slabel': '(01) Our story', 'ab.stitle': 'We started with one simple idea',
      'ab.sp1': 'Most businesses do not need more noise. They need a clear brand, a website that works and marketing that brings in the right people.',
      'ab.sp2': 'Midwave started in 2026 in Bhavnagar with one simple idea: creative work, powered by AI and built for growth. We are a small, focused team working with startups, shops and growing companies.',
      'ab.vlabel': '(02) What we believe', 'ab.vtitle': 'Four things we never compromise on',
      'ab.v1t': 'Keep it simple', 'ab.v1d': 'Clear design beats clever design. We remove anything that gets in the way.',
      'ab.v2t': 'Be honest', 'ab.v2d': 'We tell you plainly what will work and what will not.',
      'ab.v3t': 'Measure everything', 'ab.v3d': 'Good design should show up in your numbers.',
      'ab.v4t': 'Work as one team', 'ab.v4d': 'You talk directly to the people doing the work.',
      'ab.tlabel': '(03) The founder', 'ab.ttitle': 'The person behind Midwave',
      'ab.r1': 'Founder & CEO',
      'ab.fbio': 'Abhi Rathod is the founder and CEO of Midwave, based in Bhavnagar. A designer at heart, Abhi leads the studio’s vision and growth and guides every project, from café brands and jewellery campaigns to CGI films, from the first idea to launch.',
      'ab.plabel': '(04) How we work',
      'ab.cta.t': 'Want to work with us?', 'ab.cta.d': 'Tell us about your business and goals. We will suggest the best next step.',
      /* contact page */
      'ct.kicker': 'Contact', 'ct.t1': 'Let’s talk', 'ct.t2': 'about your project.', 'ct.reply': 'Reply within',
      'ct.lead': 'Fill in the form or write to us directly. We reply within one working day.',
      'ct.flabel': '(01) Send a message', 'ct.ftitle': 'Tell us what you need',
      'form.phone': 'Phone (optional)', 'form.company': 'Company (optional)', 'form.budget': 'Budget',
      'form.b0': 'Not sure yet', 'form.b1': 'Under ₹50,000', 'form.b2': '₹50,000 – ₹1,50,000', 'form.b3': '₹1,50,000 – ₹5,00,000', 'form.b4': 'Above ₹5,00,000',
      'ct.direct': 'Prefer to talk directly?', 'ct.email': 'Email', 'ct.wa': 'Chat on WhatsApp',
      'ct.hours': 'Working hours', 'ct.hoursv': 'Mon – Sat, 10:00 – 19:00', 'ct.social': 'Follow us',
      'ct.visit': 'Visit us', 'ct.map': 'Open in Google Maps',
      'ct.nlabel': '(02) What happens next', 'ct.ntitle': 'Three simple steps',
      'ct.n1t': 'We reply', 'ct.n1d': 'Within one working day, with a few short questions.',
      'ct.n2t': 'Quick call', 'ct.n2d': 'A free 30-minute call to understand your goals.',
      'ct.n3t': 'Clear proposal', 'ct.n3d': 'A plan with timeline and price — no surprises.',
      'ct.qlabel': '(03) Questions', 'ct.qtitle': 'Frequently asked questions',
      'ct.q1': 'How much does a website cost?', 'ct.a1': 'Most business websites start from ₹50,000. After a short call we share a fixed quote.',
      'ct.q2': 'How long does a project take?', 'ct.a2': 'A brand identity takes 3–5 weeks and a website 4–8 weeks, depending on size.',
      'ct.q3': 'Do you work with clients outside Gujarat?', 'ct.a3': 'Yes. We work with clients across India and abroad over video calls.',
      'ct.q4': 'Can I update the website myself?', 'ct.a4': 'Yes. We build easy-to-edit websites and show you how to use them.',
      'foot.t': 'Brands, websites and campaigns that make waves.', 'footer.rights': 'All rights reserved.'
    },
    gu: {
      'skip': 'સીધા મુખ્ય સામગ્રી પર જાઓ',
      'nav.home': 'હોમ', 'nav.work': 'કામ', 'nav.about': 'વિશે', 'nav.contact': 'સંપર્ક',
      'cta.full': 'પ્રોજેક્ટ શરૂ કરો', 'cta.l1': 'પ્રોજેક્ટ', 'cta.l2': 'શરૂ કરો',
      'hero.kicker': 'ક્રિએટિવ એજન્સી · ભાવનગર, ગુજરાત',
      'hero.t1': 'અમે બ્રાન્ડ બનાવીએ', 'hero.t2': 'જે લહેર સર્જે.',
      'hero.lead': 'મિડવેવ મહત્વાકાંક્ષી વ્યવસાયો માટે બ્રાન્ડ, વેબસાઇટ અને કેમ્પેઇન બનાવે છે — સરળ, ધારદાર અને ગ્રાહકો લાવે તેવા.',
      'hero.cta1': 'પ્રોજેક્ટ શરૂ કરો', 'hero.cta2': 'અમારું કામ જુઓ',
      'mq1': 'બ્રાન્ડ આઇડેન્ટિટી', 'mq2': 'વેબ ડિઝાઇન', 'mq3': 'માર્કેટિંગ', 'mq4': 'UI / UX', 'mq5': 'મોબાઇલ એપ્સ', 'mq6': 'CGI અને રીલ્સ',
      'about.label': '(01) અમારા વિશે',
      'about.s1': 'અમે ડિઝાઇનર, ડેવલપર અને માર્કેટરની નાની, મહેનતુ ટીમ છીએ.',
      'about.s2': 'અમે બ્રાન્ડ, વેબસાઇટ અને કેમ્પેઇન બનાવીએ છીએ',
      'about.s3': 'જે સુંદર દેખાય, સરળ લાગે અને સાચા ગ્રાહકો લાવે.',
      'stats.projects': 'ડિઝાઇન કરેલી બ્રાન્ડ', 'stats.clients': 'ઉદ્યોગોમાં કામ', 'stats.years': 'સ્થાપના વર્ષ', 'stats.retention': 'Google રેટિંગ',
      'services.label': '(02) સેવાઓ', 'services.title': 'અમે શું કરીએ છીએ', 'services.ask': 'આ વિશે પૂછો →',
      'services.s1.t': 'બ્રાન્ડ આઇડેન્ટિટી', 'services.s1.d': 'લોગો, રંગો, ભાષા અને ગાઇડલાઇન જે તમને તરત ઓળખાવે.',
      'services.s2.t': 'વેબસાઇટ ડિઝાઇન અને ડેવલપમેન્ટ', 'services.s2.d': 'ઝડપી અને રિસ્પોન્સિવ વેબસાઇટ, જે મુલાકાતીઓને પૂછપરછમાં ફેરવે.',
      'services.s3.t': 'ડિજિટલ માર્કેટિંગ', 'services.s3.d': 'SEO, સોશિયલ અને પેઇડ કેમ્પેઇન, જે માપી શકાય તેવા લીડ લાવે.',
      'services.s4.t': 'UI / UX અને એપ્સ', 'services.s4.d': 'વેબ અને મોબાઇલ પ્રોડક્ટ માટે સરળ અને વાપરવામાં સહેલા ઇન્ટરફેસ.',
      'services.s5.t': 'CGI, વીડિયો પ્રોડક્શન અને રીલ્સ', 'services.s5.d': 'પ્રોડક્ટ CGI, નાની બ્રાન્ડ ફિલ્મ અને Instagram તથા જાહેરાત માટે સ્ક્રોલ અટકાવે એવી રીલ્સ.', 'services.s5.see': 'અમારી રીલ્સ જુઓ →',
      'process.label': '(03) પ્રક્રિયા', 'process.title': 'પહેલા કોલથી લોન્ચ સુધી',
      'process.1t': 'સમજ', 'process.1d': 'અમે તમારો વ્યવસાય, ગ્રાહકો અને લક્ષ્ય સમજીએ છીએ.',
      'process.2t': 'ડિઝાઇન', 'process.2d': 'અમે દેખાવ અને અનુભૂતિ તૈયાર કરી તમને વહેલા બતાવીએ છીએ.',
      'process.3t': 'બિલ્ડ', 'process.3d': 'અમે ઝડપથી બનાવીએ, સારી રીતે ટેસ્ટ કરીએ અને તમને અપડેટ આપીએ.',
      'process.4t': 'ગ્રોથ', 'process.4d': 'અમે લોન્ચ કરીએ, પરિણામ માપીએ અને સતત સુધારીએ.',
      'work.label': '(04) પસંદ કરેલું કામ', 'work.title': 'અમને ગર્વ છે એવા પ્રોજેક્ટ',
      'work.f.all': 'બધા', 'work.f.brand': 'બ્રાન્ડિંગ', 'work.f.social': 'સોશિયલ મીડિયા',
      'work.p1': 'ભાવનગરના સોના-ચાંદીના જ્વેલર માટે બ્રાન્ડ ઓળખ અને સતત સોશિયલ મીડિયા.',
      'work.p2': 'નેચરલ ડાયમંડ અને ઘડિયાળની બ્રાન્ડ માટે લોગો અને લક્ઝરી સોશિયલ મીડિયા પોસ્ટ.',
      'work.p3': 'કોફી પ્રેમી, સપનાળુ મેસ્કોટ પર બનેલી રમતિયાળ કાફે ઓળખ.',
      'work.p4': 'પરફોર્મન્સ જિમ માટે બોલ્ડ, ટેક-પ્રેરિત ઓળખ.',
      'work.p5': 'ચતુર શિયાળ મેસ્કોટ અને માટીના રંગો સાથેની હૂંફાળી કાફે બ્રાન્ડ.',
      'work.p6': 'બોલ્ડ સિગ્નેચર ગુલાબી રંગમાં પ્રીમિયમ કોફી શોપ બ્રાન્ડ.',
      'contact.label': '(05) સંપર્ક', 'contact.title': 'ચાલો વાત કરીએ.',
      'contact.lead': 'તમારા પ્રોજેક્ટ વિશે થોડું જણાવો. અમે એક કામકાજના દિવસમાં જવાબ આપીએ છીએ.',
      'contact.phone': 'ફોન', 'contact.address': 'સરનામું', 'contact.addr': 'શોપ નં. F8, બાપા સીતારામ હાઇટ્સ, શક્તિ માતા મંદિર પાસે, કાળિયાબીડ, ભાવનગર, ગુજરાત 364002',
      'form.name': 'તમારું નામ', 'form.email': 'ઈમેલ', 'form.type': 'મને આમાં મદદ જોઈએ છે', 'form.msg': 'પ્રોજેક્ટની વિગત',
      'form.o.brand': 'બ્રાન્ડ આઇડેન્ટિટી', 'form.o.web': 'વેબસાઇટ', 'form.o.marketing': 'માર્કેટિંગ', 'form.o.social': 'સોશિયલ મીડિયા', 'form.o.video': 'CGI, વીડિયો અને રીલ્સ', 'form.o.other': 'બીજું કંઈક',
      'form.e.name': 'કૃપા કરીને તમારું નામ લખો.', 'form.e.email': 'કૃપા કરીને સાચો ઈમેલ લખો.', 'form.e.msg': 'કૃપા કરીને પ્રોજેક્ટ વિશે થોડું લખો.',
      'form.send': 'WhatsApp પર મોકલો', 'form.ok': 'આભાર! તમારા સંદેશ સાથે WhatsApp ખૂલી રહ્યું છે. ફક્ત Send દબાવો, અમે જલદી જવાબ આપીશું.',
      /* work page */
      'wk.kicker': 'અમારું કામ', 'wk.t1': 'પસંદ કરેલું', 'wk.t2': 'કામ.',
      'wk.lead': 'કાફે, જ્વેલર્સ, જિમ અને ફેશન બ્રાન્ડ માટે અમે બનાવેલી બ્રાન્ડ ઓળખ અને સોશિયલ મીડિયા. દરેક પ્રોજેક્ટ એક વાતચીતથી શરૂ થાય છે.',
      'wk.projects': 'પ્રોજેક્ટ', 'wk.label': '(01) બધા પ્રોજેક્ટ', 'wk.res': 'અમે શું કર્યું', 'wk.similar': 'આવો પ્રોજેક્ટ શરૂ કરો →',
      'work.p7': 'પ્રીમિયમ ફેશન હાઉસ માટે ભવ્ય અને સુઘડ ઓળખ.',
      'work.p8': 'બર્ગર અને શેક માટે મજેદાર રેટ્રો ડાઇનર બ્રાન્ડ.',
      'wk.r1': 'બ્રાન્ડિંગ · સોશિયલ મીડિયા · ક્રિએટિવ', 'wk.r2': 'લોગો · સોશિયલ મીડિયા · તહેવારની પોસ્ટ', 'wk.r3': 'લોગો · મેસ્કોટ · મેનુ · પેકેજિંગ', 'wk.r4': 'લોગો · બ્રાન્ડ ઓળખ · મર્ચ · સાઇનેજ',
      'wk.r5': 'લોગો · મેસ્કોટ · પેકેજિંગ · સ્ટેશનરી', 'wk.r6': 'લોગો · પેકેજિંગ · સ્ટોરફ્રન્ટ · લોયલ્ટી કાર્ડ', 'wk.r7': 'લોગો · પેકેજિંગ · લેબલ · શોપિંગ બેગ', 'wk.r8': 'લોગો · મેસ્કોટ · પેકેજિંગ · સ્ટીકર',
      'wk.vlabel': '(02) રીલ્સ અને ફિલ્મ', 'wk.vtitle': 'સ્ક્રોલ અટકાવે એવા નાના વીડિયો', 'wk.vnote': 'અવાજ સાથે જોવા માટે રીલ કે ફિલ્મ પર ટેપ કરો.',
      'wk.v6': 'Raw Boost એનર્જી ડ્રિંક', 'wk.v7': 'જ્યાં વિચારો અમલમાં ફેરવાય', 'wk.vb7': 'મિડવેવ લોગો રીવીલ',
      'wk.f1': 'લંકા દહન', 'wk.fb1': 'મિડવેવ ઓરિજિનલ · AI CGI શોર્ટ ફિલ્મ', 'wk.ft1': 'શોર્ટ ફિલ્મ', 'wk.f2': 'દાવત જીરા', 'wk.fb2': 'દાવત સોફ્ટ ડ્રિંક્સ · CGI એડ ફિલ્મ', 'wk.ft2': 'એડ ફિલ્મ',
      'wk.v1': 'સુવર્ણ બચત યોજના 2026', 'wk.v2': 'બે રિંગ, એક વાર્તા', 'wk.v3': 'એમરલ્ડ નેકલેસ', 'wk.v4': 'ઉનાળાની ચમકતી ભવ્યતા', 'wk.v5': 'LaZure ફેસ અને બોડી ઓઇલ', 'wk.vb4': 'નેચરલ ડાયમંડ નેકલેસ',
      'wk.rlabel': '(03) આંકડા', 'wk.rtitle': 'આંકડામાં અમારું કામ',
      'wk.n1': 'આ પોર્ટફોલિયોમાં બ્રાન્ડ', 'wk.n2': 'સંપૂર્ણ બ્રાન્ડ ઓળખ',
      'wk.cta.t': 'મનમાં કોઈ પ્રોજેક્ટ છે?', 'wk.cta.d': 'અમને જણાવો. અમે એક કામકાજના દિવસમાં જવાબ આપીએ છીએ.',
      /* about page */
      'ab.kicker': 'અમારા વિશે', 'ab.t1': 'નાની ટીમ.', 'ab.t2': 'મોટી લહેર.', 'ab.since': 'શરૂઆત',
      'ab.lead': 'મિડવેવ ભાવનગર, ગુજરાતની ક્રિએટિવ એજન્સી છે. અમે મહત્વાકાંક્ષી વ્યવસાયોને વધુ સારા દેખાવા, વધુ વેચવા અને ઓનલાઇન વિકસવામાં મદદ કરીએ છીએ.',
      'ab.slabel': '(01) અમારી કહાની', 'ab.stitle': 'એક સરળ વિચારથી શરૂઆત',
      'ab.sp1': 'મોટાભાગના વ્યવસાયોને વધુ ઘોંઘાટની જરૂર નથી. તેમને સ્પષ્ટ બ્રાન્ડ, કામ કરતી વેબસાઇટ અને સાચા લોકો સુધી પહોંચતું માર્કેટિંગ જોઈએ છે.',
      'ab.sp2': 'મિડવેવની શરૂઆત 2026માં ભાવનગરમાં એક સરળ વિચારથી થઈ: AIની મદદથી બનેલું, વિકાસ માટેનું ક્રિએટિવ કામ. અમે સ્ટાર્ટઅપ, દુકાનો અને વિકસતી કંપનીઓ સાથે કામ કરતી નાની, કેન્દ્રિત ટીમ છીએ.',
      'ab.vlabel': '(02) અમે શું માનીએ છીએ', 'ab.vtitle': 'ચાર બાબતો જેમાં અમે ક્યારેય સમાધાન નથી કરતા',
      'ab.v1t': 'સરળ રાખો', 'ab.v1d': 'સ્પષ્ટ ડિઝાઇન ચતુર ડિઝાઇન કરતાં સારી. જે વચ્ચે આવે તે અમે દૂર કરીએ છીએ.',
      'ab.v2t': 'પ્રામાણિક રહો', 'ab.v2d': 'શું કામ કરશે અને શું નહીં, તે અમે તમને સીધું કહીએ છીએ.',
      'ab.v3t': 'બધું માપો', 'ab.v3d': 'સારી ડિઝાઇન તમારા આંકડામાં દેખાવી જોઈએ.',
      'ab.v4t': 'એક ટીમ બનીને', 'ab.v4d': 'તમે સીધા કામ કરનાર લોકો સાથે વાત કરો છો.',
      'ab.tlabel': '(03) સ્થાપક', 'ab.ttitle': 'મિડવેવ પાછળની વ્યક્તિ',
      'ab.r1': 'સ્થાપક અને CEO',
      'ab.fbio': 'અભિ રાઠોડ ભાવનગર સ્થિત મિડવેવના સ્થાપક અને CEO છે. દિલથી ડિઝાઇનર એવા અભિ સ્ટુડિયોના વિઝન અને વિકાસનું નેતૃત્વ કરે છે, અને કાફે બ્રાન્ડ અને જ્વેલરી કેમ્પેઇનથી લઈને CGI ફિલ્મ સુધી, દરેક પ્રોજેક્ટને પહેલા વિચારથી લોન્ચ સુધી માર્ગદર્શન આપે છે.',
      'ab.plabel': '(04) અમે કેવી રીતે કામ કરીએ છીએ',
      'ab.cta.t': 'અમારી સાથે કામ કરવું છે?', 'ab.cta.d': 'તમારા વ્યવસાય અને લક્ષ્ય વિશે જણાવો. અમે આગળનું શ્રેષ્ઠ પગલું સૂચવીશું.',
      /* contact page */
      'ct.kicker': 'સંપર્ક', 'ct.t1': 'ચાલો વાત કરીએ', 'ct.t2': 'તમારા પ્રોજેક્ટ વિશે.', 'ct.reply': 'જવાબ',
      'ct.lead': 'ફોર્મ ભરો અથવા અમને સીધો સંપર્ક કરો. અમે એક કામકાજના દિવસમાં જવાબ આપીએ છીએ.',
      'ct.flabel': '(01) સંદેશ મોકલો', 'ct.ftitle': 'તમને શું જોઈએ છે તે જણાવો',
      'form.phone': 'ફોન (વૈકલ્પિક)', 'form.company': 'કંપની (વૈકલ્પિક)', 'form.budget': 'બજેટ',
      'form.b0': 'હજુ નક્કી નથી', 'form.b1': '₹50,000 થી ઓછું', 'form.b2': '₹50,000 – ₹1,50,000', 'form.b3': '₹1,50,000 – ₹5,00,000', 'form.b4': '₹5,00,000 થી વધુ',
      'ct.direct': 'સીધી વાત કરવી છે?', 'ct.email': 'ઈમેલ', 'ct.wa': 'WhatsApp પર વાત કરો',
      'ct.hours': 'કામનો સમય', 'ct.hoursv': 'સોમ – શનિ, 10:00 – 19:00', 'ct.social': 'અમને ફોલો કરો',
      'ct.visit': 'અમારી મુલાકાત લો', 'ct.map': 'Google Maps માં ખોલો',
      'ct.nlabel': '(02) આગળ શું થશે', 'ct.ntitle': 'ત્રણ સરળ પગલાં',
      'ct.n1t': 'અમે જવાબ આપીએ', 'ct.n1d': 'એક કામકાજના દિવસમાં, થોડા ટૂંકા પ્રશ્નો સાથે.',
      'ct.n2t': 'ટૂંકો કોલ', 'ct.n2d': 'તમારા લક્ષ્ય સમજવા માટે 30 મિનિટનો મફત કોલ.',
      'ct.n3t': 'સ્પષ્ટ પ્રસ્તાવ', 'ct.n3d': 'સમયમર્યાદા અને કિંમત સાથેનો પ્લાન — કોઈ આશ્ચર્ય નહીં.',
      'ct.qlabel': '(03) પ્રશ્નો', 'ct.qtitle': 'વારંવાર પૂછાતા પ્રશ્નો',
      'ct.q1': 'વેબસાઇટ બનાવવાનો ખર્ચ કેટલો થાય?', 'ct.a1': 'મોટાભાગની બિઝનેસ વેબસાઇટ ₹50,000 થી શરૂ થાય છે. ટૂંકા કોલ પછી અમે નક્કી કિંમત જણાવીએ છીએ.',
      'ct.q2': 'પ્રોજેક્ટમાં કેટલો સમય લાગે?', 'ct.a2': 'બ્રાન્ડ આઇડેન્ટિટીમાં 3–5 અઠવાડિયા અને વેબસાઇટમાં 4–8 અઠવાડિયા લાગે છે, કદ પ્રમાણે.',
      'ct.q3': 'શું તમે ગુજરાત બહારના ગ્રાહકો સાથે કામ કરો છો?', 'ct.a3': 'હા. અમે વિડિયો કોલ દ્વારા આખા ભારત અને વિદેશના ગ્રાહકો સાથે કામ કરીએ છીએ.',
      'ct.q4': 'શું હું જાતે વેબસાઇટ અપડેટ કરી શકીશ?', 'ct.a4': 'હા. અમે સહેલાઈથી બદલી શકાય તેવી વેબસાઇટ બનાવીએ છીએ અને વાપરતા શીખવીએ છીએ.',
      'foot.t': 'બ્રાન્ડ, વેબસાઇટ અને કેમ્પેઇન જે લહેર સર્જે.', 'footer.rights': 'બધા અધિકાર સુરક્ષિત.'
    }
  };

  var html = document.documentElement;
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function setLang(lang) {
    if (!T[lang]) lang = 'en';
    var dict = T[lang];
    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var k = el.getAttribute('data-i18n');
      if (dict[k] !== undefined) el.textContent = dict[k];
    });
    html.lang = lang;
    document.querySelectorAll('.lang__btn').forEach(function (b) {
      var on = b.dataset.lang === lang;
      b.classList.toggle('is-active', on);
      b.setAttribute('aria-pressed', on);
    });
    try { localStorage.setItem('mw-lang', lang); } catch (e) {}
  }
  document.querySelectorAll('.lang__btn').forEach(function (b) {
    b.addEventListener('click', function () { setLang(b.dataset.lang); });
  });
  var saved = 'en';
  try { saved = localStorage.getItem('mw-lang') || 'en'; } catch (e) {}
  if (saved !== 'en') setLang(saved);

  /* ---------- Mobile menu ---------- */
  var burger = document.getElementById('burger');
  var menu = document.getElementById('menu');
  function closeMenu() { menu.classList.remove('is-open'); burger.setAttribute('aria-expanded', 'false'); document.body.style.overflow = ''; }
  burger.addEventListener('click', function () {
    var open = menu.classList.toggle('is-open');
    burger.setAttribute('aria-expanded', open);
    document.body.style.overflow = open ? 'hidden' : '';
  });
  menu.addEventListener('click', function (e) { if (e.target.closest('a')) closeMenu(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeMenu(); });
  window.addEventListener('resize', function () { if (window.innerWidth > 860) closeMenu(); });

  /* ---------- Active nav (scroll spy) ---------- */
  var navLinks = {};
  document.querySelectorAll('.rail__link').forEach(function (a) { navLinks[a.dataset.nav] = a; });

  if ('IntersectionObserver' in window) {
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        var key = en.target.dataset.nav;
        Object.keys(navLinks).forEach(function (k) { navLinks[k].classList.toggle('is-active', k === key); });
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    document.querySelectorAll('section[data-nav]').forEach(function (s) { spy.observe(s); });

    /* reveal */
    var rv = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('is-in'); rv.unobserve(en.target); }
      });
    }, { threshold: 0.12 });
    document.querySelectorAll('.reveal').forEach(function (el) { rv.observe(el); });

    /* count-up */
    var cu = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        cu.unobserve(en.target);
        if (reduce) return;
        var el = en.target, end = +el.dataset.count, suf = el.dataset.suffix || '', t0 = null;
        setTimeout(function () { el.textContent = end + suf; }, 1500);
        requestAnimationFrame(function step(ts) {
          if (!t0) t0 = ts;
          var p = Math.min((ts - t0) / 1200, 1);
          el.textContent = Math.round(end * (1 - Math.pow(1 - p, 3))) + suf;
          if (p < 1) requestAnimationFrame(step);
        });
      });
    }, { threshold: 0.6 });
    document.querySelectorAll('[data-count]').forEach(function (el) { cu.observe(el); });
  } else {
    document.querySelectorAll('.reveal').forEach(function (el) { el.classList.add('is-in'); });
  }
  var pg = document.body.dataset.page || 'home';
  if (navLinks[pg]) navLinks[pg].classList.add('is-active');

  /* ---------- Services accordion ---------- */
  var items = document.querySelectorAll('.acc__item');
  items.forEach(function (it) {
    it.querySelector('.acc__btn').addEventListener('click', function () {
      var willOpen = !it.classList.contains('is-open');
      items.forEach(function (o) {
        o.classList.remove('is-open');
        o.querySelector('.acc__btn').setAttribute('aria-expanded', 'false');
      });
      if (willOpen) {
        it.classList.add('is-open');
        it.querySelector('.acc__btn').setAttribute('aria-expanded', 'true');
      }
    });
  });

  /* ---------- Work: filter + cursor preview ---------- */
  var tabs = document.querySelectorAll('.tab');
  var rows = document.querySelectorAll('#rows > li, #cards > article');
  var countEl = document.getElementById('count');
  tabs.forEach(function (t) {
    t.addEventListener('click', function () {
      tabs.forEach(function (x) { x.classList.toggle('is-active', x === t); });
      var f = t.dataset.filter, n = 0;
      rows.forEach(function (li) {
        var show = f === 'all' || li.dataset.cat === f;
        li.classList.toggle('is-hidden', !show);
        var no = li.querySelector('.row__no');
        if (show) { n++; if (no) no.textContent = (n < 10 ? '0' : '') + n; }
      });
      if (countEl) countEl.textContent = (n < 10 ? '0' : '') + n;
    });
  });

  var peek = document.getElementById('peek');
  var peekImg = peek ? peek.querySelector('img') : null;
  var canHover = window.matchMedia('(hover: hover) and (min-width: 861px)').matches;
  if (canHover && peek) {
    var tx = 0, ty = 0, cx = 0, cy = 0, raf = null;
    function loop() {
      cx += (tx - cx) * 0.18; cy += (ty - cy) * 0.18;
      peek.style.transform = 'translate(' + cx + 'px,' + cy + 'px)';
      raf = Math.abs(tx - cx) + Math.abs(ty - cy) > 0.5 ? requestAnimationFrame(loop) : null;
    }
    document.querySelectorAll('.row').forEach(function (r) {
      r.addEventListener('mouseenter', function (e) {
        peekImg.src = r.dataset.img;
        tx = cx = e.clientX + 28; ty = cy = e.clientY - 110;
        peek.style.transform = 'translate(' + cx + 'px,' + cy + 'px)';
        peek.classList.add('is-on');
      });
      r.addEventListener('mousemove', function (e) {
        tx = e.clientX + 28; ty = e.clientY - 110;
        if (!raf) raf = requestAnimationFrame(loop);
      });
      r.addEventListener('mouseleave', function () { peek.classList.remove('is-on'); });
    });
    window.addEventListener('scroll', function () { peek.classList.remove('is-on'); }, { passive: true });
  }

  /* ---------- Testimonials ---------- */
  var qs = document.querySelectorAll('.q');
  var qcur = document.getElementById('qcur');
  var qi = 0;
  function showQ(n) {
    qi = (n + qs.length) % qs.length;
    qs.forEach(function (q, k) { q.classList.toggle('is-active', k === qi); });
    qcur.textContent = '0' + (qi + 1);
  }
  if (qs.length) {
    document.getElementById('qnext').addEventListener('click', function () { showQ(qi + 1); });
    document.getElementById('qprev').addEventListener('click', function () { showQ(qi - 1); });
  }

  /* ---------- Contact form ---------- */
  var form = document.getElementById('form');
  var ok = document.getElementById('form-ok');
  function check(input, valid) { input.closest('.field').classList.toggle('is-bad', !valid); return valid; }
  if (form) form.addEventListener('submit', function (e) {
    e.preventDefault();
    var n = check(form.name, form.name.value.trim().length > 1);
    var m = check(form.email, /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.value.trim()));
    var g = check(form.message, form.message.value.trim().length > 4);
    ok.hidden = true;
    if (!(n && m && g)) { (form.querySelector('.is-bad input, .is-bad textarea') || form.name).focus(); return; }
    // Build a WhatsApp message to Midwave from whatever fields this form has
    var val = function (name) { var el = form.elements[name]; return el ? el.value.trim() : ''; };
    var pickText = function (name) { var el = form.elements[name]; return el && el.selectedIndex > -1 ? el.options[el.selectedIndex].text.trim() : ''; };
    var lines = ['Hello Midwave! New enquiry from the website:', ''];
    var add = function (label, v) { if (v) lines.push('*' + label + ':* ' + v); };
    add('Name', val('name'));
    add('Email', val('email'));
    add('Phone', val('phone'));
    add('Company', val('company'));
    add('Service', pickText('type'));
    add('Budget', pickText('budget'));
    lines.push('', '*Message:*', val('message'));
    var url = 'https://wa.me/919974742545?text=' + encodeURIComponent(lines.join('\n'));
    var win = window.open(url, '_blank');
    if (win) win.opener = null; else window.location.href = url;  // popup blocked: open it here instead
    form.reset();
    ok.hidden = false;
  });
  if (form) form.addEventListener('input', function (e) {
    var f = e.target.closest('.field'); if (f) f.classList.remove('is-bad');
  });

  /* ---------- Round CTA: small, hides while scrolling down and near other CTAs ---------- */
  var fab = document.querySelector('.fab');
  if (fab) {
    if (document.body.dataset.page === 'contact') {
      fab.classList.add('is-gone');
    } else {
      var lastY = window.scrollY;
      window.addEventListener('scroll', function () {
        var y = window.scrollY;
        if (Math.abs(y - lastY) > 6) {
          fab.classList.toggle('is-tucked', y > lastY && y > 300);
          lastY = y;
        }
      }, { passive: true });
      if ('IntersectionObserver' in window) {
        var near = new Set();
        var io = new IntersectionObserver(function (entries) {
          entries.forEach(function (en) { if (en.isIntersecting) near.add(en.target); else near.delete(en.target); });
          fab.classList.toggle('is-away', near.size > 0);
        }, { threshold: 0.15 });
        document.querySelectorAll('#contact, .cta, .foot').forEach(function (el) { io.observe(el); });
      }
    }
  }

  /* ---------- Work: reels (click to play with sound, one at a time) ---------- */
  var reels = document.querySelectorAll('.reel');
  reels.forEach(function (reel) {
    var v = reel.querySelector('video'), btn = reel.querySelector('.reel__play');
    if (!v || !btn) return;
    btn.addEventListener('click', function () {
      reel.classList.add('is-playing');
      v.controls = true;
      var p = v.play(); if (p && p.catch) p.catch(function () {});
    });
    v.addEventListener('play', function () {
      reel.classList.add('is-playing');
      reels.forEach(function (o) { var ov = o.querySelector('video'); if (o !== reel && ov && !ov.paused) ov.pause(); });
    });
    v.addEventListener('ended', function () {
      reel.classList.remove('is-playing');
      v.controls = false; v.load();
    });
  });

  /* ---------- Work hero: the 3 photo cards fly away and the next 3 projects come in ---------- */
  var stack = document.querySelector('.stack');
  if (stack) {
    var SET = [
      ['koffeeco', 'Koffeeco'], ['foxy-brews', 'Foxy Brews'], ['metrix', 'Metrix'],
      ['shreenatham', 'Shreenatham'], ['varni', 'Varni Diamonds'], ['mr-cosmo', 'Mr. Cosmo'],
      ['bendito', 'Bendito'], ['sizzle-shack', 'Sizzle Shack']
    ];
    var cards = [].slice.call(stack.querySelectorAll('.stack__card'));
    var first = 0, busy = false, hoverTimer = 0;
    var canHover = window.matchMedia('(hover: hover)').matches;
    var still = window.matchMedia('(prefers-reduced-motion: reduce)').matches || !cards[0].animate;
    // where each card flies to when it leaves (left, up-right, down)
    var OUT = ['translate(-320px,-40px) rotate(-28deg)', 'translate(300px,-260px) rotate(24deg)', 'translate(40px,320px) rotate(-14deg)'];

    var pick = function (i) { return SET[(first + i) % SET.length]; };
    var fill = function () {
      cards.forEach(function (c, i) {
        var p = pick(i);
        c.querySelector('img').src = 'assets/work/' + p[0] + '-sm.jpg';
        c.querySelector('figcaption').textContent = p[1];
      });
    };
    // load the other project photos once the page has settled, so swaps never flash
    window.addEventListener('load', function () {
      setTimeout(function () { SET.forEach(function (p) { new Image().src = 'assets/work/' + p[0] + '-sm.jpg'; }); }, 1200);
    });

    var swap = function () {
      if (busy) return;
      busy = true;
      first = (first + 3) % SET.length;
      if (still) { fill(); busy = false; return; }
      var from = cards.map(function (c) { var t = getComputedStyle(c).transform; return t === 'none' ? '' : t; });
      var leaving = cards.map(function (c, i) {
        return c.animate([
          { transform: from[i], opacity: 1 },
          { transform: from[i] + ' ' + OUT[i], opacity: 0 }
        ], { duration: 460, delay: i * 60, easing: 'cubic-bezier(.5,0,.75,0)', fill: 'forwards' });
      });
      leaving[leaving.length - 1].onfinish = function () {
        fill();
        cards.forEach(function (c, i) {
          leaving[i].cancel();
          var to = getComputedStyle(c).transform; to = to === 'none' ? '' : to;
          var a = c.animate([
            { transform: to + ' translate(0,280px) rotate(16deg) scale(.7)', opacity: 0 },
            { transform: to, opacity: 1 }
          ], { duration: 640, delay: i * 90, easing: 'cubic-bezier(.2,.8,.2,1)', fill: 'backwards' });
          if (i === cards.length - 1) a.onfinish = function () { busy = false; };
        });
      };
    };

    if (canHover) {
      // let the cards spread first, then swap once per hover
      stack.addEventListener('mouseenter', function () { hoverTimer = setTimeout(swap, 650); });
      stack.addEventListener('mouseleave', function () { clearTimeout(hoverTimer); });
    } else {
      stack.addEventListener('click', swap);
    }
  }

  /* ---------- Footer: the grid ripples like water around the cursor (desktop only) ---------- */
  var foot = document.querySelector('.foot');
  var fine = window.matchMedia('(hover: hover) and (pointer: fine) and (min-width: 861px)');
  var calm = window.matchMedia('(prefers-reduced-motion: reduce)');
  if (foot && fine.matches && !calm.matches && window.HTMLCanvasElement) {
    var cv = document.createElement('canvas');
    cv.className = 'foot__wave';
    cv.setAttribute('aria-hidden', 'true');
    foot.insertBefore(cv, foot.firstChild);
    foot.classList.add('has-wave');
    var ctx = cv.getContext('2d');
    var GAP = 32, STEP = 8, REACH = 300;
    var W = 0, H = 0, mx = -9999, my = -9999, inside = false, amp = 0, raf = 0, t0 = performance.now();

    var bend = function (x, y, t) {
      var dx = x - mx, dy = y - my, d = Math.sqrt(dx * dx + dy * dy);
      if (d > REACH || amp < 0.01) return [x, y];
      var k = amp * 12 * Math.sin(d / 20 - t * 4.2) * Math.exp(-d / 110);
      var n = d || 1;
      return [x + dx / n * k, y + dy / n * k];
    };
    var draw = function () {
      var t = (performance.now() - t0) / 1000, x, y, p;
      ctx.clearRect(0, 0, W, H);
      ctx.lineWidth = 1;
      // straight lines far from the cursor
      ctx.strokeStyle = 'rgba(143,169,255,.15)';
      ctx.beginPath();
      for (x = GAP - 0.5; x < W; x += GAP) if (amp < 0.01 || Math.abs(x - mx) > REACH) { ctx.moveTo(x, 0); ctx.lineTo(x, H); }
      for (y = GAP - 0.5; y < H; y += GAP) if (amp < 0.01 || Math.abs(y - my) > REACH) { ctx.moveTo(0, y); ctx.lineTo(W, y); }
      ctx.stroke();
      if (amp < 0.01) return;
      // rippling lines near the cursor, a little brighter
      var glow = ctx.createRadialGradient(mx, my, 0, mx, my, REACH);
      glow.addColorStop(0, 'rgba(143,169,255,' + (0.15 + 0.3 * amp) + ')');
      glow.addColorStop(1, 'rgba(143,169,255,.15)');
      ctx.strokeStyle = glow;
      ctx.beginPath();
      for (x = GAP - 0.5; x < W; x += GAP) {
        if (Math.abs(x - mx) > REACH) continue;
        for (y = 0; y <= H; y += STEP) { p = bend(x, y, t); if (y === 0) ctx.moveTo(p[0], p[1]); else ctx.lineTo(p[0], p[1]); }
      }
      for (y = GAP - 0.5; y < H; y += GAP) {
        if (Math.abs(y - my) > REACH) continue;
        for (x = 0; x <= W; x += STEP) { p = bend(x, y, t); if (x === 0) ctx.moveTo(p[0], p[1]); else ctx.lineTo(p[0], p[1]); }
      }
      ctx.stroke();
      if (amp > 0.01) {
        var g = ctx.createRadialGradient(mx, my, 0, mx, my, 180);
        g.addColorStop(0, 'rgba(51,102,255,' + (0.18 * amp) + ')');
        g.addColorStop(1, 'rgba(51,102,255,0)');
        ctx.fillStyle = g;
        ctx.fillRect(mx - 180, my - 180, 360, 360);
      }
    };
    var tick = function () {
      amp += ((inside ? 1 : 0) - amp) * 0.06;
      if (!inside && amp < 0.01) { amp = 0; raf = 0; draw(); return; }
      draw();
      raf = requestAnimationFrame(tick);
    };
    var size = function () {
      var dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = foot.clientWidth; H = foot.clientHeight;
      cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      draw();
    };
    foot.addEventListener('pointermove', function (e) {
      var r = foot.getBoundingClientRect();
      mx = e.clientX - r.left; my = e.clientY - r.top; inside = true;
      if (!raf) raf = requestAnimationFrame(tick);
    });
    foot.addEventListener('pointerleave', function () { inside = false; });
    // stop when the footer scrolls out of view without a pointerleave
    new IntersectionObserver(function (en) { if (!en[0].isIntersecting) inside = false; }).observe(foot);
    if (window.ResizeObserver) new ResizeObserver(size).observe(foot); else window.addEventListener('resize', size);
    size();
  }

  var yr = document.getElementById('year'); if (yr) yr.textContent = new Date().getFullYear();
})();
