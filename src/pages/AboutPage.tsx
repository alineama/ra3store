import { Link } from 'react-router-dom';
import { ArrowRight, ArrowLeft } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import Reveal from '@/components/Reveal';

const aboutImage1 = 'https://images.pexels.com/photos/18129809/pexels-photo-18129809.jpeg?auto=compress&cs=tinysrgb&w=1200';
const aboutImage2 = 'https://images.pexels.com/photos/37026432/pexels-photo-37026432.jpeg?auto=compress&cs=tinysrgb&w=900';
const aboutImage3 = 'https://images.pexels.com/photos/10131669/pexels-photo-10131669.jpeg?auto=compress&cs=tinysrgb&w=900';
const aboutImage4 = 'https://images.pexels.com/photos/36518565/pexels-photo-36518565.jpeg?auto=compress&cs=tinysrgb&w=900';

export default function AboutPage() {
  const { lang, t } = useLanguage();
  const Arrow = lang === 'ar' ? ArrowLeft : ArrowRight;

  const sections = [
    {
      eyebrow: lang === 'ar' ? 'البداية' : 'The Beginning',
      title: lang === 'ar' ? 'من أين بدأنا' : 'Where We Began',
      text: lang === 'ar'
        ? 'بدأنا من فكرة بسيطة: الحضارة المصرية أعظم من أن تُحفظ في المتاحف فقط. أردنا أن نلبسها، أن نمنحها حياة جديدة في الشارع، في الإطلالة اليومية، في هوية جيل يبحث عن أصالته.'
        : 'We started from a simple idea: Egyptian civilization is too great to be kept only in museums. We wanted to wear it, to give it new life in the street, in everyday style, in the identity of a generation searching for its authenticity.',
      image: aboutImage1,
      reverse: false,
    },
    {
      eyebrow: 'RA3',
      title: lang === 'ar' ? 'ماذا يعني الاسم' : 'The Meaning Behind the Name',
      text: lang === 'ar'
        ? 'RA3 يجمع بين "رع"، إله الشمس وقوة الحضارة المصرية، والرقم 3 الذي يرمز للثلاثية: الماضي والحاضر والمستقبل. نحن لا ننسخ الماضي، بل نعيد تفسيره للمستقبل.'
        : 'RA3 combines "Ra", the sun god and power of Egyptian civilization, with the number 3, symbolizing the trinity: past, present, and future. We do not copy the past — we reinterpret it for the future.',
      image: aboutImage2,
      reverse: true,
    },
    {
      eyebrow: lang === 'ar' ? 'الهوية' : 'Identity',
      title: lang === 'ar' ? 'هوية مصرية أصيلة' : 'Authentic Egyptian Identity',
      text: lang === 'ar'
        ? 'كل تصميم من RA3 يحمل جزءًا من الحضارة المصرية — رمزًا، نقشًا، لونًا، أو قصة. لكننا لا نقدم تحفًا تذكارية. نقدم ملابس حديثة تتنفس روح مصر.'
        : 'Every RA3 design carries a piece of Egyptian civilization — a symbol, an inscription, a color, or a story. But we do not offer souvenirs. We offer modern clothing that breathes the spirit of Egypt.',
      image: aboutImage3,
      reverse: false,
    },
    {
      eyebrow: lang === 'ar' ? 'الفلسفة' : 'Philosophy',
      title: lang === 'ar' ? 'فلسفة التصميم' : 'Design Philosophy',
      text: lang === 'ar'
        ? 'نؤمن أن البساطة قوة. تصاميمنا نظيفة، جريئة، وعصرية. نستخدم الرموز المصرية بلمسات خفيفة وراقية، لا بصريحة أو مبالغ فيها. كل تفصيل مدروس ليخدم الأناقة والهوية معًا.'
        : 'We believe simplicity is power. Our designs are clean, bold, and contemporary. We use Egyptian symbols in subtle and elegant touches, never obvious or exaggerated. Every detail is crafted to serve both style and identity.',
      image: aboutImage4,
      reverse: true,
    },
    {
      eyebrow: lang === 'ar' ? 'الرؤية' : 'Vision',
      title: lang === 'ar' ? 'نحو المستقبل' : 'Looking Forward',
      text: lang === 'ar'
        ? 'رؤيتنا أن يكون RA3 علامة مصرية عالمية المنافسة، تحمل هويتنا إلى العالم بثقة وكبرياء. نريد أن يرى العالم مصر من خلال عدسة الحاضر، لا فقط من خلال عدسة الماضي.'
        : 'Our vision is for RA3 to be a globally competitive Egyptian brand, carrying our identity to the world with confidence and pride. We want the world to see Egypt through the lens of the present, not just the past.',
      image: aboutImage1,
      reverse: false,
    },
  ];

  return (
    <div className="min-h-screen bg-sand pt-20 md:pt-24">
      {/* Hero */}
      <section className="relative h-[400px] overflow-hidden flex items-center">
        <img src={aboutImage1} alt="" className="absolute inset-0 w-full h-full object-cover opacity-30" />
        <div className="absolute inset-0 bg-gradient-to-b from-sand-light/60 to-sand" />
        <div className="relative container-luxury text-center">
          <Reveal>
            <span className="eyebrow block mb-4">{t('nav.about')}</span>
            <h1 className="section-title text-gradient-gold mb-4">RA3</h1>
            <div className="gold-line w-24 mx-auto" />
          </Reveal>
        </div>
      </section>

      {/* Sections */}
      <div className="py-16 md:py-24 space-y-20 md:space-y-28">
        {sections.map((section, i) => (
          <div key={i} className="container-luxury">
            <div className={`grid lg:grid-cols-2 gap-8 lg:gap-20 items-center ${section.reverse ? 'lg:[direction:rtl]' : ''}`}>
              <Reveal className={section.reverse ? 'lg:order-2' : ''}>
                <span className="eyebrow block mb-3">{section.eyebrow}</span>
                <h2 className="section-title text-obsidian mb-5">{section.title}</h2>
                <div className="gold-line w-16 mb-5" />
                <p className="text-base lg:text-lg text-obsidian/60 leading-relaxed">{section.text}</p>
              </Reveal>
              <Reveal delay={200} className={section.reverse ? 'lg:order-1' : ''}>
                <div className="relative aspect-[4/5] overflow-hidden">
                  <img src={section.image} alt="" className="w-full h-full object-cover" />
                  <div className="absolute inset-0 ring-1 ring-antique-gold/20" />
                  <div className={`absolute ${section.reverse ? '-top-4 -start-4' : '-bottom-4 -end-4'} w-20 h-20 lg:w-24 lg:h-24 border border-antique-gold/40 hidden sm:block`} />
                </div>
              </Reveal>
            </div>
          </div>
        ))}
      </div>

      {/* CTA */}
      <section className="py-20 bg-cream border-t border-antique-gold/10">
        <div className="container-luxury text-center">
          <Reveal>
            <h2 className="section-title text-obsidian mb-6">
              {lang === 'ar' ? 'كن جزءًا من الرحلة' : 'Be Part of the Journey'}
            </h2>
            <Link to="/shop" className="btn-primary">
              {t('home.hero.cta2')}
              <Arrow size={16} />
            </Link>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
