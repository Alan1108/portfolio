import { Window } from './Window';
import { useTranslation } from '../context/LanguageContext';

export function About() {
  const data = useTranslation();
  return (
    <section id="about" className="about">
      <div className="section-header">
        <h2 className="section-title">{data.about.title}</h2>
      </div>
      <div className="about-content">
        <Window title="about.md" className="about-window">
          <div className="about-text window-body">
            {data.about.paragraphs.map((text, i) => (
              <p key={i} className="about-paragraph">
                {text}
              </p>
            ))}
          </div>
        </Window>
        <Window title="stats.json" className="about-stats">
          <ul className="stat-list window-body">
            {data.about.stats.map((stat) => (
              <li key={stat.label} className="stat-row">
                <span className="stat-number">{stat.number}</span>
                <span className="stat-label">{stat.label}</span>
              </li>
            ))}
          </ul>
        </Window>
      </div>
    </section>
  );
}
