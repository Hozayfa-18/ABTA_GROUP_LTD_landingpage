export type Locale = 'en' | 'tr'

export const translations = {
  en: {
    navbar: {
      links: {
        programs: 'Programs',
        about: 'About',
        faq: 'FAQ',
        contact: 'Contact',
      },
      cta: 'Get in Touch',
    },
    hero: {
      label: 'Education · Excellence · Growth',
      headingLine1: 'Unlock Your Potential',
      headingLine2: 'With ABTA Group',
      body: 'Transforming ambitious learners into confident professionals through world-class education, expert mentorship, and internationally accredited programmes.',
      cta1: 'Get in Touch',
      cta2: 'Our Programs',
    },
    about: {
      label: 'About Us',
      heading: 'A Legacy of Learning Excellence',
      p1: 'Founded to bridge the gap between ambition and achievement, ABTA Group has guided thousands of students toward meaningful careers and lifelong growth. We believe education should be accessible, rigorous, and transformative — not a privilege, but a pathway.',
      p2: 'With over a decade of experience, our programmes are built on a foundation of industry expertise, academic rigour, and genuine care for every learner who walks through our doors.',
      imagePlaceholder: 'About Image',
    },
    programs: {
      label: 'Our Programs',
      heading: 'What We Offer',
      items: [
        {
          title: 'Professional Diplomas',
          description:
            'Industry-recognised qualifications built for career advancement. Accredited by leading awarding bodies and respected by employers across the UK and internationally.',
          duration: '6–12 months',
        },
        {
          title: 'Short Courses',
          description:
            'Focused, flexible learning designed to fit around your life. Gain practical skills and recognised certificates in as little as four weeks.',
          duration: '4–12 weeks',
        },
        {
          title: 'Mentorship & Coaching',
          description:
            'One-to-one guidance from experienced industry professionals. Tailored to your goals, career stage, and the specific challenges you face.',
          duration: 'Flexible',
        },
      ],
    },
    benefits: {
      label: 'Why Choose Us',
      heading: 'The ABTA Difference',
      items: [
        'Expert tutors with real-world industry experience',
        'Flexible study options: online, in-person, and hybrid',
        'Career support from enrolment to employment',
        'Internationally accredited qualifications',
      ],
    },
    stats: {
      items: [
        { value: '5,000+', label: 'Students Enrolled' },
        { value: '30+', label: 'Programs Offered' },
        { value: '12', label: 'Years of Excellence' },
        { value: '94%', label: 'Graduate Satisfaction' },
      ],
    },
    testimonials: {
      label: 'Student Stories',
      heading: 'What Our Students Say',
      items: [
        {
          quote:
            'ABTA transformed my career trajectory completely. The tutors were exceptional and the curriculum truly prepared me for the real world.',
          name: 'Sarah M.',
          detail: 'Graduate, 2024',
        },
        {
          quote:
            'The flexibility of the programme allowed me to study while working full-time. I never felt behind or unsupported.',
          name: 'James K.',
          detail: 'Diploma Student',
        },
        {
          quote:
            'I secured a role at a top firm within three months of completing my course. The career support team was invaluable.',
          name: 'Amina T.',
          detail: 'Short Course, 2023',
        },
      ],
    },
    faq: {
      label: 'FAQ',
      heading: 'Common Questions',
      items: [
        {
          question: 'Do I need prior qualifications to enrol?',
          answer:
            'No formal qualifications are required for most of our programmes. Each course page details any prerequisites, and our advisors can help assess your eligibility before you commit.',
        },
        {
          question: 'Are your qualifications internationally recognised?',
          answer:
            "Yes. ABTA Group's diplomas and certificates are accredited by leading awarding bodies and recognised by employers across the UK, Europe, and internationally.",
        },
        {
          question: 'How long do courses take to complete?',
          answer:
            'Short courses run from 4 to 12 weeks. Professional diplomas typically take 6 to 12 months depending on your chosen study pace — full-time or part-time options are available.',
        },
        {
          question: 'Is financial support or payment plans available?',
          answer:
            'We offer flexible instalment plans and, for eligible students, access to government-backed funding. Contact our team to discuss your options before enrolment.',
        },
      ],
    },
    contact: {
      label: 'Get In Touch',
      headingLine1: 'Ready to Begin',
      headingLine2: 'Your Journey?',
      body: 'Our advisors are here to help you find the right programme.',
      namePlaceholder: 'Your name',
      emailPlaceholder: 'Email address',
      messagePlaceholder: 'Your message',
      submit: 'Send Message',
    },
  },
  tr: {
    navbar: {
      links: {
        programs: 'Programlar',
        about: 'Hakkımızda',
        faq: 'SSS',
        contact: 'İletişim',
      },
      cta: 'İletişime Geçin',
    },
    hero: {
      label: 'Eğitim · Mükemmellik · Büyüme',
      headingLine1: 'Potansiyelinizi Açığa Çıkarın',
      headingLine2: 'ABTA Group ile',
      body: 'Dünya standartlarında eğitim, uzman mentorluk ve uluslararası akredite programlar aracılığıyla hırslı öğrencileri güvenli profesyonellere dönüştürüyoruz.',
      cta1: 'İletişime Geçin',
      cta2: 'Programlarımız',
    },
    about: {
      label: 'Hakkımızda',
      heading: 'Öğrenme Mükemmelliğinin Mirası',
      p1: 'Hırs ile başarı arasındaki boşluğu kapatmak için kurulan ABTA Group, binlerce öğrenciyi anlamlı kariyer yollarına ve yaşam boyu gelişime rehberlik etmiştir. Eğitimin bir ayrıcalık değil, herkes için erişilebilir, titiz ve dönüştürücü bir yol olması gerektiğine inanıyoruz.',
      p2: 'On yılı aşkın deneyimimizle programlarımız; sektör uzmanlığı, akademik titizlik ve kapımızdan geçen her öğrenciye gösterilen gerçek ilgi üzerine inşa edilmiştir.',
      imagePlaceholder: 'Görsel',
    },
    programs: {
      label: 'Programlarımız',
      heading: 'Neler Sunuyoruz',
      items: [
        {
          title: 'Profesyonel Diplomalar',
          description:
            'Kariyer gelişimi için tasarlanmış, sektörce tanınan yeterlilikler. Önde gelen akreditasyon kuruluşları tarafından akredite edilmiş ve Birleşik Krallık ile uluslararası alanda işverenler tarafından saygıyla karşılanan programlar.',
          duration: '6–12 ay',
        },
        {
          title: 'Kısa Kurslar',
          description:
            'Hayatınıza uyum sağlayan odaklı ve esnek öğrenme deneyimi. Sadece dört hafta içinde pratik beceriler kazanın ve tanınan sertifikalar edinin.',
          duration: '4–12 hafta',
        },
        {
          title: 'Mentorluk & Koçluk',
          description:
            'Deneyimli sektör profesyonellerinden bire bir rehberlik. Hedeflerinize, kariyer aşamanıza ve karşılaştığınız zorluklara özel olarak tasarlanmış.',
          duration: 'Esnek',
        },
      ],
    },
    benefits: {
      label: 'Neden Bizi Seçmelisiniz',
      heading: 'ABTA Farkı',
      items: [
        'Gerçek dünya deneyimine sahip uzman öğretmenler',
        'Esnek çalışma seçenekleri: çevrimiçi, yüz yüze ve hibrit',
        'Kayıttan istihdama kadar kariyer desteği',
        'Uluslararası akredite yeterlilikler',
      ],
    },
    stats: {
      items: [
        { value: '5,000+', label: 'Kayıtlı Öğrenci' },
        { value: '30+', label: 'Sunulan Program' },
        { value: '12', label: 'Yıllık Mükemmellik' },
        { value: '94%', label: 'Mezun Memnuniyeti' },
      ],
    },
    testimonials: {
      label: 'Öğrenci Hikayeleri',
      heading: 'Öğrencilerimiz Ne Diyor',
      items: [
        {
          quote:
            'ABTA kariyer yolculuğumu tamamen değiştirdi. Öğretmenler olağanüstüydü ve müfredat beni gerçek dünyaya gerçekten hazırladı.',
          name: 'Sarah M.',
          detail: '2024 Mezunu',
        },
        {
          quote:
            'Programın esnekliği, tam zamanlı çalışırken ders çalışmamı sağladı. Hiçbir zaman geride kalmış ya da desteksiz hissetmedim.',
          name: 'James K.',
          detail: 'Diploma Öğrencisi',
        },
        {
          quote:
            'Kursumu tamamladıktan üç ay sonra üst düzey bir firmada iş buldum. Kariyer destek ekibi paha biçilmezdi.',
          name: 'Amina T.',
          detail: 'Kısa Kurs, 2023',
        },
      ],
    },
    faq: {
      label: 'SSS',
      heading: 'Sık Sorulan Sorular',
      items: [
        {
          question: 'Kayıt için önceden niteliklere ihtiyacım var mı?',
          answer:
            'Programlarımızın büyük çoğunluğu için resmi bir nitelik gerekmemektedir. Her kurs sayfasında önkoşullar belirtilmiş olup danışmanlarımız taahhüt vermeden önce uygunluğunuzu değerlendirmenize yardımcı olabilir.',
        },
        {
          question: 'Yeterlilikleriniz uluslararası alanda tanınıyor mu?',
          answer:
            "Evet. ABTA Group'un diploma ve sertifikaları, önde gelen akreditasyon kuruluşları tarafından akredite edilmiş ve Birleşik Krallık, Avrupa ve uluslararası alanda işverenler tarafından tanınmaktadır.",
        },
        {
          question: 'Kursların tamamlanması ne kadar sürer?',
          answer:
            'Kısa kurslar 4 ila 12 hafta arasında sürer. Profesyonel diplomalar, seçtiğiniz çalışma temposuna bağlı olarak genellikle 6 ila 12 ay sürer.',
        },
        {
          question: 'Mali destek veya taksit planları mevcut mu?',
          answer:
            'Esnek taksit planları ve uygun öğrenciler için devlet destekli finansmana erişim imkânı sunuyoruz. Kayıt öncesinde seçeneklerinizi görüşmek için ekibimizle iletişime geçin.',
        },
      ],
    },
    contact: {
      label: 'İletişime Geçin',
      headingLine1: 'Yolculuğunuza Başlamaya',
      headingLine2: 'Hazır mısınız?',
      body: 'Danışmanlarımız size en uygun programı bulmak için burada.',
      namePlaceholder: 'Adınız',
      emailPlaceholder: 'E-posta adresi',
      messagePlaceholder: 'Mesajınız',
      submit: 'Mesaj Gönder',
    },
  },
} as const

export type Translations = typeof translations
