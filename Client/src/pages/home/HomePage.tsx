import { HeroSection } from '@/home/HeroSection';
import { FeaturesSection } from '@/home/FeaturesSection';
import { HowItWorksSection } from '@/home/HowItWorksSection';
import { InterviewCategoriesSection } from '@/home/InterviewCategoriesSection';
import { WhyChooseUsSection } from '@/home/WhyChooseUsSection';
import { TestimonialsSection } from '@/home/TestimonialsSection';
import { FaqSection } from '@/home/FaqSection';
import { CtaSection } from '@/home/CtaSection';

export function HomePage() {
  return (
    <>
      <HeroSection />
      <FeaturesSection />
      <HowItWorksSection />
      <InterviewCategoriesSection />
      <WhyChooseUsSection />
      <TestimonialsSection />
      <FaqSection />
      <CtaSection />
    </>
  );
}