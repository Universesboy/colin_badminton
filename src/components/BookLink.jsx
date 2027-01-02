import React from 'react';
import { Link, useLocation } from 'react-router';
import { lessons } from '../data/lessons.mjs';

const lessonPaths = Object.values(lessons).map((l) => l.path);

export const isLessonPage = (pathname) => lessonPaths.includes(pathname.replace(/\/+$/, ''));

// "Book" buttons shared by every page. On a lessons page they jump to that page's own
// planner, in the language being read; a plain anchor also scrolls on a repeat press.
function BookLink({ children, ...rest }) {
  const { pathname } = useLocation();
  return isLessonPage(pathname) ? (
    <a href="#request" {...rest}>
      {children}
    </a>
  ) : (
    <Link to={lessons.en.path} {...rest}>
      {children}
    </Link>
  );
}

export default BookLink;
