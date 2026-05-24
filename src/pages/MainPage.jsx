import MenuBarComponent from '../components/MenuBarComponent';
import HeroSection from '../components/HeroSection';
import HighlightsSection from '../components/HighlightsSection';
import TechStackSection from '../components/TechStackSection';
import CTASection from '../components/CTASection';
import FooterComponent from '../components/FooterComponent';

function MainPage() {
  return (
    <>
      <header>
        <MenuBarComponent />
      </header>
      <main className="overflow-x-hidden">
        <HeroSection />
        <HighlightsSection />
        <TechStackSection />
        <CTASection />
      </main>
      <FooterComponent />
    </>
  );
}

export default MainPage;