import React from 'react';
import { Link, useLocation } from 'react-router';
import { lessonPaths } from '../data/lessonPaths.mjs';

export const isLessonPage = (pathname) => Object.values(lessonPaths).includes(pathname.replace(/\/+$/, ''));

// "Book" buttons shared by every page. On a lessons page they jump to that page's own
// planner, in the language being read; a plain anchor also scrolls on a repeat press.
function BookLink({ children, ...rest }) {
  const { pathname } = useLocation();
  return isLessonPage(pathname) ? (
    <a href="#request" {...rest}>
      {children}
    </a>
  ) : (
    <Link to={lessonPaths.en} {...rest}>
      {children}
    </Link>
  );
}

export default BookLink;
