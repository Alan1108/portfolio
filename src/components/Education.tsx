import { Window } from './Window';
import { LucideIcon } from './LucideIcon';
import { useTranslation } from '../context/LanguageContext';

export function Education() {
  const data = useTranslation();
  return (
    <section id="education" className="education">
      <div className="section-header">
        <h2 className="section-title">{data.education.title}</h2>
      </div>
      <div className="edu-list">
        {data.education.items.map((edu) => (
          <Window key={edu.degree} title={edu.school} meta={edu.year}>
            <div className="edu-body window-body">
              <span className="edu-icon">
                <LucideIcon name={edu.icon} size={24} />
              </span>
              <span className="edu-degree">{edu.degree}</span>
            </div>
          </Window>
        ))}
      </div>
    </section>
  );
}
