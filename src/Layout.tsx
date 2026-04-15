import { useEffect, useRef } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { ReactLenis } from 'lenis/react';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { NoiseOverlay } from './components/NoiseOverlay';

export function Layout() {
  const location = useLocation();
  const lenisRef = useRef<any>(null);

  useEffect(() => {
    // Reset scroll position on route change
    if (lenisRef.current?.lenis) {
      lenisRef.current.lenis.scrollTo(0, { immediate: true });
    } else if (lenisRef.current?.scrollTo) {
      lenisRef.current.scrollTo(0, { immediate: true });
    } else {
      window.scrollTo(0, 0);
    }
  }, [location.pathname]);

  return (
    <ReactLenis root ref={lenisRef} options={{ lerp: 0.05, smoothWheel: true }}>
      <div className="relative w-full min-h-screen bg-beige selection:bg-neon selection:text-dark">
        <NoiseOverlay />
        <Navbar />
        <main className="relative z-10 w-full min-h-screen pt-24">
          <Outlet />
        </main>
        <Footer />
      </div>
    </ReactLenis>
  );
}
