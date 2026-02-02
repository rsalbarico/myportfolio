import { Header } from '@/components/header';
import { HeroSection } from '@/components/hero-section';
import { ExperienceSection } from '@/components/experience-section';
import { SkillsSection } from '@/components/skills-section';
import { PortfolioSection } from '@/components/portfolio-section';
import { CTASection } from '@/components/cta-section';
import { Footer } from '@/components/footer';

export default function Home() {
  return (
    <main className="w-full overflow-hidden bg-background text-foreground">
      <Header />
      <HeroSection />
      <ExperienceSection />
      <SkillsSection />
      <PortfolioSection />
      <CTASection />
      <Footer />
    </main>
  );
}
