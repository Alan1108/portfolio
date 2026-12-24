import { Window } from './Window';
import type { CSSProperties } from 'react';
import { useTranslation } from '../context/LanguageContext';

const monograms: Record<string, string> = {
  JavaScript: 'JS', TypeScript: 'TS', Python: 'Py', Go: 'Go', 'C#': 'C#', Dart: 'Dt', 'HTML/CSS': '</>',
  'React.js': 'Re', NestJS: 'Ns', 'React Native': 'RN', Expo: 'Ex', FastAPI: 'Fa', Flask: 'Fk',
  Django: 'Dj', Flutter: 'Fl', Blazor: 'Bz',
  AWS: 'AW', GCP: 'GC', Terraform: 'Tf', Ansible: 'An', 'Git/GitHub': 'Git', Jenkins: 'Jk',
  PostgreSQL: 'Pg', DynamoDB: 'Dy', Firebase: 'Fb', 'CI/CD': 'CI',
};

export function Skills() {
  const data = useTranslation();
  return (
    <section id="skills" className="skills">
      <div className="section-header">
        <h2 className="section-title">{data.skills.title}</h2>
      </div>
      <div className="skills-grid">
        {data.skills.categories.map((category, column) => (
          <Window
            key={category.title}
            title={category.title}
            meta={`[${category.items.length}]`}
          >
            <ul className="skill-items">
              {category.items.map((item, i) => (
                <li
                  key={item.name}
                  className="skill-tile"
                  style={{ '--column': column, '--i': i } as CSSProperties}
                >
                  <span className="skill-monogram" aria-hidden="true">
                    {monograms[item.name] ?? item.name.slice(0, 2)}
                  </span>
                  <span className="skill-name">{item.name}</span>
                </li>
              ))}
            </ul>
          </Window>
        ))}
      </div>
    </section>
  );
}
