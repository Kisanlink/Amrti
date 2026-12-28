import { useEffect } from 'react';

/**
 * Home renders the premium Amrti landing (the vendored 3D + Lenis experience),
 * served as a standalone document at /landing/index.html and shown full-bleed.
 * The landing's adapter (public/landing/amrti-adapter.js) feeds it live products
 * from the Go API and bridges Buy/Bag back into this React store by navigating the
 * top frame. Running it in an iframe isolates its hash routing, Lenis smooth-scroll
 * and global CSS from the React app.
 */
const LANDING_SRC = '/landing/index.html';

const Home = () => {
  useEffect(() => {
    // Only the iframe's internal Lenis scroll should drive the page.
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, []);

  return (
    <iframe
      src={LANDING_SRC}
      title="Amrti"
      scrolling="yes"
      className="block w-full border-0"
      style={{ height: '100dvh', overscrollBehavior: 'contain' }}
      allow="autoplay; fullscreen"
    />
  );
};

export default Home;
