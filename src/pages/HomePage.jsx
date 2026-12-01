import {
  ApproachStatement,
  AudiencePaths,
  CareProcess,
  ConditionsSection,
  FinalCta,
  HeroSection,
  LocationSection,
  ProviderPreview,
  ServicesPreview,
  TrustStrip,
  ResourcesPreview,
  FaqPreview,
} from '../components/sections/HomeSections.jsx';
import { ScrollReveal } from '../components/ui/ScrollReveal.jsx';

export function HomePage() {
  return (
    <div className="home-page">
      <HeroSection />
      <TrustStrip />
      <ScrollReveal><AudiencePaths /></ScrollReveal>
      <ScrollReveal><ApproachStatement /></ScrollReveal>
      <ScrollReveal><ServicesPreview /></ScrollReveal>
      <ScrollReveal><ConditionsSection /></ScrollReveal>
      <ScrollReveal><ProviderPreview /></ScrollReveal>
      <ScrollReveal><CareProcess /></ScrollReveal>
      <ScrollReveal><ResourcesPreview /></ScrollReveal>
      <ScrollReveal><FaqPreview /></ScrollReveal>
      <ScrollReveal><LocationSection /></ScrollReveal>
      <ScrollReveal><FinalCta /></ScrollReveal>
    </div>
  );
}
