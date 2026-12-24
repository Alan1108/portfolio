import { Window } from './Window';
import { useTranslation } from '../context/LanguageContext';

export function Experience() {
  const data = useTranslation();
  return (
    <section id="experience" className="experience">
      <div className="section-header">
        <h2 className="section-title">{data.experience.title}</h2>
      </div>
      <div className="exp-list">
        {data.experience.items.map((exp) => (
          <Window key={`${exp.company}-${exp.date}`} title={exp.company} meta={exp.date}>
            <div className="window-body">
              <div className="exp-role">{exp.role}</div>
              <ul className="exp-desc">
                {exp.bullets.map((bullet, i) => (
                  <li key={i}>{bullet}</li>
                ))}
              </ul>
            </div>
          </Window>
        ))}
      </div>
    </section>
  );
}
