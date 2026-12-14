import { RevealText } from './RevealText';

export function About() {
  return <section className="section manifesto" aria-labelledby="about-title">
      <div className="wrap">
        <RevealText as="p" className="eyebrow" text="عن الإذاعة" />
        <RevealText as="p" id="about-title" className="manifesto__text" text="في الخامس والعشرين من مارس ١٩٦٤ بدأت إذاعة القرآن الكريم بثّها من القاهرة، ولم ينقطع صوتها منذ ذلك اليوم. حملت أصوات كبار القرّاء إلى كل بيت، وحفظتها على شرائطها. هذا الرفّ من ذلك الأرشيف." />
      </div>
    </section>;
}
