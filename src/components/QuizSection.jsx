import { useWon } from '../quizProgress';
import { RevealText } from './RevealText';
import { num, pad2 } from '../format';
import { READERS } from '../data/readers';
import { readerName } from './Quiz';
import { QUESTIONS } from '../data/questions';
import { Icon } from './Icon';
import { TapeDownload } from './TapeDownload';

export function QuizSection({
  onStart
}) {
  let t = useWon();
  return <section id="quiz" className="section" aria-labelledby="quiz-title">
      <div className="wrap">
        <div className="head">
          <RevealText as="p" className="eyebrow" text="الاختبار" />
          <RevealText as="h2" id="quiz-title" className="h2" text="عشر حلقات، ثلاثون سؤالًا" />
          <RevealText as="p" className="lede" text="في كل حلقة يسألك قارئ عن ثلاث سور من شريطه. اقرأ الصفحة، واسمع التلاوة إن شئت، ثم أجب. إجابتان صحيحتان تكسبك شريطه." />
          {t.length > 0 && <p className="quiz__count">
              {"في رصيدك "}
              {num(t.length)}
              {" من "}
              {num(READERS.length)}
            </p>}
        </div>
        <ol className="quiz__grid">
          {READERS.map((n, r) => {
          let i = t.includes(n.id);
          return <li key={n.id}>
                <button className="quiz__card" onClick={t => onStart(r, t.currentTarget)} aria-label={`حلقة القارئ ${readerName(r)}${i ? `، كسبت شريطه` : ``}`}>
                  <img className="quiz__cover" src={`/covers/${n.id}.webp`} alt="" loading="lazy" />
                  <span className="quiz__meta">
                    <span className="mono">{pad2(r + 1)}</span>
                    <strong>
                      {"القارئ "}
                      {readerName(r)}
                    </strong>
                    <span>{QUESTIONS[n.id].map(e => e.surah).join(`، `)}</span>
                  </span>
                  <span className="quiz__go" data-got={i}>
                    {i ? <>
                        <Icon name="check" />
                        كسبت شريطه
                      </> : `ابدأ الحلقة`}
                  </span>
                </button>
                {i && <TapeDownload i={r} />}
              </li>;
        })}
        </ol>
      </div>
    </section>;
}
