import React, { useEffect, useState } from 'react';
import { useLocation } from 'react-router';
import BookLink, { isLessonPage } from './BookLink';
import Icon from './Icon';
import { contact } from '../data/site';
import './ContactBar.css';

// Pages that already put every way to reach Colin in front of the visitor
const isHidden = (pathname) => isLessonPage(pathname) || /^\/contact\/*$/.test(pathname);

// Phones and tablets only: keeps "message Colin" one tap away on long pages,
// where the header button is folded into the menu.
function ContactBar() {
  const { pathname } = useLocation();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 400);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  if (isHidden(pathname)) return null;
  return (
    <div className={`contact-bar section--stage ${scrolled ? 'is-visible' : ''}`.trim()}>
      <BookLink className="btn">Book a lesson</BookLink>
      <a href={contact.whatsapp} className="btn btn--ghost" target="_blank" rel="noopener noreferrer">
        <Icon name="whatsapp" /> WhatsApp
      </a>
    </div>
  );
}

export default ContactBar;
