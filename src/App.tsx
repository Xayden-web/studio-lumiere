import { useState } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import { AnimatePresence } from "framer-motion";

import { useLenis } from "./lib/useLenis";
import ScrollToTop from "./components/layout/ScrollToTop";
import Preloader from "./components/layout/Preloader";
import CustomCursor from "./components/layout/CustomCursor";
import Header from "./components/layout/Header";
import Footer from "./components/layout/Footer";
import MobileActionBar from "./components/layout/MobileActionBar";
import CookieBanner from "./components/layout/CookieBanner";
import LegalModal, { type LegalDoc } from "./components/layout/LegalModal";
import PageTransition from "./components/layout/PageTransition";

import Home from "./pages/Home";
import Portfolio from "./pages/Portfolio";
import Studio from "./pages/Studio";
import Seances from "./pages/Seances";
import Contact from "./pages/Contact";
import NotFound from "./pages/NotFound";

export default function App() {
  useLenis();
  const location = useLocation();
  const [legal, setLegal] = useState<LegalDoc>(null);

  return (
    <>
      <Preloader />
      <CustomCursor />
      <ScrollToTop />
      <Header />

      <main className="w-full max-w-full overflow-x-clip">
        <AnimatePresence mode="wait" initial={false}>
          <Routes location={location} key={location.pathname}>
            <Route path="/" element={<PageTransition><Home /></PageTransition>} />
            <Route path="/portfolio" element={<PageTransition><Portfolio /></PageTransition>} />
            <Route path="/studio" element={<PageTransition><Studio /></PageTransition>} />
            <Route path="/seances" element={<PageTransition><Seances /></PageTransition>} />
            <Route path="/contact" element={<PageTransition><Contact /></PageTransition>} />
            <Route path="*" element={<PageTransition><NotFound /></PageTransition>} />
          </Routes>
        </AnimatePresence>
      </main>

      <Footer onOpenLegal={setLegal} />

      <MobileActionBar />
      <CookieBanner onManage={() => setLegal("cookies")} />
      <LegalModal doc={legal} onClose={() => setLegal(null)} />

      {/* grain photographique cinématique */}
      <div className="grain" aria-hidden="true" />
    </>
  );
}
