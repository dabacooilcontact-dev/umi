/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { UMI_PRODUCT } from './data/products';
import { Header } from './components/Header';
import { ProductShowcase } from './components/ProductShowcase';
import {
  ProductDetailsTabs,
  ProductTabId,
} from './components/ProductDetailsTabs';
import { RelatedProductsSection } from './components/RelatedProductsSection';
import { AboutSection } from './components/AboutSection';
import { ContactAndFooter } from './components/ContactAndFooter';

export default function App() {
  const [selectedVolumeId, setSelectedVolumeId] = useState<string>('900ml');
  const [activeTab, setActiveTab] = useState<ProductTabId>('info');

  const scrollToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleJumpToDetails = (tabId: ProductTabId) => {
    setActiveTab(tabId);
    scrollToSection('san-pham');
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF9F6] text-[#17201B]">
      <Header onNavigate={scrollToSection} />

      <main id="noi-dung-chinh" className="flex-1">
        <ProductShowcase
          product={UMI_PRODUCT}
          selectedVolumeId={selectedVolumeId}
          onSelectVolume={setSelectedVolumeId}
          onJumpToDetails={handleJumpToDetails}
          onJumpToContact={() => scrollToSection('lien-he')}
        />

        <ProductDetailsTabs
          product={UMI_PRODUCT}
          activeTab={activeTab}
          onTabChange={setActiveTab}
        />

        <RelatedProductsSection
          onJumpToContact={() => scrollToSection('lien-he')}
        />

        <AboutSection />
      </main>

      <ContactAndFooter
        product={UMI_PRODUCT}
        selectedVolumeId={selectedVolumeId}
        onNavigate={scrollToSection}
      />
    </div>
  );
}
