import { BookOpen, Github, Instagram, Linkedin, Mail } from 'lucide-react';
import { useTranslation } from '../context/LanguageContext';

export function Footer() {
  const data = useTranslation();
  const { github, linkedin, medium, instagram, email } = data.socialLinks;
  const links = [
    { label: 'GitHub', href: github, Icon: Github },
    { label: 'LinkedIn', href: linkedin, Icon: Linkedin },
    { label: 'Medium', href: medium, Icon: BookOpen },
    { label: 'Instagram', href: instagram, Icon: Instagram },
    { label: 'Email', href: email, Icon: Mail },
  ];

  return (
    <footer className="footer">
      <span className="footer-copyright">
        © {new Date().getFullYear()} {data.personal.copyright}
      </span>
      <div className="footer-social">
        {links.map(({ label, href, Icon }) => (
          <a
            key={label}
            href={href}
            target={href.startsWith('mailto:') ? undefined : '_blank'}
            rel="noopener noreferrer"
            className="footer-social-icon"
            aria-label={label}
            title={label}
          >
            <Icon size={18} />
          </a>
        ))}
      </div>
    </footer>
  );
}
