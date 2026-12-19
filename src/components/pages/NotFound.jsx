import React, { useEffect } from 'react';
import { Link } from 'react-router';
import PageHeader from '../PageHeader';
import Icon from '../Icon';

const pages = [
  { to: '/highlights', label: 'Career highlights' },
  { to: '/training', label: 'Training & coaching' },
  { to: '/achievements', label: 'Achievements' },
  { to: '/contact', label: 'Contact' },
];

// Shown for any address that isn't a page. GitHub Pages already answers such addresses with HTTP 404
// (public/404.html), but the redirect then lands here with 200, so the page also asks search engines
// not to index it (Google's advice for single-page apps).
function NotFound() {
  useEffect(() => {
    const title = document.title;
    document.title = 'Page not found | Colin Badminton';
    const robots = document.createElement('meta');
    robots.name = 'robots';
    robots.content = 'noindex';
    document.head.appendChild(robots);
    return () => {
      robots.remove();
      document.title = title;
    };
  }, []);

  return (
    <>
      <PageHeader eyebrow="404" title="Page not found" lead="This address isn't a page on the site. It may have moved, or the link has a typo.">
        <Link to="/" className="btn">
          Go to the home page <Icon name="arrow" />
        </Link>
      </PageHeader>
      <section className="section" aria-labelledby="not-found-pages">
        <div className="container">
          <h2 id="not-found-pages" className="h2">
            Or go straight to
          </h2>
          <ul className="not-found__links">
            {pages.map((p) => (
              <li key={p.to}>
                <Link to={p.to} className="link-arrow">
                  {p.label} <Icon name="arrow" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}

export default NotFound;
