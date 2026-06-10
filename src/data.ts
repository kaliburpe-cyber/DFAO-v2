/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import {
  Post,
  Program,
  Project,
  Story,
  GalleryItem,
  TeamMember,
  Testimonial,
  Partner,
  SiteSettings
} from './types';

export const TRANSLATIONS = {
  en: {
    nav: {
      home: 'Home',
      about: 'About Us',
      programs: 'Programs',
      projects: 'Projects',
      stories: 'Impact Stories',
      gallery: 'Gallery',
      blog: 'News & Blog',
      contact: 'Contact',
      donate: 'Donate',
      admin: 'CMS Portal'
    },
    hero: {
      eyebrow: 'Disability Advocacy • Kathmandu, Nepal',
      heading: 'Empowering Differently Abled Communities',
      subtext: 'We work alongside people with disabilities to build inclusive communities, advocate for fundamental rights, and create lasting sustainable change across Nepal.',
      cta_primary: 'Explore Programs',
      cta_secondary: 'Learn More',
      trust_signal: 'Est. 2010 • Registered NGO • 500+ Beneficiaries • 12+ Districts'
    },
    about: {
      eyebrow: 'Our Foundation',
      heading: 'Dignity, Inclusion, and Empowerment',
      founding_title: 'Our Story',
      founding_text: 'DFAO (Disabled-Friendly Advocacy Organization) was founded in 2010 in Gokarneshwor-4, Kathmandu, with a core belief: disability is not inability. Our mission is to break systemic bounds and advocate for an environment where every individual, regardless of physical or cognitive variation, enjoys full human rights, education, and vocational opportunity in Nepal.',
      mission_title: 'Our Mission',
      mission_text: 'To champion the rights and dignity of differently abled individuals through active public advocacy, skill-building networks, and community partnership.',
      vision_title: 'Our Vision',
      vision_text: 'An accessible, prejudice-free Nepal where all citizens enjoy equal social, financial, and political participation.',
      values_title: 'Our Core Values',
      timeline_title: 'Thirteen Years of Steady Growth',
      timeline_sub: 'A timeline of key institutional achievements since our establishment under the Social Welfare Council.',
      team_title: 'Our Team',
      transparency_title: 'Transparency & Compliance',
      transparency_desc: 'As a trusted national non-profit, we maintain audited compliance according to standard NGO regulations in Nepal.'
    },
    programs: {
      eyebrow: 'Sustained Action',
      heading: 'Creating Change Through Action',
      subtext: 'Every program is co-designed alongside our beneficiaries to ensure functional skill transfers, accessibility upgrades, and genuine independence.'
    },
    projects: {
      eyebrow: 'Field Work',
      heading: 'Active Projects on the Ground',
      subtext: 'Tracking our active and completed infrastructure projects across multiple provinces and rural districts.'
    },
    impact: {
      eyebrow: 'Our Reach',
      heading: 'Numbers That Reflect Real Lives Changed',
      subtext: 'Each statistic translates to families supported, barriers deleted, and communities educated.'
    },
    stories: {
      eyebrow: 'Community Voices',
      heading: 'Narratives of Change & Resilience',
      subtext: 'Read personal accounts of triumph, autonomy, and leadership from our beloved program participants.',
      excerpt_caption: 'Story from the field'
    },
    blog: {
      eyebrow: 'Latest Updates',
      heading: 'News, Awareness & Field Reports',
      subtext: 'Stay informed with our regular updates, regulatory advocacy papers, and community achievements.'
    },
    donate: {
      eyebrow: 'Support Our Mission',
      heading: 'Help Us Build An Inclusive Nepal',
      subtext: 'Every contribution — no matter the size — directly funds the local procurement of assistive devices, vocational trainers, and inclusive educational materials.',
      instructions: 'Direct Bank Transfers:'
    },
    contact: {
      eyebrow: 'Contact Info',
      heading: 'Get in Touch with Our Office',
      subtext: 'We are situated in Gokarneshwor-4, Kathmandu. Use the form below to initiate partnerships or register queries.',
      hours: 'Office Hours',
      weekdays: 'Sunday – Friday',
      timing: '9:00 AM – 5:00 PM',
      map_label: 'Office Location Map'
    },
    footer: {
      brand_sub: 'Empowering differently abled communities and advocating for universal accessibility across Nepal.',
      quick_links: 'Navigate',
      programs: 'Our Programs',
      get_involved: 'Support Us',
      contact: 'Office Address',
      newsletter_title: 'Stay Connected',
      newsletter_sub: 'Sign up to receive periodic project digests, newsletters, and advocacy updates.',
      newsletter_placeholder: 'Your email address',
      newsletter_btn: 'Subscribe',
      copyright: '© 2026 DFAO Nepal. All rights reserved. • Registered NGO Nepal • SWC Affiliated.',
      privacy: 'Privacy Policy',
      terms: 'Terms of Use',
      accessibility: 'Accessibility Statement'
    },
    common: {
      learn_more: 'Learn More',
      view_all: 'View All',
      view_project: 'View Project Details',
      read_more: 'Read Article',
      send_message: 'Send Message',
      submitting: 'Submitting...',
      ongoing: 'Ongoing',
      completed: 'Completed',
      all: 'All',
      objectives: 'Key Objectives',
      outcomes: 'Expected Outcomes',
      beneficiaries: 'Beneficiaries',
      location: 'Locations Reached',
      coordinator: 'Program Coordinator',
      duration: 'Timeline',
      funding: 'Supported By',
      close: 'Close',
      details: 'Details',
      back: 'Back to List',
      no_results: 'No matches found. Try adjusting your filters.',
      search_placeholder: 'Search keywords...'
    }
  },
  ne: {
    nav: {
      home: 'गृहपृष्ठ',
      about: 'हाम्रो बारेमा',
      programs: 'कार्यक्रमहरू',
      projects: 'परियोजनाहरू',
      stories: 'सफलताका कथाहरू',
      gallery: 'ग्यालरी',
      blog: 'समाचार र ब्लग',
      contact: 'सम्पर्क',
      donate: 'सहयोग गर्नुहोस्',
      admin: 'प्रशासक'
    },
    hero: {
      eyebrow: 'अपाङ्गता वकालत • काठमाडौं, नेपाल',
      heading: 'अपाङ्गता भएका समुदायको सशक्तीकरण',
      subtext: 'हामी अपाङ्गता भएका व्यक्तिहरूसँग मिलेर समावेशी समाज निर्माण गर्न, मौलिक अधिकारहरूको वकालत गर्न र नेपालभर दिगो परिवर्तन ल्याउन काम गर्दछौं।',
      cta_primary: 'कार्यक्रमहरू हेर्नुहोस्',
      cta_secondary: 'थप बुझ्नुहोस्',
      trust_signal: 'स्थापना २०१० • दर्ता भएको गैरसरकारी संस्था • ५००+ लाभार्थीहरू • १२+ जिल्लाहरू'
    },
    about: {
      eyebrow: 'हाम्रो स्थापना',
      heading: 'मर्यादा, समावेशीकरण र सशक्तीकरण',
      founding_title: 'हाम्रो कथा',
      founding_text: 'DFAO (अपाङ्गता-मैत्री वकालत संस्था) को स्थापना २०१० मा गोकर्णेश्वर-४, काठमाडौंमा "अपाङ्गता असक्षमता होइन" भन्ने मूल मान्यताका साथ भएको थियो। हाम्रो उद्देश्य नेपालमा सबै व्यक्तिले सम्मानजनक जीवनयापन, शिक्षा र व्यावसायिक अवसरको उपयोग गर्न पाउने वातावरण निर्माण गर्नु हो।',
      mission_title: 'हाम्रो लक्ष्य',
      mission_text: 'सार्वजनिक वकालत, सीप विकास कार्यक्रम र सामुदायिक समझदारीका माध्यमबाट अपाङ्गता भएका व्यक्तिहरूको अधिकार र मर्यादा सुरक्षित गर्नु।',
      vision_title: 'हाम्रो दृष्टिकोण',
      vision_text: 'एक पहुँचयोग्य र भेदभावमुक्त नेपाल जहाँ सबै नागरिकले समान सामाजिक, आर्थिक र राजनीतिक सहभागिता जनाउन पाऊन्।',
      values_title: 'हाम्रा मुख्य मान्यताहरू',
      timeline_title: 'तेह्र वर्षको दिगो यात्रा',
      timeline_sub: 'समाज कल्याण परिषद् सम्बद्ध हाम्रो संस्थाको स्थापना कालदेखिका मुख्य माइलस्टोनहरू।',
      team_title: 'हाम्रो टोली',
      transparency_title: 'पारदर्शिता र अनुपालन',
      transparency_desc: 'एक विश्वसनीय गैरसरकारी संस्थाको रूपमा, हामी नेपाल सरकारको एनजिओ नियमन अनुसार वार्षिक लेखापरीक्षण र पारदर्शिता कायम राख्दछौं।'
    },
    programs: {
      eyebrow: 'निरन्तर पहल',
      heading: 'समावेशी कार्यबाट परिवर्तन',
      subtext: 'हाम्रो प्रत्येक कार्यक्रम लाभार्थीहरूको वास्तविक आवश्यकताका आधारमा आत्मनिर्भरता र पहुँच बढाउन तयार पारिएको छ।'
    },
    projects: {
      eyebrow: 'स्थलगत कार्य',
      heading: 'सञ्चालित मुख्य परियोजनाहरू',
      subtext: 'भौतिक पूर्वाधार विकास र जनचेतना जगाउन नेपालका विभिन्न जिल्लामा सञ्चालित परियोजनाहरू।'
    },
    impact: {
      eyebrow: 'हाम्रो पहुँच',
      heading: 'परिवर्तित जीवनका वास्तविकता',
      subtext: 'हाम्रो हरेक सङ्ख्याले सबल र सीमाहीन समाज निर्माणको प्रतिवद्धता झल्काउँछ।'
    },
    stories: {
      eyebrow: 'सामुदायिक आवाज',
      heading: 'परिवर्तन र दृढताका कथाहरू',
      subtext: 'हाम्रा कार्यक्रमका सहभागीहरूको आत्मनिर्भरता र नेतृत्वको प्रेरक अनुभवहरू पढ्नुहोस्',
      excerpt_caption: 'स्थलगत विवरण'
    },
    blog: {
      eyebrow: 'ताजा अपडेट',
      heading: 'समाचार, सचेतना र स्थलगत रिपोर्ट',
      subtext: 'हाम्रो पछिल्ला भेटघाट, बहस, नीतिगत प्रयास र सामुदायिक प्रगतिको बारेमा थाहा पाउनुहोस्।'
    },
    donate: {
      eyebrow: 'हाम्रो अभियानलाई सहयोग',
      heading: 'एक समावेशी नेपाल निर्माणमा मद्दत',
      subtext: 'तपाईंको सानो सहयोगले पनि अपाङ्गता भएका व्यक्तिहरूका लागि सहायक उपकरण खरिद, सीप विकास तालिम र समावेशी शैक्षिक सामग्रीमा प्रत्यक्ष मद्दत पुग्दछ।',
      instructions: 'बैंकिङ विवरण:'
    },
    contact: {
      eyebrow: 'सम्पर्क विवरण',
      heading: 'हाम्रो कार्यालयसँग सम्पर्क',
      subtext: 'हाम्रो कार्यालय काठमाडौंको गोकर्णेश्वर-४ मा रहेको छ। साझेदारी वा जिज्ञासाका लागि तलको फारम प्रयोग गर्नुहोस्।',
      hours: 'कार्यालय समय',
      weekdays: 'आइतबार – शुक्रबार',
      timing: 'बिहान ९:०० – बेलुका ५:०० बजे',
      map_label: 'कार्यालय रहेको नक्सा स्थान'
    },
    footer: {
      brand_sub: 'अपाङ्गता भएका समुदायको सशक्तीकरण र नेपालभर सर्वव्यापी पहुँचको वकालत गर्ने गैरसरकारी संस्था।',
      quick_links: 'नेभिगेसन',
      programs: 'हाम्रा कार्यक्रमहरू',
      get_involved: 'सहयोग गर्ने तरिका',
      contact: 'कार्यालय ठेगाना',
      newsletter_title: 'हामीसँग जोडिनुहोस्',
      newsletter_sub: 'हाम्रो नियमित गतिविधि, स्थलगत विवरण र अपाङ्गता सम्बन्धी जानकारीहरू इमेलमा प्राप्त गर्नुहोस्।',
      newsletter_placeholder: 'तपाईंको इमेल ठेगाना',
      newsletter_btn: 'सदस्य बन्नुहोस्',
      copyright: '© २०२६ DFAO नेपाल। सबै अधिकार सुरक्षित। • दर्ता नं. गैरसरकारी संस्था, नेपाल • समाज कल्याण परिषद् आबद्ध।',
      privacy: 'गोपनीयता नीति',
      terms: 'प्रयोगका सर्तहरू',
      accessibility: 'पहुँचयोग्यता घोषणा'
    },
    common: {
      learn_more: 'विस्तृत विवरण',
      view_all: 'सबै हेर्नुहोस्',
      view_project: 'परियोजनाको विवरण',
      read_more: 'थप पढ्नुहोस्',
      send_message: 'सन्देश पठाउनुहोस्',
      submitting: 'पठाउँदै...',
      ongoing: 'सञ्चालित',
      completed: 'सम्पन्न',
      all: 'सबै',
      objectives: 'मुख्य उद्देश्यहरू',
      outcomes: 'अपेक्षित उपलब्धिहरू',
      beneficiaries: 'लाभार्थी समूह',
      location: 'कार्यक्षेत्र जिल्ला',
      coordinator: 'कार्यक्रम संयोजक',
      duration: 'परियोजना अवधि',
      funding: 'सहयोगी साझेदार',
      close: 'बन्द गर्नुहोस्',
      details: 'विवरण',
      back: 'सूचीमा फर्कनुहोस्',
      no_results: 'कुनै नतिजा भेटिएन। फिल्टर समायोजन गर्नुहोस्।',
      search_placeholder: 'खोज्नुहोस्...'
    }
  }
};

export const INITIAL_PROGRAMS: Program[] = [
  {
    id: 'prog-1',
    nameEn: 'Inclusive Primary Education Support',
    nameNe: 'समावेशी प्राथमिक शिक्षा सहयोग',
    slug: 'inclusive-education',
    shortDescriptionEn: 'Supporting differently abled children\'s access to quality education by providing accessible textbooks, braille, and assistive devices.',
    shortDescriptionNe: 'अपाङ्गता भएका बालबालिकाहरूको पहुँच योग्य पाठ्यपुस्तक, ब्रेल र सहयोगी उपकरण उपलब्ध गराई गुणस्तरीय शिक्षा सुनिश्चित गर्ने।',
    descriptionEn: 'Education is a fundamental human right. However, schools of Nepal often lack physical and material accommodation. Our Inclusive Primary Education program upgrades schools in Bagmati Province with adapted curricula, interactive learning tables, and trains educators on disability inclusion pedagogy.',
    descriptionNe: 'शिक्षा एक मौलिक मानव अधिकार हो। यद्यपि, नेपालका विद्यालयहरूमा भौतिक र शैक्षिक पूर्वाधारको अभाव छ। हाम्रो समावेशी प्राथमिक शिक्षा कार्यक्रमले बागमती प्रदेशका विद्यालयहरूमा अनुकूलित पाठ्यक्रम, सिकाई सामग्री र शिक्षकहरूलाई अपाङ्गता प्रशिक्षण प्रदान गर्दछ।',
    objectivesEn: [
      'Equip 15 resource schools with Braille readers and learning kits.',
      'Train over 50 mainstream schoolteachers in inclusive classrooms.',
      'Provide monthly stipends to rural beneficiaries with high financial boundaries.'
    ],
    objectivesNe: [
      '१५ स्रोत विद्यालयहरूलाई ब्रेल रिडर र उपयोगी शैक्षिक किटहरू उपलब्ध गराउने।',
      '५० भन्दा बढी नियमित शिक्षकहरूलाई समावेशी कक्षाकोठा तालिम दिने।',
      'ग्रामिण क्षेत्रका विपन्न अपाङ्गता भएका विद्यार्थीहरूलाई मासिक छात्रवृत्ति दिने।'
    ],
    outcomesEn: [
      'Eliminated dropout rates for visual and hearing-impaired children in targeted districts.',
      'Constructed wheelchair-accessible modular ramps in 8 school premises.'
    ],
    outcomesNe: [
      'लक्षित जिल्लाका दृष्टिविहीन र बहिरो बालबालिकाहरूको बिचमै पढाई छोड्ने दर शून्यमा ल्याएको।',
      '८ वटा विद्यालयमा ह्विलचियर मैत्री पहुँच मार्ग (¥याम्प) निर्माण गरेको।'
    ],
    beneficiariesEn: 'Children (aged 5-15) with diverse developmental, visual, and hearing variations.',
    beneficiariesNe: 'शारीरिक, बौद्धिक र दृष्टिसम्बन्धी भिन्नता भएका ५-१५ वर्षका बालबालिकाहरू।',
    locations: ['Kathmandu', 'Sindhupalchok', 'Lalitpur'],
    featuredImage: 'https://images.unsplash.com/photo-1546410531-bb4caa6b424d?auto=format&fit=crop&q=80&w=800',
    status: 'active',
    startDate: '2022-01-10',
    endDate: '2026-12-31',
    coordinatorName: 'Shubha Shakya (Special Educator)'
  },
  {
    id: 'prog-2',
    nameEn: 'Adaptive Tailoring & Crafting Livelihoods',
    nameNe: 'अनुकूलित सिलाई-कटाई तथा हस्तकला सीप तालिम',
    slug: 'tailoring-and-crafts',
    shortDescriptionEn: 'Empowering differently abled women and youths through vocational skills in specialized knitting, sewing, and entrepreneurship.',
    shortDescriptionNe: 'अपाङ्गता भएका महिला तथा युवाहरूलाई सिलाई, बुनाई तथा हस्तकला सम्बन्धी सीप प्रदान गरी उद्यमशील बनाउने।',
    descriptionEn: 'Economic autonomy breaks social barriers. We organize physical-adaptation workshops equipped with specialized sewing machinery for individuals with lower-limb impairments, helping them produce organic cotton crafts and Nepali handlocraft textiles for national markets.',
    descriptionNe: 'आर्थिक आत्मनिर्भरताले सामाजिक असमानता तोड्दछ। हामीले खुट्टाको अपाङ्गता भएका महिलाहरूका लागि अनुकूलित सिलाई मेसिनहरू सहितको हस्तकला कार्यशाला आयोजना गर्दछौं, जसले नेपाली बजारका लागि अर्गानिक सुती ब्याग र हस्तकला उत्पादन गर्छन्।',
    objectivesEn: [
      'Deliver standard 6-month certified vocational course sets.',
      'Establish fair-trade partnership contracts with Local Handicraft Cooperatives.',
      'Provide financial literacy training and small enterprise seed funds.'
    ],
    objectivesNe: [
      '६ महिनाको प्रमाणित व्यावसायिक सिलाई तथा बुनाई पाठ्यक्रम सञ्चालन गर्ने।',
      'स्थानीय हस्तकला सहकारीसँग उत्पादन बिक्रीका लागि सम्झौता गर्ने।',
      'वित्तीय साक्षरता तालिम र सानो उद्यम सुरु गर्न बिउ पूँजी दिने।'
    ],
    outcomesEn: [
      'Over 85 women transitioned from financial dependence to supporting their households.',
      'Founded the DFAO Inclusive Artisans cooperative in Kathmandu.'
    ],
    outcomesNe: [
      '८५ भन्दा बढी महिलाहरू आर्थिक रूपमा सक्षम भई परिवार धान्न सहयोग पुगेको।',
      'काठमाडौँमा "DFAO समावेशी उद्यमी समूह" सहकारीको अवधारणा शुरु गरिएको।'
    ],
    beneficiariesEn: 'Differently abled women, rural families, and youths seeking active livelihood.',
    beneficiariesNe: 'अपाङ्गता भएका महिला, ग्रामिण परिबार र आत्मनिर्भर बन्न चाहने युवाहरू।',
    locations: ['Kathmandu', 'Bhaktapur'],
    featuredImage: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&q=80&w=800',
    status: 'active',
    startDate: '2023-04-15',
    endDate: '2027-03-31',
    coordinatorName: 'Kabita Devkota (Vocational Lead)'
  },
  {
    id: 'prog-3',
    nameEn: 'Universal Accessibility Advocacy',
    nameNe: 'सार्वभौमिक पहुँचयुक्तता (अन्तरक्रिया) र वकालत',
    slug: 'advocacy-and-rights',
    shortDescriptionEn: 'Advocating representing disability rights at municipal levels and educating architectural planners on accessibility standards.',
    shortDescriptionNe: 'स्थानीय निकायहरूमा अपाङ्गता मैत्री नीति निर्माण गराउन दबाब दिने र इन्जिनियरहरूलाई पहुँचयुक्तता मापदण्ड सिकाउने।',
    descriptionEn: 'Nepal lacks implementation of its Disability Act 2074. DFAO holds interactive panel circles with public transportation lines, municipal office leads, and construction engineers to enforce standard tactile pavings, acoustic crosswalks, and ramp designs in Kathmandu Valley.',
    descriptionNe: 'नेपालमा अपाङ्गता अधिकार ऐन २०७४ पूर्ण रूपमा लागू भएको छैन। DFAO ले काठमाडौँ उपत्यकाभित्र सार्वजनिक यातायात, नगरपालिका कार्यालय र इन्जिनियरहरूसँग सहज टच-मार्कर, ¥याम्प र श्रव्य सूचना प्रणाली निर्माणका लागि छलफल र पैरवी गर्दछ।',
    objectivesEn: [
      'Submit policy recommendations for three Kathmandu municipalities.',
      'Distribute thousands of visual awareness guides and compliance handbooks.',
      'Hold public audits on active infrastructure projects.'
    ],
    objectivesNe: [
      'काठमाडौँका तीनवटा नगरपालिकाहरूमा नीतिगत सिफारिस पेस गर्ने।',
      'हजारौँ पहुँच सम्बन्धी हातेपुस्तक र जनचेतना सामग्री वितरण गर्ने।',
      'सार्वजनिक भौतिक संरचनाहरूमा पहुँचयुक्तता परीक्षण र अडिट गर्ने।'
    ],
    outcomesEn: [
      'Successfully integrated accessibility modifications in three government administrative blocks.',
      'Trained 120+ civil engineers and architects on inclusive designs.'
    ],
    outcomesNe: [
      'तीनवटा सरकारी प्रशासनिक भवनहरूमा सफलतापूर्वक ह्विलचियर पहुँचयुक्त ¥याम्प निर्माण गराएको।',
      'काठमाडौँका १२० भन्दा बढी सिभिल इन्जिनियरहरूलाई अपाङ्गता-मैत्री नक्साबारे तालिम दिएको।'
    ],
    beneficiariesEn: 'The broader public, senior citizens, and over 10,000 differently abled citizens.',
    beneficiariesNe: 'अपाङ्गता भएका आम नागरिक, ज्येष्ठ नागरिक तथा ह्विलचियर प्रयोगकर्ताहरू।',
    locations: ['Kathmandu', 'Kavre', 'Dhading'],
    featuredImage: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&q=80&w=800',
    status: 'active',
    startDate: '2019-10-01',
    endDate: '2028-12-31',
    coordinatorName: 'Ramesh Adhikari (Advocacy Director)'
  }
];

export const INITIAL_PROJECTS: Project[] = [
  {
    id: 'proj-1',
    titleEn: 'Sindhupalchok School Accessibility Upgrades',
    titleNe: 'सिन्धुपाल्चोक विद्यालय पहुँच सुधार परियोजना',
    slug: 'sindhupalchok-school-upgrades',
    status: 'completed',
    locationDistrict: 'Sindhupalchok',
    locationProvince: 'Bagmati Province',
    startDate: '2023-01-15',
    endDate: '2023-09-20',
    fundingSource: 'SWC & Muktinath Bank CSR Support',
    summaryEn: 'Retrofitting three remote primary school halls with tactile walkways, custom disabled-friendly toilet partitions, and classroom ramps.',
    summaryNe: 'सिन्धुपाल्चोकका ३ विकट प्राथमिक विद्यालयहरूमा टेकटाइल हिड्ने बाटो, अपाङ्गता मैत्री शौचालय र कक्षाकोठा ¥याम्प निर्माण गर्ने कार्य।',
    descriptionEn: 'Students with low mobility often drop out in rural mountainous towns as paths are steep and rugged. In this project, we built accessible pathways, replaced standard toilets with wide-access stall partitions including load-bearing grabbing handles, and constructed safe cement ramps with anti-slip coatings.',
    descriptionNe: 'ग्रामिण पहाडी क्षेत्रमा अपाङ्गता भएका विद्यार्थीहरू बाटो अप्ठ्यारो भएका कारण विद्यालय जान सक्दैनन्। यस परियोजना अन्तर्गत हामीले विद्यालय भवनसम्म सहज पहुँच मार्ग बनाएका छौँ, शौचालयहरूमा सहारा समात्ने डण्डी सहित चौडा र सुरक्षित ढोकाहरू जडान गरेका छौँ र अँध्यारोमा चिप्लन नदिने ¥याम्प बनाएका छौँ।',
    impactMetrics: [
      { value: '3', labelEn: 'Schools Renovated', labelNe: 'पुनर्निर्माण भएका विद्यालयहरू' },
      { value: '75+', labelEn: 'Students Benefited', labelNe: 'प्रत्यक्ष लाभान्वित बालबालिकाहरू' },
      { value: '120m', labelEn: 'Ramp Length Built', labelNe: 'निर्माण गरिएको कुल ¥याम्प (मिटर)' }
    ],
    featuredImage: 'https://images.unsplash.com/photo-1497633762265-9d179a990aa6?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'proj-2',
    titleEn: 'Wheelchair Distribution & Physical Rehabilitation',
    titleNe: 'ह्विलचियर वितरण तथा फिजियोथेरापी शिविर',
    slug: 'wheelchair-and-rehab-camp',
    status: 'ongoing',
    locationDistrict: 'Dhading',
    locationProvince: 'Bagmati Province',
    startDate: '2024-02-01',
    endDate: '2026-11-30',
    fundingSource: 'NMB Bank CSR & Community Donors',
    summaryEn: 'Distributing custom-measured active wheelchairs and providing physiotherapeutic assessment clinics for rural communities.',
    summaryNe: 'ग्रामिण क्षेत्रमा आवश्यकता अनुसारको ह्विलचियर वितरण र निःशुल्क फिजियोथेरापी चेकअप शिविर सञ्चालन।',
    descriptionEn: 'Many families living in rural Nepal cannot afford active wheelchairs, using substandard timber chairs instead. DFAO imports modular, highly customizable rough-terrain wheelchairs, assesses each user manually, adjusts seats to their proportions, and trains local healthcare clinics on repair methods.',
    descriptionNe: 'नेपालका ग्रामिण पहाडी भेगमा थुप्रै अपाङ्गता भएका नागरिकहरू ह्विलचियर किन्न सक्दैनन्। DFAO ले स्थानीय भूगोल सुहाउँदो र कडा बाटोमा चल्न सक्ने ह्विलचियर आयात गर्दछ, प्रत्येक प्रयोगकर्ताको नाप हेरी ह्विलचियर मिलाउँछ, र स्थानीय फर्निचर पसल तथा क्लिनिकहरूलाई ह्विलचियर मर्मत गर्ने तालिम दिन्छ।',
    impactMetrics: [
      { value: '140', labelEn: 'Active Wheelchairs Gifted', labelNe: 'वितरण गरिएको गुणस्तरीय ह्विलचियर' },
      { value: '300+', labelEn: 'Patients Examined', labelNe: 'शिविरमा फिजियोथेरापी सेवा पाएका व्यक्तिहरू' },
      { value: '4 Districts', labelEn: 'Scope Reached', labelNe: 'कार्यक्षेत्र समूह' }
    ],
    featuredImage: 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'proj-3',
    titleEn: 'Kathmandu Public Hospital Access Ramps',
    titleNe: 'काठमाडौँ सार्वजनिक अस्पताल पहुँच र्‍याम्प निर्माण',
    slug: 'hospital-access-ramps',
    status: 'ongoing',
    locationDistrict: 'Kathmandu',
    locationProvince: 'Bagmati Province',
    startDate: '2025-05-10',
    endDate: '2026-12-15',
    fundingSource: 'Department of Health & UNICEF Partnership',
    summaryEn: 'Auditing and constructing universal access ramps and braille-equipped floor signs in emergency rooms.',
    summaryNe: 'अस्पतालका आपतकालीन कक्ष र ओपिडी वार्डमा स्पर्श ब्रेल मार्ग र ह्विलचियर र्‍याम्प निर्माण कार्य।',
    descriptionEn: 'Universal design in healthcare is literal lifesaver. This project builds certified concrete ramps with correct inclination (1:12), sets up tactile indicators for blind patients at reception columns, and installs low-counter registration windows.',
    descriptionNe: 'स्वास्थ्य क्षेत्रमा अपाङ्गता-मैत्री पहुँच हुनु जीवन मरणको कुरा हो। यस परियोजना अन्तर्गत काठमाडौँका विभिन्न ठूला सरकारी अस्पतालहरूमा आवश्यक मापदण्ड अनुसारका र्‍याम्प निर्माण र दृष्टिसम्बन्धी भिन्नता भएका बिरामीका लागि स्पर्श भुई मार्ग बनाइएको छ।',
    impactMetrics: [
      { value: '2', labelEn: 'Hospitals Upgraded', labelNe: 'स्तरोन्नति भएका अस्पतालहरू' },
      { value: '1200+', labelEn: 'Monthly Patients Helped', labelNe: 'मासिक सहज सेवा पाउने बिरामी' },
      { value: '1:12', labelEn: 'Inclination Ratio', labelNe: 'इन्क्लिनेसन अनुपात' }
    ],
    featuredImage: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&q=80&w=800'
  }
];

export const INITIAL_STORIES: Story[] = [
  {
    id: 'story-1',
    titleEn: 'Autonomy and Tailoring: Rita\'s Path to Independence',
    titleNe: 'आर्थिक आत्मनिर्भरताको यात्रा: रीताको उद्यम र संघर्ष',
    slug: 'rita-path-to-independence',
    subjectName: 'Rita Maharjan',
    location: 'Gokarneshwor, Kathmandu',
    programSlug: 'tailoring-and-crafts',
    excerptEn: 'From feeling isolated at home to founding a successful local organic cotton tailoring business and employing others.',
    excerptNe: 'अपाङ्गताका कारण घरमै सीमित जीवनबाट स्थानीय सिलाई उद्योगको मालिक बनेर अरूलाई रोजगारी दिनेसम्मको यात्रा।',
    bodyEn: "Rita maharjan, who was diagnosed with developmental polio at age seven, lived most of her childhood within the boundaries of her home, believing employment would remain out of reach. In 2021, she joined DFAO's Adaptive Tailoring program. 'At first, my hands were shaky and pushing traditional pedals was impossible,' she shares. DFAO modified a sewing machine with hand-operable custom levers. Today, Rita produces cotton shopping bags, employs two other visual-impaired ladies, and supplies eco-friendly utility crafts to municipal co-ops. 'Autonomy changed my life. I am no longer seen as a liability; I am a producer,' she proudly mentions.",
    bodyNe: "सात वर्षको उमेरमा पोलियोका कारण कम्मरमुनिको भाग नचल्ने भएकी रीता महर्जनको बाल्यकाल सामाजिक डर र घरभित्रै बन्द अवस्थामा बित्यो। २०२१ मा उनले DFAO को अनुकूलित सिलाई मेसिन चलाउने तालिम लिइन्। सुरुमा परम्परागत मेसिन चलाउन कठिन भए पनि संस्थाले उनको नाप अनुसार हातले चल्ने विशेष लिभर मेसिन बनाइदियो। आज रीताले तीन महिलालाई रोजगारी दिएकी छिन् र झोला उत्पादन गरी नगरपालिकाका पसलहरूमा पठाउँछिन्। रीता भन्छिन्, 'म अब अरूमा भर पर्दिनँ। म आफैँ काम गर्छु र आफ्नै आम्दानीले घर खर्च चलाउँछु। उद्यमले मलाई नयाँ जीवन दियो।' ",
    featuredImage: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=600',
    videoUrl: 'Youtubemp4',
    isFeatured: true,
    status: 'published',
    category: 'Employment'
  },
  {
    id: 'story-2',
    titleEn: 'Breaking Braille Barriers: Laxman\'s College Success',
    titleNe: 'ब्रेलको सहायताले पहिलो पटक कलेजको परीक्षा उत्तीर्ण गरेका लक्ष्मणको सफलता',
    slug: 'laxman-overcoming-barriers',
    subjectName: 'Laxman Tamang',
    location: 'Helambu, Sindhupalchok',
    programSlug: 'inclusive-education',
    excerptEn: 'A visual-impaired boy from Helambu who was provided translated audio assets and specialized tactile learning devices.',
    excerptNe: 'हेलम्बुको विकट गाउँका दृष्टिविहीन बालबालिका जसले अडियो अध्ययन सामग्री र ब्रेल किटको मद्दतले बोर्ड परीक्षा उत्तीर्ण गरे।',
    bodyEn: "Laxman was born visually impaired in Helambu. His village lacks special resource schools. He was on the verge of dropping out because textbooks in rural districts were purely visual. Through DFAO's Inclusive Primary Education outreach, Laxman received customized audio guides, a standard Braille kit, and secondary blind-friendly reading slates. With continuous support, Laxman obtained an A-grade in the provincial board exams. He has now enrolled in secondary studies in Lalitpur and aspires to become an advocacy lawyer. 'DFAO didn\'t just give me materials; they showed that my brain wasn\'t blind,' says Laxman.",
    bodyNe: "लक्ष्मण तामाङ सिन्धुपाल्चोकको हेलम्बुमा दृष्टिविहीन भएर जन्मेका थिए। उनको गाउँमा विशेष स्रोत विद्यालय नहुँदा उनले पढ्न कठिन महसुस गरे। सामान्य पाठ्यपुस्तक पढ्न नसक्दा उनले करिब विद्यालय जान छोडिसकेका थिए। DFAO को समावेशी शिक्षा अभियान पुगेपछि उनले अडियो अध्ययन सामग्री, ब्रेल लिपि किट र दृष्टिविहीनहरूका लागि बनाइएको शैक्षिक पाटाहरू पाए। उनले एसईई परीक्षा उत्कृष्ट अंकका साथ उत्तीर्ण गरे। लक्ष्मण भन्छन्, 'DFAO ले मलाई पुस्तक मात्र दिएन, उनीहरूले दृढ आत्मविश्वास र आँखा नदेखे पनि अघि बढ्ने हिम्मत दिए।' ",
    featuredImage: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=600',
    isFeatured: false,
    status: 'published',
    category: 'Education'
  }
];

export const INITIAL_POSTS: Post[] = [
  {
    id: 'post-1',
    titleEn: 'Enforcing Accessibility Audits in Municipality Construction',
    titleNe: 'नयाँ नगरपालिका भवनहरूमा पहुँचयुक्तता परिक्षण अनिवार्य गर्ने सम्झौता',
    slug: 'municipality-accessibility-audits',
    excerptEn: 'DFAO holds critical structural consultations with Kathmandu construction engineers to enforce accessible public ramp codes.',
    excerptNe: 'काठमाडौँ उपत्यकाभित्र नयाँ बन्ने सम्पूर्ण सरकारी कार्यालयमा ह्विलचियर ¥याम्प अनिवार्य गराउन स्थानीय निकायसँग संवाद।',
    bodyEn: 'In pursuit of a truly inclusive capital, DFAO held a major joint steering council meeting with public planning engineers from Gokarneshwor Municipality. The objective was the physical assessment of newly authorized civic complexes. Based on recent audits, over 80% of municipal entries contain architectural steps exceeding safe gradients. DFAO has secured an official signed memorandum where all municipal designs must undergo an Accessibility Audit by DFAO before construction budgets are unblocked. This represents a monumental regulatory milestone representing disability representation.',
    bodyNe: 'अपाङ्गता मैत्री भौतिक संरचना निर्माणका लागि गोकर्णेश्वर नगरपालिकाका प्राविधिक टोलीसँग ऐतिहासिक वैठक सम्पन्न भएको छ। नगरपालिकाभित्र नयाँ निर्माण हुने सबै प्रशासनिक भवनहरूमा अब र्याम्प र ह्विलचियर मैत्री शौचालय अनिवार्य गर्नुपर्नेछ। भवन निर्माणको अन्तिम नक्सा स्वीकृत हुनुअघि DFAO को प्रतिनिधि टोलीले नक्सा चेक गर्ने सम्झौता भएको छ। यसले भविष्यमा अपाङ्गता भएका नागरिकहरूलाई नगरपालिकाबाट सेवा लिन जाँदा हुने सास्ती अन्त्य गर्नेछ।',
    featuredImage: 'https://images.unsplash.com/photo-1582213782179-e0d53f98f2ca?auto=format&fit=crop&q=80&w=800',
    category: 'Advocacy',
    tags: ['Policy', 'Kathmandu', 'Workplace Access'],
    author: 'Ramesh Adhikari',
    status: 'published',
    publishedAt: '2026-05-24'
  },
  {
    id: 'post-2',
    titleEn: 'Interactive Inclusive Teaching Pedagogies Workshop',
    titleNe: 'समावेशी शिक्षण विधि तथा बाल-मनोविज्ञान कार्यशाला सम्पन्न',
    slug: 'inclusive-teaching-pedagogies-workshop',
    excerptEn: 'Thirty teachers from Kavre and Sindhupalchok gathered to undergo intensive training in Braille teaching and alternative learning models.',
    excerptNe: 'काभ्रे र सिन्धुपाल्चोकका ३० भन्दा बढी प्राथमिक शिक्षकहरूका लागि २ दिने विशेष ब्रेल शिक्षण तथा समावेशी सिकाई कार्यशाला।',
    bodyEn: 'DFAO successfully hosted an intensive two-day workspace seminar targeting teachers of resource classes in Kathmandu Outer Districts. Led by special educators, the classes focused on adapting standard mathematics curriculum for visual-impairment using tactile Abacuse tools. Additionally, teachers explored peer-integration methodologies to prevent isolation among differently abled students in public spaces. Feedback was overwhelmingly metrics-driven, scoring 9.6/10 on actionable pedagogy knowledge.',
    bodyNe: 'काभ्रे तथा सिन्धुपाल्चोकका प्राथमिक तहका शिक्षकहरूका लागि काठमाडौंमा २ दिने विशेष आवासीय तालिम सम्पन्न गरिएको छ। तालिमको मुख्य केन्द्र दृष्टिविहीन बालबालिकाहरूलाई स्पर्शद्वारा गणित कसरी सिकाउने र बहिरा बालबालिकाहरूलाई साङ्केतिक भाषा बुझ्न कसरी सहज सिकाउने भन्ने रहेको थियो। शिक्षकहरूले आफ्नो विद्यालय फर्किई अपाङ्गता-मैत्री शिक्षण शैली लागू गर्ने प्रतिवद्धता जनाएका छन्।',
    featuredImage: 'https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?auto=format&fit=crop&q=80&w=800',
    category: 'Education',
    tags: ['Workshops', 'Teachers Training'],
    author: 'Shubha Shakya',
    status: 'published',
    publishedAt: '2026-05-18'
  },
  {
    id: 'post-3',
    titleEn: 'Celebrations & Exhibits on National Braille Day 2026',
    titleNe: 'राष्ट्रिय ब्रेल दिवस २०२६: विशेष अन्तर्क्रिया तथा सामाग्री प्रदर्शनी',
    slug: 'national-braille-day-exhibit',
    excerptEn: 'DFAO displays sensory-integrated tactile books, 3D globes, and blind-friendly chess systems at the Kathmandu library.',
    excerptNe: 'राष्ट्रिय ब्रेल दिवसको अवसरमा नयाँ स्पर्श पुस्तक, थ्रीडी ग्लोब र दृष्टिविहीन मैत्री चेस आदि सामग्रीको प्रदर्शनी।',
    bodyEn: "To celebrate National Braille Day, DFAO hosted a public discovery exhibition at the Gokarneshwor Library showcasing tactile maps, embossed language books, and accessible recreational boards. Over two hundred visitors from civic organizations, schools, and families interacted directly with our tactile materials. The highlight was a blind-friendly chess match where blind champions played blindfolded-equipped city planners on acoustic tactile grids.",
    bodyNe: "राष्ट्रिय ब्रेल दिवसको अवसरमा डिएफएओले गोकर्णेश्वरमा स्पर्श शैक्षिक र खेलकुद सामग्रीहरूको विशेष सार्वजनिक प्रदर्शनी आयोजना गरेको छ। यस प्रदर्शनीमा स्पर्श नक्सा, ब्रेल पुस्तकहरू र दृष्टिविहीनहरूले सजिलै खेल्न सक्ने चेस आदि प्रदर्शन गरिएका थिए। कार्यक्रममा विभिन्न संघसंस्था तथा विद्यालयका प्रतिनिधिहरूको बाक्लो सहभागिता थियो।",
    featuredImage: 'https://images.unsplash.com/photo-1544640808-32ca72ac7f37?auto=format&fit=crop&q=80&w=800',
    category: 'News',
    tags: ['Events', 'Exhibition', 'Youth'],
    author: 'Kabita Devkota',
    status: 'published',
    publishedAt: '2026-06-01'
  }
];

export const INITIAL_GALLERY: GalleryItem[] = [
  {
    id: 'gal-1',
    imageUrl: 'https://images.unsplash.com/photo-1546410531-bb4caa6b424d?auto=format&fit=crop&q=80&w=800',
    altTextEn: 'Children checking tactile learning materials',
    altTextNe: 'स्पर्श शैक्षिक सामग्री सुम्सुम्याउँदै बालबालिकाहरू',
    captionEn: 'Primary students experiencing the newly introduced tactile globe during sensory studies classes.',
    captionNe: 'हाम्रो समावेशी शैक्षिक सामग्री वितरणका क्रममा स्पर्श पुतलीसँग सिक्दै बालबालिकाहरू।',
    category: 'Workshops',
    photographer: 'Anil Shrestha',
    dateTaken: '2025-11-20'
  },
  {
    id: 'gal-2',
    imageUrl: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&q=80&w=800',
    altTextEn: 'Craft workshop of sewing',
    altTextNe: 'सिलाई बुनाई उद्यम शिविर',
    captionEn: 'Adapting machinery allows women to construct Nepalese organic products without using lower limbs.',
    captionNe: 'गोकर्णेश्वर कार्यालयमा आयोजित विशेष हस्तकला सिलाई कार्यशाला।',
    category: 'Training',
    photographer: 'Prabin Thapa',
    dateTaken: '2026-02-14'
  },
  {
    id: 'gal-3',
    imageUrl: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&q=80&w=800',
    altTextEn: 'Advocacy municipal summit meeting',
    altTextNe: 'स्थानीय तह अधिकार बैठक',
    captionEn: 'Active panel dialogue discussing accessibility benchmarks with community leaders in Kathmandu.',
    captionNe: 'काठमाडौँमा आयोजित नीतिगत बहस र अपाङ्गता अधिकार कार्यगोष्ठी।',
    category: 'Awareness',
    photographer: 'Prabin Thapa',
    dateTaken: '2026-03-01'
  },
  {
    id: 'gal-4',
    imageUrl: 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&q=80&w=800',
    altTextEn: 'Group of advocates with custom wheelchairs',
    altTextNe: 'ह्विलचियर मर्मत र वितरण टोली',
    captionEn: 'Physical rehabilitation camp with imported terrain-resistant wheelchairs ready for deployment.',
    captionNe: 'सिन्धुपाल्चोकमा आयोजित निःशुल्क ह्विलचियर समायोजन तथा वितरण क्लिनिक।',
    category: 'Community',
    photographer: 'Anil Shrestha',
    dateTaken: '2026-05-10'
  }
];

export const INITIAL_TEAM: TeamMember[] = [
  {
    id: 'team-1',
    name: 'Ramesh Adhikari',
    roleEn: 'Executive President & Advocacy Lead',
    roleNe: 'कार्यकारी अध्यक्ष तथा वकालत प्रमुख',
    bioEn: 'Ramesh has over 15 years of grassroots non-profit experience. Having visual impairment himself, he advocates aggressively for accessible city transit systems and provincial policy revisions.',
    bioNe: 'रमेश अधिकारी विगत १५ वर्षदेखि सामाजिक संस्थामा क्रियाशील हुनुहुन्छ। दृष्टिविहीन रमेशले नेपालमा अपाङ्गतामैत्री पूर्वाधार र यातायात पहुँच बढाउन राष्ट्रिय नीति बहसमा नेतृत्व गर्नुभएको छ।',
    photoUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200',
    sortOrder: 1
  },
  {
    id: 'team-2',
    name: 'Shubha Shakya',
    roleEn: 'Director of Inclusive Education Services',
    roleNe: 'समावेशी शिक्षा सेवा निर्देशक',
    bioEn: 'Shubha holds an M.Ed in Special Education. She trains school faculties on Braille curriculum integration and has curated over 20 learning libraries in outer villages.',
    bioNe: 'शुभा शाक्यसँग विशेष शिक्षामा स्नातकोत्तर अनुभव छ। उहाँले विद्यालयहरूमा ब्रेल र फरक सिकाई सचेतना पाठ्यक्रम बढाउन र ग्रामिण भेगमा पुस्तकालय सञ्चालन गर्न पहल गर्नुभएको छ।',
    photoUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200',
    sortOrder: 2
  },
  {
    id: 'team-3',
    name: 'Kabita Devkota',
    roleEn: 'Vocational Training Coordinator',
    roleNe: 'व्यावसायिक सीप संयोजक',
    bioEn: 'Kabita is a tailoring designer specialized in ergonomic machines and manual adaptations. She coordinates and delivers fair-trades opportunities to out-of-work housewives.',
    bioNe: 'कविता देवकोटा अनुकूलित सिलाई मेसिन र हस्तकला तालिम विशेषज्ञ हुनुहुन्छ। उहाँ विपन्न महिलाहरूलाई दिगो सीप र आम्दानी सिर्जना गर्ने कामको निरन्तर अनुगमन गर्नुहुन्छ।',
    photoUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=200',
    sortOrder: 3
  }
];

export const INITIAL_TESTIMONIALS: Testimonial[] = [
  {
    id: 'test-1',
    quoteEn: 'DFAO repaired our physical spaces and altered my mindset. For the first time, my teachers understand how to explain coordinate geometry through Braille cubes. My marks have doubled.',
    quoteNe: 'DFAO को सहयोगले म पढ्न पाउने मात्र होइन, कलेजमै टप गर्न सक्ने भएँ। हाम्रा शिक्षकहरूले ब्रेलको सहायताले कठिन गणित सुम्सुम्याउँदै बुझाउनुहुन्छ। मेरो शैक्षिक स्तर पहिलेभन्दा निकै राम्रो भएको छ।',
    authorName: 'Laxman Tamang',
    location: 'Helambu, Sindhupalchok',
    programNameEn: 'Inclusive Primary Education Support',
    programNameNe: 'समावेशी प्राथमिक शिक्षा सहयोग'
  },
  {
    id: 'test-2',
    quoteEn: 'I spent years at home thinking my polio made me a lifetime dependent. Today, I sew active Nepali cotton products and take care of my daughters school tuitions myself. This is real freedom.',
    quoteNe: 'कैयौँ वर्ष म पोलियोका कारण सुतेरै बिताउँथे। आज म आफैँ लुगा सिउँछु र मेरो छोरीको पढाई खर्च महिना मर्नु अघि बुझाउँछु। यसले समाजमा मेरो छुट्टै पहिचान स्थापित गरेको छ।',
    authorName: 'Rita Maharjan',
    location: 'Gokarneshwor, Kathmandu',
    programNameEn: 'Adaptive Tailoring & Livelihoods',
    programNameNe: 'अनुकूलित सिलाई-कटाई तथा हस्तकला सीप तालिम'
  }
];

export const INITIAL_PARTNERS: Partner[] = [
  {
    id: 'p-1',
    name: 'Muktinath Bikas Bank CSR',
    logoUrl: 'https://images.unsplash.com/photo-1601597111158-2fceff292cdc?auto=format&fit=crop&q=80&w=200',
    websiteUrl: 'https://muktinathbank.com.np',
    category: 'bank'
  },
  {
    id: 'p-2',
    name: 'NMB Bank Charitable Trust',
    logoUrl: 'https://images.unsplash.com/photo-1628157582853-a796fa650a6a?auto=format&fit=crop&q=80&w=200',
    websiteUrl: 'https://nmb.com.np',
    category: 'bank'
  },
  {
    id: 'p-3',
    name: 'Government of Nepal Social Welfare Council',
    logoUrl: 'https://images.unsplash.com/photo-1557804506-669a67965ba0?auto=format&fit=crop&q=80&w=200',
    websiteUrl: 'https://swc.gov.np',
    category: 'government'
  },
  {
    id: 'p-4',
    name: 'Basuki Crafts & Finance co-op',
    logoUrl: 'https://images.unsplash.com/photo-1560179707-f14e90ef3623?auto=format&fit=crop&q=80&w=200',
    websiteUrl: 'https://basukicrafts.org',
    category: 'corporate'
  }
];

export const DEFAULT_SETTINGS: SiteSettings = {
  siteNameEn: 'DFAO Nepal',
  siteNameNe: 'डिएफएओ नेपाल',
  taglineEn: 'Advocacy. Inclusion. Empowerment.',
  taglineNe: 'वकालत। समावेशीकरण। सशक्तीकरण।',
  contactEmail: 'info@dfaonepal.org',
  contactPhone: '+977-1-4822604',
  contactAddressEn: 'Gokarneshwor-4, Kathmandu, Nepal',
  contactAddressNe: 'गोकर्णेश्वर-४, काठमाडौं, नेपाल',
  facebookUrl: 'https://facebook.com/dfaonepal',
  twitterUrl: 'https://twitter.com/dfaonepal',
  instagramUrl: 'https://instagram.com/dfaonepal',
  youtubeUrl: 'https://youtube.com/dfaonepal'
};
