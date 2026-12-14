import { Outlet, useLocation } from 'react-router-dom';
import Header, { AnnouncementBar } from './Header';
import Footer from './Footer';
import { BackToTop, CookieBanner, MobileCallButton, ScrollManager } from './Chrome';
import { LocalBusinessSchema } from './Seo';

/** Announcement strip, floating navigation, the page, then the footer. */
export default function Layout() {
  const { pathname } = useLocation();
  return (
    <div className="flex min-h-screen flex-col">
      <LocalBusinessSchema />
      <ScrollManager />
      <AnnouncementBar />
      <Header />
      {/* Pulls the first section up under the floating bar so heroes run to the top edge. */}
      <div className="-mt-[78px] flex flex-1 flex-col">
        {/* Keyed on the path so each route plays the page transition: an orange cut wipes across, then the page rises in. */}
        <main id="main" tabIndex={-1} key={pathname} className="relative flex-1 outline-none">
          <div aria-hidden="true" className="pointer-events-none fixed inset-x-0 top-0 z-[60] h-1.5 overflow-hidden">
            <div className="h-full w-full animate-wipe bg-[repeating-linear-gradient(115deg,#F25A1E_0_10px,transparent_10px_16px)]" />
          </div>
          <div className="animate-rise">
            <Outlet />
          </div>
        </main>
        <Footer />
      </div>
      <MobileCallButton />
      <BackToTop />
      <CookieBanner />
    </div>
  );
}
