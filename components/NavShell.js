'use client';

import { useEffect, useState } from 'react';

// The header bar: transparent while the page is at the very top, then fades in its background once
// scrolling starts. `overlay` lets it sit over the content below (the homepage hero) instead of above it.
export default function NavShell({ overlay = false, children }) {
  const [atTop, setAtTop] = useState(true);

  useEffect(() => {
    const update = () => setAtTop(window.scrollY < 8);
    update(); // the page may load already scrolled (reload, back button, #anchor)
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, []);

  const className = ['nav-wrap', overlay && 'nav-wrap--overlay', atTop && 'is-top'].filter(Boolean).join(' ');
  return <header className={className}>{children}</header>;
}
