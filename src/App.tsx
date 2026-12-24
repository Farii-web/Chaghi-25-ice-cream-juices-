/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { AnnouncementMarquee } from './components/AnnouncementMarquee';
import { FamilyHallSection } from './components/FamilyHallSection';
import { FloatingActions } from './components/FloatingActions';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { LocationContactSection } from './components/LocationContactSection';
import { MenuSection } from './components/MenuSection';
import { Navbar } from './components/Navbar';
import { ReviewsSection } from './components/ReviewsSection';
import { SpotlightCarousel } from './components/SpotlightCarousel';

export default function App() {
  return (
    <div className="min-h-screen bg-canvas text-ink">
      <AnnouncementMarquee />
      <Navbar />
      <main>
        <HeroSection />
        <SpotlightCarousel />
        <MenuSection />
        <FamilyHallSection />
        <ReviewsSection />
        <LocationContactSection />
      </main>
      <Footer />
      <FloatingActions />
    </div>
  );
}
