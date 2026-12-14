
import NavBar from '@/components/NavBar';
import HeroSection from '@/components/HeroSection';
import AboutSection from '@/components/AboutSection';
import PortfolioSection from '@/components/PortfolioSection';
import SkillsSection from '@/components/SkillsSection';
import EducationSection from '@/components/EducationSection';
import ContactSection from '@/components/ContactSection';
import Footer from '@/components/Footer';

document.title = 'Themba Biyela | Backend Software Developer';

const Index = () => (
  <div className="portfolio-page">
    <NavBar />
    <main>
      <HeroSection />
      <PortfolioSection />
      <AboutSection />
      <SkillsSection />
      <EducationSection />
      <ContactSection />
    </main>
    <Footer />
  </div>
);

export default Index;
