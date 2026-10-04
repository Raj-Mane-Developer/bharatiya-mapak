import React, { useState } from 'react';
import { CategoryId, PageView } from './types';
import { LanguageProvider } from './i18n/LanguageContext';
import { Navbar } from './components/Navbar';
import { ConverterDashboard } from './components/ConverterDashboard';
import { InstrumentsPage } from './components/InstrumentsPage';
import { ModernToolsPage } from './components/ModernToolsPage';
import { SourcesNotesModal } from './components/SourcesNotesModal';
import { Footer } from './components/Footer';

function AppContent() {
  const [currentPage, setCurrentPage] = useState<PageView>('converter');
  const [activeCategory, setActiveCategory] = useState<CategoryId>('length');
  const [isSourcesOpen, setIsSourcesOpen] = useState<boolean>(false);

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F3E8] text-[#2D231E]">
      {/* Top Navigation with Language Switcher */}
      <Navbar
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
        onOpenSources={() => setIsSourcesOpen(true)}
      />

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-6 sm:py-8">
        {currentPage === 'converter' ? (
          <ConverterDashboard
            activeCategory={activeCategory}
            setActiveCategory={setActiveCategory}
          />
        ) : currentPage === 'modern-tools' ? (
          <ModernToolsPage />
        ) : (
          <InstrumentsPage
            onOpenSources={() => setIsSourcesOpen(true)}
          />
        )}
      </main>

      {/* Footer */}
      <Footer
        onSelectCategory={(cat) => {
          setActiveCategory(cat);
          setCurrentPage('converter');
        }}
        onSelectPage={setCurrentPage}
        onOpenSources={() => setIsSourcesOpen(true)}
      />

      {/* Historical Sources Modal */}
      <SourcesNotesModal
        isOpen={isSourcesOpen}
        onClose={() => setIsSourcesOpen(false)}
      />
    </div>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <AppContent />
    </LanguageProvider>
  );
}
