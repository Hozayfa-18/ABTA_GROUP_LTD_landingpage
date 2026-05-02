# Turkish Language Support — Design Spec

**Date:** 2026-05-02  
**Status:** Approved

## Overview

Add English/Turkish language switching to the ABTA GROUP LTD landing page. A toggle button (EN / TR) in the Navbar switches the entire page content client-side. Default locale is Turkish.

---

## Architecture

### New files

| File | Purpose |
|------|---------|
| `lib/translations.ts` | All UI strings for `en` and `tr`, fully typed |
| `lib/LanguageContext.tsx` | React context: `locale` state, `toggle` fn, `useLanguage` hook |

### Modified files

| File | Change |
|------|--------|
| `app/layout.tsx` | Wrap `<body>` children in `<LanguageProvider>`; update `<html lang>` reactively via a small client wrapper |
| `components/layout/Navbar.tsx` | Add `'use client'`; call `useLanguage()`; render EN/TR pill toggle alongside CTA |
| `components/sections/Hero.tsx` | Add `'use client'`; replace hardcoded strings with `t.hero.*` |
| `components/sections/About.tsx` | Add `'use client'`; replace strings with `t.about.*` |
| `components/sections/Programs.tsx` | Add `'use client'`; replace hardcoded `programs` array with `t.programs.items` |
| `components/sections/Benefits.tsx` | Add `'use client'`; replace `benefits` array and headings with `t.benefits.*` |
| `components/sections/Stats.tsx` | Add `'use client'`; replace `stats` labels with `t.stats.items` (values stay unchanged) |
| `components/sections/Testimonials.tsx` | Add `'use client'`; replace `testimonials` array with `t.testimonials.items` |
| `components/sections/FAQ.tsx` | Already `'use client'`; replace `faqs` array with `t.faq.items` |
| `components/sections/Contact.tsx` | Already `'use client'`; replace all strings with `t.contact.*` |

---

## LanguageContext

```ts
// lib/LanguageContext.tsx
'use client'
type Locale = 'en' | 'tr'
// Provides: locale ('tr' default), toggle() fn
// Exports: LanguageProvider, useLanguage
```

The `<html lang>` attribute is updated by a thin `HtmlLangSync` client component rendered inside `layout.tsx` that reads locale from context and calls `document.documentElement.lang = locale`.

---

## Translations

### Navbar

| Key | EN | TR |
|-----|----|----|
| `links.programs` | Programs | Programlar |
| `links.about` | About | Hakkımızda |
| `links.faq` | FAQ | SSS |
| `links.contact` | Contact | İletişim |
| `cta` | Get in Touch | İletişime Geçin |

### Hero

| Key | EN | TR |
|-----|----|----|
| `label` | Education · Excellence · Growth | Eğitim · Mükemmellik · Büyüme |
| `heading` | Unlock Your Potential With ABTA Group | Potansiyelinizi Açığa Çıkarın ABTA Group ile |
| `body` | Transforming ambitious learners into confident professionals through world-class education, expert mentorship, and internationally accredited programmes. | Dünya standartlarında eğitim, uzman mentorluk ve uluslararası akredite programlar aracılığıyla hırslı öğrencileri güvenli profesyonellere dönüştürüyoruz. |
| `cta1` | Get in Touch | İletişime Geçin |
| `cta2` | Our Programs | Programlarımız |

### About

| Key | EN | TR |
|-----|----|----|
| `label` | About Us | Hakkımızda |
| `heading` | A Legacy of Learning Excellence | Öğrenme Mükemmelliğinin Mirası |
| `p1` | Founded to bridge the gap between ambition and achievement… | Hırs ile başarı arasındaki boşluğu kapatmak için kurulan ABTA Group, binlerce öğrenciyi anlamlı kariyer yollarına ve yaşam boyu gelişime rehberlik etmiştir. Eğitimin bir ayrıcalık değil, herkes için erişilebilir, titiz ve dönüştürücü bir yol olması gerektiğine inanıyoruz. |
| `p2` | With over a decade of experience… | On yılı aşkın deneyimimizle programlarımız; sektör uzmanlığı, akademik titizlik ve kapımızdan geçen her öğrenciye gösterilen gerçek ilgi üzerine inşa edilmiştir. |
| `imagePlaceholder` | About Image | Görsel |

### Programs

| Key | EN | TR |
|-----|----|----|
| `label` | Our Programs | Programlarımız |
| `heading` | What We Offer | Neler Sunuyoruz |
| `items[0].title` | Professional Diplomas | Profesyonel Diplomalar |
| `items[0].description` | Industry-recognised qualifications… | Kariyer gelişimi için tasarlanmış, sektörce tanınan yeterlilikler. Önde gelen akreditasyon kuruluşları tarafından akredite edilmiş ve Birleşik Krallık ile uluslararası alanda işverenler tarafından saygıyla karşılanan programlar. |
| `items[0].duration` | 6–12 months | 6–12 ay |
| `items[1].title` | Short Courses | Kısa Kurslar |
| `items[1].description` | Focused, flexible learning… | Hayatınıza uyum sağlayan odaklı ve esnek öğrenme deneyimi. Sadece dört hafta içinde pratik beceriler kazanın ve tanınan sertifikalar edinin. |
| `items[1].duration` | 4–12 weeks | 4–12 hafta |
| `items[2].title` | Mentorship & Coaching | Mentorluk & Koçluk |
| `items[2].description` | One-to-one guidance… | Deneyimli sektör profesyonellerinden bire bir rehberlik. Hedeflerinize, kariyer aşamanıza ve karşılaştığınız zorluklara özel olarak tasarlanmış. |
| `items[2].duration` | Flexible | Esnek |

### Benefits

| Key | EN | TR |
|-----|----|----|
| `label` | Why Choose Us | Neden Bizi Seçmelisiniz |
| `heading` | The ABTA Difference | ABTA Farkı |
| `items[0]` | Expert tutors with real-world industry experience | Gerçek dünya deneyimine sahip uzman öğretmenler |
| `items[1]` | Flexible study options: online, in-person, and hybrid | Esnek çalışma seçenekleri: çevrimiçi, yüz yüze ve hibrit |
| `items[2]` | Career support from enrolment to employment | Kayıttan istihdama kadar kariyer desteği |
| `items[3]` | Internationally accredited qualifications | Uluslararası akredite yeterlilikler |

### Stats

| Key | EN | TR |
|-----|----|----|
| `items[0].label` | Students Enrolled | Kayıtlı Öğrenci |
| `items[1].label` | Programs Offered | Sunulan Program |
| `items[2].label` | Years of Excellence | Yıllık Mükemmellik |
| `items[3].label` | Graduate Satisfaction | Mezun Memnuniyeti |

_(Numeric values — 5,000+, 30+, 12, 94% — are locale-invariant and stay as-is.)_

### Testimonials

| Key | EN | TR |
|-----|----|----|
| `label` | Student Stories | Öğrenci Hikayeleri |
| `heading` | What Our Students Say | Öğrencilerimiz Ne Diyor |
| `items[0].quote` | ABTA transformed my career trajectory completely… | ABTA kariyer yolculuğumu tamamen değiştirdi. Öğretmenler olağanüstüydü ve müfredat beni gerçek dünyaya gerçekten hazırladı. |
| `items[0].detail` | Graduate, 2024 | 2024 Mezunu |
| `items[1].quote` | The flexibility of the programme… | Programın esnekliği, tam zamanlı çalışırken ders çalışmamı sağladı. Hiçbir zaman geride kalmış ya da desteksiz hissetmedim. |
| `items[1].detail` | Diploma Student | Diploma Öğrencisi |
| `items[2].quote` | I secured a role at a top firm… | Kursumu tamamladıktan üç ay sonra üst düzey bir firmada iş buldum. Kariyer destek ekibi paha biçilmezdi. |
| `items[2].detail` | Short Course, 2023 | Kısa Kurs, 2023 |

### FAQ

| Key | EN | TR |
|-----|----|----|
| `label` | FAQ | SSS |
| `heading` | Common Questions | Sık Sorulan Sorular |
| `items[0].question` | Do I need prior qualifications to enrol? | Kayıt için önceden niteliklere ihtiyacım var mı? |
| `items[0].answer` | No formal qualifications are required… | Programlarımızın büyük çoğunluğu için resmi bir nitelik gerekmemektedir. Her kurs sayfasında önkoşullar belirtilmiş olup danışmanlarımız taahhüt vermeden önce uygunluğunuzu değerlendirmenize yardımcı olabilir. |
| `items[1].question` | Are your qualifications internationally recognised? | Yeterlilikleriniz uluslararası alanda tanınıyor mu? |
| `items[1].answer` | Yes. ABTA Group's diplomas… | Evet. ABTA Group'un diploma ve sertifikaları, önde gelen akreditasyon kuruluşları tarafından akredite edilmiş ve Birleşik Krallık, Avrupa ve uluslararası alanda işverenler tarafından tanınmaktadır. |
| `items[2].question` | How long do courses take to complete? | Kursların tamamlanması ne kadar sürer? |
| `items[2].answer` | Short courses run from 4 to 12 weeks… | Kısa kurslar 4 ila 12 hafta arasında sürer. Profesyonel diplomalar, seçtiğiniz çalışma temposuna bağlı olarak genellikle 6 ila 12 ay sürer. |
| `items[3].question` | Is financial support or payment plans available? | Mali destek veya taksit planları mevcut mu? |
| `items[3].answer` | We offer flexible instalment plans… | Esnek taksit planları ve uygun öğrenciler için devlet destekli finansmana erişim imkânı sunuyoruz. Kayıt öncesinde seçeneklerinizi görüşmek için ekibimizle iletişime geçin. |

### Contact

| Key | EN | TR |
|-----|----|----|
| `label` | Get In Touch | İletişime Geçin |
| `heading` | Ready to Begin Your Journey? | Yolculuğunuza Başlamaya Hazır mısınız? |
| `body` | Our advisors are here to help you find the right programme. | Danışmanlarımız size en uygun programı bulmak için burada. |
| `namePlaceholder` | Your name | Adınız |
| `emailPlaceholder` | Email address | E-posta adresi |
| `messagePlaceholder` | Your message | Mesajınız |
| `submit` | Send Message | Mesaj Gönder |

---

## Toggle Button Design

Placed in Navbar between the nav links and the existing CTA button:

```
[ EN ]  [ TR ]   [Get in Touch]
```

Active locale pill: filled with `bg-foreground text-background`.  
Inactive locale: `text-muted-foreground` with hover highlight.  
Implementation: two `<button>` elements, no dropdown needed.

---

## html lang attribute

A `HtmlLangSync` client component reads `locale` from context and imperatively sets `document.documentElement.lang` on mount and on change. Rendered inside `RootLayout` after `LanguageProvider`.

---

## Out of scope

- URL-based routing (`/en`, `/tr`)
- Persisting locale preference to `localStorage`
- Additional locales beyond EN and TR
- RTL layout changes (Turkish is LTR)
