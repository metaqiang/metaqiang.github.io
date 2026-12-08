import { ArrowUp } from 'lucide-react';
import { profile } from '@/data/profile';

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="site-footer-inner">
        <div className="footer-left">
          <span>© {new Date().getFullYear()} Yuanqiang Yu</span>
          <span className="footer-sep" aria-hidden="true">·</span>
          <nav className="footer-links" aria-label="Footer links">
            {profile.actions.map((action) => {
              const external = action.href.startsWith('http');
              return (
                <a
                  key={action.label}
                  href={action.href}
                  target={external ? '_blank' : undefined}
                  rel={external ? 'noreferrer' : undefined}
                >
                  {action.label}
                </a>
              );
            })}
          </nav>
        </div>
        <a className="footer-top" href="#top">
          Back to top <ArrowUp size={14} aria-hidden="true" />
        </a>
      </div>
    </footer>
  );
}
