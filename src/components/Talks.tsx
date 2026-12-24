import { Window } from './Window';
import { ExternalLink } from 'lucide-react';
import { useTranslation } from '../context/LanguageContext';

export function Talks() {
  const data = useTranslation();
  const { photos } = data.talks;

  return (
    <section id="talks" className="talks">
      <div className="section-header">
        <h2 className="section-title">{data.talks.title}</h2>
      </div>
      <div className="talks-list">
        {data.talks.items.map((talk) => (
          <Window key={talk.title} title={talk.event} meta={talk.date}>
            <div className="window-body">
              <div className="talk-title">{talk.title}</div>
              {talk.description && (
                <p className="talk-desc">{talk.description}</p>
              )}
              {talk.url && talk.url !== '#' && (
                <a
                  href={talk.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="talk-link"
                >
                  <ExternalLink size={14} />
                  {data.ui.talks.viewTalk}
                </a>
              )}
            </div>
          </Window>
        ))}
      </div>
      {photos.images.length > 0 && (
        <Window title={photos.title} meta={`[${photos.images.length}]`}>
          <div className="talks-photo-grid window-body">
            {photos.images.map((src, i) => (
              <div key={i} className="talks-photo-item">
                <img src={src} alt={`Talk photo ${i + 1}`} loading="lazy" />
              </div>
            ))}
          </div>
        </Window>
      )}
    </section>
  );
}
