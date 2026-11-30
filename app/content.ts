export const locales = ['ar', 'en'] as const;
export type Locale = typeof locales[number];
export function isLocale(value: string): value is Locale {
  return value === 'ar' || value === 'en';
}

export const portfolio = 'https://thth.ly/wp-content/uploads/2022/12/شركة-12.pptx';
export const contact = { email: 'info@thth.ly', phone: '+218913919072', whatsapp: '218927323896' };
export const copy = {
 ar: {
  brand:'تنميات الحياة', legal:'شركة تنميات الحياة للدراسات والأعمال البيئية والأثرية',
  title:'دراسات تبدأ من الميدان', heroLines:['دراسات تبدأ','من الميدان'],
  description:'تقييم الأثر البيئي، والدراسات الأثرية، والقياسات الميدانية للمشاريع والمنشآت.',
  cta:'استكشف مجالات العمل', sceneLabel:'مشهد تصوّري للمسح الميداني',
  skip:'انتقل إلى المحتوى', menu:'القائمة الرئيسية', nav:['عن الشركة','مجالات العمل','أعمالنا','شركاؤنا','تواصل معنا'],
  contactButton:'تواصل معنا', services:'مجالات العمل', serviceIntro:'من التقييم الميداني إلى المعالجة والتدريب.',
  areas:[
   ['التقييم والدراسات البيئية','تقييم الأثر والأداء البيئي، والمراجعات والمسوحات الأساسية.'],
   ['القياسات والتحاليل والتفتيش','اختبارات وتحاليل وقياسات، إلى جانب المعايرة والتحقق والتفتيش الهندسي.'],
   ['الدراسات والأعمال الأثرية','دراسات ميدانية وتوصيات لحماية المواقع الأثرية من العوامل البيئية.'],
   ['المياه ومعالجة الصرف','دراسة وتصميم محطات المعالجة والإشراف على تنفيذها.'],
   ['المخلفات ومعالجة التلوث','خطط إدارة المخلفات ومعالجة المواقع الملوثة والتلوث البحري.'],
   ['السلامة المهنية والتدريب','دراسات السلامة والصحة المهنية ودورات في البيئة والجودة والسلامة.']
  ],
  about:'عن تنميات الحياة', aboutText:'شركة ليبية للدراسات والأعمال البيئية والأثرية. تشمل أعمالها تقييم أداء المنشآت، وإجراء الفحوصات والتحاليل، وتصميم المشاريع البيئية والإشراف على تنفيذها.',
  registration:'السجل التجاري', chamber:'الغرفة التجارية', location:'الخمس، ليبيا',
  sceneTitle:'جهاز المسح الميداني', sceneText:'نموذج توضيحي لجهاز يُستخدم في أعمال المسح. حرّك زاوية النظر لمعاينة عناصره.', orbit:'زاوية النظر', sceneFallback:'رسم توضيحي لجهاز المسح الميداني',
  work:'أعمال منشورة', workIntro:'نماذج من دراسات تقييم الأثر البيئي الواردة في عرض أعمال الشركة.',
  projects:[['مصنع قضبان ودرفلة حديد','حلوفة، زليتن'],['إعادة تدوير البطاريات','الكراريم، مصراتة'],['مصنع طحن الإسمنت','حلوفة، زليتن']],
  portfolio:'عرض أعمال الشركة (PPTX)', photos:'من صور الشركة', field:'القياسات الميدانية', lab:'عينات في المختبر', close:'إغلاق الصورة',
  partners:'من شركائنا', partner:'المركز الليبي لدراسات وبحوث علوم وتكنولوجيا البيئة',
  contactTitle:'لنناقش مشروعك', contactIntro:'أخبرنا عن طبيعة المشروع وموقعه والخدمة التي تحتاجها.',
  name:'الاسم أو الجهة', area:'مجال العمل', choose:'اختر مجال العمل', other:'استفسار آخر', message:'تفاصيل المشروع', whatsapp:'متابعة عبر واتساب', direct:'واتساب مباشر',
  help:'يفتح واتساب مسودة الرسالة لتراجعها قبل الإرسال.', top:'العودة للأعلى'
 },
 en: {
  brand:'Tanmiyat Al-Hayat', legal:'Tanmiyat Al-Hayat Company for Environmental and Archaeological Studies and Works',
  title:'Studies that start in the field', heroLines:['Studies that start','in the field'],
  description:'Environmental impact assessments, archaeological studies and field measurements for projects and facilities.',
  cta:'Explore our services', sceneLabel:'Illustrative field survey scene',
  skip:'Skip to content', menu:'Main navigation', nav:['About','Services','Our work','Partners','Contact'],
  contactButton:'Contact us', services:'Areas of work', serviceIntro:'From field assessment to treatment and training.',
  areas:[
   ['Environmental assessment and studies','Environmental impact and performance assessments, audits and baseline surveys.'],
   ['Measurement, testing and inspection','Measurements and laboratory tests, plus calibration, verification and engineering inspection.'],
   ['Archaeological studies and works','Field studies and recommendations to protect archaeological sites from environmental factors.'],
   ['Water and wastewater treatment','Studies, treatment plant design and implementation supervision.'],
   ['Waste management and remediation','Waste management plans and remediation of contaminated sites and marine pollution.'],
   ['Occupational safety and training','Occupational health and safety studies, with training in environment, quality and safety.']
  ],
  about:'About Tanmiyat Al-Hayat', aboutText:'A Libyan company specialising in environmental and archaeological studies and works. Its work includes facility assessments, testing and analysis, and the design and supervision of environmental projects.',
  registration:'Commercial registration', chamber:'Chamber of commerce', location:'Al Khums, Libya',
  sceneTitle:'Field survey instrument', sceneText:'Explore an illustrative survey instrument and view it from different angles.', orbit:'Viewing angle', sceneFallback:'Illustration of a field survey instrument',
  work:'Published work', workIntro:'Selected environmental impact studies listed in the company portfolio.',
  projects:[['Steel bar and rolling mill','Halūfa, Zliten'],['Battery recycling plant','Al Kararim, Misrata'],['Cement grinding plant','Halūfa, Zliten']],
  portfolio:'Company portfolio (PPTX)', photos:'From the company gallery', field:'Field measurements', lab:'Laboratory samples', close:'Close image',
  partners:'One of our partners', partner:'Libyan Studies and Research Center for Environmental Science and Technology',
  contactTitle:'Let’s discuss your project', contactIntro:'Tell us about the project, its location and the service you need.',
  name:'Name or organisation', area:'Service area', choose:'Choose a service area', other:'Other enquiry', message:'Project details', whatsapp:'Continue on WhatsApp', direct:'Chat on WhatsApp',
  help:'WhatsApp opens a draft that you can review before sending.', top:'Back to top'
 }
};

